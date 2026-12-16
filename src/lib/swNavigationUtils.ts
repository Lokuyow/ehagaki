/** Precache entry that serves every navigation to the app entry. */
export const APP_SHELL_PRECACHE_URL = 'index.html';

export interface AppShellNavigationOriginConfig {
    origin: string;
    basePath: string;
}

export interface AppShellPrecacheController<TOptions = unknown, TResponse = Response> {
    getCacheKeyForURL: (url: string) => string | undefined;
    createHandlerBoundToURL: (url: string) => (options: TOptions) => Promise<TResponse>;
}

export interface AppShellNavigationRoute<TOptions = unknown, TResponse = Response> {
    match: (context: {
        request: Pick<Request, 'method' | 'mode'>;
        url: Pick<URL, 'origin' | 'pathname'>;
    }) => boolean;
    handler: (options: TOptions) => Promise<TResponse>;
}

function matchesAppShellNavigationPath(
    request: Pick<Request, 'method' | 'mode'>,
    url: Pick<URL, 'origin' | 'pathname'>,
    origin: string,
    basePath: string,
    appShellIndexPath: string,
): boolean {
    return request.method === 'GET'
        && request.mode === 'navigate'
        && url.origin === origin
        && (url.pathname === basePath || url.pathname === appShellIndexPath);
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
    { origin, basePath }: AppShellNavigationOriginConfig,
): boolean {
    return matchesAppShellNavigationPath(
        request,
        url,
        origin,
        basePath,
        `${basePath}${APP_SHELL_PRECACHE_URL}`,
    );
}

/**
 * Builds the app-shell navigation route once at Service Worker startup,
 * binding the precache handler for `index.html` up front so individual
 * navigations avoid repeating `getCacheKeyForURL()` / `createHandlerBoundToURL()`.
 * Returns `null` when `index.html` is not in the precache manifest (e.g. dev mode).
 */
export function createAppShellNavigationRoute<TOptions = unknown, TResponse = Response>({
    precacheController,
    origin,
    basePath,
}: AppShellNavigationOriginConfig & {
    precacheController: AppShellPrecacheController<TOptions, TResponse>;
}): AppShellNavigationRoute<TOptions, TResponse> | null {
    if (!precacheController.getCacheKeyForURL(APP_SHELL_PRECACHE_URL)) {
        return null;
    }

    const appShellIndexPath = `${basePath}${APP_SHELL_PRECACHE_URL}`;
    const handler = precacheController.createHandlerBoundToURL(APP_SHELL_PRECACHE_URL);

    return {
        match: ({ request, url }) =>
            matchesAppShellNavigationPath(request, url, origin, basePath, appShellIndexPath),
        handler,
    };
}
