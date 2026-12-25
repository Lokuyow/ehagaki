import { cancelRelayOperations } from "./relay/publish";
import type { RxNostr } from "rx-nostr";
import type { RestoreResult } from './authRestoreUtils';
import type { AccountAuthType, AuthResult } from './types';
import { AUTH_SUPERSEDED_ERROR } from './constants';

type DisposableSession = {
    dispose: () => void;
};

interface Nip46RuntimeController {
    disconnect: () => Promise<void>;
}

export interface Nip07LoginDependencies {
    currentAuthType?: string;
    currentPubkeyHex?: string | null;
    authenticateWithNip07: (options?: { isCurrent?: () => boolean }) => Promise<AuthResult>;
    cancelPendingNip46Auth: () => Promise<void>;
    clearNip46RuntimeForAuthChange: (params: {
        currentAuthType?: string;
        currentPubkeyHex?: string | null;
        nextAuthType: AccountAuthType;
        nextPubkeyHex?: string | null;
        nip46Service: Nip46RuntimeController;
    }) => Promise<void>;
    handlePostAuth: (pubkeyHex: string) => Promise<void>;
    setLoading: (isLoading: boolean) => void;
    nip46Service: Nip46RuntimeController;
    console: Pick<Console, 'error'>;
}

export interface Nip46LoginDependencies {
    authenticateWithNip46: (
        bunkerUrl: string,
        options?: { isCurrent?: () => boolean },
    ) => Promise<AuthResult>;
    handlePostAuth: (pubkeyHex: string) => Promise<void>;
    setLoading: (isLoading: boolean) => void;
    console: Pick<Console, 'error'>;
}

export function disposeNostrSession<T extends DisposableSession | undefined>(
    session: T,
): undefined {
    if (session) cancelRelayOperations(session as unknown as RxNostr);
    session?.dispose();
    return undefined;
}

/**
 * Dispose the session when it exposes `dispose`; otherwise just drop it.
 * Always returns `undefined` so callers can clear their reference.
 */
export function disposeNostrSessionIfDisposable(session: unknown): undefined {
    if (
        session
        && typeof session === "object"
        && "dispose" in session
        && typeof session.dispose === "function"
    ) {
        return disposeNostrSession(session as DisposableSession);
    }
    return undefined;
}

export async function handleSuccessfulAuthResult(
    result: AuthResult,
    onAuthenticated: (pubkeyHex: string) => Promise<void>,
): Promise<boolean> {
    if (!result.success || !result.pubkeyHex) {
        return false;
    }

    await onAuthenticated(result.pubkeyHex);
    return true;
}

export async function clearNip46RuntimeForAuthChange(params: {
    currentAuthType?: string;
    currentPubkeyHex?: string | null;
    nextAuthType: AccountAuthType;
    nextPubkeyHex?: string | null;
    nip46Service: Nip46RuntimeController;
}): Promise<void> {
    if (params.currentAuthType !== 'nip46') {
        return;
    }

    if (
        params.nextAuthType === 'nip46'
        && params.currentPubkeyHex
        && params.currentPubkeyHex === params.nextPubkeyHex
    ) {
        return;
    }

    await params.nip46Service.disconnect();
}

export async function runNip07Login(
    deps: Nip07LoginDependencies,
    isCurrent?: () => boolean,
): Promise<string | undefined> {
    try {
        await deps.cancelPendingNip46Auth();
        deps.setLoading(true);

        const result = await deps.authenticateWithNip07(isCurrent ? { isCurrent } : undefined);
        if (!result.success && result.error === AUTH_SUPERSEDED_ERROR) {
            // The user moved on to another login; nothing was committed.
            return undefined;
        }
        if (!result.success) {
            deps.console.error('NIP-07認証失敗', {
                stage: 'result',
                reason: 'unexpected',
            });
            return result.error ?? 'nip07_auth_error';
        }

        await deps.clearNip46RuntimeForAuthChange({
            currentAuthType: deps.currentAuthType,
            currentPubkeyHex: deps.currentPubkeyHex,
            nextAuthType: 'nip07',
            nextPubkeyHex: result.pubkeyHex,
            nip46Service: deps.nip46Service,
        });
        await handleSuccessfulAuthResult(result, deps.handlePostAuth);
        return undefined;
    } catch (error) {
        deps.console.error('NIP-07ログインでエラー', {
            stage: 'request',
            reason: 'unexpected',
        });
        return error instanceof Error ? error.message : 'nip07_auth_error';
    } finally {
        deps.setLoading(false);
    }
}

export async function runNip46Login(
    deps: Nip46LoginDependencies,
    bunkerUrl: string,
    isCurrent?: () => boolean,
): Promise<string | undefined> {
    deps.setLoading(true);

    try {
        const result = await deps.authenticateWithNip46(bunkerUrl, isCurrent ? { isCurrent } : undefined);
        if (!result.success && result.error === AUTH_SUPERSEDED_ERROR) {
            // The user moved on to another login; nothing was committed.
            return undefined;
        }
        if (!result.success) {
            deps.console.error('NIP-46認証失敗', {
                stage: 'result',
                reason: 'unexpected',
            });
            return result.error ?? 'nip46_connection_failed';
        }

        await handleSuccessfulAuthResult(result, deps.handlePostAuth);
        return undefined;
    } catch (error) {
        deps.console.error('NIP-46ログインでエラー', {
            stage: 'request',
            reason: 'unexpected',
        });
        // Not the signer's answer (that comes back as a result), so its
        // internal English message is not for the dialog.
        return 'nip46_connection_failed';
    } finally {
        deps.setLoading(false);
    }
}

export function resolveLogoutAccountAction(nextPubkey: string | null | undefined):
    | { kind: 'switch'; pubkeyHex: string }
    | { kind: 'guest' }
    | { kind: 'keep-current' } {
    if (typeof nextPubkey === 'string') {
        return { kind: 'switch', pubkeyHex: nextPubkey };
    }

    if (nextPubkey === null) {
        return { kind: 'guest' };
    }

    return { kind: 'keep-current' };
}

export type ManagedAccountSessionRestoreResult =
    | { success: true; pubkeyHex: string }
    | {
        success: false;
        reason: 'restore-failed' | 'missing-pubkey' | 'pubkey-mismatch' | 'post-auth-failed';
    };

export async function restoreManagedAccountSession(params: {
    requestedPubkeyHex: string;
    accountType: AccountAuthType;
    restoreAccount: (
        pubkeyHex: string,
        type: AccountAuthType,
    ) => Promise<RestoreResult>;
    handlePostAuth: (pubkeyHex: string) => Promise<void>;
}): Promise<ManagedAccountSessionRestoreResult> {
    let result: RestoreResult;
    try {
        result = await params.restoreAccount(
            params.requestedPubkeyHex,
            params.accountType,
        );
    } catch {
        return { success: false, reason: 'restore-failed' };
    }

    if (!result.hasAuth) {
        return { success: false, reason: 'restore-failed' };
    }

    if (!result.pubkeyHex) {
        return { success: false, reason: 'missing-pubkey' };
    }

    if (result.pubkeyHex !== params.requestedPubkeyHex) {
        return { success: false, reason: 'pubkey-mismatch' };
    }

    try {
        await params.handlePostAuth(result.pubkeyHex);
    } catch {
        return { success: false, reason: 'post-auth-failed' };
    }

    return { success: true, pubkeyHex: result.pubkeyHex };
}
