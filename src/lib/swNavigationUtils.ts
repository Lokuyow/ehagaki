/** Precache entry that serves every navigation to the app entry. */
export const APP_SHELL_PRECACHE_URL = 'index.html';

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
    { origin, basePath }: { origin: string; basePath: string },
): boolean {
    return request.method === 'GET'
        && request.mode === 'navigate'
        && url.origin === origin
        && (url.pathname === basePath || url.pathname === `${basePath}${APP_SHELL_PRECACHE_URL}`);
}
