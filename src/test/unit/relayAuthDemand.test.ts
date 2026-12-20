import { afterEach, describe, expect, it, vi } from "vitest";
import { Subject } from "rxjs";
import { createRxBackwardReq, createRxNostr, noopSigner, type ConnectionStatePacket, type MessagePacket, type RxNostr } from "rx-nostr";
import { finalizeEvent, generateSecretKey, getPublicKey, verifyEvent, type EventTemplate } from "nostr-tools";
import { createNip42Authenticator } from "@ehagaki/nostr-login-core/nip42";
import type { NostrAuthContext } from "@ehagaki/nostr-login-core/nostrAuthService";
import {
    createRelayAuthDemandGate,
    relayAuthModeForLogin,
    requestRelayAuth,
    RelayAuthDemandDisposedError,
} from "../../lib/relayAuthDemand";
import type { AuthState } from "../../lib/types";

const RELAY = "wss://auth.example/";

function fakePackets() {
    const all = new Subject<MessagePacket>();
    const states = new Subject<ConnectionStatePacket>();
    return {
        all, states,
        rx: { createAllMessageObservable: () => all.asObservable(), createConnectionStateObservable: () => states.asObservable() },
    };
}

/** Settles in a later task if it is going to settle at all. */
async function settled(promise: Promise<unknown>): Promise<boolean> {
    let done = false;
    promise.then(() => { done = true; }, () => { done = true; });
    await new Promise((resolve) => setTimeout(resolve, 0));
    return done;
}

describe("relayAuthModeForLogin", () => {
    it("holds AUTH for Nosskey, skips it for npub and signs eagerly otherwise", () => {
        expect(relayAuthModeForLogin("nosskey")).toBe("on-demand");
        expect(relayAuthModeForLogin("npub")).toBe("off");
        for (const type of ["nsec", "nip07", "nip46", "parentClient"] as const) {
            expect(relayAuthModeForLogin(type)).toBe("eager");
        }
    });
});

describe("createRelayAuthDemandGate", () => {
    it("releases a held challenge only when that relay answers auth-required", async () => {
        const gate = createRelayAuthDemandGate();
        const { all, rx } = fakePackets();
        gate.observe(rx);
        const wait = gate.waitForDemand(RELAY);

        all.next({ from: RELAY, type: "CLOSED", subId: "a", notice: "restricted: no", message: ["CLOSED", "a", "restricted: no"] });
        all.next({ from: RELAY, type: "OK", eventId: "e", ok: true, notice: "", message: ["OK", "e", true, ""] });
        all.next({ from: "wss://other.example/", type: "CLOSED", subId: "b", notice: "auth-required: x", message: ["CLOSED", "b", "auth-required: x"] });
        expect(await settled(wait)).toBe(false);

        all.next({ from: RELAY, type: "OK", eventId: "e", ok: false, notice: "auth-required: sign in", message: ["OK", "e", false, "auth-required: sign in"] });
        expect(await settled(wait)).toBe(true);
        gate.dispose();
    });

    it("answers the next challenge at once when the relay refused before sending it", async () => {
        const gate = createRelayAuthDemandGate();
        const { all, rx } = fakePackets();
        gate.observe(rx);
        all.next({ from: RELAY, type: "CLOSED", subId: "a", notice: "auth-required: x", message: ["CLOSED", "a", "auth-required: x"] });

        await expect(gate.waitForDemand("wss://auth.example")).resolves.toBeUndefined();
        // The refusal is spent: a later challenge waits again.
        expect(await settled(gate.waitForDemand(RELAY))).toBe(false);
        gate.dispose();
    });

    it("forgets a refusal and a held challenge when the connection closes", async () => {
        const gate = createRelayAuthDemandGate();
        const { all, states, rx } = fakePackets();
        gate.observe(rx);
        const stale = gate.waitForDemand(RELAY);
        states.next({ from: RELAY, state: "dormant" });
        all.next({ from: RELAY, type: "CLOSED", subId: "a", notice: "auth-required: x", message: ["CLOSED", "a", "auth-required: x"] });
        expect(await settled(stale)).toBe(false);

        states.next({ from: RELAY, state: "connecting" });
        expect(await settled(gate.waitForDemand(RELAY))).toBe(false);
        gate.dispose();
    });

    it("lets the app ask for AUTH through the rx-nostr instance it follows", async () => {
        const gate = createRelayAuthDemandGate();
        const { rx } = fakePackets();
        gate.observe(rx);
        const wait = gate.waitForDemand(RELAY);
        requestRelayAuth({}, RELAY);
        expect(await settled(wait)).toBe(false);
        requestRelayAuth(rx, RELAY);
        expect(await settled(wait)).toBe(true);
        gate.dispose();
    });

    it("stops answering once its rx-nostr instance is disposed", async () => {
        const gate = createRelayAuthDemandGate();
        const { all, rx } = fakePackets();
        gate.observe(rx);
        all.complete();
        await expect(gate.waitForDemand(RELAY)).rejects.toBeInstanceOf(RelayAuthDemandDisposedError);
    });
});

type SocketEvent = { data?: string; type?: string; code?: number; reason?: string };
type RelayMode = "announce" | "read" | "write" | "refuse-first";

class AuthRelaySocket {
    static mode: RelayMode = "announce";
    static instances: AuthRelaySocket[] = [];
    static stored: unknown;
    readyState = 0;
    authed = false;
    challenged = false;
    sent: unknown[][] = [];
    private listeners = new Map<string, Set<(event?: SocketEvent) => void>>();
    constructor(readonly url: string) {
        AuthRelaySocket.instances.push(this);
        queueMicrotask(() => { this.readyState = 1; this.dispatch("open"); });
    }
    addEventListener(type: string, callback: (event?: SocketEvent) => void) {
        const callbacks = this.listeners.get(type) ?? new Set(); callbacks.add(callback); this.listeners.set(type, callbacks);
    }
    removeEventListener(type: string, callback: (event?: SocketEvent) => void) { this.listeners.get(type)?.delete(callback); }
    send(data: string) {
        const message = JSON.parse(data) as unknown[];
        this.sent.push(message);
        queueMicrotask(() => this.respond(message));
    }
    close() { this.readyState = 3; this.dispatch("close", { type: "close", code: 1000, reason: "" }); }
    private receive(message: unknown[]) { this.dispatch("message", { type: "message", data: JSON.stringify(message) }); }
    private challenge() {
        if (this.challenged) return;
        this.challenged = true;
        this.receive(["AUTH", "challenge-1"]);
    }
    private respond(message: unknown[]) {
        const mode = AuthRelaySocket.mode;
        const [type] = message;
        if (type === "AUTH") {
            const event = message[1] as { id: string; kind: number; tags: string[][] };
            this.authed = verifyEvent(event as never) && event.kind === 22242
                && event.tags.some(([name, value]) => name === "challenge" && value === "challenge-1");
            this.receive(["OK", event.id, this.authed, this.authed ? "" : "auth-required: bad"]);
            return;
        }
        const needsAuth = (mode === "read" || mode === "refuse-first") && type === "REQ" || mode === "write" && type === "EVENT";
        if (mode !== "refuse-first") this.challenge();
        if (type === "REQ") {
            const subId = message[1] as string;
            if (needsAuth && !this.authed) {
                this.receive(["CLOSED", subId, "auth-required: sign in"]);
                if (mode === "refuse-first") this.challenge();
                return;
            }
            if (AuthRelaySocket.stored) this.receive(["EVENT", subId, AuthRelaySocket.stored]);
            this.receive(["EOSE", subId]);
        } else if (type === "EVENT") {
            const event = message[1] as { id: string };
            if (needsAuth && !this.authed) this.receive(["OK", event.id, false, "auth-required: sign in"]);
            else this.receive(["OK", event.id, true, ""]);
        }
    }
    private dispatch(type: string, event?: SocketEvent) { this.listeners.get(type)?.forEach((callback) => callback(event)); }
}

const runtimes = new Set<RxNostr>();
afterEach(() => {
    runtimes.forEach((runtime) => runtime.dispose()); runtimes.clear();
    AuthRelaySocket.instances = []; AuthRelaySocket.stored = undefined;
    vi.restoreAllMocks();
});

function nosskeySession(mode: RelayMode) {
    AuthRelaySocket.mode = mode;
    vi.spyOn(console, "debug").mockImplementation(() => undefined);
    const secret = generateSecretKey();
    const pubkey = getPublicKey(secret);
    const authState: { value: AuthState } = {
        value: { type: "nosskey", isAuthenticated: true, pubkey, npub: "", nprofile: "", isValid: true, isInitialized: true, isExtensionLogin: false },
    };
    // Stands in for the passkey approval: every call is one prompt.
    const signEvent = vi.fn(async (template: EventTemplate) => finalizeEvent(template, secret));
    const context: NostrAuthContext = {
        authState,
        signerProviders: {
            nip07: () => null, nip46: () => null, parentClient: () => null,
            nosskey: () => ({ getPublicKey: async () => pubkey, signEvent }),
            getSecretKey: () => null, createSecretKeySigner: () => ({}),
        },
    };
    const gate = createRelayAuthDemandGate();
    const rx = createRxNostr({
        authenticator: createNip42Authenticator(context, pubkey, { waitForDemand: gate.waitForDemand }),
        skipFetchNip11: true, skipVerify: true, retry: { strategy: "off" }, websocketCtor: AuthRelaySocket as never,
    });
    runtimes.add(rx);
    gate.observe(rx);
    rx.setDefaultRelays([RELAY]);
    return { rx, secret, pubkey, signEvent };
}

function fetchOnce(rx: RxNostr, author: string): Promise<string[]> {
    return new Promise((resolve, reject) => {
        const ids: string[] = [];
        const req = createRxBackwardReq();
        rx.use(req).subscribe({ next: (packet) => ids.push(packet.event.id), complete: () => resolve(ids), error: reject });
        req.emit({ kinds: [1], authors: [author] });
        req.over();
    });
}

const authMessages = () => AuthRelaySocket.instances.flatMap((socket) => socket.sent.filter(([type]) => type === "AUTH"));

describe("Nosskey NIP-42 AUTH with installed rx-nostr", () => {
    it("never asks for a passkey when a relay only announces a challenge", async () => {
        const { rx, secret, pubkey, signEvent } = nosskeySession("announce");
        const stored = finalizeEvent({ kind: 1, created_at: 1, content: "public", tags: [] }, secret);
        AuthRelaySocket.stored = stored;

        await expect(fetchOnce(rx, pubkey)).resolves.toEqual([stored.id]);
        expect(signEvent).not.toHaveBeenCalled();
        expect(authMessages()).toHaveLength(0);
    });

    it.each(["read", "refuse-first"] as const)("signs AUTH once and reads from a relay that requires it (%s)", async (mode) => {
        const { rx, secret, pubkey, signEvent } = nosskeySession(mode);
        const stored = finalizeEvent({ kind: 1, created_at: 1, content: "members only", tags: [] }, secret);
        AuthRelaySocket.stored = stored;

        await expect(fetchOnce(rx, pubkey)).resolves.toEqual([stored.id]);
        expect(signEvent).toHaveBeenCalledTimes(1);
        expect(signEvent.mock.calls[0][0]).toMatchObject({
            kind: 22242, content: "", tags: [["relay", expect.stringMatching(/^wss:\/\/auth\.example\/?$/)], ["challenge", "challenge-1"]],
        });
        expect(authMessages()).toHaveLength(1);

        // The authenticated connection serves later reads without another prompt.
        await expect(fetchOnce(rx, pubkey)).resolves.toEqual([stored.id]);
        expect(signEvent).toHaveBeenCalledTimes(1);
    });

    it("signs AUTH and resends a post that the relay refused with auth-required", async () => {
        const { rx, secret, signEvent } = nosskeySession("write");
        const post = finalizeEvent({ kind: 1, created_at: 1, content: "hello", tags: [] }, secret);

        const results = await new Promise<Array<{ ok: boolean; done: boolean }>>((resolve, reject) => {
            const packets: Array<{ ok: boolean; done: boolean }> = [];
            rx.send(post, { signer: noopSigner() }).subscribe({ next: ({ ok, done }) => packets.push({ ok, done }), complete: () => resolve(packets), error: reject });
        });

        expect(results.at(-1)).toEqual({ ok: true, done: true });
        expect(signEvent).toHaveBeenCalledTimes(1);
        expect(signEvent.mock.calls[0][0].kind).toBe(22242);
        expect(AuthRelaySocket.instances[0].sent.filter(([type]) => type === "EVENT")).toHaveLength(2);
    });
});
