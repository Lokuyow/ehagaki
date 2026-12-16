import { cleanupOutdatedCaches, PrecacheController, PrecacheRoute } from "workbox-precaching";
import { registerRoute } from "workbox-routing";
import { CacheFirst } from "workbox-strategies";
import {
    createServiceWorkerCore,
    RUNTIME_LARGE_ASSET_CACHE_NAME,
} from "../src/lib/serviceWorkerCore";
import {
    createActivateEventListener,
    createFetchEventListener,
    createInstallEventListener,
    createMessageEventListener,
    registerServiceWorkerEventListeners,
} from "../src/lib/swListenerUtils";
import { resolveServiceWorkerFetchRoute } from "../src/lib/swRoutingUtils";

const precacheController = new PrecacheController();
precacheController.addToCacheList(self.__WB_MANIFEST);
registerRoute(new PrecacheRoute(precacheController));
cleanupOutdatedCaches();

registerRoute(
    ({ request, url }) =>
        request.method === 'GET' &&
        url.origin === self.location.origin &&
        url.pathname.endsWith('.wasm'),
    new CacheFirst({
        cacheName: RUNTIME_LARGE_ASSET_CACHE_NAME
    })
);

const serviceWorkerCore = createServiceWorkerCore({
    caches: self.caches,
    indexedDB: self.indexedDB,
    clients: self.clients,
    fetch: self.fetch.bind(self),
    console: self.console,
    location: self.location,
    navigator: self.navigator,
    setTimeout: self.setTimeout.bind(self),
    skipWaiting: () => self.skipWaiting(),
    precacheController,
});

registerServiceWorkerEventListeners({
    serviceWorkerGlobal: self,
    installListener: createInstallEventListener((event) =>
        serviceWorkerCore.handleInstall(event),
    ),
    activateListener: createActivateEventListener((event) =>
        serviceWorkerCore.handleActivate(event),
    ),
    fetchListener: createFetchEventListener({
        handleFetch: (event) => serviceWorkerCore.handleFetch(event),
        currentOrigin: self.location.origin,
        ...serviceWorkerCore.fetchRouteMatchers,
        resolveServiceWorkerFetchRoute,
    }),
    messageListener: createMessageEventListener((event) =>
        serviceWorkerCore.handleMessage(event),
    ),
});
