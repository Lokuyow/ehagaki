import { buildManagedRestoreCandidates } from './authManagedRestoreUtils';
import { isHex64, isLowerHex64 } from './utils/nostrHexUtils';
import type { AuthResult, AuthServiceDependencies, NcryptsecExportResult } from './types';
import type { AccountManager } from './accountManager';
import {
    ACTIVE_NIP07_STARTUP_IDENTITY_READ_TIMEOUT_MS,
    applyPublicKeyAuth,
    createManagedAuthRestoreDependencies,
    restoreManagedAccount,
    runManagedAuthRestore,
    type AuthInitializationResult,
    type ManagedRestoreResult,
    runLegacyAuthChecks,
    MANAGED_NIP07_IDENTITY_READ_TIMEOUT_MS,
    type RestoreResult,
} from './authRestoreUtils';
import { createAuthServiceRuntime, type AuthServiceRuntime } from './authServiceRuntime';
import { parsePublicKeyLogin } from './utils/nostrUtils';
import { createPublicKeyFormats } from 'keytten-core/keys';
import { RelayConfigUtils } from './relayConfigUtils';
import { ParentClientAuthService, type ParentClientConnectOptions } from './parentClientAuthService';
import { resetManagedAccountData } from './accountDataReset';
import type { Nip46PendingNostrConnectSession } from 'keytten-core/nip46/types';
import {
    captureLegacyNsecMigrationSnapshot,
    migrateLegacyNsec,
} from './legacyNsecMigration';
import type { PasskeyUnlockErrorCode, PasskeyUnlockRecord } from 'keytten-core/passkeyUnlock';
import {
    readPasskeyUnlockRecord,
    readSavedSecretKey,
    readSecretKeyStorageMode,
    readStoredPasskeyUnlockRecord,
    removePasskeyUnlockRecord,
    writePasskeyUnlockRecord,
} from 'keytten-core/passkeyUnlockStorage';
import { exportNcryptsec } from 'keytten-core/secretKeyExport';
import { withPasskeyErrorDetail } from 'keytten-core/passkeyErrorDetail';
import { AUTH_SUPERSEDED_ERROR } from './constants';
import type { PublicKeyData, StoredAccount } from './types';
import { nip19 } from 'nostr-tools';
import {
    decryptNcryptsec,
    NIP49_ENCRYPT_LOG_N,
    NIP49_KEY_SECURITY_BYTE_INSECURE,
    isNip49PasswordLongEnough,
    readNcryptsecParams,
    type Nip49ErrorCode,
    type Nip49KeySecurityByte,
} from 'keytten-core/nip49';
import type { SecretKeyStorageMode } from 'keytten-core/storedSecretKey';
import { isSameLoginStorageKeys, type LoginStorageKeys } from 'keytten-core/storageKeys';

import { canUseNosskey } from './nosskeyBridge.svelte';

type ParentClientAuthOptions = Pick<ParentClientConnectOptions, 'silent' | 'timeoutMs'>;

/** What an nsec login keeps on this device. */
type PersistedSecretKey =
    | { kind: 'plain' }
    | { kind: 'encrypted'; ncryptsec: string }
    | { kind: 'passkey'; record: PasskeyUnlockRecord }
    | { kind: 'none' };

type Nip49Outcome<T> = ({ ok: true } & T) | { ok: false; error: string };

const NIP49_AUTH_ERRORS: Record<Nip49ErrorCode, string> = {
    'wrong-password': 'wrong_password',
    'invalid-ncryptsec': 'invalid_ncryptsec',
    'cost-too-high': 'ncryptsec_cost_too_high',
    'codec-failed': 'nip49_failed',
};

/** The codes of `keytten-core/secretKeyExport` that have another name here. */
const NCRYPTSEC_EXPORT_ERRORS: Record<string, string | undefined> = {
    ...NIP49_AUTH_ERRORS,
    storage: 'credential_read_failed',
    nip49_unsupported: 'nip49_unavailable',
    nsec_required: 'secret_key_required',
    invalid_nsec: 'invalid_secret',
};

/** Creating a passkey fails for its own reasons, told apart from unlocking. */
const PASSKEY_CREATE_ERRORS: Record<PasskeyUnlockErrorCode, string> = {
    passkey_cancelled: 'passkey_create_cancelled',
    passkey_prf_unavailable: 'passkey_create_prf_unavailable',
    passkey_failed: 'passkey_create_failed',
    passkey_unsupported: 'passkey_unsupported',
};

function toNip49AuthError(error: unknown): string {
    const code = (error as { code?: Nip49ErrorCode } | null)?.code;
    return (code && NIP49_AUTH_ERRORS[code]) || 'nip49_failed';
}

function isKeySecurityByte(value: number | undefined): value is Nip49KeySecurityByte {
    return value === 0x00 || value === 0x01 || value === 0x02;
}

export interface PendingNip46AuthSession {
    connectionUri: string;
    ready: Promise<void>;
    handshakeStarted: Promise<void>;
    completion: Promise<AuthResult>;
    cancel: () => Promise<void>;
}

// --- メインのAuthServiceクラス ---
export class AuthService {
    private readonly runtime: AuthServiceRuntime;
    private accountManager: AccountManager | null = null;
    /** The NIP-46 login whose session is being saved, the newest one if there are several. */
    private savingNip46Login: { pubkeyHex: string } | null = null;

    constructor(dependencies: AuthServiceDependencies) {
        this.runtime = createAuthServiceRuntime(dependencies);
    }

    // --- AccountManager設定 ---

    setAccountManager(accountManager: AccountManager): void {
        const accountKeys = (accountManager as { storageKeys?: LoginStorageKeys }).storageKeys;
        // The account manager removes and migrates saved data itself, so it
        // must name the same keys or a removed account's key would stay.
        if (accountKeys && !isSameLoginStorageKeys(accountKeys, this.runtime.storageKeys)) {
            throw new TypeError('AuthService and its AccountManager need storageKeys with the same prefix');
        }
        this.accountManager = accountManager;
    }

    getNip07Service() {
        return this.runtime.nip07Service;
    }

    authenticateWithPublicKey(input: string): AuthResult & { profileRelayHints?: string[] } {
        const accountManager = this.accountManager;
        if (!this.runtime.publicKeyAuthEnabled || !accountManager) {
            return { success: false, error: 'public-key-auth-disabled' };
        }
        const identity = parsePublicKeyLogin(input);
        if (!identity) return { success: false, error: 'invalid_public_key' };

        const { pubkeyHex } = identity;
        const existingType = accountManager.getAccountType(pubkeyHex);
        if (existingType && existingType !== 'npub') {
            return { success: false, error: 'public_key_account_already_registered' };
        }
        try {
            const { npub, nprofile } = createPublicKeyFormats(pubkeyHex);
            const profileRelayHints = RelayConfigUtils.sanitizeExternalRelayUrls(identity.relayHints, {
                limit: RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT,
            });
            accountManager.addAccount(pubkeyHex, 'npub');
            this.runtime.publicKeyState.setNsec('');
            this.runtime.setPublicKeyAuthFn(pubkeyHex, npub, nprofile);
            return { success: true, pubkeyHex, profileRelayHints };
        } catch {
            this.runtime.console.error('公開鍵ログインの保存に失敗しました');
            return { success: false, error: 'error_saving' };
        }
    }

    hasNosskeyStartupCandidate(): boolean {
        const stored = this.accountManager?.getAuthRestoreSnapshot();
        if (stored?.status !== 'ready') return false;
        return buildManagedRestoreCandidates(stored.snapshot).some(candidate => candidate.type === 'nosskey');
    }

    authenticateWithNosskey(pubkeyHex: string): AuthResult {
        const accounts = this.accountManager;
        if (!canUseNosskey() || !accounts) return { success: false, error: 'nosskey.unavailable' };
        if (!isLowerHex64(pubkeyHex)) return { success: false, error: 'nosskey.invalid_result' };
        try {
            const { npub, nprofile } = createPublicKeyFormats(pubkeyHex);
            const stored = accounts.getAuthRestoreSnapshot();
            if (stored.status !== 'ready') return { success: false, error: 'nosskey.storage' };
            const existing = stored.snapshot.accounts.find(account => account.pubkeyHex === pubkeyHex);
            if (existing && existing.type !== 'nosskey') {
                return { success: false, error: 'nosskey.account_conflict' };
            }
            accounts.addAccount(pubkeyHex, 'nosskey');
            this.runtime.setNosskeyAuthFn(pubkeyHex, npub, nprofile);
            return { success: true, pubkeyHex };
        } catch {
            return { success: false, error: 'nosskey.storage' };
        }
    }

    // --- nsec認証 ---

    /**
     * Signs in with an nsec. `storage` chooses what stays on this device:
     * the plain nsec (default), an ncryptsec encrypted with `password`, the
     * key wrapped by a passkey created now, or nothing (the key lives in this
     * tab's memory only).
     */
    async authenticateWithNsec(
        secretKey: string,
        options: { storage?: SecretKeyStorageMode; password?: string } = {},
    ): Promise<AuthResult> {
        if (!this.runtime.localNsecAuthEnabled) {
            return { success: false, error: 'local-nsec-auth-disabled' };
        }

        if (!this.runtime.keyManager.isValidNsec(secretKey)) {
            return { success: false, error: 'invalid_secret' };
        }

        try {
            const derived = this.runtime.keyManager.derivePublicKey(secretKey);
            if (!derived.hex) {
                return { success: false, error: 'derivation_failed' };
            }

            const storage = options.storage ?? 'plain';
            let persisted: PersistedSecretKey = { kind: storage === 'none' ? 'none' : 'plain' };
            if (storage === 'encrypted') {
                const encrypted = await this.encryptSecretKey(
                    secretKey,
                    options.password,
                    NIP49_KEY_SECURITY_BYTE_INSECURE,
                );
                if (!encrypted.ok) return { success: false, error: encrypted.error };
                persisted = { kind: 'encrypted', ncryptsec: encrypted.ncryptsec };
            } else if (storage === 'passkey') {
                const registered = await this.registerPasskey(derived.hex, secretKey);
                if (!registered.ok) return { success: false, error: registered.error };
                persisted = { kind: 'passkey', record: registered.record };
            }

            return await this.commitNsecLogin(secretKey, derived, persisted);
        } catch {
            this.runtime.console.error('nsec認証処理中にエラー', {
                stage: 'nsec-authentication',
                reason: 'unexpected',
            });
            return { success: false, error: 'authentication_error' };
        }
    }

    /**
     * Signs in with a NIP-49 ncryptsec. It is saved as given (keeping its cost
     * and key security byte) unless `storage` is `none`.
     */
    async authenticateWithNcryptsec(
        ncryptsec: string,
        password: string,
        options: { storage?: 'encrypted' | 'none' } = {},
    ): Promise<AuthResult> {
        if (!this.runtime.localNsecAuthEnabled) {
            return { success: false, error: 'local-nsec-auth-disabled' };
        }

        try {
            const decrypted = await this.decryptToNsec(ncryptsec, password);
            if (!decrypted.ok) return { success: false, error: decrypted.error };

            const derived = this.runtime.keyManager.derivePublicKey(decrypted.secretKey);
            if (!derived.hex) {
                return { success: false, error: 'derivation_failed' };
            }

            return await this.commitNsecLogin(
                decrypted.secretKey,
                derived,
                options.storage === 'none'
                    ? { kind: 'none' }
                    : { kind: 'encrypted', ncryptsec: ncryptsec.trim() },
            );
        } catch {
            this.runtime.console.error('nsec認証処理中にエラー', {
                stage: 'ncryptsec-authentication',
                reason: 'unexpected',
            });
            return { success: false, error: 'authentication_error' };
        }
    }

    /**
     * Decrypts the saved ncryptsec of an nsec account and keeps the key in this
     * tab's memory. It does not change the session: restore or switch to the
     * account afterwards to sign in with the unlocked key.
     */
    async unlockAccount(pubkeyHex: string, password: string): Promise<AuthResult> {
        if (!this.runtime.localNsecAuthEnabled) {
            return { success: false, error: 'local-nsec-auth-disabled' };
        }
        if (this.accountManager?.getAccountType(pubkeyHex) !== 'nsec') {
            return { success: false, error: 'account_not_found' };
        }

        try {
            const stored = this.runtime.keyManager.readStoredKey(pubkeyHex);
            if (stored.status === 'error') return { success: false, error: 'credential_read_failed' };
            if (stored.status !== 'encrypted') return { success: false, error: 'not_locked' };

            const decrypted = await this.decryptForAccount(pubkeyHex, stored.ncryptsec, password);
            if (!decrypted.ok) return { success: false, error: decrypted.error };

            this.runtime.keyManager.rememberUnlockedKey(pubkeyHex, decrypted.secretKey);
            return { success: true, pubkeyHex };
        } catch {
            this.runtime.console.error('ロック解除中にエラー', {
                stage: 'unlock',
                reason: 'unexpected',
            });
            return { success: false, error: 'authentication_error' };
        }
    }

    /**
     * Keeps a typed nsec in this tab's memory for an account whose key only a
     * passkey protects, when the passkey cannot be used. The saved passkey
     * protection stays as it is. Like {@link unlockAccount}, it does not
     * change the session.
     */
    unlockAccountWithSecretKey(pubkeyHex: string, secretKey: string): AuthResult {
        if (!this.runtime.localNsecAuthEnabled) {
            return { success: false, error: 'local-nsec-auth-disabled' };
        }
        if (this.accountManager?.getAccountType(pubkeyHex) !== 'nsec') {
            return { success: false, error: 'account_not_found' };
        }

        const { keyManager } = this.runtime;
        try {
            if (this.getSecretKeyStorageMode(pubkeyHex) !== 'passkey') {
                return { success: false, error: 'not_locked' };
            }
            if (!keyManager.isValidNsec(secretKey)) return { success: false, error: 'invalid_secret' };
            if (keyManager.derivePublicKey(secretKey).hex !== pubkeyHex) {
                return { success: false, error: 'identity_mismatch' };
            }
            keyManager.rememberUnlockedKey(pubkeyHex, secretKey);
            return { success: true, pubkeyHex };
        } catch {
            this.runtime.console.error('ロック解除中にエラー', {
                stage: 'unlock-secret-key',
                reason: 'unexpected',
            });
            return { success: false, error: 'authentication_error' };
        }
    }

    /**
     * Changes how an nsec account keeps its key on this device. The key must be
     * in this tab's memory (signed in or unlocked). Replacing or removing an
     * encryption needs `currentPassword`; encrypting needs `password`. Leaving
     * a passkey-only protection for a saved key asks for the passkey first,
     * and saving a key that is not saved needs the nsec as `secretKey`.
     * Protecting with a passkey creates one unless an encrypted key already
     * has one.
     */
    async changeSecretKeyStorage(
        pubkeyHex: string,
        options: {
            storage: SecretKeyStorageMode;
            password?: string;
            currentPassword?: string;
            /** The nsec typed again, when saving a key that is not saved now. */
            secretKey?: string;
            /** Shown by the passkey manager when a passkey is created. */
            displayName?: string;
        },
    ): Promise<AuthResult> {
        if (!this.runtime.localNsecAuthEnabled) {
            return { success: false, error: 'local-nsec-auth-disabled' };
        }
        if (this.accountManager?.getAccountType(pubkeyHex) !== 'nsec') {
            return { success: false, error: 'account_not_found' };
        }

        const { keyManager } = this.runtime;
        try {
            const secretKey = this.readKeyInMemory(pubkeyHex);
            if (!secretKey) return { success: false, error: 'secret_key_unavailable' };

            const stored = keyManager.readStoredKey(pubkeyHex);
            if (stored.status === 'error') return { success: false, error: 'credential_read_failed' };
            const current = this.storedKeyStorageMode(pubkeyHex, stored);
            if (current === 'passkey' && options.storage === 'passkey') return { success: true, pubkeyHex };

            if (stored.status === 'encrypted' && options.storage !== 'none') {
                const confirmed = await this.decryptForAccount(
                    pubkeyHex,
                    stored.ncryptsec,
                    options.currentPassword ?? '',
                );
                if (!confirmed.ok) return { success: false, error: confirmed.error };
            }
            // Saving the key another way must not be a way around the passkey.
            if (current === 'passkey' && options.storage !== 'none') {
                const confirmed = await this.confirmWithPasskey(pubkeyHex);
                if (confirmed) return { success: false, error: confirmed };
            }
            // An unsaved key leaves nothing to check against, and a protected
            // key may have just been unsaved: saving it again needs the nsec,
            // so "not saved" is never a way around the password or passkey.
            if (current === 'none' && options.storage !== 'none') {
                const confirmed = this.confirmWithSecretKey(pubkeyHex, options.secretKey);
                if (confirmed) return { success: false, error: confirmed };
            }

            if (options.storage === 'passkey') {
                return await this.protectWithPasskeyOnly(pubkeyHex, secretKey, stored, options.displayName);
            }

            if (options.storage === 'none') {
                // The record goes first: with no saved key, a record left
                // behind would still mean "protected by a passkey".
                if (!this.removePasskeyUnlockRecord(pubkeyHex)) {
                    return { success: false, error: 'error_saving' };
                }
                if (stored.status !== 'missing'
                    && keyManager.removeStoredKeyForMigration(pubkeyHex).status !== 'removed') {
                    return { success: false, error: 'error_saving' };
                }
                keyManager.rememberUnlockedKey(pubkeyHex, secretKey);
                return { success: true, pubkeyHex };
            }

            let valueToStore = secretKey;
            if (options.storage === 'encrypted') {
                const previousKeySecurityByte = stored.status === 'encrypted'
                    ? readNcryptsecParams(stored.ncryptsec)?.keySecurityByte
                    : undefined;
                const encrypted = await this.encryptSecretKey(
                    secretKey,
                    options.password,
                    isKeySecurityByte(previousKeySecurityByte)
                        ? previousKeySecurityByte
                        : NIP49_KEY_SECURITY_BYTE_INSECURE,
                );
                if (!encrypted.ok) return { success: false, error: encrypted.error };
                valueToStore = encrypted.ncryptsec;
            }

            if (keyManager.writeStoredKeyForMigration(pubkeyHex, valueToStore).status !== 'saved') {
                return { success: false, error: 'error_saving' };
            }
            // From passkey-only to encrypted, the passkey stays as a second way to unlock.
            if (options.storage === 'plain') {
                // A record left next to a plain key would come back as a way to
                // unlock once the key is encrypted again, so the change is undone.
                if (!this.removePasskeyUnlockRecord(pubkeyHex)) {
                    if (stored.status === 'encrypted') {
                        keyManager.writeStoredKeyForMigration(pubkeyHex, stored.ncryptsec);
                    } else if (stored.status === 'missing') {
                        keyManager.removeStoredKeyForMigration(pubkeyHex);
                    }
                    return { success: false, error: 'error_saving' };
                }
                keyManager.forgetUnlockedKey(pubkeyHex);
            } else {
                keyManager.rememberUnlockedKey(pubkeyHex, secretKey);
            }
            return { success: true, pubkeyHex };
        } catch {
            this.runtime.console.error('鍵の保存方式の変更中にエラー', {
                stage: 'change-secret-key-storage',
                reason: 'unexpected',
            });
            return { success: false, error: 'error_saving' };
        }
    }

    /**
     * Writes the account's key out as an ncryptsec for a backup or another
     * client. The key must be in this tab's memory, and the saved key does not
     * change. The same checks as {@link changeSecretKeyStorage} apply, so a
     * backup with a new password is never a way around the protection: an
     * encrypted key needs `currentPassword` (and is returned as saved unless
     * `password` is given), a passkey-only key asks for the passkey, and a key
     * that is not saved needs the nsec as `secretKey`. Other keys are
     * encrypted with `password`.
     */
    async exportNcryptsec(
        pubkeyHex: string,
        options: {
            /** The password to encrypt with; for an encrypted key, only to use another one. */
            password?: string;
            /** The password of the saved ncryptsec. */
            currentPassword?: string;
            /** The nsec typed again, when the key is not saved. */
            secretKey?: string;
        },
    ): Promise<NcryptsecExportResult> {
        if (!this.runtime.localNsecAuthEnabled) {
            return { success: false, error: 'local-nsec-auth-disabled' };
        }
        if (this.accountManager?.getAccountType(pubkeyHex) !== 'nsec') {
            return { success: false, error: 'account_not_found' };
        }

        const { keyManager } = this.runtime;
        try {
            const secretKey = this.readKeyInMemory(pubkeyHex);
            if (!secretKey) return { success: false, error: 'secret_key_unavailable' };

            const stored = keyManager.readStoredKey(pubkeyHex);
            const saved = readSavedSecretKey(this.runtime.localStorage, this.runtime.storageKeys, pubkeyHex, stored);
            const exported = await exportNcryptsec(
                {
                    pubkey: pubkeyHex,
                    saved: saved.mode === 'plain' ? { mode: 'plain', secretKey } : saved,
                    nip49Codec: this.runtime.nip49Codec,
                    passkeyUnlock: this.runtime.passkeyUnlock,
                },
                { password: options.password, currentPassword: options.currentPassword, nsec: options.secretKey },
            );
            return exported.ok
                ? { success: true, ncryptsec: exported.ncryptsec }
                : {
                    success: false,
                    error: withPasskeyErrorDetail(NCRYPTSEC_EXPORT_ERRORS[exported.error] ?? exported.error, exported.detail),
                };
        } catch {
            this.runtime.console.error('ncryptsec の書き出し中にエラー', {
                stage: 'export-ncryptsec',
                reason: 'unexpected',
            });
            return { success: false, error: 'nip49_failed' };
        }
    }

    /** Whether this browser may unlock encrypted keys with a passkey. */
    async isPasskeyUnlockSupported(): Promise<boolean> {
        const { passkeyUnlock, localNsecAuthEnabled } = this.runtime;
        if (!localNsecAuthEnabled || !passkeyUnlock) return false;
        try {
            return await passkeyUnlock.isSupported();
        } catch {
            return false;
        }
    }

    /** Whether the account's saved key can be unlocked with a passkey (with or without a password). */
    hasPasskeyUnlock(pubkeyHex: string): boolean {
        if (!this.runtime.localNsecAuthEnabled || !this.runtime.passkeyUnlock) return false;
        if (this.accountManager?.getAccountType(pubkeyHex) !== 'nsec') return false;
        const stored = this.runtime.keyManager.readStoredKey(pubkeyHex);
        return (stored.status === 'encrypted' || stored.status === 'missing')
            && this.readPasskeyUnlockRecord(pubkeyHex) !== null;
    }

    /**
     * Lets a passkey unlock the account's encrypted key. The key must be in
     * this tab's memory, and the current password is checked first so that a
     * briefly unattended session cannot add a way around the password.
     */
    async enablePasskeyUnlock(
        pubkeyHex: string,
        options: { currentPassword: string; displayName?: string },
    ): Promise<AuthResult> {
        const { keyManager, passkeyUnlock } = this.runtime;
        if (!this.runtime.localNsecAuthEnabled) {
            return { success: false, error: 'local-nsec-auth-disabled' };
        }
        if (!passkeyUnlock) return { success: false, error: 'passkey_unsupported' };
        if (this.accountManager?.getAccountType(pubkeyHex) !== 'nsec') {
            return { success: false, error: 'account_not_found' };
        }

        try {
            const secretKey = this.readKeyInMemory(pubkeyHex);
            if (!secretKey) return { success: false, error: 'secret_key_unavailable' };
            const stored = keyManager.readStoredKey(pubkeyHex);
            if (stored.status === 'error') return { success: false, error: 'credential_read_failed' };
            if (stored.status !== 'encrypted') return { success: false, error: 'not_encrypted' };

            const confirmed = await this.decryptForAccount(pubkeyHex, stored.ncryptsec, options.currentPassword);
            if (!confirmed.ok) return { success: false, error: confirmed.error };

            const registered = await this.registerPasskey(pubkeyHex, secretKey, options.displayName);
            if (!registered.ok) return { success: false, error: registered.error };

            const previous = this.readPasskeyUnlockRecord(pubkeyHex);
            if (!this.writePasskeyUnlockRecord(pubkeyHex, registered.record)) {
                passkeyUnlock.forget(registered.record);
                return { success: false, error: 'error_saving' };
            }
            if (previous && previous.credentialId !== registered.record.credentialId) {
                passkeyUnlock.forget(previous);
            }
            return { success: true, pubkeyHex };
        } catch {
            this.runtime.console.error('パスキーの登録中にエラー', {
                stage: 'enable-passkey-unlock',
                reason: 'unexpected',
            });
            return { success: false, error: 'passkey_failed' };
        }
    }

    /**
     * Stops unlocking the account with its passkey; the password still works.
     * A key that only the passkey protects is changed with
     * {@link changeSecretKeyStorage} instead.
     */
    disablePasskeyUnlock(pubkeyHex: string): AuthResult {
        if (this.getSecretKeyStorageMode(pubkeyHex) === 'passkey') {
            return { success: false, error: 'passkey_only' };
        }
        return this.removePasskeyUnlockRecord(pubkeyHex)
            ? { success: true, pubkeyHex }
            : { success: false, error: 'error_saving' };
    }

    /**
     * Unwraps the account's key with its passkey and keeps it in this tab's
     * memory. Like {@link unlockAccount}, it does not change the session.
     */
    async unlockAccountWithPasskey(pubkeyHex: string): Promise<AuthResult> {
        const { keyManager, passkeyUnlock } = this.runtime;
        if (!this.runtime.localNsecAuthEnabled) {
            return { success: false, error: 'local-nsec-auth-disabled' };
        }
        if (!passkeyUnlock) return { success: false, error: 'passkey_unsupported' };
        if (this.accountManager?.getAccountType(pubkeyHex) !== 'nsec') {
            return { success: false, error: 'account_not_found' };
        }

        try {
            const stored = keyManager.readStoredKey(pubkeyHex);
            if (stored.status === 'error') return { success: false, error: 'credential_read_failed' };
            if (stored.status !== 'encrypted' && stored.status !== 'missing') {
                return { success: false, error: 'not_locked' };
            }

            const unlocked = await this.unwrapWithPasskey(pubkeyHex);
            if (!unlocked.ok) return { success: false, error: unlocked.error };

            keyManager.rememberUnlockedKey(pubkeyHex, unlocked.secretKey);
            return { success: true, pubkeyHex };
        } catch {
            this.runtime.console.error('パスキーでのロック解除中にエラー', {
                stage: 'passkey-unlock',
                reason: 'unexpected',
            });
            return { success: false, error: 'passkey_failed' };
        }
    }

    /** Creates a passkey for the account and wraps its key with it. */
    private async registerPasskey(
        pubkeyHex: string,
        secretKey: string,
        displayName?: string,
    ): Promise<{ ok: true; record: PasskeyUnlockRecord } | { ok: false; error: string }> {
        const { passkeyUnlock } = this.runtime;
        if (!passkeyUnlock) return { ok: false, error: 'passkey_unsupported' };
        const decoded = nip19.decode(secretKey);
        if (decoded.type !== 'nsec') return { ok: false, error: 'secret_key_unavailable' };
        try {
            const npub = nip19.npubEncode(pubkeyHex);
            const registered = await passkeyUnlock.register({
                pubkeyHex,
                userName: npub,
                displayName: displayName?.trim() || npub,
                secretKey: decoded.data,
            });
            return registered.ok
                ? { ok: true, record: registered.record }
                : {
                    ok: false,
                    error: withPasskeyErrorDetail(PASSKEY_CREATE_ERRORS[registered.error], registered.detail),
                };
        } finally {
            decoded.data.fill(0);
        }
    }

    /** Asks for the account's passkey and returns the nsec it unwraps. */
    private async unwrapWithPasskey(
        pubkeyHex: string,
    ): Promise<{ ok: true; secretKey: string } | { ok: false; error: string }> {
        const { keyManager, passkeyUnlock } = this.runtime;
        if (!passkeyUnlock) return { ok: false, error: 'passkey_unsupported' };
        const record = this.readPasskeyUnlockRecord(pubkeyHex);
        if (!record) return { ok: false, error: 'passkey_not_registered' };

        const unlocked = await passkeyUnlock.unlock(record, pubkeyHex);
        if (!unlocked.ok) return { ok: false, error: withPasskeyErrorDetail(unlocked.error, unlocked.detail) };
        const secretKey = nip19.nsecEncode(unlocked.secretKey);
        unlocked.secretKey.fill(0);
        return keyManager.derivePublicKey(secretKey).hex === pubkeyHex
            ? { ok: true, secretKey }
            : { ok: false, error: 'identity_mismatch' };
    }

    /** Checks that the account's passkey still unwraps its key; an error code otherwise. */
    private async confirmWithPasskey(pubkeyHex: string): Promise<string | undefined> {
        const unwrapped = await this.unwrapWithPasskey(pubkeyHex);
        return unwrapped.ok ? undefined : unwrapped.error;
    }

    /** Checks that a typed nsec is the account's key; an error code otherwise. */
    private confirmWithSecretKey(pubkeyHex: string, secretKey: string | undefined): string | undefined {
        const { keyManager } = this.runtime;
        const typed = secretKey?.trim();
        if (!typed) return 'secret_key_required';
        if (!keyManager.isValidNsec(typed)) return 'invalid_secret';
        return keyManager.derivePublicKey(typed).hex === pubkeyHex ? undefined : 'identity_mismatch';
    }

    /**
     * Keeps the key wrapped by a passkey alone. An encrypted key that already
     * has a working passkey keeps it; otherwise a passkey is created. The
     * passkey record is written before the saved key is removed, so a failure
     * leaves the key as it was.
     */
    private async protectWithPasskeyOnly(
        pubkeyHex: string,
        secretKey: string,
        stored: ReturnType<AuthServiceRuntime['keyManager']['readStoredKey']>,
        displayName?: string,
    ): Promise<AuthResult> {
        const { keyManager, passkeyUnlock } = this.runtime;
        if (!passkeyUnlock) return { success: false, error: 'passkey_unsupported' };

        let created: PasskeyUnlockRecord | null = null;
        const existing = stored.status === 'encrypted' ? this.readPasskeyUnlockRecord(pubkeyHex) : null;
        if (existing) {
            // The password is about to go: make sure the passkey still works.
            const confirmed = await this.confirmWithPasskey(pubkeyHex);
            if (confirmed) return { success: false, error: confirmed };
        } else {
            const registered = await this.registerPasskey(pubkeyHex, secretKey, displayName);
            if (!registered.ok) return { success: false, error: registered.error };
            created = registered.record;
            if (!this.writePasskeyUnlockRecord(pubkeyHex, created)) {
                passkeyUnlock.forget(created);
                return { success: false, error: 'error_saving' };
            }
        }

        if (stored.status !== 'missing' && keyManager.removeStoredKeyForMigration(pubkeyHex).status !== 'removed') {
            if (created) {
                this.restorePasskeyUnlockRecord(pubkeyHex, null);
                passkeyUnlock.forget(created);
            }
            return { success: false, error: 'error_saving' };
        }
        keyManager.rememberUnlockedKey(pubkeyHex, secretKey);
        return { success: true, pubkeyHex };
    }

    private readPasskeyUnlockRecord(pubkeyHex: string): PasskeyUnlockRecord | null {
        return readPasskeyUnlockRecord(this.runtime.localStorage, this.runtime.storageKeys, pubkeyHex);
    }

    private writePasskeyUnlockRecord(pubkeyHex: string, record: PasskeyUnlockRecord): boolean {
        return writePasskeyUnlockRecord(this.runtime.localStorage, this.runtime.storageKeys, pubkeyHex, record);
    }

    /**
     * Puts back the record that was there before a failed change, without
     * telling the passkey manager. Whether it is seen to be back.
     */
    private restorePasskeyUnlockRecord(pubkeyHex: string, previous: PasskeyUnlockRecord | null): boolean {
        return previous
            ? this.writePasskeyUnlockRecord(pubkeyHex, previous)
            : removePasskeyUnlockRecord(this.runtime.localStorage, this.runtime.storageKeys, pubkeyHex);
    }

    /** Removes the account's passkey record, if any; false when it could not be removed. */
    private removePasskeyUnlockRecord(pubkeyHex: string): boolean {
        return removePasskeyUnlockRecord(this.runtime.localStorage, this.runtime.storageKeys, pubkeyHex, this.runtime.passkeyUnlock);
    }

    /**
     * Saves the key as `persisted` says, records the account, and only then
     * gives the key to the session, so a failure cannot leave another
     * account's session signing with this key.
     */
    private async commitNsecLogin(
        secretKey: string,
        derived: PublicKeyData,
        persisted: PersistedSecretKey,
    ): Promise<AuthResult> {
        const { keyManager } = this.runtime;
        const existingKey = keyManager.readStoredKey(derived.hex);
        if (existingKey.status === 'error') {
            if (persisted.kind === 'passkey') this.runtime.passkeyUnlock?.forget(persisted.record);
            return { success: false, error: 'error_saving' };
        }

        const storedRecord = readStoredPasskeyUnlockRecord(this.runtime.localStorage, this.runtime.storageKeys, derived.hex);
        if (storedRecord.status === 'error') {
            // The record that cannot be read may be all there is of the key.
            if (persisted.kind === 'passkey') this.runtime.passkeyUnlock?.forget(persisted.record);
            return { success: false, error: 'error_saving' };
        }

        // The passkey record is written first, so a failure below never leaves
        // the key unsaved with nothing to unwrap it.
        const previousRecord = storedRecord.status === 'found' ? storedRecord.record : null;
        const rollBackPasskey = () => {
            if (persisted.kind !== 'passkey') return;
            // A record that may still be there needs its passkey.
            if (this.restorePasskeyUnlockRecord(derived.hex, previousRecord)) {
                this.runtime.passkeyUnlock?.forget(persisted.record);
            }
        };
        if (persisted.kind === 'passkey' && !this.writePasskeyUnlockRecord(derived.hex, persisted.record)) {
            rollBackPasskey();
            return { success: false, error: 'error_saving' };
        }

        const valueToStore = persisted.kind === 'plain'
            ? secretKey
            : persisted.kind === 'encrypted' ? persisted.ncryptsec : null;
        let wroteKey = false;
        let removedKey: string | null = null;
        if (valueToStore !== null) {
            const keyAlreadyStored = (existingKey.status === 'found' && existingKey.secretKey === valueToStore)
                || (existingKey.status === 'encrypted' && existingKey.ncryptsec === valueToStore);
            if (!keyAlreadyStored) {
                if (keyManager.writeStoredKeyForMigration(derived.hex, valueToStore).status !== 'saved') {
                    return { success: false, error: 'error_saving' };
                }
                wroteKey = true;
            }
        } else if (existingKey.status !== 'missing') {
            const existingValue = existingKey.status === 'found' ? existingKey.secretKey : existingKey.ncryptsec;
            if (keyManager.removeStoredKeyForMigration(derived.hex).status !== 'removed') {
                // It may be gone all the same: the new passkey goes only once the old key is back.
                if (keyManager.writeStoredKeyForMigration(derived.hex, existingValue).status === 'saved') rollBackPasskey();
                return { success: false, error: 'error_saving' };
            }
            removedKey = existingValue;
        }

        let previousType: StoredAccount['type'] | null;
        try {
            previousType = this.recordAccount(derived.hex, 'nsec');
        } catch {
            // Never leave a secret key in storage without an account record.
            if (existingKey.status === 'missing' && wroteKey) {
                keyManager.removeStoredKeyForMigration(derived.hex);
            }
            const isKeyBack = removedKey === null
                || keyManager.writeStoredKeyForMigration(derived.hex, removedKey).status === 'saved';
            if (isKeyBack) rollBackPasskey();
            this.runtime.console.error('nsec認証処理中にエラー', {
                stage: 'account-record',
                reason: 'unexpected',
            });
            return { success: false, error: 'error_saving' };
        }

        if (persisted.kind === 'plain') {
            keyManager.forgetUnlockedKey(derived.hex);
        } else {
            keyManager.rememberUnlockedKey(derived.hex, secretKey);
        }
        // A passkey only unwraps an ncryptsec's key or stands alone; with a
        // plain or unsaved key it is stale.
        if (persisted.kind === 'plain' || persisted.kind === 'none') {
            this.removePasskeyUnlockRecord(derived.hex);
        } else if (
            persisted.kind === 'passkey'
            && previousRecord
            && previousRecord.credentialId !== persisted.record.credentialId
        ) {
            this.runtime.passkeyUnlock?.forget(previousRecord);
        }
        keyManager.setCurrentSecretKey(secretKey);
        this.runtime.setNsecAuthFn(derived.hex, derived.npub, derived.nprofile);
        await this.cleanupReplacedAuthData(derived.hex, previousType, 'nsec');
        return { success: true, pubkeyHex: derived.hex };
    }

    /** With no saved key, a passkey record means the passkey alone protects the key. */
    private storedKeyStorageMode(
        pubkeyHex: string,
        stored: ReturnType<AuthServiceRuntime['keyManager']['readStoredKey']>,
    ): SecretKeyStorageMode | 'unavailable' {
        return readSecretKeyStorageMode(this.runtime.localStorage, this.runtime.storageKeys, pubkeyHex, stored);
    }

    /**
     * How an nsec account keeps its key on this device without checking or
     * deriving the in-memory signing key.
     */
    getSecretKeyStorageMode(pubkeyHex: string): SecretKeyStorageMode | 'unavailable' | null {
        if (!this.runtime.localNsecAuthEnabled || this.accountManager?.getAccountType(pubkeyHex) !== 'nsec') {
            return null;
        }
        return this.storedKeyStorageMode(pubkeyHex, this.runtime.keyManager.readStoredKey(pubkeyHex));
    }

    /**
     * How an nsec account keeps its key on this device, and whether this tab
     * can sign with it now. Null for accounts that are not nsec accounts.
     */
    getSecretKeyStatus(pubkeyHex: string): {
        storage: SecretKeyStorageMode | 'unavailable';
        available: boolean;
    } | null {
        if (!this.runtime.localNsecAuthEnabled || this.accountManager?.getAccountType(pubkeyHex) !== 'nsec') {
            return null;
        }
        const stored = this.runtime.keyManager.readStoredKey(pubkeyHex);
        const storage = this.storedKeyStorageMode(pubkeyHex, stored);
        return { storage, available: this.readKeyInMemory(pubkeyHex, stored) !== null };
    }

    /** The account's nsec held in this tab: the session key, an unlocked key, or a plain saved key. */
    private readKeyInMemory(
        pubkeyHex: string,
        prefetchedStored?: ReturnType<AuthServiceRuntime['keyManager']['readStoredKey']>,
    ): string | null {
        const { keyManager } = this.runtime;
        const belongsToAccount = (key: string | null): key is string =>
            !!key && keyManager.isValidNsec(key) && keyManager.derivePublicKey(key).hex === pubkeyHex;

        const currentKey = keyManager.getFromStore();
        if (belongsToAccount(currentKey)) return currentKey;
        const unlockedKey = keyManager.getUnlockedKey(pubkeyHex);
        if (belongsToAccount(unlockedKey)) return unlockedKey;
        const stored = prefetchedStored ?? keyManager.readStoredKey(pubkeyHex);
        return stored.status === 'found' && belongsToAccount(stored.secretKey) ? stored.secretKey : null;
    }

    private async encryptSecretKey(
        secretKey: string,
        password: string | undefined,
        keySecurityByte: Nip49KeySecurityByte,
    ): Promise<Nip49Outcome<{ ncryptsec: string }>> {
        const codec = this.runtime.nip49Codec;
        if (!codec) return { ok: false, error: 'nip49_unavailable' };
        if (!password || !isNip49PasswordLongEnough(password)) {
            return { ok: false, error: 'password_too_short' };
        }

        const decoded = nip19.decode(secretKey);
        if (decoded.type !== 'nsec') return { ok: false, error: 'invalid_secret' };
        try {
            const ncryptsec = await codec.encrypt(decoded.data, password, {
                logN: NIP49_ENCRYPT_LOG_N,
                keySecurityByte,
            });
            return { ok: true, ncryptsec };
        } catch (error) {
            return { ok: false, error: toNip49AuthError(error) };
        } finally {
            decoded.data.fill(0);
        }
    }

    private async decryptToNsec(
        ncryptsec: string,
        password: string,
    ): Promise<Nip49Outcome<{ secretKey: string }>> {
        const codec = this.runtime.nip49Codec;
        if (!codec) return { ok: false, error: 'nip49_unavailable' };
        try {
            const bytes = await decryptNcryptsec(codec, ncryptsec, password);
            const secretKey = nip19.nsecEncode(bytes);
            bytes.fill(0);
            return { ok: true, secretKey };
        } catch (error) {
            return { ok: false, error: toNip49AuthError(error) };
        }
    }

    /** Decrypts an account's ncryptsec and checks that the key is that account's. */
    private async decryptForAccount(
        pubkeyHex: string,
        ncryptsec: string,
        password: string,
    ): Promise<Nip49Outcome<{ secretKey: string }>> {
        const decrypted = await this.decryptToNsec(ncryptsec, password);
        if (!decrypted.ok) return decrypted;
        return this.runtime.keyManager.derivePublicKey(decrypted.secretKey).hex === pubkeyHex
            ? decrypted
            : { ok: false, error: 'identity_mismatch' };
    }

    // --- NIP-07認証 ---

    isNip07Available(): boolean {
        return this.runtime.nip07Service.isAvailable();
    }

    /**
     * @param options.isCurrent Checked after the extension answers and before
     * anything is committed, so an answer that arrives after the user started
     * another login cannot replace that login.
     */
    async authenticateWithNip07(
        options: { isCurrent?: () => boolean } = {},
    ): Promise<AuthResult> {
        const available = await this.runtime.nip07Service.waitForExtension(3000);
        if (!available) {
            return { success: false, error: 'nip07_not_available' };
        }

        const result = await this.runtime.nip07Service.authenticate();
        if (!result.success) {
            return { success: false, error: result.error || 'nip07_auth_error' };
        }
        if (options.isCurrent && !options.isCurrent()) {
            return { success: false, error: AUTH_SUPERSEDED_ERROR };
        }

        return this.commitNip07Identity(result.pubkeyData);
    }

    async authenticateWithNip07ForAutoLogin(
        identity?: PublicKeyData,
    ): Promise<AuthResult> {
        let resolvedIdentity = identity;
        if (!resolvedIdentity) {
            const available = await this.runtime.nip07Service.waitForExtension(3000);
            if (!available) {
                return { success: false, error: 'nip07_not_available' };
            }

            const result = await this.runtime.nip07Service.authenticate({ timeoutMs: 3000 });
            if (!result.success) {
                return { success: false, error: result.error || 'nip07_auth_error' };
            }
            if (result.pubkeyHex !== result.pubkeyData.hex) {
                return { success: false, error: 'nip07_auth_error' };
            }
            resolvedIdentity = result.pubkeyData;
        }

        return this.commitNip07Identity(resolvedIdentity);
    }

    private async commitNip07Identity(identity: PublicKeyData): Promise<AuthResult> {
        let previousType: StoredAccount['type'] | null;
        try {
            previousType = this.recordAccount(identity.hex, 'nip07');
            this.runtime.setNip07AuthFn(identity.hex, identity.npub, identity.nprofile);
        } catch {
            this.runtime.console.error('NIP-07認証の確定に失敗しました', {
                stage: 'commit',
                reason: 'unexpected',
            });
            return { success: false, error: 'nip07_auth_error' };
        }

        await this.cleanupReplacedAuthData(identity.hex, previousType, 'nip07');
        return { success: true, pubkeyHex: identity.hex };
    }

    /** Reads the NIP-07 identity without changing auth, account, or active state. */
    async readNip07Identity(): Promise<PublicKeyData | null> {
        const result = await this.runtime.nip07Service.authenticate({
            timeoutMs: MANAGED_NIP07_IDENTITY_READ_TIMEOUT_MS,
        });
        return result.success && result.pubkeyData ? result.pubkeyData : null;
    }

    // --- NIP-46認証 ---

    /** @param options.isCurrent As in {@link finalizeNip46Authentication}. */
    async authenticateWithNip46(
        bunkerUrl: string,
        options: { isCurrent?: () => boolean } = {},
    ): Promise<AuthResult> {
        try {
            const pubkeyHex = await this.runtime.nip46Svc.connect(bunkerUrl);
            return await this.finalizeNip46Authentication(pubkeyHex, options);
        } catch (error) {
            this.runtime.console.error('NIP-46認証エラー', {
                stage: 'bunker-connect',
                reason: 'unexpected',
            });
            const msg = error instanceof Error ? error.message : 'nip46_connection_failed';
            return { success: false, error: msg };
        }
    }

    async startNip46NostrConnect(
        relays: string[],
        timeoutMs?: number,
    ): Promise<PendingNip46AuthSession> {
        const pending = await this.runtime.nip46Svc.startNostrConnect(
            relays,
            timeoutMs,
        );

        return {
            get connectionUri() {
                return pending.connectionUri;
            },
            ready: pending.ready,
            handshakeStarted: pending.handshakeStarted,
            completion: this.wrapPendingNip46Connection(pending),
            cancel: pending.cancel,
        };
    }

    // --- 親クライアント連携認証 ---

    async authenticateWithParentClient(
        options: ParentClientAuthOptions = {},
    ): Promise<AuthResult> {
        try {
            const pubkeyHex = await this.runtime.parentClientSvc.connect(options);
            applyPublicKeyAuth('parentClient', pubkeyHex, {
                setNip07AuthFn: this.runtime.setNip07AuthFn,
                setNip46AuthFn: this.runtime.setNip46AuthFn,
                setParentClientAuthFn: this.runtime.setParentClientAuthFn,
            });

            const session = this.runtime.parentClientSvc.getSessionData();
            if (session) {
                ParentClientAuthService.saveSession(
                    this.runtime.localStorage,
                    session,
                );
            }

            return { success: true, pubkeyHex };
        } catch (error) {
            const msg = error instanceof Error ? error.message : 'parent_client_auth_error';
            if (!options.silent) {
                this.runtime.console.error('親クライアント連携認証エラー', {
                    stage: 'parent-client-connect',
                    reason: 'unexpected',
                });
            }
            return { success: false, error: msg };
        }
    }

    // --- ログアウト ---

    /**
     * 指定アカウントをログアウトする。
     * @returns 次のアクティブアカウントのpubkeyHex。アカウントが残っていない場合はnull。
     */
    async logoutAccount(
        pubkeyHex: string,
        options: { notifyParentClient?: boolean } = {},
    ): Promise<string | null | undefined> {
        try {
            const parentClientConnected = this.runtime.parentClientSvc.isConnected();
            const isRuntimeParentClientAccount =
                parentClientConnected
                && this.runtime.parentClientSvc.getUserPubkey() === pubkeyHex;

            // NIP-46の場合は接続を切断
            const accountType = this.accountManager?.getAccountType(pubkeyHex);
            if (accountType === 'parentClient' || isRuntimeParentClientAccount) {
                if (
                    isRuntimeParentClientAccount
                    || (!parentClientConnected && this.accountManager?.getActiveAccountPubkey() === pubkeyHex)
                ) {
                    this.runtime.parentClientSvc.disconnect(options.notifyParentClient ?? true);
                }
                try {
                    ParentClientAuthService.clearSession(this.runtime.localStorage, pubkeyHex);
                } catch {
                    this.runtime.console.error('アカウントデータ削除に失敗しました', {
                        stage: 'local-storage',
                        target: 'parent-client-session',
                        reason: 'unexpected',
                    });
                }
            } else if (accountType === 'nip46' && this.runtime.nip46Svc.hasSessionFor(pubkeyHex)) {
                // Another NIP-46 account may own the live session; keep it.
                try {
                    await this.runtime.nip46Svc.disconnect();
                } catch {
                    this.runtime.console.error('NIP-46切断エラー', {
                        stage: 'disconnect',
                        reason: 'unexpected',
                    });
                }
            }

            this.runtime.keyManager.forgetUnlockedKey(pubkeyHex);
            // Tells the passkey manager the passkey is no longer used, so it
            // does not stay behind once the record below is gone.
            if (accountType === 'nsec') this.removePasskeyUnlockRecord(pubkeyHex);

            // per-accountデータを削除
            await this.accountManager?.cleanupAccountData(pubkeyHex);

            // アカウントリストから削除
            const nextPubkey = this.accountManager?.removeAccount(pubkeyHex);

            this.clearProfileImageCache();

            // string: 次のアクティブアカウント, null: アカウント残なし, undefined: 非アクティブ削除
            return nextPubkey;
        } catch {
            this.runtime.console.error('ログアウト処理中に予期しないエラー', {
                stage: 'logout',
                reason: 'unexpected',
            });
            return null;
        }
    }

    async logoutLastAccount(
        pubkeyHex: string,
        options: { notifyParentClient?: boolean } = {},
    ): Promise<void> {
        const accountType = this.accountManager?.getAccountType(pubkeyHex);
        const isRuntimeParentClientAccount =
            this.runtime.parentClientSvc.isConnected()
            && this.runtime.parentClientSvc.getUserPubkey() === pubkeyHex;

        if (accountType === 'parentClient' || isRuntimeParentClientAccount) {
            this.runtime.parentClientSvc.disconnect(options.notifyParentClient ?? true);
        } else if (accountType === 'nip46') {
            await this.runtime.nip46Svc.disconnect();
        }

        this.runtime.keyManager.forgetUnlockedKey();
        await resetManagedAccountData({
            localStorage: this.runtime.localStorage,
            indexedDB: this.runtime.indexedDB,
            caches: this.runtime.caches,
            console: this.runtime.console,
        });
    }

    // --- 初期化 ---

    async initializeAuth(): Promise<AuthInitializationResult> {
        try {
            if (this.accountManager) {
                if (!this.runtime.localNsecAuthEnabled) {
                    this.accountManager.cleanupLocalNsecAuthData();
                }
                const snapshotResult = captureLegacyNsecMigrationSnapshot(this.runtime.localStorage);
                if (snapshotResult.status === 'failed') {
                    return { hasAuth: false, restoreOutcome: 'infrastructure-failure' };
                }

                this.accountManager.cleanupNostrLoginData();
                if (!snapshotResult.snapshot.accountListExisted) {
                    this.accountManager.migrateFromSingleAccount();
                }
                const migrationResult = migrateLegacyNsec({
                    localStorage: this.runtime.localStorage,
                    keyManager: this.runtime.keyManager,
                    snapshot: snapshotResult.snapshot,
                });
                const migrationInfrastructureFailure = ![
                    'legacy-credential-missing',
                    'public-key-account-preserved',
                    'migrated',
                    'already-migrated',
                ].includes(migrationResult.status);

                // Without a legacy key nothing above wrote the account list or
                // the active pointer, so the first snapshot is still current.
                // Any other outcome may have written them before it stopped.
                const migrationLeftStorageUnchanged =
                    snapshotResult.snapshot.accountListExisted
                    && migrationResult.status === 'legacy-credential-missing';
                const restoreSnapshotResult = this.accountManager.getAuthRestoreSnapshot(
                    migrationLeftStorageUnchanged ? snapshotResult : undefined,
                );
                if (restoreSnapshotResult.status === 'failed') {
                    return { hasAuth: false, restoreOutcome: 'infrastructure-failure' };
                }
                return await runManagedAuthRestore({
                    restoreSnapshot: restoreSnapshotResult.snapshot,
                    infrastructureFailureDetected: migrationInfrastructureFailure,
                    accountManager: this.accountManager,
                    restoreAccount: (pubkeyHex, type, nip07Identity) =>
                        this.restoreAccount(pubkeyHex, type, {
                            nip07Identity,
                            expectedAccounts: restoreSnapshotResult.snapshot.accounts,
                            nip07IdentityReadTimeoutMs: type === 'nip07' && pubkeyHex === restoreSnapshotResult.snapshot.activePubkey
                                ? ACTIVE_NIP07_STARTUP_IDENTITY_READ_TIMEOUT_MS
                                : undefined,
                        }),
                });
            }

            const result = await this.initializeLegacyAuth();
            return result.hasAuth
                ? result
                : { ...result, restoreOutcome: 'completed' };
        } catch (error) {
            this.runtime.console.error('認証初期化失敗', {
                stage: 'restore',
                reason: 'unexpected',
            });
            return { hasAuth: false, restoreOutcome: 'infrastructure-failure' };
        }
    }

    /**
     * @param options.isCurrent Checked before and after the session is saved,
     * and before the account changes, so a login that was cancelled or
     * overtaken meanwhile cannot replace the newer one.
     */
    async finalizeNip46Authentication(
        pubkeyHex: string,
        options: { isCurrent?: () => boolean } = {},
    ): Promise<AuthResult> {
        const isSuperseded = () => options.isCurrent?.() === false;
        let previousType: StoredAccount['type'] | null = null;
        let superseded = isSuperseded();
        try {
            // Credential, then account record, then runtime state. The save
            // seals the client key first; a login that did not wait for it
            // would be gone after a reload.
            if (!superseded) {
                await this.saveNip46Login(pubkeyHex);
                superseded = isSuperseded();
            }
            if (!superseded) {
                previousType = this.recordAccount(pubkeyHex, 'nip46');
                applyPublicKeyAuth('nip46', pubkeyHex, {
                    setNip07AuthFn: this.runtime.setNip07AuthFn,
                    setNip46AuthFn: this.runtime.setNip46AuthFn,
                    setParentClientAuthFn: this.runtime.setParentClientAuthFn,
                });
            }
        } catch {
            this.runtime.console.error('NIP-46認証の確定に失敗しました', {
                stage: 'commit',
                reason: 'unexpected',
            });
            await this.discardUnfinishedNip46Login(pubkeyHex);
            return { success: false, error: 'nip46_connection_failed' };
        }
        if (superseded) {
            await this.discardSupersededNip46Login(pubkeyHex);
            return { success: false, error: AUTH_SUPERSEDED_ERROR };
        }

        await this.cleanupReplacedAuthData(pubkeyHex, previousType, 'nip46');
        return { success: true, pubkeyHex };
    }

    private async saveNip46Login(pubkeyHex: string): Promise<void> {
        const saving = { pubkeyHex };
        this.savingNip46Login = saving;
        try {
            await this.runtime.nip46Svc.saveSession(this.runtime.localStorage, pubkeyHex);
        } finally {
            if (this.savingNip46Login === saving) this.savingNip46Login = null;
        }
    }

    /**
     * Closes the connection of a NIP-46 login that could not be completed. Its
     * saved session is removed unless the account is recorded as NIP-46, which
     * still needs one to restore from.
     */
    private async discardUnfinishedNip46Login(pubkeyHex: string): Promise<void> {
        try {
            await this.runtime.nip46Svc.disconnect();
            if (this.accountManager?.getAccountType(pubkeyHex) !== 'nip46') {
                this.runtime.nip46Svc.clearSavedSession(this.runtime.localStorage, pubkeyHex);
            }
        } catch {
            this.runtime.console.error('認証方式固有データの削除に失敗しました', {
                stage: 'commit',
                target: 'nip46-session',
                reason: 'unexpected',
            });
        }
    }

    /**
     * Takes back a NIP-46 login that was cancelled or overtaken. Only what is
     * still this login's own is touched: a newer login or an account switch
     * may already hold the connection.
     */
    private async discardSupersededNip46Login(pubkeyHex: string): Promise<void> {
        // A newer login of the same account owns the connection and the save.
        if (this.savingNip46Login?.pubkeyHex === pubkeyHex) return;

        // The account in use signs with this connection and restores from this save.
        const active = this.getActiveNip46Pubkey();
        if (active === pubkeyHex) return;

        if (this.runtime.nip46Svc.hasSessionFor(pubkeyHex)) {
            await this.discardUnfinishedNip46Login(pubkeyHex);
            // Connecting this login had closed the connection of the account in use.
            if (active) await this.resumeNip46Connection(active);
        } else if (this.accountManager?.getAccountType(pubkeyHex) !== 'nip46') {
            this.runtime.nip46Svc.clearSavedSession(this.runtime.localStorage, pubkeyHex);
        }
    }

    private getActiveNip46Pubkey(): string | null {
        const pubkeyHex = this.accountManager?.getActiveAccountPubkey();
        return pubkeyHex && this.accountManager?.getAccountType(pubkeyHex) === 'nip46' ? pubkeyHex : null;
    }

    /** Connects the account in use again from its saved session, unless something else connected meanwhile. */
    private async resumeNip46Connection(pubkeyHex: string): Promise<void> {
        const { nip46Svc, localStorage } = this.runtime;
        try {
            const session = await nip46Svc.loadSavedSession(localStorage, pubkeyHex);
            if (
                session?.userPubkey !== pubkeyHex
                || nip46Svc.hasRecoverableSession()
                || this.getActiveNip46Pubkey() !== pubkeyHex
            ) return;
            await nip46Svc.restoreSessionInBackground(session, { storage: localStorage, pubkeyHex });
        } catch {
            this.runtime.console.error('NIP-46の再接続に失敗しました', {
                stage: 'resume',
                reason: 'unexpected',
            });
        }
    }

    /** Records the account as active and returns the auth type it replaces. */
    private recordAccount(
        pubkeyHex: string,
        type: StoredAccount['type'],
    ): StoredAccount['type'] | null {
        const previousType = this.accountManager?.getAccountType(pubkeyHex) ?? null;
        this.accountManager?.addAccount(pubkeyHex, type);
        return previousType;
    }

    private async wrapPendingNip46Connection(
        pending: Nip46PendingNostrConnectSession,
    ): Promise<AuthResult> {
        try {
            const pubkeyHex = await pending.completion;
            return { success: true, pubkeyHex };
        } catch (error) {
            this.runtime.console.error('NIP-46 nostrconnect認証エラー', {
                stage: 'nostrconnect-completion',
                reason: 'unexpected',
            });
            return {
                success: false,
                error: error instanceof Error
                    ? error.message
                    : 'nip46_connection_failed',
            };
        }
    }

    /**
     * 指定アカウントの認証を復元する。
     */
    async restoreAccount(
        pubkeyHex: string,
        type: StoredAccount['type'],
        options: {
            nip07Identity?: PublicKeyData;
            nip07IdentityReadTimeoutMs?: number;
            expectedAccounts?: Array<Pick<StoredAccount, 'pubkeyHex' | 'type'>>;
        } = {},
    ): Promise<ManagedRestoreResult> {
        if (type === 'nsec' && !this.runtime.localNsecAuthEnabled) {
            return { hasAuth: false, reason: 'local-nsec-auth-disabled' };
        }
        if (type === 'npub' && !this.runtime.publicKeyAuthEnabled) {
            return { hasAuth: false, reason: 'public-key-auth-disabled' };
        }

        if (!isHex64(pubkeyHex)) {
            return { hasAuth: false, reason: 'invalid-requested-pubkey' };
        }

        const isExpectedAccount = (targetPubkeyHex: string, expectedType: StoredAccount['type']) =>
            options.expectedAccounts
                ? options.expectedAccounts.some((account) =>
                    account.pubkeyHex === targetPubkeyHex && account.type === expectedType)
                : this.accountManager?.getAccountType(targetPubkeyHex) === expectedType;

        if (!this.accountManager || !isExpectedAccount(pubkeyHex, type)) {
            return { hasAuth: false, reason: 'account-record-mismatch' };
        }

        return restoreManagedAccount(
            pubkeyHex,
            type,
            createManagedAuthRestoreDependencies({
                ...this.createRestoreDependencies(),
                isExpectedAccount,
                setNosskeyAuthFn: type === "nosskey" && canUseNosskey() ? this.runtime.setNosskeyAuthFn : undefined,
                nip07IdentityReadTimeoutMs: options.nip07IdentityReadTimeoutMs,
            }),
            options.nip07Identity,
        );
    }

    private async initializeLegacyAuth(): Promise<RestoreResult> {
        return runLegacyAuthChecks({
            ...this.createRestoreDependencies(),
            accountManager: this.accountManager,
        });
    }

    private createRestoreDependencies() {
        return {
            ...this.runtime,
            accountManager: this.accountManager,
        };
    }

    /**
     * Removes the credentials of the auth method an account just stopped using,
     * so a secret key or remote-signer session does not outlive the switch.
     */
    private async cleanupReplacedAuthData(
        pubkeyHex: string,
        previousType: StoredAccount['type'] | null,
        nextType: StoredAccount['type'],
    ): Promise<void> {
        if (!previousType || previousType === nextType) return;

        const cleanupActions: Array<{ target: string; run: () => void | Promise<void> }> = [];
        if (previousType === 'nsec') {
            cleanupActions.push({
                target: 'nsec-credential',
                run: () => {
                    this.runtime.keyManager.forgetUnlockedKey(pubkeyHex);
                    this.runtime.localStorage.removeItem(this.runtime.storageKeys.secretKey(pubkeyHex));
                    this.removePasskeyUnlockRecord(pubkeyHex);
                },
            });
        } else if (previousType === 'nip46') {
            cleanupActions.push(
                { target: 'nip46-runtime', run: () => this.runtime.nip46Svc.disconnect() },
                {
                    target: 'nip46-session',
                    run: () => this.runtime.nip46Svc.clearSavedSession(this.runtime.localStorage, pubkeyHex),
                },
            );
        } else if (previousType === 'parentClient') {
            cleanupActions.push(
                {
                    target: 'parent-client-runtime',
                    run: () => {
                        // Another account may own the live parent-client session.
                        if (this.runtime.parentClientSvc.getUserPubkey() === pubkeyHex) {
                            this.runtime.parentClientSvc.disconnect(false);
                        }
                    },
                },
                {
                    target: 'parent-client-session',
                    run: () => ParentClientAuthService.clearSession(this.runtime.localStorage, pubkeyHex),
                },
            );
        }

        for (const action of cleanupActions) {
            try {
                await action.run();
            } catch {
                this.runtime.console.error('認証方式固有データの削除に失敗しました', {
                    stage: 'auth-replacement',
                    target: action.target,
                    reason: 'unexpected',
                });
            }
        }
    }

    // --- プロフィール画像キャッシュクリア ---

    private clearProfileImageCache(): void {
        try {
            if (
                !this.runtime.serviceWorkerEnabled
                || !('serviceWorker' in this.runtime.navigator)
                || !this.runtime.navigator.serviceWorker.controller
            ) return;

            const messageChannel = new MessageChannel();
            messageChannel.port1.onmessage = (event) => {
                if (event.data.success) {
                    this.runtime.console.log('プロフィール画像キャッシュをクリアしました');
                } else {
                    this.runtime.console.error('プロフィール画像キャッシュクリア失敗', {
                        stage: 'profile-image-cache',
                        reason: 'unexpected',
                    });
                }
            };

            this.runtime.navigator.serviceWorker.controller.postMessage(
                { action: 'clearProfileCache' },
                [messageChannel.port2]
            );
        } catch {
            this.runtime.console.error('プロフィール画像キャッシュクリア中にエラー', {
                stage: 'profile-image-cache',
                reason: 'unexpected',
            });
        }
    }

    // --- ユーティリティ ---

    getPublicKeyState() {
        return this.runtime.publicKeyState;
    }

    markAuthInitialized(): void {
        this.runtime.markAuthInitializedFn();
    }
}
