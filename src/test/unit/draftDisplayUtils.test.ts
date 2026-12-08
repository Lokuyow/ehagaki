import { describe, expect, it } from 'vitest';

import { createDraftListDisplay, type DraftContextLabels } from '../../lib/draftDisplayUtils';
import type { Draft, DraftReplyQuoteEntryData, NostrEvent } from '../../lib/types';
import { createEvent as createBaseEvent } from '../postHistoryEventTestUtils';

const labels: DraftContextLabels = {
    channel: 'チャンネル',
    reply: 'リプライ',
    quote: '引用',
    image: '[画像]',
    video: '[動画]',
    audio: '[音声]',
};

function createEvent(content: string): NostrEvent {
    return createBaseEvent({
        id: 'event-id',
        pubkey: 'pubkey',
        created_at: 1,
        kind: 1,
        tags: [],
        content,
        sig: 'sig',
    });
}

function createReference(
    mode: 'reply' | 'quote',
    overrides: Partial<DraftReplyQuoteEntryData> = {},
): DraftReplyQuoteEntryData {
    return {
        mode,
        eventId: `${mode}-event`,
        relayHints: ['wss://relay.example.com'],
        authorPubkey: null,
        quoteNotificationEnabled: false,
        authorDisplayName: `${mode}-author`,
        referencedEvent: createEvent(`${mode} body`),
        rootEventId: null,
        rootRelayHint: null,
        rootPubkey: null,
        ...overrides,
    };
}

describe('createDraftListDisplay', () => {
    it('channel, reply, quote の順でタイトルと context rows を生成する', () => {
        const draft: Draft = {
            id: 'draft-1',
            content: '<p>draft body</p>',
            preview: 'draft body [リプライ][引用]#General',
            timestamp: 1,
            channelData: {
                eventId: 'channel-event',
                relayHints: ['wss://channel.example.com'],
                name: 'General',
                about: 'channel about',
                picture: null,
            },
            replyQuoteData: {
                reply: createReference('reply'),
                quotes: [createReference('quote')],
            },
        };

        const display = createDraftListDisplay(draft, labels, document);

        expect(display.title).toBe('チャンネル: General / リプライ: reply-author / 引用: quote-author');
        expect(display.bodyPreview).toBe('draft body');
        expect(display.contexts).toEqual([
            {
                kind: 'channel',
                label: 'チャンネル',
                name: 'General',
                detail: 'channel about',
            },
            {
                kind: 'reply',
                label: 'リプライ',
                name: 'reply-author',
                detail: 'reply body',
            },
            {
                kind: 'quote',
                label: '引用',
                name: 'quote-author',
                detail: 'quote body',
            },
        ]);
    });

    it('複数 quote を省略せずにすべて表示する', () => {
        const draft: Draft = {
            id: 'draft-2',
            content: '<p></p>',
            preview: '[引用]',
            timestamp: 1,
            replyQuoteData: {
                reply: null,
                quotes: [
                    createReference('quote', { eventId: 'quote-1', authorDisplayName: 'Alice' }),
                    createReference('quote', { eventId: 'quote-2', authorDisplayName: 'Bob' }),
                ],
            },
        };

        const display = createDraftListDisplay(draft, labels, document);

        expect(display.title).toBe('引用: Alice / 引用: Bob');
        expect(display.contexts.map((context) => context.name)).toEqual(['Alice', 'Bob']);
        expect(display.bodyPreview).toBe('');
    });

    it('context がない場合は本文とメディアから title を作る', () => {
        const draft: Draft = {
            id: 'draft-3',
            content: '<p>Hello</p>',
            preview: 'Hello [画像]',
            timestamp: 1,
            galleryItems: [
                {
                    id: 'image-1',
                    type: 'image',
                    src: 'https://example.com/a.jpg',
                    isPlaceholder: false,
                },
            ],
        };

        const display = createDraftListDisplay(draft, labels, document);

        expect(display.title).toBe('Hello [画像]');
        expect(display.contexts).toEqual([]);
    });

    it('カスタム絵文字は画像扱いせず shortcode として bodyPreview に含める', () => {
        const draft: Draft = {
            id: 'draft-4',
            content: '<p>Hello <img src="https://example.com/blobcat.webp" data-custom-emoji="true" data-shortcode="blobcat" alt=":blobcat:" class="custom-emoji-inline"></p>',
            preview: 'Hello :blobcat:',
            timestamp: 1,
        };

        const display = createDraftListDisplay(draft, labels, document);

        expect(display.title).toBe('Hello :blobcat:');
        expect(display.bodyPreview).toBe('Hello :blobcat:');
    });

    it('エディタ本文内の動画とギャラリーの placeholder ではない画像を bodyPreview に反映する', () => {
        const draft: Draft = {
            id: 'draft-5',
            content: '<p>Hello</p><video src="https://example.com/video.mp4"></video>',
            preview: 'Hello [画像][動画]',
            timestamp: 1,
            galleryItems: [
                {
                    id: 'placeholder-image',
                    type: 'image',
                    src: 'placeholder',
                    isPlaceholder: true,
                },
                {
                    id: 'image-1',
                    type: 'image',
                    src: 'https://example.com/a.jpg',
                    isPlaceholder: false,
                },
            ],
        };

        const display = createDraftListDisplay(draft, labels, document);

        expect(display.bodyPreview).toBe('Hello [画像][動画]');
    });
});
