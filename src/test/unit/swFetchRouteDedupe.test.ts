import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { dispatchServiceWorkerFetchRoute } from '../../lib/swFetchDispatchUtils';
import { createFetchEventListener, type ServiceWorkerFetchEventLike } from '../../lib/swListenerUtils';
import {
    createServiceWorkerFetchRouteResolver,
    type ResolvedServiceWorkerFetchRoute,
    type ServiceWorkerFetchRoute,
} from '../../lib/swRoutingUtils';
import { isChannelImageProxyUrl } from '../../lib/swChannelImageCacheUtils';
import { isUploadMediaImageProxyUrl } from '../../lib/uploadMediaImageUrl';

const origin = 'https://example.com';
const basePath = '/ehagaki/';

function createRequest(url: string, { method = 'GET', destination = 'image' } = {}) {
    const request = new Request(url, method === 'POST' ? { method, body: new FormData() } : { method });
    Object.defineProperty(request, 'destination', { value: destination });
    return request;
}

describe('SW fetch route deduplication (Step 2)', () => {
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
            currentOrigin: () => origin,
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

        async function handleFetch(
            event: ServiceWorkerFetchEventLike,
            resolvedRoute?: ServiceWorkerFetchRoute,
            resolvedUrl?: URL,
        ) {
            const { route }: ResolvedServiceWorkerFetchRoute = resolvedRoute !== undefined
                ? { route: resolvedRoute, url: resolvedUrl ?? new URL(event.request.url) }
                : resolveFetchRoute(event.request);

            return await dispatchServiceWorkerFetchRoute({
                route,
                uploadHandler: async () => { dispatchCounts.upload += 1; return new Response('upload'); },
                uploadMediaImageHandler: async () => { dispatchCounts.uploadMediaImage += 1; return new Response('upload-media'); },
                profileImageHandler: async () => { dispatchCounts.profileImage += 1; return new Response('profile'); },
                channelImageHandler: async () => { dispatchCounts.channelImage += 1; return new Response('channel'); },
                customEmojiImageHandler: async () => { dispatchCounts.customEmojiImage += 1; return new Response('emoji'); },
            });
        }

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

        // Direct 1-arg fallback handleFetch(event) without pre-resolved route still resolves once.
        const directRequest = createRequest('https://cdn.example.com/fallback.png');
        resolveFetchRoute.mockClear();
        urlParseCount = 0;
        const directRes = await handleFetch({
            request: directRequest,
            respondWith: vi.fn(),
        });
        expect(await directRes?.text()).toBe('emoji');
        expect(resolveFetchRoute).toHaveBeenCalledTimes(1);
        expect(urlParseCount).toBe(1);
    });

    it('public/sw.js defines fetch route predicates once and forwards resolved route into handleFetch', () => {
        const source = readFileSync(resolve('public/sw.js'), 'utf8');

        // Single shared route resolver definition, zero duplicated proxy predicate lambdas
        expect(source.match(/createServiceWorkerFetchRouteResolver\(/g)).toHaveLength(1);
        expect(source.match(/isUploadMediaImageProxyUrl\(/g)).toHaveLength(1);
        expect(source.match(/isChannelImageProxyUrl\(/g)).toHaveLength(1);

        // No direct resolveServiceWorkerFetchRoute calls left in sw.js (uses shared resolver)
        expect(source).not.toContain('resolveServiceWorkerFetchRoute(');

        // Listener forwards resolved route & url to handleFetch while Workbox remains registered first
        expect(source).toContain('handleFetch: (event, route, url) => serviceWorkerCore.handleFetch(event, route, url)');
        expect(source).toContain('resolveRoute: resolveFetchRoute');
        expect(source.search(/^registerRoute\(/m)).toBeLessThan(source.indexOf('registerServiceWorkerEventListeners({'));
    });
});
