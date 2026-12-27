import { npubEncode } from "nostr-tools/nip19";
import type { LoginLogger } from "./logger";
import type { SecretKeyStoragePort } from "./loginSessionTypes";
import {
    NIP49_ENCRYPT_LOG_N,
    NIP49_KEY_SECURITY_BYTE_INSECURE,
    Nip49Error,
    isNip49PasswordLongEnough,
    type Nip49Codec,
    type Nip49KeySecurityByte,
} from "./nip49";
import type { PasskeyUnlock, PasskeyUnlockRecord } from "./passkeyUnlock";
import {
    readSavedSecretKey,
    readStoredPasskeyUnlockRecord,
    removePasskeyUnlockRecord,
    writePasskeyUnlockRecord,
    type StoredPasskeyUnlockRecord,
} from "./passkeyUnlockStorage";
import type { LoginStorageKeys } from "./storageKeys";
import type { SecretKeyStorageMode, StoredSecretKeyReadResult } from "./storedSecretKey";

export interface SavedSecretKeysOptions {
    storage: Storage;
    storageKeys: LoginStorageKeys;
    /** Also holds the key of the current session in memory. */
    keyStorage: SecretKeyStoragePort;
    nip49Codec?: Nip49Codec;
    passkeyUnlock?: PasskeyUnlock;
    logger: Pick<LoginLogger, "error">;
}

/** A key to save, as an nsec and as its bytes. */
export interface SecretKeyToSave {
    nsec: string;
    secretKey: Uint8Array;
    pubkey: string;
    /** The key as the user already has it encrypted. It is saved as it is then, not encrypted again. */
    ncryptsec?: string;
    /** For an ncryptsec that is made of it. Default: the key was typed or shown (0x00). */
    keySecurityByte?: Nip49KeySecurityByte;
}

type StoredKey = Exclude<StoredSecretKeyReadResult, { status: "error" }>;

/** What is saved for an account before a change, all of it read. */
interface SavedBefore {
    key: StoredKey;
    record: Exclude<StoredPasskeyUnlockRecord, { status: "error" }>;
    inMemory: string | null;
}

/**
 * The secret keys this device keeps: at most one for an account, as plain
 * text, encrypted (NIP-49) or wrapped by a passkey. A save that fails leaves
 * what was saved before.
 *
 * A read that fails says nothing: neither that nothing is saved nor that a
 * write failed. So nothing changes unless all that is saved could be read, and
 * a copy of the key goes, or its passkey is forgotten, only once another copy
 * has been read back.
 */
export class SavedSecretKeys {
    constructor(private readonly options: SavedSecretKeysOptions) { }

    read(pubkey: string): ReturnType<typeof readSavedSecretKey> {
        const { storage, storageKeys, keyStorage } = this.options;
        return readSavedSecretKey(storage, storageKeys, pubkey, keyStorage.readStoredKey(pubkey));
    }

    /** Whether this device keeps a secret key for the account. One that cannot be read counts. */
    has(pubkey: string): boolean {
        return this.read(pubkey).mode !== "none";
    }

    forget(pubkey: string): void {
        const { storage, storageKeys, keyStorage, passkeyUnlock } = this.options;
        keyStorage.removeFromStorage(pubkey);
        this.logUnlessGone(removePasskeyUnlockRecord(storage, storageKeys, pubkey, passkeyUnlock));
    }

    /**
     * Saves the key as `mode` says; `none` removes the saved one. An error
     * code, or null when it is done. `isCurrent` turns false when a newer
     * attempt starts: the key is not saved then (`"cancelled"`).
     */
    async save(
        key: SecretKeyToSave,
        mode: SecretKeyStorageMode,
        password: string,
        isCurrent: () => boolean,
    ): Promise<string | null> {
        switch (mode) {
            case "encrypted":
                return this.saveEncrypted(key, password, isCurrent);
            case "passkey":
                return this.saveWithPasskey(key, isCurrent);
            case "plain":
                return this.savePlain(key);
            case "none":
                return this.removeSaved(key.pubkey);
        }
    }

    private async saveEncrypted(
        key: SecretKeyToSave,
        password: string,
        isCurrent: () => boolean,
    ): Promise<string | null> {
        const { keyStorage, nip49Codec } = this.options;
        const { pubkey } = key;
        if (!nip49Codec) return "nip49_unsupported";
        let ncryptsec = key.ncryptsec;
        if (ncryptsec === undefined) {
            if (!isNip49PasswordLongEnough(password)) return "password_too_short";
            try {
                ncryptsec = await nip49Codec.encrypt(key.secretKey, password, {
                    logN: NIP49_ENCRYPT_LOG_N,
                    keySecurityByte: key.keySecurityByte ?? NIP49_KEY_SECURITY_BYTE_INSECURE,
                });
            } catch (error) {
                return isCurrent() ? (error instanceof Nip49Error ? error.code : "codec-failed") : "cancelled";
            }
        }
        if (!isCurrent()) return "cancelled";
        const saved = ncryptsec;
        return this.replaceKey(
            pubkey,
            { status: "encrypted", ncryptsec: saved },
            () => keyStorage.saveEncryptedToStorage(saved, pubkey).success,
        );
    }

    private savePlain({ nsec, pubkey }: SecretKeyToSave): string | null {
        const { keyStorage } = this.options;
        return this.replaceKey(
            pubkey,
            { status: "found", secretKey: nsec },
            () => keyStorage.saveToStorage(nsec, pubkey).success,
        );
    }

    /** Saves the key another way, then removes a passkey record: one that stays would still open the account later. */
    private replaceKey(pubkey: string, next: StoredKey, write: () => boolean): string | null {
        const before = this.readBefore(pubkey);
        if (!before) return "storage";
        const isWritten = write() && this.isKeptAs(pubkey, next);
        if (isWritten && this.removeRecord(pubkey, before)) {
            this.forgetPasskey(before);
            return null;
        }
        this.putBack(pubkey, before, { key: true, record: isWritten });
        return "storage";
    }

    private async saveWithPasskey({ secretKey, pubkey }: SecretKeyToSave, isCurrent: () => boolean): Promise<string | null> {
        const { storage, storageKeys, passkeyUnlock } = this.options;
        if (!passkeyUnlock) return "passkey_unsupported";
        const npub = npubEncode(pubkey);
        const registered = await passkeyUnlock.register({
            pubkeyHex: pubkey,
            userName: npub,
            displayName: npub,
            secretKey,
        });
        if (!registered.ok) return isCurrent() ? registered.error : "cancelled";
        const stillCurrent = isCurrent();
        const before = stillCurrent ? this.readBefore(pubkey) : null;
        if (!before) {
            // The new passkey protects nothing, so the passkey manager may drop it.
            passkeyUnlock.forget(registered.record);
            return stillCurrent ? "storage" : "cancelled";
        }
        // A saved key read first on reload would bypass the passkey, so it has to go.
        const isWritten = writePasskeyUnlockRecord(storage, storageKeys, pubkey, registered.record);
        if (isWritten && this.removeKey(pubkey, before)) {
            this.forgetPasskey(before, registered.record);
            return null;
        }
        this.putBack(pubkey, before, { key: isWritten, record: true }, registered.record);
        return "storage";
    }

    private removeSaved(pubkey: string): string | null {
        const before = this.readBefore(pubkey);
        if (!before) return "storage";
        // The record first: beside no saved key it would still mean "protected by the passkey".
        const isRecordGone = this.removeRecord(pubkey, before);
        if (isRecordGone && this.removeKey(pubkey, before)) {
            this.forgetPasskey(before);
            return null;
        }
        this.putBack(pubkey, before, { key: isRecordGone, record: true });
        // Neither could be put back, and that is what was asked for.
        return this.read(pubkey).mode === "none" ? null : "storage";
    }

    /**
     * Removes what may be saved for an account that could not be read, for a
     * user who has just given the key and wants it in memory only. An error
     * code when something is seen to stay. A storage that cannot be read at
     * all keeps nobody from signing in without it.
     */
    removeUnread(pubkey: string): string | null {
        this.forget(pubkey);
        const left = this.read(pubkey).mode;
        return left === "none" || left === "unavailable" ? null : "storage";
    }

    /** Null when some of it cannot be read: then nothing may be changed. */
    private readBefore(pubkey: string): SavedBefore | null {
        const { storage, storageKeys, keyStorage } = this.options;
        const key = keyStorage.readStoredKey(pubkey);
        const record = readStoredPasskeyUnlockRecord(storage, storageKeys, pubkey);
        if (key.status === "error" || record.status === "error") return null;
        return { key, record, inMemory: keyStorage.getFromStore() };
    }

    /**
     * Puts back what was saved for the account, where it was `touched`, and
     * the key that was in memory. What the change added goes, with the passkey it `created`, only
     * when what was there before has been read back, or when there was nothing.
     * Otherwise it stays: it may be the only copy of the key.
     */
    private putBack(
        pubkey: string,
        { key, record, inMemory }: SavedBefore,
        touched: { key: boolean; record: boolean },
        created?: PasskeyUnlockRecord,
    ): void {
        const { keyStorage, passkeyUnlock, logger } = this.options;
        const oldPasskey = record.status === "found" ? record.record : null;
        let isKeyBack = !touched.key || (key.status !== "missing" && this.putKeyBack(pubkey, key));
        let isRecordBack = !touched.record || (oldPasskey !== null && this.putRecordBack(pubkey, record));
        const opens = (key.status !== "missing" && isKeyBack) || (oldPasskey !== null && isRecordBack);
        if (opens || (key.status === "missing" && !oldPasskey)) {
            isRecordBack ||= this.putRecordBack(pubkey, record);
            isKeyBack ||= key.status === "missing" && this.clearKey(pubkey);
        }
        // A record that may still be there needs its passkey.
        if (created && isRecordBack && created.credentialId !== oldPasskey?.credentialId) passkeyUnlock?.forget(created);
        if (!isRecordBack) logger.error("passkey record could not be put back");
        if (!isKeyBack) logger.error("saved secret key could not be put back");
        keyStorage.setCurrentSecretKey(inMemory);
    }

    /** Whether the key is saved as it was. */
    private putKeyBack(pubkey: string, key: StoredKey): boolean {
        const { keyStorage } = this.options;
        if (this.isKeptAs(pubkey, key)) return true;
        if (key.status === "found") keyStorage.saveToStorage(key.secretKey, pubkey);
        else if (key.status === "encrypted") keyStorage.saveEncryptedToStorage(key.ncryptsec, pubkey);
        return this.isKeptAs(pubkey, key);
    }

    /** Whether the record is as it was, or gone when there was none. */
    private putRecordBack(pubkey: string, before: SavedBefore["record"]): boolean {
        const { storage, storageKeys } = this.options;
        const isBack = () => {
            const now = readStoredPasskeyUnlockRecord(storage, storageKeys, pubkey);
            return now.status === "found" ? before.status === "found" && now.raw === before.raw : now.status === before.status;
        };
        if (isBack()) return true;
        try {
            const name = storageKeys.passkeyUnlock(pubkey);
            if (before.status === "found") storage.setItem(name, before.raw);
            else storage.removeItem(name);
        } catch {
            // The next read tells.
        }
        return isBack();
    }

    /** Takes a key away that a change has added. Whether it is seen to be gone. */
    private clearKey(pubkey: string): boolean {
        const { storage, storageKeys, keyStorage } = this.options;
        const isGone = () => this.isKeptAs(pubkey, { status: "missing" });
        if (isGone()) return true;
        keyStorage.removeFromStorage(pubkey);
        if (isGone()) return true;
        // A storage that refuses to remove it may still take an empty value, which counts as none.
        try {
            const name = storageKeys.secretKey(pubkey);
            if (storage.getItem(name) !== null) storage.setItem(name, "");
        } catch {
            // The next read tells.
        }
        return isGone();
    }

    /** Whether the saved key reads as this one. A read that fails is no. */
    private isKeptAs(pubkey: string, key: StoredKey): boolean {
        const now = this.options.keyStorage.readStoredKey(pubkey);
        if (now.status === "found" && key.status === "found") return now.secretKey === key.secretKey;
        if (now.status === "encrypted" && key.status === "encrypted") return now.ncryptsec === key.ncryptsec;
        return now.status === "missing" && key.status === "missing";
    }

    /** Whether the saved key is seen to be gone. */
    private removeKey(pubkey: string, before: SavedBefore): boolean {
        if (before.key.status === "missing") return true;
        this.options.keyStorage.removeFromStorage(pubkey);
        return this.isKeptAs(pubkey, { status: "missing" });
    }

    /** Whether the passkey record is seen to be gone. It logs otherwise. */
    private removeRecord(pubkey: string, before: SavedBefore): boolean {
        if (before.record.status === "missing") return true;
        const { storage, storageKeys } = this.options;
        return this.logUnlessGone(removePasskeyUnlockRecord(storage, storageKeys, pubkey));
    }

    private logUnlessGone(isGone: boolean): boolean {
        if (!isGone) this.options.logger.error("passkey record removal failed");
        return isGone;
    }

    /** Tells the passkey manager that the account's earlier passkey opens nothing any more. */
    private forgetPasskey({ record }: SavedBefore, next?: PasskeyUnlockRecord): void {
        if (record.status !== "found" || !record.record || record.record.credentialId === next?.credentialId) return;
        this.options.passkeyUnlock?.forget(record.record);
    }
}
