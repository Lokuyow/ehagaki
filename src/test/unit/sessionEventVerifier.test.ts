import { getSignature, verifier } from "@rx-nostr/crypto";
import { bytesToHex } from "nostr-tools/utils";
import { finalizeEvent, generateSecretKey, verifyEvent } from "nostr-tools";
import { createRxBackwardReq, createRxNostr } from "rx-nostr";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSessionEventVerifier, verifySignatureOverConfirmedId } from "../../lib/postHistoryRawEventVerification";
import type { NostrEvent } from "../../lib/types";

function signedEvent(kind = 1, content = "session verifier fixture", tags: string[][] = []): NostrEvent {
    return finalizeEvent({ kind, created_at: 1_700_000_000, content, tags }, generateSecretKey()) as NostrEvent;
}

class MockRelaySocket {
    static instances: MockRelaySocket[] = [];
    readyState = 0;
    sent: string[] = [];
    private readonly listeners = new Map<string, Set<(event?: unknown) => void>>();

    constructor(readonly url: string) {
        MockRelaySocket.instances.push(this);
        queueMicrotask(() => {
            this.readyState = 1;
            this.dispatch("open");
        });
    }

    addEventListener(type: string, callback: (event?: unknown) => void): void {
        const callbacks = this.listeners.get(type) ?? new Set();
        callbacks.add(callback);
        this.listeners.set(type, callbacks);
    }

    removeEventListener(type: string, callback: (event?: unknown) => void): void {
        this.listeners.get(type)?.delete(callback);
    }

    send(data: string): void {
        this.sent.push(data);
    }

    receive(message: unknown[]): void {
        this.dispatch("message", { type: "message", data: JSON.stringify(message) });
    }

    close(): void {
        this.readyState = 3;
        this.dispatch("close", { type: "close", code: 1000, reason: "" });
    }

    private dispatch(type: string, event?: unknown): void {
        for (const callback of this.listeners.get(type) ?? []) {
            callback(event);
        }
    }
}

async function waitForRelayRequests(expectedRelays: number): Promise<MockRelaySocket[]> {
    for (let attempt = 0; attempt < 30; attempt += 1) {
        const ready = MockRelaySocket.instances.filter((socket) =>
            socket.sent.some((raw) => JSON.parse(raw)[0] === "REQ"),
        );
        if (ready.length >= expectedRelays) {
            return ready;
        }
        await new Promise((resolve) => setTimeout(resolve, 0));
    }
    throw new Error("Mock relays did not receive REQ");
}

afterEach(() => {
    MockRelaySocket.instances = [];
    vi.restoreAllMocks();
});

describe("createSessionEventVerifier", () => {
    it("deduplicates sequential and concurrent wire-identical events across arbitrary authors and kinds", async () => {
        const events = [
            signedEvent(0, JSON.stringify({ name: "alice" })),
            signedEvent(1, "hello world", [["t", "nostr"]]),
            signedEvent(7, "+"),
            signedEvent(10002, "", [["r", "wss://relay.example/"]]),
        ];
        const base = vi.fn((input: NostrEvent) => verifyEvent(input));
        const sessionVerifier = createSessionEventVerifier(base);

        // Concurrent duplicates for all kinds share in-flight verification.
        const firstPass = await Promise.all(
            events.flatMap((event) => [
                sessionVerifier.verify(event),
                sessionVerifier.verify(structuredClone(event)),
            ]),
        );
        expect(firstPass).toEqual(Array(events.length * 2).fill(true));
        expect(base).toHaveBeenCalledTimes(events.length);

        // Subsequent duplicates hit the LRU cache.
        for (const event of events) {
            expect(await sessionVerifier.verify(structuredClone(event))).toBe(true);
        }
        expect(base).toHaveBeenCalledTimes(events.length);
    });

    it("rejects malformed events and mismatched IDs without calling baseVerifier", async () => {
        const valid = signedEvent();
        const base = vi.fn((input: NostrEvent) => verifyEvent(input));
        const sessionVerifier = createSessionEventVerifier(base);

        const malformedInputs = [
            null,
            undefined,
            {},
            { ...valid, content: undefined },
            { ...valid, tags: [["ok", 123]] },
            { ...valid, pubkey: valid.pubkey.toUpperCase() },
            { ...valid, id: "0".repeat(64) },
            { ...valid, content: "tampered content" },
            { ...valid, tags: [["t", "tampered"]] },
        ];

        for (const input of malformedInputs) {
            expect(await sessionVerifier.verify(input as NostrEvent)).toBe(false);
        }
        expect(base).not.toHaveBeenCalled();
    });

    it("does not reuse cache for a different valid signature on the same event ID", async () => {
        const secret = generateSecretKey();
        const event = finalizeEvent({ kind: 1, created_at: 1_700_000_000, content: "same id", tags: [] }, secret) as NostrEvent;
        // getSignature uses fresh auxiliary randomness, so it yields another valid signature for the same ID.
        const alternateSig = getSignature(event.id, bytesToHex(secret));
        const duplicate = { ...event, sig: alternateSig };
        expect(duplicate.sig).not.toBe(event.sig);

        const base = vi.fn((input: NostrEvent) => verifyEvent(input));
        const sessionVerifier = createSessionEventVerifier(base);

        expect(await sessionVerifier.verify(event)).toBe(true);
        expect(await sessionVerifier.verify(duplicate)).toBe(true);
        expect(base).toHaveBeenCalledTimes(2);
    });

    it("never caches false results or rejected promises and cleans up pending entries on rejection", async () => {
        const valid = signedEvent();
        const badSig = { ...valid, sig: "0".repeat(128) };
        const base = vi.fn((input: NostrEvent) => verifyEvent(input));
        const sessionVerifier = createSessionEventVerifier(base);

        expect(await sessionVerifier.verify(badSig)).toBe(false);
        expect(await sessionVerifier.verify(badSig)).toBe(false);
        expect(base).toHaveBeenCalledTimes(2);

        let shouldThrow = true;
        const flakyBase = vi.fn(async (input: NostrEvent) => {
            if (shouldThrow) throw new Error("transient verifier failure");
            return verifyEvent(input);
        });
        const flakyVerifier = createSessionEventVerifier(flakyBase);

        await expect(flakyVerifier.verify(valid)).rejects.toThrow("transient verifier failure");
        shouldThrow = false;
        expect(await flakyVerifier.verify(valid)).toBe(true);
        expect(await flakyVerifier.verify(valid)).toBe(true);
        expect(flakyBase).toHaveBeenCalledTimes(2);
    });

    it("enforces LRU capacity, pendingCapacity bounds, and capacity=0 disabling", async () => {
        const ev1 = signedEvent(1, "one");
        const ev2 = signedEvent(1, "two");
        const ev3 = signedEvent(1, "three");
        const base = vi.fn((input: NostrEvent) => verifyEvent(input));
        const lruVerifier = createSessionEventVerifier(base, 2);

        expect(await lruVerifier.verify(ev1)).toBe(true);
        expect(await lruVerifier.verify(ev2)).toBe(true);
        // Touch ev1 so ev2 becomes least-recently-used.
        expect(await lruVerifier.verify(ev1)).toBe(true);
        expect(base).toHaveBeenCalledTimes(2);

        expect(await lruVerifier.verify(ev3)).toBe(true);
        expect(base).toHaveBeenCalledTimes(3);

        // ev1 remains cached, while ev2 was evicted.
        expect(await lruVerifier.verify(ev1)).toBe(true);
        expect(base).toHaveBeenCalledTimes(3);
        expect(await lruVerifier.verify(ev2)).toBe(true);
        expect(base).toHaveBeenCalledTimes(4);

        // pendingCapacity = 2: first two share pending slot, third exceeds cap and runs independently.
        const resolvers: Array<(valid: boolean) => void> = [];
        const pendingBase = vi.fn(() => new Promise<boolean>((resolve) => resolvers.push(resolve)));
        const boundedPending = createSessionEventVerifier(pendingBase, 16, 2);
        const p1 = boundedPending.verify(ev1);
        const p2 = boundedPending.verify(ev2);
        const p3 = boundedPending.verify(ev3);
        const p1Dup = boundedPending.verify(structuredClone(ev1));
        const p3Dup = boundedPending.verify(structuredClone(ev3));
        await Promise.resolve();
        expect(pendingBase).toHaveBeenCalledTimes(4);
        resolvers.forEach((resolve) => resolve(true));
        expect(await Promise.all([p1, p2, p3, p1Dup, p3Dup])).toEqual([true, true, true, true, true]);

        // capacity = 0 disables LRU caching while still passing valid events.
        const uncachedBase = vi.fn((input: NostrEvent) => verifyEvent(input));
        const uncached = createSessionEventVerifier(uncachedBase, 0);
        expect(await uncached.verify(ev1)).toBe(true);
        expect(await uncached.verify(ev1)).toBe(true);
        expect(uncachedBase).toHaveBeenCalledTimes(2);
    });

    it("detects in-place mutation while async verification is pending", async () => {
        const resolvers: Array<(valid: boolean) => void> = [];
        const base = vi.fn(() => new Promise<boolean>((resolve) => resolvers.push(resolve)));
        const sessionVerifier = createSessionEventVerifier(base);

        const contentMutated = signedEvent(1, "original");
        const pContent = sessionVerifier.verify(contentMutated);
        await Promise.resolve();
        contentMutated.content = "mutated";

        const tagMutated = signedEvent(1, "tags", [["t", "a"]]);
        const pTag = sessionVerifier.verify(tagMutated);
        await Promise.resolve();
        tagMutated.tags[0][1] = "b";

        const sigMutated = signedEvent(1, "sig");
        const pSig = sessionVerifier.verify(sigMutated);
        await Promise.resolve();
        sigMutated.sig = "0".repeat(128);

        resolvers.forEach((resolve) => resolve(true));
        expect(await Promise.all([pContent, pTag, pSig])).toEqual([false, false, false]);
    });

    it("invalidates prior in-flight cache writes on clear()/dispose() and bypasses cache after dispose()", async () => {
        const event = signedEvent();
        let resolveFirst!: (valid: boolean) => void;
        const base = vi.fn(() => new Promise<boolean>((resolve) => { resolveFirst = resolve; }));
        const clearVerifier = createSessionEventVerifier(base);

        const pendingBeforeClear = clearVerifier.verify(event);
        await Promise.resolve();
        clearVerifier.clear();
        resolveFirst(true);
        expect(await pendingBeforeClear).toBe(true);

        // Result from pre-clear generation must not have populated the cache.
        const nextCheck = clearVerifier.verify(event);
        await Promise.resolve();
        expect(base).toHaveBeenCalledTimes(2);
        resolveFirst(true);
        expect(await nextCheck).toBe(true);

        // After dispose(), pre-dispose pending calls must not cache and subsequent calls bypass cache.
        const disposeBase = vi.fn(() => new Promise<boolean>((resolve) => { resolveFirst = resolve; }));
        const disposedVerifier = createSessionEventVerifier(disposeBase);
        const pendingBeforeDispose = disposedVerifier.verify(event);
        await Promise.resolve();
        disposedVerifier.dispose();
        resolveFirst(true);
        expect(await pendingBeforeDispose).toBe(true);

        const postDispose1 = disposedVerifier.verify(event);
        await Promise.resolve();
        resolveFirst(true);
        expect(await postDispose1).toBe(true);

        const postDispose2 = disposedVerifier.verify(event);
        await Promise.resolve();
        resolveFirst(true);
        expect(await postDispose2).toBe(true);
        expect(disposeBase).toHaveBeenCalledTimes(3);
    });

    it("deduplicates duplicate events across real RxNostr relays and disposes cache on rxNostr.dispose()", async () => {
        const valid = signedEvent(1, "multi-relay valid");
        const badSig = { ...signedEvent(1, "bad sig"), sig: "0".repeat(128) };
        const badId = { ...signedEvent(1, "bad id"), id: "0".repeat(64) };

        const baseSpy = vi.fn((event: NostrEvent) => verifier(event));
        const sessionVerifier = createSessionEventVerifier(baseSpy);
        const rxNostr = createRxNostr({
            verifier: sessionVerifier.verify,
            skipVerify: false,
            skipFetchNip11: true,
            retry: { strategy: "off" },
            websocketCtor: MockRelaySocket as never,
        });
        sessionVerifier.observe(rxNostr);

        const relays = ["wss://relay-a.example", "wss://relay-b.example"];
        const req = createRxBackwardReq("multi-relay");
        const received: Array<{ from: string; id: string }> = [];
        const sub = rxNostr.use(req, { on: { relays } }).subscribe((packet) => {
            received.push({ from: packet.from, id: packet.event.id });
        });
        req.emit({ kinds: [1] });
        req.over();

        const sockets = await waitForRelayRequests(2);
        const subId0 = JSON.parse(sockets[0].sent.find((raw) => JSON.parse(raw)[0] === "REQ")!)[1] as string;
        sockets[0].receive(["EVENT", subId0, valid]);
        sockets[0].receive(["EVENT", subId0, badSig]);
        sockets[0].receive(["EVENT", subId0, badId]);
        await vi.waitFor(() => expect(received).toHaveLength(1));
        await vi.waitFor(() => expect(baseSpy).toHaveBeenCalledTimes(2));

        const subId1 = JSON.parse(sockets[1].sent.find((raw) => JSON.parse(raw)[0] === "REQ")!)[1] as string;
        sockets[1].receive(["EVENT", subId1, valid]);
        sockets[1].receive(["EVENT", subId1, badSig]);
        sockets[1].receive(["EVENT", subId1, badId]);
        sockets[0].receive(["EOSE", subId0]);
        sockets[1].receive(["EOSE", subId1]);

        await vi.waitFor(() => expect(received).toHaveLength(2));
        expect(received.map((item) => item.id)).toEqual([valid.id, valid.id]);
        expect(new Set(received.map((item) => item.from))).toEqual(new Set(relays));

        // 1 call for valid across 2 relays, 2 calls for uncached badSig across 2 relays, 0 calls for badId.
        expect(baseSpy).toHaveBeenCalledTimes(3);

        sub.unsubscribe();
        rxNostr.dispose();

        // After rxNostr.dispose(), sessionVerifier is disposed and no longer uses the cache.
        expect(await sessionVerifier.verify(valid)).toBe(true);
        expect(baseSpy).toHaveBeenCalledTimes(4);
    });
});

describe("createSessionEventVerifier lifecycle fallback", () => {
    it("disables caching when the runtime has no lifecycle observable", async () => {
        const event = signedEvent();
        const base = vi.fn((input: NostrEvent) => verifyEvent(input));
        const sessionVerifier = createSessionEventVerifier(base);
        sessionVerifier.observe({} as never);

        expect(await sessionVerifier.verify(event)).toBe(true);
        expect(await sessionVerifier.verify(structuredClone(event))).toBe(true);
        expect(base).toHaveBeenCalledTimes(2);
    });
});

describe("verifySignatureOverConfirmedId", () => {
    it("accepts a valid signature and rejects a wrong signature, key, or malformed hex", () => {
        const event = signedEvent();
        const other = signedEvent();
        expect(verifySignatureOverConfirmedId(event)).toBe(true);
        expect(verifySignatureOverConfirmedId({ ...event, sig: other.sig })).toBe(false);
        expect(verifySignatureOverConfirmedId({ ...event, pubkey: other.pubkey })).toBe(false);
        expect(verifySignatureOverConfirmedId({ ...event, sig: "zz" })).toBe(false);
    });

    it("rejects an ID that is not the event hash when used through the session verifier", async () => {
        const secret = generateSecretKey();
        const event = finalizeEvent({ kind: 1, created_at: 1_700_000_000, content: "original", tags: [] }, secret) as NostrEvent;
        // Signature is valid for `id`, but the content no longer hashes to it.
        const forged = { ...event, content: "forged" };
        expect(verifySignatureOverConfirmedId(forged)).toBe(true);

        const base = vi.fn(verifySignatureOverConfirmedId);
        const sessionVerifier = createSessionEventVerifier(base);
        expect(await sessionVerifier.verify(forged)).toBe(false);
        expect(await sessionVerifier.verify(event)).toBe(true);
        expect(base).toHaveBeenCalledTimes(1);
    });
});
