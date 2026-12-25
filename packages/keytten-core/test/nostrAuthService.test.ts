import { describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey, verifyEvent } from "nostr-tools/pure";
import { hexToBytes } from "nostr-tools/utils";
import { createNip42Authenticator, validateAuthEvent } from "keytten-core/nip42";
import { NostrAuthService, type NostrAuthContext } from "keytten-core/nostrAuthService";
import type { SessionAuthSnapshot } from "keytten-core/session";
import { AuthenticationRequiredError } from "keytten-core/sessionLiveness";
import { createDeferred } from "./support";

/** A minimal signer for a hex secret key, as a client would pass it. */
function secretKeySigner(secretKey: string) {
    const bytes = hexToBytes(secretKey);
    return {
        getPublicKey: async () => getPublicKey(bytes),
        signEvent: async (template: Parameters<typeof finalizeEvent>[0]) => finalizeEvent(template, bytes),
    };
}

/**
 * NostrAuthService built from its own context only, the way another client
 * would use it: no eHagaki store or service singleton is involved.
 */
function createContext() {
    const secretKeyBytes = generateSecretKey();
    const secretKey = Buffer.from(secretKeyBytes).toString("hex");
    const pubkey = getPublicKey(secretKeyBytes);
    const state: { value: SessionAuthSnapshot } = {
        value: {
            type: "nsec",
            isAuthenticated: true,
            pubkey,
        },
    };
    const getSecretKey = vi.fn((requested: string) => (requested === pubkey ? secretKey : null));
    const context: NostrAuthContext = {
        authState: state,
        signerProviders: {
            nip07: () => null,
            nip46: () => null,
            parentClient: () => null,
            nosskey: () => null,
            getSecretKey,
            createSecretKeySigner: secretKeySigner,
        },
    };
    return { context, state, pubkey, getSecretKey };
}

describe("validateAuthEvent", () => {
    const RELAY = "wss://relay.example.com/";
    const event = { kind: 22242, content: "", pubkey: "a".repeat(64), tags: [["relay", RELAY], ["challenge", "c"]] };

    it("compares the account whenever one is given", () => {
        expect(() => validateAuthEvent(event, RELAY, "c")).not.toThrow();
        expect(() => validateAuthEvent(event, RELAY, "c", event.pubkey)).not.toThrow();
        expect(() => validateAuthEvent(event, RELAY, "c", "")).toThrow("Authentication required");
    });

    it.each([["relay", "wss://other.example.com/"], ["challenge", "d"]])("refuses a second %s tag", (...tag) => {
        expect(() => validateAuthEvent({ ...event, tags: [...event.tags, tag] }, RELAY, "c")).toThrow("Invalid NIP-42");
    });
});

describe("NostrAuthService with an injected context", () => {
    it("signs with the signer the context provides for the session", async () => {
        const { context, pubkey, getSecretKey } = createContext();
        const signer = await new NostrAuthService(context).getEventSigner();

        const event = await signer.signEvent({ kind: 1, created_at: 1, tags: [], content: "hello" });

        expect(getSecretKey).toHaveBeenCalledWith(pubkey);
        expect(event.pubkey).toBe(pubkey);
        expect(verifyEvent(event)).toBe(true);
    });

    it("stops signing once the context's session leaves the account", async () => {
        const { context, state } = createContext();
        const signer = await new NostrAuthService(context).getEventSigner();

        state.value = { ...state.value, isAuthenticated: false, pubkey: "", type: "none" };

        await expect(signer.signEvent({ kind: 1, created_at: 1, tags: [], content: "late" }))
            .rejects.toBeInstanceOf(AuthenticationRequiredError);
    });

    it("rejects with an AbortError once the operation is aborted", async () => {
        const { context } = createContext();
        const controller = new AbortController();
        const service = new NostrAuthService(context, { signal: controller.signal });
        const signer = await service.getEventSigner();

        controller.abort();

        await expect(service.getEventSigner()).rejects.toMatchObject({ name: "AbortError" });
        await expect(signer.signEvent({ kind: 1, created_at: 1, tags: [], content: "late" }))
            .rejects.toMatchObject({ name: "AbortError" });
    });

    it("stops waiting for a pending NIP-46 signer as soon as the operation is aborted", async () => {
        const { context, state, pubkey } = createContext();
        state.value = { ...state.value, type: "nip46" };
        const remote = createDeferred<null>();
        context.signerProviders.nip46 = vi.fn(() => remote.promise);
        const controller = new AbortController();
        const removeListener = vi.spyOn(controller.signal, "removeEventListener");
        const lookup = new NostrAuthService(context, { signal: controller.signal }).getEventSigner();
        await Promise.resolve();

        controller.abort();

        // The abort wins over the session failure the empty lookup would give.
        await expect(lookup).rejects.toMatchObject({ name: "AbortError" });
        expect(context.signerProviders.nip46).toHaveBeenCalledWith(pubkey);
        expect(removeListener).toHaveBeenCalledWith("abort", expect.any(Function));
        remote.resolve(null);
        await remote.promise;
    });

    it("stops waiting for a pending signature as soon as the operation is aborted", async () => {
        const { context } = createContext();
        const signing = createDeferred<never>();
        context.signerProviders.createSecretKeySigner = () => ({ signEvent: () => signing.promise });
        const controller = new AbortController();
        const signer = await new NostrAuthService(context, { signal: controller.signal }).getEventSigner();
        const removeListener = vi.spyOn(controller.signal, "removeEventListener");
        const pending = signer.signEvent({ kind: 1, created_at: 1, tags: [], content: "held" });
        await Promise.resolve();

        controller.abort();

        await expect(pending).rejects.toMatchObject({ name: "AbortError" });
        expect(removeListener).toHaveBeenCalledWith("abort", expect.any(Function));
    });

    it("refuses to sign for an operation bound to another account", async () => {
        const { context, getSecretKey } = createContext();
        const service = new NostrAuthService(context, { expectedPubkey: "f".repeat(64) });

        await expect(service.getEventSigner()).rejects.toBeInstanceOf(AuthenticationRequiredError);
        expect(getSecretKey).not.toHaveBeenCalled();
    });

    it("builds a NIP-98 header signed by the session for the URL and method", async () => {
        const { context, pubkey } = createContext();
        const header = await new NostrAuthService(context).buildAuthHeader("https://media.example/upload", "PUT");

        expect(header.startsWith("Nostr ")).toBe(true);
        const event = JSON.parse(atob(header.slice("Nostr ".length)));
        expect(event).toMatchObject({ kind: 27235, pubkey });
        expect(event.tags).toEqual(expect.arrayContaining([["u", "https://media.example/upload"], ["method", "PUT"]]));
        expect(verifyEvent(event)).toBe(true);
    });
});

describe("validateAuthEvent", () => {
    const relay = "wss://relay.example.com/";
    const event = { kind: 22242, content: "", pubkey: "a".repeat(64), tags: [["relay", relay], ["challenge", "c"]] };

    it("accepts an AUTH event for the relay, the challenge and the session", () => {
        expect(() => validateAuthEvent(event, relay, "c", "a".repeat(64))).not.toThrow();
    });

    it.each([
        ["another kind", { ...event, kind: 1 }],
        ["content", { ...event, content: "x" }],
        ["another relay", { ...event, tags: [["relay", "wss://other.example/"], ["challenge", "c"]] }],
        ["another challenge", { ...event, tags: [["relay", relay], ["challenge", "d"]] }],
        ["no tags", { ...event, tags: undefined }],
        ["an array", [event]],
    ])("rejects an event with %s", (_label, candidate) => {
        expect(() => validateAuthEvent(candidate, relay, "c")).toThrow("Invalid NIP-42 authentication event");
    });

    it("rejects an AUTH event signed by another account", () => {
        expect(() => validateAuthEvent(event, relay, "c", "b".repeat(64))).toThrow("Authentication required");
    });
});

describe("createNip42Authenticator with waitForDemand", () => {
    const relay = "wss://relay.example.com/";
    const authTemplate = {
        kind: 22242, content: "", created_at: 1,
        tags: [["relay", relay], ["challenge", "challenge-1"]],
    };

    function heldAuthenticator() {
        const created = createContext();
        let release!: () => void;
        const waitForDemand = vi.fn(() => new Promise<void>((resolve) => { release = resolve; }));
        const getSecretKey = created.getSecretKey;
        const authenticator = createNip42Authenticator(created.context, created.pubkey, { waitForDemand })(relay);
        return { ...created, waitForDemand, getSecretKey, authenticator, release: () => release() };
    }

    it("looks up the signer only after the relay asks for AUTH", async () => {
        vi.spyOn(console, "debug").mockImplementation(() => undefined);
        const { authenticator, waitForDemand, getSecretKey, release, pubkey } = heldAuthenticator();
        const signing = authenticator.signer!.signEvent(authTemplate);
        await Promise.resolve();

        expect(waitForDemand).toHaveBeenCalledWith(relay);
        expect(getSecretKey).not.toHaveBeenCalled();
        release();
        const signed = await signing;
        expect(signed).toMatchObject({ kind: 22242, pubkey, tags: authTemplate.tags });
        expect(verifyEvent(signed as never)).toBe(true);
        vi.restoreAllMocks();
    });

    it("does not sign for a session that ended while the challenge was held", async () => {
        vi.spyOn(console, "debug").mockImplementation(() => undefined);
        const { authenticator, state, getSecretKey, release } = heldAuthenticator();
        const signing = authenticator.signer!.signEvent(authTemplate);
        await Promise.resolve();
        state.value = { ...state.value, isAuthenticated: false, pubkey: "", type: "none" };
        release();

        await expect(signing).rejects.toBeInstanceOf(AuthenticationRequiredError);
        expect(getSecretKey).not.toHaveBeenCalled();
        vi.restoreAllMocks();
    });

    it("accepts a relay tag that differs from the bound URL only by its trailing slash", async () => {
        vi.spyOn(console, "debug").mockImplementation(() => undefined);
        const created = createContext();
        const authenticator = createNip42Authenticator(created.context, created.pubkey)("wss://relay.example.com");

        const signed = await authenticator.signer!.signEvent(authTemplate);

        expect(signed).toMatchObject({ kind: 22242, pubkey: created.pubkey, tags: authTemplate.tags });
        expect(verifyEvent(signed as never)).toBe(true);
        vi.restoreAllMocks();
    });

    it("sends the signing logs to the logger instead of the console", async () => {
        const consoleSpies = (["debug", "warn"] as const)
            .map((method) => vi.spyOn(console, method).mockImplementation(() => undefined));
        const logger = { debug: vi.fn(), warn: vi.fn() };
        const created = createContext();
        try {
            const authenticator = createNip42Authenticator(created.context, created.pubkey, { logger })(relay);
            await authenticator.signer!.signEvent(authTemplate);
            created.state.value = { ...created.state.value, isAuthenticated: false, pubkey: "", type: "none" };
            await expect(authenticator.signer!.signEvent(authTemplate)).rejects.toBeInstanceOf(AuthenticationRequiredError);

            expect(logger.debug.mock.calls.map(([message]) => message))
                .toEqual(["nip42_auth_sign_requested", "nip42_auth_sign_succeeded"]);
            expect(logger.warn).not.toHaveBeenCalled();
            for (const spy of consoleSpies) expect(spy).not.toHaveBeenCalled();

            const failing = createContext();
            failing.getSecretKey.mockImplementation(() => { throw new Error("locked"); });
            await expect(createNip42Authenticator(failing.context, failing.pubkey, { logger })(relay)
                .signer!.signEvent(authTemplate)).rejects.toThrow();
            expect(logger.warn).toHaveBeenCalledWith("nip42_auth_sign_failed", expect.objectContaining({ stage: "failure" }));
            for (const spy of consoleSpies) expect(spy).not.toHaveBeenCalled();
        } finally {
            for (const spy of consoleSpies) spy.mockRestore();
        }
    });

    it("checks the challenge before holding it", async () => {
        const { authenticator, waitForDemand } = heldAuthenticator();
        await expect(authenticator.signer!.signEvent({
            ...authTemplate, tags: [["relay", "wss://other.example/"], ["challenge", "challenge-1"]],
        })).rejects.toThrow("Invalid NIP-42 authentication event");
        expect(waitForDemand).not.toHaveBeenCalled();
    });
});
