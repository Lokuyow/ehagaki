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

    it('valid kind 9735 zap receipt quotes and replies use the zap sender and verified comment', async () => {
        const { finalizeEvent, generateSecretKey, getPublicKey } = await import('nostr-tools');
        const { toNpub } = await import('../../lib/utils/nostrUtils');
        const { signedZapReceipt, ZAP_SERVICE_PUBKEY, zapServiceKey } = await import('./fixtures/zapReceiptFixture');
        const senderKey = generateSecretKey();
        const senderPubkey = getPublicKey(senderKey);
        const baseReceipt = signedZapReceipt({
            senderKey,
            recipient: 'b'.repeat(64),
            comment: 'Verified zap comment',
        });
        const receiptWithServiceText = finalizeEvent({
            kind: 9735,
            created_at: baseReceipt.created_at,
            content: 'UNTRUSTED SERVICE TEXT',
            tags: baseReceipt.tags,
        }, zapServiceKey) as NostrEvent;

        const senderPrefix = `${toNpub(senderPubkey).slice(0, 12)}...${toNpub(senderPubkey).slice(-4)}`;
        const signerPrefix = `${toNpub(ZAP_SERVICE_PUBKEY).slice(0, 12)}...`;

        const draft: Draft = {
            id: 'draft-zap-valid',
            content: '<p></p>',
            preview: '[引用]',
            timestamp: 1,
            replyQuoteData: {
                reply: createReference('reply', {
                    eventId: receiptWithServiceText.id,
                    authorPubkey: ZAP_SERVICE_PUBKEY,
                    authorDisplayName: null,
                    referencedEvent: receiptWithServiceText,
                }),
                quotes: [
                    createReference('quote', {
                        eventId: receiptWithServiceText.id,
                        authorPubkey: ZAP_SERVICE_PUBKEY,
                        authorDisplayName: null,
                        referencedEvent: receiptWithServiceText,
                    }),
                ],
            },
        };

        const display = createDraftListDisplay(draft, labels, document);
        expect(display.contexts).toEqual([
            {
                kind: 'reply',
                label: 'リプライ',
                name: senderPrefix,
                detail: 'Verified zap comment',
            },
            {
                kind: 'quote',
                label: '引用',
                name: senderPrefix,
                detail: 'Verified zap comment',
            },
        ]);
        expect(display.title).not.toContain(signerPrefix);
    });

    it('kind 9735 drafts use a saved name only when it was saved for the zap sender', async () => {
        const { generateSecretKey, getPublicKey } = await import('nostr-tools');
        const { toNpub } = await import('../../lib/utils/nostrUtils');
        const { signedZapReceipt, ZAP_SERVICE_PUBKEY } = await import('./fixtures/zapReceiptFixture');
        const senderKey = generateSecretKey();
        const senderPubkey = getPublicKey(senderKey);
        const receipt = signedZapReceipt({ senderKey, recipient: 'b'.repeat(64), comment: 'Verified zap comment' });
        const senderPrefix = `${toNpub(senderPubkey).slice(0, 12)}...${toNpub(senderPubkey).slice(-4)}`;
        const zapReference = (overrides: Partial<DraftReplyQuoteEntryData>) => createReference('quote', {
            eventId: receipt.id,
            authorPubkey: ZAP_SERVICE_PUBKEY,
            referencedEvent: receipt,
            ...overrides,
        });

        const display = createDraftListDisplay({
            id: 'draft-zap-presentation',
            content: '<p></p>',
            preview: '[引用]',
            timestamp: 1,
            replyQuoteData: {
                reply: null,
                quotes: [
                    // Saved before the pubkey was recorded: the name is the LNURL service's.
                    zapReference({ authorDisplayName: 'Alby Zapper' }),
                    zapReference({ authorDisplayName: 'Zap Sender', authorPresentationPubkey: senderPubkey }),
                    zapReference({ authorDisplayName: 'Other', authorPresentationPubkey: ZAP_SERVICE_PUBKEY }),
                ],
            },
        }, labels, document);

        expect(display.contexts.map((context) => context.name)).toEqual([senderPrefix, 'Zap Sender', senderPrefix]);
        expect(display.title).not.toContain('Alby Zapper');
    });

    it('invalid kind 9735 zap receipt falls back to eventId and hides LNURL signer and content', async () => {
        const { finalizeEvent } = await import('nostr-tools');
        const { toNpub } = await import('../../lib/utils/nostrUtils');
        const { ZAP_SERVICE_PUBKEY, zapServiceKey } = await import('./fixtures/zapReceiptFixture');
        const invalidReceipt = finalizeEvent({
            kind: 9735,
            created_at: 1_700_000_000,
            content: 'UNTRUSTED INVALID TEXT',
            tags: [['p', 'c'.repeat(64)], ['description', '{broken']],
        }, zapServiceKey) as NostrEvent;

        const draft: Draft = {
            id: 'draft-zap-invalid',
            content: '<p></p>',
            preview: '[引用]',
            timestamp: 1,
            replyQuoteData: {
                reply: null,
                quotes: [
                    createReference('quote', {
                        eventId: invalidReceipt.id,
                        authorPubkey: ZAP_SERVICE_PUBKEY,
                        authorDisplayName: 'Alby Zapper',
                        referencedEvent: invalidReceipt,
                    }),
                ],
            },
        };

        const display = createDraftListDisplay(draft, labels, document);
        expect(display.contexts).toEqual([
            {
                kind: 'quote',
                label: '引用',
                name: `${invalidReceipt.id.slice(0, 10)}...${invalidReceipt.id.slice(-4)}`,
                detail: '',
            },
        ]);
        expect(display.title).not.toContain('Alby Zapper');
        expect(display.title).not.toContain(toNpub(ZAP_SERVICE_PUBKEY).slice(0, 12));
    });
});
