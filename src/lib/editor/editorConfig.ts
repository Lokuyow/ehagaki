import { createEditor } from 'svelte-tiptap';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import { Placeholder, Focus } from '@tiptap/extensions';
import { Extension, Editor, AnyExtension } from '@tiptap/core';
import { GapCursor } from '@tiptap/pm/gapcursor';
import { NodeSelection, TextSelection } from '@tiptap/pm/state';
import { SvelteNodeViewRenderer } from 'svelte-tiptap';
import SvelteImageNode from '../../components/SvelteImageNode.svelte';
import { Video } from './videoExtension';
import { Audio } from './audioExtension';
import { CustomEmoji } from './customEmojiExtension';
import UniqueID from './uniqueIdExtension';
import { ContentTrackingExtension, MediaPasteExtension, ImageDragDropExtension, CustomEmojiDragDropExtension, SmartBackspaceExtension, ClipboardExtension, AndroidCompositionFix, HashtagSuggestion, CustomEmojiSuggestion, ToolbarCaretExtension } from '.';
import type { CustomEmojiSelection } from '../customEmojiUsage';
import type { CustomEmojiItem } from '../customEmoji';
import type { EHagakiHostSubmitShortcut, EHagakiHostSubmitShortcutModifier } from '../../web-component/types';
import type { EditorSubmitTrigger } from '../types/editor';
import { EditorInputGuard } from './editorInputGuard';
import { isImeCompositionKeydown } from './imeCompositionKey';
import { ReactionInput } from './reactionInput';
import type { ReactionInputMode } from '../reactionValue';
import type { SubmittedCompositionController } from './submittedComposition';
import { ProfileMentionExtension } from './profileMentionExtension.svelte';
import { PollQuote, type ResolvePollQuote } from './pollQuoteExtension';
import type { ProfileMentionCandidate, ProfileMentionSource } from '../profileMention';

const MEDIA_NODE_TYPES = new Set(['image', 'video', 'audio', 'customEmoji']);
const MEDIA_FOCUS_SELECTOR = '.node-image.is-node-focused, .node-video.is-node-focused, .node-audio.is-node-focused, .custom-emoji-wrapper.is-node-focused';
const EDITOR_AUXILIARY_SELECTOR = '.custom-emoji-picker';

interface PlaceholderState {
    text: string;
}

type EditorWithPlaceholderState = Editor & {
    __placeholderState?: PlaceholderState;
};

type EditorWithOutsideClickHandler = Editor & {
    __outsideClickHandler?: (event: MouseEvent | TouchEvent) => void;
};

declare global {
    interface Window {
        __currentEditor?: EditorWithPlaceholderState;
    }
}

// PCで Shift+Enter を Enter（新しいパラグラフ）と同じ挙動にする
const ShiftEnterToParagraph = Extension.create({
    name: 'shiftEnterToParagraph',
    addKeyboardShortcuts() {
        return {
            'Shift-Enter': () => this.editor.commands.splitBlock(),
        };
    },
});

type HostOwnedSubmitShortcut = Pick<EHagakiHostSubmitShortcut, 'modifiers'> & {
    readonly id?: string;
};

const DEFAULT_HOST_OWNED_SUBMIT_SHORTCUTS: readonly HostOwnedSubmitShortcut[] = [
    { modifiers: ['ctrl'] },
    { modifiers: ['meta'] },
];

function matchesHostOwnedSubmitShortcut(
    event: KeyboardEvent,
    modifiers: readonly EHagakiHostSubmitShortcutModifier[],
): boolean {
    const ctrlOrMeta = modifiers.includes('ctrlOrMeta');
    if (ctrlOrMeta ? event.ctrlKey === event.metaKey : event.ctrlKey !== modifiers.includes('ctrl')) return false;
    if (!ctrlOrMeta && event.metaKey !== modifiers.includes('meta')) return false;
    if (event.altKey !== modifiers.includes('alt')) return false;
    if (event.shiftKey !== modifiers.includes('shift')) return false;
    return true;
}

const GapCursorFocusReset = Extension.create({
    name: 'gapCursorFocusReset',

    onSelectionUpdate() {
        const { state, view } = this.editor;
        const selection = state.selection;

        const clearFocus = (keep?: Element | null) => {
            view.dom.querySelectorAll(MEDIA_FOCUS_SELECTOR).forEach((node) => {
                if (keep && node === keep) return;
                node.classList.remove('is-node-focused');
            });
        };

        if (
            selection instanceof NodeSelection &&
            MEDIA_NODE_TYPES.has(selection.node.type.name)
        ) {
            const dom = view.nodeDOM(selection.from) as HTMLElement | null;
            const target = dom?.matches('.node-image, .node-video, .node-audio')
                ? dom
                : (dom?.closest('.node-image, .node-video, .node-audio') as HTMLElement | null);

            if (target) {
                clearFocus(target);
                target.classList.add('is-node-focused');
                return;
            }
        }

        if (selection instanceof GapCursor) {
            clearFocus();
            return;
        }

        clearFocus();
    },

    // エディター外のクリック/タッチでフォーカスを外す
    onCreate() {
        const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
            const { view } = this.editor;
            // Web Component では document に届く event.target がホスト要素に置き換わる
            const target = event.composedPath()[0] as HTMLElement;

            // エディターDOM内のクリックは無視
            if (view.dom.contains(target)) {
                return;
            }

            if (target.closest(EDITOR_AUXILIARY_SELECTOR)) {
                return;
            }

            // エディター外のクリック/タッチならメディアノードのフォーカスを全てクリア
            view.dom.querySelectorAll(MEDIA_FOCUS_SELECTOR).forEach((node) => {
                node.classList.remove('is-node-focused');
            });

            // 選択をテキスト選択に戻す（メディアノードの選択を解除）
            const { state } = view;
            const { selection } = state;
            if (selection instanceof NodeSelection && MEDIA_NODE_TYPES.has(selection.node.type.name)) {
                // エディターの最後の位置にテキストカーソルを移動
                const endPos = state.doc.content.size;
                const $pos = state.doc.resolve(endPos);
                const tr = state.tr.setSelection(
                    TextSelection.near($pos)
                ).setMeta('addToHistory', false);
                view.dispatch(tr);
            }
        };

        // マウスとタッチの両方に対応
        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('touchstart', handleOutsideClick);

        // クリーンアップ用に参照を保存
        (this.editor as EditorWithOutsideClickHandler).__outsideClickHandler = handleOutsideClick;
    },

    onDestroy() {
        const editor = this.editor as EditorWithOutsideClickHandler;
        const handleOutsideClick = editor.__outsideClickHandler;
        if (handleOutsideClick) {
            document.removeEventListener('mousedown', handleOutsideClick);
            document.removeEventListener('touchstart', handleOutsideClick);
            delete editor.__outsideClickHandler;
        }
    },
});

export interface EditorConfigOptions {
    isReactionMode?: () => boolean;
    onReactionImageUrls?: (urls: string[]) => void;
    getReactionInputMode?: () => ReactionInputMode;
    isInputBlocked?: () => boolean;
    isCompositionInputAllowed?: () => boolean;
    compositionController?: SubmittedCompositionController;
    placeholderText: string;
    onSubmitPost: (trigger?: EditorSubmitTrigger) => Promise<void>;
    onCustomEmojiSelect?: (emoji: CustomEmojiSelection) => void;
    getCustomEmojiItems?: () => CustomEmojiItem[];
    getProfileMentionItems?: (query: string) => ProfileMentionCandidate[];
    profileMentionSource?: ProfileMentionSource;
    /** 貼り付けたアンケートの nevent を取得してカードにする */
    resolvePollQuote?: ResolvePollQuote;
    enterKeyBehavior?: 'newline' | 'submit';
    hostOwnedLite?: boolean;
    submitShortcuts?: readonly EHagakiHostSubmitShortcut[];
    onUpdate?: () => void;
    onCreate?: (editor: Editor) => void;
    onDestroy?: () => void;
}

/**
 * Tiptap v3のエディターストアを作成
 */
export function createEditorStore(options: EditorConfigOptions) {
    const {
        placeholderText,
        onSubmitPost,
        onCustomEmojiSelect,
        getCustomEmojiItems,
        enterKeyBehavior = 'newline',
        hostOwnedLite = false,
        submitShortcuts,
        onUpdate,
        onCreate,
        onDestroy,
    } = options;
    const placeholderState: PlaceholderState = { text: placeholderText };
    const getInputEmojiItems = () => options.getReactionInputMode?.() === 'uploadedShortcode'
        ? [] : (getCustomEmojiItems ?? CustomEmoji.options.getItems)();

    const editorStore = createEditor({
        extensions: [
            ...(options.isReactionMode ? [ReactionInput.configure({ isActive: options.isReactionMode,
                ...(options.getReactionInputMode ? { getInputMode: options.getReactionInputMode } : {}) })] : []),
            ...(!hostOwnedLite && options.isInputBlocked
                ? [EditorInputGuard.configure({
                    isInputBlocked: options.isInputBlocked,
                    isCompositionInputAllowed: options.isCompositionInputAllowed,
                    compositionController: options.compositionController,
                })]
                : []),
            StarterKit.configure({
                paragraph: {
                    HTMLAttributes: {
                        class: 'editor-paragraph',
                    },
                },
                // Tiptap v3: UndoRedo extension が StarterKit に含まれています
                undoRedo: {
                    depth: 100, // 履歴の最大保存数
                    newGroupDelay: 500, // 連続入力を同じグループにまとめる時間（ミリ秒）
                },
                dropcursor: {
                    color: 'dodgerblue',
                    width: 5,
                    class: 'tiptap-dropcursor',
                },
                // 投稿エディタ（Nostr kind 1 = プレーンテキスト）ではMarkdown記法は不要のため全て無効化
                heading: false,       // # → 見出し
                blockquote: false,    // > → 引用
                bold: false,          // **text** → 太字
                italic: false,        // *text* → 斜体
                strike: false,        // ~~text~~ → 取り消し線
                code: false,          // `code` → インラインコード
                codeBlock: false,     // ``` → コードブロック
                bulletList: false,    // - / * → 箇条書き
                orderedList: false,   // 1. → 番号付きリスト
                listItem: false,      // bulletList/orderedList の子要素
                horizontalRule: false, // --- → 水平線
                hardBreak: false,     // Shift+Enter → 改行(<br>)
                // Link extensionは個別に設定するため無効化
                link: false,
            }),
            // Link拡張を個別に設定（href属性の明示的な制御）
            Link.extend({
                renderHTML({ mark, HTMLAttributes }) {
                    return [
                        'a',
                        {
                            ...HTMLAttributes,
                            href: mark.attrs.href,
                        },
                        0,
                    ];
                },
            }).configure({
                HTMLAttributes: {
                    class: 'preview-link',
                    rel: null,
                    target: '_blank',
                },
                autolink: false, // ContentTrackingExtensionで動的な判定・判定解除を行うため無効化
                linkOnPaste: false, // ペースト時のリンク化を無効化（TiptapデフォルトのLink機能）
                defaultProtocol: 'https',
                // Tiptap v3の新しいAPI: URL検証をより詳細に制御
                // ペースト時のリンク検証に使用される
                isAllowedUri: (url, ctx) => {
                    // デフォルトの検証を実行
                    if (!ctx.defaultValidate(url)) return false;

                    // 相対URLを拒否
                    if (url.startsWith('./') || url.startsWith('../')) return false;

                    // 許可されたプロトコルのみ（http, https）
                    // protocols配列に含まれているかチェック
                    try {
                        const urlObj = new URL(url, `${ctx.defaultProtocol}://`);
                        return ctx.protocols.includes(urlObj.protocol.replace(':', ''));
                    } catch {
                        return false;
                    }
                },
                // Tiptap v3の新しいAPI: 自動リンク化の条件を制御
                // ペースト時のリンク判定に使用される
                shouldAutoLink: (url: string) => {
                    // 最小長チェック
                    if (url.length < 8) return false;

                    // 有効なドメイン形式かチェック
                    try {
                        const urlObj = new URL(url);
                        // ドメイン名が存在し、適切な形式であることを確認
                        return urlObj.hostname.length > 0 &&
                            /^https?:\/\/[a-zA-Z0-9]/.test(url);
                    } catch {
                        return false;
                    }
                },
                protocols: [
                    { scheme: 'http', optionalSlashes: false },
                    { scheme: 'https', optionalSlashes: false }
                ]
            }),
            // Image拡張の設定
            Image.configure({
                HTMLAttributes: {
                    class: 'editor-image',
                },
                allowBase64: false,
            }).extend({
                parseHTML() {
                    return [
                        {
                            tag: 'img[src]:not([src^="data:"]):not([data-custom-emoji]):not(.custom-emoji-inline[alt])',
                        },
                    ];
                },
                addAttributes() {
                    return {
                        src: { default: null },
                        blurhash: { default: null },
                        isPlaceholder: { default: null },
                        dim: { default: null },
                        size: { default: null },
                        uploadProtocol: { default: null },
                        alt: { default: null },
                        m: { default: null },
                        ox: { default: null },
                        x: { default: null },
                    };
                },
                addNodeView() {
                    return SvelteNodeViewRenderer(SvelteImageNode as any);
                },
            }),
            // UniqueID extension: 画像・動画ノードに自動的にIDを付与
            UniqueID.configure({
                types: ['image', 'video', 'audio'],
                attributeName: 'id',
            }),
            Focus.configure({
                className: 'is-node-focused',
                mode: 'all',
            }),
            GapCursorFocusReset,
            ShiftEnterToParagraph,
            ContentTrackingExtension.configure({ isMediaConversionDisabled: options.isReactionMode }),
            HashtagSuggestion,
            ...(options.getProfileMentionItems && !hostOwnedLite ? [ProfileMentionExtension.configure({
                getItems: options.getProfileMentionItems,
                profileSource: options.profileMentionSource,
                canSuggest: () => !options.isReactionMode?.() && !options.isInputBlocked?.(),
            })] : []),
            Video,
            Audio,
            // NIP-88 アンケートの引用カード（Host-owned Lite はアンケートを扱わない）
            ...(!hostOwnedLite ? [PollQuote.configure({ resolve: options.resolvePollQuote ?? null })] : []),
            CustomEmoji.configure({
                getItems: getInputEmojiItems,
            }),
            CustomEmojiSuggestion.configure({
                onSelectEmoji: onCustomEmojiSelect,
                getItems: getInputEmojiItems,
            }),
            ToolbarCaretExtension,
            ClipboardExtension, // ← クリップボード処理を追加（MediaPasteExtensionの前に配置）
            MediaPasteExtension.configure({ isMediaConversionDisabled: options.isReactionMode, onReactionImageUrls: options.onReactionImageUrls }),
            ImageDragDropExtension,
            CustomEmojiDragDropExtension,
            SmartBackspaceExtension,
            AndroidCompositionFix, // ← Android日本語入力の自動確定問題を修正
            // Placeholderエクステンションの設定
            Placeholder.configure({
                placeholder: () => placeholderState.text,
                emptyEditorClass: 'is-editor-empty',
                showOnlyWhenEditable: true,
                showOnlyCurrent: true,
                includeChildren: false,
            }),
        ],
        // 必要なカスタムペーストルールのみ有効化（他のペーストルールを無効化して競合を回避）
        enablePasteRules: ['clipboardExtension', 'customEmoji'],
        // HTMLではなくJSONノード構造で初期化
        content: {
            type: 'doc',
            content: [
                {
                    type: 'paragraph'
                }
            ]
        },
        editorProps: {
            attributes: {
                class: 'tiptap-editor',
                ...(enterKeyBehavior === 'submit' ? { enterkeyhint: 'send' } : {}),
            },
            // リンクのクリック動作を制御
            handleClickOn(view, _pos, _node, _nodePos, event, _direct) {
                // クリックターゲットがリンクかどうか判定
                let target = event.target as HTMLElement | null;
                while (target && target !== view.dom) {
                    if (target.tagName === 'A' && target.hasAttribute('href')) {
                        // Ctrl（またはCmd）+クリック時のみリンク先に遷移
                        if (event.ctrlKey || event.metaKey) {
                            // デフォルトの動作（新しいタブで開く）を許可
                            return false;
                        }

                        // 通常クリックは遷移を防ぎ、編集モードとして扱う
                        event.preventDefault();
                        return true;
                    }
                    target = target.parentElement;
                }
                return false;
            },
            handleKeyDown: (view, event) => {
                if (hostOwnedLite) {
                    if (event.key !== 'Enter' && event.key !== 'NumpadEnter') return false;
                    if (isImeCompositionKeydown(event, view)) return false;

                    const configuredShortcuts: readonly HostOwnedSubmitShortcut[] =
                        submitShortcuts === undefined
                            ? DEFAULT_HOST_OWNED_SUBMIT_SHORTCUTS
                            : submitShortcuts;
                    const matchedShortcut = configuredShortcuts.find((shortcut) =>
                        matchesHostOwnedSubmitShortcut(event, shortcut.modifiers));
                    if (matchedShortcut) {
                        event.preventDefault();
                        if (matchedShortcut.id === undefined) {
                            void onSubmitPost();
                        } else {
                            void onSubmitPost({ shortcutId: matchedShortcut.id });
                        }
                        return true;
                    }

                    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return false;
                    if (enterKeyBehavior === 'submit') {
                        event.preventDefault();
                        void onSubmitPost();
                        return true;
                    }
                    return false;
                }
                if ((event.ctrlKey || event.metaKey) && (event.key === 'Enter' || event.key === 'NumpadEnter')) {
                    if (isImeCompositionKeydown(event, view)) return false;
                    event.preventDefault();
                    onSubmitPost();
                    return true;
                }
                return false;
            },
        },
        onCreate({ editor }) {
            // エディター作成時にグローバル参照を設定
            (editor as EditorWithPlaceholderState).__placeholderState = placeholderState;
            window.__currentEditor = editor;
            onCreate?.(editor);
        },
        onUpdate() {
            onUpdate?.();
        },
        onDestroy() {
            // エディター破棄時にグローバル参照をクリア
            delete window.__currentEditor;
            onDestroy?.();
        }
    });

    return editorStore;
}

/**
 * プレースホルダーテキストを更新
 */
export function updateEditorPlaceholder(editor: Editor | null, text: string): void {
    if (!editor) return;

    const editorWithPlaceholderState = editor as EditorWithPlaceholderState;
    const placeholderNodes = Array.from(
        editor.view.dom.querySelectorAll<HTMLElement>('[data-placeholder]')
    );
    const needsDomUpdate = placeholderNodes.some(
        (node) => node.getAttribute('data-placeholder') !== text
    );
    if (
        editorWithPlaceholderState.__placeholderState?.text === text &&
        !needsDomUpdate
    ) {
        return;
    }

    if (editorWithPlaceholderState.__placeholderState) {
        editorWithPlaceholderState.__placeholderState.text = text;
    }

    const placeholderExt = editor.extensionManager.extensions.find(
        (ext: AnyExtension) => ext.name === 'placeholder'
    );
    if (placeholderExt && placeholderExt.options) {
        placeholderExt.options.placeholder = editorWithPlaceholderState.__placeholderState
            ? () => editorWithPlaceholderState.__placeholderState?.text ?? text
            : text;

        placeholderNodes.forEach((node) => {
            node.setAttribute('data-placeholder', text);
        });

        // エディターの状態を更新してプレースホルダーを再描画
        editor.view.dispatch(
            editor.state.tr.setMeta('addToHistory', false)
        );
    }
}
