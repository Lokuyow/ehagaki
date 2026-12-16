import type {
    ResolvedServiceWorkerFetchRoute,
    ServiceWorkerFetchRoute,
} from './swRoutingUtils';

export interface ServiceWorkerLifecycleEventLike {
    waitUntil: (promise: Promise<unknown>) => void;
}

export interface ServiceWorkerFetchEventLike {
    request: Request;
    respondWith: (response: Promise<Response | undefined>) => void;
    waitUntil?: (promise: Promise<unknown>) => void;
}

export interface ServiceWorkerMessageEventLike {
    data?: unknown;
    waitUntil: (promise: Promise<unknown>) => void;
}

export function createInstallEventListener(
    handleInstall: (event: ServiceWorkerLifecycleEventLike) => Promise<void>,
) {
    return (event: ServiceWorkerLifecycleEventLike) => {
        event.waitUntil(handleInstall(event));
    };
}

export function createActivateEventListener(
    handleActivate: (event: ServiceWorkerLifecycleEventLike) => Promise<void>,
) {
    return (event: ServiceWorkerLifecycleEventLike) => {
        event.waitUntil(handleActivate(event));
    };
}

export type ServiceWorkerFetchHandler = (
    event: ServiceWorkerFetchEventLike,
    route?: ServiceWorkerFetchRoute,
    url?: URL,
) => Promise<Response | undefined>;

export interface CreateFetchEventListenerWithResolverOptions {
    handleFetch: ServiceWorkerFetchHandler;
    resolveRoute: (request: Request) => ResolvedServiceWorkerFetchRoute;
}

export interface CreateFetchEventListenerWithRouteFnOptions {
    handleFetch: ServiceWorkerFetchHandler;
    currentOrigin: string;
    isUploadRequest: (request: Request, url: URL) => boolean;
    isProfileImageRequest: (request: Request, url?: URL) => boolean;
    isChannelImageRequest?: (request: Request, url: URL) => boolean;
    isUploadMediaImageRequest?: (request: Request, url: URL) => boolean;
    resolveServiceWorkerFetchRoute: (params: {
        request: Request;
        url: URL;
        currentOrigin: string;
        isUploadRequest: (request: Request, url: URL) => boolean;
        isProfileImageRequest: (request: Request, url?: URL) => boolean;
        isChannelImageRequest?: (request: Request, url: URL) => boolean;
        isUploadMediaImageRequest?: (request: Request, url: URL) => boolean;
    }) => ServiceWorkerFetchRoute;
}

/**
 * Builds the Service Worker fetch listener and forwards the resolved route and
 * parsed URL to `handleFetch` so handled requests do not resolve routes twice.
 */
export function createFetchEventListener(
    options: CreateFetchEventListenerWithResolverOptions | CreateFetchEventListenerWithRouteFnOptions,
) {
    const { handleFetch } = options;

    if ('resolveRoute' in options) {
        const { resolveRoute } = options;
        return (event: ServiceWorkerFetchEventLike) => {
            const { route, url } = resolveRoute(event.request);
            if (route) {
                event.respondWith(handleFetch(event, route, url));
            }
        };
    }

    const {
        currentOrigin,
        isUploadRequest,
        isProfileImageRequest,
        isChannelImageRequest,
        isUploadMediaImageRequest,
        resolveServiceWorkerFetchRoute,
    } = options;

    return (event: ServiceWorkerFetchEventLike) => {
        const url = new URL(event.request.url);
        const route = resolveServiceWorkerFetchRoute({
            request: event.request,
            url,
            currentOrigin,
            isUploadRequest,
            isProfileImageRequest,
            isChannelImageRequest,
            isUploadMediaImageRequest,
        });

        if (route) {
            event.respondWith(handleFetch(event, route, url));
        }
    };
}

export function createMessageEventListener(
    handleMessage: (event: ServiceWorkerMessageEventLike) => Promise<void> | void,
) {
    return (event: ServiceWorkerMessageEventLike) => {
        let messagePromise: Promise<void>;

        try {
            messagePromise = Promise.resolve(handleMessage(event));
        } catch (error) {
            messagePromise = Promise.reject(error);
        }

        event.waitUntil(messagePromise);
    };
}

export function registerServiceWorkerEventListeners({
    serviceWorkerGlobal,
    installListener,
    activateListener,
    fetchListener,
    messageListener,
}: {
    serviceWorkerGlobal: {
        addEventListener: (type: string, listener: EventListenerOrEventListenerObject) => void;
    };
    installListener: EventListenerOrEventListenerObject;
    activateListener: EventListenerOrEventListenerObject;
    fetchListener: EventListenerOrEventListenerObject;
    messageListener: EventListenerOrEventListenerObject;
}) {
    serviceWorkerGlobal.addEventListener('install', installListener);
    serviceWorkerGlobal.addEventListener('activate', activateListener);
    serviceWorkerGlobal.addEventListener('fetch', fetchListener);
    serviceWorkerGlobal.addEventListener('message', messageListener);
}
