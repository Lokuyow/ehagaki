import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { PrecacheController, PrecacheRoute } from "workbox-precaching";
import { Route, Router } from "workbox-routing";
import { loadFixedLegacyBridgeManifest } from "../../../scripts/fixedLegacyBridge";
import {
    APP_SHELL_PRECACHE_URL,
    createAppShellNavigationRoute,
    isAppShellNavigationRequest,
} from "../../lib/swNavigationUtils";
import { createServiceWorkerRedirectResponse } from "../../lib/swUtilities";
import { createSharedClientUrl } from "../../lib/swClientUtils";

const origin = "https://example.test";
const basePaths = ["/", "/ehagaki/"] as const;
const navigate = { method: "GET", mode: "navigate" } as const;

function matches(
    href: string,
    basePath: string,
    request: Pick<Request, "method" | "mode"> = navigate,
): boolean {
    return isAppShellNavigationRequest(request, new URL(href, origin), { origin, basePath });
}

// Query-carrying launches that must open offline and on the controlling worker's version.
const appEntryQueries = [
    "",
    "?shared=true",
    "?shared=true&error=processing-error",
    "?content=test",
    "?content=%E3%81%82%0A%23tag",
    "?reply=nevent1abc",
    "?quote=nevent1abc",
    "?reply=nevent1abc&content=hi",
    "?channel=note1abc&channelRelays=wss%3A%2F%2Frelay.example&channelName=x",
    "?embedTheme=dark&embedLocale=en&defaultImageQuality=high",
    "?utm_source=a&fbclid=b",
    "?",
    "#fragment",
    "?content=test#fragment",
];

// Pages and files that are not the app shell: they stay on the network.
const nonAppPaths = [
    "playground/",
    "playground",
    "playground/index.html",
    "playground/iframe.html",
    "playground/full.html",
    "playground/lite.html",
    "embed-parent-client-example.html",
    "web-component-parent-client-example.html",
    "host-owned-composer-lite-example.html",
    "web-component/",
    "web-component",
    "web-component/ehagaki-composer.js",
    "assets/app.js",
    ...loadFixedLegacyBridgeManifest().assets.map((asset) => asset.path),
    "sw.js",
    "manifest.webmanifest",
    "settings",
    "unknown/index.html",
    "index.htm",
    "index.html/extra",
];

describe("isAppShellNavigationRequest", () => {
    for (const basePath of basePaths) {
        describe(`basePath ${basePath}`, () => {
            it.each(appEntryQueries)("アプリ入口へのナビゲーション（%s）を対象にする", (query) => {
                expect(matches(`${basePath}${query}`, basePath)).toBe(true);
                expect(matches(`${basePath}${APP_SHELL_PRECACHE_URL}${query}`, basePath)).toBe(true);
            });

            it.each(nonAppPaths)("プリキャッシュ対象外・アプリ以外のパス %s は対象外", (path) => {
                expect(matches(`${basePath}${path}`, basePath)).toBe(false);
                expect(matches(`${basePath}${path}?content=test`, basePath)).toBe(false);
            });

            it("共有ターゲットの 303 転送先と新規ウィンドウ URL を対象にする", () => {
                const redirect = createServiceWorkerRedirectResponse({
                    path: basePath,
                    error: "processing-error",
                    location: { origin },
                });
                expect(matches(redirect.headers.get("Location")!, basePath)).toBe(true);
                expect(matches(createSharedClientUrl(basePath, origin), basePath)).toBe(true);
            });

            it("ナビゲーション以外の要求・GET 以外・別オリジンは対象外", () => {
                const href = `${basePath}?content=test`;
                for (const mode of ["cors", "no-cors", "same-origin"] as const) {
                    expect(matches(href, basePath, { method: "GET", mode })).toBe(false);
                }
                expect(matches(`${basePath}upload`, basePath, { method: "POST", mode: "navigate" })).toBe(false);
                expect(matches(href, basePath, { method: "POST", mode: "navigate" })).toBe(false);
                expect(isAppShellNavigationRequest(
                    navigate,
                    new URL(href, "https://other.test"),
                    { origin, basePath },
                )).toBe(false);
            });
        });
    }

    it("ベースパスの外にあるパスは対象外", () => {
        expect(matches("/?content=test", "/ehagaki/")).toBe(false);
        expect(matches("/ehagaki?content=test", "/ehagaki/")).toBe(false);
        expect(matches("/index.html", "/ehagaki/")).toBe(false);
        expect(matches("/other/", "/ehagaki/")).toBe(false);
    });
});

describe("app shell navigation and vercel.json rewrites", () => {
    const config = JSON.parse(readFileSync(resolve("vercel.json"), "utf8")) as {
        rewrites: Array<{ source: string; destination: string }>;
    };
    const [rewrite] = config.rewrites;
    const fallback = new RegExp(`^${rewrite.source}$`);

    it("SW が index.html を返すパスは、Vercel でも index.html に書き換えられるパスに限る", () => {
        expect(rewrite.destination).toBe(`/${APP_SHELL_PRECACHE_URL}`);
        for (const path of ["/", `/${APP_SHELL_PRECACHE_URL}`]) {
            expect(matches(path, "/")).toBe(true);
            expect(fallback.test(path)).toBe(true);
        }
    });

    it("Vercel の SPA fallback から除外したパスは SW でも対象外", () => {
        const excluded = rewrite.source.match(/^\/\(\(\?!(.*)\)\.\*\)$/)?.[1];
        expect(excluded).toBeDefined();
        // Split only on top-level alternation; `(?:/|$)` stays in one alternative.
        const alternatives = excluded!.split(/\|(?![^(]*\))/);
        const samples = alternatives.flatMap((alternative) => {
            const literal = alternative.replace(/\(\?:\/\|\$\)$/, "").replace(/\$$/, "").replace(/\\\./g, ".");
            expect(literal).toMatch(/^[\w./-]+$/);
            return alternative.endsWith("(?:/|$)") ? [literal, `${literal}/`, `${literal}/x.js`]
                : literal.endsWith("/") ? [literal, `${literal}x.js`] : [literal];
        });
        expect(samples.length).toBeGreaterThan(0);
        for (const sample of samples) {
            const path = `/${sample}`;
            expect(fallback.test(path), path).toBe(false);
            expect(matches(path, "/"), path).toBe(false);
            expect(matches(`/ehagaki${path}`, "/ehagaki/"), path).toBe(false);
        }
    });
});

describe("createAppShellNavigationRoute", () => {
    // Workbox resolves precache URLs against `location`, as it would against sw.js.
    function withServiceWorkerLocation<T>(basePath: string, run: () => T): T {
        const previousHref = window.location.href;
        window.history.replaceState(null, "", `${basePath}sw.js`);
        try {
            return run();
        } finally {
            window.history.replaceState(null, "", previousHref);
        }
    }

    function createPrecacheController(htmlRevision: string | null) {
        const precacheController = new PrecacheController();
        precacheController.addToCacheList([
            ...(htmlRevision ? [{ url: APP_SHELL_PRECACHE_URL, revision: htmlRevision }] : []),
            { url: "manifest.webmanifest", revision: "rev-manifest" },
            { url: "assets/app-bridge-AbCd0001.js", revision: null },
        ]);
        const strategyHandle = vi
            .spyOn(precacheController.strategy, "handle")
            .mockImplementation(async () => new Response("precached"));
        return { precacheController, strategyHandle };
    }

    function findRoute(router: Router, href: string, request: Pick<Request, "method" | "mode">) {
        const url = new URL(href);
        return router.findMatchingRoute({
            url,
            sameOrigin: url.origin === window.location.origin,
            request: { ...request, url: url.href } as unknown as Request,
            event: {} as ExtendableEvent,
        }).route;
    }

    it("index.html がプリキャッシュに無い場合は null を返しハンドラーを生成しない", () => {
        const getCacheKeyForURL = vi.fn(() => undefined);
        const createHandlerBoundToURL = vi.fn();

        const route = createAppShellNavigationRoute({
            precacheController: { getCacheKeyForURL, createHandlerBoundToURL },
            origin,
            basePath: "/",
        });

        expect(route).toBeNull();
        expect(getCacheKeyForURL).toHaveBeenCalledWith(APP_SHELL_PRECACHE_URL);
        expect(createHandlerBoundToURL).not.toHaveBeenCalled();
    });

    it("起動時に1度だけハンドラーを束縛し、クエリ付きナビゲーションごとに再生成・再検索しない", async () => {
        const innerHandler = vi.fn(async () => new Response("app-shell"));
        const getCacheKeyForURL = vi.fn(() => `${origin}/ehagaki/${APP_SHELL_PRECACHE_URL}?__WB_REVISION__=rev1`);
        const createHandlerBoundToURL = vi.fn(() => innerHandler);

        const route = createAppShellNavigationRoute({
            precacheController: { getCacheKeyForURL, createHandlerBoundToURL },
            origin,
            basePath: "/ehagaki/",
        });
        expect(route).not.toBeNull();

        const iterations = 100;
        for (let i = 0; i < iterations; i++) {
            const url = new URL(`/ehagaki/?content=msg-${i}`, origin);
            expect(route!.match({ request: navigate, url })).toBe(true);
            const response = await route!.handler({
                request: new Request(url.href),
                url,
                event: {} as ExtendableEvent,
            });
            expect(await response.text()).toBe("app-shell");
        }

        expect(getCacheKeyForURL).toHaveBeenCalledTimes(1);
        expect(createHandlerBoundToURL).toHaveBeenCalledTimes(1);
        expect(innerHandler).toHaveBeenCalledTimes(iterations);
    });

    for (const basePath of basePaths) {
        it(`${basePath}: 束縛したハンドラーは、その SW の版の index.html のキャッシュキーで応答する`, async () => {
            // v1 と v2 は別の SW として評価され、それぞれ自分のマニフェストに束縛される。
            const previousHref = window.location.href;
            window.history.replaceState(null, "", `${basePath}sw.js`);
            // In a worker, `new Request('index.html')` resolves against sw.js; Node's does not.
            const NativeRequest = globalThis.Request;
            vi.stubGlobal("Request", class extends NativeRequest {
                constructor(input: RequestInfo | URL, init?: RequestInit) {
                    super(typeof input === "string" ? new URL(input, window.location.href).href : input, init);
                }
            });
            try {
                const scope = `${window.location.origin}${basePath}`;
                for (const revision of ["v1-html", "v2-html"]) {
                    const { precacheController, strategyHandle } = createPrecacheController(revision);
                    const route = createAppShellNavigationRoute({
                        precacheController,
                        origin: window.location.origin,
                        basePath,
                    })!;
                    const url = new URL(`${scope}?content=version`);
                    await route.handler({ request: new Request(url.href), url, event: {} as ExtendableEvent });
                    const [options] = strategyHandle.mock.calls[0] as unknown as [
                        { request: Request; params: { cacheKey: string } },
                    ];
                    expect(options.request.url).toBe(`${scope}${APP_SHELL_PRECACHE_URL}`);
                    expect(options.params.cacheKey).toBe(`${scope}${APP_SHELL_PRECACHE_URL}?__WB_REVISION__=${revision}`);
                }
            } finally {
                vi.unstubAllGlobals();
                window.history.replaceState(null, "", previousHref);
            }
        });

        it(`${basePath}: PrecacheRoute より先に登録すると入口ナビゲーションだけを受け持ち、ほかの要求は従来どおり処理される`, () => {
            withServiceWorkerLocation(basePath, () => {
                const { precacheController, strategyHandle } = createPrecacheController("rev-html");
                const routeConfig = createAppShellNavigationRoute({
                    precacheController,
                    origin: window.location.origin,
                    basePath,
                });
                expect(routeConfig).not.toBeNull();

                const router = new Router();
                const appShellRoute = new Route(routeConfig!.match, routeConfig!.handler);
                const precacheRoute = new PrecacheRoute(precacheController);
                router.registerRoute(appShellRoute);
                router.registerRoute(precacheRoute);

                // Startup lookups are done; navigations must not repeat them or reach PrecacheRoute.
                const getCacheKey = vi.spyOn(precacheController, "getCacheKeyForURL");
                const createHandler = vi.spyOn(precacheController, "createHandlerBoundToURL");
                const getURLs = vi.spyOn(precacheController, "getURLsToCacheKeys");
                const scope = `${window.location.origin}${basePath}`;

                for (const href of [
                    scope,
                    `${scope}?shared=true`,
                    `${scope}?shared=true&error=processing-error`,
                    `${scope}?content=hello`,
                    `${scope}index.html?reply=nevent1abc`,
                    `${scope}?utm_source=test`,
                ]) {
                    expect(findRoute(router, href, navigate), href).toBe(appShellRoute);
                }
                expect(getCacheKey).not.toHaveBeenCalled();
                expect(createHandler).not.toHaveBeenCalled();
                expect(getURLs).not.toHaveBeenCalled();

                // Precached subresources still go to PrecacheRoute.
                for (const href of [`${scope}assets/app-bridge-AbCd0001.js`, `${scope}manifest.webmanifest`]) {
                    expect(findRoute(router, href, { method: "GET", mode: "cors" }), href).toBe(precacheRoute);
                }

                // Non-app navigations stay on the network.
                for (const href of [
                    `${scope}playground/`,
                    `${scope}embed-parent-client-example.html`,
                    `${scope}web-component/`,
                    `${scope}settings?content=hello`,
                ]) {
                    expect(findRoute(router, href, navigate), href).toBeUndefined();
                }

                // The share target POST is left to the eHagaki fetch listener.
                expect(findRoute(router, `${scope}upload`, { method: "POST", mode: "navigate" })).toBeUndefined();
                expect(strategyHandle).not.toHaveBeenCalled();
            });
        });
    }
});
