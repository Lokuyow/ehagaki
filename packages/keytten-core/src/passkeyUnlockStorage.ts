import {
    parsePasskeyUnlockRecord,
    serializePasskeyUnlockRecord,
    type PasskeyUnlock,
    type PasskeyUnlockRecord,
} from "./passkeyUnlock";
import { assertLoginStorageKeys, type LoginStorageKeys } from "./storageKeys";
import type { SecretKeyStorageMode, StoredSecretKeyReadResult } from "./storedSecretKey";

/**
 * Reads, writes and removes an account's passkey unlock record under its
 * storage key (`storageKeys.passkeyUnlock`). Each call checks the storage
 * afterwards, so a write or removal that did not stick reports a failure.
 */

/** The account's saved record, or null when there is none or it cannot be read. */
export function readPasskeyUnlockRecord(
    storage: Storage,
    storageKeys: LoginStorageKeys,
    pubkeyHex: string,
): PasskeyUnlockRecord | null {
    assertLoginStorageKeys(storageKeys, "readPasskeyUnlockRecord");
    try {
        return parsePasskeyUnlockRecord(storage.getItem(storageKeys.passkeyUnlock(pubkeyHex)));
    } catch {
        return null;
    }
}

/** Saves the record; false when the storage refused it or kept another value. */
export function writePasskeyUnlockRecord(
    storage: Storage,
    storageKeys: LoginStorageKeys,
    pubkeyHex: string,
    record: PasskeyUnlockRecord,
): boolean {
    assertLoginStorageKeys(storageKeys, "writePasskeyUnlockRecord");
    const key = storageKeys.passkeyUnlock(pubkeyHex);
    const value = serializePasskeyUnlockRecord(record);
    try {
        storage.setItem(key, value);
        return storage.getItem(key) === value;
    } catch {
        return false;
    }
}

/**
 * Removes the account's record. Once it is gone, the passkey manager is told
 * through `passkeyUnlock.forget`, so it may drop a passkey that protects
 * nothing. True when nothing is saved for the account afterwards.
 */
export function removePasskeyUnlockRecord(
    storage: Storage,
    storageKeys: LoginStorageKeys,
    pubkeyHex: string,
    passkeyUnlock?: Pick<PasskeyUnlock, "forget">,
): boolean {
    assertLoginStorageKeys(storageKeys, "removePasskeyUnlockRecord");
    const key = storageKeys.passkeyUnlock(pubkeyHex);
    try {
        const record = readPasskeyUnlockRecord(storage, storageKeys, pubkeyHex);
        storage.removeItem(key);
        if (storage.getItem(key) !== null) return false;
        if (record) passkeyUnlock?.forget(record);
        return true;
    } catch {
        return false;
    }
}

/** What this device keeps for an nsec account's key, with the value that unlocks it. */
export type SavedSecretKey =
    | { mode: "plain"; secretKey: string }
    | { mode: "encrypted"; ncryptsec: string }
    | { mode: "passkey"; record: PasskeyUnlockRecord }
    | { mode: "none" }
    | { mode: "unavailable" };

/**
 * What this device keeps for an nsec account's key, from what `KeyStorage`
 * read for it (`readStoredKey`): a plain or encrypted saved key, a passkey
 * record with no saved key (protected by the passkey alone), or neither (the
 * key lives in memory only). `unavailable` when one of them could not be
 * read. A saved key decides first; a passkey record beside it is a second
 * way to unlock it.
 */
export function readSavedSecretKey(
    storage: Storage,
    storageKeys: LoginStorageKeys,
    pubkeyHex: string,
    stored: StoredSecretKeyReadResult,
): SavedSecretKey {
    assertLoginStorageKeys(storageKeys, "readSavedSecretKey");
    switch (stored.status) {
        case "found":
            return { mode: "plain", secretKey: stored.secretKey };
        case "encrypted":
            return { mode: "encrypted", ncryptsec: stored.ncryptsec };
        case "error":
            return { mode: "unavailable" };
        case "missing": {
            let raw: string | null;
            try {
                raw = storage.getItem(storageKeys.passkeyUnlock(pubkeyHex));
            } catch {
                return { mode: "unavailable" };
            }
            const record = parsePasskeyUnlockRecord(raw);
            return record ? { mode: "passkey", record } : { mode: "none" };
        }
    }
}

/** How an nsec account keeps its key on this device; see {@link readSavedSecretKey}. */
export function readSecretKeyStorageMode(
    storage: Storage,
    storageKeys: LoginStorageKeys,
    pubkeyHex: string,
    stored: StoredSecretKeyReadResult,
): SecretKeyStorageMode | "unavailable" {
    return readSavedSecretKey(storage, storageKeys, pubkeyHex, stored).mode;
}
