import { describe, expect, it, vi } from "vitest";
import { seckeySigner } from "@rx-nostr/crypto";
import { generateSecretKey, getPublicKey, verifyEvent } from "nostr-tools/pure";
import { createNip42Authenticator, NostrAuthService, type NostrAuthContext } from "../../lib/nostrAuthService";
import { AuthenticationRequiredError } from "@ehagaki/nostr-login-core/sessionLiveness";
import type { AuthState } from "../../lib/types";

/**
 * NostrAuthService built from its own context only, the way another client
 * would use it: no eHagaki store or service singleton is involved.
 */
function createContext() {
    const secretKeyBytes = generateSecretKey();
    const secretKey = Buffer.from(secretKeyBytes).toString("hex");
    const pubkey = getPublicKey(secretKeyBytes);
    const state: { value: AuthState } = {
        value: {
            type: "nsec",
            isAuthenticated: true,
            pubkey,
            npub: "",
            nprofile: "",
            isValid: true,
            isInitialized: true,
            isExtensionLogin: false,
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
            createSecretKeySigner: seckeySigner,
        },
    };
    return { context, state, pubkey, getSecretKey };
}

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

    it("checks the challenge before holding it", async () => {
        const { authenticator, waitForDemand } = heldAuthenticator();
        await expect(authenticator.signer!.signEvent({
            ...authTemplate, tags: [["relay", "wss://other.example/"], ["challenge", "challenge-1"]],
        })).rejects.toThrow("Invalid NIP-42 authentication event");
        expect(waitForDemand).not.toHaveBeenCalled();
    });
});
