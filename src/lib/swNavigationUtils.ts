import type { PrecacheController } from 'workbox-precaching';

/** Precache entry that serves every navigation to the app entry. */
export const APP_SHELL_PRECACHE_URL = 'index.html';

export interface AppShellScope {
    /** The Service Worker's own origin. */
    origin: string;
    /** The Service Worker scope path, with a trailing slash (`/` or `/ehagaki/`). */
    basePath: string;
}

type AppShellPrecacheController = Pick<PrecacheController, 'getCacheKeyForURL' | 'createHandlerBoundToURL'>;

/** A Workbox route (`registerRoute(match, handler)`) for app-entry navigations. */
export interface AppShellNavigationRoute {
    match: (options: {
        request: Pick<Request, 'method' | 'mode'>;
        url: Pick<URL, 'origin' | 'pathname'>;
    }) => boolean;
    handler: ReturnType<AppShellPrecacheController['createHandlerBoundToURL']>;
}

/**
 * Whether a request is a navigation to the app entry (`basePath` or
 * `basePath + index.html`), with or without a query string. Such navigations
 * must be answered from the precached app shell so that launches like
 * `?shared=true` or `?content=` work offline and keep the page on the
 * controlling worker's version. Other paths (samples, Web Component files,
 * legacy bridge assets, unknown paths) keep using the network.
 */
export function isAppShellNavigationRequest(
    request: Pick<Request, 'method' | 'mode'>,
    url: Pick<URL, 'origin' | 'pathname'>,
    { origin, basePath }: AppShellScope,
): boolean {
    return request.method === 'GET'
        && request.mode === 'navigate'
        && url.origin === origin
        && (url.pathname === basePath || url.pathname === `${basePath}${APP_SHELL_PRECACHE_URL}`);
}

/**
 * Builds the app-shell navigation route once at Service Worker startup.
 *
 * Register it before `PrecacheRoute`, so app-entry navigations skip
 * `PrecacheRoute`'s URL-variation lookup, which never matches a query string
 * anyway. The handler is bound once: a worker's precache manifest is fixed for
 * its lifetime, so the bound cache key always names that worker's own
 * `index.html` revision. A new version gets a new worker with its own binding.
 *
 * Returns `null` when `index.html` is not precached (e.g. dev mode), leaving
 * navigations to the network.
 */
export function createAppShellNavigationRoute({
    precacheController,
    ...scope
}: AppShellScope & {
    precacheController: AppShellPrecacheController;
}): AppShellNavigationRoute | null {
    if (!precacheController.getCacheKeyForURL(APP_SHELL_PRECACHE_URL)) {
        return null;
    }

    return {
        match: ({ request, url }) => isAppShellNavigationRequest(request, url, scope),
        handler: precacheController.createHandlerBoundToURL(APP_SHELL_PRECACHE_URL),
    };
}
