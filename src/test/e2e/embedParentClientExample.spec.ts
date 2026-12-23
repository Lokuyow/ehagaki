import { test, expect, type Page } from "@playwright/test";
import { openSettingsToCategory } from "./settingsNavigation";
import { finalizeEvent, generateSecretKey, nip19 } from "nostr-tools";
import { WebSocketServer, type WebSocket } from "ws";

let relayServer: WebSocketServer;
let secondRelayServer: WebSocketServer;
let relayOrigin = "";
let secondRelayOrigin = "";
let relayTargetEvent: ReturnType<typeof finalizeEvent> | null = null;
let targetRequestCount = 0;
let timelineRequestCounts = [0, 0];
const firstTimelineEvent = finalizeEvent({
    kind: 1,
    content: "timeline from first test relay",
    tags: [],
    created_at: 100,
}, generateSecretKey());
const secondTimelineEvent = finalizeEvent({
    kind: 1,
    content: "timeline from second test relay",
    tags: [],
    created_at: 200,
}, generateSecretKey());

function listenWebSocketServer(server: WebSocketServer): Promise<number> {
    return new Promise((resolve, reject) => {
        const onError = (error: Error) => {
            server.off("listening", onListening);
            reject(error);
        };
        const onListening = () => {
            server.off("error", onError);
            const address = server.address();
            resolve(typeof address === "object" && address ? address.port : 0);
        };
        server.once("error", onError);
        server.once("listening", onListening);
    });
}

function closeWebSocketServer(server: WebSocketServer): Promise<void> {
    for (const client of server.clients) {
        client.terminate();
    }
    return new Promise((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
    });
}

function attachRelayHandler(server: WebSocketServer, timelineEvent: ReturnType<typeof finalizeEvent>, relayIndex: number) {
    server.on("connection", (socket: WebSocket) => {
        socket.on("message", (rawMessage) => {
            try {
                const message = JSON.parse(rawMessage.toString()) as unknown[];
                if (message[0] !== "REQ" || typeof message[1] !== "string") {
                    return;
                }

                const subscriptionId = message[1];
                const filters = message.slice(2) as Array<{ ids?: unknown; kinds?: unknown }>;
                const requestsTarget = !!relayTargetEvent && filters.some((filter) =>
                    Array.isArray(filter?.ids) && filter.ids.includes(relayTargetEvent?.id),
                );
                if (requestsTarget && relayTargetEvent) {
                    targetRequestCount += 1;
                    socket.send(JSON.stringify([
                        "EVENT",
                        subscriptionId,
                        relayTargetEvent,
                    ]));
                }
                if (!requestsTarget && filters.some((filter) => Array.isArray(filter?.kinds) && filter.kinds.includes(1))) {
                    timelineRequestCounts[relayIndex] += 1;
                    socket.send(JSON.stringify(["EVENT", subscriptionId, timelineEvent]));
                }
                socket.send(JSON.stringify(["EOSE", subscriptionId]));
            } catch {
                // This deterministic relay only needs REQ/EOSE for the fixture.
            }
        });
    });
}

async function routeNostrToolsCdnToVite(page: Page) {
    await page.route("https://esm.sh/nostr-tools@2.23.3/**", async (route) => {
        const entry = new URL(route.request().url()).pathname.split("/").at(-1);
        if (!entry || !["pure", "nip19", "pool"].includes(entry)) {
            await route.abort();
            return;
        }
        const moduleName = entry === "nip19" ? "nostr-tools" : `nostr-tools_${entry}`;
        const localModuleUrl = new URL(
            `/ehagaki/${process.env.EHAGAKI_VITE_CACHE_DIR}/deps/${moduleName}.js`,
            page.url(),
        ).toString();
        const body = entry === "nip19"
            ? `import { nip19 } from ${JSON.stringify(localModuleUrl)};\nexport const decode = nip19.decode;\nexport const neventEncode = nip19.neventEncode;`
            : `export * from ${JSON.stringify(localModuleUrl)};`;
        await route.fulfill({
            contentType: "text/javascript",
            headers: { "access-control-allow-origin": "*" },
            body,
        });
    });
}

test.beforeAll(async () => {
    relayServer = new WebSocketServer({ host: "127.0.0.1", port: 0 });
    attachRelayHandler(relayServer, firstTimelineEvent, 0);
    const relayPort = await listenWebSocketServer(relayServer);
    relayOrigin = `ws://127.0.0.1:${relayPort}`;
    secondRelayServer = new WebSocketServer({ host: "127.0.0.1", port: 0 });
    attachRelayHandler(secondRelayServer, secondTimelineEvent, 1);
    const secondRelayPort = await listenWebSocketServer(secondRelayServer);
    secondRelayOrigin = `ws://127.0.0.1:${secondRelayPort}`;
});

/** Opens the iframe playground and expands every control section. */
async function openIframePlayground(page: Page, path: string): Promise<void> {
    await page.goto(path);
    await page.evaluate(() => {
        for (const section of document.querySelectorAll<HTMLDetailsElement>("details.pg-section")) {
            section.open = true;
        }
    });
}

test.beforeEach(async ({ page }) => {
    await routeNostrToolsCdnToVite(page);
    relayTargetEvent = null;
    targetRequestCount = 0;
    timelineRequestCounts = [0, 0];
});

test.afterAll(async () => {
    if (relayServer) {
        await closeWebSocketServer(relayServer);
    }
    if (secondRelayServer) {
        await closeWebSocketServer(secondRelayServer);
    }
});

test("loads and switches the configurable timeline relay without mixing events", async ({ page }) => {
    await openIframePlayground(page, "/ehagaki/public/playground/iframe.html");
    const relayInput = page.getByLabel("タイムライン relay URL");

    await relayInput.fill(relayOrigin);
    await page.getByRole("button", { name: "タイムライン更新" }).click();
    await expect(page.locator(".timeline-content")).toContainText(firstTimelineEvent.content);
    await expect.poll(() => timelineRequestCounts[0]).toBeGreaterThanOrEqual(2);
    await expect(page.locator("#timeline-status")).toContainText(relayOrigin);

    await relayInput.fill(secondRelayOrigin);
    await page.getByRole("button", { name: "タイムライン更新" }).click();
    await expect(page.locator(".timeline-content")).toContainText(secondTimelineEvent.content);
    await expect(page.locator(".timeline-content")).not.toContainText(firstTimelineEvent.content);
    await expect.poll(() => timelineRequestCounts[1]).toBeGreaterThanOrEqual(2);
    await expect(page.locator("#timeline-status")).toContainText(secondRelayOrigin);
});

test("routes an opted-in iframe session through the trusted Host Relay Config", async ({ page }) => {
    const hostRelay = "wss://iframe-host-read-relay.example";
    const parentPubkeyHex = "ab".repeat(32);

    await page.addInitScript(({ relayOrigin }) => {
        const root = window.top as Window & {
            __iframeHostRelayRoutingState?: { originalUrls: string[] };
        };
        const state = root.__iframeHostRelayRoutingState ??= { originalUrls: [] };
        const NativeWebSocket = window.WebSocket;
        class RoutedWebSocket extends NativeWebSocket {
            constructor(url: string | URL, protocols?: string | string[]) {
                const parsed = new URL(String(url), location.href);
                if (parsed.host === location.host) {
                    super(url, protocols as string | string[]);
                    return;
                }
                state.originalUrls.push(String(url));
                super(relayOrigin, protocols as string | string[]);
            }
        }
        window.WebSocket = RoutedWebSocket as typeof window.WebSocket;
    }, { relayOrigin });

    await page.route("**/e2e-host-relay-parent.html", async (route) => {
        const childUrl = new URL("/ehagaki/", route.request().url());
        childUrl.searchParams.set("parentOrigin", childUrl.origin);
        childUrl.searchParams.set("hostRelayConfig", "1");
        await route.fulfill({
            contentType: "text/html",
            body: `<!doctype html><body>
<iframe id="child" style="width:100%;height:640px"></iframe>
<script>
const iframe = document.querySelector("#child");
const state = window.__iframeHostRelayState = { requestIds: [], applied: 0, ready: 0, authRequests: 0 };
const post = (type, payload, requestId) => iframe.contentWindow.postMessage({
  namespace: "ehagaki.embed", version: 1, type,
  ...(requestId ? { requestId } : {}),
  ...(payload === undefined ? {} : { payload }),
}, location.origin);
window.addEventListener("message", (event) => {
  if (event.source !== iframe.contentWindow || event.origin !== location.origin) return;
  const message = event.data;
  if (message?.namespace !== "ehagaki.embed" || message?.version !== 1) return;
  if (message.type === "relays.request") {
    state.requestIds.push(message.requestId);
    post("relays.set", [{ url: ${JSON.stringify(hostRelay)}, read: true, write: false }], message.requestId);
    return;
  }
  if (message.type === "relays.applied") { state.applied += 1; return; }
  if (message.type === "ready") {
    state.ready += 1;
    post("auth.login", { pubkeyHex: ${JSON.stringify(parentPubkeyHex)} });
    return;
  }
  if (message.type === "auth.request") {
    state.authRequests += 1;
    post("auth.result", { pubkeyHex: ${JSON.stringify(parentPubkeyHex)}, capabilities: ["signEvent"] }, message.requestId);
    return;
  }
  if (message.type === "storage.get") {
    post("storage.result", { timestamp: Date.now(), values: Object.fromEntries(message.payload.keys.map((key) => [key, null])) }, message.requestId);
    return;
  }
  if (message.type === "storage.set") {
    post("storage.result", { timestamp: Date.now(), applied: Object.keys(message.payload.values) }, message.requestId);
    return;
  }
  if (message.type === "storage.remove") {
    post("storage.result", { timestamp: Date.now(), removed: message.payload.keys }, message.requestId);
    return;
  }
  if (message.type === "idb.getSnapshot") {
    post("idb.result", { timestamp: Date.now(), store: message.payload.store, scopeKey: message.payload.scopeKey, records: [] }, message.requestId);
  }
});
iframe.src = ${JSON.stringify(childUrl.toString())};
</script>`,
        });
    });

    await page.goto("/ehagaki/e2e-host-relay-parent.html");
    const frame = page.frameLocator("#child");
    await expect.poll(() => page.evaluate(() => (window as any).__iframeHostRelayState), { timeout: 15_000 })
        .toMatchObject({ requestIds: [expect.any(String)], applied: 1, ready: expect.any(Number) });
    await expect(frame.locator(".tiptap-editor")).toBeVisible({ timeout: 30_000 });
    await expect.poll(() => page.evaluate(() =>
        (window as any).__iframeHostRelayRoutingState?.originalUrls ?? [],
    )).toContain(hostRelay);
});

test("keeps a failed Host Relay iframe terminal after later auth messages", async ({ page }) => {
    await page.addInitScript(() => {
        const root = window.top as Window & {
            __terminalHostRelayConnectionUrls?: string[];
        };
        root.__terminalHostRelayConnectionUrls ??= [];
        const NativeWebSocket = window.WebSocket;
        class ObservedWebSocket extends NativeWebSocket {
            constructor(url: string | URL, protocols?: string | string[]) {
                const parsed = new URL(String(url), location.href);
                if (parsed.host !== location.host) {
                    root.__terminalHostRelayConnectionUrls!.push(String(url));
                }
                super(url, protocols as string | string[]);
            }
        }
        window.WebSocket = ObservedWebSocket as typeof window.WebSocket;
    });
    await page.route("**/e2e-host-relay-failure-parent.html", async (route) => {
        const childUrl = new URL("/ehagaki/", route.request().url());
        childUrl.searchParams.set("parentOrigin", childUrl.origin);
        childUrl.searchParams.set("hostRelayConfig", "1");
        await route.fulfill({
            contentType: "text/html",
            body: `<!doctype html><body>
<iframe id="child" style="width:100%;height:640px"></iframe>
<script>
const iframe = document.querySelector("#child");
const state = window.__iframeHostRelayFailureState = { requests: 0, errors: 0, ready: 0, authRequests: 0 };
const post = (type, payload, requestId) => iframe.contentWindow.postMessage({
  namespace: "ehagaki.embed", version: 1, type,
  ...(requestId ? { requestId } : {}),
  ...(payload === undefined ? {} : { payload }),
}, location.origin);
window.__sendLateAuthLogin = () => post("auth.login", { pubkeyHex: "cd".repeat(32) });
window.addEventListener("message", (event) => {
  if (event.source !== iframe.contentWindow || event.origin !== location.origin) return;
  const message = event.data;
  if (message?.namespace !== "ehagaki.embed" || message?.version !== 1) return;
  if (message.type === "relays.request") state.requests += 1;
  if (message.type === "relays.error") state.errors += 1;
  if (message.type === "ready") state.ready += 1;
  if (message.type === "auth.request") state.authRequests += 1;
});
iframe.src = ${JSON.stringify(childUrl.toString())};
</script>`,
        });
    });

    await page.goto("/ehagaki/e2e-host-relay-failure-parent.html");
    await expect.poll(() => page.evaluate(() => ({
        state: (window as any).__iframeHostRelayFailureState,
        normalRelayConnectionUrls: (window as any).__terminalHostRelayConnectionUrls,
        terminal: document.querySelector<HTMLIFrameElement>("#child")?.contentDocument
            ?.getElementById("app")?.dataset.hostRelayBootstrap,
    })), { timeout: 15_000 }).toMatchObject({
        state: { requests: 1, errors: 1, ready: 0, authRequests: 0 },
        normalRelayConnectionUrls: [],
        terminal: "failed",
    });

    await page.evaluate(() => (window as any).__sendLateAuthLogin());
    await page.waitForTimeout(250);
    const result = await page.evaluate(() => ({
        state: (window as any).__iframeHostRelayFailureState,
        normalRelayConnectionUrls: (window as any).__terminalHostRelayConnectionUrls,
        editorPresent: !!document.querySelector<HTMLIFrameElement>("#child")?.contentDocument
            ?.querySelector(".tiptap-editor"),
        terminal: document.querySelector<HTMLIFrameElement>("#child")?.contentDocument
            ?.getElementById("app")?.dataset.hostRelayBootstrap,
    }));
    expect(result).toEqual({
        state: { requests: 1, errors: 1, ready: 0, authRequests: 0 },
        normalRelayConnectionUrls: [],
        editorPresent: false,
        terminal: "failed",
    });
});

test("preserves reply selection and iframe preview when refreshing the same relay", async ({ page }) => {
    await openIframePlayground(page, "/ehagaki/public/playground/iframe.html");
    const frame = page.frameLocator("#ehagaki-iframe");
    await expect(frame.locator(".tiptap-editor")).toBeVisible({ timeout: 30_000 });

    const relayInput = page.getByLabel("タイムライン relay URL");
    await relayInput.fill(relayOrigin);
    await page.getByRole("button", { name: "タイムライン更新" }).click();
    await expect(page.locator(".timeline-content")).toContainText(firstTimelineEvent.content);

    await page.getByRole("button", { name: "reply テスト" }).click();
    await expect(page.locator("#timeline-selection")).not.toContainText("reply: なし");
    await expect(frame.locator(".reply-quote-preview")).toHaveCount(1);

    await relayInput.fill(relayOrigin);
    await page.getByRole("button", { name: "タイムライン更新" }).click();
    await expect(page.locator(".timeline-content")).toContainText(firstTimelineEvent.content);
    await expect(page.locator("#timeline-selection")).not.toContainText("reply: なし");
    await expect(frame.locator(".reply-quote-preview")).toHaveCount(1);
});

test("uses the active timeline relay in nevent hints and stores unique relay suggestions", async ({ page }) => {
    await openIframePlayground(page, "/ehagaki/public/playground/iframe.html");
    const relayInput = page.getByLabel("タイムライン relay URL");
    await relayInput.fill(secondRelayOrigin);
    await page.getByRole("button", { name: "タイムライン更新" }).click();
    await expect(page.locator(".timeline-content")).toContainText(secondTimelineEvent.content);

    await page.getByRole("button", { name: "reply テスト" }).click();
    const log = await page.locator("#event-log").inputValue();
    const encodedReference = log.match(/nevent1[0-9a-z]+/)?.[0];
    expect(encodedReference).toBeTruthy();
    expect(nip19.decode(encodedReference as string)).toMatchObject({
        type: "nevent",
        data: { relays: [secondRelayOrigin] },
    });

    await relayInput.fill(relayOrigin);
    await page.getByRole("button", { name: "タイムライン更新" }).click();
    await expect(page.locator(".timeline-content")).toContainText(firstTimelineEvent.content);
    await relayInput.fill(relayOrigin);
    await page.getByRole("button", { name: "タイムライン更新" }).click();

    const savedHistory = await page.evaluate(() =>
        JSON.parse(localStorage.getItem("ehagaki.parent-client-sample.timeline-relays") ?? "null"),
    );
    expect(savedHistory).toEqual([relayOrigin, secondRelayOrigin, "wss://nos.lol"]);

    await page.reload();
    await expect(page.locator("#timeline-relay-suggestions option")).toHaveCount(3);
    expect(await page.locator("#timeline-relay-suggestions option").evaluateAll((options) =>
        options.map((option) => option.getAttribute("value")),
    )).toEqual(["wss://nos.lol", relayOrigin, secondRelayOrigin]);
});

test("rejects invalid timeline relay URLs without falling back to nos.lol", async ({ page }) => {
    await page.addInitScript(() => {
        localStorage.setItem("ehagaki.parent-client-sample.timeline-relays", "not-json");
    });
    await openIframePlayground(page, "/ehagaki/public/playground/iframe.html");
    const relayInput = page.getByLabel("タイムライン relay URL");
    await expect(relayInput).toHaveValue("wss://nos.lol");
    expect(await page.locator("#timeline-relay-suggestions option").evaluateAll((options) =>
        options.map((option) => option.getAttribute("value")),
    )).toEqual(["wss://nos.lol"]);
    await relayInput.fill("https://example.com/relay");
    await page.getByRole("button", { name: "タイムライン更新" }).click();

    await expect(page.locator("#timeline-status")).toContainText("ws:// または wss://");
    expect(await page.locator("#timeline-relay").inputValue()).toBe("https://example.com/relay");
    expect(timelineRequestCounts).toEqual([0, 0]);
});

test("uses an edited URL as the source of truth after an iframe context update", async ({ page }) => {
    const previousQuote = nip19.noteEncode("1".repeat(64));
    const quotes = [
        nip19.noteEncode("a".repeat(64)),
        nip19.noteEncode("b".repeat(64)),
    ];

    await openIframePlayground(page, "/ehagaki/public/playground/iframe.html");
    const initialFrame = page.frameLocator("#ehagaki-iframe");
    await expect(initialFrame.locator(".tiptap-editor")).toBeVisible({ timeout: 30_000 });

    const childFrame = page.frames().find((frame) => frame !== page.mainFrame());
    if (!childFrame) {
        throw new Error("initial iframe did not start");
    }
    await childFrame.evaluate((quote) => {
        window.parent.postMessage({
            namespace: "ehagaki.embed",
            version: 1,
            type: "composer.contextUpdated",
            payload: {
                timestamp: Date.now(),
                reply: null,
                quotes: [quote],
            },
        }, window.location.origin);
    }, previousQuote);
    await expect(page.locator("#timeline-selection")).toContainText("quote: 1 件");

    const appUrl = new URL("/ehagaki/", page.url());
    appUrl.search = new URLSearchParams([
        ["quote", quotes[0]],
        ["quote", quotes[1]],
        ["content", "input content"],
        ["embedLocale", "en"],
        ["defaultTheme", "dark"],
        ["embedShowFlavorText", "false"],
        ["futureEmbedQuery", "preserve-me"],
        ["parentOrigin", "https://attacker.example"],
    ]).toString();

    await page.getByLabel("eHagaki URL").fill(appUrl.toString());
    await page.getByRole("button", { name: "iframe を再読み込み" }).click();

    const iframeUrl = new URL(await page.locator("#ehagaki-iframe").getAttribute("src") ?? "");
    expect(iframeUrl.origin).toBe(appUrl.origin);
    expect(iframeUrl.searchParams.getAll("quote")).toEqual(quotes);
    expect(iframeUrl.searchParams.get("content")).toBe("input content");
    expect(iframeUrl.searchParams.get("embedLocale")).toBe("en");
    expect(iframeUrl.searchParams.get("defaultTheme")).toBe("dark");
    expect(iframeUrl.searchParams.get("embedShowFlavorText")).toBe("false");
    expect(iframeUrl.searchParams.get("futureEmbedQuery")).toBe("preserve-me");
    expect(iframeUrl.searchParams.get("parentOrigin")).toBe(new URL(page.url()).origin);

    const reloadedFrame = page.frameLocator("#ehagaki-iframe");
    await expect(reloadedFrame.locator(".reply-quote-preview")).toHaveCount(2);
});

test("applies a signed preloaded event through the iframe composer context protocol", async ({ page }) => {
    await page.addInitScript(() => {
        localStorage.setItem("firstVisit", "1");
    });

    const event = finalizeEvent({
        kind: 1,
        content: "iframe preloaded reply",
        tags: [],
        created_at: 1,
    }, generateSecretKey());
    const reply = nip19.neventEncode({ id: event.id, author: event.pubkey });

    await openIframePlayground(page, "/ehagaki/public/playground/iframe.html");
    // The status pill is transient: a composer.contextUpdated right after ready overwrites it.
    await expect(page.locator("#event-log")).toHaveValue(/ready を受信しました/, { timeout: 30_000 });
    const frame = page.frameLocator("#ehagaki-iframe");
    await expect(frame.locator(".tiptap-editor")).toBeVisible();

    const applied = await page.evaluate(async ({ reply, event }) => {
        const iframe = document.querySelector<HTMLIFrameElement>("#ehagaki-iframe");
        const contentWindow = iframe?.contentWindow;
        if (!iframe || !contentWindow) {
            throw new Error("iframe did not start");
        }

        const requestId = "e2e-preloaded-context";
        const targetOrigin = new URL(iframe.src).origin;
        const result = new Promise<unknown>((resolve, reject) => {
            const timeoutId = window.setTimeout(() => {
                window.removeEventListener("message", onMessage);
                reject(new Error("contextApplied was not received"));
            }, 10_000);
            function onMessage(messageEvent: MessageEvent) {
                if (
                    messageEvent.source !== contentWindow
                    || messageEvent.origin !== targetOrigin
                    || messageEvent.data?.type !== "composer.contextApplied"
                    || messageEvent.data?.requestId !== requestId
                ) {
                    return;
                }
                window.clearTimeout(timeoutId);
                window.removeEventListener("message", onMessage);
                resolve(messageEvent.data);
            }
            window.addEventListener("message", onMessage);
        });

        contentWindow.postMessage({
            namespace: "ehagaki.embed",
            version: 1,
            type: "composer.setContext",
            requestId,
            payload: {
                reply,
                preloadedEvents: { [event.id]: event },
            },
        }, targetOrigin);

        return await result;
    }, { reply, event });

    expect(applied).toMatchObject({
        type: "composer.contextApplied",
        requestId: "e2e-preloaded-context",
    });
    const preview = frame.locator(".reply-quote-preview");
    await expect(preview).toHaveCount(1);
    await preview.locator(".preview-label").click();
    await expect(preview).toContainText("iframe preloaded reply");
});

test("hydrates a preload-free reply sent once with auth.login on the first ready", async ({ page }) => {
    const event = finalizeEvent({
        kind: 1,
        content: "ready race relay event",
        tags: [],
        created_at: 5,
    }, generateSecretKey());
    relayTargetEvent = event;
    const parentPubkeyHex = "12".repeat(32);
    const reply = nip19.neventEncode({
        id: event.id,
        author: event.pubkey,
        relays: [relayOrigin],
    });

    await page.addInitScript(({ relayOrigin }) => {
        const NativeWebSocket = window.WebSocket;
        class RoutedWebSocket extends NativeWebSocket {
            constructor(url: string | URL, protocols?: string | string[]) {
                const parsed = new URL(String(url), location.href);
                if (parsed.host === location.host) {
                    super(url, protocols as string | string[]);
                    return;
                }
                super(relayOrigin, protocols as string | string[]);
            }
        }
        window.WebSocket = RoutedWebSocket as typeof window.WebSocket;
    }, { relayOrigin });

    await page.route("**/e2e-embed-ready-parent.html", async (route) => {
        const childUrl = new URL("/ehagaki/", route.request().url());
        childUrl.searchParams.set("parentOrigin", childUrl.origin);
        await route.fulfill({
            contentType: "text/html",
            body: `<!doctype html>
<html lang="ja"><head><style>
html, body { margin: 0; height: 100%; }
#child { display: block; width: 100%; height: 100vh; border: 0; }
</style></head><body>
<iframe id="child" src="${childUrl.toString()}"></iframe>
<script>
localStorage.setItem("firstVisit", "1");
const iframe = document.querySelector("#child");
const state = window.__readyRaceState = {
  readyCount: 0,
  setContextSendCount: 0,
  appliedRequestIds: [],
  authRequestCount: 0,
};
const post = (type, payload, requestId) => iframe.contentWindow.postMessage({
  namespace: "ehagaki.embed",
  version: 1,
  type,
  ...(requestId ? { requestId } : {}),
  ...(payload === undefined ? {} : { payload }),
}, location.origin);
window.addEventListener("message", (event) => {
  if (event.source !== iframe.contentWindow || event.origin !== location.origin) return;
  const message = event.data;
  if (message?.namespace !== "ehagaki.embed" || message?.version !== 1) return;
  if (message.type === "ready") {
    state.readyCount += 1;
    if (state.setContextSendCount === 0) {
      post("auth.login", { pubkeyHex: ${JSON.stringify(parentPubkeyHex)} });
      state.setContextSendCount += 1;
      post("composer.setContext", { reply: ${JSON.stringify(reply)} }, "ready-race-context");
    }
    return;
  }
  if (message.type === "auth.request") {
    state.authRequestCount += 1;
    post("auth.result", {
      pubkeyHex: ${JSON.stringify(parentPubkeyHex)},
      capabilities: message.payload.capabilities,
    }, message.requestId);
    return;
  }
  if (message.type === "storage.get") {
    const values = Object.fromEntries(message.payload.keys.map((key) => [key, null]));
    post("storage.result", { timestamp: Date.now(), values }, message.requestId);
    return;
  }
  if (message.type === "storage.set") {
    post("storage.result", {
      timestamp: Date.now(),
      applied: Object.keys(message.payload.values),
    }, message.requestId);
    return;
  }
  if (message.type === "storage.remove") {
    post("storage.result", {
      timestamp: Date.now(),
      removed: message.payload.keys,
    }, message.requestId);
    return;
  }
  if (message.type === "idb.getSnapshot") {
    post("idb.result", {
      timestamp: Date.now(),
      store: message.payload.store,
      scopeKey: message.payload.scopeKey,
      records: [],
    }, message.requestId);
    return;
  }
  if (message.type === "composer.contextApplied") {
    state.appliedRequestIds.push(message.requestId);
  }
});
</script>
</body></html>`,
        });
    });

    await page.goto("/ehagaki/e2e-embed-ready-parent.html");
    const frame = page.frameLocator("#child");
    await frame.locator(".tiptap-editor").waitFor({ state: "attached" });
    await expect(frame.locator(".tiptap-editor")).toBeVisible();

    await expect.poll(() => page.evaluate(() => ({
        readyCount: (window as any).__readyRaceState.readyCount,
        setContextSendCount: (window as any).__readyRaceState.setContextSendCount,
        authRequestCount: (window as any).__readyRaceState.authRequestCount,
        appliedRequestIds: (window as any).__readyRaceState.appliedRequestIds,
    }))).toMatchObject({
        readyCount: expect.any(Number),
        setContextSendCount: 1,
        authRequestCount: 1,
        appliedRequestIds: ["ready-race-context"],
    });
    await expect.poll(() => page.evaluate(() =>
        (window as any).__readyRaceState.readyCount,
    )).toBeGreaterThanOrEqual(2);
    await expect.poll(
        () => targetRequestCount,
        // The normal relay resolver makes two bounded NIP-65 attempts before
        // it reaches the contextual relay hint. Keep this race regression
        // deterministic without changing that marker-less compatibility path.
        { timeout: 12_000 },
    ).toBeGreaterThanOrEqual(1);

    const preview = frame.locator(".reply-quote-preview");
    await expect(preview).toHaveCount(1);
    await preview.locator(".preview-label").click();
    await expect(preview).toContainText("ready race relay event");
    await expect(preview).not.toContainText("イベントの取得に失敗しました");
    expect(await page.evaluate(() => (window as any).__readyRaceState.setContextSendCount)).toBe(1);
});

test("only replaces initial settings queries after the settings UI changes", async ({ page }) => {
    await openIframePlayground(page, "/ehagaki/playground/iframe.html");

    const appUrl = new URL("/ehagaki/", page.url());
    appUrl.search = new URLSearchParams([
        ["embedLocale", "en"],
        ["defaultTheme", "dark"],
        ["embedShowFlavorText", "false"],
    ]).toString();
    await page.getByLabel("eHagaki URL").fill(appUrl.toString());

    let iframeUrl = new URL(await page.locator("#iframe-src").textContent() ?? "");
    expect(iframeUrl.searchParams.get("embedLocale")).toBe("en");
    expect(iframeUrl.searchParams.get("defaultTheme")).toBe("dark");
    expect(iframeUrl.searchParams.get("embedShowFlavorText")).toBe("false");

    await page.getByLabel("locale").selectOption("ja");
    iframeUrl = new URL(await page.locator("#iframe-src").textContent() ?? "");
    expect(iframeUrl.searchParams.get("defaultLocale")).toBe("ja");
    expect(iframeUrl.searchParams.has("embedLocale")).toBe(false);
    expect(iframeUrl.searchParams.get("embedShowFlavorText")).toBe("false");
});

test("applies iframe color defaults, persists user colors, and releases runtime forces", async ({ page }) => {
    await openIframePlayground(page, "/ehagaki/playground/iframe.html");

    const appUrl = new URL("/ehagaki/", page.url());
    appUrl.searchParams.set("defaultAccentColor", "#ABCDEF");
    appUrl.searchParams.set("defaultBaseColor", "#CDEFAB");
    await page.getByLabel("eHagaki URL").fill(appUrl.toString());

    const frame = page.frameLocator("#ehagaki-iframe");
    const readyLogRecord = "[info] ready を受信しました。eHagaki は既定で signEvent を要求し、親クライアントがログインした時点で auth.login を送信します";
    const countReadyLogRecords = async () => {
        const eventLog = await page.locator("#event-log").inputValue();
        return eventLog.split(readyLogRecord).length - 1;
    };
    const reloadIframeForThemeSnapshot = async () => {
        const readyLogCount = await countReadyLogRecords();
        const expectedUrl = await page.locator("#iframe-src").textContent();
        if (!expectedUrl) {
            throw new Error("iframe URL was unavailable before reload");
        }
        const childFrames = page.frames().filter((candidate) =>
            candidate.parentFrame() === page.mainFrame(),
        );
        if (childFrames.length !== 1) {
            throw new Error("expected one current iframe frame before reload");
        }
        const [childFrame] = childFrames;

        const navigation = page.waitForEvent("framenavigated", (candidate) =>
            candidate === childFrame && candidate.url() === expectedUrl,
        );
        await page.getByRole("button", { name: "iframe を再読み込み" }).click();
        await navigation;
        await expect.poll(countReadyLogRecords, { timeout: 15_000 }).toBe(readyLogCount + 1);
        await Promise.all([
            expect(frame.locator(".header-actions button").first()).toBeAttached(),
            expect(frame.locator(".settings-btn").first()).toBeAttached(),
            expect(frame.locator(".ehagaki-app-root").first()).toBeAttached(),
            expect(frame.locator(".editor-container").first()).toBeAttached(),
            expect(frame.locator(".footer-bar").first()).toBeAttached(),
            expect(frame.locator(".footer-button-bar").first()).toBeAttached(),
            expect(frame.locator(".site-icon path").first()).toBeAttached(),
        ]);
    };
    await reloadIframeForThemeSnapshot();
    const readFrameColors = () => frame.locator("html").evaluate((html) => ({
        accent: getComputedStyle(html).getPropertyValue("--accent-color").trim().toLowerCase(),
        base: getComputedStyle(html).getPropertyValue("--base-color").trim().toLowerCase(),
    }));
    const readFrameThemeUi = () => frame.locator("html").evaluate((html) => {
        const headerButton = html.querySelector<HTMLButtonElement>(".header-actions button")!;
        const settingsButton = html.querySelector<HTMLButtonElement>(".settings-btn")!;
        const appRoot = html.querySelector<HTMLElement>(".ehagaki-app-root")!;
        const editor = html.querySelector<HTMLElement>(".editor-container")!;
        const footer = html.querySelector<HTMLElement>(".footer-bar")!;
        const buttonbar = html.querySelector<HTMLElement>(".footer-button-bar")!;
        const mascot = html.querySelector<SVGElement>(".site-icon path")!;
        const colorToPixel = (color: string) => {
            const canvas = document.createElement("canvas");
            canvas.width = 1;
            canvas.height = 1;
            const context = canvas.getContext("2d")!;
            context.fillStyle = color;
            context.fillRect(0, 0, 1, 1);
            return Array.from(context.getImageData(0, 0, 1, 1).data);
        };
        const settingsBackground = getComputedStyle(settingsButton).backgroundColor;
        return {
            headerBorder: getComputedStyle(headerButton).borderTopColor,
            mascotFill: getComputedStyle(mascot).fill,
            headerBackground: getComputedStyle(headerButton).backgroundColor,
            settingsBackground,
            buttonPixel: colorToPixel(settingsBackground),
            backgroundPixel: colorToPixel(getComputedStyle(appRoot).backgroundColor),
            editorPixel: colorToPixel(getComputedStyle(editor).backgroundColor),
            footerPixel: colorToPixel(getComputedStyle(footer).backgroundColor),
            buttonbarPixel: colorToPixel(getComputedStyle(buttonbar).backgroundColor),
        };
    });

    await expect.poll(readFrameColors).toMatchObject({ accent: "#abcdef", base: "#cdefab" });
    const defaultUi = await readFrameThemeUi();
    expect(defaultUi.headerBorder).toBe("rgb(171, 205, 239)");
    expect(defaultUi.mascotFill).toBe("rgb(171, 205, 239)");
    expect(defaultUi.headerBackground).toBe(defaultUi.settingsBackground);
    expect(defaultUi.buttonPixel).toEqual([243, 251, 235, 255]);
    expect(defaultUi.backgroundPixel).toEqual([240, 246, 234, 255]);
    expect(defaultUi.editorPixel).toEqual([252, 254, 250, 255]);
    expect(defaultUi.footerPixel).toEqual([214, 226, 203, 255]);
    expect(defaultUi.buttonbarPixel).toEqual([240, 246, 234, 255]);

    await openSettingsToCategory(frame, "display");
    await expect(frame.locator("#accent-color-input")).toBeAttached();
    await page.evaluate(() => {
        localStorage.setItem("ehagaki.embed.storage.v1:accentColor", "#112233");
        localStorage.setItem("ehagaki.embed.storage.v1:baseColor", "#223344");
    });
    await reloadIframeForThemeSnapshot();
    await expect.poll(readFrameColors).toMatchObject({ accent: "#112233", base: "#223344" });
    const userUi = await readFrameThemeUi();
    expect(userUi.headerBorder).toBe("rgb(17, 34, 51)");
    expect(userUi.mascotFill).toBe("rgb(17, 34, 51)");
    expect(userUi.headerBackground).toBe(userUi.settingsBackground);
    expect(userUi.buttonPixel).toEqual([202, 206, 210, 255]);
    expect(userUi.backgroundPixel).toEqual([209, 212, 215, 255]);
    expect(userUi.editorPixel).toEqual([242, 243, 244, 255]);
    expect(userUi.footerPixel).toEqual([156, 162, 168, 255]);
    expect(userUi.buttonbarPixel).toEqual([209, 212, 215, 255]);

    await page.evaluate(() => {
        const iframe = document.querySelector<HTMLIFrameElement>("#ehagaki-iframe")!;
        iframe.contentWindow!.postMessage({
            namespace: "ehagaki.embed",
            version: 1,
            type: "settings.set",
            requestId: "e2e-force-colors",
            payload: { accentColor: "#345678", baseColor: "#456789" },
        }, new URL(iframe.src).origin);
    });
    await expect.poll(readFrameColors).toMatchObject({ accent: "#345678", base: "#456789" });
    const forcedUi = await readFrameThemeUi();
    expect(forcedUi.headerBorder).toBe("rgb(52, 86, 120)");
    expect(forcedUi.mascotFill).toBe("rgb(52, 86, 120)");
    expect(forcedUi.headerBackground).toBe(forcedUi.settingsBackground);
    expect(forcedUi.buttonPixel).toEqual([210, 219, 227, 255]);
    expect(forcedUi.backgroundPixel).toEqual([215, 221, 227, 255]);
    expect(forcedUi.editorPixel).toEqual([244, 246, 248, 255]);
    expect(forcedUi.footerPixel).toEqual([168, 180, 191, 255]);
    expect(forcedUi.buttonbarPixel).toEqual([215, 221, 227, 255]);
    await expect.poll(() => page.evaluate(() => ({
        accent: localStorage.getItem("ehagaki.embed.storage.v1:accentColor"),
        base: localStorage.getItem("ehagaki.embed.storage.v1:baseColor"),
    }))).toEqual({ accent: "#112233", base: "#223344" });

    await page.evaluate(() => {
        const iframe = document.querySelector<HTMLIFrameElement>("#ehagaki-iframe")!;
        iframe.contentWindow!.postMessage({
            namespace: "ehagaki.embed",
            version: 1,
            type: "settings.set",
            requestId: "e2e-release-colors",
            payload: { accentColor: null, baseColor: null },
        }, new URL(iframe.src).origin);
    });
    await expect.poll(readFrameColors).toMatchObject({ accent: "#112233", base: "#223344" });
    await expect.poll(readFrameThemeUi).toEqual(userUi);
});

test("legacy strict v1 host keeps color snapshot working when it ignores the new storage key", async ({ page }) => {
    const legacyV1StorageAllowlist = [
        "locale",
        "themeMode",
        "darkMode",
        "clientTagEnabled",
        "quoteNotificationEnabled",
        "replyNotificationEnabled",
        "imageQualityLevel",
        "videoQualityLevel",
        "imageCompressionLevel",
        "videoCompressionLevel",
        "mediaFreePlacement",
        "showMascot",
        "showFlavorText",
        "accentColor",
        "baseColor",
        "settingsPreferenceMetadata",
        "firstVisit",
        "sharedMediaProcessed",
        "footerSettingShortcuts",
    ];
    await page.route("**/e2e-v1-storage-host.html", async (route) => {
        const appUrl = new URL("/ehagaki/", route.request().url());
        appUrl.searchParams.set("defaultAccentColor", "#ABCDEF");
        appUrl.searchParams.set("defaultBaseColor", "#CDEFAB");
        appUrl.searchParams.set("parentOrigin", appUrl.origin);
        await route.fulfill({
            contentType: "text/html",
            body: `<!doctype html><html><body>
<button id="reload" type="button">reload</button>
<iframe id="child" src="${appUrl.href}" style="width:100%;height:100vh;border:0"></iframe>
<script>
const storagePrefix = "ehagaki.embed.storage.v1:";
const allowedStorageKeys = new Set(${JSON.stringify(legacyV1StorageAllowlist)});
const iframe = document.querySelector("#child");
const reply = (message, payload, type = "storage.result") => iframe.contentWindow.postMessage({
  namespace: "ehagaki.embed", version: 1, type, requestId: message.requestId,
  payload: { timestamp: Date.now(), ...payload },
}, location.origin);
window.addEventListener("message", (event) => {
  if (event.source !== iframe.contentWindow || event.origin !== new URL(iframe.src).origin) return;
  const message = event.data;
  if (message?.namespace !== "ehagaki.embed" || message?.version !== 1 || !message.requestId) return;
  if (message.type === "storage.get") {
    if (!message.payload.keys.every((key) => allowedStorageKeys.has(key))) return;
    const values = Object.fromEntries(message.payload.keys.map((key) => [key, localStorage.getItem(storagePrefix + key)]));
    reply(message, { values });
  } else if (message.type === "storage.set") {
    const entries = Object.entries(message.payload.values);
    if (!entries.every(([key, value]) => allowedStorageKeys.has(key) && typeof value === "string")) return;
    for (const [key, value] of entries) localStorage.setItem(storagePrefix + key, value);
    reply(message, { applied: entries.map(([key]) => key) });
  } else if (message.type === "storage.remove") {
    if (!message.payload.keys.every((key) => allowedStorageKeys.has(key))) return;
    for (const key of message.payload.keys) localStorage.removeItem(storagePrefix + key);
    reply(message, { removed: message.payload.keys });
  }
});
document.querySelector("#reload").addEventListener("click", () => { iframe.src = iframe.src; });
</script></body></html>`,
        });
    });

    await page.goto("/ehagaki/e2e-v1-storage-host.html");
    const frame = page.frameLocator("#child");
    await expect(frame.locator(".tiptap-editor")).toBeVisible({ timeout: 30_000 });
    const readFrameColors = () => frame.locator("html").evaluate((html) => ({
        accent: getComputedStyle(html).getPropertyValue("--accent-color").trim().toLowerCase(),
        base: getComputedStyle(html).getPropertyValue("--base-color").trim().toLowerCase(),
    }));
    await expect.poll(readFrameColors).toEqual({ accent: "#abcdef", base: "#cdefab" });
    const childFrame = page.frames().find((candidate) => candidate.parentFrame() === page.mainFrame());
    if (!childFrame) throw new Error("expected the sample iframe to be loaded");
    const expectedUrl = childFrame.url();
    const navigation = page.waitForEvent("framenavigated", (candidate) =>
        candidate === childFrame && candidate.url().startsWith(new URL(expectedUrl).origin),
    );
    await page.evaluate(() => {
        localStorage.setItem("ehagaki.embed.storage.v1:accentColor", "#112233");
        localStorage.setItem("ehagaki.embed.storage.v1:baseColor", "#223344");
        document.querySelector<HTMLButtonElement>("#reload")?.click();
    });
    await navigation;

    await expect.poll(readFrameColors, { timeout: 15_000 }).toEqual({ accent: "#112233", base: "#223344" });
});

test("new host saves and restores fail-closed content warning through delegated storage", async ({ page }) => {
    await openIframePlayground(page, "/ehagaki/playground/iframe.html");
    const appUrl = new URL("/ehagaki/", page.url());
    await page.getByLabel("eHagaki URL").fill(appUrl.toString());
    const frame = page.frameLocator("#ehagaki-iframe");
    await expect(frame.locator(".tiptap-editor")).toBeVisible({ timeout: 15_000 });
    await openSettingsToCategory(frame, "post");
    const warningSwitch = frame.locator('[aria-labelledby="fail-closed-content-warning-label"]');
    await expect(warningSwitch).toHaveAttribute("aria-checked", "false");
    await warningSwitch.evaluate((button) => (button as HTMLButtonElement).click());
    await expect(warningSwitch).toHaveAttribute("aria-checked", "true");
    await expect.poll(() => page.evaluate(() =>
        localStorage.getItem("ehagaki.embed.storage.v1:failClosedContentWarning"),
    )).toBe("true");

    await page.evaluate(() => {
        const frame = document.querySelector<HTMLIFrameElement>("#ehagaki-iframe")!;
        frame.contentWindow!.localStorage.removeItem("failClosedContentWarning");
    });
    const childFrame = page.frames().find((candidate) => candidate.parentFrame() === page.mainFrame());
    if (!childFrame) throw new Error("expected the sample iframe to be loaded");
    const navigation = page.waitForEvent("framenavigated", (candidate) => candidate === childFrame);
    await page.getByRole("button", { name: "iframe を再読み込み" }).click();
    await navigation;
    // Navigation commits before the asynchronously imported app mounts.
    await frame.locator(".tiptap-editor").waitFor({ state: "attached" });
    await expect(frame.locator(".tiptap-editor")).toBeVisible();
    await openSettingsToCategory(frame, "post");
    const restoredSwitch = frame.locator('[aria-labelledby="fail-closed-content-warning-label"]');
    await expect(restoredSwitch).toHaveAttribute("aria-checked", "true");
});
