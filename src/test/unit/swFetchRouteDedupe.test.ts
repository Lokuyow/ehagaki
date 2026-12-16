import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { dispatchServiceWorkerFetchRoute } from '../../lib/swFetchDispatchUtils';
import { createFetchEventListener, type ServiceWorkerFetchHandler } from '../../lib/swListenerUtils';
import { createServiceWorkerFetchRouteResolver } from '../../lib/swRoutingUtils';
import { isChannelImageProxyUrl } from '../../lib/swChannelImageCacheUtils';
import { isUploadMediaImageProxyUrl } from '../../lib/uploadMediaImageUrl';

const origin = 'https://example.com';
const basePath = '/ehagaki/';

function createRequest(url: string, { method = 'GET', destination = 'image' } = {}) {
    const request = new Request(url, method === 'POST' ? { method, body: new FormData() } : { method });
    Object.defineProperty(request, 'destination', { value: destination });
    return request;
}

describe('SW fetch のルート判定を 1 回にまとめる', () => {
    afterEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it('resolves route, evaluates predicates, and parses URL only once per handled fetch across all routes', async () => {
        const isUploadRequest = vi.fn(
            (request: Request, url: URL) =>
                request.method === 'POST' && (url.pathname.endsWith('/upload') || url.pathname.includes('/upload')),
        );
        const isProfileImageRequest = vi.fn(
            (request: Request, url?: URL) =>
                request.method === 'GET' && (url ?? new URL(request.url)).searchParams.get('profile') === 'true',
        );
        const isUploadMediaImageRequest = vi.fn(
            (request: Request, url: URL) =>
                request.method === 'GET' && request.destination === 'image'
                && isUploadMediaImageProxyUrl(url, origin, basePath),
        );
        const isChannelImageRequest = vi.fn(
            (request: Request, url: URL) =>
                request.method === 'GET' && isChannelImageProxyUrl(url, origin, basePath),
        );

        const resolveFetchRoute = vi.fn(createServiceWorkerFetchRouteResolver({
            currentOrigin: origin,
            isUploadRequest,
            isProfileImageRequest,
            isUploadMediaImageRequest,
            isChannelImageRequest,
        }));

        const dispatchCounts = {
            upload: 0,
            uploadMediaImage: 0,
            profileImage: 0,
            channelImage: 0,
            customEmojiImage: 0,
        };

        // serviceWorkerCore.ts の handleFetch と同じく、受け取ったルートだけで振り分ける。
        const handleFetch = vi.fn<ServiceWorkerFetchHandler>(async (_event, route) =>
            await dispatchServiceWorkerFetchRoute({
                route,
                uploadHandler: async () => { dispatchCounts.upload += 1; return new Response('upload'); },
                uploadMediaImageHandler: async () => { dispatchCounts.uploadMediaImage += 1; return new Response('upload-media'); },
                profileImageHandler: async () => { dispatchCounts.profileImage += 1; return new Response('profile'); },
                channelImageHandler: async () => { dispatchCounts.channelImage += 1; return new Response('channel'); },
                customEmojiImageHandler: async () => { dispatchCounts.customEmojiImage += 1; return new Response('emoji'); },
            }));

        const listener = createFetchEventListener({
            handleFetch,
            resolveRoute: resolveFetchRoute,
        });

        const cases = [
            { req: createRequest(`${origin}${basePath}upload`, { method: 'POST', destination: '' }), expectedPredicates: { upload: 1, uploadMedia: 0, profile: 0, channel: 0 } },
            { req: createRequest(`${origin}${basePath}__ehagaki-image/upload-media?url=https://cdn.example.com/a.png`), expectedPredicates: { upload: 1, uploadMedia: 1, profile: 0, channel: 0 } },
            { req: createRequest(`${origin}${basePath}icons/close.svg?profile=true`), expectedPredicates: { upload: 1, uploadMedia: 1, profile: 1, channel: 0 } },
            { req: createRequest(`${origin}${basePath}__ehagaki-image/channel?url=https://cdn.example.com/c.png`, { destination: '' }), expectedPredicates: { upload: 1, uploadMedia: 1, profile: 1, channel: 1 } },
            { req: createRequest('https://cdn.example.com/emoji.png'), expectedPredicates: { upload: 0, uploadMedia: 1, profile: 1, channel: 1 } },
        ];

        const NativeURL = globalThis.URL;
        let urlParseCount = 0;
        const CountingURL = new Proxy(NativeURL, {
            construct(target, args, newTarget) {
                urlParseCount += 1;
                return Reflect.construct(target, args, newTarget);
            },
        });
        vi.stubGlobal('URL', CountingURL);

        for (const testCase of cases) {
            resolveFetchRoute.mockClear();
            isUploadRequest.mockClear();
            isUploadMediaImageRequest.mockClear();
            isProfileImageRequest.mockClear();
            isChannelImageRequest.mockClear();
            urlParseCount = 0;

            let responded = false;
            const responses: Array<Promise<Response | undefined>> = [];
            const respondWith = vi.fn((promise: Promise<Response | undefined>) => {
                if (responded) {
                    throw new DOMException('respondWith already called', 'InvalidStateError');
                }
                responded = true;
                responses.push(promise);
            });

            listener({ request: testCase.req, respondWith });
            await Promise.all(responses);

            expect(respondWith).toHaveBeenCalledTimes(1);
            expect(resolveFetchRoute).toHaveBeenCalledTimes(1);
            expect(urlParseCount).toBe(1);
            // handleFetch は、リスナーが判定したルートと解析済み URL をそのまま受け取る。
            const resolved = resolveFetchRoute.mock.results[0].value;
            expect(handleFetch).toHaveBeenLastCalledWith(expect.anything(), resolved.route, resolved.url);
            expect(isUploadRequest).toHaveBeenCalledTimes(testCase.expectedPredicates.upload);
            expect(isUploadMediaImageRequest).toHaveBeenCalledTimes(testCase.expectedPredicates.uploadMedia);
            expect(isProfileImageRequest).toHaveBeenCalledTimes(testCase.expectedPredicates.profile);
            expect(isChannelImageRequest).toHaveBeenCalledTimes(testCase.expectedPredicates.channel);
        }

        expect(dispatchCounts).toEqual({
            upload: 1,
            uploadMediaImage: 1,
            profileImage: 1,
            channelImage: 1,
            customEmojiImage: 1,
        });
    });

    it('ルートの述語は serviceWorkerCore.ts の 1 か所で定義し、handleFetch でルートを判定し直さない', () => {
        const entry = readFileSync(resolve('public/sw.js'), 'utf8');
        const core = readFileSync(resolve('src/lib/serviceWorkerCore.ts'), 'utf8');
        const handleFetchStart = core.indexOf('async function handleFetch(');
        const handleFetchBody = core.slice(handleFetchStart, core.indexOf('\n    }', handleFetchStart));

        expect(core.match(/createServiceWorkerFetchRouteResolver\(/g)).toHaveLength(1);
        expect(core.match(/isUploadMediaImageProxyUrl\(/g)).toHaveLength(1);
        expect(core.match(/isChannelImageProxyUrl\(/g)).toHaveLength(1);
        for (const source of [entry, core]) {
            expect(source).not.toContain('resolveServiceWorkerFetchRoute(');
        }
        // 入口は述語を持たず、中核の解決器をリスナーに渡すだけにする。
        expect(entry).not.toMatch(/isUploadMediaImageProxyUrl|isChannelImageProxyUrl/);
        expect(entry).toContain('resolveRoute: serviceWorkerCore.resolveFetchRoute');
        expect(handleFetchStart).toBeGreaterThan(-1);
        expect(handleFetchBody).not.toMatch(/resolveFetchRoute|new URL\(/);
    });
});
