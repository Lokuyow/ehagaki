import { test, expect, type Locator, type Page } from "@playwright/test";
import { createServer, type Server } from "node:http";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { extname, join, normalize, resolve, sep } from "node:path";
import { build } from "vite";
import {
    finalizeEvent, generateSecretKey, getPublicKey, matchFilters, nip19, nip44, verifyEvent,
    type EventTemplate, type Filter, type NostrEvent,
} from "nostr-tools";
import { ensureWebComponentE2EOutput } from "../../../scripts/ensureWebComponentE2EOutput.mjs";

// The example client in examples/minimal-login-client, built and served with
// the Host-owned Composer Lite distribution at /lite/. Generate disposable
// credentials per test and keep them out of traces and screenshots.
test.use({ trace: "off", screenshot: "off", video: "off" });

const RELAY = "wss://relay.minimal-login-client.test/";
const PASSWORD = "correct horse battery";
const LITE_DIRECTORY = resolve("dist-web-component", "host-owned");
const CONTENT_TYPES: Record<string, string> = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".svg": "image/svg+xml",
    ".wasm": "application/wasm",
    ".json": "application/json",
};

let outputDirectory = "";
let server: Server | undefined;
let clientOrigin = "";

function listen(target: Server): Promise<number> {
    return new Promise((resolvePort) => target.listen(0, () => {
        const address = target.address();
        resolvePort(typeof address === "object" && address ? address.port : 0);
    }));
}

async function serveFile(root: string, pathname: string): Promise<{ body: Buffer; type: string } | null> {
    const filePath = normalize(join(root, pathname));
    if (!filePath.startsWith(root + sep)) return null;
    try {
        return { body: await readFile(filePath), type: CONTENT_TYPES[extname(filePath)] ?? "application/octet-stream" };
    } catch {
        return null;
    }
}

test.beforeAll(async () => {
    test.setTimeout(240_000);
    await ensureWebComponentE2EOutput();
    outputDirectory = await mkdtemp(join(tmpdir(), "ehagaki-minimal-login-client-"));
    await build({
        configFile: resolve("examples/minimal-login-client/vite.config.ts"),
        logLevel: "silent",
        build: { outDir: outputDirectory, emptyOutDir: true },
    });
    server = createServer(async (request, response) => {
        let pathname: string;
        try {
            pathname = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
        } catch {
            response.writeHead(400).end();
            return;
        }
        const file = pathname.startsWith("/lite/")
            ? await serveFile(LITE_DIRECTORY, pathname.slice("/lite/".length))
            : await serveFile(outputDirectory, pathname === "/" ? "index.html" : pathname.slice(1));
        if (!file) {
            response.writeHead(404).end();
            return;
        }
        response.writeHead(200, { "Content-Type": file.type, "Cache-Control": "no-store" }).end(file.body);
    });
    // WebAuthn needs a domain for the relying party id, not an IP address.
    clientOrigin = `http://localhost:${await listen(server)}`;
});

test.afterAll(async () => {
    const running = server;
    if (running) await new Promise<void>((done, fail) => running.close((error) => error ? fail(error) : done()));
    if (outputDirectory) await rm(outputDirectory, { recursive: true, force: true });
});

function createAccount() {
    const key = generateSecretKey();
    return { key, nsec: nip19.nsecEncode(key), pubkey: getPublicKey(key) };
}

/** A relay that accepts every EVENT and keeps it for the test to read. */
async function routeRelay(page: Page): Promise<NostrEvent[]> {
    const received: NostrEvent[] = [];
    await page.routeWebSocket(/^wss:\/\//, (socket) => {
        socket.onMessage((raw) => {
            try {
                const message = JSON.parse(raw.toString());
                if (message[0] === "REQ") socket.send(JSON.stringify(["EOSE", message[1]]));
                if (message[0] === "EVENT") {
                    received.push(message[1]);
                    socket.send(JSON.stringify(["OK", message[1].id, true, ""]));
                }
            } catch { /* A socket of the previous page may already be closed. */ }
        });
    });
    return received;
}

/**
 * A relay that delivers events between its sockets, with a NIP-46 remote
 * signer for the account listening on it. The signer answers with NIP-44 and
 * signs with the account's key, as a bunker would.
 */
async function routeRelayWithSigner(page: Page, user: { key: Uint8Array; pubkey: string }) {
    const received: NostrEvent[] = [];
    const methods: string[] = [];
    const remoteKey = generateSecretKey();
    const remotePubkey = getPublicKey(remoteKey);
    const sockets = new Set<{ send(data: string): void; subscriptions: Map<string, Filter[]> }>();

    function deliver(event: NostrEvent): void {
        received.push(event);
        for (const socket of sockets) {
            for (const [id, filters] of socket.subscriptions) {
                if (matchFilters(filters, event)) socket.send(JSON.stringify(["EVENT", id, event]));
            }
        }
    }

    function reply(clientPubkey: string, payload: { id: string; result?: string; error?: string }): void {
        const conversationKey = nip44.v2.utils.getConversationKey(remoteKey, clientPubkey);
        deliver(finalizeEvent({
            kind: 24133,
            created_at: Math.floor(Date.now() / 1000),
            tags: [["p", clientPubkey]],
            content: nip44.v2.encrypt(JSON.stringify(payload), conversationKey),
        }, remoteKey));
    }

    function answer(request: NostrEvent): void {
        const conversationKey = nip44.v2.utils.getConversationKey(remoteKey, request.pubkey);
        const { id, method, params } = JSON.parse(nip44.v2.decrypt(request.content, conversationKey)) as {
            id: string; method: string; params: string[];
        };
        methods.push(method);
        switch (method) {
            case "connect": return reply(request.pubkey, { id, result: "ack" });
            case "get_public_key": return reply(request.pubkey, { id, result: user.pubkey });
            case "ping": return reply(request.pubkey, { id, result: "pong" });
            case "sign_event": {
                const signed = finalizeEvent(JSON.parse(params[0]) as EventTemplate, user.key);
                return reply(request.pubkey, { id, result: JSON.stringify(signed) });
            }
            // switch_relays included: the client then keeps the relays it started with.
            default: return reply(request.pubkey, { id, error: "unknown method" });
        }
    }

    await page.routeWebSocket(/^wss:\/\//, (route) => {
        const socket = { send: (data: string) => route.send(data), subscriptions: new Map<string, Filter[]>() };
        sockets.add(socket);
        route.onClose(() => sockets.delete(socket));
        route.onMessage((raw) => {
            try {
                const [type, ...rest] = JSON.parse(raw.toString());
                if (type === "REQ") {
                    const [id, ...filters] = rest as [string, ...Filter[]];
                    socket.subscriptions.set(id, filters);
                    // Like a real relay, it keeps no ephemeral events (NIP-46's kind 24133 among them).
                    for (const event of received) {
                        const ephemeral = event.kind >= 20000 && event.kind < 30000;
                        if (!ephemeral && matchFilters(filters, event)) socket.send(JSON.stringify(["EVENT", id, event]));
                    }
                    socket.send(JSON.stringify(["EOSE", id]));
                } else if (type === "CLOSE") {
                    socket.subscriptions.delete(rest[0]);
                } else if (type === "EVENT") {
                    const event = rest[0] as NostrEvent;
                    socket.send(JSON.stringify(["OK", event.id, true, ""]));
                    deliver(event);
                    const toSigner = event.kind === 24133 && event.tags.some(([name, value]) => name === "p" && value === remotePubkey);
                    if (toSigner) answer(event);
                }
            } catch { /* A socket of the previous page may already be closed. */ }
        });
    });

    return {
        received,
        methods,
        bunkerUrl: `bunker://${remotePubkey}?relay=${encodeURIComponent(RELAY)}`,
        /** Answers a nostrconnect:// URI as the signer app would after the user scans it. */
        async acceptNostrConnect(uri: string): Promise<void> {
            const url = new URL(uri);
            const clientPubkey = url.host || url.pathname.replace(/^\/\//, "");
            // The relay keeps no ephemeral events, so answer once the client listens.
            await expect.poll(() => [...sockets].some((socket) => [...socket.subscriptions.values()].some((filters) =>
                filters.some((filter) => filter.kinds?.includes(24133) && filter["#p"]?.includes(clientPubkey)))),
            ).toBe(true);
            reply(clientPubkey, { id: "connect", result: url.searchParams.get("secret") ?? "" });
        },
    };
}

async function open(page: Page, query = "") {
    await page.goto(`${clientOrigin}/?relay=${encodeURIComponent(RELAY)}${query}`);
    await expect(page.locator("body[data-ready='true']")).toBeAttached({ timeout: 30_000 });
}

/** Sets a field through evaluate so credentials stay out of action diagnostics. */
async function setValue(input: Locator, value: string) {
    await input.evaluate((element, next) => {
        (element as HTMLInputElement).value = next;
        element.dispatchEvent(new Event("input", { bubbles: true }));
    }, value);
}

async function loginWithNsec(page: Page, nsec: string, storage: "plain" | "encrypted" | "passkey" | "none") {
    await setValue(page.locator("#nsec"), nsec);
    await page.locator(`input[name="storage"][value="${storage}"]`).check();
    if (storage === "encrypted") await setValue(page.locator("#password"), PASSWORD);
    await page.locator("#nsec-login").click();
}

async function expectSignedIn(page: Page, pubkey: string, method: string) {
    await expect(page.locator("#status")).toHaveAttribute("data-pubkey", pubkey, { timeout: 15_000 });
    await expect(page.locator("#status")).toHaveAttribute("data-method", method);
    await expect(page.locator("#account")).toBeVisible();
}

/** Posts through the Lite composer and returns the event the relay received. */
async function post(page: Page, received: NostrEvent[], text: string): Promise<NostrEvent> {
    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    await editor.click();
    await editor.pressSequentially(text);
    await composer.locator("button.post-button").click();
    await expect(editor).toHaveText("", { timeout: 15_000 });
    await expect.poll(() => received.find((event) => event.content === text), { timeout: 15_000 }).toBeTruthy();
    const event = received.find((candidate) => candidate.content === text)!;
    await expect(page.locator(`#published [data-event-id="${event.id}"]`)).toBeVisible();
    return event;
}

function expectNote(event: NostrEvent, pubkey: string, text: string) {
    expect(verifyEvent(event)).toBe(true);
    expect(event).toMatchObject({ kind: 1, pubkey, content: text });
}

async function logout(page: Page) {
    await page.locator("#logout").click();
    await expect(page.locator("#status")).not.toHaveAttribute("data-pubkey", /./);
    await expect(page.locator("#login")).toBeVisible();
    await page.reload();
    await expect(page.locator("body[data-ready='true']")).toBeAttached({ timeout: 30_000 });
    await expect(page.locator("#login")).toBeVisible();
    await expect(page.locator("#status")).not.toHaveAttribute("data-pubkey", /./);
}

function storedItem(page: Page, key: string) {
    return page.evaluate((name) => localStorage.getItem(name), key);
}

test("a plain nsec logs in, posts, comes back after a reload and logs out", async ({ page }) => {
    const user = createAccount();
    const received = await routeRelay(page);
    await open(page);

    await loginWithNsec(page, user.nsec, "plain");
    await expectSignedIn(page, user.pubkey, "nsec");
    expectNote(await post(page, received, "plain nsec note"), user.pubkey, "plain nsec note");

    await page.reload();
    await expect(page.locator("body[data-ready='true']")).toBeAttached({ timeout: 30_000 });
    await expectSignedIn(page, user.pubkey, "nsec");
    expectNote(await post(page, received, "after reload"), user.pubkey, "after reload");

    await logout(page);
    expect(await storedItem(page, `minimal-login-client:secret-key-${user.pubkey}`)).toBeNull();
});

test("an NIP-49 key asks for its password after a reload", async ({ page }) => {
    const user = createAccount();
    const received = await routeRelay(page);
    await open(page);

    await loginWithNsec(page, user.nsec, "encrypted");
    await expectSignedIn(page, user.pubkey, "nsec");
    expect(await storedItem(page, `minimal-login-client:secret-key-${user.pubkey}`)).toMatch(/^ncryptsec1/);
    expectNote(await post(page, received, "encrypted note"), user.pubkey, "encrypted note");

    await page.reload();
    await expect(page.locator("#unlock")).toBeVisible({ timeout: 30_000 });
    await expect(page.locator("#unlock-passkey-button")).toBeHidden();
    await setValue(page.locator("#unlock-password"), "wrong password");
    await page.locator("#unlock-password-button").click();
    await expect(page.locator("#message")).toContainText("wrong-password", { timeout: 15_000 });
    await setValue(page.locator("#unlock-password"), PASSWORD);
    await page.locator("#unlock-password-button").click();
    await expectSignedIn(page, user.pubkey, "nsec");
    expectNote(await post(page, received, "unlocked note"), user.pubkey, "unlocked note");

    await logout(page);
    expect(await storedItem(page, `minimal-login-client:secret-key-${user.pubkey}`)).toBeNull();
});

test("a key kept only in memory ends with the page", async ({ page }) => {
    const user = createAccount();
    const received = await routeRelay(page);
    await open(page);

    await loginWithNsec(page, user.nsec, "none");
    await expectSignedIn(page, user.pubkey, "nsec");
    expectNote(await post(page, received, "memory note"), user.pubkey, "memory note");
    expect(await storedItem(page, `minimal-login-client:secret-key-${user.pubkey}`)).toBeNull();

    await page.reload();
    await expect(page.locator("body[data-ready='true']")).toBeAttached({ timeout: 30_000 });
    await expect(page.locator("#login")).toBeVisible();
    await expect(page.locator("#status")).not.toHaveAttribute("data-pubkey", /./);
});

test("a passkey-protected key unlocks with the passkey after a reload", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "The virtual authenticator is a Chromium DevTools feature.");
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("WebAuthn.enable");
    await cdp.send("WebAuthn.addVirtualAuthenticator", {
        options: {
            protocol: "ctap2",
            transport: "internal",
            hasResidentKey: true,
            hasUserVerification: true,
            isUserVerified: true,
            hasPrf: true,
            automaticPresenceSimulation: true,
        },
    });
    const user = createAccount();
    const received = await routeRelay(page);
    await open(page);

    await loginWithNsec(page, user.nsec, "passkey");
    await expectSignedIn(page, user.pubkey, "nsec");
    expect(await storedItem(page, `minimal-login-client:secret-key-${user.pubkey}`)).toBeNull();
    const record = await storedItem(page, `minimal-login-client:secret-key-passkey-${user.pubkey}`);
    expect(record).toBeTruthy();
    expect(record).not.toContain(user.nsec);
    expectNote(await post(page, received, "passkey note"), user.pubkey, "passkey note");

    await page.reload();
    await expect(page.locator("#unlock")).toBeVisible({ timeout: 30_000 });
    await expect(page.locator("#unlock-password-form")).toBeHidden();
    await page.locator("#unlock-passkey-button").click();
    await expectSignedIn(page, user.pubkey, "nsec");
    expectNote(await post(page, received, "passkey unlocked note"), user.pubkey, "passkey unlocked note");

    await logout(page);
    expect(await storedItem(page, `minimal-login-client:secret-key-passkey-${user.pubkey}`)).toBeNull();
});

test("a NIP-07 extension logs in, signs, comes back after a reload and logs out", async ({ page }) => {
    const user = createAccount();
    const signed: EventTemplate[] = [];
    await page.exposeFunction("__minimalClientSign", (template: EventTemplate) => {
        signed.push(template);
        return finalizeEvent(template, user.key);
    });
    await page.addInitScript((pubkey) => {
        const sign = (window as unknown as { __minimalClientSign(template: unknown): Promise<unknown> }).__minimalClientSign;
        (window as unknown as { nostr: unknown }).nostr = {
            getPublicKey: async () => pubkey,
            signEvent: (template: unknown) => sign(template),
        };
    }, user.pubkey);
    const received = await routeRelay(page);
    await open(page);

    await page.locator("#nip07-login").click();
    await expectSignedIn(page, user.pubkey, "nip07");
    expectNote(await post(page, received, "nip07 note"), user.pubkey, "nip07 note");
    expect(signed).toHaveLength(1);

    await page.reload();
    await expect(page.locator("body[data-ready='true']")).toBeAttached({ timeout: 30_000 });
    await expectSignedIn(page, user.pubkey, "nip07");
    expectNote(await post(page, received, "nip07 after reload"), user.pubkey, "nip07 after reload");
    expect(signed).toHaveLength(2);

    await logout(page);
});

function nip46SessionItem(page: Page, pubkey: string) {
    return storedItem(page, `minimal-login-client:nip46-session-${pubkey}`);
}

test("a bunker logs in, signs remotely, comes back after a reload and disconnects", async ({ page }) => {
    test.setTimeout(90_000);
    const user = createAccount();
    const relay = await routeRelayWithSigner(page, user);
    await open(page);

    await setValue(page.locator("#bunker-url"), relay.bunkerUrl);
    await page.locator("#bunker-login").click();
    await expectSignedIn(page, user.pubkey, "nip46");
    expectNote(await post(page, relay.received, "bunker note"), user.pubkey, "bunker note");
    expect(relay.methods).toContain("sign_event");
    const saved = await nip46SessionItem(page, user.pubkey);
    expect(saved).toBeTruthy();
    // The client key is sealed with a key that stays in this browser.
    expect(JSON.parse(saved!)).not.toHaveProperty("clientSecretKeyHex");

    await page.reload();
    await expect(page.locator("body[data-ready='true']")).toBeAttached({ timeout: 30_000 });
    await expectSignedIn(page, user.pubkey, "nip46");
    expectNote(await post(page, relay.received, "bunker after reload"), user.pubkey, "bunker after reload");

    await logout(page);
    expect(await nip46SessionItem(page, user.pubkey)).toBeNull();
});

test("a nostrconnect URI logs in once the signer answers it", async ({ page }) => {
    test.setTimeout(90_000);
    const user = createAccount();
    const relay = await routeRelayWithSigner(page, user);
    await open(page, `&nip46-relay=${encodeURIComponent(RELAY)}`);

    await page.locator("#nostrconnect-start").click();
    const uri = page.locator("#nostrconnect-uri");
    await expect(uri).toHaveText(/^nostrconnect:\/\//, { timeout: 15_000 });
    await relay.acceptNostrConnect((await uri.textContent())!);
    await expectSignedIn(page, user.pubkey, "nip46");
    await expect(page.locator("#nostrconnect")).toBeHidden();
    expectNote(await post(page, relay.received, "nostrconnect note"), user.pubkey, "nostrconnect note");

    await page.reload();
    await expect(page.locator("body[data-ready='true']")).toBeAttached({ timeout: 30_000 });
    await expectSignedIn(page, user.pubkey, "nip46");

    await logout(page);
    expect(await nip46SessionItem(page, user.pubkey)).toBeNull();
});

test("Nosskey asks in its iframe, signs there and comes back after a reload without asking", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Nosskey's default client needs WebAuthn in the page.");
    test.setTimeout(60_000);
    const user = createAccount();
    let frames = 0;
    await page.exposeFunction("__minimalClientNosskeySign", (template: EventTemplate) => finalizeEvent(template, user.key));
    await page.exposeFunction("__minimalClientNosskeyPubkey", () => user.pubkey);
    // nosskey.app is replaced with a page that speaks the same postMessage
    // protocol (nosskey-iframe); whether the real one serves this origin is
    // left to a manual check (docs/AUTH_ARCHITECTURE.md).
    await page.route("https://nosskey.app/**", (route) => {
        frames++;
        return route.fulfill({ contentType: "text/html", body: `
            <button id="approve">Approve</button>
            <button id="decline">Decline</button>
            <script>
            const origin = ${JSON.stringify(clientOrigin)};
            let request;
            const send = (data) => parent.postMessage(data, origin);
            addEventListener("message", (event) => {
                if (event.origin !== origin || event.data.type !== "nosskey:request") return;
                request = event.data;
                send({ type: "nosskey:visibility", visible: true });
            });
            const respond = (payload) => {
                send({ type: "nosskey:visibility", visible: false });
                send({ type: "nosskey:response", id: request.id, ...payload });
            };
            document.querySelector("#decline").onclick = () => respond({ error: { code: "USER_REJECTED", message: "Declined" } });
            document.querySelector("#approve").onclick = async () => respond({
                result: request.method === "signEvent"
                    ? await window.__minimalClientNosskeySign(request.params.event)
                    : await window.__minimalClientNosskeyPubkey(),
            });
            send({ type: "nosskey:ready" });
            </script>` });
    });
    const received = await routeRelay(page);
    await open(page);
    expect(frames).toBe(0);

    const approval = page.frameLocator("#nosskey-frame iframe");
    await page.locator("#nosskey-login").click();
    await approval.locator("#decline").click();
    await expect(page.locator("#message")).toContainText("declined");
    await expect(page.locator("#nosskey-layer")).toBeHidden();

    await page.locator("#nosskey-login").click();
    await expect(page.locator("#nosskey-layer")).toBeVisible();
    await approval.locator("#approve").click();
    await expectSignedIn(page, user.pubkey, "nosskey");
    await expect(page.locator("#nosskey-layer")).toBeHidden();

    await page.reload();
    await expect(page.locator("body[data-ready='true']")).toBeAttached({ timeout: 30_000 });
    await expectSignedIn(page, user.pubkey, "nosskey");
    const before = frames;
    const composer = page.locator("ehagaki-composer");
    await composer.locator(".tiptap-editor").click();
    await composer.locator(".tiptap-editor").pressSequentially("nosskey note");
    await composer.locator("button.post-button").click();
    await approval.locator("#approve").click();
    await expect.poll(() => received.find((event) => event.content === "nosskey note"), { timeout: 15_000 }).toBeTruthy();
    expectNote(received.find((event) => event.content === "nosskey note")!, user.pubkey, "nosskey note");
    expect(frames).toBe(before + 1);

    await logout(page);
});
