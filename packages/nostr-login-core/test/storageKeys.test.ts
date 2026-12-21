import { describe, expect, it } from "vitest";
import { createLoginStorageKeys } from "@ehagaki/nostr-login-core/storageKeys";

const PUBKEY = "a".repeat(64);

describe("createLoginStorageKeys", () => {
    it("puts every key under the prefix", () => {
        const keys = createLoginStorageKeys("example:");
        expect(keys).toMatchObject({
            prefix: "example:",
            secretKeyPrefix: "example:secret-key-",
            secretKeyLegacy: "example:secret-key",
            passkeyUnlockPrefix: "example:secret-key-passkey-",
            nip46SessionPrefix: "example:nip46-session-",
            nip46SessionLegacy: "example:nip46-session",
            nip46ConnectRelays: "example:nip46-connect-relays",
        });
        expect(keys.secretKey(PUBKEY)).toBe(`example:secret-key-${PUBKEY}`);
        expect(keys.secretKey()).toBe("example:secret-key");
        expect(keys.passkeyUnlock(PUBKEY)).toBe(`example:secret-key-passkey-${PUBKEY}`);
        expect(keys.nip46Session(PUBKEY)).toBe(`example:nip46-session-${PUBKEY}`);
        expect(keys.nip46Session()).toBe("example:nip46-session");
    });

    it("keeps passkey records under the secret key prefix", () => {
        const keys = createLoginStorageKeys("example:");
        // Removing every key with the secret-key prefix also removes passkey records.
        expect(keys.passkeyUnlock(PUBKEY).startsWith(keys.secretKeyPrefix)).toBe(true);
    });

    it("keeps two prefixes apart", () => {
        const first = createLoginStorageKeys("first:");
        const second = createLoginStorageKeys("second:");
        expect(first.secretKey(PUBKEY)).not.toBe(second.secretKey(PUBKEY));
        expect(first.passkeyUnlock(PUBKEY)).not.toBe(second.passkeyUnlock(PUBKEY));
        expect(first.nip46Session(PUBKEY)).not.toBe(second.nip46Session(PUBKEY));
    });

    it("cannot be changed", () => {
        const keys = createLoginStorageKeys("example:");
        expect(Object.isFrozen(keys)).toBe(true);
    });

    it.each([undefined, null, "", "   ", 1])("refuses %p as a prefix", (prefix) => {
        expect(() => createLoginStorageKeys(prefix as unknown as string)).toThrow(TypeError);
    });
});
