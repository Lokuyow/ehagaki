import type { SecretKeyStorageMode } from '@ehagaki/nostr-login-core/storedSecretKey';
import type { AuthResult } from './types';

/**
 * `password`: the saved key is an ncryptsec. `passkey`: only a passkey
 * protects it, and the nsec is the way back. `secret-key`: no key is saved.
 */
export type SecretKeyUnlockMode = 'password' | 'passkey' | 'secret-key';

export interface SecretKeyUnlockTarget {
    pubkeyHex: string;
    mode: SecretKeyUnlockMode;
}

export type SecretKeyStatus = {
    storage: SecretKeyStorageMode | 'unavailable';
    available: boolean;
} | null;

/** What an nsec account needs before this tab can sign with it, if anything. */
export function resolveSecretKeyUnlockMode(status: SecretKeyStatus): SecretKeyUnlockMode | null {
    if (!status || status.available) return null;
    if (status.storage === 'encrypted') return 'password';
    if (status.storage === 'passkey') return 'passkey';
    if (status.storage === 'none') return 'secret-key';
    return null;
}

export interface AppSecretKeyUnlockControllerDependencies {
    getSecretKeyStatus(pubkeyHex: string): SecretKeyStatus;
    unlockAccount(pubkeyHex: string, password: string): Promise<AuthResult>;
    /** Unwraps the key with the account's passkey; never changes the session. */
    unlockAccountWithPasskey(pubkeyHex: string): Promise<AuthResult>;
    /** Keeps a typed nsec for a passkey-only account, leaving its storage as it is. */
    unlockAccountWithSecretKey(pubkeyHex: string, secretKey: string): AuthResult;
    /** Switches the session to an account whose key this tab now holds. */
    switchAccount(pubkeyHex: string): Promise<boolean>;
    /** Signs in with a typed nsec without saving it on this device. */
    loginWithUnsavedSecretKey(secretKey: string): Promise<string | undefined>;
    openDialog(target: SecretKeyUnlockTarget): void;
}

export interface AppSecretKeyUnlockController {
    /** The unlock the account needs, or null when it can sign (or is not an nsec account). */
    getUnlockTarget(pubkeyHex: string | null | undefined): SecretKeyUnlockTarget | null;
    /** Opens the unlock dialog when the account needs it; returns whether it did. */
    promptIfLocked(pubkeyHex: string | null | undefined): boolean;
    /** Unlocks the target and switches to it. Resolves with an error code on failure. */
    unlock(target: SecretKeyUnlockTarget, input: string): Promise<string | undefined>;
    /** Unlocks a password or passkey target with its passkey and switches to it. */
    unlockWithPasskey(target: SecretKeyUnlockTarget): Promise<string | undefined>;
}

export function createAppSecretKeyUnlockController(
    deps: AppSecretKeyUnlockControllerDependencies,
): AppSecretKeyUnlockController {
    function getUnlockTarget(pubkeyHex: string | null | undefined): SecretKeyUnlockTarget | null {
        if (!pubkeyHex) return null;
        const mode = resolveSecretKeyUnlockMode(deps.getSecretKeyStatus(pubkeyHex));
        return mode ? { pubkeyHex, mode } : null;
    }

    function promptIfLocked(pubkeyHex: string | null | undefined): boolean {
        const target = getUnlockTarget(pubkeyHex);
        if (!target) return false;
        deps.openDialog(target);
        return true;
    }

    async function unlock(target: SecretKeyUnlockTarget, input: string): Promise<string | undefined> {
        if (target.mode === 'secret-key') {
            return deps.loginWithUnsavedSecretKey(input);
        }
        if (target.mode === 'passkey') {
            return finishUnlock(target, deps.unlockAccountWithSecretKey(target.pubkeyHex, input));
        }

        return finishUnlock(target, await deps.unlockAccount(target.pubkeyHex, input));
    }

    async function unlockWithPasskey(target: SecretKeyUnlockTarget): Promise<string | undefined> {
        if (target.mode === 'secret-key') return 'not_locked';
        return finishUnlock(target, await deps.unlockAccountWithPasskey(target.pubkeyHex));
    }

    async function finishUnlock(target: SecretKeyUnlockTarget, result: AuthResult): Promise<string | undefined> {
        if (!result.success) return result.error ?? 'authentication_error';
        return await deps.switchAccount(target.pubkeyHex) ? undefined : 'switch_failed';
    }

    return { getUnlockTarget, promptIfLocked, unlock, unlockWithPasskey };
}
