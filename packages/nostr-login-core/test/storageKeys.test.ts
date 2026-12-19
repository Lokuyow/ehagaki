import { describe, expect, it } from "vitest";
import {
    getNsecStorageKey,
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
