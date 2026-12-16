import { cleanupOutdatedCaches, PrecacheController, PrecacheRoute } from "workbox-precaching";
import { registerRoute } from "workbox-routing";
import { CacheFirst } from "workbox-strategies";
import {
    calculateServiceWorkerBasePath,
    createServiceWorkerCore,
    RUNTIME_LARGE_ASSET_CACHE_NAME,
} from "../src/lib/serviceWorkerCore";
import { createAppShellNavigationRoute } from "../src/lib/swNavigationUtils";
import {
    createActivateEventListener,
    createFetchEventListener,
    createInstallEventListener,
    createMessageEventListener,
    registerServiceWorkerEventListeners,
} from "../src/lib/swListenerUtils";

const precacheController = new PrecacheController();
precacheController.addToCacheList(self.__WB_MANIFEST);
// アプリ入口へのナビゲーションは、クエリ（?shared=true、?content= など）が
// あってもプリキャッシュ済みの index.html を返す。オフライン起動を可能にし、
// 承認前に新しい版のページが読まれる（SW とページの版ずれ）のを防ぐ。
// PrecacheRoute より先に登録し、入口ナビゲーションでは PrecacheRoute の URL 照合を
// 省く。ハンドラーはこの SW の版の index.html に起動時に 1 回だけ束縛する。
const appShellNavigationRoute = createAppShellNavigationRoute({
    precacheController,
    origin: self.location.origin,
    basePath: calculateServiceWorkerBasePath(self.location.pathname),
});
if (appShellNavigationRoute) {
    registerRoute(appShellNavigationRoute.match, appShellNavigationRoute.handler);
}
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
        handleFetch: (event, route, url) => serviceWorkerCore.handleFetch(event, route, url),
        resolveRoute: serviceWorkerCore.resolveFetchRoute,
    }),
    messageListener: createMessageEventListener((event) =>
        serviceWorkerCore.handleMessage(event),
    ),
});
