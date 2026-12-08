import { Node, mergeAttributes } from '@tiptap/core';
import { SvelteNodeViewRenderer } from 'svelte-tiptap';
import SvelteAudioNode from '../../components/SvelteAudioNode.svelte';

/**
 * 音声ファイル用のブロックノード。
 * 投稿時は画像・動画と同様に src の URL を1行として出力する。
 */
export const Audio = Node.create({
    name: 'audio',

    group: 'block',

    draggable: false,

    addAttributes() {
        return {
            src: {
                default: null,
            },
            isPlaceholder: {
                default: false,
            },
            alt: {
                default: null,
            },
            size: {
                default: null,
            },
            uploadProtocol: {
                default: null,
            },
            m: {
                default: null,
            },
            ox: {
                default: null,
            },
            x: {
                default: null,
            },
        };
    },

    parseHTML() {
        return [
            {
                tag: 'audio[src]',
            },
        ];
    },

    renderHTML({ HTMLAttributes }) {
        return ['audio', mergeAttributes(HTMLAttributes, { controls: true })];
    },

    addNodeView() {
        return SvelteNodeViewRenderer(SvelteAudioNode);
    },
});
