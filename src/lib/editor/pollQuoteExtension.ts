import { Node, type Editor } from '@tiptap/core';
import type { Node as ProseMirrorNode } from '@tiptap/pm/model';
import { Plugin, PluginKey, TextSelection, type Transaction } from '@tiptap/pm/state';
import type { EditorView } from '@tiptap/pm/view';
import { SvelteNodeViewRenderer } from 'svelte-tiptap';
import PollQuoteNodeView from '../../components/PollQuoteNodeView.svelte';
import {
    parsePollQuoteElement,
    parsePollQuotePointer,
    POLL_QUOTE_ATTRIBUTE,
    POLL_QUOTE_DATA_ATTRIBUTE,
    POLL_QUOTE_NODE,
    serializePollQuoteData,
    type PollQuoteAttrs,
    type PollQuotePointer,
} from '../pollQuote';

/** 貼り付けた nevent が指すアンケートを取得する関数（取得できなければ null） */
export type ResolvePollQuote = (pointer: PollQuotePointer, signal: AbortSignal) => Promise<PollQuoteAttrs | null>;

export interface PollQuoteOptions {
    /** 未指定なら、貼り付けた nevent はテキストのまま（カードにしない） */
    resolve: ResolvePollQuote | null;
}

const pollQuotePasteKey = new PluginKey<PollQuotePointer[]>('pollQuotePaste');

function isPasteTransaction(tr: Transaction): boolean {
    return tr.getMeta('paste') === true || tr.getMeta('uiEvent') === 'paste';
}

/** 貼り付けで変わった範囲にある、nevent だけの段落（トップレベル）の参照を集める */
function collectPastedPollPointers(tr: Transaction): PollQuotePointer[] {
    let from = Number.POSITIVE_INFINITY;
    let to = Number.NEGATIVE_INFINITY;
    tr.mapping.maps.forEach((map, index) => {
        const rest = tr.mapping.slice(index + 1);
        map.forEach((_oldStart, _oldEnd, newStart, newEnd) => {
            from = Math.min(from, rest.map(newStart, -1));
            to = Math.max(to, rest.map(newEnd, 1));
        });
    });
    if (from > to) return [];
    const pointers: PollQuotePointer[] = [];
    tr.doc.nodesBetween(from, Math.min(to, tr.doc.content.size), (node) => {
        if (node.type.name !== 'paragraph') return false;
        const pointer = parsePollQuotePointer(node.textContent);
        if (pointer && !pointers.some((item) => item.uri === pointer.uri)) pointers.push(pointer);
        return false;
    });
    return pointers;
}

/** 参照だけの段落（トップレベル）を探す。見つからなければ null（貼り付け後に書き換えられた等） */
function findPointerParagraph(doc: ProseMirrorNode, uri: string): { node: ProseMirrorNode; pos: number } | null {
    let found: { node: ProseMirrorNode; pos: number } | null = null;
    doc.forEach((node, pos) => {
        if (found || node.type.name !== 'paragraph') return;
        if (parsePollQuotePointer(node.textContent)?.uri === uri) found = { node, pos };
    });
    return found;
}

/** 参照だけの段落をカードに置き換える。キャレットがその段落にあったら、カードの次の行へ移す */
function replacePointerParagraph(view: EditorView, attrs: PollQuoteAttrs): void {
    const { state } = view;
    const cardType = state.schema.nodes[POLL_QUOTE_NODE];
    const paragraphType = state.schema.nodes.paragraph;
    const target = findPointerParagraph(state.doc, attrs.uri);
    if (!cardType || !paragraphType || !target) return;

    const end = target.pos + target.node.nodeSize;
    const caretWasInside = state.selection.from >= target.pos && state.selection.to <= end;
    const card = cardType.create(attrs);
    const tr = state.tr.replaceWith(target.pos, end, card);
    if (caretWasInside) {
        const after = target.pos + card.nodeSize;
        if (tr.doc.nodeAt(after)?.type !== paragraphType) tr.insert(after, paragraphType.create());
        tr.setSelection(TextSelection.create(tr.doc, after + 1));
    }
    view.dispatch(tr);
}

/**
 * nevent / note だけの行を貼り付けたら、指しているイベントを取得し、
 * kind 1068（アンケート）ならその行を引用カードに置き換える。それ以外はテキストのまま。
 */
function createPollQuotePastePlugin(resolve: ResolvePollQuote): Plugin<PollQuotePointer[]> {
    return new Plugin<PollQuotePointer[]>({
        key: pollQuotePasteKey,
        state: {
            init: () => [],
            apply: (tr) => (isPasteTransaction(tr) ? collectPastedPollPointers(tr) : []),
        },
        view: () => {
            const controller = new AbortController();
            const pending = new Set<string>();
            // 同じ貼り付けを 2 回処理しない（状態が変わらないまま update が呼ばれることがある）
            let handled: PollQuotePointer[] | undefined;
            return {
                update: (view) => {
                    const pointers = pollQuotePasteKey.getState(view.state);
                    if (!pointers || pointers === handled) return;
                    handled = pointers;
                    for (const pointer of pointers) {
                        if (pending.has(pointer.uri)) continue;
                        pending.add(pointer.uri);
                        void resolve(pointer, controller.signal)
                            .catch(() => null)
                            .then((attrs) => {
                                pending.delete(pointer.uri);
                                if (!attrs || controller.signal.aborted || !view.editable) return;
                                replacePointerParagraph(view, attrs);
                            });
                    }
                },
                destroy: () => controller.abort(),
            };
        },
    });
}

/**
 * NIP-88 アンケートの引用カード。
 * 投稿本文・コピーでは `nostr:nevent…` の 1 行として扱い、エディター上ではカードとして表示する。
 */
export const PollQuote = Node.create<PollQuoteOptions>({
    name: POLL_QUOTE_NODE,
    group: 'block',
    atom: true,
    selectable: true,
    draggable: false,

    addAttributes() {
        return {
            uri: { default: '', rendered: false },
            question: { default: '', rendered: false },
            options: { default: [], rendered: false },
            pollType: { default: 'singlechoice', rendered: false },
            endsAt: { default: null, rendered: false },
        };
    },

    parseHTML() {
        return [{
            tag: `span[${POLL_QUOTE_ATTRIBUTE}]`,
            getAttrs: (element) => parsePollQuoteElement(
                (element as HTMLElement).getAttribute(POLL_QUOTE_ATTRIBUTE),
                (element as HTMLElement).getAttribute(POLL_QUOTE_DATA_ATTRIBUTE),
            ) ?? false,
        }];
    },

    renderHTML({ node }) {
        const attrs = node.attrs as PollQuoteAttrs;
        return ['span', {
            [POLL_QUOTE_ATTRIBUTE]: attrs.uri,
            [POLL_QUOTE_DATA_ATTRIBUTE]: serializePollQuoteData(attrs),
            class: 'editor-poll-quote',
        }, attrs.question || attrs.uri];
    },

    renderText({ node }) {
        return node.attrs.uri;
    },

    addOptions() {
        return { resolve: null };
    },

    addNodeView() {
        return SvelteNodeViewRenderer(PollQuoteNodeView);
    },

    addProseMirrorPlugins() {
        return this.options.resolve ? [createPollQuotePastePlugin(this.options.resolve)] : [];
    },
});

/**
 * アンケート引用カードを、キャレットのある段落の次の行へブロックとして挿入する（1 回の undo で戻る）。
 * キャレットは元の段落に残す。空のエディターなら「空行（キャレット）→ カード」の並びになり、
 * カードの上に本文を書ける。段落を分割しないので、入力済みの文も途中で切れない。
 * スキーマにカードが無い場合は false を返し、呼び出し側が URI のテキスト挿入に切り替える。
 */
export function insertPollQuote(editor: Editor, attrs: PollQuoteAttrs): boolean {
    const pollType = editor.schema.nodes[POLL_QUOTE_NODE];
    if (!pollType) return false;
    const node = pollType.create(attrs);
    return editor
        .chain()
        .focus()
        .command(({ tr }) => {
            const { selection } = tr;
            const { $from } = selection;
            // テキスト段落内ならその段落の直後、カード等のブロック選択中ならその直後
            const insertPos = $from.depth >= 1 ? $from.after(1) : selection.to;
            tr.insert(insertPos, node);
            if ($from.depth >= 1) {
                // キャレットは元の段落の同じ位置（挿入位置より前なので位置は変わらない）
                tr.setSelection(TextSelection.create(tr.doc, selection.from, selection.to));
            } else {
                // ブロック選択中だった場合は、新しいカードを選ばずに元の選択を保つ
                tr.setSelection(selection.map(tr.doc, tr.mapping));
            }
            return true;
        })
        .scrollIntoView()
        .run();
}
