import { describe, expect, it, vi } from "vitest";
import type { PasskeyUnlockRecord } from "@ehagaki/nostr-login-core/passkeyUnlock";
import {
    readPasskeyUnlockRecord,
    readSavedSecretKey,
    readSecretKeyStorageMode,
    removePasskeyUnlockRecord,
    writePasskeyUnlockRecord,
} from "@ehagaki/nostr-login-core/passkeyUnlockStorage";
import { getPasskeyUnlockStorageKey } from "@ehagaki/nostr-login-core/storageKeys";
import { MockStorage } from "./support";

const PUBKEY = "c".repeat(64);
const RECORD: PasskeyUnlockRecord = {
    version: 1,
    credentialId: "AQ",
    prfSalt: "A".repeat(43),
    iv: "A".repeat(16),
    ciphertext: "A".repeat(64),
};

describe("passkey unlock record storage", () => {
    it("writes, reads and removes an account's record", () => {
        const storage = new MockStorage();
        const passkeyUnlock = { forget: vi.fn() };

        expect(readPasskeyUnlockRecord(storage, PUBKEY)).toBeNull();
        expect(writePasskeyUnlockRecord(storage, PUBKEY, RECORD)).toBe(true);
        expect(readPasskeyUnlockRecord(storage, PUBKEY)).toEqual(RECORD);

        expect(removePasskeyUnlockRecord(storage, PUBKEY, passkeyUnlock)).toBe(true);
        expect(storage.getItem(getPasskeyUnlockStorageKey(PUBKEY))).toBeNull();
        expect(passkeyUnlock.forget).toHaveBeenCalledWith(RECORD);
    });

    it("reports a write the storage refused or did not keep", () => {
        const storage = new MockStorage();
        storage.setItem = () => { throw new DOMException("full", "QuotaExceededError"); };
        expect(writePasskeyUnlockRecord(storage, PUBKEY, RECORD)).toBe(false);

        const forgetful = new MockStorage();
        forgetful.setItem = () => {};
        expect(writePasskeyUnlockRecord(forgetful, PUBKEY, RECORD)).toBe(false);
    });

    it("tells the passkey manager nothing when the record stays", () => {
        const storage = new MockStorage();
        writePasskeyUnlockRecord(storage, PUBKEY, RECORD);
        storage.removeItem = () => {};
        const passkeyUnlock = { forget: vi.fn() };

        expect(removePasskeyUnlockRecord(storage, PUBKEY, passkeyUnlock)).toBe(false);
        expect(passkeyUnlock.forget).not.toHaveBeenCalled();
    });

    it("reads a malformed or unreadable record as none", () => {
        const storage = new MockStorage();
        storage.setItem(getPasskeyUnlockStorageKey(PUBKEY), "{not json");
        expect(readPasskeyUnlockRecord(storage, PUBKEY)).toBeNull();
        storage.getItem = () => { throw new Error("blocked"); };
        expect(readPasskeyUnlockRecord(storage, PUBKEY)).toBeNull();
        expect(removePasskeyUnlockRecord(storage, PUBKEY)).toBe(false);
    });

    it("tells how an account keeps its key from the saved key and the passkey record", () => {
        const storage = new MockStorage();
        expect(readSecretKeyStorageMode(storage, PUBKEY, { status: "found", secretKey: "nsec1" })).toBe("plain");
        expect(readSecretKeyStorageMode(storage, PUBKEY, { status: "encrypted", ncryptsec: "ncryptsec1" })).toBe("encrypted");
        expect(readSecretKeyStorageMode(storage, PUBKEY, { status: "error" })).toBe("unavailable");
        expect(readSecretKeyStorageMode(storage, PUBKEY, { status: "missing" })).toBe("none");
        writePasskeyUnlockRecord(storage, PUBKEY, RECORD);
        expect(readSecretKeyStorageMode(storage, PUBKEY, { status: "missing" })).toBe("passkey");
        // A saved key decides first: the record is a second way to unlock it.
        expect(readSecretKeyStorageMode(storage, PUBKEY, { status: "encrypted", ncryptsec: "ncryptsec1" })).toBe("encrypted");
    });

    it("returns the value that unlocks the saved key with its mode", () => {
        const storage = new MockStorage();
        expect(readSavedSecretKey(storage, PUBKEY, { status: "found", secretKey: "nsec1" })).toEqual({ mode: "plain", secretKey: "nsec1" });
        expect(readSavedSecretKey(storage, PUBKEY, { status: "encrypted", ncryptsec: "ncryptsec1" })).toEqual({ mode: "encrypted", ncryptsec: "ncryptsec1" });
        writePasskeyUnlockRecord(storage, PUBKEY, RECORD);
        expect(readSavedSecretKey(storage, PUBKEY, { status: "missing" })).toEqual({ mode: "passkey", record: RECORD });
    });
});
