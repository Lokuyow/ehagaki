import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const counters = vi.hoisted(() => ({
    findChildrenCalls: 0,
}));

vi.mock('virtual:pwa-register/svelte', () => ({
    useRegisterSW: () => ({
        needRefresh: false,
        updateServiceWorker: vi.fn(),
    }),
}));

vi.mock('@tiptap/core', async (importOriginal) => {
    const actual = await importOriginal<typeof import('@tiptap/core')>();
    return {
        ...actual,
        findChildren: (...args: Parameters<typeof actual.findChildren>) => {
            counters.findChildrenCalls += 1;
            return actual.findChildren(...args);
        },
    };
});

import { Editor, Node } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import { Node as PMNode } from '@tiptap/pm/model';
import { TextSelection, type Transaction } from '@tiptap/pm/state';
import { ContentTrackingExtension } from '../../lib/editor/contentTracking';
import UniqueID from '../../lib/editor/uniqueIdExtension';
import { resolveLivePostEligibility } from '../../lib/utils/editorDocumentUtils';
import { mediaFreePlacementStore } from '../../stores/uploadStore.svelte';
import { mediaGalleryStore } from '../../stores/mediaGalleryStore.svelte';

const freePlacement = mediaFreePlacementStore as unknown as { value: boolean };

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

function createEditor(options: {
    enableAutoLink?: boolean;
    imageConversion?: boolean;
    content?: string;
} = {}): Editor {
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
                enableAutoLink: options.enableAutoLink ?? true,
                enableImageConversion: options.imageConversion ?? false,
                enableHashtags: true,
            }),
        ],
        content: '',
    });
    if (options.content) {
        editor.chain().setMeta('addToHistory', false).setContent(options.content).run();
    }
    return editor;
}

function trackNormalizedAppends(editor: Editor): { getCount: () => number; reset: () => void } {
    let count = 0;
    editor.on('transaction', ({ appendedTransactions }: { appendedTransactions: Transaction[] }) => {
        for (const tr of appendedTransactions) {
            if (tr.getMeta('content-tracking-normalized') === true) {
                count += 1;
            }
        }
    });
    return {
        getCount: () => count,
        reset: () => {
            count = 0;
        },
    };
}

describe('composer typing hot-path optimization', () => {
    let editor: Editor;
    let previousFreePlacement: boolean;

    beforeEach(() => {
        previousFreePlacement = freePlacement.value;
        freePlacement.value = true;
        mediaGalleryStore.clearAll();
        counters.findChildrenCalls = 0;
    });

    afterEach(() => {
        editor?.destroy();
        freePlacement.value = previousFreePlacement;
        mediaGalleryStore.clearAll();
        vi.restoreAllMocks();
    });

    describe('ContentTracking 差分リンク更新 (appendTransaction 抑制)', () => {
        it('URL を含む段落で URL の後・前に連続入力しても余分な appendTransaction を発行しない', () => {
            editor = createEditor({ content: '<p>see https://example.com/page end</p>' });
            const tracker = trackNormalizedAppends(editor);

            // URL の後ろに入力
            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, ' more text');
            expect(tracker.getCount()).toBe(0);

            // URL の前に入力
            setCursor(editor, 1);
            typeText(editor, 'prefix ');
            expect(tracker.getCount()).toBe(0);

            expect(collectLinks(editor)).toEqual([
                {
                    text: 'https://example.com/page',
                    href: 'https://example.com/page',
                    from: 12,
                    to: 36,
                },
            ]);
        });

        it('既存リンクの延長・短縮・2つのURLのうち1つだけの部分変更を正しく反映する', () => {
            editor = createEditor({ content: '<p>https://first.example.com and https://second.example.com/ab</p>' });
            const tracker = trackNormalizedAppends(editor);

            // 2つ目の URL 末尾を延長
            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, 'c');
            expect(tracker.getCount()).toBe(1);
            expect(collectLinks(editor).map((l) => l.href)).toEqual([
                'https://first.example.com',
                'https://second.example.com/abc',
            ]);

            // 2つ目の URL 末尾を1文字削除して短縮
            tracker.reset();
            const end = editor.state.doc.content.size - 1;
            editor.view.dispatch(editor.state.tr.delete(end - 1, end));
            expect(tracker.getCount()).toBe(1);
            expect(collectLinks(editor).map((l) => l.href)).toEqual([
                'https://first.example.com',
                'https://second.example.com/ab',
            ]);

            // 1つ目の URL の先頭サブドメインを1文字変更 ("first" -> "f1rst")
            tracker.reset();
            editor.view.dispatch(editor.state.tr.insertText('1', 10, 11));
            expect(tracker.getCount()).toBe(1);
            expect(collectLinks(editor).map((l) => l.href)).toEqual([
                'https://f1rst.example.com',
                'https://second.example.com/ab',
            ]);
        });

        it('URL 内の :// を壊してリンク解除した後の追加入力では再発火しない', () => {
            editor = createEditor({ content: '<p>https://example.com/path</p>' });
            const tracker = trackNormalizedAppends(editor);

            // "https://" の ":" (pos 6..7) を削除 -> URL でなくなるためリンク解除
            editor.view.dispatch(editor.state.tr.delete(6, 7));
            expect(tracker.getCount()).toBe(1);
            expect(collectLinks(editor)).toEqual([]);

            // 以降の入力では no-op のため appendTransaction は増えない
            tracker.reset();
            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, ' tail');
            expect(tracker.getCount()).toBe(0);
        });

        it('href が表示テキストと食い違う既存リンクは初回正規化後に no-op になる', () => {
            editor = createEditor();
            const { schema } = editor.state;
            const seeded = schema.nodes.paragraph.create(null, [
                schema.text('https://b.example.com', [schema.marks.link.create({ href: 'https://a.example.com' })]),
                schema.text(' tail'),
            ]);
            editor.view.dispatch(
                editor.state.tr
                    .replaceWith(0, editor.state.doc.content.size, seeded)
                    .setMeta('content-tracking-normalized', true),
            );
            const tracker = trackNormalizedAppends(editor);

            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, '1');
            expect(tracker.getCount()).toBe(1);
            expect(collectLinks(editor)[0]?.href).toBe('https://b.example.com');

            // 2打鍵目以降は一致しているため appendTransaction 0
            tracker.reset();
            typeText(editor, '23');
            expect(tracker.getCount()).toBe(0);
        });

        it('太字で複数テキストノードに分割されたリンクでも、後続入力で余分な appendTransaction を発行しない', () => {
            editor = createEditor({ content: '<p>https://example.com/<strong>bold</strong>/tail end</p>' });
            expect(collectLinks(editor)).toEqual([
                {
                    text: 'https://example.com/bold/tail',
                    href: 'https://example.com/bold/tail',
                    from: 1,
                    to: 30,
                },
            ]);
            const tracker = trackNormalizedAppends(editor);

            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, 'ing');
            expect(tracker.getCount()).toBe(0);
            expect(collectLinks(editor)[0]?.href).toBe('https://example.com/bold/tail');
        });

        it('2 つのリンクの間の空白を消して 1 つの URL になると、1 つのリンクへまとめ直す', () => {
            editor = createEditor({ content: '<p>https://a.example.com/x https://b.example.com</p>' });
            expect(collectLinks(editor)).toHaveLength(2);
            const space = 1 + 'https://a.example.com/x'.length;
            editor.view.dispatch(editor.state.tr.delete(space, space + 1));

            expect(collectLinks(editor)).toEqual([
                {
                    text: 'https://a.example.com/xhttps://b.example.com',
                    href: 'https://a.example.com/xhttps://b.example.com',
                    from: 1,
                    to: 45,
                },
            ]);
        });

        it('URL の途中に空白を入れて短くなった場合、前半だけリンクし後半は再判定する', () => {
            editor = createEditor({ content: '<p>https://example.com/abc</p>' });
            const tracker = trackNormalizedAppends(editor);
            const pos = 1 + 'https://example.com/'.length;
            editor.view.dispatch(editor.state.tr.insertText(' ', pos));

            expect(tracker.getCount()).toBe(1);
            expect(collectLinks(editor)).toEqual([
                { text: 'https://example.com/', href: 'https://example.com/', from: 1, to: 21 },
            ]);
            expect(editor.getText()).toBe('https://example.com/ abc');
        });

        it('enableAutoLink が false でも画像 URL 変換は動作する', () => {
            editor = createEditor({ enableAutoLink: false, imageConversion: true, content: '<p></p>' });
            typeText(editor, 'https://example.com/pic.png');

            const images: string[] = [];
            editor.state.doc.descendants((node) => {
                if (node.type.name === 'image') {
                    images.push(node.attrs.src);
                }
            });
            expect(images).toEqual(['https://example.com/pic.png']);
            expect(collectLinks(editor)).toEqual([]);
        });
    });

    describe('UniqueID ステップ判定のスキップ', () => {
        it('長文テキスト（画像あり・なし双方）の連続入力中は findChildren を一切呼ばない', () => {
            const longParagraphs = Array.from(
                { length: 20 },
                (_, i) => `<p>段落${i}: https://example.com/item/${i} の本文</p>`,
            ).join('');

            // 画像なし
            editor = createEditor({ content: longParagraphs });
            counters.findChildrenCalls = 0;
            setCursor(editor, editor.state.doc.content.size - 1);
            typeText(editor, ' typing without media');
            expect(counters.findChildrenCalls).toBe(0);
            editor.destroy();

            // 画像あり
            editor = createEditor({
                content: `<img src="https://example.com/1.png">${longParagraphs}<video src="https://example.com/1.mp4"></video>`,
            });
            counters.findChildrenCalls = 0;
            setCursor(editor, 4);
            typeText(editor, ' typing with existing media');
            expect(counters.findChildrenCalls).toBe(0);
        });

        it('setNodeAttribute で画像の id を null にした AttrStep では ID が再生成される', () => {
            editor = createEditor({ content: '<img src="https://example.com/1.png"><p>x</p>' });
            const initialId = editor.state.doc.nodeAt(0)?.attrs.id;
            expect(initialId).toBeTruthy();

            counters.findChildrenCalls = 0;
            editor.view.dispatch(editor.state.tr.setNodeAttribute(0, 'id', null));

            const regeneratedId = editor.state.doc.nodeAt(0)?.attrs.id;
            expect(counters.findChildrenCalls).toBe(1);
            expect(regeneratedId).toBeTruthy();
            expect(regeneratedId).not.toBe(initialId);
        });
    });

    describe('resolveLivePostEligibility の短絡走査', () => {
        it('長文ドキュメントでも最初の非空段落で短絡し、descendants や後続段落を走査しない', () => {
            const paragraphs = Array.from({ length: 30 }, (_, i) => `<p>paragraph ${i}</p>`).join('');
            editor = createEditor({ content: paragraphs });

            const descendantsSpy = vi.spyOn(PMNode.prototype, 'descendants');
            const childSpy = vi.spyOn(editor.state.doc, 'child');

            expect(resolveLivePostEligibility(editor, false)).toBe(true);
            expect(descendantsSpy).not.toHaveBeenCalled();
            expect(childSpy).toHaveBeenCalledTimes(1);
            expect(childSpy).toHaveBeenCalledWith(0);
        });

        it('先頭が空段落でも最初の非空段落で短絡する', () => {
            editor = createEditor({ content: '<p></p><p></p><p>content</p><p>tail</p>' });

            const descendantsSpy = vi.spyOn(PMNode.prototype, 'descendants');
            const childSpy = vi.spyOn(editor.state.doc, 'child');

            expect(resolveLivePostEligibility(editor, false)).toBe(true);
            expect(descendantsSpy).not.toHaveBeenCalled();
            expect(childSpy).toHaveBeenCalledTimes(3);
        });
    });
});
