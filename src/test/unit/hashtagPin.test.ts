import { afterEach, describe, expect, it } from 'vitest';
import { Editor } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import { TextSelection } from '@tiptap/pm/state';
import { ContentTrackingExtension } from '../../lib/editor/contentTracking';
import { deleteHashtagRange, getHashtagAtSelection, refreshHashtagPinDecorations } from '../../lib/editor/hashtagPin';
import { hashtagPinStore, selectPinnedHashtags } from '../../stores/tagsStore.svelte';
import { Extension } from '@tiptap/core';
import Suggestion from '@tiptap/suggestion';
import { HASHTAG_SUGGESTION_PLUGIN_KEY } from '../../lib/editor/hashtagSuggestionPluginKey';

// 本番のハッシュタグサジェストと同じ key・char を持つ最小構成（描画なし）
const TestHashtagSuggestion = Extension.create({
    name: 'testHashtagSuggestion',
    addProseMirrorPlugins() {
        return [Suggestion({
            editor: this.editor,
            pluginKey: HASHTAG_SUGGESTION_PLUGIN_KEY,
            char: '#',
            allowedPrefixes: [' '],
            items: () => [],
        })];
    },
});

function createEditor(content: string): Editor {
    return new Editor({
        extensions: [StarterKit, ContentTrackingExtension.configure({ enableAutoLink: false, enableImageConversion: false })],
        content,
    });
}

function setCaret(editor: Editor, pos: number) {
    editor.view.dispatch(editor.state.tr.setSelection(TextSelection.create(editor.state.doc, pos)));
}

afterEach(() => {
    hashtagPinStore.reset();
});

describe('hashtagPinStore', () => {
    it('タグ名を小文字・# なしで固定し、toggle で解除する', () => {
        expect(hashtagPinStore.toggle('#Nostr')).toBe(true);
        expect(hashtagPinStore.has('nostr')).toBe(true);
        expect(hashtagPinStore.has('NOSTR')).toBe(true);
        expect(hashtagPinStore.toggle('nostr')).toBe(false);
        expect(hashtagPinStore.values).toEqual([]);
    });

    it('selectPinnedHashtags は投稿時の表記・初出順で固定タグだけを返す', () => {
        hashtagPinStore.replace(['b', 'a', 'missing']);
        expect(selectPinnedHashtags(['A', 'c', 'B', 'a'])).toEqual(['A', 'B']);
    });
});

describe('getHashtagAtSelection', () => {
    it('キャレットがハッシュタグの内側か直後なら範囲を返す', () => {
        const editor = createEditor('<p>hello #nostr world</p>');
        try {
            // "#" は位置 7、"nostr" の直後は 13
            setCaret(editor, 7);
            expect(getHashtagAtSelection(editor.state)).toBeNull();
            setCaret(editor, 9);
            expect(getHashtagAtSelection(editor.state)).toEqual({ from: 7, to: 13, hashtag: 'nostr' });
            setCaret(editor, 13);
            expect(getHashtagAtSelection(editor.state)?.hashtag).toBe('nostr');
            setCaret(editor, 15);
            expect(getHashtagAtSelection(editor.state)).toBeNull();
        } finally {
            editor.destroy();
        }
    });

    it('範囲選択中は null', () => {
        const editor = createEditor('<p>#nostr</p>');
        try {
            editor.view.dispatch(editor.state.tr.setSelection(TextSelection.create(editor.state.doc, 2, 5)));
            expect(getHashtagAtSelection(editor.state)).toBeNull();
        } finally {
            editor.destroy();
        }
    });
});

describe('ハッシュタグ固定の装飾', () => {
    it('固定変更の meta で pinned class を付け外しし、doc と undo 履歴を変えない', () => {
        const editor = createEditor('<p>#nostr #other</p>');
        try {
            const docBefore = editor.state.doc;
            expect(editor.view.dom.querySelectorAll('.hashtag')).toHaveLength(2);
            expect(editor.view.dom.querySelector('.hashtag.pinned')).toBeNull();

            hashtagPinStore.toggle('Nostr');
            refreshHashtagPinDecorations(editor.view);

            const pinned = editor.view.dom.querySelectorAll('.hashtag.pinned');
            expect(pinned).toHaveLength(1);
            expect(pinned[0].textContent).toBe('#nostr');
            expect(editor.state.doc).toBe(docBefore);
            expect(editor.can().undo()).toBe(false);

            hashtagPinStore.toggle('nostr');
            refreshHashtagPinDecorations(editor.view);
            expect(editor.view.dom.querySelector('.hashtag.pinned')).toBeNull();
        } finally {
            editor.destroy();
        }
    });

    it('入力で新しく現れた固定ハッシュタグにも pinned class が付く', () => {
        hashtagPinStore.replace(['tag']);
        const editor = createEditor('<p>text</p>');
        try {
            editor.commands.insertContentAt(editor.state.doc.content.size - 1, ' #tag');
            expect(editor.view.dom.querySelector('.hashtag.pinned')?.textContent).toBe('#tag');
        } finally {
            editor.destroy();
        }
    });
});

describe('サジェスト入力中のハッシュタグ分割', () => {
    it('キャレット位置で分かれた span に head / tail の目印を付ける', () => {
        const editor = new Editor({
            extensions: [
                StarterKit,
                ContentTrackingExtension.configure({ enableAutoLink: false, enableImageConversion: false }),
                TestHashtagSuggestion,
            ],
            content: '<p>hello #nostr</p>',
        });
        try {
            editor.commands.focus();
            // "#n|ostr" にキャレットを置く（'#' は位置 7）
            setCaret(editor, 9);
            const spans = [...editor.view.dom.querySelectorAll('.hashtag')];
            expect(spans.map((span) => span.textContent)).toEqual(['#n', 'ostr']);
            expect(spans[0].classList.contains('suggestion')).toBe(true);
            expect(spans[0].classList.contains('hashtag-split-head')).toBe(true);
            expect(spans[1].classList.contains('hashtag-split-tail')).toBe(true);

            // 末尾にキャレットがあれば分割しない
            setCaret(editor, 13);
            const whole = [...editor.view.dom.querySelectorAll('.hashtag')];
            expect(whole).toHaveLength(1);
            expect(whole[0].className).not.toMatch(/hashtag-split/);
        } finally {
            editor.destroy();
        }
    });
});

describe('deleteHashtagRange', () => {
    it('ハッシュタグと直後の空白を1つ消し、1回の undo で戻せる', () => {
        const editor = createEditor('<p>hello #nostr world</p>');
        try {
            deleteHashtagRange(editor.view, { from: 7, to: 13 });
            expect(editor.getText()).toBe('hello world');
            editor.commands.undo();
            expect(editor.getText()).toBe('hello #nostr world');
        } finally {
            editor.destroy();
        }
    });

    it('末尾のハッシュタグは直前の空白を消す', () => {
        const editor = createEditor('<p>hello #nostr</p>');
        try {
            deleteHashtagRange(editor.view, { from: 7, to: 13 });
            expect(editor.getText()).toBe('hello');
        } finally {
            editor.destroy();
        }
    });
});
