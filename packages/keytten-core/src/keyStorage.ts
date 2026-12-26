import type { LoginLogger } from "./logger";
import { derivePublicKeyFromNsec } from "./keys";
import { isNcryptsec, readNcryptsecParams } from "./nip49";
import { assertLoginStorageKeys, type LoginStorageKeys } from "./storageKeys";
import type { StoredSecretKeyReadResult } from "./storedSecretKey";

/** Why a key storage or lookup step failed. */
export interface KeyManagerError {
    type: 'storage' | 'network' | 'validation';
    message: string;
    originalError?: unknown;
}

/**
 * Saves and reads an account's secret key in a Storage (localStorage in
 * eHagaki) under `storageKeys.secretKey`, and keeps the in-memory key in
 * `secretKeyStore`.
 */
export class KeyStorage {
    constructor(
        private localStorage: Storage,
        /** The keys secret keys are saved under. */
        readonly storageKeys: LoginStorageKeys,
        /** Receives failed reads and writes, with the caught error. */
        private logger: Pick<LoginLogger, 'error'>,
        private secretKeyStore: { value: string | null; set: (value: string | null) => void }
    ) {
        assertLoginStorageKeys(storageKeys, "KeyStorage");
    }

    saveToStorage(key: string, pubkeyHex?: string): { success: boolean; error?: KeyManagerError } {
        if (!key?.trim()) {
            return {
                success: false,
                error: { type: 'validation', message: 'Key cannot be empty' }
            };
        }
        const trimmedKey = key.trim();
        if (isNcryptsec(trimmedKey)) {
            return {
                success: false,
                error: { type: 'validation', message: 'An ncryptsec is saved with saveEncryptedToStorage' }
            };
        }
        try {
            this.localStorage.setItem(this.storageKeys.secretKey(pubkeyHex), trimmedKey);
            this.secretKeyStore.set(trimmedKey);
            return { success: true };
        } catch (error) {
            const keyError: KeyManagerError = {
                type: 'storage',
                message: 'Failed to save the secret key',
                originalError: error
            };
            this.logger.error("secret key save failed:", error);
            return { success: false, error: keyError };
        }
    }

    /**
     * Saves an account's NIP-49 ncryptsec. Unlike {@link saveToStorage}, the
     * in-memory key is left alone: an ncryptsec is locked and never signs.
     * One that is not well-formed is refused, as it could not be unlocked.
     * The write replaces a saved nsec, so a failure keeps the old value. The
     * value is read back, so a storage that drops the write reports a failure.
     */
    saveEncryptedToStorage(ncryptsec: string, pubkeyHex: string): { success: boolean; error?: KeyManagerError } {
        const trimmed = ncryptsec?.trim() ?? '';
        if (!pubkeyHex || !readNcryptsecParams(trimmed)) {
            return {
                success: false,
                error: { type: 'validation', message: 'Not an ncryptsec for an account' }
            };
        }
        try {
            const storageKey = this.storageKeys.secretKey(pubkeyHex);
            this.localStorage.setItem(storageKey, trimmed);
            if (this.localStorage.getItem(storageKey) !== trimmed) {
                return {
                    success: false,
                    error: { type: 'storage', message: 'ncryptsec was not kept' }
                };
            }
            return { success: true };
        } catch (error) {
            this.logger.error("ncryptsec save failed", error);
            return {
                success: false,
                error: { type: 'storage', message: 'ncryptsec save failed', originalError: error }
            };
        }
    }

    loadFromStorage(pubkeyHex?: string): string | null {
        // pubkeyHex未指定の場合のみストアから取得を試行
        if (!pubkeyHex) {
            let key = this.secretKeyStore.value;
            if (key) return key;
        }

        try {
            const key = this.localStorage.getItem(this.storageKeys.secretKey(pubkeyHex));
            // An ncryptsec is locked: it is never an in-memory signing key.
            if (!key || isNcryptsec(key)) {
                return null;
            }
            // Another account's key under this one's name is not taken into memory.
            const owner = pubkeyHex && derivePublicKeyFromNsec(key).hex;
            if (!owner || owner === pubkeyHex) this.secretKeyStore.set(key);
            return key;
        } catch (error) {
            this.logger.error("secret key read failed:", error);
            return null;
        }
    }

    readStoredKey(pubkeyHex?: string): StoredSecretKeyReadResult {
        try {
            const secretKey = this.localStorage.getItem(this.storageKeys.secretKey(pubkeyHex));
            if (!secretKey) return { status: 'missing' };
            return isNcryptsec(secretKey)
                ? { status: 'encrypted', ncryptsec: secretKey }
                : { status: 'found', secretKey };
        } catch {
            return { status: 'error' };
        }
    }

    /**
     * Legacy migration only: persist a per-account key without changing the
     * runtime secret-key store, and confirm the stored value immediately.
     */
    writeStoredKeyForMigration(pubkeyHex: string, secretKey: string):
        | { status: 'saved' }
        | { status: 'error' } {
        try {
            this.localStorage.setItem(this.storageKeys.secretKey(pubkeyHex), secretKey);
            return this.localStorage.getItem(this.storageKeys.secretKey(pubkeyHex)) === secretKey
                ? { status: 'saved' }
                : { status: 'error' };
        } catch {
            return { status: 'error' };
        }
    }

    /**
     * Legacy migration only: remove a stored key without changing the runtime
     * secret-key store, and confirm that the key is absent immediately.
     */
    removeStoredKeyForMigration(pubkeyHex?: string):
        | { status: 'removed' }
        | { status: 'error' } {
        try {
            const storageKey = this.storageKeys.secretKey(pubkeyHex);
            this.localStorage.removeItem(storageKey);
            return this.localStorage.getItem(storageKey) === null
                ? { status: 'removed' }
                : { status: 'error' };
        } catch {
            return { status: 'error' };
        }
    }

    setCurrentSecretKey(secretKey: string | null): void {
        this.secretKeyStore.set(secretKey);
    }

    getFromStore(): string | null {
        return this.secretKeyStore.value;
    }

    hasStoredKey(pubkeyHex?: string): boolean {
        try {
            return !!this.localStorage.getItem(this.storageKeys.secretKey(pubkeyHex));
        } catch (error) {
            this.logger.error("secret key storage access failed:", error);
            return false;
        }
    }

    removeFromStorage(pubkeyHex: string): void {
        try {
            this.localStorage.removeItem(this.storageKeys.secretKey(pubkeyHex));
        } catch (error) {
            this.logger.error("secret key removal failed:", error);
        }
    }
}
