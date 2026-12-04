import { describe, expect, it, vi } from "vitest";
import { seckeySigner } from "@rx-nostr/crypto";
import { generateSecretKey, getPublicKey, verifyEvent } from "nostr-tools/pure";
import { NostrAuthService, type NostrAuthContext } from "../../lib/nostrAuthService";
import { AuthenticationRequiredError } from "../../lib/sessionLiveness";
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
