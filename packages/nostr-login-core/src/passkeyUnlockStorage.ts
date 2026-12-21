import {
    parsePasskeyUnlockRecord,
    serializePasskeyUnlockRecord,
    type PasskeyUnlock,
    type PasskeyUnlockRecord,
} from "./passkeyUnlock";
import { getPasskeyUnlockStorageKey } from "./storageKeys";
import type { SecretKeyStorageMode, StoredSecretKeyReadResult } from "./storedSecretKey";

/**
 * Reads, writes and removes an account's passkey unlock record under its
 * storage key (`getPasskeyUnlockStorageKey`). Each call checks the storage
 * afterwards, so a write or removal that did not stick reports a failure.
 */

/** The account's saved record, or null when there is none or it cannot be read. */
export function readPasskeyUnlockRecord(storage: Storage, pubkeyHex: string): PasskeyUnlockRecord | null {
    try {
        return parsePasskeyUnlockRecord(storage.getItem(getPasskeyUnlockStorageKey(pubkeyHex)));
    } catch {
        return null;
    }
}

/** Saves the record; false when the storage refused it or kept another value. */
export function writePasskeyUnlockRecord(storage: Storage, pubkeyHex: string, record: PasskeyUnlockRecord): boolean {
    const key = getPasskeyUnlockStorageKey(pubkeyHex);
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
    pubkeyHex: string,
    passkeyUnlock?: Pick<PasskeyUnlock, "forget">,
): boolean {
    const key = getPasskeyUnlockStorageKey(pubkeyHex);
    try {
        const record = readPasskeyUnlockRecord(storage, pubkeyHex);
        storage.removeItem(key);
        if (storage.getItem(key) !== null) return false;
        if (record) passkeyUnlock?.forget(record);
        return true;
    } catch {
        return false;
    }
}

/**
 * How an nsec account keeps its key on this device, from what `KeyStorage`
 * read for it (`readStoredKey`): a plain or encrypted saved key, a passkey
 * record with no saved key (protected by the passkey alone), or neither (the
 * key lives in memory only). `unavailable` when the saved key could not be
 * read.
 */
export function readSecretKeyStorageMode(
    storage: Storage,
    pubkeyHex: string,
    stored: StoredSecretKeyReadResult,
): SecretKeyStorageMode | "unavailable" {
    if (stored.status === "missing") {
        return readPasskeyUnlockRecord(storage, pubkeyHex) ? "passkey" : "none";
    }
    return stored.status === "found" ? "plain" : stored.status === "encrypted" ? "encrypted" : "unavailable";
}
