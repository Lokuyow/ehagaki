import { describe, expect, it, vi } from 'vitest';

import {
    createServiceWorkerFetchRouteResolver,
    resolveServiceWorkerFetchRoute,
    resolveServiceWorkerMessageRoute,
} from '../../lib/swRoutingUtils';

describe('swRoutingUtils', () => {
    it('dispatches uploaded media images before the generic image route', () => {
        expect(resolveServiceWorkerFetchRoute({
            request: { method: 'GET', destination: 'image' } as Request,
            url: new URL('https://example.com/__ehagaki-image/upload-media'),
            currentOrigin: 'https://example.com', isUploadRequest: () => false,
            isProfileImageRequest: () => false, isUploadMediaImageRequest: () => true,
        })).toBe('upload-media-image');
    });
    it('resolveServiceWorkerFetchRoute は upload を優先する', () => {
        const result = resolveServiceWorkerFetchRoute({
            request: { method: 'POST', destination: '' } as Request,
            url: new URL('https://example.com/upload'),
            currentOrigin: 'https://example.com',
            isUploadRequest: vi.fn(() => true),
            isProfileImageRequest: vi.fn(() => false),
        });

        expect(result).toBe('upload');
    });

    it('resolveServiceWorkerFetchRoute は外部 origin の upload を除外し profile image を返せる', () => {
        const result = resolveServiceWorkerFetchRoute({
            request: { method: 'POST', destination: '' } as Request,
            url: new URL('https://cdn.example.com/image.jpg?profile=true'),
            currentOrigin: 'https://example.com',
            isUploadRequest: vi.fn(() => true),
            isProfileImageRequest: vi.fn(() => true),
        });

        expect(result).toBe('profile-image');
    });

    it('resolveServiceWorkerFetchRoute は通常画像を custom emoji として扱う', () => {
        const result = resolveServiceWorkerFetchRoute({
            request: { method: 'GET', destination: 'image' } as Request,
            url: new URL('https://cdn.example.com/emoji.png'),
            currentOrigin: 'https://example.com',
            isUploadRequest: vi.fn(() => false),
            isProfileImageRequest: vi.fn(() => false),
        });

        expect(result).toBe('custom-emoji-image');
    });

    it('resolveServiceWorkerFetchRoute はchannel proxyをcustom emojiより先に扱う', () => {
        const result = resolveServiceWorkerFetchRoute({
            request: new Request('https://example.com/ehagaki/__ehagaki-image/channel'),
            url: new URL('https://example.com/ehagaki/__ehagaki-image/channel'),
            currentOrigin: 'https://example.com',
            isUploadRequest: () => false,
            isProfileImageRequest: () => false,
            isChannelImageRequest: () => true,
        });

        expect(result).toBe('channel-image');
    });

    it('resolveServiceWorkerMessageRoute は type を action より優先する', () => {
        expect(
            resolveServiceWorkerMessageRoute({
                type: 'GET_VERSION',
                action: 'clearProfileCache',
            }),
        ).toEqual({ kind: 'type', name: 'GET_VERSION' });
    });

    it('resolveServiceWorkerMessageRoute は action だけの時に action route を返す', () => {
        expect(
            resolveServiceWorkerMessageRoute({
                action: 'getSharedMedia',
            }),
        ).toEqual({ kind: 'action', name: 'getSharedMedia' });
    });

    it('resolveServiceWorkerFetchRoute は解析済み url を isProfileImageRequest へ引き渡す', () => {
        const parsedUrl = new URL('https://example.com/avatar.png?profile=true');
        const isProfileImageRequest = vi.fn((_request: Request, url?: URL) => url?.searchParams.get('profile') === 'true');

        const route = resolveServiceWorkerFetchRoute({
            request: new Request(parsedUrl.toString()),
            url: parsedUrl,
            currentOrigin: 'https://example.com',
            isUploadRequest: () => false,
            isProfileImageRequest,
        });

        expect(route).toBe('profile-image');
        expect(isProfileImageRequest).toHaveBeenCalledTimes(1);
        expect(isProfileImageRequest.mock.calls[0][1]).toBe(parsedUrl);
    });

    it('createServiceWorkerFetchRouteResolver は 1 回の URL 解析で route と url を返し優先順位を保つ', () => {

        const isProfileImageRequest = vi.fn(
            (request: Request, url?: URL) => request.method === 'GET' && url?.searchParams.get('profile') === 'true',
        );
        const resolveRoute = createServiceWorkerFetchRouteResolver({
            currentOrigin: 'https://example.com',
            isUploadRequest: (request, url) => request.method === 'POST' && url.pathname.endsWith('/upload'),
            isProfileImageRequest,
            isUploadMediaImageRequest: (request, url) =>
                request.method === 'GET' && url.pathname === '/__ehagaki-image/upload-media',
            isChannelImageRequest: (request, url) =>
                request.method === 'GET' && url.pathname === '/__ehagaki-image/channel',
        });

        const profileReq = new Request('https://example.com/icon.svg?profile=true');
        const profileRes = resolveRoute(profileReq);
        expect(profileRes.route).toBe('profile-image');
        expect(profileRes.url.pathname).toBe('/icon.svg');
        expect(isProfileImageRequest.mock.calls[0][1]).toBe(profileRes.url);

        const uploadRes = resolveRoute(new Request('https://example.com/upload', { method: 'POST' }));
        expect(uploadRes.route).toBe('upload');

        // 外部オリジンの POST は upload にしない（同一オリジン条件を保つ）
        const crossOriginUpload = resolveRoute(new Request('https://cdn.example.com/upload', { method: 'POST' }));
        expect(crossOriginUpload.route).toBeNull();

        const apiRes = resolveRoute(new Request('https://example.com/api/data'));
        expect(apiRes.route).toBeNull();
    });
});
