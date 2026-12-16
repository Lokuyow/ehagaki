import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { loadFixedLegacyBridgeManifest } from "../../../scripts/fixedLegacyBridge";
import {
    APP_SHELL_PRECACHE_URL,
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
