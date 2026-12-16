import { afterEach, describe, expect, it, vi } from 'vitest';
import {
    EHAGAKI_DB_CAPABILITY_PROBE,
    EHAGAKI_DB_CAPABILITY_REPORT,
    EHAGAKI_DB_UPGRADE_COMPLETE,
    EHAGAKI_DB_UPGRADE_REQUEST,
} from '../../lib/storage/ehagakiDbUpgradeController';
import { EHAGAKI_DB_NAME, EHAGAKI_DB_NATIVE_VERSION } from '../../lib/storage/ehagakiDbConstants';
import { PROFILE_IMAGE_CACHE_POLICY } from '../../lib/swImageCachePolicy';
import {
    UPLOAD_MEDIA_IMAGE_CACHE_VERSION,
    UPLOAD_MEDIA_IMAGE_EVICT_MESSAGE,
    UPLOAD_MEDIA_IMAGE_SUPPORT_MESSAGE,
} from '../../lib/uploadMediaImageCachePolicy';
import { buildUploadMediaImageProxyUrl } from '../../lib/uploadMediaImageUrl';
import {
    createFakeWindowClient,
    createMessagePort,
    loadServiceWorkerEntry,
} from '../helpers/serviceWorkerEntryHarness';

// These tests execute the production `public/sw.js` entry, including its
// Workbox route registration, instead of a copy of ServiceWorkerCore.

const ORIGIN = 'https://app.example';
const SCOPE = `${ORIGIN}/ehagaki/`;

function imageResponse(body = 'image', type = 'image/png'): Response {
    return new Response(body, { headers: { 'Content-Type': type } });
}

// jsdom's File cannot pass through undici's multipart parser, so the
// share-target request exposes the FormData the browser would parse.
function shareTargetRequest(url: string, files: File[] = [
    new File(['png'], 'shared.png', { type: 'image/png' }),
]): Request {
    const formData = new FormData();
    for (const file of files) formData.append('media', file);
    const request = new Request(url, { method: 'POST', body: 'multipart' });
    Object.defineProperty(request, 'formData', { value: async () => formData });
    return request;
}

function sameOriginClient(id = 'client-1') {
    return { ...createFakeWindowClient(id, SCOPE) };
}

afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
});

describe('production Service Worker entry: registration', () => {
    it('registers Workbox listeners before the eHagaki listeners on the global scope', async () => {
        const sw = await loadServiceWorkerEntry();

        // Workbox: router fetch/message + cleanupOutdatedCaches activate.
        // eHagaki: install/activate/fetch/message.
        expect(sw.listenerCount('install')).toBe(1);
        expect(sw.listenerCount('activate')).toBe(2);
        expect(sw.listenerCount('fetch')).toBe(2);
        expect(sw.listenerCount('message')).toBe(2);
    });
});

describe('production Service Worker entry: install', () => {
    it('precaches every manifest entry through the production install path', async () => {
        const sw = await loadServiceWorkerEntry({
            manifest: [
                { url: 'index.html', revision: 'rev-1' },
                { url: 'assets/app-Abcdef12.js', revision: null },
            ],
        });

        const install = sw.install();
        const results = await install.settled();

        expect(results.every((result) => result.status === 'fulfilled')).toBe(true);
        const precacheName = (await sw.caches.keys()).find((name) => name.includes('precache'));
        expect(precacheName).toBeDefined();
        const keys = await (await sw.caches.open(precacheName!)).keys();
        expect(keys.map((request) => request.url).sort()).toEqual([
            `${SCOPE}assets/app-Abcdef12.js`,
            `${SCOPE}index.html?__WB_REVISION__=rev-1`,
        ]);
        expect(sw.logger.log).toHaveBeenCalledWith('SW installing...', expect.any(String));
        expect(sw.skipWaiting).not.toHaveBeenCalled();
    });

    it('rejects install when a precache entry cannot be fetched, so the update is not applied', async () => {
        const sw = await loadServiceWorkerEntry({
            manifest: [{ url: 'assets/app-Abcdef12.js', revision: null }],
            fetchImplementation: async () => new Response('missing', { status: 404 }),
        });

        const results = await sw.install().settled();

        expect(results.some((result) => result.status === 'rejected')).toBe(true);
        expect(sw.logger.log).not.toHaveBeenCalledWith('SW installed, waiting for user action');
    });
});

describe('production Service Worker entry: activate', () => {
    it('removes legacy caches, keeps current caches, and claims clients', async () => {
        const sw = await loadServiceWorkerEntry();
        for (const name of [
            'ehagaki-cache-v1.0.0',
            'ehagaki-profile-images',
            'ehagaki-custom-emoji-images-v2',
            'ehagaki-custom-emoji-images',
            'ehagaki-runtime-large-assets',
            PROFILE_IMAGE_CACHE_POLICY.bodyName,
        ]) {
            await sw.caches.open(name);
        }

        const results = await sw.activate().settled();

        expect(results.every((result) => result.status === 'fulfilled')).toBe(true);
        const names = await sw.caches.keys();
        expect(names).not.toEqual(expect.arrayContaining(['ehagaki-cache-v1.0.0']));
        expect(names).not.toContain('ehagaki-profile-images');
        expect(names).not.toContain('ehagaki-custom-emoji-images-v2');
        expect(names).not.toContain('ehagaki-custom-emoji-images');
        expect(names).toContain('ehagaki-runtime-large-assets');
        expect(names).toContain(PROFILE_IMAGE_CACHE_POLICY.bodyName);
        expect(sw.clients.claim).toHaveBeenCalledTimes(1);
    });

    it('drops precached entries that are no longer in the manifest', async () => {
        const sw = await loadServiceWorkerEntry({ manifest: [{ url: 'index.html', revision: 'rev-2' }] });
        await sw.install().settled();
        const precacheName = (await sw.caches.keys()).find((name) => name.includes('precache'))!;
        const precache = await sw.caches.open(precacheName);
        await precache.put(`${SCOPE}assets/stale-Abcdef12.js`, new Response('stale'));

        await sw.activate().settled();

        expect((await precache.keys()).map((request) => request.url)).toEqual([
            `${SCOPE}index.html?__WB_REVISION__=rev-2`,
        ]);
    });

    it('activates without reconciling image caches or opening IndexedDB', async () => {
        const sw = await loadServiceWorkerEntry();
        const client = sameOriginClient();
        sw.clientList.push(client);

        const results = await sw.activate().settled();

        expect(results.every((result) => result.status === 'fulfilled')).toBe(true);
        expect(sw.clients.claim).toHaveBeenCalledTimes(1);
        const openedCaches = sw.caches.open.mock.calls.map(([name]) => name);
        expect(openedCaches.filter((name) => /upload-media|channel|profile|emoji/.test(name))).toEqual([]);
        expect(await sw.indexedDB.databases()).toEqual([]);
        expect(client.postMessage).not.toHaveBeenCalledWith({ type: EHAGAKI_DB_CAPABILITY_PROBE });
    });

    it('still removes legacy caches and claims clients when the precache activation fails', async () => {
        const sw = await loadServiceWorkerEntry({ manifest: [{ url: 'index.html', revision: 'rev-1' }] });
        await sw.install().settled();
        await sw.caches.open('ehagaki-cache-v1.0.0');
        const open = sw.caches.open.getMockImplementation()!;
        sw.caches.open.mockImplementation(async (name: string) => {
            if (name.includes('precache')) throw new Error('precache unavailable');
            return await open(name);
        });

        await sw.activate().settled();

        // Workbox registers its own rejected waitUntil for the failed precache step;
        // the eHagaki steps after it still run.
        expect(await sw.caches.keys()).not.toContain('ehagaki-cache-v1.0.0');
        expect(sw.clients.claim).toHaveBeenCalledTimes(1);
        expect(sw.logger.error).toHaveBeenCalledWith('SW activate step failed:', 'cleanupOldCaches', expect.any(Error));
    });

    it('reconciles image caches on a same-origin request after activation, reporting failures without blocking', async () => {
        const sw = await loadServiceWorkerEntry();
        await sw.activate().settled();
        const open = sw.caches.open.getMockImplementation()!;
        sw.caches.open.mockImplementation(async (name: string) => {
            if (/upload-media|channel|profile|emoji/.test(name)) throw new Error(`cache unavailable: ${name}`);
            return await open(name);
        });
        const failedPort = createMessagePort();
        const crossOriginPort = createMessagePort();
        const retryPort = createMessagePort();

        await sw.message({
            data: { type: 'EHAGAKI_SW_RECONCILE_CACHES' },
            source: createFakeWindowClient('evil', 'https://evil.example/ehagaki/'),
            ports: [crossOriginPort],
        }).settled();
        const failed = await sw.message({
            data: { type: 'EHAGAKI_SW_RECONCILE_CACHES' },
            source: sameOriginClient(),
            ports: [failedPort],
        }).settled();
        sw.caches.open.mockImplementation(open);
        await sw.message({
            data: { type: 'EHAGAKI_SW_RECONCILE_CACHES' },
            source: sameOriginClient(),
            ports: [retryPort],
        }).settled();

        expect(crossOriginPort.postMessage).not.toHaveBeenCalled();
        expect(failed.every((result) => result.status === 'fulfilled')).toBe(true);
        expect(failedPort.postMessage).toHaveBeenCalledWith({ ok: false });
        expect(retryPort.postMessage).toHaveBeenCalledWith({ ok: true });
    });

    it('runs the IndexedDB upgrade when a page requests it and completes it when every client reports support', async () => {
        const sw = await loadServiceWorkerEntry();
        const client = sameOriginClient();
        sw.clientList.push(client);
        client.postMessage.mockImplementation((message: { type?: string }) => {
            if (message?.type !== EHAGAKI_DB_CAPABILITY_PROBE) return;
            queueMicrotask(() => {
                sw.message({
                    data: { type: EHAGAKI_DB_CAPABILITY_REPORT, supportedNativeVersion: EHAGAKI_DB_NATIVE_VERSION },
                    source: client,
                });
            });
        });

        // The message event's waitUntil keeps the worker alive until the upgrade settles.
        const results = await sw.message({ data: { type: EHAGAKI_DB_UPGRADE_REQUEST }, source: client }).settled();

        expect(results.every((result) => result.status === 'fulfilled')).toBe(true);
        expect(client.postMessage).toHaveBeenCalledWith({ type: EHAGAKI_DB_UPGRADE_COMPLETE });
        const databases = await sw.indexedDB.databases();
        expect(databases).toContainEqual({ name: EHAGAKI_DB_NAME, version: EHAGAKI_DB_NATIVE_VERSION });
    });

    it('does not upgrade IndexedDB to the native version when no client can confirm support', async () => {
        const sw = await loadServiceWorkerEntry();

        await sw.message({ data: { type: EHAGAKI_DB_UPGRADE_REQUEST }, source: sameOriginClient() }).settled();

        const databases = await sw.indexedDB.databases();
        expect(databases.every((database) => database.version! < EHAGAKI_DB_NATIVE_VERSION)).toBe(true);
    });
});

describe('production Service Worker entry: fetch routing', () => {
    it('lets Workbox serve precached navigations and leaves them to Workbox only', async () => {
        const sw = await loadServiceWorkerEntry({ manifest: [{ url: 'index.html', revision: 'rev-1' }] });
        await sw.install().settled();
        sw.fetch.mockClear();

        const fetchEvent = sw.fetchEvent(new Request(`${SCOPE}index.html`), 'document');

        expect(fetchEvent.listenerErrors).toEqual([]);
        expect(fetchEvent.respondWith).toHaveLength(1);
        expect(await (await fetchEvent.respondWith[0])!.text()).toBe(`network:${SCOPE}index.html`);
        expect(sw.fetch).not.toHaveBeenCalled();
    });

    it('lets Workbox alone answer precached same-origin images, without reaching the eHagaki image routes', async () => {
        const sw = await loadServiceWorkerEntry({ manifest: [{ url: 'icons/icon.svg', revision: 'rev-1' }] });
        await sw.install().settled();
        sw.fetch.mockClear();

        const fetchEvent = sw.fetchEvent(new Request(`${SCOPE}icons/icon.svg`), 'image');

        expect(fetchEvent.listenerErrors).toEqual([]);
        expect(fetchEvent.respondWith).toHaveLength(1);
        expect(await (await fetchEvent.respondWith[0])!.text()).toBe(`network:${SCOPE}icons/icon.svg`);
        expect(sw.fetch).not.toHaveBeenCalled();
        expect(await sw.caches.has('ehagaki-custom-emoji-images-v3')).toBe(false);
    });

    it.each([
        [`${ORIGIN}/`, `${ORIGIN}/?shared=true`],
        [SCOPE, `${SCOPE}?content=hello`],
    ])('serves app-entry navigations with a query from the precached index.html (%s)', async (scope, url) => {
        const sw = await loadServiceWorkerEntry({ scope, manifest: [{ url: 'index.html', revision: 'rev-1' }] });
        await sw.install().settled();
        sw.fetch.mockClear();
        const request = new Request(url);
        Object.defineProperty(request, 'mode', { value: 'navigate' });

        const fetchEvent = sw.fetchEvent(request, 'document');

        expect(fetchEvent.respondWith).toHaveLength(1);
        expect(await (await fetchEvent.respondWith[0])!.text()).toBe(`network:${scope}index.html`);
        expect(sw.fetch).not.toHaveBeenCalled();
    });

    it('leaves ordinary same-origin GET requests to the browser', async () => {
        const sw = await loadServiceWorkerEntry();

        const fetchEvent = sw.fetchEvent(new Request(`${SCOPE}api/data.json`));

        expect(fetchEvent.respondWith).toHaveLength(0);
    });

    it('serves same-origin .wasm through the runtime large-asset CacheFirst route', async () => {
        const sw = await loadServiceWorkerEntry();
        const url = `${SCOPE}assets/ffmpeg-core.wasm`;

        const first = sw.fetchEvent(new Request(url));
        expect(first.respondWith).toHaveLength(1);
        await first.respondWith[0];
        await first.settled();
        const second = sw.fetchEvent(new Request(url));
        await second.respondWith[0];

        expect(sw.fetch).toHaveBeenCalledTimes(1);
        const cache = await sw.caches.open('ehagaki-runtime-large-assets');
        expect((await cache.keys()).map((request) => request.url)).toEqual([url]);
    });

    it('handles share-target POST under the base path and opens a client when none exists', async () => {
        const sw = await loadServiceWorkerEntry();
        const request = shareTargetRequest(`${SCOPE}upload`);

        const fetchEvent = sw.fetchEvent(request, 'document');

        expect(fetchEvent.respondWith).toHaveLength(1);
        const response = (await fetchEvent.respondWith[0])!;
        expect(response.status).toBe(303);
        expect(response.headers.get('Location')).toBe(`${SCOPE}?shared=true`);
        expect(sw.clients.openWindow).toHaveBeenCalledWith(`${SCOPE}?shared=true`);
    });

    it('redirects a share-target POST without media to the base path with an error', async () => {
        const sw = await loadServiceWorkerEntry();
        const request = shareTargetRequest(`${SCOPE}upload`, []);

        const response = (await sw.fetchEvent(request, 'document').respondWith[0])!;

        expect(response.headers.get('Location')).toBe(`${SCOPE}?shared=true&error=no-image`);
        expect(sw.clients.openWindow).not.toHaveBeenCalled();
    });

    it('ignores cross-origin POSTs whose path contains /upload', async () => {
        const sw = await loadServiceWorkerEntry();

        const fetchEvent = sw.fetchEvent(new Request('https://media.example/upload', { method: 'POST', body: 'x' }));

        expect(fetchEvent.respondWith).toHaveLength(0);
    });

    it('routes upload-media proxy images under the base path and registers background work', async () => {
        const sw = await loadServiceWorkerEntry({ fetchImplementation: async () => imageResponse('remote') });
        const proxyUrl = buildUploadMediaImageProxyUrl({
            url: 'https://media.example/p.png',
            serverUrl: 'https://media.example',
            basePath: '/ehagaki/',
            currentOrigin: ORIGIN,
        })!;

        const fetchEvent = sw.fetchEvent(new Request(proxyUrl), 'image');

        expect(fetchEvent.respondWith).toHaveLength(1);
        expect(await (await fetchEvent.respondWith[0])!.text()).toBe('remote');
        expect(sw.fetch).toHaveBeenCalledWith(expect.objectContaining({ url: 'https://media.example/p.png' }));
        expect(fetchEvent.waitUntil.length).toBeGreaterThan(0);
        await fetchEvent.settled();
    });

    it('does not treat an upload-media proxy URL as the proxy when it is not an image request', async () => {
        const sw = await loadServiceWorkerEntry();
        const proxyUrl = buildUploadMediaImageProxyUrl({
            url: 'https://media.example/p.png',
            serverUrl: 'https://media.example',
            basePath: '/ehagaki/',
            currentOrigin: ORIGIN,
        })!;

        const fetchEvent = sw.fetchEvent(new Request(proxyUrl), 'document');

        expect(fetchEvent.respondWith).toHaveLength(0);
    });

    it('routes the upload-media proxy path relative to the root base path', async () => {
        const sw = await loadServiceWorkerEntry({
            scope: `${ORIGIN}/`,
            fetchImplementation: async () => imageResponse('remote-root'),
        });
        const rootProxy = buildUploadMediaImageProxyUrl({
            url: 'https://media.example/p.png',
            serverUrl: 'https://media.example',
            basePath: '/',
            currentOrigin: ORIGIN,
        })!;

        const fetchEvent = sw.fetchEvent(new Request(rootProxy), 'image');

        expect(await (await fetchEvent.respondWith[0])!.text()).toBe('remote-root');
        await fetchEvent.settled();
    });

    it('routes channel image proxy requests to the channel controller regardless of destination', async () => {
        const sw = await loadServiceWorkerEntry();
        const proxy = new URL(`${SCOPE}__ehagaki-image/channel`);
        proxy.searchParams.set('eventId', 'a'.repeat(64));
        proxy.searchParams.set('url', 'https://media.example/channel.png');

        const fetchEvent = sw.fetchEvent(new Request(proxy), 'document');

        expect(fetchEvent.respondWith).toHaveLength(1);
        // No verified channel metadata exists yet, so the controller refuses it.
        expect((await fetchEvent.respondWith[0])!.status).toBe(403);
        expect(sw.fetch).not.toHaveBeenCalled();
    });

    it('rejects malformed channel image proxy requests with 400', async () => {
        const sw = await loadServiceWorkerEntry();

        const fetchEvent = sw.fetchEvent(new Request(`${SCOPE}__ehagaki-image/channel?eventId=bad`), 'image');

        expect((await fetchEvent.respondWith[0])!.status).toBe(400);
    });

    it('fetches and caches profile images, then serves them from the profile cache', async () => {
        const sw = await loadServiceWorkerEntry({ fetchImplementation: async () => imageResponse('avatar') });
        const url = 'https://media.example/avatar.png?profile=true';

        const first = sw.fetchEvent(new Request(url), 'image');
        expect(await (await first.respondWith[0])!.text()).toBe('avatar');
        await first.settled();
        sw.fetch.mockClear();
        const second = sw.fetchEvent(new Request(url), 'image');

        expect(await (await second.respondWith[0])!.text()).toBe('avatar');
        expect(sw.fetch).not.toHaveBeenCalled();
    });

    it('returns a transparent image for profile images blocked by URL policy', async () => {
        const sw = await loadServiceWorkerEntry();

        const fetchEvent = sw.fetchEvent(new Request('http://127.0.0.1/avatar.png?profile=true'), 'image');

        const response = (await fetchEvent.respondWith[0])!;
        expect(response.headers.get('Content-Type')).toContain('image/');
        expect(sw.fetch).not.toHaveBeenCalled();
    });

    it('serves other GET image requests through the custom emoji route', async () => {
        const sw = await loadServiceWorkerEntry({ fetchImplementation: async () => imageResponse('emoji') });

        const fetchEvent = sw.fetchEvent(new Request('https://emoji.example/blob.png'), 'image');

        expect(fetchEvent.respondWith).toHaveLength(1);
        expect(await (await fetchEvent.respondWith[0])!.text()).toBe('emoji');
    });
});

describe('production Service Worker entry: messages', () => {
    it('answers SKIP_WAITING, GET_VERSION and PING_TEST', async () => {
        const sw = await loadServiceWorkerEntry();
        const versionPort = createMessagePort();
        const source = sameOriginClient();

        await sw.message({ data: { type: 'SKIP_WAITING' } }).settled();
        await sw.message({ data: { type: 'GET_VERSION' }, ports: [versionPort] }).settled();
        await sw.message({ data: { type: 'PING_TEST' }, source }).settled();

        expect(sw.skipWaiting).toHaveBeenCalledTimes(1);
        expect(versionPort.postMessage).toHaveBeenCalledWith({ version: expect.stringMatching(/^\d+\.\d+\.\d+$/) });
        expect(source.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'PONG' }));
    });

    it('ignores messages without data or with unknown types', async () => {
        const sw = await loadServiceWorkerEntry();
        const port = createMessagePort();

        const results = [
            ...await sw.message({ data: null, ports: [port] }).settled(),
            ...await sw.message({ data: { type: 'UNKNOWN' }, ports: [port] }).settled(),
            ...await sw.message({ data: { action: 'unknown' }, ports: [port] }).settled(),
        ];

        expect(results.every((result) => result.status === 'fulfilled')).toBe(true);
        expect(port.postMessage).not.toHaveBeenCalled();
    });

    it('starts the IndexedDB upgrade when a client requests it', async () => {
        const sw = await loadServiceWorkerEntry();
        const client = sameOriginClient();
        sw.clientList.push(client);

        await sw.message({ data: { type: EHAGAKI_DB_UPGRADE_REQUEST }, source: client }).settled();

        await vi.waitFor(() => {
            expect(client.postMessage).toHaveBeenCalledWith({ type: EHAGAKI_DB_CAPABILITY_PROBE });
        });
    });

    it('ignores capability reports that do not identify their client', async () => {
        const sw = await loadServiceWorkerEntry();

        const results = await sw.message({
            data: { type: EHAGAKI_DB_CAPABILITY_REPORT, supportedNativeVersion: EHAGAKI_DB_NATIVE_VERSION },
            source: null,
        }).settled();

        expect(results.every((result) => result.status === 'fulfilled')).toBe(true);
    });

    it('reports upload-media cache support only to same-origin sources with a reply port', async () => {
        const sw = await loadServiceWorkerEntry();
        const trustedPort = createMessagePort();
        const crossOriginPort = createMessagePort();
        const noSourcePort = createMessagePort();
        const data = { type: UPLOAD_MEDIA_IMAGE_SUPPORT_MESSAGE };

        await sw.message({ data, source: sameOriginClient(), ports: [trustedPort] }).settled();
        await sw.message({
            data,
            source: createFakeWindowClient('evil', 'https://evil.example/ehagaki/'),
            ports: [crossOriginPort],
        }).settled();
        await sw.message({ data, source: null, ports: [noSourcePort] }).settled();
        const withoutPorts = await sw.message({ data, source: sameOriginClient() }).settled();

        expect(trustedPort.postMessage).toHaveBeenCalledWith({
            version: UPLOAD_MEDIA_IMAGE_CACHE_VERSION,
            supported: true,
            success: true,
        });
        expect(crossOriginPort.postMessage).not.toHaveBeenCalled();
        expect(noSourcePort.postMessage).not.toHaveBeenCalled();
        expect(withoutPorts.every((result) => result.status === 'fulfilled')).toBe(true);
    });

    it('evicts upload-media cache entries only for valid URL lists from trusted sources', async () => {
        const sw = await loadServiceWorkerEntry();
        const reply = async (data: unknown, source: unknown = sameOriginClient()) => {
            const port = createMessagePort();
            await sw.message({ data, source, ports: [port] }).settled();
            return port.postMessage.mock.calls[0]?.[0];
        };

        expect(await reply({ type: UPLOAD_MEDIA_IMAGE_EVICT_MESSAGE, urls: ['https://media.example/p.png'] }))
            .toEqual({ version: UPLOAD_MEDIA_IMAGE_CACHE_VERSION, supported: true, success: true });
        expect(await reply({ type: UPLOAD_MEDIA_IMAGE_EVICT_MESSAGE, urls: ['javascript:alert(1)'] }))
            .toEqual({ version: UPLOAD_MEDIA_IMAGE_CACHE_VERSION, supported: true, success: false });
        expect(await reply({ type: UPLOAD_MEDIA_IMAGE_EVICT_MESSAGE, urls: [1] }))
            .toEqual({ version: UPLOAD_MEDIA_IMAGE_CACHE_VERSION, supported: true, success: false });
        expect(await reply({ type: UPLOAD_MEDIA_IMAGE_EVICT_MESSAGE, urls: 'https://media.example/p.png' }))
            .toEqual({ version: UPLOAD_MEDIA_IMAGE_CACHE_VERSION, supported: true, success: false });
        expect(await reply(
            { type: UPLOAD_MEDIA_IMAGE_EVICT_MESSAGE, urls: ['https://media.example/p.png'] },
            { url: 'not a url' },
        )).toBeUndefined();
    });

    it('hands shared media from a share-target POST to the client and clears it on acknowledgement', async () => {
        const sw = await loadServiceWorkerEntry();
        const client = sameOriginClient();
        sw.clientList.push(client);
        const upload = sw.fetchEvent(shareTargetRequest(`${SCOPE}upload`), 'document');
        const redirect = (await upload.respondWith[0])!;
        expect(redirect.headers.get('Location')).toBe(`${SCOPE}?shared=true`);
        expect(client.focus).toHaveBeenCalled();

        const getPort = createMessagePort();
        await sw.message({ data: { action: 'getSharedMediaForce' }, ports: [getPort] }).settled();
        const payload = getPort.postMessage.mock.calls[0][0];
        expect(payload.data.images).toHaveLength(1);
        expect(payload.data.images[0].name).toBe('shared.png');

        const ackPort = createMessagePort();
        await sw.message({
            data: { action: 'acknowledgeSharedMedia', shareId: payload.data.shareId },
            ports: [ackPort],
        }).settled();
        expect(ackPort.postMessage).toHaveBeenCalledWith({ data: { cleared: true } });

        const afterPort = createMessagePort();
        await sw.message({ data: { action: 'getSharedMediaForce' }, ports: [afterPort] }).settled();
        expect(afterPort.postMessage.mock.calls[0][0]).toEqual(expect.objectContaining({ fallbackRequired: true }));
    });

    it('answers getSharedMedia without asking for the IndexedDB fallback', async () => {
        const sw = await loadServiceWorkerEntry();
        await sw.fetchEvent(shareTargetRequest(`${SCOPE}upload`), 'document').respondWith[0];

        const port = createMessagePort();
        await sw.message({ data: { action: 'getSharedMedia' }, ports: [port] }).settled();
        // Production keeps the media until acknowledgeSharedMedia (the old copy cleared it here).
        const againPort = createMessagePort();
        await sw.message({ data: { action: 'getSharedMedia' }, ports: [againPort] }).settled();
        const emptyPort = createMessagePort();
        const freshSw = await loadServiceWorkerEntry();
        await freshSw.message({ data: { action: 'getSharedMedia' }, ports: [emptyPort] }).settled();

        expect(port.postMessage.mock.calls[0][0].data.images).toHaveLength(1);
        expect(againPort.postMessage.mock.calls[0][0].data.images).toHaveLength(1);
        expect(emptyPort.postMessage.mock.calls[0][0]).toEqual(expect.objectContaining({ data: null }));
    });

    it('caches custom emoji images on request and replies through the port', async () => {
        const sw = await loadServiceWorkerEntry({ fetchImplementation: async () => imageResponse('emoji') });
        const port = createMessagePort();

        await sw.message({
            data: { action: 'cacheCustomEmojiImages', urls: ['https://emoji.example/a.png'] },
            ports: [port],
        }).settled();

        expect(port.postMessage).toHaveBeenCalledTimes(1);
        expect(sw.fetch).toHaveBeenCalledWith(expect.objectContaining({ url: 'https://emoji.example/a.png' }));
    });

    it('answers profile cache maintenance actions through the reply port', async () => {
        const sw = await loadServiceWorkerEntry();
        const clearPort = createMessagePort();
        const cleanupPort = createMessagePort();

        await sw.message({ data: { action: 'clearProfileCache' }, ports: [clearPort] }).settled();
        await sw.message({ data: { action: 'cleanupDuplicateProfileCache' }, ports: [cleanupPort] }).settled();

        expect(clearPort.postMessage).toHaveBeenCalledTimes(1);
        expect(cleanupPort.postMessage).toHaveBeenCalledTimes(1);
    });
});

describe('production Service Worker entry: base path', () => {
    it.each([
        [`${ORIGIN}/`, `${ORIGIN}/?shared=true`],
        [`${ORIGIN}/ehagaki/`, `${ORIGIN}/ehagaki/?shared=true`],
        [`${ORIGIN}/a/b/`, `${ORIGIN}/a/b/?shared=true`],
    ])('derives the share-target redirect from the worker location (%s)', async (scope, location) => {
        const sw = await loadServiceWorkerEntry({ scope });

        const response = (await sw.fetchEvent(shareTargetRequest(`${scope}upload`), 'document').respondWith[0])!;

        expect(response.headers.get('Location')).toBe(location);
    });
});
