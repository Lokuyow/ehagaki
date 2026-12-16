import { describe, expect, it, vi } from 'vitest';

import {
    createActivateEventListener,
    createFetchEventListener,
    createInstallEventListener,
    createMessageEventListener,
    registerServiceWorkerEventListeners,
    type ServiceWorkerFetchEventLike,
    type ServiceWorkerFetchHandler,
    type ServiceWorkerLifecycleEventLike,
    type ServiceWorkerMessageEventLike,
} from '../../lib/swListenerUtils';

describe('swListenerUtils', () => {
    it('createInstallEventListener は waitUntil に handler を渡す', () => {
        const waitUntil = vi.fn();

        createInstallEventListener(vi.fn(async () => { }))({
            waitUntil,
        } as ServiceWorkerLifecycleEventLike);

        expect(waitUntil).toHaveBeenCalledTimes(1);
        expect(waitUntil.mock.calls[0][0]).toBeInstanceOf(Promise);
    });

    it('createActivateEventListener は waitUntil に handler を渡す', () => {
        const waitUntil = vi.fn();

        createActivateEventListener(vi.fn(async () => { }))({
            waitUntil,
        } as ServiceWorkerLifecycleEventLike);

        expect(waitUntil).toHaveBeenCalledTimes(1);
    });

    it('createFetchEventListener は route がある時だけ respondWith する', () => {
        const respondWith = vi.fn();
        const handleFetch = vi.fn(async () => new Response(null, { status: 200 }));
        const request = new Request('https://example.com/upload', { method: 'POST' });

        const listener = createFetchEventListener({
            handleFetch,
            currentOrigin: 'https://example.com',
            isUploadRequest: vi.fn(() => true),
            isProfileImageRequest: vi.fn(() => false),
            resolveServiceWorkerFetchRoute: vi.fn(() => 'upload' as const),
        });

        listener({ request, respondWith } as ServiceWorkerFetchEventLike);

        expect(respondWith).toHaveBeenCalledTimes(1);
        expect(handleFetch).toHaveBeenCalledTimes(1);
    });

    it('createFetchEventListener は route が無い時に respondWith しない', () => {
        const respondWith = vi.fn();

        const listener = createFetchEventListener({
            handleFetch: vi.fn(async () => undefined),
            currentOrigin: 'https://example.com',
            isUploadRequest: vi.fn(() => false),
            isProfileImageRequest: vi.fn(() => false),
            resolveServiceWorkerFetchRoute: vi.fn(() => null),
        });

        listener({
            request: new Request('https://example.com/index.html'),
            respondWith,
        } as ServiceWorkerFetchEventLike);

        expect(respondWith).not.toHaveBeenCalled();
    });

    it('registerServiceWorkerEventListeners は 4 種類の listener を登録する', () => {
        const addEventListener = vi.fn<(type: string, listener: EventListenerOrEventListenerObject) => void>();

        registerServiceWorkerEventListeners({
            serviceWorkerGlobal: { addEventListener },
            installListener: vi.fn<EventListener>(),
            activateListener: vi.fn<EventListener>(),
            fetchListener: vi.fn<EventListener>(),
            messageListener: vi.fn<EventListener>(),
        });

        expect(addEventListener).toHaveBeenCalledTimes(4);
        expect(addEventListener).toHaveBeenCalledWith('install', expect.any(Function));
        expect(addEventListener).toHaveBeenCalledWith('activate', expect.any(Function));
        expect(addEventListener).toHaveBeenCalledWith('fetch', expect.any(Function));
        expect(addEventListener).toHaveBeenCalledWith('message', expect.any(Function));
    });

    it('createMessageEventListener は handler を1回実行し、処理全体の Promise を waitUntil へ渡す', async () => {
        let completeHandler: (() => void) | undefined;
        const handlerCompleted = new Promise<void>((resolve) => {
            completeHandler = resolve;
        });
        const handler = vi.fn(() => handlerCompleted);
        const waitUntil = vi.fn();
        const event = {
            data: { type: 'GET_VERSION' },
            waitUntil,
        } as ServiceWorkerMessageEventLike;

        createMessageEventListener(handler)(event);

        expect(handler).toHaveBeenCalledTimes(1);
        expect(handler).toHaveBeenCalledWith(event);
        expect(waitUntil).toHaveBeenCalledTimes(1);

        const messagePromise = waitUntil.mock.calls[0][0] as Promise<void>;
        let settled = false;
        void messagePromise.finally(() => {
            settled = true;
        });

        await Promise.resolve();
        expect(settled).toBe(false);

        completeHandler?.();

        await expect(messagePromise).resolves.toBeUndefined();
        expect(settled).toBe(true);
    });

    it('createMessageEventListener は同期 handler の完了も waitUntil へ渡す', async () => {
        const handler = vi.fn();
        const waitUntil = vi.fn();
        const event = {
            data: { type: 'PING' },
            waitUntil,
        } as ServiceWorkerMessageEventLike;

        createMessageEventListener(handler)(event);

        expect(handler).toHaveBeenCalledTimes(1);
        expect(waitUntil).toHaveBeenCalledTimes(1);
        await expect(waitUntil.mock.calls[0][0]).resolves.toBeUndefined();
    });

    it('createMessageEventListener は同期例外を waitUntil の Promise の reject として扱う', async () => {
        const error = new Error('message handler failed');
        const handler = vi.fn(() => {
            throw error;
        });
        const waitUntil = vi.fn();
        const event = {
            data: { type: 'GET_VERSION' },
            waitUntil,
        } as ServiceWorkerMessageEventLike;

        createMessageEventListener(handler)(event);

        expect(handler).toHaveBeenCalledTimes(1);
        expect(waitUntil).toHaveBeenCalledTimes(1);
        await expect(waitUntil.mock.calls[0][0]).rejects.toBe(error);
    });

    it('createFetchEventListener は解決した route と url を handleFetch へ引き渡す', () => {
        const respondWith = vi.fn();
        const handleFetch = vi.fn<ServiceWorkerFetchHandler>(async () => new Response(null, { status: 200 }));
        const request = new Request('https://example.com/upload', { method: 'POST' });

        const listener = createFetchEventListener({
            handleFetch,
            currentOrigin: 'https://example.com',
            isUploadRequest: vi.fn(() => true),
            isProfileImageRequest: vi.fn(() => false),
            resolveServiceWorkerFetchRoute: vi.fn(() => 'upload' as const),
        });

        const event = { request, respondWith } as ServiceWorkerFetchEventLike;
        listener(event);

        expect(respondWith).toHaveBeenCalledTimes(1);
        expect(handleFetch).toHaveBeenCalledTimes(1);
        expect(handleFetch.mock.calls[0][0]).toBe(event);
        expect(handleFetch.mock.calls[0][1]).toBe('upload');
        expect(handleFetch.mock.calls[0][2]).toBeInstanceOf(URL);
        expect((handleFetch.mock.calls[0][2] as URL).href).toBe('https://example.com/upload');
    });

    it('createFetchEventListener は resolveRoute 指定時も一致時だけ respondWith と handleFetch を行う', () => {
        const respondWith = vi.fn();
        const handleFetch = vi.fn(async () => new Response(null, { status: 200 }));
        const parsedUrl = new URL('https://cdn.example.com/emoji.png');
        const resolveRoute = vi.fn((request: Request) => ({
            route: request.url.endsWith('.png') ? ('custom-emoji-image' as const) : null,
            url: parsedUrl,
        }));

        const listener = createFetchEventListener({
            handleFetch,
            resolveRoute,
        });

        const matchedEvent = {
            request: new Request('https://cdn.example.com/emoji.png'),
            respondWith,
        } as ServiceWorkerFetchEventLike;
        listener(matchedEvent);

        expect(resolveRoute).toHaveBeenCalledTimes(1);
        expect(respondWith).toHaveBeenCalledTimes(1);
        expect(handleFetch).toHaveBeenCalledWith(matchedEvent, 'custom-emoji-image', parsedUrl);

        const unmatchedEvent = {
            request: new Request('https://example.com/index.html'),
            respondWith,
        } as ServiceWorkerFetchEventLike;
        listener(unmatchedEvent);

        expect(resolveRoute).toHaveBeenCalledTimes(2);
        expect(respondWith).toHaveBeenCalledTimes(1);
        expect(handleFetch).toHaveBeenCalledTimes(1);
    });
});
