import type {
    ResolvedServiceWorkerFetchRoute,
    ServiceWorkerFetchRouteName,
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
    route: ServiceWorkerFetchRouteName,
    url: URL,
) => Promise<Response | undefined>;

/**
 * Builds the Service Worker fetch listener. The route is resolved once here and
 * passed to `handleFetch` with the parsed URL, so the handler never re-resolves
 * it and always dispatches the route this listener decided to respond to.
 */
export function createFetchEventListener({
    handleFetch,
    resolveRoute,
}: {
    handleFetch: ServiceWorkerFetchHandler;
    resolveRoute: (request: Request) => ResolvedServiceWorkerFetchRoute;
}) {
    return (event: ServiceWorkerFetchEventLike) => {
        const { route, url } = resolveRoute(event.request);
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
