import { Node, type Editor } from '@tiptap/core';
import { TextSelection } from '@tiptap/pm/state';
import { SvelteNodeViewRenderer } from 'svelte-tiptap';
import PollQuoteNodeView from '../../components/PollQuoteNodeView.svelte';
import {
    parsePollQuoteElement,
    POLL_QUOTE_ATTRIBUTE,
    POLL_QUOTE_DATA_ATTRIBUTE,
    POLL_QUOTE_NODE,
    serializePollQuoteData,
    type PollQuoteAttrs,
} from '../pollQuote';

/**
 * NIP-88 アンケートの引用カード。
 * 投稿本文・コピーでは `nostr:nevent…` の 1 行として扱い、エディター上ではカードとして表示する。
 */
export const PollQuote = Node.create({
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

    addNodeView() {
        return SvelteNodeViewRenderer(PollQuoteNodeView);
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
