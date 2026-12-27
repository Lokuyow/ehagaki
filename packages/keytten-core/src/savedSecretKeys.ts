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
import type { PasskeyUnlock } from "./passkeyUnlock";
import {
    readPasskeyUnlockRecord,
    readSavedSecretKey,
    removePasskeyUnlockRecord,
    writePasskeyUnlockRecord,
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

/**
 * The secret keys this device keeps: at most one for an account, as plain
 * text, encrypted (NIP-49) or wrapped by a passkey. A save that fails leaves
 * what was saved before.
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
        this.options.keyStorage.removeFromStorage(pubkey);
        this.removePasskeyRecord(pubkey);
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
        const before = keyStorage.readStoredKey(pubkey);
        // Replaces a saved nsec, so a failure keeps the old key.
        if (!keyStorage.saveEncryptedToStorage(ncryptsec, pubkey).success) return "storage";
        return this.dropPasskeyRecord(pubkey, before, keyStorage.getFromStore());
    }

    private async saveWithPasskey({ secretKey, pubkey }: SecretKeyToSave, isCurrent: () => boolean): Promise<string | null> {
        const { storage, storageKeys, keyStorage, passkeyUnlock, logger } = this.options;
        if (!passkeyUnlock) return "passkey_unsupported";
        const npub = npubEncode(pubkey);
        const registered = await passkeyUnlock.register({
            pubkeyHex: pubkey,
            userName: npub,
            displayName: npub,
            secretKey,
        });
        if (!registered.ok) return isCurrent() ? registered.error : "cancelled";
        if (!isCurrent()) {
            passkeyUnlock.forget(registered.record);
            return "cancelled";
        }
        const previous = readPasskeyUnlockRecord(storage, storageKeys, pubkey);
        if (!writePasskeyUnlockRecord(storage, storageKeys, pubkey, registered.record)) {
            // The new passkey protects nothing, so the passkey manager may drop it.
            passkeyUnlock.forget(registered.record);
            return "storage";
        }
        keyStorage.removeFromStorage(pubkey);
        if (keyStorage.readStoredKey(pubkey).status !== "missing") {
            // A saved key read first on reload would bypass the passkey,
            // so the old state is put back and the new passkey let go.
            const isUndone = previous
                ? writePasskeyUnlockRecord(storage, storageKeys, pubkey, previous)
                : removePasskeyUnlockRecord(storage, storageKeys, pubkey);
            // A record that stays needs its passkey.
            if (isUndone) passkeyUnlock.forget(registered.record);
            else logger.error("passkey record could not be put back");
            return "storage";
        }
        if (previous && previous.credentialId !== registered.record.credentialId) passkeyUnlock.forget(previous);
        return null;
    }

    private savePlain({ nsec, pubkey }: SecretKeyToSave): string | null {
        const { keyStorage } = this.options;
        const before = keyStorage.readStoredKey(pubkey);
        const inMemory = keyStorage.getFromStore();
        if (!keyStorage.saveToStorage(nsec, pubkey).success) return "storage";
        const kept = keyStorage.readStoredKey(pubkey);
        if (kept.status !== "found" || kept.secretKey !== nsec) {
            // The storage dropped the write: the passkey record may be all there is, so it stays.
            keyStorage.setCurrentSecretKey(inMemory);
            return "storage";
        }
        return this.dropPasskeyRecord(pubkey, before, inMemory);
    }

    private removeSaved(pubkey: string): string | null {
        const { keyStorage } = this.options;
        const before = this.read(pubkey).mode;
        const stored = keyStorage.readStoredKey(pubkey);
        const inMemory = keyStorage.getFromStore();
        this.forget(pubkey);
        const left = this.read(pubkey).mode;
        // A storage that cannot be read at all keeps nobody from signing in without it.
        if (left === "none" || (left === "unavailable" && before === "unavailable")) return null;
        // Half of it went: the saved key, but not the passkey record beside it.
        if (stored.status !== "missing") this.putBack(pubkey, stored, inMemory);
        return "storage";
    }

    /**
     * Removes the passkey record after the key was saved another way. One that
     * stays would still open the account later, so the save is undone then.
     * An error code, or null when the record is gone.
     */
    private dropPasskeyRecord(pubkey: string, before: StoredSecretKeyReadResult, inMemory: string | null): string | null {
        if (this.removePasskeyRecord(pubkey)) return null;
        this.putBack(pubkey, before, inMemory);
        return "storage";
    }

    /** Puts back what was saved for the account, and the key that was in memory. */
    private putBack(pubkey: string, before: StoredSecretKeyReadResult, inMemory: string | null): void {
        const { keyStorage } = this.options;
        if (before.status === "found") keyStorage.saveToStorage(before.secretKey, pubkey);
        else if (before.status === "encrypted") keyStorage.saveEncryptedToStorage(before.ncryptsec, pubkey);
        else if (before.status === "missing") keyStorage.removeFromStorage(pubkey);
        keyStorage.setCurrentSecretKey(inMemory);
    }

    /** Whether the account's passkey record is gone. It logs when it stays. */
    private removePasskeyRecord(pubkey: string): boolean {
        const { storage, storageKeys, passkeyUnlock, logger } = this.options;
        const isGone = removePasskeyUnlockRecord(storage, storageKeys, pubkey, passkeyUnlock);
        if (!isGone) logger.error("passkey record removal failed");
        return isGone;
    }
}
