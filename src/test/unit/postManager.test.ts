import { vi, describe, it, expect, beforeEach, afterEach, beforeAll, afterAll } from 'vitest';

// Fixtures here sign with placeholder keys that derive to no account.
vi.mock('../../lib/auth/sessionSecretKey', () => import('../sessionSecretKeyPlaceholder'));
import {
    PostManager,
    PostValidator,
    PostEventBuilder,
    PostEventSender,
    trimTrailingNewlineAfterMedia
} from '../../lib/postManager';
import type {
    PostManagerDeps,
    AuthState,
    HashtagStore
} from '../../lib/types';
import { updateHashtagData } from '../../lib/tags/hashtagManager';
import { hashtagDataStore } from '../../stores/tagsStore.svelte';
import type { RxNostr } from 'rx-nostr';
import { createMockConsole, createMockRxNostr, MockKeyManager } from '../helpers';
import { finalizeEvent, generateSecretKey, getPublicKey, nip19 } from 'nostr-tools';
import { DECOMMISSIONED_RELAYS } from '../../lib/relayLists';
import { ReplyQuoteService } from '../../lib/replyQuoteService';
import { activateHostRelayConfig, deactivateHostRelayConfig } from '../../lib/hostRelayRuntime';
import { createPostStatusHandlers } from '../../lib/postComponentUtils';
import { getNip65RelayDirectory } from '../../lib/nip65RelayDirectory';

vi.mock('../../lib/postHistoryRawEventVerification', () => ({
    RAW_EVENT_VERIFICATION_RULE_VERSION: 1,
    attestFullyVerifiedPostHistoryRawEvent: (event: unknown) => ({
        event,
        attestation: {},
    }),
}));

vi.mock('../../lib/signedEventResultValidator', async (importOriginal) => ({
    ...await importOriginal<typeof import('../../lib/signedEventResultValidator')>(),
    validateSignedEventResult: (_template: unknown, signedEvent: unknown) => signedEvent,
}));

class MockClassList {
    private classes = new Set<string>();

    add(...tokens: string[]) {
        tokens.forEach((token) => this.classes.add(token));
    }

    remove(...tokens: string[]) {
        tokens.forEach((token) => this.classes.delete(token));
    }

    contains(token: string): boolean {
        return this.classes.has(token);
    }
}

class MockParagraph {
    classList = new MockClassList();
    private attributes = new Map<string, string>();

    setAttribute(name: string, value: string) {
        this.attributes.set(name, value);
    }

    getAttribute(name: string) {
        return this.attributes.get(name) ?? null;
    }
}

class MockEditorDom {
    classList = new MockClassList();
    paragraphs: MockParagraph[];
    private placeholder: string | null;

    constructor({ paragraphCount = 2, placeholder = 'テキストを入力してください' }: { paragraphCount?: number; placeholder?: string | null } = {}) {
        this.paragraphs = Array.from({ length: paragraphCount }, () => new MockParagraph());
        this.placeholder = placeholder;
    }

    getAttribute(name: string) {
        if (name === 'data-placeholder') {
            return this.placeholder;
        }
        return null;
    }

    setAttribute(name: string, value: string) {
        if (name === 'data-placeholder') {
            this.placeholder = value;
        }
    }

    querySelectorAll(selector: string) {
        if (selector === 'p') {
            return this.paragraphs;
        }
        return [];
    }
}

function createMockEditor(options?: { paragraphCount?: number; placeholder?: string | null }) {
    const dom = new MockEditorDom(options);
    const run = vi.fn();
    const clearContent = vi.fn().mockReturnValue({ run });
    const chain = vi.fn().mockReturnValue({ clearContent });
    const insertContent = vi.fn();
    const focus = vi.fn();
    const setTextSelection = vi.fn();
    const commands = { insertContent, focus, setTextSelection };
    const editor = {
        chain,
        commands,
        state: {
            doc: {
                descendants: vi.fn(),
            },
        },
        view: {
            dom,
        },
    } as any;

    return { editor, dom, run, clearContent, chain, insertContent, focus };
}

describe('PostValidator', () => {
    describe('validatePost', () => {
        it('有効な投稿を受け入れる', () => {
            const result = PostValidator.validatePost('Valid content', true, true);
            expect(result.valid).toBe(true);
        });

        it('空のコンテンツを拒否する', () => {
            const result = PostValidator.validatePost('', true, true);
            expect(result.valid).toBe(false);
            expect(result.error).toBe('empty_content');
        });

        it('空白のみのコンテンツを拒否する', () => {
            const result = PostValidator.validatePost('   ', true, true);
            expect(result.valid).toBe(false);
            expect(result.error).toBe('empty_content');
        });

        it('認証されていない場合を拒否する', () => {
            const result = PostValidator.validatePost('Valid content', false, true);
            expect(result.valid).toBe(false);
            expect(result.error).toBe('login_required');
        });

        it('RxNostrが利用できない場合を拒否する', () => {
            const result = PostValidator.validatePost('Valid content', true, false);
            expect(result.valid).toBe(false);
            expect(result.error).toBe('nostr_not_ready');
        });
    });
});

describe('trimTrailingNewlineAfterMedia', () => {
    const imageCases = [
        {
            name: '画像URL直後の末尾改行を削除する (.jpg)',
            content: 'テスト\nhttps://example.com/image.jpg\n',
            expected: 'テスト\nhttps://example.com/image.jpg',
        },
        {
            name: '.png拡張子の画像URL直後の末尾改行を削除する',
            content: 'テスト\nhttps://example.com/image.png\n',
            expected: 'テスト\nhttps://example.com/image.png',
        },
        {
            name: '.webp拡張子の画像URL直後の末尾改行を削除する',
            content: 'テスト\nhttps://example.com/image.webp\n',
            expected: 'テスト\nhttps://example.com/image.webp',
        },
        {
            name: '.gif拡張子の画像URL直後の末尾改行を削除する',
            content: 'テスト\nhttps://example.com/image.gif\n',
            expected: 'テスト\nhttps://example.com/image.gif',
        },
    ];

    const videoCases = [
        {
            name: '.mp4動画URL直後の末尾改行を削除する',
            content: 'てす\nhttps://share.yabu.me/abc/video.mp4\n',
            expected: 'てす\nhttps://share.yabu.me/abc/video.mp4',
        },
        {
            name: '.webm動画URL直後の末尾改行を削除する',
            content: 'テスト\nhttps://example.com/video.webm\n',
            expected: 'テスト\nhttps://example.com/video.webm',
        },
        {
            name: '.mov動画URL直後の末尾改行を削除する',
            content: 'テスト\nhttps://example.com/video.mov\n',
            expected: 'テスト\nhttps://example.com/video.mov',
        },
    ];

    const uppercaseCases = [
        {
            name: '.JPG（大文字）の画像URLの末尾改行を削除する',
            content: 'テスト\nhttps://example.com/image.JPG\n',
            expected: 'テスト\nhttps://example.com/image.JPG',
        },
        {
            name: '.MP4（大文字）の動画URLの末尾改行を削除する',
            content: 'テスト\nhttps://example.com/video.MP4\n',
            expected: 'テスト\nhttps://example.com/video.MP4',
        },
    ];

    const nonRemovalCases = [
        {
            name: '末尾が改行でない場合はそのまま返す',
            content: 'テスト\nhttps://example.com/image.jpg',
            expected: 'テスト\nhttps://example.com/image.jpg',
        },
        {
            name: 'メディアURLの後に文字がある場合は改行を削除しない',
            content: 'テスト\nhttps://example.com/image.jpg\nテキスト\n',
            expected: 'テスト\nhttps://example.com/image.jpg\nテキスト\n',
        },
        {
            name: '通常のURLの場合は改行を削除しない',
            content: 'テスト\nhttps://example.com/page\n',
            expected: 'テスト\nhttps://example.com/page\n',
        },
        {
            name: 'テキストのみの末尾改行は削除しない',
            content: 'テスト\n',
            expected: 'テスト\n',
        },
        {
            name: '空文字列はそのまま返す',
            content: '',
            expected: '',
        },
    ];

    it.each(imageCases)('$name', ({ content, expected }) => {
        const result = trimTrailingNewlineAfterMedia(content);
        expect(result).toBe(expected);
    });

    it.each(videoCases)('$name', ({ content, expected }) => {
        const result = trimTrailingNewlineAfterMedia(content);
        expect(result).toBe(expected);
    });

    it.each(uppercaseCases)('$name', ({ content, expected }) => {
        const result = trimTrailingNewlineAfterMedia(content);
        expect(result).toBe(expected);
    });

    it.each(nonRemovalCases)('$name', ({ content, expected }) => {
        const result = trimTrailingNewlineAfterMedia(content);
        expect(result).toBe(expected);
    });
});

describe('PostManager editor state helpers', () => {
    let mockDeps: PostManagerDeps;
    let manager: PostManager;

    beforeEach(() => {
        mockDeps = {
            extractContentWithImagesFn: vi.fn(),
            extractImageBlurhashMapFn: vi.fn(),
            resetEditorStateFn: vi.fn(),
            resetPostStatusFn: vi.fn(),
            mediaFreePlacementStore: { value: true },
            mediaGalleryStore: {
                getContentUrls: vi.fn().mockReturnValue([]),
                getImageBlurhashMap: vi.fn().mockReturnValue({}),
                clearAll: vi.fn(),
            },
            contentWarningStore: {
                value: false,
                reset: vi.fn(),
            },
            contentWarningReasonStore: {
                value: '',
                reset: vi.fn(),
            },
            hashtagStore: {
                hashtags: [],
                tags: [],
            },
            nip65ReadRelayLookupFn: vi.fn().mockResolvedValue({ readRelays: [] }),
            clearReplyQuoteFn: vi.fn(),
            console: createMockConsole(),
        };

        manager = new PostManager(undefined, mockDeps);
    });

    describe('preparePostContent', () => {
        it('エディタからコンテンツを抽出する', () => {
            const mockEditor = createMockEditor();
            const expectedContent = 'Test content';
            (mockDeps.extractContentWithImagesFn as any).mockReturnValue(expectedContent);

            const result = manager.preparePostContent(mockEditor.editor);

            expect(mockDeps.extractContentWithImagesFn).toHaveBeenCalledWith(mockEditor.editor);
            expect(result).toBe(expectedContent);
        });

        it('ギャラリーモードでは注入された mediaGalleryStore のURLを結合する', () => {
            const mockEditor = createMockEditor();
            mockDeps.mediaFreePlacementStore = { value: false };
            mockDeps.mediaGalleryStore = {
                getContentUrls: vi.fn().mockReturnValue([
                    'https://example.com/a.jpg',
                    'https://example.com/b.mp4',
                ]),
                getImageBlurhashMap: vi.fn(),
                clearAll: vi.fn(),
            };
            (mockDeps.extractContentWithImagesFn as any).mockReturnValue('Hello');
            manager = new PostManager(undefined, mockDeps);

            const result = manager.preparePostContent(mockEditor.editor);

            expect(mockDeps.mediaGalleryStore.getContentUrls).toHaveBeenCalled();
            expect(result).toBe('Hello\nhttps://example.com/a.jpg\nhttps://example.com/b.mp4');
        });
    });

    describe('prepareImageBlurhashMap', () => {
        it('エディタから画像blurhashマップを準備する', () => {
            const mockEditor = createMockEditor();
            const imageOxMap = { 'https://example.com/image.jpg': '100' };
            const imageXMap = { 'https://example.com/image.jpg': '200' };
            const rawBlurhashMap = { 'https://example.com/image.jpg': 'blurhash123' };

            (mockDeps.extractImageBlurhashMapFn as any).mockReturnValue(rawBlurhashMap);
            mockEditor.editor.state.doc.descendants.mockImplementation((callback: (node: any) => void) => {
                callback({
                    type: { name: 'image' },
                    attrs: {
                        src: 'https://example.com/image.jpg',
                        dim: '640x480',
                        alt: 'sample',
                        size: 1234,
                        uploadProtocol: 'blossom',
                        isPlaceholder: false,
                    },
                });
            });

            const result = manager.prepareImageBlurhashMap(mockEditor.editor, imageOxMap, imageXMap);

            expect(mockDeps.extractImageBlurhashMapFn).toHaveBeenCalledWith(mockEditor.editor);
            expect(result).toEqual({
                'https://example.com/image.jpg': {
                    m: 'image/jpeg',
                    blurhash: 'blurhash123',
                    dim: '640x480',
                    alt: 'sample',
                    size: 1234,
                    uploadProtocol: 'blossom',
                    ox: '100',
                    x: '200',
                }
            });
        });

        it("includes uploaded AVIF metadata for extensionless editor images without a blurhash", () => {
            const mockEditor = createMockEditor();
            const url = "https://cdn.example.com/blob";
            vi.mocked(mockDeps.extractImageBlurhashMapFn!).mockReturnValue({});
            mockEditor.editor.state.doc.descendants.mockImplementation((callback: (node: any) => void) => {
                callback({ type: { name: "image" }, attrs: { src: url, m: "image/avif", dim: "384x256" } });
            });

            expect(manager.prepareImageBlurhashMap(mockEditor.editor, {}, {})).toMatchObject({
                [url]: { m: "image/avif", dim: "384x256" },
            });
        });

        it('ギャラリーモードでは注入された mediaGalleryStore のblurhash mapを使う', () => {
            const mockEditor = createMockEditor();
            const galleryBlurhashMap = {
                'https://example.com/gallery.jpg': {
                    m: 'image/jpeg',
                    blurhash: 'gallery-blurhash',
                },
            };

            mockDeps.mediaFreePlacementStore = { value: false };
            mockDeps.mediaGalleryStore = {
                getContentUrls: vi.fn(),
                getImageBlurhashMap: vi.fn().mockReturnValue(galleryBlurhashMap),
                clearAll: vi.fn(),
            };
            manager = new PostManager(undefined, mockDeps);

            const result = manager.prepareImageBlurhashMap(mockEditor.editor, {}, {});

            expect(mockDeps.mediaGalleryStore.getImageBlurhashMap).toHaveBeenCalled();
            expect(mockDeps.extractImageBlurhashMapFn).not.toHaveBeenCalled();
            expect(result).toEqual(galleryBlurhashMap);
        });
    });

    describe('resetPostContent', () => {
        it('エディタをリセットし、ストアもリセットする', () => {
            const mockEditor = createMockEditor();

            manager.resetPostContent(mockEditor.editor);

            expect(mockEditor.clearContent).toHaveBeenCalled();
            expect(mockDeps.resetEditorStateFn).toHaveBeenCalled();
            expect(mockDeps.resetPostStatusFn).toHaveBeenCalled();
            expect(mockDeps.contentWarningStore?.reset).toHaveBeenCalled();
            expect(mockDeps.contentWarningReasonStore?.reset).toHaveBeenCalled();
            expect(mockDeps.mediaGalleryStore?.clearAll).toHaveBeenCalled();
            expect(mockDeps.clearReplyQuoteFn).toHaveBeenCalled();
        });
    });

    describe('clearContentAfterSuccess', () => {
        it('投稿成功後にエディタのコンテンツをクリアする（ピン留めOFF）', () => {
            const mockEditor = createMockEditor();

            manager.clearContentAfterSuccess(mockEditor.editor);

            expect(mockEditor.clearContent).toHaveBeenCalled();
            expect(mockEditor.insertContent).not.toHaveBeenCalled();
            expect(mockEditor.editor.commands.setTextSelection).toHaveBeenCalledWith(1);
            expect(mockEditor.focus).not.toHaveBeenCalled();
            expect(mockDeps.contentWarningStore?.reset).toHaveBeenCalled();
            expect(mockDeps.contentWarningReasonStore?.reset).toHaveBeenCalled();
            expect(mockDeps.mediaGalleryStore?.clearAll).toHaveBeenCalled();
        });

        it('固定中のハッシュタグのうち投稿に含まれたものだけを復元し、固定集合も絞り込む', () => {
            const pinned = new Set(['test', 'hello', 'removed']);
            const replace = vi.fn((values: readonly string[]) => {
                pinned.clear();
                values.forEach((value) => pinned.add(value.toLowerCase()));
            });
            mockDeps.hashtagPinStore = { has: (tag) => pinned.has(tag.toLowerCase()), replace };
            mockDeps.hashtagStore = {
                hashtags: ['Test', 'other', 'hello'],
                tags: [['t', 'test'], ['t', 'other'], ['t', 'hello']],
            };
            manager = new PostManager(undefined, mockDeps);

            const mockEditor = createMockEditor();
            manager.clearContentAfterSuccess(mockEditor.editor);

            expect(mockEditor.clearContent).toHaveBeenCalled();
            expect(mockEditor.insertContent).toHaveBeenCalledWith(' #Test #hello');
            expect(replace).toHaveBeenCalledWith(['Test', 'hello']);
            expect([...pinned]).toEqual(['test', 'hello']);
            expect(mockEditor.editor.commands.setTextSelection).toHaveBeenCalledWith(1);
            expect(mockEditor.focus).not.toHaveBeenCalled();
        });

        it('固定中のハッシュタグが投稿に無い場合: insertContentを呼ばない', () => {
            mockDeps.hashtagPinStore = { has: () => true, replace: vi.fn() };
            manager = new PostManager(undefined, mockDeps);
            hashtagDataStore.hashtags = [];

            const mockEditor = createMockEditor();
            manager.clearContentAfterSuccess(mockEditor.editor);

            expect(mockEditor.clearContent).toHaveBeenCalled();
            expect(mockEditor.insertContent).not.toHaveBeenCalled();
            expect(mockEditor.editor.commands.setTextSelection).toHaveBeenCalledWith(1);
            expect(mockEditor.focus).not.toHaveBeenCalled();
        });
    });

    describe('performPostSubmission', () => {
        it('sends the checked content and emoji snapshot without extracting again', async () => {
            const snapshot = { content: 'checked :wave:', emojiTags: [['emoji', 'wave', 'https://example.invalid/wave.png']] };
            const extract = vi.spyOn(manager, 'preparePostPayload');
            const submit = vi.spyOn(manager, 'submitPost').mockResolvedValue({ success: true });
            vi.mocked(mockDeps.extractImageBlurhashMapFn!).mockReturnValue({});
            await manager.performPostSubmission(createMockEditor().editor, snapshot, {}, {});
            expect(extract).not.toHaveBeenCalled();
            expect(submit).toHaveBeenCalledWith(snapshot.content, expect.any(Object), snapshot.emojiTags);
        });
        let mockRxNostr: RxNostr;
        let mockAuthState: AuthState;
        let mockHashtagStore: HashtagStore;
        let mockKeyManager: MockKeyManager;

        beforeEach(() => {
            mockRxNostr = createMockRxNostr();
            (mockRxNostr as any).getDefaultRelays = vi.fn(() => ({
                'wss://relay1.example.com/': {
                    url: 'wss://relay1.example.com/',
                    read: true,
                    write: true,
                },
            }));
            mockAuthState = {
                isAuthenticated: true,
                type: 'nsec',
                pubkey: 'testpubkey123',
                npub: '',
                nprofile: '',
                isValid: true,
                isInitialized: true
            };
            mockHashtagStore = {
                hashtags: ['test'],
                tags: [['t', 'test']]
            };
            mockKeyManager = new MockKeyManager('test-secret-key', 'test-storage-key', false);

            mockDeps.authStateStore = { value: mockAuthState };
            mockDeps.hashtagStore = mockHashtagStore;
            mockDeps.keyManager = mockKeyManager;
            mockDeps.seckeySignerFn = vi.fn().mockImplementation((key: string) => ({
                signEvent: vi.fn().mockImplementation(async (event: any) => ({
                    ...event,
                    id: 'signed-test-event-id',
                    sig: "mock-signature",
                }))
            }));

            manager = new PostManager(mockRxNostr, mockDeps);
        });

        it('投稿処理を実行し、成功時にコールバックを呼び出す', async () => {
            const mockEditor = createMockEditor();
            const imageOxMap = {};
            const imageXMap = {};
            const onStart = vi.fn();
            const onSuccess = vi.fn();
            const onError = vi.fn();

            const expectedContent = 'Test content';
            (mockDeps.extractContentWithImagesFn as any).mockReturnValue(expectedContent);
            (mockDeps.extractImageBlurhashMapFn as any).mockReturnValue({});

            // 成功レスポンスのモック
            const mockObservable = {
                subscribe: vi.fn((observer) => {
                    process.nextTick(() => {
                        observer.next({
                            from: 'wss://relay1.example.com/',
                            ok: true,
                            done: true,
                            eventId: 'test-event-id',
                            type: 'ok',
                            message: ''
                        });
                    });
                    return { unsubscribe: vi.fn() };
                })
            };

            vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

            await manager.performPostSubmission(mockEditor.editor, { content: expectedContent, emojiTags: [] }, imageOxMap, imageXMap, onStart, onSuccess, onError);

            expect(onStart).toHaveBeenCalled();
            expect(onSuccess).toHaveBeenCalled();
            expect(onError).not.toHaveBeenCalled();
        });

        it('投稿処理が失敗した場合、エラーコールバックを呼び出す', async () => {
            const mockEditor = createMockEditor();
            const imageOxMap = {};
            const imageXMap = {};
            const onStart = vi.fn();
            const onSuccess = vi.fn();
            const onError = vi.fn();

            const expectedContent = 'Test content';
            (mockDeps.extractContentWithImagesFn as any).mockReturnValue(expectedContent);
            (mockDeps.extractImageBlurhashMapFn as any).mockReturnValue({});

            // エラーレスポンスのモック
            const mockObservable = {
                subscribe: vi.fn((observer) => {
                    process.nextTick(() => {
                        observer.error(new Error('Network error'));
                    });
                    return { unsubscribe: vi.fn() };
                })
            };

            vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

            await manager.performPostSubmission(mockEditor.editor, { content: expectedContent, emojiTags: [] }, imageOxMap, imageXMap, onStart, onSuccess, onError);

            expect(onStart).toHaveBeenCalled();
            expect(onSuccess).not.toHaveBeenCalled();
            expect(onError).toHaveBeenCalledWith('post_network_error');
        });
    });
});

describe('PostEventBuilder', () => {
    describe('buildEvent', () => {
        it('基本的なイベントを構築する', async () => {
            const content = 'Test post';
            const hashtags = ['test', 'example'];
            const tags: string[][] = [];

            const event = await PostEventBuilder.buildEvent(content, hashtags, tags);

            expect(event.kind).toBe(1);
            expect(event.content).toBe(content);
            expect(event.tags).toEqual([['t', 'test'], ['t', 'example']]);
            expect(event.created_at).toBeTypeOf('number');
            expect(event.pubkey).toBeUndefined();
        });

        it('既存のtagsがある場合はそれを使用する', async () => {
            const content = 'Test post';
            const hashtags = ['test'];
            const existingTags: string[][] = [['t', 'existing'], ['t', 'tags']];

            const event = await PostEventBuilder.buildEvent(content, hashtags, existingTags);

            expect(event.tags).toEqual([['t', 'existing'], ['t', 'tags']]);
        });

        it('pubkeyが指定された場合は設定する', async () => {
            const content = 'Test post';
            const hashtags: string[] = [];
            const tags: string[][] = [];
            const pubkey = 'testpubkey123';

            const event = await PostEventBuilder.buildEvent(content, hashtags, tags, pubkey);

            expect(event.pubkey).toBe(pubkey);
        });

        it('クライアントタグを追加する', async () => {
            const content = 'Test post';
            const hashtags: string[] = [];
            const tags: string[][] = [];
            const getClientTagFn = vi.fn().mockReturnValue(['client', 'test-client']);

            const event = await PostEventBuilder.buildEvent(
                content, hashtags, tags, undefined, undefined, undefined, getClientTagFn
            );

            expect(getClientTagFn).toHaveBeenCalled();
            expect(event.tags).toContainEqual(['client', 'test-client']);
        });

        it('クライアントタグ関数がnullを返す場合は追加しない', async () => {
            const getClientTagFn = vi.fn().mockReturnValue(null);

            const event = await PostEventBuilder.buildEvent(
                'Test post', [], [], undefined, undefined, undefined, getClientTagFn,
            );

            expect(getClientTagFn).toHaveBeenCalled();
            expect(event.tags).toEqual([]);
        });

        it('画像imetaタグを追加する', async () => {
            const content = 'Test post with image';
            const hashtags: string[] = [];
            const tags: string[][] = [];
            const imageImetaMap = {
                'https://example.com/image.jpg': {
                    m: 'image/jpeg',
                    blurhash: 'testblurhash'
                }
            };
            const createImetaTagFn = vi.fn().mockResolvedValue(['imeta', 'url https://example.com/image.jpg', 'm image/jpeg']);

            const event = await PostEventBuilder.buildEvent(
                content, hashtags, tags, undefined, imageImetaMap, createImetaTagFn
            );

            expect(createImetaTagFn).toHaveBeenCalledWith({
                url: 'https://example.com/image.jpg',
                m: 'image/jpeg',
                blurhash: 'testblurhash'
            });
            expect(event.tags).toContainEqual(['imeta', 'url https://example.com/image.jpg', 'm image/jpeg']);
        });

        it('複数画像のimetaタグを順番に追加する', async () => {
            const createImetaTagFn = vi.fn(async (meta: { url: string; m: string }) => [
                'imeta',
                `url ${meta.url}`,
                `m ${meta.m}`,
            ]);

            const event = await PostEventBuilder.buildEvent(
                'Test post with images',
                [],
                [],
                undefined,
                {
                    'https://example.com/a.jpg': { m: 'image/jpeg' },
                    'https://example.com/b.png': { m: 'image/png' },
                },
                createImetaTagFn,
            );

            expect(createImetaTagFn).toHaveBeenCalledTimes(2);
            expect(event.tags).toEqual([
                ['imeta', 'url https://example.com/a.jpg', 'm image/jpeg'],
                ['imeta', 'url https://example.com/b.png', 'm image/png'],
            ]);
        });

        it('content warning に理由がある場合は理由付きタグとnsfwタグを追加する', async () => {
            const event = await PostEventBuilder.buildEvent(
                'Sensitive content',
                [],
                [],
                undefined,
                undefined,
                undefined,
                undefined,
                true,
                'Spoiler',
            );

            expect(event.tags).toEqual([
                ['content-warning', 'Spoiler'],
                ['t', 'nsfw'],
            ]);
            expect(event.content).toBe('Sensitive content');
        });

        it('content warning の理由が空白のみの場合は理由なしタグを追加する', async () => {
            const event = await PostEventBuilder.buildEvent(
                'Sensitive content',
                [],
                [],
                undefined,
                undefined,
                undefined,
                undefined,
                true,
                '   ',
            );

            expect(event.tags).toEqual([
                ['content-warning'],
                ['t', 'nsfw'],
            ]);
        });

        it('既存nsfwタグがある場合はcontent warningのみを補う', async () => {
            const event = await PostEventBuilder.buildEvent(
                'Already tagged',
                [],
                [['t', 'nsfw']],
                undefined,
                undefined,
                undefined,
                undefined,
                false,
            );

            expect(event.tags).toEqual([
                ['t', 'nsfw'],
                ['content-warning'],
            ]);
        });

        it('Sensitive kind opt-in は本文をevent.contentに保ち、NIP-36 CW metadataを付ける', async () => {
            const event = await PostEventBuilder.buildEvent(
                'Sensitive body', [], [], undefined, undefined, undefined,
                undefined, true, ' Spoiler ', undefined, undefined, undefined, true,
            );

            expect(event.content).toBe('Sensitive body');
            expect(event.tags).toEqual([
                ['content-warning', 'Spoiler'],
            ]);
        });

        it('Sensitive kind opt-in はreasonなしなら従来どおり1要素CW tagを出す', async () => {
            const event = await PostEventBuilder.buildEvent(
                'Sensitive body', [], [], undefined, undefined, undefined,
                undefined, true, '   ', undefined, undefined, undefined, true,
            );

            expect(event.content).toBe('Sensitive body');
            expect(event.tags).toEqual([
                ['content-warning'],
            ]);
        });

        it('fail-closed opt-in はCWとnsfw hashtagを独立させる', async () => {
            const cwOnly = await PostEventBuilder.buildEvent(
                'Sensitive body', [], [], undefined, undefined, undefined,
                undefined, true, '', undefined, undefined, undefined, true,
            );
            const nsfwOnly = await PostEventBuilder.buildEvent(
                'Classified body', [], [['t', 'nsfw']], undefined, undefined,
                undefined, undefined, false, '', undefined, undefined, undefined, true,
            );
            const both = await PostEventBuilder.buildEvent(
                'Sensitive body', [], [['t', 'nsfw']], undefined, undefined,
                undefined, undefined, true, 'Spoiler', undefined, undefined, undefined, true,
            );

            expect(cwOnly.tags).toEqual([
                ['content-warning'],
            ]);
            expect(nsfwOnly.content).toBe('Classified body');
            expect(nsfwOnly.tags).toEqual([['t', 'nsfw']]);
            expect(both.tags).toEqual([
                ['t', 'nsfw'],
                ['content-warning', 'Spoiler'],
            ]);
        });

        it('replyQuoteTags を先頭に配置する', async () => {
            const replyQuoteTags = [
                ['e', 'reply-event-id'],
                ['q', 'quoted-event-id'],
            ];

            const event = await PostEventBuilder.buildEvent(
                'Reply post',
                [],
                [['t', 'example']],
                undefined,
                undefined,
                undefined,
                undefined,
                false,
                undefined,
                replyQuoteTags,
            );

            expect(event.tags).toEqual([
                ['e', 'reply-event-id'],
                ['q', 'quoted-event-id'],
                ['t', 'example'],
            ]);
        });

        it('channel context がある場合は kind 42 と root e タグを構築する', async () => {
            const channelContext = {
                eventId: 'channel-root-event',
                relayHints: ['wss://channel-relay.example.com'],
                name: 'General',
                about: 'General discussion',
                picture: 'https://example.com/channel.png',
            };

            const event = await PostEventBuilder.buildEvent(
                'Channel root message',
                [],
                [],
                undefined,
                undefined,
                undefined,
                undefined,
                false,
                undefined,
                undefined,
                channelContext,
            );

            expect(event.kind).toBe(42);
            expect(event.tags).toEqual([
                ['e', 'channel-root-event', 'wss://channel-relay.example.com', 'root'],
            ]);
        });

        it('kind 42引用はchannel root eタグとqタグを持ちreply eタグを持たない', async () => {
            const event = await PostEventBuilder.buildEvent(
                'Channel quote\nnostr:nevent1example',
                [],
                [],
                undefined,
                undefined,
                undefined,
                undefined,
                false,
                undefined,
                [['q', 'quoted-kind-42', 'wss://quote.example.com']],
                {
                    eventId: 'channel-root-event',
                    relayHints: ['wss://channel-relay.example.com'],
                    name: 'General',
                    about: null,
                    picture: null,
                },
            );

            expect(event.kind).toBe(42);
            expect(event.tags).toContainEqual([
                'e',
                'channel-root-event',
                'wss://channel-relay.example.com',
                'root',
            ]);
            expect(event.tags).toContainEqual([
                'q',
                'quoted-kind-42',
                'wss://quote.example.com',
            ]);
            expect(event.tags.filter((tag: string[]) => tag[0] === 'e'))
                .toHaveLength(1);
        });

        it('emoji tags を kind 1 に追加する', async () => {
            const event = await PostEventBuilder.buildEvent(
                'Hello :blobcat:',
                [],
                [],
                undefined,
                undefined,
                undefined,
                undefined,
                false,
                undefined,
                undefined,
                null,
                [['emoji', 'blobcat', 'https://example.com/blobcat.webp']],
            );

            expect(event.kind).toBe(1);
            expect(event.tags).toContainEqual([
                'emoji',
                'blobcat',
                'https://example.com/blobcat.webp',
            ]);
        });

        it('emoji tags を kind 42 に追加する', async () => {
            const channelContext = {
                eventId: 'channel-root-event',
                relayHints: ['wss://channel-relay.example.com'],
                channelRelays: ['wss://channel-relay.example.com'],
                name: 'General',
                about: 'General discussion',
                picture: '',
            };

            const event = await PostEventBuilder.buildEvent(
                'Hello :blobcat:',
                [],
                [],
                undefined,
                undefined,
                undefined,
                undefined,
                false,
                undefined,
                undefined,
                channelContext,
                [['emoji', 'blobcat', 'https://example.com/blobcat.webp']],
            );

            expect(event.kind).toBe(42);
            expect(event.tags).toContainEqual([
                'emoji',
                'blobcat',
                'https://example.com/blobcat.webp',
            ]);
        });
    });
});

describe('PostEventSender', () => {
    let mockRxNostr: RxNostr;
    let mockConsole: ReturnType<typeof createMockConsole>;
    let sender: PostEventSender;
    let mockSubscription: any;

    beforeEach(() => {
        mockSubscription = {
            unsubscribe: vi.fn()
        };

        mockRxNostr = {
            send: vi.fn()
        } as any;

        mockConsole = createMockConsole();

        sender = new PostEventSender(mockRxNostr, mockConsole);
    });

    afterEach(() => {
        vi.clearAllMocks();
    });

    it('成功した送信を処理する', async () => {
        const event = { kind: 1, content: 'test' };

        // 成功レスポンスのモック
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                // 即座にnextを呼び出す
                process.nextTick(() => {
                    observer.next({
                        from: 'wss://relay1.example.com/',
                        ok: true,
                        done: true,
                        eventId: 'test-event-id',
                        type: 'ok',
                        message: ''
                    });
                });
                return { unsubscribe: vi.fn() };
            })
        };

        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await sender.sendEvent(event);

        expect(result.success).toBe(true);
        expect(mockRxNostr.send).toHaveBeenCalledWith(event, expect.objectContaining({ completeOn: 'all-ok' }));
    });

    it('NIP-65の全宛先モードはObservable error後も確認済みACKを保持する', async () => {
        const event = { id: 'event-id', kind: 1, content: 'test' };
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                observer.next({
                    from: 'wss://accepted.example/',
                    ok: true,
                    done: true,
                    eventId: event.id,
                });
                observer.error(new Error('stream ended'));
                return { unsubscribe: vi.fn() };
            }),
        };
        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await sender.sendEvent(event, {
            targetRelays: [
                'wss://accepted.example/',
                'wss://unconfirmed.example/',
            ],
            includeDefaultWriteRelays: false,
            waitForAllRelays: true,
        });

        expect(result.timedOutRelays).toBeUndefined();
        expect(result).toMatchObject({
            success: true,
            acceptedRelays: ['wss://accepted.example/'],
        });
    });

    it('通常投稿は最初のACKで成功し、その後のObservable errorでも成功を保持する', async () => {
        vi.useFakeTimers();
        const event = { id: 'event-id', kind: 1, tags: [], content: 'ordinary post' };
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                observer.next({
                    from: 'wss://write.example/',
                    ok: true,
                    done: true,
                    eventId: event.id,
                });
                observer.error(new Error('stream ended after ACK'));
                return { unsubscribe: vi.fn() };
            }),
        };
        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        let settled = false;
        const pending = sender.sendEvent(event).then((result) => {
            settled = true;
            return result;
        });
        await Promise.resolve();
        expect(settled).toBe(true);
        await vi.advanceTimersByTimeAsync(1_499);
        expect(settled).toBe(true);
        await vi.advanceTimersByTimeAsync(1);
        await expect(pending).resolves.toMatchObject({
            success: true,
            eventId: event.id,
            acceptedRelays: ['wss://write.example/'],
        });
        expect(settled).toBe(true);
        vi.useRealTimers();
    });

    it('明示 relay が終了済みのみで default write relay を含めない場合は送信しない', async () => {
        const result = await sender.sendEvent(
            { kind: 1, content: 'test' },
            {
                targetRelays: [DECOMMISSIONED_RELAYS[0]],
                includeDefaultWriteRelays: false,
            },
        );

        expect(result).toEqual({ success: false, error: 'no_write_relays' });
        expect(mockRxNostr.send).not.toHaveBeenCalled();
    });

    it('read-only default Relay Configではpublishをno_write_relaysで閉じる', async () => {
        mockRxNostr.getDefaultRelays = vi.fn(() => ({
            "wss://read-only.example/": {
                url: "wss://read-only.example/",
                read: true,
                write: false,
            },
        }));

        await expect(sender.sendEvent({ kind: 1, content: "test" })).resolves.toEqual({
            success: false,
            error: "no_write_relays",
        });
        expect(mockRxNostr.send).not.toHaveBeenCalled();
    });

    it('AUTH後に成功したリレーを拒否一覧へ残さない', async () => {
        const event = { id: 'event-id', kind: 1, content: 'test' };
        const authAwareSender = new PostEventSender(mockRxNostr, mockConsole, {
            initialMs: 100,
            authMs: 100,
        });
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                observer.next({
                    from: 'wss://relay.example.com/',
                    ok: false,
                    done: false,
                    eventId: event.id,
                    notice: 'auth-required: login required',
                });
                observer.next({
                    from: 'wss://relay.example.com/',
                    ok: true,
                    done: true,
                    eventId: event.id,
                });
                observer.complete();
                return { unsubscribe: vi.fn() };
            }),
        };
        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await authAwareSender.sendEvent(event);

        expect(result).toEqual(expect.objectContaining({
            success: true,
            acceptedRelays: ['wss://relay.example.com/'],
            authRequiredRelays: ['wss://relay.example.com/'],
        }));
        expect(result.rejectedRelays).toBeUndefined();
    });

    it('AUTH後の最終拒否では、成功済み投稿のsettle期限へ戻す', async () => {
        vi.useFakeTimers();
        const event = { id: 'event-id', kind: 1, content: 'test' };
        const authAwareSender = new PostEventSender(mockRxNostr, mockConsole, {
            initialMs: 1_000,
            authMs: 30_000,
        });
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                observer.next({
                    from: 'wss://relay-a.example/',
                    ok: true,
                    done: true,
                    eventId: event.id,
                });
                observer.next({
                    from: 'wss://relay-b.example/',
                    ok: false,
                    done: false,
                    eventId: event.id,
                    notice: 'auth-required: login required',
                });
                observer.next({
                    from: 'wss://relay-b.example/',
                    ok: false,
                    done: true,
                    eventId: event.id,
                    notice: 'restricted: not registered',
                });
                return mockSubscription;
            }),
        };
        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const resultPromise = authAwareSender.sendEvent(event, {
            targetRelays: [
                'wss://relay-a.example/',
                'wss://relay-b.example/',
                'wss://relay-c.example/',
            ],
            includeDefaultWriteRelays: false,
        });
        await vi.advanceTimersByTimeAsync(30_000);

        await expect(resultPromise.then(result => result.deliverySettled ?? result)).resolves.toEqual(expect.objectContaining({
            success: true,
            acceptedRelays: ['wss://relay-a.example/'],
            timedOutRelays: ['wss://relay-c.example/'],
            rejectedRelays: [expect.objectContaining({
                relay: 'wss://relay-b.example/',
                category: 'restricted',
            })],
        }));
        vi.useRealTimers();
    });

    it('署名者付きでイベントを送信する', async () => {
        const event = { kind: 1, content: 'test' };
        const signer = { signEvent: vi.fn(), getPublicKey: vi.fn() };

        // 成功レスポンスのモック
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.next({
                        from: 'wss://relay1.example.com/',
                        ok: true,
                        done: true,
                        eventId: 'test-event-id',
                        type: 'ok',
                        message: ''
                    });
                });
                return { unsubscribe: vi.fn() };
            })
        };

        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        await sender.sendEvent(event, signer);

        expect(mockRxNostr.send).toHaveBeenCalledWith(event, expect.objectContaining({ completeOn: 'all-ok', signer }));
    });

    it('エラーを適切に処理する', async () => {
        const event = { kind: 1, content: 'test' };

        // エラーレスポンスのモック
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.error(new Error('Network error'));
                });
                return { unsubscribe: vi.fn() };
            })
        };

        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await sender.sendEvent(event);

        expect(result.success).toBe(false);
        expect(result.error).toBe('post_network_error');
        expect(mockConsole.error).toHaveBeenCalledWith(
            '送信エラー',
            { stage: 'publish', reason: 'unexpected' },
        );
    });

    it('応答なしタイムアウトを適切に処理する', async () => {
        const event = { kind: 1, content: 'test' };

        // 応答なしで complete するObservableをモック（rx-nostr の okTimeout 相当）
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.complete();
                });
                return { unsubscribe: vi.fn() };
            })
        };
        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await sender.sendEvent(event);

        expect(result.success).toBe(false);
        expect(result.error).toBe('post_timeout');
    });

    it('全リレーに拒否された場合を適切に処理する', async () => {
        const event = { kind: 1, content: 'test' };

        // ok:false を返してから complete するObservableをモック
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(async () => {
                    observer.next({ from: 'wss://relay1.example.com/', ok: false, done: true, eventId: 'id1', type: 'OK', notice: 'blocked' });
                    observer.next({ from: 'relay2', ok: false, done: true, eventId: 'id1', type: 'OK', notice: 'blocked' });
                    observer.complete();
                });
                return { unsubscribe: vi.fn() };
            })
        };
        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await sender.sendEvent(event);

        expect(result.success).toBe(false);
        expect(result.error).toBe('post_rejected');
    });

    it('send() に completeOn: all-ok オプションが渡される', async () => {
        const event = { kind: 1, content: 'test' };

        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.next({ from: 'wss://relay1.example.com/', ok: true, done: true, eventId: 'id1', type: 'OK' });
                });
                return { unsubscribe: vi.fn() };
            })
        };
        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        await sender.sendEvent(event);

        expect(mockRxNostr.send).toHaveBeenCalledWith(event, expect.objectContaining({ completeOn: 'all-ok' }));
    });
});

describe('PostManager統合テスト', () => {
    let manager: PostManager;
    let mockRxNostr: RxNostr;
    let mockDeps: PostManagerDeps;
    let mockAuthState: AuthState;
    let mockHashtagStore: HashtagStore;
    let mockKeyManager: MockKeyManager;

    beforeEach(() => {
        mockRxNostr = createMockRxNostr();
        (mockRxNostr as any).getDefaultRelays = vi.fn(() => ({
            'wss://relay1.example.com/': {
                url: 'wss://relay1.example.com/',
                read: true,
                write: true,
            },
        }));

        mockAuthState = {
            isAuthenticated: true,
            type: 'nsec',
            pubkey: 'testpubkey123',
            npub: '',
            nprofile: '',
            isValid: true,
            isInitialized: true
        };

        mockHashtagStore = {
            hashtags: ['test', 'example'],
            tags: []
        };

        mockKeyManager = new MockKeyManager('test-secret-key', 'test-storage-key', false);

        mockDeps = {
            authStateStore: { value: mockAuthState },
            writeRelaysStore: { value: ['wss://relay1.example.com/'] },
            hashtagStore: mockHashtagStore,
            keyManager: mockKeyManager,
            nip65ReadRelayLookupFn: vi.fn().mockResolvedValue({ readRelays: [] }),
            console: {
                log: vi.fn(),
                error: vi.fn()
            } as any,
            createImetaTagFn: vi.fn().mockResolvedValue(['imeta', 'test']),
            getClientTagFn: vi.fn().mockReturnValue(['client', 'test-client']),
            seckeySignerFn: vi.fn().mockImplementation((key: string) => ({
                signEvent: vi.fn().mockImplementation(async (event: any) => ({
                    ...event,
                    id: 'signed-test-event-id',
                    sig: "mock-signature",
                }))
            }))
        };

        manager = new PostManager(mockRxNostr, mockDeps);
    });

    afterEach(() => {
        vi.clearAllMocks();
    });

    it('秘密鍵認証で投稿を送信する', async () => {
        // 成功レスポンスのモック
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.next({
                        from: 'wss://relay1.example.com/',
                        ok: true,
                        done: true,
                        eventId: 'test-event-id',
                        type: 'ok',
                        message: ''
                    });
                });
                return { unsubscribe: vi.fn() };
            })
        };

        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await manager.submitPost('Test post content');

        expect(result.success).toBe(true);
        const [sentEvent, sendOptions] = vi.mocked(mockRxNostr.send).mock.calls[0] as [any, any];
        expect(sentEvent).toEqual(expect.objectContaining({
            kind: 1,
            content: 'Test post content',
            id: 'signed-test-event-id',
            sig: 'mock-signature',
            tags: expect.arrayContaining([
                ['t', 'test'],
                ['t', 'example'],
                ['client', 'test-client']
            ])
        }));
        expect(sendOptions).toEqual(expect.objectContaining({ completeOn: 'all-ok' }));
        expect(sendOptions.signer).toEqual(expect.objectContaining({
            signEvent: expect.any(Function),
        }));
    });

    it('getClientTagFn 未指定時は settingsStore.clientTagEnabled を使う', async () => {
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.next({
                        from: 'wss://relay1.example.com/',
                        ok: true,
                        done: true,
                        eventId: 'test-event-id',
                        type: 'ok',
                        message: ''
                    });
                });
                return { unsubscribe: vi.fn() };
            })
        };
        const depsWithoutClientTagFn = {
            ...mockDeps,
            getClientTagFn: undefined,
            settingsStore: {
                clientTagEnabled: false,
                quoteNotificationEnabled: false,
            },
        };
        manager = new PostManager(mockRxNostr, depsWithoutClientTagFn);
        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await manager.submitPost('Test post content');
        const sentEvent = vi.mocked(mockRxNostr.send).mock.calls[0][0] as any;

        expect(result.success).toBe(true);
        expect(sentEvent.tags.some((tag: string[]) => tag[0] === 'client')).toBe(false);
    });

    it('Sensitive setting ON + explicit CW sends payload kind 36 before the empty kind 1 Structure', async () => {
        const mockObservable = { subscribe: vi.fn((observer) => {
            process.nextTick(() => observer.next({
                from: 'wss://relay1.example.com/', ok: true, done: true,
                eventId: 'test-event-id', type: 'ok', message: '',
            }));
            return { unsubscribe: vi.fn() };
        }) };
        const deps = {
            ...mockDeps,
            contentWarningStore: { value: true, reset: vi.fn() },
            contentWarningReasonStore: { value: 'Spoiler', reset: vi.fn() },
            settingsStore: {
                clientTagEnabled: true,
                quoteNotificationEnabled: false,
                replyNotificationEnabled: false,
                failClosedContentWarning: true,
            },
        };
        manager = new PostManager(mockRxNostr, deps);
        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await manager.submitPost('Sensitive body');
        const sentEvents = vi.mocked(mockRxNostr.send).mock.calls.map(([event]) => event as any);

        expect(result.success).toBe(true);
        expect(sentEvents).toHaveLength(2);
        expect(sentEvents[0]).toMatchObject({ kind: 36, content: 'Sensitive body', tags: [['k', '1']] });
        expect(sentEvents[1].kind).toBe(1);
        expect(sentEvents[1].content).toBe('');
        expect(sentEvents[1].tags).toContainEqual(['content-warning', 'Spoiler']);
        expect(sentEvents[1].tags).toContainEqual(['c', sentEvents[0].id, 'wss://relay1.example.com/']);
        expect(sentEvents[1].tags).not.toContainEqual(['t', 'nsfw']);
    });

    it.each([
        { kind: 7, mode: 'reply', sensitive: false },
        { kind: 7, mode: 'reply', sensitive: true },
        { kind: 7, mode: 'quote', sensitive: false },
        { kind: 6, mode: 'reply', sensitive: false },
        { kind: 6, mode: 'quote', sensitive: false },
        { kind: 16, mode: 'reply', sensitive: true },
        { kind: 16, mode: 'quote', sensitive: false },
    ] as const)('targets the selected kind $kind in a $mode (Sensitive: $sensitive)', async ({ kind, mode, sensitive }) => {
        const originalId = 'a'.repeat(64);
        const originalAuthor = 'b'.repeat(64);
        const parent = finalizeEvent({ kind, content: kind === 7 ? '+' : '', created_at: 100, tags: [
            ['e', originalId], ['p', originalAuthor], ...(kind === 6 ? [] : [['k', kind === 16 ? '42' : '1']]),
        ] }, generateSecretKey());
        const reference = {
            mode, eventId: parent.id, authorPubkey: parent.pubkey,
            relayHints: ['wss://parent.example.com/'], referencedEvent: parent,
            rootEventId: originalId, rootRelayHint: '', rootPubkey: originalAuthor,
            quoteNotificationEnabled: false, replyNotificationRecipients: [{ pubkey: originalAuthor, enabled: false }],
            authorDisplayName: null, authorPicture: null, loading: false, error: null,
        };
        mockDeps.replyQuoteState = { value: {
            reply: mode === 'reply' ? reference : null, quotes: mode === 'quote' ? [reference] : [],
        } } as any;
        mockDeps.contentWarningStore = { value: sensitive, reset: vi.fn() };
        mockDeps.contentWarningReasonStore = { value: 'Spoiler', reset: vi.fn() };
        mockDeps.settingsStore = { clientTagEnabled: true, quoteNotificationEnabled: false,
            replyNotificationEnabled: false, failClosedContentWarning: true } as any;
        vi.mocked(mockRxNostr.send).mockReturnValue({ subscribe: (observer: any) => {
            process.nextTick(() => observer.next({ from: 'wss://relay1.example.com/', ok: true, done: true,
                eventId: 'comment-event-id', type: 'ok', message: '' }));
            return { unsubscribe: vi.fn() };
        } } as any);
        manager = new PostManager(mockRxNostr, mockDeps);
        expect((await manager.submitPost('Response to selected event')).success).toBe(true);
        const events = vi.mocked(mockRxNostr.send).mock.calls.map(([event]) => event as any);
        const published = events.at(-1);
        expect(published.kind).toBe(mode === 'reply' ? 1111 : 1);
        if (mode === 'reply') {
            expect(published.tags.filter((tag: string[]) => ['E', 'K', 'P', 'e', 'k', 'p'].includes(tag[0]))).toEqual([
                ['E', parent.id, 'wss://parent.example.com/', parent.pubkey], ['K', String(kind)], ['P', parent.pubkey],
                ['e', parent.id, 'wss://parent.example.com/', parent.pubkey], ['k', String(kind)], ['p', parent.pubkey],
            ]);
        } else {
            expect(published.tags.filter((tag: string[]) => ['e', 'q', 'p'].includes(tag[0]))).toEqual([
                ['q', parent.id, 'wss://parent.example.com/', parent.pubkey],
            ]);
        }
        expect(published.tags.flat()).not.toContain(originalId);
        expect(published.tags.flat()).not.toContain(originalAuthor);
        if (sensitive) {
            expect(events).toHaveLength(2);
            expect(events[0]).toMatchObject({ kind: 36, content: 'Response to selected event', tags: [['k', '1111']] });
            expect(published.content).toBe('');
            expect(published.tags).toContainEqual(['c', events[0].id, 'wss://relay1.example.com/']);
        } else {
            expect(events).toHaveLength(1);
            expect(published.content).toContain('Response to selected event');
        }
    });

    it('Sensitive設定ONのkind 1111 replyはkindを維持してpayload分離する', async () => {
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => observer.next({
                    from: 'wss://relay1.example.com/',
                    ok: true,
                    done: true,
                    eventId: 'comment-event-id',
                    type: 'ok',
                    message: '',
                }));
                return { unsubscribe: vi.fn() };
            }),
        };
        const parentId = '1'.repeat(64);
        const parentPubkey = '2'.repeat(64);
        const parent = {
            id: parentId,
            pubkey: parentPubkey,
            kind: 1111,
            created_at: 100,
            content: 'parent body',
            tags: [
                ['E', parentId, '', parentPubkey], ['K', '1'], ['P', parentPubkey],
                ['e', parentId, '', parentPubkey], ['k', '1'], ['p', parentPubkey],
            ],
            sig: 'verified-by-upstream',
        };
        mockDeps.contentWarningStore = { value: true, reset: vi.fn() };
        mockDeps.contentWarningReasonStore = { value: 'Spoiler', reset: vi.fn() };
        mockDeps.settingsStore = {
            clientTagEnabled: true,
            quoteNotificationEnabled: false,
            replyNotificationEnabled: false,
            failClosedContentWarning: true,
        } as any;
        mockDeps.replyQuoteState = {
            value: {
                reply: {
                    mode: 'reply',
                    eventId: parentId,
                    relayHints: ['wss://parent.example.com/'],
                    authorPubkey: parentPubkey,
                    quoteNotificationEnabled: false,
                    authorDisplayName: null,
                    authorPicture: null,
                    referencedEvent: parent,
                    rootEventId: null,
                    rootRelayHint: null,
                    rootPubkey: null,
                    loading: false,
                    error: null,
                },
                quotes: [],
            },
        } as any;
        manager = new PostManager(mockRxNostr, mockDeps);
        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await manager.submitPost('Sensitive reply');
        const sentEvents = vi.mocked(mockRxNostr.send).mock.calls.map(([event]) => event as any);
        const [payload, structure] = sentEvents;

        expect(result.success).toBe(true);
        expect(payload).toMatchObject({ kind: 36, content: 'Sensitive reply', tags: [['k', '1111']] });
        expect(structure.kind).toBe(1111);
        expect(structure.content).toBe('');
        expect(structure.tags).toEqual(expect.arrayContaining([
            ['E', parentId, '', parentPubkey],
            ['K', '1'],
            ['P', parentPubkey],
            ['e', parentId, 'wss://parent.example.com/', parentPubkey],
            ['k', '1111'],
            ['p', parentPubkey],
            ['content-warning', 'Spoiler'],
        ]));
    });

    it('Structure publish failure after payload acceptance is partial and does not report success or clear inputs', async () => {
        const secretKey = generateSecretKey();
        const pubkey = getPublicKey(secretKey);
        mockAuthState.pubkey = pubkey;
        mockDeps.authStateStore = { value: mockAuthState };
        mockDeps.keyManager = new MockKeyManager('test-secret-key', 'test-storage-key', false);
        mockDeps.contentWarningStore = { value: true, reset: vi.fn() };
        mockDeps.contentWarningReasonStore = { value: 'Spoiler', reset: vi.fn() };
        mockDeps.settingsStore = {
            clientTagEnabled: true,
            quoteNotificationEnabled: false,
            replyNotificationEnabled: false,
            failClosedContentWarning: true,
        } as any;
        const signSensitiveEvent = vi.fn(async (template: any) => finalizeEvent(template, secretKey));
        mockDeps.seckeySignerFn = vi.fn(() => ({ signEvent: signSensitiveEvent }));
        mockDeps.console = createMockConsole();

        const notifications = {
            notifyPostSuccess: vi.fn(),
            notifyPostError: vi.fn(),
        };
        mockDeps.iframeMessageService = undefined;
        mockDeps.notificationPort = notifications as any;
        const clearReplyQuoteFn = vi.fn();
        mockDeps.clearReplyQuoteFn = clearReplyQuoteFn;
        vi.mocked(mockRxNostr.send).mockImplementation(((event: any) => {
            const observable = {
                subscribe: vi.fn((observer) => {
                    process.nextTick(() => {
                        observer.next({ from: 'wss://relay1.example.com/', ok: event.kind === 36, done: true, type: 'ok', message: 'rejected' });
                        observer.complete();
                    });
                    return { unsubscribe: vi.fn() };
                }),
            };
            return observable;
        }) as any);
        manager = new PostManager(mockRxNostr, mockDeps);

        const result = await manager.submitPost('Sensitive body');
        expect(result).toMatchObject({ success: false, error: 'postComponent.error.sensitive_partial_publish' });
        expect(mockRxNostr.send).toHaveBeenCalledTimes(2);
        expect((mockRxNostr.send as any).mock.calls[0][0]).toMatchObject({ kind: 36, content: 'Sensitive body' });
        expect((mockRxNostr.send as any).mock.calls[1][0]).toMatchObject({ kind: 1, content: '' });
        expect(notifications.notifyPostSuccess).not.toHaveBeenCalled();
        expect(notifications.notifyPostError).toHaveBeenCalledWith({ code: 'sensitive_partial_publish' });
        expect(clearReplyQuoteFn).not.toHaveBeenCalled();
    });

    it('payload accept後にsessionが変わったらStructureを送らずpartial publishとして入力を保持する', async () => {
        const secretKey = generateSecretKey();
        const pubkey = getPublicKey(secretKey);
        const nextPubkey = getPublicKey(generateSecretKey());
        mockAuthState.pubkey = pubkey;
        mockDeps.authStateStore = { value: mockAuthState };
        mockDeps.keyManager = new MockKeyManager('test-secret-key', 'test-storage-key', false);
        mockDeps.contentWarningStore = { value: true, reset: vi.fn() };
        mockDeps.contentWarningReasonStore = { value: 'Spoiler', reset: vi.fn() };
        mockDeps.settingsStore = {
            clientTagEnabled: true,
            quoteNotificationEnabled: false,
            replyNotificationEnabled: false,
            failClosedContentWarning: true,
        } as any;
        mockDeps.seckeySignerFn = vi.fn(() => ({
            signEvent: vi.fn(async (template: any) => finalizeEvent(template, secretKey)),
        }));
        mockDeps.saveSensitivePayloadFn = vi.fn();
        const notifications = {
            notifyPostSuccess: vi.fn(),
            notifyPostError: vi.fn(),
        };
        mockDeps.iframeMessageService = undefined;
        mockDeps.notificationPort = notifications as any;
        const clearReplyQuoteFn = vi.fn();
        mockDeps.clearReplyQuoteFn = clearReplyQuoteFn;

        let acceptPayload: (() => void) | undefined;
        const sentEvents: any[] = [];
        vi.mocked(mockRxNostr.send).mockImplementation(((event: any) => ({
            subscribe: vi.fn((observer) => {
                sentEvents.push(event);
                if (event.kind === 36) {
                    acceptPayload = () => {
                        observer.next({
                            from: 'wss://relay1.example.com/',
                            ok: true,
                            done: true,
                            eventId: event.id,
                            type: 'ok',
                            message: '',
                        });
                        observer.complete();
                    };
                } else {
                    process.nextTick(() => observer.complete());
                }
                return { unsubscribe: vi.fn() };
            }),
        })) as any);
        manager = new PostManager(mockRxNostr, mockDeps);

        const resultPromise = manager.submitPost('Sensitive body');
        await vi.waitFor(() => expect(acceptPayload).toBeDefined());
        mockAuthState.pubkey = nextPubkey;
        acceptPayload!();

        await expect(resultPromise).resolves.toMatchObject({
            success: false,
            error: 'postComponent.error.sensitive_partial_publish',
        });
        expect(sentEvents.map((event) => event.kind)).toEqual([36]);
        expect(notifications.notifyPostSuccess).not.toHaveBeenCalled();
        expect(notifications.notifyPostError).toHaveBeenCalledOnce();
        expect(notifications.notifyPostError).toHaveBeenCalledWith({ code: 'sensitive_partial_publish' });
        expect(clearReplyQuoteFn).not.toHaveBeenCalled();
    });

    it('同一accountのruntime切替後は古いsenderでStructureを送信せず入力を保持する', async () => {
        const secretKey = generateSecretKey();
        const pubkey = getPublicKey(secretKey);
        mockAuthState.pubkey = pubkey;
        mockDeps.authStateStore = { value: mockAuthState };
        mockDeps.keyManager = new MockKeyManager('test-secret-key', 'test-storage-key', false);
        mockDeps.contentWarningStore = { value: true, reset: vi.fn() };
        mockDeps.contentWarningReasonStore = { value: 'Spoiler', reset: vi.fn() };
        mockDeps.settingsStore = {
            clientTagEnabled: true,
            quoteNotificationEnabled: false,
            replyNotificationEnabled: false,
            failClosedContentWarning: true,
        } as any;
        mockDeps.seckeySignerFn = vi.fn(() => ({
            signEvent: vi.fn(async (template: any) => finalizeEvent(template, secretKey)),
        }));
        mockDeps.saveSensitivePayloadFn = vi.fn();
        const notifications = {
            notifyPostSuccess: vi.fn(),
            notifyPostError: vi.fn(),
        };
        mockDeps.iframeMessageService = undefined;
        mockDeps.notificationPort = notifications as any;
        const clearReplyQuoteFn = vi.fn();
        mockDeps.clearReplyQuoteFn = clearReplyQuoteFn;

        let acceptPayload: (() => void) | undefined;
        const sentEvents: any[] = [];
        vi.mocked(mockRxNostr.send).mockImplementation(((event: any) => ({
            subscribe: vi.fn((observer) => {
                sentEvents.push(event);
                if (event.kind === 36) {
                    acceptPayload = () => {
                        observer.next({
                            from: 'wss://relay1.example.com/',
                            ok: true,
                            done: true,
                            eventId: event.id,
                            type: 'ok',
                            message: '',
                        });
                        observer.complete();
                    };
                } else {
                    process.nextTick(() => observer.complete());
                }
                return { unsubscribe: vi.fn() };
            }),
        })) as any);
        manager = new PostManager(mockRxNostr, mockDeps);

        const resultPromise = manager.submitPost('Sensitive body');
        await vi.waitFor(() => expect(acceptPayload).toBeDefined());
        manager.setRxNostr({ ...mockRxNostr } as any);
        acceptPayload!();

        await expect(resultPromise).resolves.toMatchObject({
            success: false,
            error: 'post_timeout',
        });
        expect(sentEvents.map((event) => event.kind)).toEqual([36]);
        expect(notifications.notifyPostSuccess).not.toHaveBeenCalled();
        expect(notifications.notifyPostError).toHaveBeenCalledOnce();
        expect(notifications.notifyPostError).toHaveBeenCalledWith('post_timeout');
        expect(clearReplyQuoteFn).not.toHaveBeenCalled();
    });

    it('投稿成功時に署名済みeventを投稿履歴保存関数へ渡す', async () => {
        const savePostHistoryFn = vi.fn();
        mockDeps.savePostHistoryFn = savePostHistoryFn;
        mockDeps.writeRelaysStore = {
            value: [
                'wss://write.example.com',
                'wss://other-write.example.com',
            ],
        };
        manager = new PostManager(mockRxNostr, mockDeps);

        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.next({
                        from: 'wss://relay1.example.com',
                        ok: true,
                        done: true,
                        eventId: 'test-event-id',
                        type: 'ok',
                        message: ''
                    });
                });
                return { unsubscribe: vi.fn() };
            })
        };

        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await manager.submitPost('Test post content');

        expect(result.success).toBe(true);
        expect(savePostHistoryFn).toHaveBeenCalledWith(expect.objectContaining({
            event: expect.objectContaining({
                id: 'signed-test-event-id',
                sig: 'mock-signature',
                content: 'Test post content',
            }),
            acceptedRelays: ['wss://relay1.example.com/'],
            relayHints: ['wss://relay1.example.com/', 'wss://write.example.com/', 'wss://other-write.example.com/'],
        }));
    });

    it('投稿失敗時は投稿履歴保存関数を呼ばない', async () => {
        const savePostHistoryFn = vi.fn();
        mockDeps.savePostHistoryFn = savePostHistoryFn;
        manager = new PostManager(mockRxNostr, mockDeps);

        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.next({
                        from: 'wss://rejected.example.com',
                        ok: false,
                        done: true,
                        eventId: 'test-event-id',
                        type: 'ok',
                        message: 'rejected'
                    });
                    observer.complete();
                });
                return { unsubscribe: vi.fn() };
            })
        };

        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await manager.submitPost('Test post content');

        expect(result.success).toBe(false);
        expect(savePostHistoryFn).not.toHaveBeenCalled();
    });

    describe('NIP-88 poll', () => {
        const pollDraft = {
            options: [
                { id: 'opt1aaaaa', label: ' Yes ' },
                { id: 'opt2bbbbb', label: 'No' },
                { id: 'opt3ccccc', label: '   ' },
            ],
            pollType: 'multiplechoice' as const,
            durationSeconds: 3600,
        };

        function mockAcceptedSend() {
            vi.mocked(mockRxNostr.send).mockReturnValue({
                subscribe: vi.fn((observer) => {
                    process.nextTick(() => {
                        observer.next({
                            from: 'wss://relay1.example.com/',
                            ok: true,
                            done: true,
                            eventId: 'test-event-id',
                            type: 'ok',
                            message: '',
                        });
                    });
                    return { unsubscribe: vi.fn() };
                }),
            } as any);
        }

        it('添付時は kind 1068 に option / relay / polltype / endsAt を付け、投稿履歴へ保存しない', async () => {
            const savePostHistoryFn = vi.fn();
            mockDeps.savePostHistoryFn = savePostHistoryFn;
            mockDeps.pollStore = { value: pollDraft, reset: vi.fn() };
            manager = new PostManager(mockRxNostr, mockDeps);
            mockAcceptedSend();
            const before = Math.floor(Date.now() / 1000);

            const result = await manager.submitPost('Which one?');

            expect(result.success).toBe(true);
            const [sentEvent] = vi.mocked(mockRxNostr.send).mock.calls[0] as [any, any];
            expect(sentEvent.kind).toBe(1068);
            expect(sentEvent.content).toBe('Which one?');
            expect(sentEvent.tags).toEqual(expect.arrayContaining([
                ['t', 'test'],
                ['option', 'opt1aaaaa', 'Yes'],
                ['option', 'opt2bbbbb', 'No'],
                ['relay', 'wss://relay1.example.com/'],
                ['polltype', 'multiplechoice'],
            ]));
            expect(sentEvent.tags.filter((tag: string[]) => tag[0] === 'option')).toHaveLength(2);
            const endsAt = Number(sentEvent.tags.find((tag: string[]) => tag[0] === 'endsAt')?.[1]);
            expect(endsAt).toBeGreaterThanOrEqual(before + 3600);
            expect(endsAt).toBeLessThanOrEqual(Math.floor(Date.now() / 1000) + 3600);
            expect(savePostHistoryFn).not.toHaveBeenCalled();
        });

        it('有効な選択肢が2つ未満なら送信しない', async () => {
            mockDeps.pollStore = {
                value: { ...pollDraft, options: [{ id: 'onlyone01', label: 'Yes' }] },
                reset: vi.fn(),
            };
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Which one?');

            expect(result).toEqual({ success: false, error: 'postComponent.error.poll_invalid' });
            expect(mockRxNostr.send).not.toHaveBeenCalled();
        });

        it('fail-closed CW が有効な場合は送信しない', async () => {
            mockDeps.pollStore = { value: pollDraft, reset: vi.fn() };
            mockDeps.contentWarningStore = { value: true, reset: vi.fn() } as any;
            mockDeps.contentWarningReasonStore = { value: '', reset: vi.fn() } as any;
            mockDeps.settingsStore = {
                clientTagEnabled: true,
                failClosedContentWarning: true,
                quoteNotificationEnabled: true,
            } as any;
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Which one?');

            expect(result).toEqual({ success: false, error: 'postComponent.error.poll_fail_closed_cw_unsupported' });
            expect(mockRxNostr.send).not.toHaveBeenCalled();
        });

        it('チャンネル文脈では送信しない', async () => {
            mockDeps.pollStore = { value: pollDraft, reset: vi.fn() };
            mockDeps.channelContextState = {
                value: { eventId: 'a'.repeat(64), relayHints: [], channelRelays: [] } as any,
            };
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Which one?');

            expect(result).toEqual({ success: false, error: 'postComponent.error.poll_context_unsupported' });
            expect(mockRxNostr.send).not.toHaveBeenCalled();
        });
    });

    it('signEventを持たないsignerでは未署名送信しない', async () => {
        mockDeps.seckeySignerFn = vi.fn().mockReturnValue({
            sign: vi.fn(),
        });
        manager = new PostManager(mockRxNostr, mockDeps);

        const result = await manager.submitPost('Test post content');

        expect(result).toEqual({
            success: false,
            error: 'nostr_sign_event_not_supported',
        });
        expect(mockRxNostr.send).not.toHaveBeenCalled();
    });

    it('channel context がある場合は kind 42 の channel message を送信する', async () => {
        mockDeps.writeRelaysStore = { value: ['wss://relay1.example.com/', 'wss://relay2.example.com/'] };
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.next({
                        from: 'wss://relay1.example.com/',
                        ok: true,
                        done: true,
                        eventId: 'channel-message-id',
                        type: 'ok',
                        message: '',
                    });
                });
                return { unsubscribe: vi.fn() };
            }),
        };

        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        (mockDeps as any).channelContextState = {
            value: {
                eventId: 'channel-root-event',
                relayHints: ['wss://channel-lookup.example.com'],
                channelRelays: ['wss://channel-relay.example.com'],
                name: 'General',
                about: 'General discussion',
                picture: null,
            },
        };
        manager = new PostManager(mockRxNostr, mockDeps);

        const result = await manager.submitPost('Channel root message');

        expect(result.success).toBe(true);
        const [sentEvent, sendOptions] = vi.mocked(mockRxNostr.send).mock.calls[0] as [any, any];
        expect(sentEvent).toEqual(expect.objectContaining({
            kind: 42,
            content: 'Channel root message',
            id: 'signed-test-event-id',
            sig: 'mock-signature',
            tags: expect.arrayContaining([
                ['e', 'channel-root-event', 'wss://channel-relay.example.com', 'root'],
            ]),
        }));
        expect(sendOptions).toEqual(expect.objectContaining({
            completeOn: 'all-ok',
            on: {
                relays: ['wss://relay1.example.com/', 'wss://relay2.example.com/', 'wss://channel-relay.example.com/'],
            },
        }));
        expect(sendOptions.signer).toEqual(expect.objectContaining({
            signEvent: expect.any(Function),
        }));
        expect((mockDeps as any).channelContextState.value).toEqual({
            eventId: 'channel-root-event',
            relayHints: ['wss://channel-lookup.example.com'],
            channelRelays: ['wss://channel-relay.example.com'],
            name: 'General',
            about: 'General discussion',
            picture: null,
        });
    });

    it('channel reply 投稿では channel root と reply e タグを併用する', async () => {
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.next({
                        from: 'wss://relay1.example.com/',
                        ok: true,
                        done: true,
                        eventId: 'channel-reply-id',
                        type: 'ok',
                        message: '',
                    });
                });
                return { unsubscribe: vi.fn() };
            }),
        };

        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        (mockDeps as any).channelContextState = {
            value: {
                eventId: 'channel-root-event',
                relayHints: ['wss://channel-lookup.example.com'],
                channelRelays: ['wss://channel-relay.example.com'],
                name: 'General',
                about: null,
                picture: null,
            },
        };
        mockDeps.replyQuoteState = {
            value: {
                reply: {
                    mode: 'reply',
                    eventId: 'channel-reply-target',
                    relayHints: ['wss://reply-relay.example.com'],
                    authorPubkey: 'f'.repeat(64),
                    quoteNotificationEnabled: false,
                    authorDisplayName: null,
                    authorPicture: null,
                    referencedEvent: null,
                    rootEventId: 'some-thread-root',
                    rootRelayHint: 'wss://thread-root.example.com',
                    rootPubkey: null,
                    loading: false,
                    error: null,
                },
                quotes: [],
            },
        } as any;

        manager = new PostManager(mockRxNostr, mockDeps);

        const result = await manager.submitPost('Channel reply message');

        expect(result.success).toBe(true);
        expect(mockRxNostr.send).toHaveBeenCalledWith(
            expect.objectContaining({
                kind: 42,
                tags: expect.arrayContaining([
                    ['e', 'channel-root-event', 'wss://channel-relay.example.com', 'root'],
                    ['e', 'channel-reply-target', 'wss://reply-relay.example.com', 'reply', 'ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff'],
                    ['p', 'ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff'],
                ]),
            }),
            expect.any(Object),
        );
        expect(mockRxNostr.send).not.toHaveBeenCalledWith(
            expect.objectContaining({
                tags: expect.arrayContaining([
                    ['e', 'some-thread-root', 'wss://thread-root.example.com', 'root'],
                ]),
            }),
            expect.any(Object),
        );
    });

    it('canonical NIP-10のkind 42 reply stateを最終eventへ正しく構築する', async () => {
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.next({
                        from: 'wss://relay1.example.com/',
                        ok: true,
                        done: true,
                        eventId: 'channel-reply-canonical-id',
                        type: 'ok',
                        message: '',
                    });
                });
                return { unsubscribe: vi.fn() };
            }),
        };
        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const channelEventId = 'a'.repeat(64);
        const replyEventId = 'b'.repeat(64);
        const channelAuthor = 'c'.repeat(64);
        const replyAuthor = 'd'.repeat(64);
        const replyRelay = 'wss://reply-relay.example.com';
        const threadEvent = {
            id: replyEventId,
            pubkey: replyAuthor,
            created_at: 1000,
            kind: 42,
            tags: [
                ['e', channelEventId, 'wss://channel-relay.example.com', 'ROOT', channelAuthor],
            ],
            content: 'existing channel message',
            sig: 'sig',
        } as any;
        const replyQuoteService = new ReplyQuoteService();
        const threadInfo = replyQuoteService.extractThreadInfo(threadEvent);

        expect(threadInfo).toEqual({
            rootEventId: null,
            rootRelayHint: 'wss://channel-relay.example.com/',
            rootPubkey: channelAuthor,
        });

        (mockDeps as any).replyQuoteService = replyQuoteService;
        (mockDeps as any).channelContextState = {
            value: {
                eventId: channelEventId,
                relayHints: ['wss://channel-lookup.example.com'],
                channelRelays: ['wss://channel-relay.example.com'],
                name: 'General',
                about: null,
                picture: null,
            },
        };
        mockDeps.replyQuoteState = {
            value: {
                reply: {
                    mode: 'reply',
                    eventId: replyEventId,
                    relayHints: [replyRelay],
                    authorPubkey: replyAuthor,
                    quoteNotificationEnabled: false,
                    authorDisplayName: null,
                    authorPicture: null,
                    referencedEvent: threadEvent,
                    rootEventId: threadInfo.rootEventId,
                    rootRelayHint: threadInfo.rootRelayHint,
                    rootPubkey: threadInfo.rootPubkey,
                    loading: false,
                    error: null,
                },
                quotes: [],
            },
        } as any;

        manager = new PostManager(mockRxNostr, mockDeps);
        const result = await manager.submitPost('Reply to channel message');

        expect(result.success).toBe(true);
        const [sentEvent] = vi.mocked(mockRxNostr.send).mock.calls[0] as [any, any];
        const eTags = sentEvent.tags.filter((tag: string[]) => tag[0] === 'e');

        expect(sentEvent.kind).toBe(42);
        expect(eTags).toEqual([
            ['e', channelEventId, 'wss://channel-relay.example.com', 'root'],
            ['e', replyEventId, replyRelay, 'reply', replyAuthor],
        ]);
        expect(eTags.filter((tag: string[]) => tag[3] === 'root')).toHaveLength(1);
        expect(eTags.filter((tag: string[]) => tag[3] === 'reply')).toHaveLength(1);
        expect(eTags.some((tag: string[]) => tag[1] === replyEventId && tag[3] === 'root')).toBe(false);
    });

    it('canonical thread情報のinvalid rootとhintをkind 42 wire eventへ再出力しない', async () => {
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.next({
                        from: 'wss://relay1.example.com/',
                        ok: true,
                        done: true,
                        eventId: 'channel-reply-invalid-thread-id',
                        type: 'ok',
                        message: '',
                    });
                });
                return { unsubscribe: vi.fn() };
            }),
        };
        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const channelEventId = 'e'.repeat(64);
        const replyEventId = 'f'.repeat(64);
        const replyAuthor = '1'.repeat(64);
        const invalidThreadEvent = {
            id: replyEventId,
            pubkey: replyAuthor,
            created_at: 1000,
            kind: 42,
            tags: [['e', 'invalid-root-id', 'https://unsafe.example.com', 'rOoT', 'invalid-author']],
            content: 'malformed channel message',
            sig: 'sig',
        } as any;
        const replyQuoteService = new ReplyQuoteService();
        const threadInfo = replyQuoteService.extractThreadInfo(invalidThreadEvent);

        expect(threadInfo).toEqual({
            rootEventId: null,
            rootRelayHint: null,
            rootPubkey: null,
        });

        (mockDeps as any).replyQuoteService = replyQuoteService;
        (mockDeps as any).channelContextState = {
            value: {
                eventId: channelEventId,
                relayHints: [],
                channelRelays: ['wss://safe-channel.example.com'],
                name: 'General',
                about: null,
                picture: null,
            },
        };
        mockDeps.replyQuoteState = {
            value: {
                reply: {
                    mode: 'reply',
                    eventId: replyEventId,
                    relayHints: ['wss://safe-reply.example.com'],
                    authorPubkey: replyAuthor,
                    quoteNotificationEnabled: false,
                    authorDisplayName: null,
                    authorPicture: null,
                    referencedEvent: invalidThreadEvent,
                    rootEventId: threadInfo.rootEventId,
                    rootRelayHint: threadInfo.rootRelayHint,
                    rootPubkey: threadInfo.rootPubkey,
                    loading: false,
                    error: null,
                },
                quotes: [],
            },
        } as any;

        manager = new PostManager(mockRxNostr, mockDeps);
        const result = await manager.submitPost('Reply without malformed thread root');

        expect(result.success).toBe(true);
        const [sentEvent] = vi.mocked(mockRxNostr.send).mock.calls[0] as [any, any];
        expect(sentEvent.kind).toBe(42);
        expect(sentEvent.tags).toEqual(expect.arrayContaining([
            ['e', channelEventId, 'wss://safe-channel.example.com', 'root'],
            ['e', replyEventId, 'wss://safe-reply.example.com', 'reply', replyAuthor],
        ]));
        expect(sentEvent.tags).not.toContainEqual([
            'e',
            'invalid-root-id',
            'https://unsafe.example.com',
            'root',
            'invalid-author',
        ]);
        expect(sentEvent.tags.some((tag: string[]) =>
            tag[0] === 'e'
            && (tag[1] === 'invalid-root-id' || tag[2] === 'https://unsafe.example.com' || tag[4] === 'invalid-author'),
        )).toBe(false);
    });

    it('NIP-07認証で投稿を送信する', async () => {
        // NIP-07認証に設定
        mockAuthState.type = 'nip07';
        mockKeyManager = new MockKeyManager(null, null, true);

        const mockWindow = {
            nostr: {
                signEvent: vi.fn().mockResolvedValue({
                    kind: 1,
                    content: 'Test post content',
                    pubkey: 'testpubkey123',
                    sig: 'mock-signature'
                })
            }
        };

        mockDeps.keyManager = mockKeyManager;
        mockDeps.window = mockWindow;

        manager = new PostManager(mockRxNostr, mockDeps);

        // 成功レスポンスのモック
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.next({
                        from: 'wss://relay1.example.com/',
                        ok: true,
                        done: true,
                        eventId: 'test-event-id',
                        type: 'ok',
                        message: ''
                    });
                });
                return { unsubscribe: vi.fn() };
            })
        };

        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await manager.submitPost('Test post content');

        expect(result.success).toBe(true);
        expect(mockWindow.nostr.signEvent).toHaveBeenCalledWith(
            expect.objectContaining({
                kind: 1,
                content: 'Test post content',
                pubkey: 'testpubkey123'
            })
        );
        expect(mockRxNostr.send).toHaveBeenCalledWith(
            expect.objectContaining({
                sig: 'mock-signature'
            }),
            expect.objectContaining({ completeOn: 'all-ok' })
        );
    });

    it('NIP-07でハッシュタグストアのProxyをstructuredClone可能な配列にする', async () => {
        hashtagDataStore.content = '';
        hashtagDataStore.hashtags = [];
        hashtagDataStore.tags = [];
        updateHashtagData('Post with #SnapshotTag');

        const nostrAuthState: AuthState = {
            ...mockAuthState,
            type: 'nip07'
        };

        const signEvent = vi.fn().mockImplementation(async (event: any) => {
            const cloneFn = globalThis.structuredClone ?? ((value: any) => JSON.parse(JSON.stringify(value)));
            const cloned = cloneFn(event);
            return { ...cloned, sig: 'mock-signature' };
        });

        const nostrDeps: PostManagerDeps = {
            authStateStore: { value: nostrAuthState },
            keyManager: new MockKeyManager(null, null, true),
            console: {
                log: vi.fn(),
                error: vi.fn(),
                warn: vi.fn()
            } as any,
            window: {
                nostr: {
                    signEvent
                }
            } as any,
            getClientTagFn: () => ['client', 'snapshot-tester']
        };

        const managerWithSnapshot = new PostManager(mockRxNostr, nostrDeps);

        const mockObservable = {
            subscribe: vi.fn((observer: any) => {
                process.nextTick(() => {
                    observer.next({
                        from: 'wss://relay1.example.com/',
                        ok: true,
                        done: true,
                        eventId: 'test-event-id',
                        type: 'ok',
                        message: ''
                    });
                });
                return { unsubscribe: vi.fn() };
            })
        };

        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await managerWithSnapshot.submitPost('Post with #SnapshotTag');

        expect(result.success).toBe(true);
        expect(signEvent).toHaveBeenCalledTimes(1);

        const eventArg = signEvent.mock.calls[0][0];
        const tTagFromEvent = (eventArg.tags as string[][]).find((tag) => tag[0] === 't');
        const tTagFromStore = hashtagDataStore.tags.find((tag) => tag[0] === 't');

        if (!tTagFromEvent || !tTagFromStore) {
            throw new Error('hashtags not found');
        }

        expect(tTagFromEvent).toEqual(['t', 'snapshottag']);
        expect(tTagFromStore).toEqual(['t', 'snapshottag']);
        expect(tTagFromEvent).not.toBe(tTagFromStore);

        hashtagDataStore.content = '';
        hashtagDataStore.hashtags = [];
        hashtagDataStore.tags = [];
    });

    it('画像付き投稿を処理する', async () => {
        const imageImetaMap = {
            'https://example.com/image.jpg': {
                m: 'image/jpeg',
                blurhash: 'testblurhash'
            }
        };

        // 成功レスポンスのモック
        const mockObservable = {
            subscribe: vi.fn((observer) => {
                process.nextTick(() => {
                    observer.next({
                        from: 'wss://relay1.example.com/',
                        ok: true,
                        done: true,
                        eventId: 'test-event-id',
                        type: 'ok',
                        message: ''
                    });
                });
                return { unsubscribe: vi.fn() };
            })
        };

        vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

        const result = await manager.submitPost('Post with image', imageImetaMap);

        expect(result.success).toBe(true);
        expect(mockDeps.createImetaTagFn).toHaveBeenCalledWith({
            url: 'https://example.com/image.jpg',
            m: 'image/jpeg',
            blurhash: 'testblurhash'
        });
    });

    it('認証エラーを処理する', async () => {
        mockAuthState.isAuthenticated = false;

        const result = await manager.submitPost('Test content');

        expect(result.success).toBe(false);
        expect(result.error).toBe('login_required');
    });

    it('空のコンテンツエラーを処理する', async () => {
        const result = await manager.submitPost('');

        expect(result.success).toBe(false);
        expect(result.error).toBe('empty_content');
    });

    it('キーが見つからないエラーを処理する', async () => {
        mockKeyManager = new MockKeyManager(null, null, false);
        mockDeps.keyManager = mockKeyManager;
        manager = new PostManager(mockRxNostr, mockDeps);

        const result = await manager.submitPost('Test content');

        expect(result.success).toBe(false);
        expect(result.error).toBe('key_not_found');
    });

    it('内部コンポーネントへのアクセスが可能', () => {
        expect(manager.getEventSender()).toBeInstanceOf(PostEventSender);
    });

    describe('signer selection per auth type', () => {
        const sessionPubkey = 'a'.repeat(64);

        function useAuth(type: AuthState['type'], options: { windowNostr?: boolean } = {}) {
            mockAuthState.type = type;
            mockAuthState.pubkey = sessionPubkey;
            mockKeyManager = new MockKeyManager(null, null, options.windowNostr ?? false);
            mockDeps.keyManager = mockKeyManager;
        }

        it('NIP-07 signs with window.nostr', async () => {
            useAuth('nip07', { windowNostr: true });
            const signEvent = vi.fn().mockRejectedValue(new Error('extension failed'));
            mockDeps.window = { nostr: { signEvent } } as any;
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Test content');

            expect(result).toEqual({ success: false, error: 'post_error' });
            expect(signEvent).toHaveBeenCalledOnce();
            expect(signEvent.mock.calls[0][0]).toMatchObject({ pubkey: sessionPubkey });
            expect(mockDeps.seckeySignerFn).not.toHaveBeenCalled();
        });

        it('NIP-07 labels unexpected build errors', async () => {
            useAuth('nip07', { windowNostr: true });
            const signEvent = vi.fn();
            mockDeps.window = { nostr: { signEvent } } as any;
            mockDeps.getClientTagFn = vi.fn(() => { throw new Error('client tag failed'); });
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Test content');

            expect(result).toEqual({ success: false, error: 'post_error' });
            expect(signEvent).not.toHaveBeenCalled();
            expect(mockDeps.console!.error).toHaveBeenCalledWith('window.nostrでの投稿エラー:', expect.anything());
        });

        it('NIP-07 without window.nostr fails instead of using a stored key', async () => {
            useAuth('nip07', { windowNostr: false });
            mockKeyManager = new MockKeyManager('stored-secret', 'stored-secret', false);
            mockDeps.keyManager = mockKeyManager;
            mockDeps.window = {} as any;
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Test content');

            expect(result).toEqual({ success: false, error: 'nostr_sign_event_not_supported' });
            expect(mockDeps.seckeySignerFn).not.toHaveBeenCalled();
            expect(mockRxNostr.send).not.toHaveBeenCalled();
        });

        it('NIP-46 labels signer lookup failures', async () => {
            useAuth('nip46');
            mockDeps.getNip46SignerForSessionFn = vi.fn().mockRejectedValue(new Error('bunker down'));
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Test content');

            expect(result).toEqual({ success: false, error: 'post_error' });
            expect(mockDeps.console!.error).toHaveBeenCalledWith('NIP-46での投稿エラー:', expect.anything());
            expect(mockRxNostr.send).not.toHaveBeenCalled();
        });

        it('NIP-46 labels unexpected build errors', async () => {
            useAuth('nip46');
            const signEvent = vi.fn();
            mockDeps.getNip46SignerForSessionFn = vi.fn().mockResolvedValue({ signEvent });
            mockDeps.getClientTagFn = vi.fn(() => { throw new Error('client tag failed'); });
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Test content');

            expect(result).toEqual({ success: false, error: 'post_error' });
            expect(signEvent).not.toHaveBeenCalled();
            expect(mockDeps.console!.error).toHaveBeenCalledWith('NIP-46での投稿エラー:', expect.anything());
        });

        it('parent client without a signer fails before building the event', async () => {
            useAuth('parentClient');
            mockDeps.getParentClientSignerFn = vi.fn().mockReturnValue(null);
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Test content');

            expect(result).toEqual({ success: false, error: 'parent_client_signer_not_available' });
            expect(mockRxNostr.send).not.toHaveBeenCalled();
        });

        it('parent client signs with the session pubkey', async () => {
            useAuth('parentClient');
            const signEvent = vi.fn().mockRejectedValue(new Error('parent refused'));
            mockDeps.getParentClientSignerFn = vi.fn().mockReturnValue({ signEvent });
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Test content');

            expect(result).toEqual({ success: false, error: 'post_error' });
            expect(signEvent.mock.calls[0][0]).toMatchObject({ pubkey: sessionPubkey });
        });

        it('parent client labels unexpected build errors', async () => {
            useAuth('parentClient');
            mockDeps.getParentClientSignerFn = vi.fn().mockReturnValue({ signEvent: vi.fn() });
            mockDeps.getClientTagFn = vi.fn(() => { throw new Error('client tag failed'); });
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Test content');

            expect(result).toEqual({ success: false, error: 'post_error' });
            expect(mockDeps.console!.error).toHaveBeenCalledWith('親クライアント連携での投稿エラー:', expect.anything());
        });

        it('parent client signer lookup errors use the generic label', async () => {
            useAuth('parentClient');
            mockDeps.getParentClientSignerFn = vi.fn(() => { throw new Error('lookup failed'); });
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Test content');

            expect(result).toEqual({ success: false, error: 'post_error' });
            expect(mockDeps.console!.error).toHaveBeenCalledWith('投稿エラー:', expect.anything());
        });

        it('stored key signs with the session pubkey', async () => {
            useAuth('nsec');
            mockKeyManager = new MockKeyManager('stored-secret', null, false);
            mockDeps.keyManager = mockKeyManager;
            const signEvent = vi.fn().mockRejectedValue(new Error('bad key'));
            mockDeps.seckeySignerFn = vi.fn().mockReturnValue({ signEvent });
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Test content');

            expect(result).toEqual({ success: false, error: 'post_error' });
            expect(mockDeps.seckeySignerFn).toHaveBeenCalledWith('stored-secret');
            expect(signEvent.mock.calls[0][0]).toMatchObject({ pubkey: sessionPubkey });
        });

        it('stored key labels unexpected build errors generically', async () => {
            useAuth('nsec');
            mockKeyManager = new MockKeyManager('stored-secret', null, false);
            mockDeps.keyManager = mockKeyManager;
            mockDeps.getClientTagFn = vi.fn(() => { throw new Error('client tag failed'); });
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Test content');

            expect(result).toEqual({ success: false, error: 'post_error' });
            expect(mockDeps.console!.error).toHaveBeenCalledWith('投稿エラー:', expect.anything());
        });
    });

    describe('iframe postMessage統合', () => {
        it('投稿成功時にnotifyPostSuccessが呼ばれる', async () => {
            const mockIframeService = {
                notifyPostSuccess: vi.fn().mockReturnValue(true),
                notifyPostError: vi.fn().mockReturnValue(true)
            };

            mockDeps.iframeMessageService = mockIframeService;
            manager = new PostManager(mockRxNostr, mockDeps);

            // 成功レスポンスのモック
            const mockObservable = {
                subscribe: vi.fn((observer) => {
                    process.nextTick(() => {
                        observer.next({
                            from: 'wss://relay1.example.com/',
                            ok: true,
                            done: true,
                            eventId: 'test-event-id',
                            type: 'ok',
                            message: ''
                        });
                    });
                    return { unsubscribe: vi.fn() };
                })
            };

            vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

            const result = await manager.submitPost('Test post content');

            expect(result.success).toBe(true);
            expect(mockIframeService.notifyPostSuccess).toHaveBeenCalledWith({
                eventId: 'signed-test-event-id',
            });
            expect(mockIframeService.notifyPostError).not.toHaveBeenCalled();
        });

        it('投稿失敗時にnotifyPostErrorが呼ばれる', async () => {
            const mockIframeService = {
                notifyPostSuccess: vi.fn().mockReturnValue(true),
                notifyPostError: vi.fn().mockReturnValue(true)
            };

            mockDeps.iframeMessageService = mockIframeService;
            manager = new PostManager(mockRxNostr, mockDeps);

            // エラーレスポンスのモック
            const mockObservable = {
                subscribe: vi.fn((observer) => {
                    process.nextTick(() => {
                        observer.error(new Error('Network error'));
                    });
                    return { unsubscribe: vi.fn() };
                })
            };

            vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

            const result = await manager.submitPost('Test post content');

            expect(result.success).toBe(false);
            expect(mockIframeService.notifyPostError).toHaveBeenCalledWith('post_network_error');
            expect(mockIframeService.notifyPostSuccess).not.toHaveBeenCalled();
        });

        it('バリデーションエラー時にnotifyPostErrorが呼ばれる', async () => {
            const mockIframeService = {
                notifyPostSuccess: vi.fn().mockReturnValue(true),
                notifyPostError: vi.fn().mockReturnValue(true)
            };

            mockDeps.iframeMessageService = mockIframeService;
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('');

            expect(result.success).toBe(false);
            expect(result.error).toBe('empty_content');
            expect(mockIframeService.notifyPostError).toHaveBeenCalledWith('empty_content');
            expect(mockIframeService.notifyPostSuccess).not.toHaveBeenCalled();
        });

        it('認証エラー時にnotifyPostErrorが呼ばれる', async () => {
            const mockIframeService = {
                notifyPostSuccess: vi.fn().mockReturnValue(true),
                notifyPostError: vi.fn().mockReturnValue(true)
            };

            mockAuthState.isAuthenticated = false;
            mockDeps.iframeMessageService = mockIframeService;
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Test content');

            expect(result.success).toBe(false);
            expect(result.error).toBe('login_required');
            expect(mockIframeService.notifyPostError).toHaveBeenCalledWith('login_required');
            expect(mockIframeService.notifyPostSuccess).not.toHaveBeenCalled();
        });

        it('NIP-07認証の投稿成功時にnotifyPostSuccessが呼ばれる', async () => {
            const mockIframeService = {
                notifyPostSuccess: vi.fn().mockReturnValue(true),
                notifyPostError: vi.fn().mockReturnValue(true)
            };

            // NIP-07認証に設定
            mockAuthState.type = 'nip07';
            mockKeyManager = new MockKeyManager(null, null, true);

            const mockWindow = {
                nostr: {
                    signEvent: vi.fn().mockResolvedValue({
                        kind: 1,
                        content: 'Test post content',
                        pubkey: 'testpubkey123',
                        sig: 'mock-signature'
                    })
                }
            };

            mockDeps.keyManager = mockKeyManager;
            mockDeps.window = mockWindow;
            mockDeps.iframeMessageService = mockIframeService;

            manager = new PostManager(mockRxNostr, mockDeps);

            // 成功レスポンスのモック
            const mockObservable = {
                subscribe: vi.fn((observer) => {
                    process.nextTick(() => {
                        observer.next({
                            from: 'wss://relay1.example.com/',
                            ok: true,
                            done: true,
                            eventId: 'test-event-id',
                            type: 'ok',
                            message: ''
                        });
                    });
                    return { unsubscribe: vi.fn() };
                })
            };

            vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

            const result = await manager.submitPost('Test post content');

            expect(result.success).toBe(true);
            expect(mockIframeService.notifyPostSuccess).toHaveBeenCalledOnce();
            expect(mockIframeService.notifyPostError).not.toHaveBeenCalled();
        });

        it('親クライアント連携の投稿成功時にparent signerを使用する', async () => {
            const mockIframeService = {
                notifyPostSuccess: vi.fn().mockReturnValue(true),
                notifyPostError: vi.fn().mockReturnValue(true)
            };

            mockAuthState.type = 'parentClient';
            mockAuthState.pubkey = 'a'.repeat(64);

            const mockParentSigner = {
                signEvent: vi.fn().mockResolvedValue({
                    id: 'parent-signed-event-id',
                    kind: 1,
                    content: 'Test post content',
                    pubkey: mockAuthState.pubkey,
                    sig: 'parent-signature'
                })
            };

            mockDeps.getParentClientSignerFn = () => mockParentSigner;
            mockDeps.iframeMessageService = mockIframeService;
            manager = new PostManager(mockRxNostr, mockDeps);

            const mockObservable = {
                subscribe: vi.fn((observer) => {
                    process.nextTick(() => {
                        observer.next({
                            from: 'wss://relay1.example.com/',
                            ok: true,
                            done: true,
                            eventId: 'test-event-id',
                            type: 'ok',
                            message: ''
                        });
                    });
                    return { unsubscribe: vi.fn() };
                })
            };

            vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

            const result = await manager.submitPost('Test post content');

            expect(result.success).toBe(true);
            expect(mockIframeService.notifyPostSuccess).toHaveBeenCalledWith({
                eventId: 'parent-signed-event-id',
            });
            expect(mockParentSigner.signEvent).toHaveBeenCalledWith(expect.objectContaining({
                kind: 1,
                content: 'Test post content',
                pubkey: mockAuthState.pubkey,
            }));
            const [sentEvent, sendOptions] = vi.mocked(mockRxNostr.send).mock.calls[0] as [any, any];
            expect(sentEvent).toEqual(expect.objectContaining({
                id: 'parent-signed-event-id',
                sig: 'parent-signature',
            }));
            expect(sendOptions).toEqual(expect.objectContaining({ completeOn: 'all-ok' }));
            expect(sendOptions.signer).toEqual(expect.objectContaining({
                signEvent: expect.any(Function),
            }));
        });

        it('NIP-46投稿前に共有signer取得完了を待つ', async () => {
            const mockIframeService = {
                notifyPostSuccess: vi.fn().mockReturnValue(true),
                notifyPostError: vi.fn().mockReturnValue(true)
            };
            const getNip46SignerForSessionFn = vi.fn().mockResolvedValue(null);
            const mockNip46Signer = {
                signEvent: vi.fn().mockResolvedValue({
                    id: 'nip46-signed-event-id',
                    kind: 1,
                    content: 'Test post content',
                    pubkey: 'a'.repeat(64),
                    sig: 'nip46-signature'
                })
            };

            mockAuthState.type = 'nip46';
            mockAuthState.pubkey = 'a'.repeat(64);
            getNip46SignerForSessionFn.mockResolvedValue(mockNip46Signer);
            mockDeps.getNip46SignerForSessionFn = getNip46SignerForSessionFn;
            mockDeps.iframeMessageService = mockIframeService;
            manager = new PostManager(mockRxNostr, mockDeps);

            const mockObservable = {
                subscribe: vi.fn((observer) => {
                    process.nextTick(() => {
                        observer.next({
                            from: 'wss://relay1.example.com/',
                            ok: true,
                            done: true,
                            eventId: 'test-event-id',
                            type: 'ok',
                            message: ''
                        });
                    });
                    return { unsubscribe: vi.fn() };
                })
            };

            vi.mocked(mockRxNostr.send).mockReturnValue(mockObservable as any);

            const result = await manager.submitPost('Test post content');

            expect(result.success).toBe(true);
            expect(getNip46SignerForSessionFn).toHaveBeenCalledWith('a'.repeat(64));
            expect(mockNip46Signer.signEvent).toHaveBeenCalledOnce();
        });

        it('NIP-46 signer取得不能時は投稿しない', async () => {
            const mockIframeService = {
                notifyPostSuccess: vi.fn().mockReturnValue(true),
                notifyPostError: vi.fn().mockReturnValue(true)
            };
            const getNip46SignerForSessionFn = vi.fn().mockResolvedValue(null);

            mockAuthState.type = 'nip46';
            mockAuthState.pubkey = 'a'.repeat(64);
            mockDeps.getNip46SignerForSessionFn = getNip46SignerForSessionFn;
            mockDeps.iframeMessageService = mockIframeService;
            manager = new PostManager(mockRxNostr, mockDeps);

            const result = await manager.submitPost('Test post content');

            expect(result).toEqual({ success: false, error: 'nip46_signer_not_available' });
            expect(getNip46SignerForSessionFn).toHaveBeenCalledWith('a'.repeat(64));
            expect(mockRxNostr.send).not.toHaveBeenCalled();
        });

        it('NIP-46 signer取得待機中に認証が変わった場合はsignerを使用しない', async () => {
            let resolveSigner!: (signer: any) => void;
            const signerPromise = new Promise<any>((resolve) => {
                resolveSigner = resolve;
            });
            const signEvent = vi.fn();
            const getNip46SignerForSessionFn = vi.fn().mockReturnValue(signerPromise);

            mockAuthState.type = 'nip46';
            mockAuthState.pubkey = 'a'.repeat(64);
            mockDeps.getNip46SignerForSessionFn = getNip46SignerForSessionFn;
            manager = new PostManager(mockRxNostr, mockDeps);

            const resultPromise = manager.submitPost('Test post content');
            await vi.waitFor(() => {
                expect(getNip46SignerForSessionFn).toHaveBeenCalledWith('a'.repeat(64));
            });
            mockDeps.authStateStore!.value = {
                ...mockAuthState,
                type: 'nip46',
                pubkey: 'b'.repeat(64),
            };
            resolveSigner({ signEvent });

            await expect(resultPromise).resolves.toEqual({
                success: false,
                error: 'nip46_signer_not_available',
            });
            expect(signEvent).not.toHaveBeenCalled();
            expect(mockRxNostr.send).not.toHaveBeenCalled();
        });
    });

    describe('インラインnostr: URI引用タグ', () => {
        const eventId1 = "a".repeat(64);
        const eventId2 = "b".repeat(64);
        const authorPubkey1 = "c".repeat(64);

        function createSuccessMock() {
            return {
                subscribe: vi.fn((observer: any) => {
                    process.nextTick(() => {
                        observer.next({
                            from: 'wss://relay1.example.com/',
                            ok: true,
                            done: true,
                            eventId: 'test-event-id',
                            type: 'ok',
                            message: ''
                        });
                        observer.complete();
                    });
                    return { unsubscribe: vi.fn() };
                })
            };
        }

        it('設定オフ時はコンテンツ内のnostr:nevent1 URIからqタグのみ生成する', async () => {
            const nevent = nip19.neventEncode({
                id: eventId1,
                relays: ["wss://relay.example.com"],
                author: authorPubkey1,
            });
            const content = `テスト投稿\nnostr:${nevent}`;

            vi.mocked(mockRxNostr.send).mockReturnValue(createSuccessMock() as any);

            const result = await manager.submitPost(content);
            expect(result.success).toBe(true);

            const sentEvent = vi.mocked(mockRxNostr.send).mock.calls[0][0] as any;
            const qTags = sentEvent.tags.filter((t: string[]) => t[0] === 'q');
            const pTags = sentEvent.tags.filter((t: string[]) => t[0] === 'p');
            expect(qTags).toHaveLength(1);
            expect(qTags[0][1]).toBe(eventId1);
            expect(pTags.some((t: string[]) => t[1] === authorPubkey1)).toBe(false);
        });

        it('最終送信eventではunsafe relayを除外し、valid relayをqタグへ正規化して採用する', async () => {
            const nevent = nip19.neventEncode({
                id: eventId1,
                relays: ['https://unsafe.example/', 'wss://valid.example.com'],
                author: authorPubkey1,
            });
            const content = `テスト投稿\nnostr:${nevent}`;

            vi.mocked(mockRxNostr.send).mockReturnValue(createSuccessMock() as any);

            const result = await manager.submitPost(content);
            expect(result.success).toBe(true);

            const [sentEvent] = vi.mocked(mockRxNostr.send).mock.calls[0] as [any];
            const qTags = sentEvent.tags.filter((t: string[]) => t[0] === 'q');
            expect(qTags).toEqual([
                ['q', eventId1, 'wss://valid.example.com/', authorPubkey1],
            ]);
            expect(qTags.flat()).not.toContain('https://unsafe.example/');
        });

        it('最終送信eventでは全relayがunsafeでもinline quoteを維持する', async () => {
            const nevent = nip19.neventEncode({
                id: eventId1,
                relays: ['https://unsafe.example/', 'http://also-unsafe.example/'],
                author: authorPubkey1,
            });
            const content = `テスト投稿\nnostr:${nevent}`;

            vi.mocked(mockRxNostr.send).mockReturnValue(createSuccessMock() as any);

            const result = await manager.submitPost(content);
            expect(result.success).toBe(true);

            const [sentEvent] = vi.mocked(mockRxNostr.send).mock.calls[0] as [any];
            const qTags = sentEvent.tags.filter((t: string[]) => t[0] === 'q');
            expect(qTags).toEqual([
                ['q', eventId1, '', authorPubkey1],
            ]);
        });

        it('設定オン時はコンテンツ内のnostr:nevent1 URIからqタグとpタグを生成する', async () => {
            const nevent = nip19.neventEncode({
                id: eventId1,
                relays: ["wss://relay.example.com"],
                author: authorPubkey1,
            });
            const content = `テスト投稿\nnostr:${nevent}`;
            mockDeps.settingsStore = { quoteNotificationEnabled: true };
            manager = new PostManager(mockRxNostr, mockDeps);

            vi.mocked(mockRxNostr.send).mockReturnValue(createSuccessMock() as any);

            const result = await manager.submitPost(content);
            expect(result.success).toBe(true);

            const sentEvent = vi.mocked(mockRxNostr.send).mock.calls[0][0] as any;
            const qTags = sentEvent.tags.filter((t: string[]) => t[0] === 'q');
            const pTags = sentEvent.tags.filter((t: string[]) => t[0] === 'p');
            expect(qTags).toHaveLength(1);
            expect(qTags[0][1]).toBe(eventId1);
            expect(pTags.some((t: string[]) => t[1] === authorPubkey1)).toBe(true);
        });

        it('コンテンツ内のnostr:note1 URIからqタグを生成する', async () => {
            const note = nip19.noteEncode(eventId1);
            const content = `テスト投稿\nnostr:${note}`;

            vi.mocked(mockRxNostr.send).mockReturnValue(createSuccessMock() as any);

            const result = await manager.submitPost(content);
            expect(result.success).toBe(true);

            const sentEvent = vi.mocked(mockRxNostr.send).mock.calls[0][0] as any;
            const qTags = sentEvent.tags.filter((t: string[]) => t[0] === 'q');
            expect(qTags).toHaveLength(1);
            expect(qTags[0][1]).toBe(eventId1);
        });

        it('複数のnostr: URIから順番通りにqタグを生成する', async () => {
            const nevent1 = nip19.neventEncode({
                id: eventId1,
                relays: ["wss://relay1.example.com"],
                author: authorPubkey1,
            });
            const nevent2 = nip19.neventEncode({
                id: eventId2,
                relays: ["wss://relay2.example.com"],
            });
            const content = `テキスト\nnostr:${nevent1}\nテキスト\nnostr:${nevent2}`;

            vi.mocked(mockRxNostr.send).mockReturnValue(createSuccessMock() as any);

            const result = await manager.submitPost(content);
            expect(result.success).toBe(true);

            const sentEvent = vi.mocked(mockRxNostr.send).mock.calls[0][0] as any;
            const qTags = sentEvent.tags.filter((t: string[]) => t[0] === 'q');
            expect(qTags).toHaveLength(2);
            expect(qTags[0][1]).toBe(eventId1);
            expect(qTags[1][1]).toBe(eventId2);
        });

        it('ストアベース引用とインライン引用が共存する場合、重複を排除する', async () => {
            const inlineEventId = eventId2;
            const nevent = nip19.neventEncode({
                id: inlineEventId,
                relays: ["wss://relay2.example.com"],
            });
            const content = `テスト投稿\nnostr:${nevent}`;

            const storeQuoteEventId = eventId1;
            mockDeps.replyQuoteState = {
                value: {
                    reply: null,
                    quotes: [
                        {
                            mode: 'quote',
                            eventId: storeQuoteEventId,
                            relayHints: ["wss://relay1.example.com"],
                            authorPubkey: authorPubkey1,
                            quoteNotificationEnabled: false,
                            authorDisplayName: null,
                            authorPicture: null,
                            referencedEvent: null,
                            rootEventId: null,
                            rootRelayHint: null,
                            rootPubkey: null,
                            loading: false,
                            error: null,
                        }
                    ],
                }
            };
            manager = new PostManager(mockRxNostr, mockDeps);

            vi.mocked(mockRxNostr.send).mockReturnValue(createSuccessMock() as any);

            const result = await manager.submitPost(content);
            expect(result.success).toBe(true);

            const sentEvent = vi.mocked(mockRxNostr.send).mock.calls[0][0] as any;
            const qTags = sentEvent.tags.filter((t: string[]) => t[0] === 'q');
            // ストアベースのqタグ + インラインのqタグ（異なるイベントID）
            expect(qTags).toHaveLength(2);
            expect(qTags[0][1]).toBe(storeQuoteEventId); // ストアベースが先
            expect(qTags[1][1]).toBe(inlineEventId);
        });

        it('設定オン時はストアベース引用とインライン引用のpタグを重複排除する', async () => {
            const inlineEventId = eventId2;
            const nevent = nip19.neventEncode({
                id: inlineEventId,
                relays: ["wss://relay2.example.com"],
                author: authorPubkey1,
            });
            const content = `テスト投稿\nnostr:${nevent}`;

            mockDeps.settingsStore = { quoteNotificationEnabled: true };
            mockDeps.replyQuoteState = {
                value: {
                    reply: null,
                    quotes: [
                        {
                            mode: 'quote',
                            eventId: eventId1,
                            relayHints: ["wss://relay1.example.com"],
                            authorPubkey: authorPubkey1,
                            quoteNotificationEnabled: true,
                            authorDisplayName: null,
                            authorPicture: null,
                            referencedEvent: null,
                            rootEventId: null,
                            rootRelayHint: null,
                            rootPubkey: null,
                            loading: false,
                            error: null,
                        }
                    ],
                }
            };
            manager = new PostManager(mockRxNostr, mockDeps);

            vi.mocked(mockRxNostr.send).mockReturnValue(createSuccessMock() as any);

            const result = await manager.submitPost(content);
            expect(result.success).toBe(true);

            const sentEvent = vi.mocked(mockRxNostr.send).mock.calls[0][0] as any;
            const qTags = sentEvent.tags.filter((t: string[]) => t[0] === 'q');
            const pTags = sentEvent.tags.filter((t: string[]) => t[0] === 'p');
            expect(qTags).toHaveLength(2);
            expect(pTags.filter((t: string[]) => t[1] === authorPubkey1)).toHaveLength(1);
        });

        it('ストアベース引用はquoteごとの通知状態に従ってpタグを追加する', async () => {
            mockDeps.settingsStore = { quoteNotificationEnabled: true };
            mockDeps.replyQuoteState = {
                value: {
                    reply: null,
                    quotes: [
                        {
                            mode: 'quote',
                            eventId: eventId1,
                            relayHints: ["wss://relay1.example.com"],
                            authorPubkey: authorPubkey1,
                            quoteNotificationEnabled: false,
                            authorDisplayName: null,
                            authorPicture: null,
                            referencedEvent: null,
                            rootEventId: null,
                            rootRelayHint: null,
                            rootPubkey: null,
                            loading: false,
                            error: null,
                        },
                        {
                            mode: 'quote',
                            eventId: eventId2,
                            relayHints: ["wss://relay2.example.com"],
                            authorPubkey: "d".repeat(64),
                            quoteNotificationEnabled: true,
                            authorDisplayName: null,
                            authorPicture: null,
                            referencedEvent: null,
                            rootEventId: null,
                            rootRelayHint: null,
                            rootPubkey: null,
                            loading: false,
                            error: null,
                        },
                    ],
                },
            };
            manager = new PostManager(mockRxNostr, mockDeps);

            vi.mocked(mockRxNostr.send).mockReturnValue(createSuccessMock() as any);

            const result = await manager.submitPost('テスト投稿');
            expect(result.success).toBe(true);

            const sentEvent = vi.mocked(mockRxNostr.send).mock.calls[0][0] as any;
            const qTags = sentEvent.tags.filter((t: string[]) => t[0] === 'q');
            const pTags = sentEvent.tags.filter((t: string[]) => t[0] === 'p');
            expect(qTags).toHaveLength(2);
            expect(pTags.some((t: string[]) => t[1] === authorPubkey1)).toBe(false);
            expect(pTags.some((t: string[]) => t[1] === "d".repeat(64))).toBe(true);
        });

        it('nostr: URIがない場合はqタグを生成しない', async () => {
            const content = '普通のテキスト https://example.com';

            vi.mocked(mockRxNostr.send).mockReturnValue(createSuccessMock() as any);

            const result = await manager.submitPost(content);
            expect(result.success).toBe(true);

            const sentEvent = vi.mocked(mockRxNostr.send).mock.calls[0][0] as any;
            const qTags = sentEvent.tags.filter((t: string[]) => t[0] === 'q');
            expect(qTags).toHaveLength(0);
        });
    });
});

// テスト環境フラグをセット
let originalVitestEnv: any;
beforeAll(() => {
    originalVitestEnv = process.env.VITEST;
    process.env.VITEST = "true";
});
afterAll(() => {
    process.env.VITEST = originalVitestEnv;
});

describe("NIP-65 staged post delivery", () => {
    async function publishFinal(manager: any, params: any) {
        const first = await manager.publishNip65Event(params);
        return first.deliverySettled ? { ...first, ...await first.deliverySettled, deliveryPending: false } : first;
    }
    afterEach(() => {
        vi.useRealTimers();
    });

    function createStagedPostHarness(nip65ReadRelayLookupFn?: (pubkeyHex: string) => Promise<{ readRelays: string[] }>) {
        const authorRelay = "wss://author-write.example/";
        const rxNostr = createMockRxNostr() as any;
        let directoryObserver: any;
        rxNostr.getDefaultRelays = vi.fn(() => ({
            [authorRelay]: { url: authorRelay, read: true, write: true },
        }));
        rxNostr.use = vi.fn(() => ({
            subscribe: vi.fn((observer: unknown) => {
                directoryObserver = observer;
                return { unsubscribe: vi.fn() };
            }),
        }));
        rxNostr.send = vi.fn((_event: unknown, options: any) => ({
            subscribe: (observer: any) => {
                const targets = options.on?.relays?.length
                    ? options.on.relays
                    : [authorRelay];
                queueMicrotask(() => {
                    targets.forEach((relay: string) => observer.next({
                        from: relay,
                        ok: true,
                        done: true,
                        eventId: "signed-event-id",
                    }));
                    observer.complete();
                });
                return { unsubscribe: vi.fn() };
            },
        }));
        const authState = {
            type: "nsec",
            isAuthenticated: true,
            pubkey: "author-pubkey",
            npub: "",
            nprofile: "",
            isValid: true,
            isInitialized: true,
        } as AuthState;
        const authStateStore = { value: authState };
        const manager = new PostManager(rxNostr, {
            authStateStore,
            writeRelaysStore: { value: [authorRelay] },
            console: createMockConsole(),
            ...(nip65ReadRelayLookupFn ? { nip65ReadRelayLookupFn } : {}),
        });
        return { manager, rxNostr, authStateStore, getDirectoryObserver: () => directoryObserver };
    }

    function targetEvent() {
        return {
            id: "signed-event-id",
            pubkey: "author-pubkey",
            kind: 1,
            content: "test",
            tags: [["p", "a".repeat(64)]],
            created_at: 1,
            sig: "signature",
        };
    }

    it("does not settle after immediate author ACK and includes a recipient route found two seconds later", async () => {
        vi.useFakeTimers();
        const { manager, rxNostr, getDirectoryObserver } = createStagedPostHarness();
        let settled = false;
        const resultPromise = publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: targetEvent(),
            sessionPubkey: "author-pubkey",
        }).then((result: unknown) => {
            settled = true;
            return result;
        });
        await vi.advanceTimersByTimeAsync(0);
        expect(rxNostr.send).toHaveBeenCalledTimes(1);
        expect(settled).toBe(false);

        await vi.advanceTimersByTimeAsync(2_000);
        getDirectoryObserver().next({
            event: {
                kind: 10002,
                pubkey: "a".repeat(64),
                id: "b".repeat(64),
                created_at: 10,
                tags: [["r", "wss://recipient-read.example/", "read"]],
            },
        });
        getDirectoryObserver().complete();

        const result = await resultPromise;
        expect(rxNostr.send).toHaveBeenCalledTimes(2);
        expect(result).toMatchObject({
            success: true,
            fullyDelivered: true,
            acceptedRelays: [
                "wss://author-write.example/",
                "wss://recipient-read.example/",
            ],
            delivery: {
                authorWrite: { status: "delivered" },
                taggedUserRead: {
                    ["a".repeat(64)]: { status: "delivered" },
                },
            },
        });
    });

    it("publishes a usable route at 100ms without waiting for a silent discovery source", async () => {
        vi.useFakeTimers();
        const startedAt = Date.now();
        const { manager, rxNostr, getDirectoryObserver } = createStagedPostHarness();
        const pending = publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: targetEvent(), sessionPubkey: "author-pubkey",
            discoveryRelaysByRecipient: { ["a".repeat(64)]: ["wss://context.example/"] },
        });
        await vi.advanceTimersByTimeAsync(100);
        getDirectoryObserver().next({ event: {
            kind: 10002, pubkey: "a".repeat(64), id: "b".repeat(64), created_at: 10,
            tags: [["r", "wss://recipient-read.example/", "read"]],
        } });
        await vi.advanceTimersByTimeAsync(0);
        await expect(pending).resolves.toMatchObject({
            success: true, fullyDelivered: true,
            acceptedRelays: ["wss://author-write.example/", "wss://recipient-read.example/"],
        });
        expect(rxNostr.send).toHaveBeenCalledTimes(2);
        expect(Date.now() - startedAt).toBe(100);
    });

    it.each(["author", "recipient", "both", "additional"])("settles successful destination classes with a silent %s relay at the operation deadline", async (silentClass) => {
        vi.useFakeTimers();
        const authors = ["wss://author-write.example/", "wss://silent-author.example/"];
        const recipients = ["wss://recipient-read.example/", "wss://silent-recipient.example/"];
        const additional = ["wss://additional.example/", "wss://silent-additional.example/"];
        const silent = new Set([
            ...(["author", "both"].includes(silentClass) ? [authors[1]] : []),
            ...(["recipient", "both"].includes(silentClass) ? [recipients[1]] : []),
            ...(silentClass === "additional" ? [additional[1]] : []),
        ]);
        const { manager, rxNostr } = createStagedPostHarness(async () => ({ readRelays: recipients }));
        rxNostr.getDefaultRelays = vi.fn(() => Object.fromEntries(authors.map((url) => [url, { url, read: true, write: true }])));
        const observers: Array<{ observer: any; targets: string[]; unsubscribe: ReturnType<typeof vi.fn> }> = [];
        rxNostr.send = vi.fn((_event, options) => ({ subscribe: (observer: any) => {
            const targets = [...(options.on?.defaultWriteRelays ? authors : []), ...(options.on?.relays ?? [])];
            const unsubscribe = vi.fn();
            observers.push({ observer, targets, unsubscribe });
            targets.filter((relay) => !silent.has(relay)).forEach((from) => observer.next({ from, ok: true, done: true, eventId: "signed-event-id" }));
            return { unsubscribe };
        } }));
        let settled = false;
        const pending = publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: targetEvent(), sessionPubkey: "author-pubkey",
            ...(silentClass === "additional" ? { additionalWriteRelays: additional } : {}),
        }).then((result: any) => { settled = true; return result; });
        await vi.advanceTimersByTimeAsync(11_999);
        expect(settled).toBe(false);
        await vi.advanceTimersByTimeAsync(1);
        const result = await pending;
        expect(result).toMatchObject({ success: true, fullyDelivered: true });
        expect(new Set(result.timedOutRelays)).toEqual(silent);
        observers.forEach(({ unsubscribe }) => expect(unsubscribe).toHaveBeenCalledOnce());
        const frozen = JSON.stringify(result);
        observers.forEach(({ observer, targets }) => targets.forEach((from) => observer.next({ from, ok: true, done: true, eventId: "late-event-id" })));
        expect(JSON.stringify(result)).toBe(frozen);
    });

    it.each(["author", "recipient"])("bounds background %s AUTH without retracting committed acceptance", async (authClass) => {
        vi.useFakeTimers();
        const authors = ["wss://author-write.example/", "wss://auth-author.example/"];
        const recipients = ["wss://recipient-read.example/", "wss://auth-recipient.example/"];
        const authRelay = authClass === "author" ? authors[1] : recipients[1];
        const { manager, rxNostr } = createStagedPostHarness(async () => ({ readRelays: recipients }));
        rxNostr.getDefaultRelays = vi.fn(() => Object.fromEntries(authors.map((url) => [url, { url, read: true, write: true }])));
        const observers: any[] = [];
        rxNostr.send = vi.fn((_event, options) => ({ subscribe: (observer: any) => {
            observers.push(observer);
            const targets = [...(options.on?.defaultWriteRelays ? authors : []), ...(options.on?.relays ?? [])];
            targets.forEach((from) => {
                if (from === authRelay) {
                    observer.next({ from, ok: false, done: false, notice: "auth-required: sign in" });
                } else {
                    observer.next({ from, ok: true, done: true, eventId: "signed-event-id" });
                }
            });
            return { unsubscribe: vi.fn() };
        } }));

        let settled = false;
        const pending = publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: targetEvent(),
            sessionPubkey: "author-pubkey",
        })
            .then((result: any) => { settled = true; return result; });
        await vi.advanceTimersByTimeAsync(29_999);
        expect(settled).toBe(false);
        await vi.advanceTimersByTimeAsync(1);
        const result = await pending;
        expect(result).toMatchObject({ success: true, fullyDelivered: true });
        expect(result.authRequiredRelays).toEqual([authRelay]);
        expect(result.timedOutRelays).toContain(authRelay);
        const updatePostStatus = vi.fn();
        createPostStatusHandlers({ updatePostStatus, clearContentAfterSuccess: vi.fn() }).markSuccess(result);
        expect(updatePostStatus).toHaveBeenCalledWith(expect.objectContaining({
            message: "postComponent.post_success",
        }));

        const snapshot = JSON.stringify(result);
        const authObserver = authClass === "author" ? observers[0] : observers[1];
        authObserver.next({ from: authRelay, ok: true, done: true, eventId: "late-auth-event-id" });
        expect(JSON.stringify(result)).toBe(snapshot);
    });

    it("does not start a successful class settle while the required recipient route is unresolved", async () => {
        vi.useFakeTimers();
        const { manager, rxNostr, getDirectoryObserver } = createStagedPostHarness();
        let settled = false;
        const pending = publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: targetEvent(),
            sessionPubkey: "author-pubkey",
        })
            .then((result: any) => { settled = true; return result; });
        await vi.advanceTimersByTimeAsync(2_999);
        expect(settled).toBe(false);
        expect(rxNostr.send).toHaveBeenCalledOnce();
        await vi.advanceTimersByTimeAsync(1);
        await expect(pending).resolves.toMatchObject({ success: true, fullyDelivered: false });
        getDirectoryObserver().complete();
    });

    it("waits for AUTH when the only required recipient Read relay has not ACKed", async () => {
        vi.useFakeTimers();
        const recipient = "wss://auth-recipient.example/";
        const { manager, rxNostr } = createStagedPostHarness(async () => ({ readRelays: [recipient] }));
        const observers: any[] = [];
        rxNostr.send = vi.fn((_event, options) => ({ subscribe: (observer: any) => {
            observers.push(observer);
            if (options.on?.relays?.includes("wss://author-write.example/")) {
                observer.next({ from: "wss://author-write.example/", ok: true, done: true, eventId: "signed-event-id" });
            } else {
                observer.next({ from: recipient, ok: false, done: false, notice: "auth-required: sign in" });
            }
            return { unsubscribe: vi.fn() };
        } }));
        let settled = false;
        const pending = publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: targetEvent(),
            sessionPubkey: "author-pubkey",
        })
            .then((result: any) => { settled = true; return result; });
        await vi.advanceTimersByTimeAsync(3_500);
        expect(settled).toBe(false);
        expect(observers).toHaveLength(2);
        observers[1].next({ from: recipient, ok: true, done: true, eventId: "signed-event-id" });
        await vi.advanceTimersByTimeAsync(12_000);
        await expect(pending).resolves.toMatchObject({ success: true, fullyDelivered: true });
    });

    it("does not mutate a signed reply result or its saved ACK history after late discovery and ACKs", async () => {
        vi.useFakeTimers();
        const recipientPubkey = "a".repeat(64);
        const authorRelay = "wss://author-write.example/";
        const silentAuthor = "wss://silent-author.example/";
        const recipientRelay = "wss://recipient-read.example/";
        const { manager, rxNostr, getDirectoryObserver } = createStagedPostHarness();
        const deps = (manager as any).deps;
        deps.replyQuoteState = { value: { reply: {
            mode: "reply", eventId: "e".repeat(64), authorPubkey: recipientPubkey,
            relayHints: ["wss://context.example/"], referencedEvent: { id: "e".repeat(64), pubkey: recipientPubkey, kind: 1, content: "fixture", tags: [], created_at: 1, sig: "signature" },
            rootEventId: null, rootRelayHint: null, rootPubkey: null,
            quoteNotificationEnabled: false, replyNotificationRecipients: [],
        }, quotes: [] } };
        deps.keyManager = { getFromStore: () => "fixture-key" };
        deps.seckeySignerFn = () => ({ signEvent: async (event: any) => ({ ...event, id: "signed-event-id", sig: "signature" }) });
        const saveHistory = vi.fn();
        deps.savePostHistoryFn = saveHistory;
        rxNostr.getDefaultRelays = vi.fn(() => Object.fromEntries([authorRelay, silentAuthor].map((url) => [url, { url, read: true, write: true }])));
        const sendObservers: any[] = [];
        rxNostr.send = vi.fn((_event, options) => ({ subscribe: (observer: any) => {
            sendObservers.push(observer);
            if (options.on?.relays?.includes(authorRelay)) {
                observer.next({ from: authorRelay, ok: true, done: true, eventId: "signed-event-id" });
                observer.next({ from: silentAuthor, ok: false, done: false, notice: "auth-required: sign in" });
            } else {
                observer.next({ from: recipientRelay, ok: true, done: true, eventId: "signed-event-id" });
            }
            return { unsubscribe: vi.fn() };
        } }));
        const pending = manager.submitPost("Fixture reply");
        await vi.advanceTimersByTimeAsync(100);
        getDirectoryObserver().next({ event: {
            kind: 10002, pubkey: recipientPubkey, id: "b".repeat(64), created_at: 10,
            tags: [["r", recipientRelay, "read"]],
        } });
        await vi.advanceTimersByTimeAsync(30_000);
        const first = await pending;
        const result = first.deliverySettled ? await first.deliverySettled : first;
        expect(result).toMatchObject({
            success: true, fullyDelivered: true,
            acceptedRelays: [authorRelay, recipientRelay],
            authRequiredRelays: [silentAuthor],
            timedOutRelays: [silentAuthor],
        });
        expect(saveHistory).toHaveBeenCalledOnce();
        const saved = saveHistory.mock.calls[0][0];
        expect(saved.acceptedRelays).toEqual([authorRelay]);
        const snapshot = JSON.stringify(result);
        sendObservers[0].next({ from: silentAuthor, ok: true, done: true, eventId: "late-event-id" });
        getDirectoryObserver().next({ event: {
            kind: 10002, pubkey: recipientPubkey, id: "c".repeat(64), created_at: 11,
            tags: [["r", "wss://late-recipient.example/", "read"]],
        } });
        getDirectoryObserver().complete();
        await vi.advanceTimersByTimeAsync(0);
        expect(JSON.stringify(result)).toBe(snapshot);
        expect(saved.acceptedRelays).toEqual([authorRelay]);
        expect(saved.event.id).toBe("signed-event-id");
        expect(saveHistory).toHaveBeenCalledOnce();
        expect(rxNostr.send).toHaveBeenCalledTimes(2);
    });

    it("does not publish a new candidate after the bounded discovery result is final", async () => {
        vi.useFakeTimers();
        const { manager, rxNostr, getDirectoryObserver } = createStagedPostHarness();
        const pending = publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: targetEvent(),
            sessionPubkey: "author-pubkey",
        });
        await vi.advanceTimersByTimeAsync(3_000);
        const result = await pending;
        expect(result).toMatchObject({ success: true, fullyDelivered: false });
        getDirectoryObserver().next({ event: {
            kind: 10002, pubkey: "a".repeat(64), id: "b".repeat(64), created_at: 10,
            tags: [["r", "wss://late-read.example/", "read"]],
        } });
        getDirectoryObserver().complete();
        await vi.advanceTimersByTimeAsync(0);
        expect(rxNostr.send).toHaveBeenCalledOnce();
        expect(result.acceptedRelays).toEqual(["wss://author-write.example/"]);
    });

    it("allows ordinary posts to be fully delivered after an author Write ACK", async () => {
        vi.useFakeTimers();
        const { manager, rxNostr } = createStagedPostHarness();
        const resultPromise = publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: { ...targetEvent(), tags: [] },
            sessionPubkey: "author-pubkey",
        });

        await vi.advanceTimersByTimeAsync(0);
        const result = await resultPromise;

        expect(rxNostr.send).toHaveBeenCalledOnce();
        expect(result).toMatchObject({
            success: true,
            fullyDelivered: true,
            delivery: { authorWrite: { status: "delivered" }, taggedUserRead: {} },
        });
    });

    it("settles an ordinary post after the legacy success settle when one of two Write relays ACKs", async () => {
        vi.useFakeTimers();
        const { manager, rxNostr } = createStagedPostHarness();
        const writeRelays = [
            "wss://author-write.example/",
            "wss://author-write-2.example/",
        ];
        rxNostr.getDefaultRelays = vi.fn(() => Object.fromEntries(writeRelays.map((url) => [
            url,
            { url, read: true, write: true },
        ])));
        rxNostr.send = vi.fn((_event: unknown, _options: any) => ({
            subscribe: (observer: any) => {
                observer.next({ from: writeRelays[0], ok: true, done: true, eventId: "signed-event-id" });
                return { unsubscribe: vi.fn() };
            },
        }));
        let settled = false;
        const resultPromise = publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: { ...targetEvent(), tags: [] },
            sessionPubkey: "author-pubkey",
        }).then((result: unknown) => {
            settled = true;
            return result;
        });

        await vi.advanceTimersByTimeAsync(11_999);
        expect(settled).toBe(false);
        await vi.advanceTimersByTimeAsync(1);
        await expect(resultPromise).resolves.toMatchObject({
            success: true,
            fullyDelivered: true,
            acceptedRelays: [writeRelays[0]],
            timedOutRelays: [writeRelays[1]],
        });
    });

    it("does not show partial success when AUTH challenge is followed by ACKs for every delivery class", async () => {
        vi.useFakeTimers();
        const recipientRelay = "wss://recipient-read.example/";
        const { manager, rxNostr } = createStagedPostHarness(async () => ({ readRelays: [recipientRelay] }));
        const authorRelay = "wss://author-write.example/";
        rxNostr.send = vi.fn((_event: unknown, options: any) => ({
            subscribe: (observer: any) => {
                const targets = options.on?.relays ?? [authorRelay];
                targets.forEach((relay: string) => {
                    if (relay === authorRelay) {
                        observer.next({
                            from: relay,
                            ok: false,
                            done: false,
                            notice: "auth-required: sign in",
                        });
                    }
                    observer.next({ from: relay, ok: true, done: true, eventId: "signed-event-id" });
                });
                observer.complete();
                return { unsubscribe: vi.fn() };
            },
        }));

        const result = await publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: targetEvent(),
            sessionPubkey: "author-pubkey",
        });
        const updatePostStatus = vi.fn();
        createPostStatusHandlers({
            updatePostStatus,
            clearContentAfterSuccess: vi.fn(),
        }).markSuccess(result);

        expect(result).toMatchObject({
            success: true,
            fullyDelivered: true,
            delivery: {
                authorWrite: { status: "delivered" },
                taggedUserRead: {
                    ["a".repeat(64)]: { status: "delivered" },
                },
            },
        });
        expect(result.authRequiredRelays).toBeUndefined();
        expect(updatePostStatus).toHaveBeenCalledWith(expect.objectContaining({
            message: "postComponent.post_success",
        }));
    });

    it("reuses an ACK when the discovered recipient role points to an already-sent URL", async () => {
        vi.useFakeTimers();
        const { manager, rxNostr, getDirectoryObserver } = createStagedPostHarness();
        const resultPromise = publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: targetEvent(),
            sessionPubkey: "author-pubkey",
        });
        await vi.advanceTimersByTimeAsync(0);
        await vi.advanceTimersByTimeAsync(500);
        getDirectoryObserver().next({
            event: {
                kind: 10002,
                pubkey: "a".repeat(64),
                id: "c".repeat(64),
                created_at: 11,
                tags: [["r", "wss://author-write.example/", "read"]],
            },
        });
        getDirectoryObserver().complete();

        const result = await resultPromise;
        expect(rxNostr.send).toHaveBeenCalledTimes(1);
        expect(result).toMatchObject({
            fullyDelivered: true,
            delivery: {
                authorWrite: { acceptedRelays: ["wss://author-write.example/"] },
                taggedUserRead: {
                    ["a".repeat(64)]: {
                        status: "delivered",
                        acceptedRelays: ["wss://author-write.example/"],
                    },
                },
            },
        });
    });

    it("does not dispatch a discovered Read route after the session operation is cancelled", async () => {
        vi.useFakeTimers();
        const { manager, rxNostr, getDirectoryObserver } = createStagedPostHarness();
        const resultPromise = publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: targetEvent(),
            sessionPubkey: "author-pubkey",
        });
        await vi.advanceTimersByTimeAsync(0);
        manager.cancelActiveNip65Operations(true);
        getDirectoryObserver().next({
            event: {
                kind: 10002,
                pubkey: "a".repeat(64),
                id: "d".repeat(64),
                created_at: 12,
                tags: [["r", "wss://recipient-read.example/", "read"]],
            },
        });
        getDirectoryObserver().complete();

        const result = await resultPromise;
        expect(rxNostr.send).toHaveBeenCalledTimes(1);
        expect(result).toMatchObject({
            success: true,
            fullyDelivered: false,
            delivery: {
                authorWrite: { status: "delivered" },
                taggedUserRead: {
                    ["a".repeat(64)]: { status: "cancelled", acceptedRelays: [] },
                },
            },
        });
    });

    it("does not dispatch a discovered Read route after logout or account replacement", async () => {
        vi.useFakeTimers();
        const { manager, rxNostr, authStateStore, getDirectoryObserver } = createStagedPostHarness();
        const resultPromise = publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: targetEvent(),
            sessionPubkey: "author-pubkey",
        });
        await vi.advanceTimersByTimeAsync(0);
        authStateStore.value = {
            ...authStateStore.value,
            isAuthenticated: false,
            pubkey: "",
            type: "none",
        } as AuthState;
        getDirectoryObserver().next({
            event: {
                kind: 10002,
                pubkey: "a".repeat(64),
                id: "e".repeat(64),
                created_at: 13,
                tags: [["r", "wss://recipient-read.example/", "read"]],
            },
        });
        getDirectoryObserver().complete();

        const result = await resultPromise;
        expect(rxNostr.send).toHaveBeenCalledTimes(1);
        expect(result).toMatchObject({
            success: true,
            fullyDelivered: false,
            acceptedRelays: ["wss://author-write.example/"],
            delivery: {
                taggedUserRead: {
                    ["a".repeat(64)]: { status: "cancelled", acceptedRelays: [] },
                },
            },
        });
    });

    it("does not publish to a recipient Read route when Host config is read-only", async () => {
        vi.useFakeTimers();
        const { manager, rxNostr } = createStagedPostHarness();
        const readOnlyRelay = "wss://host-read-only.example/";
        rxNostr.getDefaultRelays = vi.fn(() => ({
            [readOnlyRelay]: { url: readOnlyRelay, read: true, write: false },
        }));
        activateHostRelayConfig({
            [readOnlyRelay]: { read: true, write: false },
        });

        try {
            const result = await publishFinal(manager, {
                authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
                event: targetEvent(),
                sessionPubkey: "author-pubkey",
            });

            expect(result).toMatchObject({ success: false, error: "no_write_relays" });
            expect(rxNostr.send).not.toHaveBeenCalled();
            expect(result.delivery.authorWrite.status).toBe("unavailable");
        } finally {
            deactivateHostRelayConfig();
        }
    });

    it("routes a signed direct reply using its target relay context after bootstrap discovery misses", async () => {
        vi.useFakeTimers();
        const { manager, rxNostr, getDirectoryObserver } = createStagedPostHarness();
        const recipientPubkey = "a".repeat(64);
        const contextualRelay = "wss://reply-target.example/";
        const directory = getNip65RelayDirectory(rxNostr);

        const bootstrapOnly = directory.lookup(recipientPubkey);
        getDirectoryObserver().complete();
        await expect(bootstrapOnly).resolves.toMatchObject({ status: "network-error" });

        (manager as any).deps.replyQuoteState = {
            value: {
                reply: {
                    mode: "reply",
                    eventId: "e".repeat(64),
                    relayHints: [contextualRelay],
                    authorPubkey: recipientPubkey,
                    quoteNotificationEnabled: false,
                    replyNotificationRecipients: [],
                    authorDisplayName: null,
                    authorPicture: null,
                    referencedEvent: { id: "e".repeat(64), pubkey: recipientPubkey, kind: 1, content: "fixture", tags: [], created_at: 1, sig: "signature" },
                    rootEventId: null,
                    rootRelayHint: null,
                    rootPubkey: null,
                    loading: false,
                    error: null,
                },
                quotes: [],
            },
        };
        (manager as any).deps.keyManager = {
            getFromStore: () => "test-secret",
            loadFromStorage: () => "test-secret",
        };
        (manager as any).deps.seckeySignerFn = () => ({
            signEvent: async (event: any) => ({ ...event, id: "signed-event-id", sig: "signature" }),
        });

        const resultPromise = manager.submitPost("A direct reply");
        await vi.advanceTimersByTimeAsync(0);
        const pendingDiscovery = getDirectoryObserver();
        expect(rxNostr.use).toHaveBeenLastCalledWith(
            expect.anything(),
            { on: { relays: [contextualRelay] } },
        );
        pendingDiscovery.next({
            from: contextualRelay,
            event: {
                kind: 10002,
                pubkey: recipientPubkey,
                id: "b".repeat(64),
                created_at: 20,
                tags: [["r", "wss://recipient-read.example/", "read"]],
            },
        });
        pendingDiscovery.complete();

        const first = await resultPromise;
        const result = first.deliverySettled ? await first.deliverySettled : first;
        const sentEvents = rxNostr.send.mock.calls.map(([sentEvent]: [any]) => sentEvent);
        expect(sentEvents[0].tags).toContainEqual(["p", recipientPubkey]);
        expect(sentEvents[0].tags).toContainEqual([
            "e",
            "e".repeat(64),
            contextualRelay,
            "root",
            recipientPubkey,
        ]);
        expect(sentEvents).toHaveLength(2);
        expect(rxNostr.send.mock.calls[1][1]).toMatchObject({
            on: { relays: ["wss://recipient-read.example/"] },
        });
        expect(result).toMatchObject({
            success: true,
            fullyDelivered: true,
            acceptedRelays: [
                "wss://author-write.example/",
                "wss://recipient-read.example/",
            ],
            delivery: {
                authorWrite: { status: "delivered" },
                taggedUserRead: {
                    [recipientPubkey]: { status: "delivered" },
                },
            },
        });
    });

    it("keeps a reply partially delivered when no kind:10002 route exists at any discovery source", async () => {
        vi.useFakeTimers();
        const { manager, getDirectoryObserver } = createStagedPostHarness();
        const recipientPubkey = "a".repeat(64);
        const resultPromise = publishFinal(manager, {
            authorWriteRelaySnapshot: Object.freeze(manager.getEventSender()!.getDefaultWriteRelays()),
            event: {
                ...targetEvent(),
                tags: [["p", recipientPubkey]],
            },
            sessionPubkey: "author-pubkey",
            discoveryRelaysByRecipient: {
                [recipientPubkey]: ["wss://reply-target.example/"],
            },
        });
        await vi.advanceTimersByTimeAsync(0);
        getDirectoryObserver().complete();

        await expect(resultPromise).resolves.toMatchObject({
            success: true,
            fullyDelivered: false,
            acceptedRelays: ["wss://author-write.example/"],
            delivery: {
                authorWrite: { status: "delivered" },
                taggedUserRead: {
                    [recipientPubkey]: {
                        status: "unavailable",
                        acceptedRelays: [],
                    },
                },
            },
        });
    });
});
