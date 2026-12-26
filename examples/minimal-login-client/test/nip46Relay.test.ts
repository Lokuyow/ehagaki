import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
    finalizeEvent, generateSecretKey, getPublicKey, matchFilters, nip44, verifyEvent,
    type EventTemplate, type Filter, type NostrEvent,
} from "nostr-tools";
import { useWebSocketImplementation } from "nostr-tools/pool";
import { MemoryStorage, account, createClient, signNote } from "./support";
import { LOGIN_STORAGE_KEYS } from "../src/session";

// The package's real Nip46Service and nostr-tools' BunkerSigner, over an
// in-memory relay with a remote signer on it: the same signer the E2E test
// runs (src/test/e2e/minimalLoginClient.spec.ts), without a browser.

const RELAY = "wss://relay.minimal-login-client.test/";
const user = account();
const remoteKey = generateSecretKey();
const remotePubkey = getPublicKey(remoteKey);
const events: NostrEvent[] = [];
const methods: string[] = [];
const sockets = new Set<FakeRelaySocket>();
/** Whether the relay keeps ephemeral events for a while, as strfry does. */
let keepsEphemeral = false;
/** While set, the signer answers only when it is called, as when the user has to approve first. */
let approvals: (() => void)[] | null = null;
/** While set, the signer's answer to `switch_relays`; it does not know the method otherwise. */
let switchRelaysAnswer: { result: string | null } | null = null;

/** The file is done. A logout still tells the signer in the background, and jsdom is gone by the time it is answered. */
let ended = false;

/** Whether some socket listens for kind 24133 events addressed to the pubkey. */
function isListeningFor(pubkey: string): boolean {
    return [...sockets].some((socket) => [...socket.subscriptions.values()].some((filters) => filters.some((filter) =>
        filter.kinds?.includes(24133) && filter["#p"]?.includes(pubkey))));
}

function isEphemeral(event: NostrEvent): boolean {
    return event.kind >= 20000 && event.kind < 30000;
}

function deliver(event: NostrEvent): void {
    events.push(event);
    for (const socket of sockets) {
        for (const [id, filters] of socket.subscriptions) {
            if (matchFilters(filters, event)) socket.receive(["EVENT", id, event]);
        }
    }
}

function reply(clientPubkey: string, payload: { id: string; result?: string | null; error?: string }): void {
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
        case "sign_event":
            return reply(request.pubkey, { id, result: JSON.stringify(finalizeEvent(JSON.parse(params[0]) as EventTemplate, user.key)) });
        case "nip44_encrypt":
            return reply(request.pubkey, { id, result: nip44.v2.encrypt(params[1], nip44.v2.utils.getConversationKey(user.key, params[0])) });
        case "nip44_decrypt": {
            try {
                return reply(request.pubkey, { id, result: nip44.v2.decrypt(params[1], nip44.v2.utils.getConversationKey(user.key, params[0])) });
            } catch {
                return reply(request.pubkey, { id, error: "the signer's own text" });
            }
        }
        case "switch_relays":
            return reply(request.pubkey, switchRelaysAnswer ? { id, ...switchRelaysAnswer } : { id, error: "unknown method" });
        default: return reply(request.pubkey, { id, error: "unknown method" });
    }
}

/** A WebSocket to the in-memory relay. */
class FakeRelaySocket extends EventTarget {
    static readonly CONNECTING = 0;
    static readonly OPEN = 1;
    static readonly CLOSING = 2;
    static readonly CLOSED = 3;
    readyState = 0;
    binaryType = "blob";
    readonly url: string;
    readonly subscriptions = new Map<string, Filter[]>();
    onopen: ((event: Event) => void) | null = null;
    onmessage: ((event: MessageEvent) => void) | null = null;
    onclose: ((event: CloseEvent) => void) | null = null;
    onerror: ((event: Event) => void) | null = null;

    constructor(url: string | URL) {
        super();
        this.url = String(url);
        sockets.add(this);
        setTimeout(() => {
            this.readyState = 1;
            this.fire(new Event("open"), this.onopen);
        });
    }

    private fire<E extends Event>(event: E, handler: ((event: E) => void) | null): void {
        if (ended) return;
        this.dispatchEvent(event);
        handler?.(event);
    }

    receive(message: unknown): void {
        setTimeout(() => {
            if (this.readyState === 1) this.fire(new MessageEvent("message", { data: JSON.stringify(message) }), this.onmessage);
        });
    }

    send(data: string): void {
        if (this.readyState !== 1) return;
        const [type, ...rest] = JSON.parse(data);
        if (type === "REQ") {
            const [id, ...filters] = rest as [string, ...Filter[]];
            this.subscriptions.set(id, filters);
            // Most relays keep no ephemeral events (NIP-46's kind 24133 among them).
            for (const event of events) {
                if ((keepsEphemeral || !isEphemeral(event)) && matchFilters(filters, event)) this.receive(["EVENT", id, event]);
            }
            this.receive(["EOSE", id]);
        } else if (type === "CLOSE") {
            this.subscriptions.delete(rest[0]);
        } else if (type === "EVENT") {
            const event = rest[0] as NostrEvent;
            this.receive(["OK", event.id, true, ""]);
            deliver(event);
            if (event.kind === 24133 && event.tags.some(([name, value]) => name === "p" && value === remotePubkey)) {
                if (approvals) approvals.push(() => answer(event));
                else answer(event);
            }
        }
    }

    /** Dead without a sign, as after the page was in a phone's background. */
    freeze(): void {
        this.readyState = 0;
        sockets.delete(this);
    }

    close(): void {
        if (this.readyState === 3) return;
        this.readyState = 3;
        sockets.delete(this);
        this.fire(new CloseEvent("close", { code: 1000 }), this.onclose);
    }
}

let Nip46Service: typeof import("keytten-core/nip46Service").Nip46Service;
const originalWebSocket = globalThis.WebSocket;

beforeAll(async () => {
    // The package's WebSocket wrapper extends the global WebSocket when it loads.
    vi.stubGlobal("WebSocket", FakeRelaySocket);
    useWebSocketImplementation(FakeRelaySocket);
    ({ Nip46Service } = await import("keytten-core/nip46Service"));
});

afterAll(() => {
    ended = true;
    vi.unstubAllGlobals();
    useWebSocketImplementation(originalWebSocket);
});

function newService() {
    return new Nip46Service({ storageKeys: LOGIN_STORAGE_KEYS, clientMetadata: { name: "minimal client test" } });
}

afterEach(() => {
    keepsEphemeral = false;
    approvals = null;
    switchRelaysAnswer = null;
});

const connections = {
    "are closed": () => { for (const socket of [...sockets]) socket.close(); },
    "die without a sign": () => { for (const socket of [...sockets]) socket.freeze(); },
};

describe.each(Object.entries(connections))("NIP-46 while the user is in a signer app on the same phone, and the connections %s", (_how, cut) => {
    it("finishes a login that was approved meanwhile", async () => {
        keepsEphemeral = true;
        const client = createClient(new MemoryStorage(), { nip46: newService() });
        const started = await client.startNostrConnect([RELAY]);
        if ("ok" in started) throw new Error(`nostrconnect did not start: ${started.error}`);
        const uri = new URL(started.uri);
        await vi.waitFor(() => expect(isListeningFor(uri.host)).toBe(true));

        cut();
        reply(uri.host, { id: "connect", result: uri.searchParams.get("secret") ?? "" });
        client.renewConnection();

        await expect(started.completion).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        expect(verifyEvent(await signNote(client))).toBe(true);
        client.logout();
    });

    it("takes the answer to the same URI after the return, if no relay kept the first one", async () => {
        const client = createClient(new MemoryStorage(), { nip46: newService() });
        const started = await client.startNostrConnect([RELAY]);
        if ("ok" in started) throw new Error(`nostrconnect did not start: ${started.error}`);
        const uri = new URL(started.uri);
        const secret = uri.searchParams.get("secret") ?? "";
        await vi.waitFor(() => expect(isListeningFor(uri.host)).toBe(true));

        cut();
        reply(uri.host, { id: "lost", result: secret });
        client.renewConnection();
        await vi.waitFor(() => expect(isListeningFor(uri.host)).toBe(true));
        reply(uri.host, { id: "again", result: secret });

        await expect(started.completion).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        client.logout();
    });

    it("gets a signature that was approved meanwhile, and signs again after it", async () => {
        keepsEphemeral = true;
        const client = createClient(new MemoryStorage(), { nip46: newService() });
        await client.loginWithBunker(`bunker://${remotePubkey}?relay=${encodeURIComponent(RELAY)}`);
        await vi.waitFor(() => expect(methods.at(-1)).toBe("switch_relays"));

        approvals = [];
        const waiting = approvals;
        const signing = signNote(client);
        await vi.waitFor(() => expect(waiting).toHaveLength(1));
        approvals = null;
        cut();
        waiting[0]();
        client.renewConnection();

        expect(verifyEvent(await signing)).toBe(true);
        expect(verifyEvent(await signNote(client))).toBe(true);
        client.logout();
    });

    it("signs on new connections when nothing was open", async () => {
        const client = createClient(new MemoryStorage(), { nip46: newService() });
        await client.loginWithBunker(`bunker://${remotePubkey}?relay=${encodeURIComponent(RELAY)}`);
        await vi.waitFor(() => expect(methods.at(-1)).toBe("switch_relays"));
        const asked = methods.length;

        cut();
        client.renewConnection();
        expect(sockets.size).toBe(0);
        expect(verifyEvent(await signNote(client))).toBe(true);
        // No round trip to the signer but the signature.
        expect(methods.slice(asked)).toEqual(["sign_event"]);
        client.logout();
    });
});

describe("NIP-46 over a relay", () => {
    it("encrypts and decrypts with the remote signer, and logs neither text", async () => {
        const logger = { debug: vi.fn(), warn: vi.fn(), error: vi.fn() };
        const service = new Nip46Service({
            storageKeys: LOGIN_STORAGE_KEYS, clientMetadata: { name: "minimal client test" }, logger,
        });
        const client = createClient(new MemoryStorage(), { nip46: service });
        await client.loginWithBunker(`bunker://${remotePubkey}?relay=${encodeURIComponent(RELAY)}`);
        const [other, third] = [account(), account()];
        const shared = nip44.v2.utils.getConversationKey(other.key, user.pubkey);
        const cipher = (await client.createAuthService().getEventSigner()).nip44!;

        const payload = await cipher.encrypt(other.pubkey, "for the other side");
        expect(nip44.v2.decrypt(payload, shared)).toBe("for the other side");
        await expect(cipher.decrypt(other.pubkey, nip44.v2.encrypt("from the other side", shared))).resolves.toBe("from the other side");
        // Sealed with a key the signer does not share with that side.
        await expect(cipher.decrypt(third.pubkey, payload)).rejects.toBeDefined();
        expect(methods).toEqual(expect.arrayContaining(["nip44_encrypt", "nip44_decrypt"]));

        const logged = JSON.stringify([logger.debug.mock.calls, logger.warn.mock.calls, logger.error.mock.calls]);
        expect(logged).toContain("nip44_decrypt");
        for (const text of ["other side", "own text", payload, other.pubkey]) expect(logged).not.toContain(text);
        client.logout();
    });

    it("logs in with a bunker URL, signs remotely, restores after a reload and disconnects", async () => {
        const storage = new MemoryStorage();
        const client = createClient(storage, { nip46: newService() });

        await expect(client.loginWithBunker(`bunker://${remotePubkey}?relay=${encodeURIComponent(RELAY)}`))
            .resolves.toEqual({ ok: true, pubkey: user.pubkey });
        const note = await signNote(client);
        expect(verifyEvent(note)).toBe(true);
        expect(note.pubkey).toBe(user.pubkey);
        expect(methods).toEqual(expect.arrayContaining(["connect", "get_public_key", "sign_event"]));
        expect(storage.getItem(LOGIN_STORAGE_KEYS.nip46Session(user.pubkey))).toBeTruthy();

        const reloaded = createClient(storage, { nip46: newService() });
        await expect(reloaded.restore()).resolves.toEqual({ status: "restored", pubkey: user.pubkey });
        expect(verifyEvent(await signNote(reloaded))).toBe(true);

        reloaded.logout();
        expect(storage.getItem(LOGIN_STORAGE_KEYS.nip46Session(user.pubkey))).toBeNull();
        client.logout();
    });

    it("connects again by itself while an answer is expected", async () => {
        const client = createClient(new MemoryStorage(), { nip46: newService() });
        const started = await client.startNostrConnect([RELAY]);
        if ("ok" in started) throw new Error(`nostrconnect did not start: ${started.error}`);
        const uri = new URL(started.uri);
        await vi.waitFor(() => expect(isListeningFor(uri.host)).toBe(true));
        connections["are closed"]();
        await vi.waitFor(() => expect(isListeningFor(uri.host)).toBe(true), 5_000);
        reply(uri.host, { id: "connect", result: uri.searchParams.get("secret") ?? "" });
        await expect(started.completion).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        client.logout();
    });

    it("logs in when the signer answers the nostrconnect URI", async () => {
        const client = createClient(new MemoryStorage(), { nip46: newService() });
        const started = await client.startNostrConnect([RELAY]);
        if ("ok" in started) throw new Error(`nostrconnect did not start: ${started.error}`);

        const uri = new URL(started.uri);
        // A signer app answers once the user scans the URI; by then the client's
        // subscription (sent a few ticks after `ready`) is on the relay.
        await vi.waitFor(() => expect(isListeningFor(uri.host)).toBe(true));
        reply(uri.host, { id: "connect", result: uri.searchParams.get("secret") ?? "" });
        await expect(started.completion).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        expect(verifyEvent(await signNote(client))).toBe(true);
        client.logout();
    });

    // nostr-tools drops such an answer before 2.25.3, and takes it as a failure or a result from then on.
    it.each([null, ""])("logs in when the signer answers switch_relays with the result %j", async (result) => {
        switchRelaysAnswer = { result };
        const client = createClient(new MemoryStorage(), { nip46: newService() });
        const started = await client.startNostrConnect([RELAY]);
        if ("ok" in started) throw new Error(`nostrconnect did not start: ${started.error}`);

        const uri = new URL(started.uri);
        await vi.waitFor(() => expect(isListeningFor(uri.host)).toBe(true));
        reply(uri.host, { id: "connect", result: uri.searchParams.get("secret") ?? "" });
        await expect(started.completion).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        expect(verifyEvent(await signNote(client))).toBe(true);
        client.logout();
    });
});
