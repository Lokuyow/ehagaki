import { describe, expect, it } from 'vitest';
import type { Editor as TipTapEditor } from '@tiptap/core';
import { Schema, type Node as PMNode } from '@tiptap/pm/model';
import { nip19 } from 'nostr-tools';
import {
    extractPostContentFromDoc,
    resolveLivePostEligibility,
} from '../../lib/utils/editorDocumentUtils';

/**
 * Pins live post eligibility (canPost) on real ProseMirror documents.
 *
 * Contract: with no gallery media, a document is eligible when it contains an
 * image/video/audio node or when its extracted post text is non-blank. Any faster
 * implementation must keep these results identical.
 */
const schema = new Schema({
    nodes: {
        doc: { content: 'block+' },
        paragraph: { group: 'block', content: 'inline*' },
        text: { group: 'inline' },
        hardBreak: { group: 'inline', inline: true },
        image: { group: 'block', attrs: { src: { default: null }, id: { default: null } } },
        video: { group: 'block', attrs: { src: { default: null }, id: { default: null } } },
        audio: { group: 'block', attrs: { src: { default: null }, id: { default: null } } },
        customEmoji: {
            group: 'inline',
            inline: true,
            atom: true,
            attrs: {
                identityKey: { default: '' },
                shortcode: { default: '' },
                src: { default: '' },
                setAddress: { default: null },
            },
        },
        profileMention: {
            group: 'inline',
            inline: true,
            atom: true,
            attrs: { uri: { default: null } },
        },
    },
});

const VALID_MENTION_URI = `nostr:${nip19.npubEncode('a'.repeat(64))}`;

const p = (...content: PMNode[]) => schema.nodes.paragraph.create(null, content);
const text = (value: string) => schema.text(value);
const doc = (...content: PMNode[]) => schema.nodes.doc.create(null, content);
const emoji = (attrs: Record<string, unknown>) => schema.nodes.customEmoji.create(attrs);
const mention = (uri: unknown) => schema.nodes.profileMention.create({ uri });

function editorFor(document: PMNode): TipTapEditor {
    return { isDestroyed: false, state: { doc: document } } as unknown as TipTapEditor;
}

function hasMedia(document: PMNode): boolean {
    let found = false;
    document.descendants((node) => {
        if (['image', 'video', 'audio'].includes(node.type.name)) found = true;
        return !found;
    });
    return found;
}

const cases: Array<[string, () => PMNode, boolean]> = [
    ['空段落のみ', () => doc(p()), false],
    ['複数の空段落', () => doc(p(), p(), p()), false],
    ['空白のみ', () => doc(p(text('   '))), false],
    ['全角空白と改行ノードのみ', () => doc(p(text('　'), schema.nodes.hardBreak.create())), false],
    ['空白段落の後に本文', () => doc(p(text(' ')), p(), p(text('x'))), true],
    ['通常テキスト', () => doc(p(text('hello'))), true],
    ['src付き画像のみ', () => doc(schema.nodes.image.create({ src: 'https://example.com/a.png' })), true],
    ['src付き動画のみ', () => doc(schema.nodes.video.create({ src: 'https://example.com/a.mp4' })), true],
    ['src付き音声のみ', () => doc(schema.nodes.audio.create({ src: 'https://example.com/a.mp3' })), true],
    // Media nodes count even without src (current behavior: documentHasMedia).
    ['srcなし画像', () => doc(schema.nodes.image.create({ src: null })), true],
    ['空 shortcode のカスタム絵文字', () => doc(p(emoji({ shortcode: '', src: 'https://example.com/e.png' }))), false],
    ['コロンのみ shortcode のカスタム絵文字', () => doc(p(emoji({ shortcode: '::', src: 'https://example.com/e.png' }))), false],
    ['有効なカスタム絵文字', () => doc(p(emoji({ shortcode: 'wave', src: 'https://example.com/e.png' }))), true],
    ['src不正でも shortcode があるカスタム絵文字', () => doc(p(emoji({ shortcode: 'wave', src: 'javascript:alert(1)' }))), true],
    ['有効なプロフィールメンション', () => doc(p(mention(VALID_MENTION_URI))), true],
    ['不正なプロフィールメンション', () => doc(p(mention('nostr:npub1invalid'))), false],
    ['uri なしプロフィールメンション', () => doc(p(mention(null))), false],
    ['不正メンションと空白', () => doc(p(text(' '), mention('bogus'), text(' '))), false],
];

describe('live post eligibility on real documents', () => {
    it.each(cases)('%s', (_label, build, expected) => {
        const document = build();
        expect(resolveLivePostEligibility(editorFor(document), false)).toBe(expected);
    });

    it.each(cases)('canPost は media の有無か抽出テキストの trim と同値: %s', (_label, build) => {
        const document = build();
        const expected = hasMedia(document)
            || Boolean(extractPostContentFromDoc(document).content.trim());
        expect(resolveLivePostEligibility(editorFor(document), false)).toBe(expected);
    });

    it.each(cases)('descendants だけを持つドキュメントは正規のシリアライザと同値: %s', (_label, build) => {
        const document = build();
        const descendantsOnly = {
            descendants: document.descendants.bind(document),
        } as unknown as PMNode;
        expect(resolveLivePostEligibility(editorFor(descendantsOnly), false)).toBe(
            hasMedia(document) || Boolean(extractPostContentFromDoc(descendantsOnly).content.trim()),
        );
    });

    it('段落以外のブロックに入れ子になったメディアでも投稿可能', () => {
        const nestedSchema = new Schema({
            nodes: {
                doc: { content: 'block+' },
                paragraph: { group: 'block', content: 'inline*' },
                blockquote: { group: 'block', content: 'block+' },
                text: { group: 'inline' },
                image: { group: 'block', attrs: { src: { default: null } } },
            },
        });
        const nested = nestedSchema.nodes.doc.create(null, [
            nestedSchema.nodes.paragraph.create(),
            nestedSchema.nodes.blockquote.create(null, [
                nestedSchema.nodes.image.create({ src: 'https://example.com/a.png' }),
            ]),
        ]);
        expect(resolveLivePostEligibility(editorFor(nested), false)).toBe(true);
    });

    it('ギャラリーにメディアがあれば空ドキュメントでも投稿可能', () => {
        expect(resolveLivePostEligibility(editorFor(doc(p())), true)).toBe(true);
    });

    it('破棄済みエディタはギャラリー状態だけで判定する', () => {
        const destroyed = { isDestroyed: true, state: { doc: doc(p(text('x'))) } } as unknown as TipTapEditor;
        expect(resolveLivePostEligibility(destroyed, false)).toBe(false);
        expect(resolveLivePostEligibility(destroyed, true)).toBe(true);
    });

    it('ドキュメントが更新されると前回の判定を使い回さない', () => {
        const empty = doc(p());
        expect(resolveLivePostEligibility(editorFor(empty), false)).toBe(false);
        const typed = empty.replace(1, 1, p(text('a')).slice(0, 1));
        expect(typed).not.toBe(empty);
        expect(resolveLivePostEligibility(editorFor(typed), false)).toBe(true);
        expect(resolveLivePostEligibility(editorFor(empty), false)).toBe(false);
    });
});
