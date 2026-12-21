import { describe, expect, it } from "vitest";
import { KeyStorage } from "@ehagaki/nostr-login-core/keyStorage";
import { createLoginSession, createStorageLoginSessionRecord } from "@ehagaki/nostr-login-core/loginSession";
import { Nip46Service } from "@ehagaki/nostr-login-core/nip46Service";
import {
    assertLoginStorageKeys,
    createLoginStorageKeys,
    isSameLoginStorageKeys,
} from "@ehagaki/nostr-login-core/storageKeys";
import { MockStorage, TEST_STORAGE_KEYS } from "./support";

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

describe("parts that take storage keys", () => {
    const missing = [undefined, null, {}, { prefix: "x:" }, { ...createLoginStorageKeys("x:"), prefix: " " }];

    it.each(missing)("assertLoginStorageKeys refuses %p", (keys) => {
        expect(() => assertLoginStorageKeys(keys, "test")).toThrow(TypeError);
    });

    it("assertLoginStorageKeys takes keys from createLoginStorageKeys", () => {
        expect(() => assertLoginStorageKeys(createLoginStorageKeys("x:"), "test")).not.toThrow();
    });

    it("compares keys by their prefix", () => {
        expect(isSameLoginStorageKeys(createLoginStorageKeys("x:"), createLoginStorageKeys("x:"))).toBe(true);
        expect(isSameLoginStorageKeys(createLoginStorageKeys("x:"), createLoginStorageKeys("y:"))).toBe(false);
    });

    // A client that leaves the keys out (plain JavaScript, or a cast) stops
    // when the part is made, not at its first save.
    it("KeyStorage stops without keys", () => {
        const store = { value: null, set: () => {} };
        expect(() => new KeyStorage(new MockStorage(), undefined as never, console, store)).toThrow(TypeError);
    });

    it("Nip46Service stops without keys", () => {
        expect(() => new Nip46Service({ clientMetadata: { name: "test" } } as never)).toThrow(TypeError);
        expect(() => Nip46Service.loadSession(new MockStorage(), undefined as never)).toThrow(TypeError);
        expect(() => Nip46Service.clearSession(new MockStorage(), undefined as never)).toThrow(TypeError);
    });

    it("createLoginSession stops without keys", () => {
        const storage = new MockStorage();
        expect(() => createLoginSession({
            storage,
            record: createStorageLoginSessionRecord(storage, "test:session"),
        } as never)).toThrow(TypeError);
    });

    it("createLoginSession stops when its Nip46Service saves under another prefix", () => {
        const storage = new MockStorage();
        const options = {
            storage,
            storageKeys: TEST_STORAGE_KEYS,
            record: createStorageLoginSessionRecord(storage, "test:session"),
        };
        const other = new Nip46Service({ clientMetadata: { name: "test" }, storageKeys: createLoginStorageKeys("other:") });
        expect(() => createLoginSession({ ...options, nip46: other })).toThrow(TypeError);

        const same = new Nip46Service({ clientMetadata: { name: "test" }, storageKeys: createLoginStorageKeys("test:") });
        expect(() => createLoginSession({ ...options, nip46: same })).not.toThrow();
    });
});
