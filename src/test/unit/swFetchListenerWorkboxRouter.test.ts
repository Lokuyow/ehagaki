import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PrecacheController, PrecacheRoute } from 'workbox-precaching';
import { Route, Router } from 'workbox-routing';
import { CacheFirst } from 'workbox-strategies';

import {
    createFetchEventListener,
    type ServiceWorkerFetchEventLike,
    type ServiceWorkerFetchHandler,
} from '../../lib/swListenerUtils';
import { createServiceWorkerFetchRouteResolver } from '../../lib/swRoutingUtils';

// sw.js と同じ順序で、Workbox のルーターの fetch リスナー（先）と eHagaki の
// fetch リスナー（後）を 1 つの fake の `self` に登録し、fetch イベントの応答者を確かめる。
// Service Worker 仕様では `respondWith()` がイベントの stop immediate propagation flag を
// 立てるため、先に応答したリスナーより後のリスナーは呼ばれない。fake の dispatch もこれに従う。
// Workbox は `location` で URL を解決するため、オリジンは jsdom の location に合わせる。

type FetchListener = (event: ServiceWorkerFetchEventLike) => void;

const origin = location.origin;
const basePath = '/ehagaki/';

function isUploadRequest(request: Request, url: URL) {
    return request.method === 'POST'
        && (url.pathname.endsWith('/upload') || url.pathname.includes('/upload'));
}

function isProfileImageRequest(request: Request) {
    return request.method === 'GET' && new URL(request.url).searchParams.get('profile') === 'true';
}

function createRequest(url: string, { method = 'GET', destination = 'image' } = {}) {
    const request = new Request(url, method === 'POST' ? { method, body: new FormData() } : { method });
    Object.defineProperty(request, 'destination', { value: destination });
    return request;
}

describe('Workbox ルーターと eHagaki の fetch リスナーの併用', () => {
    let fetchListeners: FetchListener[];
    let handleFetch: ReturnType<typeof vi.fn<ServiceWorkerFetchHandler>>;

    function registerWorkboxRouter() {
        const precacheController = new PrecacheController();
        precacheController.addToCacheList([
            { url: `${basePath}index.html`, revision: '1' },
            { url: `${basePath}icons/close.svg`, revision: '1' },
            { url: `${basePath}icons/send.svg`, revision: '1' },
            { url: `${basePath}favicon.png`, revision: '1' },
        ]);
        const router = new Router();
        router.addFetchListener();
        router.registerRoute(new PrecacheRoute(precacheController));
        // sw.js と同じ .wasm の CacheFirst ルート
        router.registerRoute(new Route(
            ({ request, url }) =>
                request.method === 'GET' && url.origin === origin && url.pathname.endsWith('.wasm'),
            new CacheFirst({ cacheName: 'ehagaki-runtime-large-assets' }),
        ));
    }

    function registerEhagakiListener() {
        fetchListeners.push(createFetchEventListener({
            handleFetch,
            resolveRoute: createServiceWorkerFetchRouteResolver({
                currentOrigin: origin,
                isUploadRequest,
                isProfileImageRequest,
            }),
        }));
    }

    beforeEach(() => {
        fetchListeners = [];
        vi.stubGlobal('self', {
            location,
            addEventListener: (type: string, listener: FetchListener) => {
                if (type === 'fetch') fetchListeners.push(listener);
            },
        });
        handleFetch = vi.fn(async () => new Response('ehagaki'));
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    function dispatch(request: Request) {
        let responded = false;
        const respondWith = vi.fn((response: Promise<Response | undefined>) => {
            if (responded) {
                throw new DOMException('respondWith already called', 'InvalidStateError');
            }
            responded = true;
            // Workbox の応答はこの環境の Cache Storage に依存するため、結果は見ない。
            void Promise.resolve(response).catch(() => undefined);
        });
        const event = { request, respondWith, waitUntil: vi.fn() } as ServiceWorkerFetchEventLike;
        for (const listener of fetchListeners) {
            listener(event);
            // respondWith() は stop immediate propagation flag を立てる。
            if (responded) break;
        }
        return respondWith;
    }

    describe('sw.js と同じ登録順（Workbox が先）', () => {
        beforeEach(() => {
            registerWorkboxRouter();
            registerEhagakiListener();
        });

        it('プリキャッシュ済みの同一オリジン画像は Workbox だけが応答し、handleFetch を呼ばない', () => {
            const respondWith = dispatch(createRequest(`${origin}${basePath}icons/close.svg`));

            expect(respondWith).toHaveBeenCalledTimes(1);
            expect(handleFetch).not.toHaveBeenCalled();
        });

        it('プリキャッシュ済み画像を続けて表示しても、どの要求にも応答は 1 回だけ', () => {
            for (const path of ['icons/close.svg', 'icons/send.svg', 'favicon.png', 'icons/close.svg']) {
                expect(dispatch(createRequest(`${origin}${basePath}${path}`))).toHaveBeenCalledTimes(1);
            }
            expect(handleFetch).not.toHaveBeenCalled();
        });

        it('Workbox が無視する utm_ パラメーター付きのプリキャッシュ済み画像も Workbox だけが応答する', () => {
            const respondWith = dispatch(createRequest(`${origin}${basePath}icons/close.svg?utm_source=test`));

            expect(respondWith).toHaveBeenCalledTimes(1);
            expect(handleFetch).not.toHaveBeenCalled();
        });

        it('ベースパスの外にある同名の画像はプリキャッシュに当たらず、eHagaki が custom-emoji として応答する', () => {
            const respondWith = dispatch(createRequest(`${origin}/icons/close.svg`));

            expect(respondWith).toHaveBeenCalledTimes(1);
            expect(handleFetch).toHaveBeenCalledTimes(1);
        });

        it('外部オリジンの画像は今までどおり eHagaki が 1 回だけ応答する', () => {
            const respondWith = dispatch(createRequest('https://cdn.example.com/emoji.png'));

            expect(respondWith).toHaveBeenCalledTimes(1);
            expect(handleFetch).toHaveBeenCalledTimes(1);
        });

        it('プリキャッシュに無い同一オリジン画像は今までどおり eHagaki が 1 回だけ応答する', () => {
            const respondWith = dispatch(createRequest(`${origin}${basePath}cache-test-emoji.svg`));

            expect(respondWith).toHaveBeenCalledTimes(1);
            expect(handleFetch).toHaveBeenCalledTimes(1);
        });

        it('profile=true のプリキャッシュ済みパスはプリキャッシュに当たらず、プロフィールルートで応答する', () => {
            const respondWith = dispatch(createRequest(`${origin}${basePath}icons/close.svg?profile=true`));

            expect(respondWith).toHaveBeenCalledTimes(1);
            expect(handleFetch).toHaveBeenCalledTimes(1);
        });

        it('共有ターゲットの POST /upload は eHagaki だけが応答する', () => {
            const respondWith = dispatch(createRequest(`${origin}${basePath}upload`, { method: 'POST', destination: '' }));

            expect(respondWith).toHaveBeenCalledTimes(1);
            expect(handleFetch).toHaveBeenCalledTimes(1);
        });

        it('プリキャッシュ済みのナビゲーションと .wasm は Workbox だけが応答する', () => {
            expect(dispatch(createRequest(`${origin}${basePath}`, { destination: 'document' }))).toHaveBeenCalledTimes(1);
            expect(dispatch(createRequest(`${origin}${basePath}assets/ffmpeg-core.wasm`, { destination: '' }))).toHaveBeenCalledTimes(1);
            expect(handleFetch).not.toHaveBeenCalled();
        });
    });

    it('登録順が逆だと、プリキャッシュ済み画像を eHagaki が custom-emoji として先に処理してしまう', () => {
        // 登録順に依存していることを示す対照。sw.js の順序は下のテストで固定する。
        registerEhagakiListener();
        registerWorkboxRouter();

        const respondWith = dispatch(createRequest(`${origin}${basePath}icons/close.svg`));

        expect(respondWith).toHaveBeenCalledTimes(1);
        expect(handleFetch).toHaveBeenCalledTimes(1);
    });

    it('sw.js は Workbox の fetch リスナーを eHagaki の fetch リスナーより先に登録する', () => {
        // Workbox の既定ルーターは最初の registerRoute() で作られ、そのとき fetch リスナーを登録する。
        // ルート自体は応答時に引かれるので、最初の registerRoute() の位置だけが順序を決める。
        const source = readFileSync(resolve('public/sw.js'), 'utf8');
        const firstWorkboxRoute = source.search(/^registerRoute\(/m);
        const precacheRoute = source.indexOf('registerRoute(new PrecacheRoute(');
        const ehagakiListeners = source.indexOf('registerServiceWorkerEventListeners({');

        expect(firstWorkboxRoute).toBeGreaterThan(-1);
        expect(precacheRoute).toBeGreaterThan(-1);
        expect(ehagakiListeners).toBeGreaterThan(-1);
        expect(firstWorkboxRoute).toBeLessThan(ehagakiListeners);
    });
});
