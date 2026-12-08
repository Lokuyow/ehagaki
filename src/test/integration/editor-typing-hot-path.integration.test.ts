import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Editor, Node } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import { TextSelection } from '@tiptap/pm/state';
import { ContentTrackingExtension } from '../../lib/editor/contentTracking';
import UniqueID from '../../lib/editor/uniqueIdExtension';
import { mediaFreePlacementStore } from '../../stores/uploadStore.svelte';
import { mediaGalleryStore } from '../../stores/mediaGalleryStore.svelte';

// src/test/setup.ts replaces uploadStore with a plain mock object.
const freePlacement = mediaFreePlacementStore as unknown as { value: boolean };

vi.mock('virtual:pwa-register/svelte', () => ({
    useRegisterSW: () => ({
        needRefresh: false,
        updateServiceWorker: vi.fn(),
    }),
}));

/**
 * Pins the composer's per-keystroke behavior (Issue #659 Step 1):
 * dynamic link marks, image URL conversion, undo grouping and UniqueID
 * de-duplication. These must stay identical when the hot path is optimized.
 */

interface LinkRange {
    text: string;
    href: string;
    from: number;
    to: number;
}

function collectLinks(editor: Editor): LinkRange[] {
    const links: LinkRange[] = [];
    editor.state.doc.descendants((node, pos) => {
        if (!node.isText) return;
        const mark = node.marks.find((m) => m.type.name === 'link');
        if (!mark) return;
        const last = links[links.length - 1];
        if (last && last.to === pos && last.href === mark.attrs.href) {
            last.to = pos + node.nodeSize;
            last.text += node.text ?? '';
            return;
        }
        links.push({ text: node.text ?? '', href: mark.attrs.href, from: pos, to: pos + node.nodeSize });
    });
    return links;
}

function typeText(editor: Editor, value: string): void {
    for (const char of value) {
        const { from, to } = editor.state.selection;
        editor.view.dispatch(editor.state.tr.insertText(char, from, to));
    }
}

function setCursor(editor: Editor, pos: number): void {
    editor.view.dispatch(
        editor.state.tr.setSelection(TextSelection.create(editor.state.doc, pos)),
    );
}

function mediaIds(editor: Editor): string[] {
    const ids: string[] = [];
    editor.state.doc.descendants((node) => {
        if (node.type.name === 'image' || node.type.name === 'video') {
            ids.push(node.attrs.id);
        }
    });
    return ids;
}

// Minimal schema-compatible video node (the real one mounts a Svelte NodeView).
const Video = Node.create({
    name: 'video',
    group: 'block',
    atom: true,
    addAttributes() {
        return { src: { default: null }, isPlaceholder: { default: null } };
    },
    parseHTML() {
        return [{ tag: 'video[src]' }];
    },
    renderHTML({ HTMLAttributes }) {
        return ['video', HTMLAttributes];
    },
});

/** Replaces the document outside undo history, as a restored draft would. */
function seed(editor: Editor, html: string): void {
    editor.chain().setMeta('addToHistory', false).setContent(html).run();
}

function createEditor(options: { imageConversion?: boolean; content?: string } = {}): Editor {
    const editor = new Editor({
        extensions: [
            StarterKit.configure({
                link: { autolink: false, linkOnPaste: true, openOnClick: false },
            }),
            Image.extend({
                addAttributes() {
                    return {
                        ...this.parent?.(),
                        isPlaceholder: { default: null },
                    };
                },
            }),
            Video,
            UniqueID.configure({ types: ['image', 'video'], attributeName: 'id' }),
            ContentTrackingExtension.configure({
                enableAutoLink: true,
                enableImageConversion: options.imageConversion ?? false,
                enableHashtags: true,
            }),
        ],
        content: '',
    });
    if (options.content) seed(editor, options.content);
    return editor;
}

describe('composer typing hot path', () => {
    let editor: Editor;
    let previousFreePlacement: boolean;

    beforeEach(() => {
        previousFreePlacement = freePlacement.value;
        freePlacement.value = true;
        mediaGalleryStore.clearAll();
    });

    afterEach(() => {
        editor?.destroy();
        freePlacement.value = previousFreePlacement;
        mediaGalleryStore.clearAll();
    });

    describe('リンクマークの維持と再判定', () => {
        it('URL を含む段落で URL の後に文字を打ってもリンク範囲と href が変わらない', () => {
            editor = createEditor({ content: '<p>see https://example.com/page</p>' });
            const before = collectLinks(editor);
            expect(before).toEqual([
                { text: 'https://example.com/page', href: 'https://example.com/page', from: 5, to: 29 },
            ]);

            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, ' and more text');

            expect(editor.getText()).toBe('see https://example.com/page and more text');
            expect(collectLinks(editor)).toEqual(before);
        });

        it('URL の前に文字を打つとリンクは同じ href のまま位置だけずれる', () => {
            editor = createEditor({ content: '<p>https://example.com</p>' });
            setCursor(editor, 1);
            typeText(editor, 'go ');

            expect(collectLinks(editor)).toEqual([
                { text: 'https://example.com', href: 'https://example.com', from: 4, to: 23 },
            ]);
        });

        it('URL 末尾に文字を足すと href がリンク範囲とともに更新される', () => {
            editor = createEditor({ content: '<p>https://example.com</p>' });
            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, '/abc');

            expect(collectLinks(editor)).toEqual([
                { text: 'https://example.com/abc', href: 'https://example.com/abc', from: 1, to: 24 },
            ]);
        });

        it('URL 内の 1 文字を同じ長さで置換すると範囲は同じでも href が更新される', () => {
            editor = createEditor({ content: '<p>https://example.com/a</p>' });
            const pos = editor.state.doc.content.size - 2; // the trailing "a"
            editor.view.dispatch(editor.state.tr.insertText('b', pos, pos + 1));

            expect(collectLinks(editor)).toEqual([
                { text: 'https://example.com/b', href: 'https://example.com/b', from: 1, to: 22 },
            ]);
        });

        it('同じ段落に同一 URL が 2 つあれば両方リンクされ、片方の後に入力しても維持される', () => {
            editor = createEditor({ content: '<p>https://a.example.com x https://a.example.com</p>' });
            expect(collectLinks(editor).map((l) => l.href)).toEqual([
                'https://a.example.com',
                'https://a.example.com',
            ]);

            setCursor(editor, 23); // between the space after the first URL and "x"
            typeText(editor, 'yz');
            expect(collectLinks(editor).map((l) => [l.text, l.href])).toEqual([
                ['https://a.example.com', 'https://a.example.com'],
                ['https://a.example.com', 'https://a.example.com'],
            ]);
        });

        it('href と表示テキストが食い違う既存リンクは段落編集時に表示テキストへ合わせて再判定される', () => {
            editor = createEditor();
            // Seed a mismatched link without triggering content tracking.
            const { schema } = editor.state;
            const seeded = schema.nodes.paragraph.create(null, [
                schema.text('https://b.example.com', [schema.marks.link.create({ href: 'https://a.example.com' })]),
                schema.text(' '),
            ]);
            editor.view.dispatch(
                editor.state.tr
                    .replaceWith(0, editor.state.doc.content.size, seeded)
                    .setMeta('content-tracking-normalized', true),
            );
            expect(collectLinks(editor)[0]?.href).toBe('https://a.example.com');

            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, 'x');
            expect(collectLinks(editor)).toEqual([
                { text: 'https://b.example.com', href: 'https://b.example.com', from: 1, to: 22 },
            ]);
        });

        it('URL ではないテキストに付いたリンクは段落編集時に解除される', () => {
            editor = createEditor();
            const { schema } = editor.state;
            const seeded = schema.nodes.paragraph.create(null, [
                schema.text('label', [schema.marks.link.create({ href: 'https://a.example.com' })]),
            ]);
            editor.view.dispatch(
                editor.state.tr
                    .replaceWith(0, editor.state.doc.content.size, seeded)
                    .setMeta('content-tracking-normalized', true),
            );
            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, '!');
            expect(collectLinks(editor)).toEqual([]);
            expect(editor.getText()).toBe('label!');
        });

        it('別段落での入力は他段落のリンクに触れない', () => {
            editor = createEditor({ content: '<p>https://example.com</p><p>text</p>' });
            const before = collectLinks(editor);
            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, ' more');
            expect(collectLinks(editor)).toEqual(before);
        });

        it('URL を含む段落への入力でもキャレット位置は入力位置の直後に保たれる', () => {
            editor = createEditor({ content: '<p>https://example.com end</p>' });
            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, 'ing');
            const { from, to } = editor.state.selection;
            expect(from).toBe(to);
            expect(from).toBe(editor.state.doc.content.size - 1);
            expect(editor.getText()).toBe('https://example.com ending');
        });

        it('ハッシュタグ装飾は URL を含む段落への入力後も維持される', () => {
            editor = createEditor({ content: '<p>#tag https://example.com</p>' });
            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, ' x');
            expect(editor.view.dom.querySelectorAll('.hashtag').length).toBe(1);
        });
    });

    describe('Undo/Redo の履歴グループ', () => {
        it('URL を含む段落での連続入力は 1 回の Undo でまとめて戻り、リンクも元の状態に戻る', () => {
            editor = createEditor({ content: '<p>see https://example.com</p>' });
            const linksBefore = collectLinks(editor);
            const textBefore = editor.getText();

            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, '/path');
            expect(collectLinks(editor)[0]?.href).toBe('https://example.com/path');

            editor.commands.undo();
            expect(editor.getText()).toBe(textBefore);
            expect(collectLinks(editor)).toEqual(linksBefore);

            editor.commands.redo();
            expect(editor.getText()).toBe('see https://example.com/path');
            expect(collectLinks(editor)[0]?.href).toBe('https://example.com/path');
        });

        it('URL を入力して確定させたあと Undo すると URL テキストごと消えリンクも残らない', () => {
            editor = createEditor();
            typeText(editor, 'https://example.com');
            expect(collectLinks(editor).map((l) => l.href)).toEqual(['https://example.com']);

            editor.commands.undo();
            expect(editor.getText()).toBe('');
            expect(collectLinks(editor)).toEqual([]);
        });
    });

    describe('画像 URL 変換', () => {
        it('画像 URL を手入力すると最後の文字で画像ノードへ変換される', () => {
            editor = createEditor({ imageConversion: true, content: '<p>before</p><p></p>' });
            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, 'https://example.com/a.png');

            expect(mediaIds(editor)).toHaveLength(1);
            expect(editor.getText()).not.toContain('https://example.com/a.png');
            expect(editor.getText()).toContain('before');
        });

        it('手入力の画像変換直後の Undo は画像を URL テキストへ戻さない (現行仕様の固定)', () => {
            // The conversion replaces the typed text in an addToHistory:false
            // transaction, so the typed steps map away and undo has no effect.
            // Pinned so hot-path optimization does not change history silently.
            editor = createEditor({ imageConversion: true, content: '<p>before</p><p></p>' });
            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, 'https://example.com/a.png');
            const html = editor.getHTML();

            editor.commands.undo();
            expect(editor.getHTML()).toBe(html);
        });

        it('画像 URL の後ろにある通常 URL のリンクは画像変換で失われない', () => {
            editor = createEditor({
                imageConversion: true,
                content: '<p>x https://b.example.com</p>',
            });
            expect(collectLinks(editor).map((l) => l.href)).toEqual(['https://b.example.com']);

            // Replace the leading "x" with an image URL typed character by character.
            editor.view.dispatch(editor.state.tr.delete(1, 2));
            setCursor(editor, 1);
            typeText(editor, 'https://a.example.com/x.png');

            expect(mediaIds(editor)).toHaveLength(1);
            expect(collectLinks(editor).map((l) => [l.text, l.href])).toEqual([
                ['https://b.example.com', 'https://b.example.com'],
            ]);
        });

        it('画像 URL と通常 URL を含む段落を一度に挿入しても通常 URL はリンクされる', () => {
            editor = createEditor({ imageConversion: true });
            editor.commands.setContent('<p>https://a.example.com/x.png https://b.example.com</p>');

            expect(mediaIds(editor)).toHaveLength(1);
            expect(collectLinks(editor).map((l) => [l.text, l.href])).toEqual([
                ['https://b.example.com', 'https://b.example.com'],
            ]);
        });

        it('ギャラリーモードでは画像 URL テキストを削除してギャラリーへ追加し、後続 URL のリンクは保つ', () => {
            freePlacement.value = false;
            editor = createEditor({ imageConversion: true });
            editor.commands.setContent('<p>https://a.example.com/x.png https://b.example.com</p>');

            expect(mediaGalleryStore.items.map((item) => item.src)).toEqual([
                'https://a.example.com/x.png',
            ]);
            expect(mediaIds(editor)).toHaveLength(0);
            expect(collectLinks(editor).map((l) => l.href)).toEqual(['https://b.example.com']);
        });

        it('1 回の処理で変換される画像 URL は段落ごとに 1 つで、2 つ目はリンクされない (既存仕様)', () => {
            editor = createEditor({ imageConversion: true });
            editor.commands.setContent('<p>https://a.example.com/x.png https://c.example.com/y.png</p>');

            expect(mediaIds(editor)).toHaveLength(1);
            expect(editor.getText()).toContain('https://c.example.com/y.png');
            expect(collectLinks(editor)).toEqual([]);
        });
    });

    describe('UniqueID', () => {
        it('テキスト入力では既存メディアの ID が変わらない', () => {
            editor = createEditor({
                content: '<p>a</p><img src="https://example.com/1.png"><video src="https://example.com/1.mp4"></video><p>b</p>',
            });
            const ids = mediaIds(editor);
            expect(ids).toHaveLength(2);
            expect(ids.every(Boolean)).toBe(true);

            setCursor(editor, 2);
            typeText(editor, 'typed text https://example.com');
            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, ' tail');

            expect(mediaIds(editor)).toEqual(ids);
        });

        it('既存メディアと同じ ID を持つ画像を挿入すると新しい ID に振り直される', () => {
            editor = createEditor({ content: '<img src="https://example.com/1.png"><p>x</p>' });
            const [originalId] = mediaIds(editor);
            const { schema } = editor.state;
            const duplicate = schema.nodes.image.create({ src: 'https://example.com/1.png', id: originalId });
            editor.view.dispatch(editor.state.tr.insert(editor.state.doc.content.size, duplicate));

            const ids = mediaIds(editor);
            expect(ids).toHaveLength(2);
            expect(ids[0]).toBe(originalId);
            expect(ids[1]).toBeTruthy();
            expect(ids[1]).not.toBe(originalId);
        });

        it('テキストと ID なし画像を同じトランザクションで挿入しても画像に ID が付く', () => {
            editor = createEditor({ content: '<p>x</p>' });
            const { schema } = editor.state;
            const tr = editor.state.tr.insertText('typed', 2);
            tr.insert(tr.doc.content.size, schema.nodes.image.create({ src: 'https://example.com/2.png' }));
            editor.view.dispatch(tr);

            const ids = mediaIds(editor);
            expect(ids).toHaveLength(1);
            expect(ids[0]).toBeTruthy();
        });

        it('画像の id 属性を空にする属性変更では ID が再生成される', () => {
            editor = createEditor({ content: '<img src="https://example.com/1.png"><p>x</p>' });
            editor.view.dispatch(editor.state.tr.setNodeMarkup(0, undefined, {
                ...editor.state.doc.nodeAt(0)!.attrs,
                id: null,
            }));
            expect(mediaIds(editor)[0]).toBeTruthy();
        });

        it('離れた 2 か所の変更を含むトランザクションでも後方の画像の重複 ID は解消される', () => {
            editor = createEditor({ content: '<p>head</p><img src="https://example.com/1.png"><p>tail</p>' });
            const [originalId] = mediaIds(editor);
            const { schema } = editor.state;
            const tr = editor.state.tr.insertText('!', 1);
            tr.insert(tr.doc.content.size, schema.nodes.image.create({ src: 'https://example.com/1.png', id: originalId }));
            editor.view.dispatch(tr);

            const ids = mediaIds(editor);
            expect(ids).toHaveLength(2);
            expect(new Set(ids).size).toBe(2);
        });

        it('メディアを含む状態の Undo/Redo でも ID の一意性が保たれる', () => {
            editor = createEditor({ content: '<img src="https://example.com/1.png"><p>x</p>' });
            const [originalId] = mediaIds(editor);
            const { schema } = editor.state;
            editor.view.dispatch(editor.state.tr.insert(
                editor.state.doc.content.size,
                schema.nodes.image.create({ src: 'https://example.com/1.png', id: originalId }),
            ));
            editor.commands.undo();
            expect(mediaIds(editor)).toEqual([originalId]);
            editor.commands.redo();
            const ids = mediaIds(editor);
            expect(ids).toHaveLength(2);
            expect(new Set(ids).size).toBe(2);
        });
    });
});
