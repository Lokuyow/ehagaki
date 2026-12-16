export type ServiceWorkerFetchRoute =
    | 'upload'
    | 'profile-image'
    | 'channel-image'
    | 'upload-media-image'
    | 'custom-emoji-image'
    | null;

export interface ResolveServiceWorkerFetchRouteParams {
    request: Pick<Request, 'method' | 'destination'>;
    url: Pick<URL, 'origin'>;
    currentOrigin: string;
    isUploadRequest: (request: Request, url: URL) => boolean;
    isProfileImageRequest: (request: Request, url?: URL) => boolean;
    isChannelImageRequest?: (request: Request, url: URL) => boolean;
    isUploadMediaImageRequest?: (request: Request, url: URL) => boolean;
}

export interface ServiceWorkerFetchRouteMatcherConfig {
    currentOrigin: string | (() => string);
    isUploadRequest: (request: Request, url: URL) => boolean;
    isProfileImageRequest: (request: Request, url?: URL) => boolean;
    isChannelImageRequest?: (request: Request, url: URL) => boolean;
    isUploadMediaImageRequest?: (request: Request, url: URL) => boolean;
}

export interface ResolvedServiceWorkerFetchRoute {
    route: ServiceWorkerFetchRoute;
    url: URL;
}

export function resolveServiceWorkerFetchRoute({
    request,
    url,
    currentOrigin,
    isUploadRequest,
    isProfileImageRequest,
    isChannelImageRequest,
    isUploadMediaImageRequest,
}: ResolveServiceWorkerFetchRouteParams): ServiceWorkerFetchRoute {
    if (url.origin === currentOrigin && isUploadRequest(request as Request, url as URL)) {
        return 'upload';
    }

    if (isUploadMediaImageRequest?.(request as Request, url as URL)) {
        return 'upload-media-image';
    }

    if (isProfileImageRequest(request as Request, url as URL)) {
        return 'profile-image';
    }

    if (isChannelImageRequest?.(request as Request, url as URL)) {
        return 'channel-image';
    }

    if (request.method === 'GET' && request.destination === 'image') {
        return 'custom-emoji-image';
    }

    return null;
}

/**
 * Creates a single-pass fetch route resolver so fetch listeners and fallback
 * callers share one predicate configuration without re-parsing the request URL.
 */
export function createServiceWorkerFetchRouteResolver(
    config: ServiceWorkerFetchRouteMatcherConfig,
): (request: Request, url?: URL) => ResolvedServiceWorkerFetchRoute {
    return (request: Request, url?: URL): ResolvedServiceWorkerFetchRoute => {
        const parsedUrl = url ?? new URL(request.url);
        const currentOrigin = typeof config.currentOrigin === 'function'
            ? config.currentOrigin()
            : config.currentOrigin;
        const route = resolveServiceWorkerFetchRoute({
            request,
            url: parsedUrl,
            currentOrigin,
            isUploadRequest: config.isUploadRequest,
            isProfileImageRequest: config.isProfileImageRequest,
            isChannelImageRequest: config.isChannelImageRequest,
            isUploadMediaImageRequest: config.isUploadMediaImageRequest,
        });
        return { route, url: parsedUrl };
    };
}

export type ServiceWorkerMessageRoute =
    | { kind: 'type'; name: string }
    | { kind: 'action'; name: string }
    | null;

export function resolveServiceWorkerMessageRoute(
    data: { type?: string; action?: string } | null | undefined,
): ServiceWorkerMessageRoute {
    if (!data) {
        return null;
    }

    if (data.type) {
        return { kind: 'type', name: data.type };
    }

    if (data.action) {
        return { kind: 'action', name: data.action };
    }

    return null;
}
