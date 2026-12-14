import { Extension } from '@tiptap/core';
import { Plugin, PluginKey } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';
import type { Mark as PMMark, Node as PMNode } from '@tiptap/pm/model';
import {
    validateAndNormalizeImageUrl,
    isWordBoundary,
} from '../utils/editorUrlUtils';
import { scanHttpUrlCandidates } from '../utils/httpUrlCandidates';
import {
    extractPostContentFromDoc,
    isEditorDocEmpty,
    isParagraphWithOnlyImageUrl,
} from '../utils/editorDocumentUtils';
import { updateHashtagData, getHashtagRangesFromDoc } from '../tags/hashtagManager';
import { CONTENT_TRACKING_CONFIG } from '../constants';
import type { ContentTrackingOptions } from '../types';
import { mediaFreePlacementStore } from '../../stores/uploadStore.svelte';
import { mediaGalleryStore } from '../../stores/mediaGalleryStore.svelte';
import { generateMediaItemId } from '../utils/appUtils';
import { hashtagPinStore } from '../../stores/tagsStore.svelte';
import { HASHTAG_SUGGESTION_PLUGIN_KEY } from './hashtagSuggestionPluginKey';
import type { EditorState } from '@tiptap/pm/state';

/** ハッシュタグ固定の変更で装飾だけを再計算させる transaction meta（doc は変えない）。 */
export const HASHTAG_PIN_CHANGED_META = 'hashtag-pin-changed';
export const HASHTAG_PINNED_CLASS = 'pinned';

const CONTENT_TRACKING_META_KEY = 'content-tracking-normalized';

interface TextBlockRange {
    from: number;
    to: number;
    pos: number;
    node: PMNode;
}

/**
 * ハッシュタグのデコレーション（装飾）を生成する関数
 * ProseMirror DecorationSet: ドキュメント内の範囲にスタイル/属性を適用
 */
function getHashtagDecorationAttrs(hashtag: string): { class: string } {
    return {
        class: hashtagPinStore.has(hashtag)
            ? `${CONTENT_TRACKING_CONFIG.HASHTAG_CLASS} ${HASHTAG_PINNED_CLASS}`
            : CONTENT_TRACKING_CONFIG.HASHTAG_CLASS,
    };
}

const HASHTAG_SPLIT_HEAD_CLASS = 'hashtag-split-head';
const HASHTAG_SPLIT_TAIL_CLASS = 'hashtag-split-tail';

/**
 * 入力中のハッシュタグはサジェストの inline 装飾（'#' 〜キャレット）と重なり、
 * ProseMirror が1つのハッシュタグを複数の span に分割して描画する。
 * 分割位置で内側の余白・角丸を消せるよう、同じ境界で装飾を分けて目印の class を付ける。
 */
function splitHashtagDecorationsAtSuggestion(state: EditorState, decoSet: DecorationSet): DecorationSet {
    const suggestion = HASHTAG_SUGGESTION_PLUGIN_KEY.getState(state) as
        | { active?: boolean; range?: { from: number; to: number } }
        | undefined;
    if (!suggestion?.active || !suggestion.range) return decoSet;
    const { from: suggestionFrom, to: suggestionTo } = suggestion.range;

    const targets = decoSet.find(suggestionFrom, suggestionTo).filter((deco) =>
        (deco.from < suggestionFrom && suggestionFrom < deco.to)
        || (deco.from < suggestionTo && suggestionTo < deco.to)
    );
    if (targets.length === 0) return decoSet;

    const replacements: Decoration[] = [];
    for (const deco of targets) {
        const hashtag = state.doc.textBetween(deco.from + 1, deco.to);
        const baseClass = getHashtagDecorationAttrs(hashtag).class;
        const points = [deco.from, suggestionFrom, suggestionTo, deco.to]
            .filter((pos, index, all) => pos >= deco.from && pos <= deco.to && all.indexOf(pos) === index)
            .sort((a, b) => a - b);
        for (let i = 0; i < points.length - 1; i += 1) {
            const classes = [baseClass];
            if (i < points.length - 2) classes.push(HASHTAG_SPLIT_HEAD_CLASS);
            if (i > 0) classes.push(HASHTAG_SPLIT_TAIL_CLASS);
            replacements.push(Decoration.inline(points[i], points[i + 1], { class: classes.join(' ') }));
        }
    }
    return decoSet.remove(targets).add(state.doc, replacements);
}

function createHashtagDecorations(doc: PMNode): DecorationSet {
    const ranges = getHashtagRangesFromDoc(doc);
    const decorations = ranges.map(({ from, to, hashtag }) =>
        Decoration.inline(from, to, getHashtagDecorationAttrs(hashtag))
    );
    return DecorationSet.create(doc, decorations);
}

function createHashtagDecorationsForTextBlock(block: TextBlockRange): Decoration[] {
    return getHashtagRangesFromDoc(block.node).map(({ from, to, hashtag }) =>
        Decoration.inline(
            block.pos + 1 + from,
            block.pos + 1 + to,
            getHashtagDecorationAttrs(hashtag)
        )
    );
}

function clampDocPos(doc: PMNode, pos: number): number {
    return Math.max(0, Math.min(pos, doc.content.size));
}

function getChangedRange(
    oldDoc: PMNode,
    newDoc: PMNode
): { from: number; to: number } | null {
    const diffStart = oldDoc.content.findDiffStart(newDoc.content);
    if (diffStart == null) {
        return null;
    }

    const diffEnd = oldDoc.content.findDiffEnd(newDoc.content);
    if (!diffEnd) {
        return { from: diffStart, to: diffStart };
    }

    return {
        from: diffStart,
        to: Math.max(diffStart, diffEnd.b),
    };
}

function addContainingTextBlock(
    doc: PMNode,
    pos: number,
    blocks: Map<string, TextBlockRange>
): void {
    const $pos = doc.resolve(clampDocPos(doc, pos));

    for (let depth = $pos.depth; depth > 0; depth -= 1) {
        const node = $pos.node(depth);
        if (!node.isTextblock) {
            continue;
        }

        const from = $pos.start(depth);
        const to = $pos.end(depth);
        const key = `${from}:${to}`;

        if (!blocks.has(key)) {
            blocks.set(key, {
                from,
                to,
                pos: from - 1,
                node,
            });
        }

        return;
    }
}

function getChangedTextBlocks(
    doc: PMNode,
    changedFrom: number,
    changedTo: number
): TextBlockRange[] {
    const blocks = new Map<string, TextBlockRange>();
    const from = clampDocPos(doc, Math.min(changedFrom, changedTo));
    const to = clampDocPos(doc, Math.max(changedFrom, changedTo));

    addContainingTextBlock(doc, from, blocks);
    addContainingTextBlock(doc, to, blocks);

    doc.nodesBetween(from, to, (node, pos) => {
        if (!node.isTextblock) {
            return;
        }

        const blockFrom = pos + 1;
        const blockTo = pos + node.nodeSize - 1;
        const key = `${blockFrom}:${blockTo}`;

        if (!blocks.has(key)) {
            blocks.set(key, {
                from: blockFrom,
                to: blockTo,
                pos,
                node,
            });
        }

        return false;
    });

    return Array.from(blocks.values()).sort((left, right) => left.from - right.from);
}

interface LinkSpan {
    from: number;
    to: number;
    mark: PMMark;
}

/** Changes collected for all affected blocks before one transaction applies them. */
interface PendingLinkAndImageChanges {
    removeMarks: Array<{ from: number; to: number }>;
    addMarks: LinkSpan[];
    replaceImages: Array<{ from: number; to: number; imageUrl: string }>;
}

function linkSpanKey(span: LinkSpan): string {
    return `${span.from}:${span.to}`;
}

/**
 * Schedules only the link mark changes that differ between the block's
 * current links and the URLs detected in its text. Unchanged links produce
 * no steps, so typing next to a URL does not dispatch a follow-up transaction.
 *
 * Existing spans never overlap (adjacent equal marks are merged), so a range
 * identifies at most one existing span.
 */
function collectLinkSpanDiff(
    existingLinks: LinkSpan[],
    desiredLinks: LinkSpan[],
    target: PendingLinkAndImageChanges
): void {
    const existingByRange = new Map(existingLinks.map((span) => [linkSpanKey(span), span]));
    const kept = new Set<LinkSpan>();

    for (const desired of desiredLinks) {
        const existing = existingByRange.get(linkSpanKey(desired));
        if (existing && existing.mark.eq(desired.mark)) {
            kept.add(existing);
        } else {
            target.addMarks.push(desired);
        }
    }

    for (const existing of existingLinks) {
        if (!kept.has(existing)) {
            target.removeMarks.push({ from: existing.from, to: existing.to });
        }
    }
}

function collectPendingLinkAndImageChanges(
    block: TextBlockRange,
    linkMark: NonNullable<import('@tiptap/pm/model').Schema['marks']['link']>,
    imageNodeType: import('@tiptap/pm/model').NodeType | undefined,
    enableAutoLink: boolean,
    enableImageConversion: boolean,
    target: PendingLinkAndImageChanges
): void {
    const existingLinks: LinkSpan[] = [];
    const desiredLinks: LinkSpan[] = [];
    let fullText = '';
    let hasImageReplacement = false;

    block.node.forEach((node, relativePos) => {
        if (!node.isText || !node.text) {
            // Inline atoms occupy document positions and separate adjacent URLs.
            fullText += ' '.repeat(node.nodeSize);
            return;
        }

        const absoluteFrom = block.pos + 1 + relativePos;
        const absoluteTo = absoluteFrom + node.nodeSize;

        if (enableAutoLink) {
            const linkMarkInNode = node.marks.find((mark) => mark.type === linkMark);
            if (linkMarkInNode) {
                const last = existingLinks[existingLinks.length - 1];
                if (last && last.to === absoluteFrom && last.mark.eq(linkMarkInNode)) {
                    last.to = absoluteTo;
                } else {
                    existingLinks.push({
                        from: absoluteFrom,
                        to: absoluteTo,
                        mark: linkMarkInNode,
                    });
                }
            }
        }

        fullText += node.text;
    });

    if (!fullText) {
        return;
    }

    const mayContainUrl = fullText.includes('http://') || fullText.includes('https://');
    if (!mayContainUrl) {
        for (const existing of existingLinks) {
            target.removeMarks.push({ from: existing.from, to: existing.to });
        }
        return;
    }

    for (const candidate of scanHttpUrlCandidates(fullText)) {
        const matchStart = candidate.start;
        const prevChar = matchStart > 0 ? fullText[matchStart - 1] : undefined;

        if (!isWordBoundary(prevChar)) {
            continue;
        }

        const cleanUrl = candidate.displayText;
        const matchEnd = candidate.end;
        const startDocPos = block.pos + 1 + matchStart;
        const endDocPos = block.pos + 1 + matchEnd;

        if (enableImageConversion && imageNodeType) {
            const normalizedImageUrl = validateAndNormalizeImageUrl(cleanUrl);
            if (normalizedImageUrl) {
                // Convert at most one image URL per block per pass. Later
                // image URLs stay plain text, and later ordinary URLs keep
                // their link diff evaluated independently.
                if (!hasImageReplacement) {
                    hasImageReplacement = true;
                    target.replaceImages.push({
                        from: startDocPos,
                        to: endDocPos,
                        imageUrl: normalizedImageUrl,
                    });
                }
                continue;
            }
        }

        if (!enableAutoLink) {
            continue;
        }

        if (cleanUrl.length < 8) {
            continue;
        }

        if (!/^https?:\/\/[a-zA-Z0-9]/.test(cleanUrl)) {
            continue;
        }

        try {
            const urlObj = new URL(cleanUrl);
            const hostname = urlObj.hostname;

            if (!hostname.includes('.')) {
                continue;
            }

            const parts = hostname.split('.');
            const tld = parts[parts.length - 1];

            if (tld && tld.length >= 2) {
                desiredLinks.push({
                    from: startDocPos,
                    to: endDocPos,
                    mark: linkMark.create({ href: cleanUrl }),
                });
            }
        } catch {
            continue;
        }
    }

    if (enableAutoLink) {
        collectLinkSpanDiff(existingLinks, desiredLinks, target);
    }
}

/**
 * 画像URL処理: 画像URLを画像ノードに置換
 * 段落が空または画像URLのみの場合は段落全体を置換
 */
function processImageUrl(
    tr: import('@tiptap/pm/state').Transaction,
    state: import('@tiptap/pm/state').EditorState,
    imageNodeType: import('@tiptap/pm/model').NodeType,
    normalizedImageUrl: string,
    start: number,
    end: number
): import('@tiptap/pm/state').Transaction {
    const $start = state.doc.resolve(start);
    const parentNode = $start.parent;
    const isInEmptyParagraph = parentNode.type.name === 'paragraph' &&
        parentNode.textContent.trim().length === 0;
    const isOnlyImageUrlInParagraph = isParagraphWithOnlyImageUrl(parentNode, end - start);
    const isDocEmpty = isEditorDocEmpty(state);

    // UniqueID extensionが自動的にIDを付与するため、明示的なID設定は不要
    const imageNode = imageNodeType.create({
        src: normalizedImageUrl,
        alt: 'Image'
    });

    // 段落が空またはURLのみの場合は段落全体を置換
    if (isInEmptyParagraph || isOnlyImageUrlInParagraph) {
        const paragraphDepth = $start.depth;
        const paragraphStart = $start.start(paragraphDepth);
        const paragraphEnd = $start.end(paragraphDepth);

        // ドキュメント全体が空または1段落のみの場合
        if (isDocEmpty || (state.doc.childCount === 1 && isOnlyImageUrlInParagraph)) {
            return tr.delete(0, state.doc.content.size).insert(0, imageNode);
        }
        return tr.replaceWith(paragraphStart, paragraphEnd, imageNode);
    }

    // インライン置換
    return tr.replaceWith(start, end, imageNode);
}


/**
 * テキスト中のURLと画像URLを検出し、動的にリンク化・画像ノード変換を行う関数
 * 
 * 機能:
 * 1. 既存のリンクマークと検出したURLを比較し、差分だけリンクを解除・追加する
 *    （URLの編集による動的な再評価。差分がなければ null を返す）
 * 2. URLパターンを検出してリンクマークを追加（Tiptap Link拡張の検証ルールを使用）
 * 3. 画像URLを画像ノードに変換
 * 
 * ProseMirror appendTransaction: ドキュメント変更後に追加のトランザクションを適用
 */
function processUrlsAndImages(
    newState: import('@tiptap/pm/state').EditorState,
    enableAutoLink: boolean,
    enableImageConversion: boolean,
    affectedBlocks: TextBlockRange[]
): import('@tiptap/pm/state').Transaction | null {
    const linkMark = newState.schema.marks.link;
    const imageNodeType = newState.schema.nodes.image;

    if (!linkMark) return null;

    // ProseMirror重要仕様: 走査中にドキュメント構造を変更すると
    // 位置がずれるため、まず変更内容を収集してから一括適用する
    const changes: PendingLinkAndImageChanges = {
        removeMarks: [],
        addMarks: [],
        replaceImages: [],
    };

    for (const block of affectedBlocks) {
        collectPendingLinkAndImageChanges(
            block,
            linkMark,
            imageNodeType,
            enableAutoLink,
            enableImageConversion,
            changes
        );
    }

    if (
        changes.removeMarks.length === 0 &&
        changes.addMarks.length === 0 &&
        changes.replaceImages.length === 0
    ) {
        return null;
    }

    let tr = newState.tr;

    for (const removal of changes.removeMarks) {
        tr = tr.removeMark(removal.from, removal.to, linkMark);
    }

    for (const addition of changes.addMarks) {
        tr = tr.addMark(addition.from, addition.to, addition.mark);
    }

    // 構造置換は後ろから適用して先行位置のずれを防ぐ
    changes.replaceImages.sort((a, b) => b.from - a.from);
    for (const replacement of changes.replaceImages) {
        if (!mediaFreePlacementStore.value) {
            // ギャラリーモード: 画像をギャラリーに追加し、URLテキストを削除
            mediaGalleryStore.addItem({
                id: generateMediaItemId(),
                type: 'image',
                src: replacement.imageUrl,
                isPlaceholder: false
            });
            tr = tr.delete(replacement.from, replacement.to);
        } else {
            tr = processImageUrl(tr, newState, imageNodeType, replacement.imageUrl, replacement.from, replacement.to);
        }
    }

    // トランザクションでドキュメントが実際に変化した場合のみ返す
    return tr.docChanged ? tr : null;
}

/**
 * ContentTracking Extension
 * 
 * 責務:
 * 1. ハッシュタグの装飾 (HashtagDecorationPlugin)
 * 2. URL/画像URLの動的変換 (LinkAndImageConversionPlugin)
 *    - 既存のリンクマークと検出URLの差分だけを更新（URL判定・判定解除）
 *    - 画像URLを画像ノードに変換
 * 3. コンテンツ変更の追跡・通知 (ContentUpdatePlugin)
 * 
 * 注意: Tiptap v3のLink拡張機能の検証ルール（isAllowedUri, shouldAutoLink）は
 * 初期入力時のみ適用され、既存テキストの動的な再評価は行いません。
 * そのため、このプラグインで動的な判定・判定解除を実装しています。
 */
export const ContentTrackingExtension = Extension.create<ContentTrackingOptions>({
    name: 'contentTracking',

    addOptions() {
        return {
            debounceDelay: CONTENT_TRACKING_CONFIG.DEBOUNCE_DELAY,
            enableHashtags: CONTENT_TRACKING_CONFIG.ENABLE_HASHTAGS,
            enableAutoLink: CONTENT_TRACKING_CONFIG.ENABLE_AUTO_LINK,
            enableImageConversion: CONTENT_TRACKING_CONFIG.ENABLE_IMAGE_CONVERSION
        };
    },

    addStorage() {
        return {
            updateTimeout: null as ReturnType<typeof setTimeout> | null
        };
    },

    // ProseMirrorプラグインを追加するメソッド
    addProseMirrorPlugins() {
        const storage = this.storage;
        const options = this.options;

        return [
            // Plugin 1: ハッシュタグの装飾
            // ProseMirror Decoration: ドキュメントの見た目を変更（DOMに反映）
            ...(options.enableHashtags ? [
                new Plugin({
                    key: new PluginKey(CONTENT_TRACKING_CONFIG.PLUGIN_KEYS.HASHTAG_DECORATION),
                    state: {
                        init: (_, { doc }) => createHashtagDecorations(doc),
                        apply(tr, oldDecoSet, oldState, newState) {
                            // 固定状態の変更: doc は同じなので装飾だけを全体再計算
                            if (tr.getMeta(HASHTAG_PIN_CHANGED_META)) {
                                return createHashtagDecorations(tr.doc);
                            }
                            // ドキュメント変更時のみ再計算
                            if (!tr.docChanged) {
                                return oldDecoSet.map(tr.mapping, tr.doc);
                            }

                            const changedRange = getChangedRange(oldState.doc, newState.doc);
                            if (!changedRange) {
                                return oldDecoSet.map(tr.mapping, tr.doc);
                            }

                            const affectedBlocks = getChangedTextBlocks(
                                tr.doc,
                                changedRange.from,
                                changedRange.to
                            );
                            let nextDecoSet = oldDecoSet.map(tr.mapping, tr.doc);

                            if (affectedBlocks.length === 0) {
                                return nextDecoSet;
                            }

                            const decorationsToRemove = affectedBlocks.flatMap((block) =>
                                nextDecoSet.find(block.from, block.to)
                            );
                            if (decorationsToRemove.length > 0) {
                                nextDecoSet = nextDecoSet.remove(decorationsToRemove);
                            }

                            const decorationsToAdd = affectedBlocks.flatMap(
                                createHashtagDecorationsForTextBlock
                            );

                            return decorationsToAdd.length > 0
                                ? nextDecoSet.add(tr.doc, decorationsToAdd)
                                : nextDecoSet;
                        }
                    },
                    props: {
                        decorations(state) {
                            const decoSet = this.getState(state);
                            return decoSet ? splitHashtagDecorationsAtSuggestion(state, decoSet) : decoSet;
                        }
                    }
                })
            ] : []),

            // Plugin 2: URL/画像URLの動的変換
            // - 既存のリンクマークと検出URLの差分だけを更新（URL判定・判定解除）
            // - 画像URLを画像ノードに変換
            // ProseMirror appendTransaction: 他のトランザクション後に追加処理を実行
            ...(options.enableAutoLink || options.enableImageConversion ? [
                new Plugin({
                    key: new PluginKey(CONTENT_TRACKING_CONFIG.PLUGIN_KEYS.LINK_AND_IMAGE_CONVERSION),
                    appendTransaction: (transactions, oldState, newState) => {
                        // ドキュメント変更がある場合のみ処理
                        if (!transactions.some(tr => tr.docChanged)) return null;

                        if (transactions.some((tr) => tr.getMeta(CONTENT_TRACKING_META_KEY))) {
                            return null;
                        }

                        const changedRange = getChangedRange(oldState.doc, newState.doc);
                        if (!changedRange) {
                            return null;
                        }

                        const affectedBlocks = getChangedTextBlocks(
                            newState.doc,
                            changedRange.from,
                            changedRange.to
                        );
                        if (affectedBlocks.length === 0) {
                            return null;
                        }

                        // ペースト操作かどうかをチェック
                        const isPaste = transactions.some(tr => tr.getMeta('paste'));

                        // ペースト直後もURL処理を実行（リンク化を即座に適用）
                        // ただし、画像URLの変換のみ次の入力まで遅延する
                        // これにより、ペースト→Undoでテキストとリンクが一緒に戻る
                        const enableImageConversionForThisTr = !isPaste;

                        // URL/画像URL処理を実行
                        // - 既存リンクと検出URLの差分だけを更新（Tiptap Link拡張の検証ルールを適用）
                        // - 画像URLを画像ノードに変換（ペースト時はスキップ）
                        const resultTr = processUrlsAndImages(
                            newState,
                            options.enableAutoLink ?? true,
                            enableImageConversionForThisTr && !options.isMediaConversionDisabled?.() && (options.enableImageConversion ?? true),
                            affectedBlocks
                        );

                        // appendTransactionで返すトランザクションは
                        // デフォルトで元のトランザクションと同じ履歴エントリに統合される
                        // 
                        // Tiptap v3 UndoRedo拡張の仕様:
                        // appendTransactionは元のトランザクションに付随する変更として扱われ、
                        // 同じ履歴グループに統合される。これにより、Undo時に一緒に戻る。
                        // 
                        // addToHistory: false を明示的に設定して、
                        // このトランザクションが履歴として独立しないことを確認
                        if (resultTr) {
                            resultTr.setMeta('addToHistory', false);
                            resultTr.setMeta(CONTENT_TRACKING_META_KEY, true);
                        }

                        return resultTr;
                    }
                })
            ] : []),

            // Plugin 3: コンテンツ更新の追跡・通知
            // Debounce処理: 連続した変更を一定時間後にまとめて処理
            new Plugin({
                key: new PluginKey(CONTENT_TRACKING_CONFIG.PLUGIN_KEYS.CONTENT_UPDATE_TRACKER),
                state: {
                    init: () => null,
                    apply(tr) {
                        if (tr.docChanged) {
                            // 既存のタイムアウトをクリア
                            if (storage.updateTimeout) {
                                clearTimeout(storage.updateTimeout);
                            }

                            // 設定されたディレイ後にハッシュタグデータ更新とイベント発火
                            storage.updateTimeout = setTimeout(() => {
                                updateHashtagData(tr.doc);
                                window.dispatchEvent(new CustomEvent('editor-content-changed', {
                                    detail: { plainText: extractPostContentFromDoc(tr.doc).content }
                                }));
                            }, options.debounceDelay ?? CONTENT_TRACKING_CONFIG.DEBOUNCE_DELAY);
                        }
                        return null;
                    }
                }
            })
        ];
    },

    // 拡張破棄時にクリーンアップ処理を行うメソッド
    onDestroy() {
        if (this.storage.updateTimeout) {
            clearTimeout(this.storage.updateTimeout);
        }
    }
});
