import { describe, it, expect, vi, beforeEach } from 'vitest';
import { IDBFactory } from 'fake-indexeddb';
import {
    createServiceWorkerCore,
    isServiceWorkerProfileImageRequest,
    isServiceWorkerUploadRequest,
    CUSTOM_EMOJI_CACHE_NAME,
    INDEXEDDB_NAME,
    INDEXEDDB_VERSION,
    PROFILE_CACHE_NAME,
    RUNTIME_LARGE_ASSET_CACHE_NAME,
    SHARED_MEDIA_RECORD_ID,
    SHARED_MEDIA_STORE_NAME,
    SW_VERSION,
    type ServiceWorkerCoreDependencies,
    type ServiceWorkerPrecacheController,
} from '../../lib/serviceWorkerCore';
import {
    CUSTOM_EMOJI_IMAGE_CACHE_POLICY,
    PROFILE_IMAGE_CACHE_POLICY,
} from '../../lib/swImageCachePolicy';
import {
    EHAGAKI_DB_CAPABILITY_PROBE,
    EHAGAKI_DB_CAPABILITY_REPORT,
    EHAGAKI_DB_UPGRADE_COMPLETE,
    EHAGAKI_DB_UPGRADE_REQUEST,
} from '../../lib/storage/ehagakiDbUpgradeController';
import {
    UPLOAD_MEDIA_IMAGE_CACHE_VERSION,
    UPLOAD_MEDIA_IMAGE_EVICT_MESSAGE,
    UPLOAD_MEDIA_IMAGE_SUPPORT_MESSAGE,
} from '../../lib/uploadMediaImageCachePolicy';
import { buildUploadMediaImageProxyUrl } from '../../lib/uploadMediaImageUrl';
import {
    MemoryCacheStorage,
    withDestination,
} from '../helpers/serviceWorkerEntryHarness';

function createTypedWindowClient(id: string, url: string) {
    return {
        id,
        url,
        type: 'window' as const,
        postMessage: vi.fn<(message: unknown) => void>(),
        focus: vi.fn<() => Promise<void>>(async () => undefined),
        navigate: vi.fn<(targetUrl: string) => Promise<void>>(async () => undefined),
    };
}

function createTypedMessagePort() {
    return { postMessage: vi.fn<(message: unknown) => void>() };
}

function createTestWebPResponse(headers: HeadersInit = {}): Response {
    const bytes = new Uint8Array(26);
    bytes.set([0x52, 0x49, 0x46, 0x46], 0);
    new DataView(bytes.buffer).setUint32(4, 18, true);
    bytes.set([0x57, 0x45, 0x42, 0x50], 8);
    bytes.set([0x56, 0x50, 0x38, 0x4c], 12);
    new DataView(bytes.buffer).setUint32(16, 5, true);
    bytes.set([0x2f, 0, 0, 0, 0], 20);

    return new Response(bytes, {
        status: 200,
        headers: {
            'Content-Type': 'image/webp',
            ...headers,
        },
    });
}

async function seedBoundedImageEntry(
    caches: MemoryCacheStorage,
    policy: { bodyName: string; metadataName: string },
    url: string,
    response: Response,
    size = 5,
) {
    const now = Date.now();
    const bodyCache = await caches.open(policy.bodyName);
    const metadataCache = await caches.open(policy.metadataName);
    await metadataCache.put('https://ehagaki.invalid/image-cache/migrated', new Response('1'));
    await bodyCache.put(url, response);
    await metadataCache.put(
        'https://ehagaki.invalid/image-cache/entry?url=' + encodeURIComponent(url),
        new Response(JSON.stringify({
            url,
            size,
            savedAt: now,
            lastAccessedAt: now,
        })),
    );
    return { bodyCache, metadataCache };
}

// Mirrors the production fetch listener: resolve the route once, then hand it to handleFetch.
async function routeAndHandleFetch(
    core: ReturnType<typeof createServiceWorkerCore>,
    event: Parameters<ReturnType<typeof createServiceWorkerCore>['handleFetch']>[0],
) {
    const { route, url } = core.resolveFetchRoute(event.request);
    return route ? await core.handleFetch(event, route, url) : undefined;
}

function createEmptyPrecacheController(): ServiceWorkerPrecacheController {
    return {
        getURLsToCacheKeys: () => new Map(),
        getIntegrityForCacheKey: () => undefined,
        activate: vi.fn(async () => ({ deletedURLs: [] })),
        strategy: {
            cacheName: 'workbox-precache-v2-test',
            handleAll: vi.fn<ServiceWorkerPrecacheController['strategy']['handleAll']>(() => [
                Promise.resolve(new Response()),
                Promise.resolve(),
            ]),
        },
    };
}

function createCoreTestContext(overrides: {
    origin?: string;
    pathname?: string;
    precacheController?: ServiceWorkerPrecacheController;
} = {}) {
    const origin = overrides.origin ?? 'https://example.com';
    const pathname = overrides.pathname ?? '/sw.js';
    const caches = new MemoryCacheStorage();
    const indexedDB = new IDBFactory();
    const openSpy = vi.spyOn(indexedDB, 'open');
    const clientList = [
        createTypedWindowClient('client-1', `${origin}/`),
    ];
    const clients = {
        matchAll: vi.fn(async () => [...clientList]),
        claim: vi.fn(async () => undefined),
        openWindow: vi.fn(async (url: string) => createTypedWindowClient('opened', url)),
    };
    const fetch = vi.fn();
    const consoleMock = {
        log: vi.fn(),
        warn: vi.fn(),
        error: vi.fn(),
    };
    const skipWaiting = vi.fn();
    const deps: ServiceWorkerCoreDependencies = {
        caches: caches as unknown as CacheStorage,
        indexedDB,
        clients,
        fetch,
        console: consoleMock,
        location: { origin, pathname },
        navigator: { onLine: true },
        skipWaiting,
        precacheController: overrides.precacheController ?? createEmptyPrecacheController(),
    };
    const core = createServiceWorkerCore(deps);

    return {
        core,
        deps,
        caches,
        indexedDB,
        openSpy,
        clientList,
        clients,
        fetch,
        console: consoleMock,
        skipWaiting,
    };
}

describe('Service Worker Tests', () => {
    let ctx: ReturnType<typeof createCoreTestContext>;

    beforeEach(() => {
        vi.clearAllMocks();
        ctx = createCoreTestContext();
    });

    describe('Utilities', () => {
        it('should create transparent image response', () => {
            const response = ctx.core.utilities.createTransparentImageResponse();
            expect(response.status).toBe(200);
            expect(response.headers.get('Content-Type')).toBe('image/png');
        });

        it('should create error transparent image response', () => {
            const response = ctx.core.utilities.createTransparentImageResponse(404);
            expect(response.status).toBe(404);
            expect(response.headers.get('Cache-Control')).toBe('no-cache');
        });

        it('should get base URL', () => {
            const baseUrl = ctx.core.utilities.getBaseUrl('https://example.com/path?param=value');
            expect(baseUrl).toBe('https://example.com/path');
        });

        it('should reject private profile image URL when building base URL', () => {
            const baseUrl = ctx.core.utilities.getBaseUrl('https://127.0.0.1/path?profile=true');
            expect(baseUrl).toBeNull();
        });

        it('should identify upload requests', () => {
            const request = new Request('https://example.com/upload', { method: 'POST' });
            const url = new URL(request.url);
            expect(isServiceWorkerUploadRequest(request, url)).toBe(true);
        });

        it('should identify profile image requests', () => {
            const request = new Request('https://example.com/image.jpg?profile=true');
            expect(isServiceWorkerProfileImageRequest(request)).toBe(true);
        });

        it('should extract media from FormData', async () => {
            const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
            const formData = new FormData();
            formData.append('media', file);

            const result = await ctx.core.utilities.extractMediaFromFormData(formData);
            expect(result).toMatchObject({
                images: [file],
                metadata: [expect.objectContaining({
                    name: 'test.jpg',
                    type: 'image/jpeg',
                })],
                title: '',
                text: '',
                url: '',
                bodyStatus: 'not-applicable',
                shareId: expect.any(String),
            });
        });
    });

    describe('ServiceWorkerState', () => {
        it('should manage shared media cache', () => {
            const testData = { image: new File(['x'], 'x.png', { type: 'image/png' }) };

            expect(ctx.core.state.getSharedMediaCache()).toBeNull();

            ctx.core.state.setSharedMediaCache(testData);
            expect(ctx.core.state.getSharedMediaCache()).toBe(testData);

            ctx.core.state.clearSharedMediaCache();
            expect(ctx.core.state.getSharedMediaCache()).toBeNull();
        });
    });

    describe('IndexedDBManager', () => {
        it('uses the shared native IndexedDB version', () => {
            expect(INDEXEDDB_VERSION).toBe(200);
        });

        it('should save shared media in the app database', async () => {
            await ctx.core.indexedDBManager.putSharedMedia({
                id: SHARED_MEDIA_RECORD_ID,
                images: [],
            });

            expect(ctx.openSpy).toHaveBeenCalledWith(INDEXEDDB_NAME);
        }, 5000);

        it('should clear shared media from the app database', async () => {
            await ctx.core.indexedDBManager.putSharedMedia({
                id: SHARED_MEDIA_RECORD_ID,
                images: [],
            });
            await ctx.core.indexedDBManager.clearSharedMedia();

            expect(ctx.openSpy).toHaveBeenCalled();
        }, 5000);

        it('notifies controlled clients when an IndexedDB upgrade is blocked', async () => {
            const postMessage = vi.fn<(message: unknown) => void>();
            ctx.clients.matchAll.mockResolvedValue([
                { id: 'c1', postMessage, focus: vi.fn(async () => undefined), navigate: vi.fn(async () => undefined), url: 'https://example.com/', type: 'window' },
            ]);

            ctx.core.indexedDBManager.notifyUpgradeBlocked();
            await vi.waitFor(() => {
                expect(postMessage).toHaveBeenCalledWith({
                    type: 'EHAGAKI_DB_UPGRADE_BLOCKED',
                });
            });
        });

        it('notifies controlled clients when a blocked IndexedDB upgrade completes', async () => {
            const postMessage = vi.fn<(message: unknown) => void>();
            ctx.clients.matchAll.mockResolvedValue([
                { id: 'c1', postMessage, focus: vi.fn(async () => undefined), navigate: vi.fn(async () => undefined), url: 'https://example.com/', type: 'window' },
            ]);

            ctx.core.indexedDBManager.notifyUpgradeUnblocked();
            await vi.waitFor(() => {
                expect(postMessage).toHaveBeenCalledWith({
                    type: 'EHAGAKI_DB_UPGRADE_UNBLOCKED',
                });
            });
        });
    });

    describe('CacheManager', () => {
        it('should clean up only legacy precache caches', async () => {
            const cacheNames = [
                'old-cache-1',
                'ehagaki-cache-1.2.0',
                'ehagaki-profile-images',
                'ehagaki-custom-emoji-images-v2',
                'ehagaki-custom-emoji-images',
                PROFILE_CACHE_NAME,
                RUNTIME_LARGE_ASSET_CACHE_NAME,
                'workbox-precache-v2-example',
            ];
            for (const name of cacheNames) {
                await ctx.caches.open(name);
            }

            await ctx.core.cacheManager.cleanupOldCaches();

            expect(ctx.caches.keys).toHaveBeenCalled();
            expect(ctx.caches.delete).toHaveBeenCalledTimes(4);
            expect(ctx.caches.delete).toHaveBeenCalledWith('ehagaki-cache-1.2.0');
            expect(ctx.caches.delete).toHaveBeenCalledWith('ehagaki-profile-images');
            expect(ctx.caches.delete).toHaveBeenCalledWith('ehagaki-custom-emoji-images-v2');
            expect(ctx.caches.delete).toHaveBeenCalledWith('ehagaki-custom-emoji-images');
            expect(ctx.caches.delete).not.toHaveBeenCalledWith(PROFILE_CACHE_NAME);
            expect(ctx.caches.delete).not.toHaveBeenCalledWith(RUNTIME_LARGE_ASSET_CACHE_NAME);
            expect(ctx.caches.delete).not.toHaveBeenCalledWith(CUSTOM_EMOJI_CACHE_NAME);
            expect(ctx.caches.delete).not.toHaveBeenCalledWith('workbox-precache-v2-example');
        });

        it('should clear profile cache', async () => {
            const result = await ctx.core.cacheManager.clearProfileCache();

            expect(result.success).toBe(true);
            expect(ctx.caches.delete).toHaveBeenCalledWith(PROFILE_CACHE_NAME);
        });

        it('should prefer cached base profile image responses', async () => {
            const { bodyCache } = await seedBoundedImageEntry(
                ctx.caches,
                PROFILE_IMAGE_CACHE_POLICY,
                'https://example.com/profile.jpg',
                new Response('cached-base-profile'),
            );
            bodyCache.match.mockClear();

            const response = await ctx.core.cacheManager.handleProfileImageCache(
                new Request('https://example.com/profile.jpg?profile=true'),
            );

            expect(response).not.toBeNull();
            expect(await response!.text()).toBe('cached-base-profile');
            expect(bodyCache.match).toHaveBeenCalledTimes(1);
        });

        it('should clean up duplicate profile cache entries', async () => {
            const queryUrl = 'https://example.com/profile.jpg?profile=true';
            const baseUrl = 'https://example.com/profile.jpg';
            const otherQueryUrl = 'https://example.com/other.jpg?profile=true';
            const { bodyCache } = await seedBoundedImageEntry(
                ctx.caches,
                PROFILE_IMAGE_CACHE_POLICY,
                baseUrl,
                new Response('base'),
                4,
            );
            await seedBoundedImageEntry(
                ctx.caches,
                PROFILE_IMAGE_CACHE_POLICY,
                queryUrl,
                new Response('query'),
                5,
            );
            await seedBoundedImageEntry(
                ctx.caches,
                PROFILE_IMAGE_CACHE_POLICY,
                otherQueryUrl,
                new Response('other'),
                5,
            );

            const result = await ctx.core.cacheManager.cleanupDuplicateProfileCache();

            expect(result).toEqual({ success: true, deletedCount: 1 });
            expect(ctx.caches.open).toHaveBeenCalledWith(PROFILE_CACHE_NAME);
            expect(bodyCache.delete).toHaveBeenCalledTimes(1);
            expect(bodyCache.delete).toHaveBeenCalledWith(
                queryUrl,
                { ignoreVary: true },
            );
        });

        it('should fetch and cache profile image from network', async () => {
            const request = new Request('https://example.com/profile.jpg?profile=true');
            const bodyCache = await ctx.caches.open(PROFILE_CACHE_NAME);

            ctx.fetch.mockResolvedValue(new Response('image', {
                status: 200,
                headers: { 'Content-Type': 'image/jpeg' },
            }));

            const response = await ctx.core.cacheManager.fetchAndCacheProfileImage(request);

            expect(response).toBeDefined();
            expect(response!.status).toBe(200);
            expect(ctx.caches.open).toHaveBeenCalledWith(PROFILE_CACHE_NAME);
            expect(bodyCache.put).toHaveBeenCalled();

            const putCallFirstArg = bodyCache.put.mock.calls[0][0] as Request;
            expect(putCallFirstArg.url).toBe('https://example.com/profile.jpg');
            expect(putCallFirstArg.mode).toBe('cors');
        });

        it('should not cache opaque profile image responses', async () => {
            const request = new Request('https://example.com/profile.jpg?profile=true');
            const bodyCache = await ctx.caches.open(PROFILE_CACHE_NAME);

            ctx.fetch.mockResolvedValue({
                ok: false,
                type: 'opaque',
                status: 0,
                statusText: '',
                clone: () => ({}),
            });

            const response = await ctx.core.cacheManager.fetchAndCacheProfileImage(request);

            expect(response).toBeNull();
            expect(bodyCache.put).not.toHaveBeenCalled();
        });

        it('should fall back to opaque profile image cache when cors fetch fails', async () => {
            const request = new Request('https://example.com/profile.jpg?profile=true');
            const opaqueResponse = {
                type: 'opaque',
                clone: vi.fn(() => ({ type: 'opaque', clone: () => ({ type: 'opaque' }) })),
            };
            const bodyCache = await ctx.caches.open(PROFILE_CACHE_NAME);

            ctx.fetch
                .mockRejectedValueOnce(new TypeError('Failed to fetch'))
                .mockResolvedValueOnce(opaqueResponse);

            const response = await ctx.core.cacheManager.fetchAndCacheProfileImage(request);

            expect(response).toBe(opaqueResponse);
            expect(ctx.fetch).toHaveBeenCalledTimes(2);
            expect((ctx.fetch.mock.calls[0][0] as Request).mode).toBe('cors');
            expect((ctx.fetch.mock.calls[1][0] as Request).mode).toBe('no-cors');
            expect(bodyCache.put).toHaveBeenCalledTimes(1);
            expect((bodyCache.put.mock.calls[0][0] as Request).url).toBe('https://example.com/profile.jpg');
            expect((bodyCache.put.mock.calls[0][0] as Request).mode).toBe('no-cors');
        });

        it('should reject private profile image fetches', async () => {
            const request = new Request('https://127.0.0.1/profile.jpg?profile=true');

            const response = await ctx.core.cacheManager.fetchAndCacheProfileImage(request);

            expect(response).toBeNull();
            expect(ctx.fetch).not.toHaveBeenCalled();
        });

        it('should cache custom emoji images with a dedicated cache', async () => {
            const bodyCache = await ctx.caches.open(CUSTOM_EMOJI_CACHE_NAME);
            ctx.fetch.mockResolvedValue(createTestWebPResponse());

            const result = await ctx.core.cacheManager.cacheCustomEmojiImages([
                'https://example.com/emoji.webp?size=small',
                'https://example.com/emoji.webp?size=small',
            ]);

            expect(result).toEqual({ success: true, cached: 1, failed: 0 });
            expect(ctx.caches.open).toHaveBeenCalledWith(CUSTOM_EMOJI_CACHE_NAME);
            expect(bodyCache.put).toHaveBeenCalledTimes(1);
            expect((bodyCache.put.mock.calls[0][0] as Request).url).toBe(
                'https://example.com/emoji.webp?size=small',
            );
        });

        it('should not cache opaque custom emoji image responses', async () => {
            const bodyCache = await ctx.caches.open(CUSTOM_EMOJI_CACHE_NAME);
            ctx.fetch.mockResolvedValue({
                ok: false,
                type: 'opaque',
                headers: new Headers(),
                clone: () => ({}),
            });

            const result = await ctx.core.cacheManager.cacheCustomEmojiImages([
                'https://example.com/emoji.webp',
            ]);

            expect(result).toEqual({ success: true, cached: 0, failed: 1 });
            expect(bodyCache.put).not.toHaveBeenCalled();
        });

        it('should fall back to opaque custom emoji cache when cors fetch fails', async () => {
            const opaqueResponse = {
                type: 'opaque',
                clone: vi.fn(() => ({ type: 'opaque', clone: () => ({ type: 'opaque' }) })),
            };
            const bodyCache = await ctx.caches.open(CUSTOM_EMOJI_CACHE_NAME);
            ctx.fetch
                .mockRejectedValueOnce(new TypeError('Failed to fetch'))
                .mockResolvedValueOnce(opaqueResponse);

            const result = await ctx.core.cacheManager.cacheCustomEmojiImages([
                'https://example.com/emoji.webp?size=small',
            ]);

            expect(result).toEqual({ success: true, cached: 1, failed: 0 });
            expect(ctx.fetch).toHaveBeenCalledTimes(2);
            expect((ctx.fetch.mock.calls[0][0] as Request).mode).toBe('cors');
            expect((ctx.fetch.mock.calls[1][0] as Request).mode).toBe('no-cors');
            expect(bodyCache.put).toHaveBeenCalledTimes(1);
            expect((bodyCache.put.mock.calls[0][0] as Request).url).toBe('https://example.com/emoji.webp?size=small');
            expect((bodyCache.put.mock.calls[0][0] as Request).mode).toBe('no-cors');
        });

        it('should cache custom emoji image responses up to 10MB', async () => {
            const bodyCache = await ctx.caches.open(CUSTOM_EMOJI_CACHE_NAME);
            ctx.fetch.mockResolvedValue(createTestWebPResponse({
                'Content-Length': String(10 * 1024 * 1024),
            }));

            const result = await ctx.core.cacheManager.cacheCustomEmojiImages([
                'https://example.com/emoji.webp',
            ]);

            expect(result).toEqual({ success: true, cached: 1, failed: 0 });
            expect(bodyCache.put).toHaveBeenCalledTimes(1);
        });

        it('should not cache custom emoji image responses over 10MB', async () => {
            const bodyCache = await ctx.caches.open(CUSTOM_EMOJI_CACHE_NAME);
            ctx.fetch.mockResolvedValue(new Response('emoji', {
                status: 200,
                headers: {
                    'Content-Type': 'image/webp',
                    'Content-Length': String(10 * 1024 * 1024 + 1),
                },
            }));

            const result = await ctx.core.cacheManager.cacheCustomEmojiImages([
                'https://example.com/emoji.webp',
            ]);

            expect(result).toEqual({ success: true, cached: 0, failed: 1 });
            expect(bodyCache.put).not.toHaveBeenCalled();
        });

        it('should fetch custom emoji image when cache misses', async () => {
            const networkResponse = new Response('emoji-network');
            ctx.fetch.mockResolvedValue(networkResponse);

            const response = await ctx.core.cacheManager.handleCustomEmojiImageRequest(
                new Request('https://example.com/emoji.webp?size=small'),
            );

            expect(response).toBe(networkResponse);
            expect(ctx.fetch).toHaveBeenCalledTimes(1);
        });

        it('should return cached custom emoji image before network', async () => {
            await seedBoundedImageEntry(
                ctx.caches,
                CUSTOM_EMOJI_IMAGE_CACHE_POLICY,
                'https://example.com/emoji.webp',
                new Response('emoji'),
            );

            const response = await ctx.core.cacheManager.handleCustomEmojiImageRequest(
                new Request('https://example.com/emoji.webp'),
            );

            expect(await response.text()).toBe('emoji');
            expect(ctx.fetch).not.toHaveBeenCalled();
        });
    });

    describe('ClientManager', () => {
        it('should redirect client when clients exist', async () => {
            const client = ctx.clientList[0];
            const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
            Object.defineProperty(file, 'arrayBuffer', {
                value: async () => new TextEncoder().encode('test').buffer,
                configurable: true,
            });
            ctx.core.state.setSharedMediaCache({ images: [file] });

            const response = await ctx.core.clientManager.redirectClient();

            expect(ctx.clients.matchAll).toHaveBeenCalled();
            expect(client.focus).toHaveBeenCalledTimes(1);
            expect(client.postMessage).toHaveBeenCalledWith(
                expect.objectContaining({
                    type: 'SHARED_MEDIA',
                    data: { images: [file] },
                    requestId: expect.stringMatching(/^sw-/),
                }),
            );
            expect(ctx.openSpy).toHaveBeenCalledWith(INDEXEDDB_NAME);
            expect(response.status).toBe(303);
            expect(response.headers.get('Location')).toBe('https://example.com/?shared=true');
        });

        it('should open new client when no clients exist', async () => {
            ctx.clients.matchAll.mockResolvedValue([]);

            const response = await ctx.core.clientManager.redirectClient();

            expect(ctx.clients.openWindow).toHaveBeenCalledWith(
                'https://example.com/?shared=true',
            );
            expect(response.status).toBe(303);
        });
    });

    describe('MessageHandler', () => {
        it('should respond shared media and clear on acknowledgeSharedMedia', () => {
            const testData = {
                images: [new File(['test'], 'test.png', { type: 'image/png' })],
                shareId: 'share-1',
            };
            ctx.core.state.setSharedMediaCache(testData);

            const mockEvent = {
                source: { postMessage: vi.fn<(message: unknown) => void>() },
                data: { requestId: 'test-123' },
                ports: null,
            };

            ctx.core.messageHandler.respondSharedMedia(mockEvent);

            expect(mockEvent.source.postMessage).toHaveBeenCalledWith(
                expect.objectContaining({
                    type: 'SHARED_MEDIA',
                    data: testData,
                    requestId: 'test-123',
                }),
            );
            expect(ctx.core.state.getSharedMediaCache()).toEqual(testData);

            const ackPort = createTypedMessagePort();
            ctx.core.messageHandler.acknowledgeSharedMedia({
                data: { shareId: 'share-1' },
                ports: [ackPort],
            });
            expect(ackPort.postMessage).toHaveBeenCalledWith({ data: { cleared: true } });
            expect(ctx.core.state.getSharedMediaCache()).toBeNull();
        });

        it('should respond shared media force without clearing cache', () => {
            const testData = {
                images: [new File(['force'], 'force.png', { type: 'image/png' })],
            };
            ctx.core.state.setSharedMediaCache(testData);

            const mockEvent = {
                source: { postMessage: vi.fn<(message: unknown) => void>() },
                data: { requestId: 'force-123' },
                ports: null,
            };

            ctx.core.messageHandler.respondSharedMediaForce(mockEvent);

            expect(mockEvent.source.postMessage).toHaveBeenCalledWith(
                expect.objectContaining({
                    type: 'SHARED_MEDIA',
                    data: testData,
                    requestId: 'force-123',
                }),
            );
            expect(ctx.core.state.getSharedMediaCache()).toEqual(testData);
        });
    });

    describe('RequestHandler', () => {
        it('should handle upload request successfully', async () => {
            const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
            const formData = new FormData();
            formData.append('media', file);

            const request = new Request('https://example.com/upload', {
                method: 'POST',
                body: formData,
            });
            vi.spyOn(request, 'formData').mockResolvedValue(formData);

            const response = await ctx.core.requestHandler.handleUploadRequest(request);

            expect(response).toBeDefined();
            expect(ctx.core.state.getSharedMediaCache()).toBeTruthy();
        });

        it('should handle upload request with no image', async () => {
            const formData = new FormData();
            const request = new Request('https://example.com/upload', {
                method: 'POST',
                body: formData,
            });
            vi.spyOn(request, 'formData').mockResolvedValue(formData);

            const response = await ctx.core.requestHandler.handleUploadRequest(request);

            expect(response.status).toBe(303);
            expect(response.headers.get('Location')).toContain('error=no-image');
        });

        it('should handle profile image request', async () => {
            const request = new Request('https://example.com/image.jpg?profile=true');
            ctx.fetch.mockResolvedValue(new Response('image', {
                status: 200,
                headers: { 'Content-Type': 'image/jpeg' },
            }));

            const response = await ctx.core.requestHandler.handleProfileImageRequest(request);

            expect(response.status).toBe(200);
            expect(response.headers.get('Content-Type')).toBe('image/jpeg');
            expect(ctx.console.log).toHaveBeenCalledWith(
                'プロフィール画像リクエスト処理開始:',
                'https://example.com/image.jpg?profile=true',
            );
            expect(ctx.console.log).toHaveBeenCalledWith(
                'プロフィール画像をネットワークから返却:',
                'https://example.com/image.jpg?profile=true',
            );
        });

        it('should return transparent image for policy-blocked profile image request', async () => {
            const request = new Request('https://192.168.0.20/image.jpg?profile=true');

            const response = await ctx.core.requestHandler.handleProfileImageRequest(request);

            expect(response.status).toBe(200);
            expect(response.headers.get('Content-Type')).toBe('image/png');
            expect(ctx.fetch).not.toHaveBeenCalled();
            expect(ctx.console.warn).toHaveBeenCalledWith(
                'プロフィール画像 URL がポリシー外のため transparent image を返却:',
                'https://192.168.0.20/image.jpg?profile=true',
            );
        });
    });

    describe('ServiceWorkerCore', () => {
        it('should handle install event', async () => {
            await ctx.core.handleInstall({});

            expect(ctx.console.log).toHaveBeenCalledWith(
                'SW installing...',
                SW_VERSION,
            );
            // An empty manifest has nothing to fetch.
            expect(ctx.deps.precacheController.strategy.handleAll).not.toHaveBeenCalled();
            expect(ctx.fetch).not.toHaveBeenCalled();
        });

        it('precaches missing manifest entries when precacheController is provided', async () => {
            const handleAll = vi.fn<ServiceWorkerPrecacheController['strategy']['handleAll']>(() => [
                Promise.resolve(new Response('ok')),
                Promise.resolve(),
            ]);
            const precacheController: ServiceWorkerPrecacheController = {
                getURLsToCacheKeys: () => new Map([
                    ['https://example.com/index.html', 'https://example.com/index.html?__WB_REVISION__=1'],
                ]),
                getIntegrityForCacheKey: () => undefined,
                activate: vi.fn(async () => ({ deletedURLs: [] })),
                strategy: {
                    cacheName: 'workbox-precache-v2-https://example.com/',
                    handleAll,
                },
            };
            const withPrecache = createCoreTestContext({ precacheController });

            await withPrecache.core.handleInstall({});

            expect(handleAll).toHaveBeenCalledTimes(1);
            expect(withPrecache.console.log).toHaveBeenCalledWith(
                'SW installed, waiting for user action',
            );
        });

        it('should handle activate event', async () => {
            await ctx.caches.open('ehagaki-cache-1.2.0');

            await ctx.core.handleActivate({});

            expect(ctx.console.log).toHaveBeenCalledWith(
                'SW activating...',
                SW_VERSION,
            );
            expect(ctx.caches.delete).toHaveBeenCalledWith('ehagaki-cache-1.2.0');
            expect(ctx.clients.claim).toHaveBeenCalled();
        });

        it('activates with only the precache version switch and claim, leaving cache reconcile and the DB upgrade out', async () => {
            const client = ctx.clientList[0];

            await ctx.core.handleActivate({});

            expect(ctx.deps.precacheController.activate).toHaveBeenCalledTimes(1);
            expect(ctx.clients.claim).toHaveBeenCalledTimes(1);
            expect(client.postMessage).not.toHaveBeenCalledWith({ type: EHAGAKI_DB_CAPABILITY_PROBE });
            expect(ctx.openSpy).not.toHaveBeenCalled();
            const openedCaches = ctx.caches.open.mock.calls.map(([name]) => name);
            expect(openedCaches.filter((name) => /upload-media|channel|profile|emoji/.test(name))).toEqual([]);
            expect(ctx.console.log).toHaveBeenCalledWith('SW activate steps', expect.objectContaining({
                timings: [
                    expect.objectContaining({ step: 'cleanupOldCaches', ok: true }),
                    expect.objectContaining({ step: 'claimClients', ok: true }),
                ],
            }));
        });

        it('still removes legacy caches and claims clients when the precache activation fails', async () => {
            const failing = createEmptyPrecacheController();
            failing.activate = vi.fn(async () => { throw new Error('precache unavailable'); });
            const withFailure = createCoreTestContext({ precacheController: failing });
            await withFailure.caches.open('ehagaki-cache-1.2.0');

            await withFailure.core.handleActivate({});

            expect(withFailure.caches.delete).toHaveBeenCalledWith('ehagaki-cache-1.2.0');
            expect(withFailure.clients.claim).toHaveBeenCalledTimes(1);
            expect(withFailure.console.error).toHaveBeenCalledWith(
                'SW activate step failed:',
                'cleanupOldCaches',
                expect.any(Error),
            );
        });

        it('runs the requested DB upgrade inside the message handling and completes it when clients report support', async () => {
            const client = ctx.clientList[0];
            client.postMessage.mockImplementation((message: unknown) => {
                if ((message as { type?: string } | undefined)?.type !== EHAGAKI_DB_CAPABILITY_PROBE) return;
                queueMicrotask(() => {
                    void ctx.core.handleMessage({
                        data: { type: EHAGAKI_DB_CAPABILITY_REPORT, supportedNativeVersion: INDEXEDDB_VERSION },
                        source: client,
                        waitUntil: vi.fn(),
                    });
                });
            });

            await ctx.core.handleMessage({
                data: { type: EHAGAKI_DB_UPGRADE_REQUEST },
                source: client,
                waitUntil: vi.fn(),
            });

            // handleMessage settles only after the upgrade, so the worker stays alive for it.
            expect(client.postMessage).toHaveBeenCalledWith({ type: EHAGAKI_DB_UPGRADE_COMPLETE });
        });

        it('reconciles the deferred caches for same-origin requests and retries failed caches next time', async () => {
            const client = ctx.clientList[0];
            const originalOpen = ctx.caches.open.getMockImplementation()!;
            ctx.caches.open.mockImplementation(async (name: string) => {
                if (name.includes('channel')) throw new Error(`cache error: ${name}`);
                return await originalOpen(name);
            });
            const failedPort = createTypedMessagePort();
            const crossOriginPort = createTypedMessagePort();
            const retryPort = createTypedMessagePort();

            await ctx.core.handleMessage({
                data: { type: 'EHAGAKI_SW_RECONCILE_CACHES' },
                source: createTypedWindowClient('evil', 'https://evil.example/'),
                ports: [crossOriginPort],
                waitUntil: vi.fn(),
            });
            await ctx.core.handleMessage({
                data: { type: 'EHAGAKI_SW_RECONCILE_CACHES' },
                source: client,
                ports: [failedPort],
                waitUntil: vi.fn(),
            });
            ctx.caches.open.mockImplementation(originalOpen);
            await ctx.core.handleMessage({
                data: { type: 'EHAGAKI_SW_RECONCILE_CACHES' },
                source: client,
                ports: [retryPort],
                waitUntil: vi.fn(),
            });

            expect(crossOriginPort.postMessage).not.toHaveBeenCalled();
            expect(failedPort.postMessage).toHaveBeenCalledWith({ ok: false });
            expect(ctx.console.error).toHaveBeenCalledWith(
                'SW deferred cache reconcile failed:',
                'channelImages',
                expect.any(Error),
            );
            expect(retryPort.postMessage).toHaveBeenCalledWith({ ok: true });
        });

        it('should handle fetch event for upload', async () => {
            const request = new Request('https://example.com/upload', { method: 'POST' });

            const response = await routeAndHandleFetch(ctx.core, { request, waitUntil: vi.fn() });

            expect(response).toBeDefined();
            expect(ctx.console.log).toHaveBeenCalledWith(
                'SW: 内部アップロードリクエストを処理',
                'https://example.com/upload',
            );
        });

        it('should handle fetch event for external profile image', async () => {
            const request = new Request('https://external.com/profile.jpg?profile=true');

            const response = await routeAndHandleFetch(ctx.core, { request, waitUntil: vi.fn() });

            expect(response).toBeDefined();
            expect(ctx.console.log).toHaveBeenCalledWith(
                'SW: 外部プロフィール画像リクエストを処理:',
                'https://external.com/profile.jpg?profile=true',
            );
        });

        it('routes upload-media proxy image requests under basePath and ignores non-image requests', async () => {
            const scoped = createCoreTestContext({
                origin: 'https://app.example',
                pathname: '/ehagaki/sw.js',
            });
            scoped.fetch.mockResolvedValue(new Response('media-image', {
                status: 200,
                headers: { 'Content-Type': 'image/png' },
            }));
            const proxyUrl = buildUploadMediaImageProxyUrl({
                url: 'https://media.example/p.png',
                serverUrl: 'https://media.example',
                basePath: '/ehagaki/',
                currentOrigin: 'https://app.example',
            })!;
            const waitUntil = vi.fn();

            const imageResponse = await routeAndHandleFetch(scoped.core, {
                request: withDestination(new Request(proxyUrl), 'image'),
                waitUntil,
            });
            const documentResponse = await routeAndHandleFetch(scoped.core, {
                request: withDestination(new Request(proxyUrl), 'document'),
                waitUntil: vi.fn(),
            });

            expect(await imageResponse!.text()).toBe('media-image');
            expect(waitUntil).toHaveBeenCalled();
            await Promise.all(waitUntil.mock.calls.map(([work]) => work));
            expect(documentResponse).toBeUndefined();
        });

        it('routes channel-image proxy requests regardless of destination', async () => {
            const scoped = createCoreTestContext({
                origin: 'https://app.example',
                pathname: '/ehagaki/sw.js',
            });
            const proxy = new URL('https://app.example/ehagaki/__ehagaki-image/channel');
            proxy.searchParams.set('eventId', 'a'.repeat(64));
            proxy.searchParams.set('url', 'https://media.example/channel.png');

            const unverified = await routeAndHandleFetch(scoped.core, {
                request: withDestination(new Request(proxy), 'document'),
                waitUntil: vi.fn(),
            });
            const malformed = await routeAndHandleFetch(scoped.core, {
                request: withDestination(
                    new Request('https://app.example/ehagaki/__ehagaki-image/channel?eventId=bad'),
                    'image',
                ),
                waitUntil: vi.fn(),
            });

            expect(unverified!.status).toBe(403);
            expect(malformed!.status).toBe(400);
            expect(scoped.fetch).not.toHaveBeenCalled();
        });

        it('should leave normal same-origin GET requests to Workbox routes', async () => {
            const request = new Request('https://example.com/test.js');

            const response = await routeAndHandleFetch(ctx.core, { request, waitUntil: vi.fn() });

            expect(response).toBeUndefined();
            expect(ctx.fetch).not.toHaveBeenCalled();
            expect(ctx.caches.open).not.toHaveBeenCalled();
        });

        it('should handle message event for SKIP_WAITING', async () => {
            await ctx.core.handleMessage({
                data: { type: 'SKIP_WAITING' },
                ports: null,
                waitUntil: vi.fn(),
            });

            expect(ctx.console.log).toHaveBeenCalledWith(
                'SW received SKIP_WAITING, updating...',
            );
            expect(ctx.skipWaiting).toHaveBeenCalledTimes(1);
        });

        it('should handle message event for GET_VERSION', async () => {
            const mockPort = createTypedMessagePort();

            await ctx.core.handleMessage({
                data: { type: 'GET_VERSION' },
                ports: [mockPort],
                waitUntil: vi.fn(),
            });

            expect(mockPort.postMessage).toHaveBeenCalledWith({
                version: SW_VERSION,
            });
        });

        it('should handle message event for PING_TEST via source', async () => {
            const mockSource = { postMessage: vi.fn<(message: unknown) => void>() };

            await ctx.core.handleMessage({
                data: { type: 'PING_TEST' },
                ports: null,
                source: mockSource,
                waitUntil: vi.fn(),
            });

            expect(mockSource.postMessage).toHaveBeenCalledWith(
                expect.objectContaining({
                    type: 'PONG',
                    version: SW_VERSION,
                }),
            );
            expect(ctx.console.log).toHaveBeenCalledWith(
                'SW: PING_TEST responded via source',
            );
        });

        it('should handle action message event for getSharedMediaForce', async () => {
            const mockPort = createTypedMessagePort();

            await ctx.core.handleMessage({
                data: { action: 'getSharedMediaForce', requestId: 'force-1' },
                ports: [mockPort],
                waitUntil: vi.fn(),
            });

            expect(mockPort.postMessage).toHaveBeenCalledWith(
                expect.objectContaining({
                    type: 'SHARED_MEDIA',
                    data: null,
                    requestId: 'force-1',
                    fallbackRequired: true,
                }),
            );
            expect(ctx.console.log).toHaveBeenCalledWith(
                'SW: No shared cache, client should try IndexedDB fallback',
            );
        });

        it('should handle action message event for cleanupDuplicateProfileCache', async () => {
            const mockPort = createTypedMessagePort();
            const baseUrl = 'https://example.com/profile.jpg';
            const queryUrl = 'https://example.com/profile.jpg?profile=true';
            await seedBoundedImageEntry(
                ctx.caches,
                PROFILE_IMAGE_CACHE_POLICY,
                baseUrl,
                new Response('base'),
            );
            await seedBoundedImageEntry(
                ctx.caches,
                PROFILE_IMAGE_CACHE_POLICY,
                queryUrl,
                new Response('query'),
            );

            await ctx.core.handleMessage({
                data: { action: 'cleanupDuplicateProfileCache' },
                ports: [mockPort],
                waitUntil: vi.fn(),
            });

            expect(mockPort.postMessage).toHaveBeenCalledWith({
                success: true,
                deletedCount: 1,
            });
        });

        it('handles DB upgrade request messages', async () => {
            const client = ctx.clientList[0];

            await ctx.core.handleMessage({
                data: { type: EHAGAKI_DB_UPGRADE_REQUEST },
                source: client,
                waitUntil: vi.fn(),
            });

            await vi.waitFor(() => {
                expect(client.postMessage).toHaveBeenCalledWith({ type: EHAGAKI_DB_CAPABILITY_PROBE });
            });
        });

        it('handles upload-media support and evict messages only from trusted same-origin ports', async () => {
            const trustedPort = createTypedMessagePort();
            const untrustedPort = createTypedMessagePort();
            const invalidUrlPort = createTypedMessagePort();

            await ctx.core.handleMessage({
                data: { type: UPLOAD_MEDIA_IMAGE_SUPPORT_MESSAGE },
                source: ctx.clientList[0],
                ports: [trustedPort],
                waitUntil: vi.fn(),
            });
            await ctx.core.handleMessage({
                data: { type: UPLOAD_MEDIA_IMAGE_SUPPORT_MESSAGE },
                source: createTypedWindowClient('evil', 'https://evil.example/'),
                ports: [untrustedPort],
                waitUntil: vi.fn(),
            });
            await ctx.core.handleMessage({
                data: { type: UPLOAD_MEDIA_IMAGE_EVICT_MESSAGE, urls: ['javascript:alert(1)'] },
                source: ctx.clientList[0],
                ports: [invalidUrlPort],
                waitUntil: vi.fn(),
            });
            await ctx.core.handleMessage({
                data: { type: UPLOAD_MEDIA_IMAGE_EVICT_MESSAGE, urls: ['https://media.example/p.png'] },
                source: ctx.clientList[0],
                ports: [trustedPort],
                waitUntil: vi.fn(),
            });

            expect(trustedPort.postMessage).toHaveBeenNthCalledWith(1, {
                version: UPLOAD_MEDIA_IMAGE_CACHE_VERSION,
                supported: true,
                success: true,
            });
            expect(trustedPort.postMessage).toHaveBeenNthCalledWith(2, {
                version: UPLOAD_MEDIA_IMAGE_CACHE_VERSION,
                supported: true,
                success: true,
            });
            expect(untrustedPort.postMessage).not.toHaveBeenCalled();
            expect(invalidUrlPort.postMessage).toHaveBeenCalledWith({
                version: UPLOAD_MEDIA_IMAGE_CACHE_VERSION,
                supported: true,
                success: false,
            });
        });
    });
});

describe('serviceWorkerCore module boundaries', () => {
    it('registers nothing on the global scope when imported', async () => {
        vi.resetModules();
        const addEventListener = vi.spyOn(globalThis, 'addEventListener');
        try {
            const module = await import('../../lib/serviceWorkerCore');
            expect(typeof module.createServiceWorkerCore).toBe('function');
            expect(addEventListener).not.toHaveBeenCalled();
        } finally {
            addEventListener.mockRestore();
        }
    });

    it('does no cache, IndexedDB, client, or network work until an event arrives', () => {
        const ctx = createCoreTestContext();

        expect(ctx.caches.open).not.toHaveBeenCalled();
        expect(ctx.caches.keys).not.toHaveBeenCalled();
        expect(ctx.openSpy).not.toHaveBeenCalled();
        expect(ctx.clients.matchAll).not.toHaveBeenCalled();
        expect(ctx.clients.claim).not.toHaveBeenCalled();
        expect(ctx.fetch).not.toHaveBeenCalled();
        expect(ctx.deps.precacheController.activate).not.toHaveBeenCalled();
    });
});
