import { describe, expect, it } from "vitest";
import {
    getNip46ConnectRelaysStorageKey,
    getNip46SessionStorageKey,
    getNsecStorageKey,
    NIP46_STORAGE_KEYS,
    getPasskeyUnlockStorageKey,
    SECRET_KEY_STORAGE_KEYS,
} from "@ehagaki/nostr-login-core/storageKeys";

const PUBKEY = "a".repeat(64);

describe("secret key storage keys", () => {
    // Saved keys live under these names; changing one would orphan saved data.
    it("keeps the saved key names", () => {
        expect(SECRET_KEY_STORAGE_KEYS).toEqual({
            prefix: "nostr-secret-key-",
            passkeyPrefix: "nostr-secret-key-passkey-",
            legacy: "nostr-secret-key",
        });
    });

    it("builds per-account and legacy secret key names", () => {
        expect(getNsecStorageKey(PUBKEY)).toBe(`nostr-secret-key-${PUBKEY}`);
        expect(getNsecStorageKey()).toBe("nostr-secret-key");
    });

    it("builds passkey record names under the secret key prefix", () => {
        const key = getPasskeyUnlockStorageKey(PUBKEY);
        expect(key).toBe(`nostr-secret-key-passkey-${PUBKEY}`);
        // Removing every key with the secret-key prefix also removes passkey records.
        expect(key.startsWith(SECRET_KEY_STORAGE_KEYS.prefix)).toBe(true);
    });
});

describe("NIP-46 storage keys", () => {
    it("keeps the saved key names", () => {
        expect(NIP46_STORAGE_KEYS).toEqual({
            sessionPrefix: "nostr-nip46-session-",
            sessionLegacy: "nostr-nip46-session",
            connectRelays: "nostr-nip46-connect-relays",
        });
    });

    it("builds per-account and legacy session names", () => {
        expect(getNip46SessionStorageKey(PUBKEY)).toBe(`nostr-nip46-session-${PUBKEY}`);
        expect(getNip46SessionStorageKey()).toBe("nostr-nip46-session");
        expect(getNip46ConnectRelaysStorageKey()).toBe("nostr-nip46-connect-relays");
    });
});
