import { describe, expect, it, vi } from 'vitest';

import type { Draft, MediaGalleryItem } from '../../lib/types';
import {
    applyDraftToComposer,
    buildDraftReplyQuoteData,
    createDraftSavePayload,
    extractMediaToGalleryHtml,
} from '../../lib/draftContentUtils';
import { buildEffectiveChannelContext } from '../../lib/channelContextRuntime';

function createReplyState() {
    return {
        mode: 'reply' as const,
        eventId: 'event-1',
        relayHints: ['wss://relay'],
        authorPubkey: 'author',
        quoteNotificationEnabled: false,
        authorDisplayName: 'author-name',
        authorPicture: null,
        referencedEvent: null,
        rootEventId: 'root-event',
        rootRelayHint: 'wss://root-relay',
        rootPubkey: 'root-pubkey',
        loading: false,
        error: null,
    };
}

function createReferencedEvent() {
    return {
        id: 'referenced-event',
        pubkey: 'referenced-author',
        created_at: 1,
        kind: 1,
        tags: [['e', 'root-event', 'wss://relay']],
        content: 'referenced content',
        sig: 'sig',
    };
}

function createQuoteState() {
    return {
        ...createReplyState(),
        mode: 'quote' as const,
        eventId: 'event-2',
        quoteNotificationEnabled: true,
    };
}

function createComposerState() {
    return {
        reply: createReplyState(),
        quotes: [createQuoteState()],
    };
}

function createEmptyComposerState() {
    return {
        reply: null,
        quotes: [],
    };
}

function createChannelState() {
    return {
        eventId: 'channel-root-event',
        relayHints: ['wss://channel-relay.example.com'],
        name: 'General',
        about: 'General discussion',
        picture: 'https://example.com/channel.png',
    };
}

function createDraftChannelV2() {
    const channel = createChannelState();
    return {
        version: 2 as const,
        eventId: channel.eventId,
        relayHints: ['wss://channel-relay.example.com/'],
        seedMetadata: {
            name: channel.name,
            about: channel.about,
            picture: channel.picture,
        },
    };
}

describe('buildDraftReplyQuoteData', () => {
    it('replyQuoteState がある場合に保存用データへ変換する', () => {
        expect(buildDraftReplyQuoteData(createComposerState())).toEqual({
            reply: {
                mode: 'reply',
                eventId: 'event-1',
                relayHints: ['wss://relay'],
                authorPubkey: 'author',
                quoteNotificationEnabled: false,
                authorDisplayName: 'author-name',
                authorPresentationPubkey: 'author',
                referencedEvent: null,
                rootEventId: 'root-event',
                rootRelayHint: 'wss://root-relay',
                rootPubkey: 'root-pubkey',
            },
            quotes: [{
                mode: 'quote',
                eventId: 'event-2',
                relayHints: ['wss://relay'],
                authorPubkey: 'author',
                quoteNotificationEnabled: true,
                authorDisplayName: 'author-name',
                authorPresentationPubkey: 'author',
                referencedEvent: null,
                rootEventId: 'root-event',
                rootRelayHint: 'wss://root-relay',
                rootPubkey: 'root-pubkey',
            }],
        });
    });

    it('replyQuoteState がない場合は undefined を返す', () => {
        expect(buildDraftReplyQuoteData(createEmptyComposerState())).toBeUndefined();
    });

    it('replyQuoteState の配列と referencedEvent を plain data として複製する', () => {
        const relayHints = ['wss://relay'];
        const referencedEvent = createReferencedEvent();
        const data = buildDraftReplyQuoteData({
            reply: {
                ...createReplyState(),
                relayHints,
                referencedEvent,
            },
            quotes: [],
        });

        expect(data && 'reply' in data ? data.reply?.relayHints : undefined).toEqual(relayHints);
        expect(data && 'reply' in data ? data.reply?.relayHints : undefined).not.toBe(relayHints);
        expect(data && 'reply' in data ? data.reply?.referencedEvent : undefined).toEqual(referencedEvent);
        expect(data && 'reply' in data ? data.reply?.referencedEvent : undefined).not.toBe(referencedEvent);
        expect(data && 'reply' in data ? data.reply?.referencedEvent?.tags : undefined).not.toBe(referencedEvent.tags);
        expect(data && 'reply' in data ? data.reply?.referencedEvent?.tags[0] : undefined).not.toBe(referencedEvent.tags[0]);
        expect(() => structuredClone(data)).not.toThrow();
    });

    it('kind 9735 では表示名の持ち主として zap 送信者の pubkey を保存する', async () => {
        const { generateSecretKey, getPublicKey } = await import('nostr-tools');
        const { signedZapReceipt, ZAP_SERVICE_PUBKEY } = await import('./fixtures/zapReceiptFixture');
        const senderKey = generateSecretKey();
        const receipt = signedZapReceipt({ senderKey, recipient: 'b'.repeat(64), comment: 'thanks' });
        const data = buildDraftReplyQuoteData({
            reply: {
                ...createReplyState(),
                eventId: receipt.id,
                authorPubkey: ZAP_SERVICE_PUBKEY,
                authorDisplayName: 'Sender',
                referencedEvent: receipt,
            },
            quotes: [],
        });

        expect(data && 'reply' in data ? data.reply?.authorPresentationPubkey : undefined)
            .toBe(getPublicKey(senderKey));
    });

    it('表示名も画像もない場合は表示名の持ち主を保存しない', () => {
        const data = buildDraftReplyQuoteData({
            reply: { ...createReplyState(), authorDisplayName: null },
            quotes: [],
        });

        expect(data && 'reply' in data ? data.reply : null).not.toHaveProperty('authorPresentationPubkey');
    });

    it('作者画像と通知対象一覧を正規化して保存する', () => {
        const data = buildDraftReplyQuoteData({
            reply: {
                ...createReplyState(),
                authorPicture: ' https://example.com/author.png ',
                replyNotificationRecipients: [
                    {
                        pubkey: 'recipient-1',
                        displayName: ' Bob ',
                        picture: ' https://example.com/bob.png ',
                        enabled: true,
                    },
                    {
                        pubkey: 'recipient-2',
                        displayName: null,
                        picture: '   ',
                        enabled: false,
                    },
                ],
            },
            quotes: [],
        });

        expect(data && 'reply' in data ? data.reply : null).toMatchObject({
            authorPicture: 'https://example.com/author.png',
            replyNotificationRecipients: [
                {
                    pubkey: 'recipient-1',
                    displayName: 'Bob',
                    picture: 'https://example.com/bob.png',
                    enabled: true,
                },
                {
                    pubkey: 'recipient-2',
                    displayName: null,
                    enabled: false,
                },
            ],
        });
        expect(
            data && 'reply' in data
                ? data.reply?.replyNotificationRecipients?.[1]
                : undefined,
        ).not.toHaveProperty('picture');
        expect(() => structuredClone(data)).not.toThrow();
    });

    it('host preload由来のauthor presentationを下書きへ保存しない', () => {
        const data = buildDraftReplyQuoteData({
            reply: {
                ...createReplyState(),
                authorDisplayName: 'Host-only',
                authorPicture: 'https://example.com/host.png',
                authorPreviewPresentationSource: 'host-preload' as const,
            },
            quotes: [],
        });
        expect(data && 'reply' in data ? data.reply : null).toMatchObject({
            authorDisplayName: null,
        });
        expect(data && 'reply' in data ? data.reply : null).not.toHaveProperty('authorPicture');
    });
});

describe('createDraftSavePayload', () => {
    it('空本文かつ非プレースホルダーメディアなしなら null を返す', () => {
        expect(createDraftSavePayload({
            htmlContent: '<p></p>',
            galleryItems: [{ id: 'ph', type: 'image', src: 'placeholder', isPlaceholder: true }],
            replyQuoteState: createEmptyComposerState(),
            channelContextState: null,
        })).toBeNull();
    });

    it('空本文でも channel context があれば保存 payload を返す', () => {
        expect(createDraftSavePayload({
            htmlContent: '<p></p>',
            galleryItems: [],
            replyQuoteState: createEmptyComposerState(),
            channelContextState: createChannelState(),
        })).toEqual({
            content: '<p></p>',
            galleryItems: [],
            channelData: createDraftChannelV2(),
            replyQuoteData: undefined,
        });
    });

    it('V2下書きはmetadata overrideを分離し、write override優先度を保存しない', () => {
        const stable = {
            ...createChannelState(),
            channelRelays: ['wss://verified.example.com/'],
        };
        const effective = buildEffectiveChannelContext(stable, {
            source: 'iframe',
            metadataOverrides: { name: 'Parent override', picture: null },
            channelRelayOverrides: ['wss://external.example.com/'],
        });
        expect(effective.name).toBe('Parent override');
        expect(effective.channelRelays?.[0]).toBe('wss://external.example.com/');

        const payload = createDraftSavePayload({
            htmlContent: '<p></p>',
            galleryItems: [],
            replyQuoteState: createEmptyComposerState(),
            channelContextState: stable,
            channelContextProvenance: {
                source: 'iframe',
                metadataOverrides: { name: 'Parent override', picture: null },
                channelRelayOverrides: ['wss://external.example.com/'],
            },
        });

        expect(payload?.channelData).toEqual({
            version: 2,
            eventId: stable.eventId,
            relayHints: ['wss://channel-relay.example.com/'],
            channelRelayCandidates: ['wss://verified.example.com/'],
            seedMetadata: {
                name: 'General',
                about: 'General discussion',
                picture: 'https://example.com/channel.png',
            },
            overrides: {
                name: 'Parent override',
                picture: null,
            },
        });
        expect(payload?.channelData).not.toHaveProperty('channelRelayOverrides');
    });

    it('空本文でも reply context があれば保存 payload を返す', () => {
        expect(createDraftSavePayload({
            htmlContent: '<p></p>',
            galleryItems: [],
            replyQuoteState: { reply: createReplyState(), quotes: [] },
            channelContextState: null,
        })?.replyQuoteData).toEqual({
            reply: {
                mode: 'reply',
                eventId: 'event-1',
                relayHints: ['wss://relay'],
                authorPubkey: 'author',
                quoteNotificationEnabled: false,
                authorDisplayName: 'author-name',
                authorPresentationPubkey: 'author',
                referencedEvent: null,
                rootEventId: 'root-event',
                rootRelayHint: 'wss://root-relay',
                rootPubkey: 'root-pubkey',
            },
            quotes: [],
        });
    });

    it('空本文でも quote context があれば保存 payload を返す', () => {
        expect(createDraftSavePayload({
            htmlContent: '<p></p>',
            galleryItems: [],
            replyQuoteState: { reply: null, quotes: [createQuoteState()] },
            channelContextState: null,
        })?.replyQuoteData).toEqual({
            reply: null,
            quotes: [{
                mode: 'quote',
                eventId: 'event-2',
                relayHints: ['wss://relay'],
                authorPubkey: 'author',
                quoteNotificationEnabled: true,
                authorDisplayName: 'author-name',
                authorPresentationPubkey: 'author',
                referencedEvent: null,
                rootEventId: 'root-event',
                rootRelayHint: 'wss://root-relay',
                rootPubkey: 'root-pubkey',
            }],
        });
    });

    it('非プレースホルダーメディアと replyQuoteData を含む payload を返す', () => {
        const galleryItems: MediaGalleryItem[] = [
            { id: 'keep', type: 'image', src: 'https://example.com/a.jpg', isPlaceholder: false },
            { id: 'drop', type: 'image', src: 'placeholder', isPlaceholder: true },
        ];

        expect(createDraftSavePayload({
            htmlContent: '<p>body</p>',
            galleryItems,
            replyQuoteState: createComposerState(),
            channelContextState: createChannelState(),
        })).toEqual({
            content: '<p>body</p>',
            galleryItems: [galleryItems[0]],
            channelData: createDraftChannelV2(),
            replyQuoteData: {
                reply: {
                    mode: 'reply',
                    eventId: 'event-1',
                    relayHints: ['wss://relay'],
                    authorPubkey: 'author',
                    quoteNotificationEnabled: false,
                    authorDisplayName: 'author-name',
                    authorPresentationPubkey: 'author',
                    referencedEvent: null,
                    rootEventId: 'root-event',
                    rootRelayHint: 'wss://root-relay',
                    rootPubkey: 'root-pubkey',
                },
                quotes: [{
                    mode: 'quote',
                    eventId: 'event-2',
                    relayHints: ['wss://relay'],
                    authorPubkey: 'author',
                    quoteNotificationEnabled: true,
                    authorDisplayName: 'author-name',
                    authorPresentationPubkey: 'author',
                    referencedEvent: null,
                    rootEventId: 'root-event',
                    rootRelayHint: 'wss://root-relay',
                    rootPubkey: 'root-pubkey',
                }],
            },
        });
    });

    it('ギャラリーメディアとカスタム絵文字だけの本文でも保存 payload を返す', () => {
        const galleryItems: MediaGalleryItem[] = [
            { id: 'image-1', type: 'image', src: 'https://example.com/a.jpg', isPlaceholder: false },
        ];

        expect(createDraftSavePayload({
            htmlContent: '<p><img src="https://example.com/blobcat.webp" data-custom-emoji="true" data-shortcode="blobcat" alt=":blobcat:" class="custom-emoji-inline"></p>',
            galleryItems,
            replyQuoteState: createEmptyComposerState(),
            channelContextState: null,
        })).toEqual({
            content: '<p><img src="https://example.com/blobcat.webp" data-custom-emoji="true" data-shortcode="blobcat" alt=":blobcat:" class="custom-emoji-inline"></p>',
            galleryItems,
            channelData: undefined,
            replyQuoteData: undefined,
        });
    });

    it('ギャラリーメディアを下書き保存用の plain data に正規化する', () => {
        const dimensions = { width: 100, height: 80, displayWidth: 100, displayHeight: 80 };
        const galleryItem = {
            id: 'image-1',
            type: 'image',
            src: 'https://example.com/a.jpg',
            isPlaceholder: false,
            dimensions,
            ignoredRuntimeValue: () => null,
        } as MediaGalleryItem & { ignoredRuntimeValue: () => null };

        const payload = createDraftSavePayload({
            htmlContent: '<p><img src="https://example.com/blobcat.webp" data-custom-emoji="true" data-shortcode="blobcat"></p>',
            galleryItems: [galleryItem],
            replyQuoteState: createEmptyComposerState(),
            channelContextState: null,
        });

        expect(payload?.galleryItems).toEqual([{
            id: 'image-1',
            type: 'image',
            src: 'https://example.com/a.jpg',
            isPlaceholder: false,
            dimensions,
        }]);
        expect(payload?.galleryItems[0]).not.toHaveProperty('ignoredRuntimeValue');
        expect(payload?.galleryItems[0].dimensions).not.toBe(dimensions);
    });

    it('危険な HTML を保存前に sanitize する', () => {
        const payload = createDraftSavePayload({
            htmlContent: '<p>body</p><script>alert(1)</script><a href="javascript:alert(1)">danger</a><img src="javascript:alert(2)">',
            galleryItems: [],
            replyQuoteState: createEmptyComposerState(),
            channelContextState: null,
        });

        expect(payload).not.toBeNull();
        expect(payload?.content).toContain('<p>body</p>');
        expect(payload?.content).toContain('danger');
        expect(payload?.content).not.toContain('<script');
        expect(payload?.content).not.toContain('javascript:');
        expect(payload?.content).not.toContain('<img');
    });
});

describe('extractMediaToGalleryHtml', () => {
    it('HTML 内の画像と動画をギャラリーへ移して本文から除去する', () => {
        const addGalleryItem = vi.fn();
        const generateMediaItemId = vi.fn()
            .mockReturnValueOnce('media-1')
            .mockReturnValueOnce('media-2');

        const stripped = extractMediaToGalleryHtml({
            htmlContent: '<p>text</p><p><img src="https://example.com/a.jpg" alt="alt" dim="100x200"></p><video src="https://example.com/a.mp4"></video>',
            document,
            addGalleryItem,
            generateMediaItemId,
        });

        expect(addGalleryItem).toHaveBeenNthCalledWith(1, {
            id: 'media-1',
            type: 'image',
            src: 'https://example.com/a.jpg',
            isPlaceholder: false,
            blurhash: undefined,
            alt: 'alt',
            dim: '100x200',
        });
        expect(addGalleryItem).toHaveBeenNthCalledWith(2, {
            id: 'media-2',
            type: 'video',
            src: 'https://example.com/a.mp4',
            isPlaceholder: false,
        });
        expect(stripped).toContain('<p>text</p>');
        expect(stripped).not.toContain('<img');
        expect(stripped).not.toContain('<video');
    });

    it('カスタム絵文字はギャラリーへ移さず本文に残す', () => {
        const addGalleryItem = vi.fn();

        const stripped = extractMediaToGalleryHtml({
            htmlContent: [
                '<p>text ',
                '<img src="https://example.com/emoji.webp" data-custom-emoji="true" data-shortcode="blobcat" alt=":blobcat:" class="custom-emoji-inline">',
                '</p>',
            ].join(''),
            document,
            addGalleryItem,
            generateMediaItemId: () => 'media-1',
        });

        expect(addGalleryItem).not.toHaveBeenCalled();
        expect(stripped).toContain('data-custom-emoji="true"');
        expect(stripped).toContain('data-shortcode="blobcat"');
        expect(stripped).toContain('src="https://example.com/emoji.webp"');
    });

    it('data 属性がない旧下書きのカスタム絵文字もギャラリーへ移さず本文に残す', () => {
        const addGalleryItem = vi.fn();

        const stripped = extractMediaToGalleryHtml({
            htmlContent: '<p><img src="https://example.com/emoji.webp" class="custom-emoji-inline" alt=":blobcat:"></p>',
            document,
            addGalleryItem,
            generateMediaItemId: () => 'media-1',
        });

        expect(addGalleryItem).not.toHaveBeenCalled();
        expect(stripped).toContain('class="custom-emoji-inline"');
        expect(stripped).toContain('alt=":blobcat:"');
    });

    it('カスタム絵文字以外の画像だけギャラリーへ移す', () => {
        const addGalleryItem = vi.fn();

        const stripped = extractMediaToGalleryHtml({
            htmlContent: [
                '<p><img src="https://example.com/emoji.webp" data-custom-emoji="true" data-shortcode="blobcat"></p>',
                '<p><img src="https://example.com/photo.jpg" alt="photo"></p>',
            ].join(''),
            document,
            addGalleryItem,
            generateMediaItemId: () => 'media-1',
        });

        expect(addGalleryItem).toHaveBeenCalledOnce();
        expect(addGalleryItem).toHaveBeenCalledWith({
            id: 'media-1',
            type: 'image',
            src: 'https://example.com/photo.jpg',
            isPlaceholder: false,
            blurhash: undefined,
            alt: 'photo',
            dim: undefined,
        });
        expect(stripped).toContain('data-custom-emoji="true"');
        expect(stripped).not.toContain('photo.jpg');
    });

    it('危険な media src はギャラリーへ追加しない', () => {
        const addGalleryItem = vi.fn();

        const stripped = extractMediaToGalleryHtml({
            htmlContent: '<img src="javascript:alert(1)"><img src="https://example.com/a.jpg"><video src="data:text/html,<svg></svg>"></video>',
            document,
            addGalleryItem,
            generateMediaItemId: () => 'media-1',
        });

        expect(addGalleryItem).toHaveBeenCalledOnce();
        expect(addGalleryItem).toHaveBeenCalledWith({
            id: 'media-1',
            type: 'image',
            src: 'https://example.com/a.jpg',
            isPlaceholder: false,
            blurhash: undefined,
            alt: undefined,
            dim: undefined,
        });
        expect(stripped).not.toContain('javascript:');
        expect(stripped).not.toContain('data:text/html');
    });
});

describe('applyDraftToComposer', () => {
    it('ギャラリーモードでは galleryItems を復元し HTML 内メディアも抽出する', () => {
        const draft: Draft = {
            id: 'draft-1',
            content: '<p>body</p><img src="https://example.com/embedded.jpg">',
            preview: 'body',
            timestamp: 1,
            galleryItems: [{ id: 'stored', type: 'image', src: 'https://example.com/stored.jpg', isPlaceholder: false }],
            channelData: createChannelState(),
            replyQuoteData: {
                reply: createReplyState(),
                quotes: [createQuoteState()],
            },
        };
        const clearGallery = vi.fn();
        const addGalleryItem = vi.fn();
        const loadDraftContent = vi.fn();
        const appendMediaToEditor = vi.fn();
        const restoreChannelContext = vi.fn();
        const clearChannelContext = vi.fn();
        const restoreReplyQuote = vi.fn();
        const clearReplyQuote = vi.fn();

        applyDraftToComposer({
            draft,
            isGalleryMode: true,
            document,
            clearGallery,
            addGalleryItem,
            loadDraftContent,
            appendMediaToEditor,
            generateMediaItemId: () => 'generated-id',
            restoreChannelContext,
            clearChannelContext,
            restoreReplyQuote,
            clearReplyQuote,
        });

        expect(clearGallery).toHaveBeenCalledOnce();
        expect(addGalleryItem).toHaveBeenCalledWith(draft.galleryItems![0]);
        expect(addGalleryItem).toHaveBeenCalledWith({
            id: 'generated-id',
            type: 'image',
            src: 'https://example.com/embedded.jpg',
            isPlaceholder: false,
            blurhash: undefined,
            alt: undefined,
            dim: undefined,
        });
        expect(loadDraftContent).toHaveBeenCalledWith('<p>body</p>');
        expect(appendMediaToEditor).not.toHaveBeenCalled();
        expect(restoreChannelContext).toHaveBeenCalledWith(draft.channelData);
        expect(clearChannelContext).not.toHaveBeenCalled();
        expect(restoreReplyQuote).toHaveBeenCalledWith(draft.replyQuoteData);
        expect(clearReplyQuote).not.toHaveBeenCalled();
    });

    it('フリーモードでは本文をそのまま読み込み galleryItems を append する', () => {
        const draft: Draft = {
            id: 'draft-2',
            content: '<p>body</p>',
            preview: 'body',
            timestamp: 1,
            galleryItems: [{ id: 'stored', type: 'image', src: 'https://example.com/stored.jpg', isPlaceholder: false }],
        };
        const loadDraftContent = vi.fn();
        const appendMediaToEditor = vi.fn();
        const clearChannelContext = vi.fn();
        const clearReplyQuote = vi.fn();

        applyDraftToComposer({
            draft,
            isGalleryMode: false,
            document,
            clearGallery: vi.fn(),
            addGalleryItem: vi.fn(),
            loadDraftContent,
            appendMediaToEditor,
            generateMediaItemId: () => 'generated-id',
            restoreChannelContext: vi.fn(),
            clearChannelContext,
            restoreReplyQuote: vi.fn(),
            clearReplyQuote,
        });

        expect(loadDraftContent).toHaveBeenCalledWith('<p>body</p>');
        expect(appendMediaToEditor).toHaveBeenCalledWith(draft.galleryItems);
        expect(clearChannelContext).toHaveBeenCalledOnce();
        expect(clearReplyQuote).toHaveBeenCalledOnce();
    });
});
