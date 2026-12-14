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
 * アンケート引用カードをキャレット位置へブロックとして挿入する（1 回の undo で戻る）。
 * 挿入後はカードの後ろの段落へキャレットを移し、続けて本文を書けるようにする。
 * スキーマにカードが無い場合は false を返し、呼び出し側が URI のテキスト挿入に切り替える。
 */
export function insertPollQuote(editor: Editor, attrs: PollQuoteAttrs): boolean {
    if (!editor.schema.nodes[POLL_QUOTE_NODE]) return false;
    return editor
        .chain()
        .focus()
        .insertContentAt(editor.state.selection, { type: POLL_QUOTE_NODE, attrs })
        .command(({ tr, state }) => {
            // 挿入直後はカードが選択され、そのまま入力するとカードが置き換わる
            const { from, to } = tr.selection;
            if (from === to) return true;
            if (!tr.doc.resolve(to).nodeAfter?.isTextblock) {
                tr.insert(to, state.schema.nodes.paragraph.create());
            }
            tr.setSelection(TextSelection.create(tr.doc, to + 1));
            return true;
        })
        .scrollIntoView()
        .run();
}
