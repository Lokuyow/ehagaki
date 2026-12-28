import type { SessionAuthSnapshot } from "./session";

export type AuthStateSource = {
    value: Pick<SessionAuthSnapshot, "isAuthenticated" | "pubkey"> & Partial<Pick<SessionAuthSnapshot, "type" | "nosskeySessionGeneration">>;
};

export function isSameAuthSession(current: AuthStateSource["value"], initial: AuthStateSource["value"]): boolean {
    // Nosskey sessions have a stable identity across metadata updates, but
    // receive a new generation when the user returns to the same account.
    if (initial.type === "nosskey" && initial.nosskeySessionGeneration !== undefined) {
        return current.isAuthenticated && current.pubkey === initial.pubkey && current.type === initial.type
            && current.nosskeySessionGeneration === initial.nosskeySessionGeneration;
    }
    return current === initial;
}

/**
 * Whether the user is still signed in as when `initial` was taken: the same
 * account by the same method, and for Nosskey the same session. Unlike
 * {@link isSameAuthSession}, a store may hand out a new object on each read.
 */
export function isSameLogin(current: AuthStateSource["value"], initial: AuthStateSource["value"]): boolean {
    return current.isAuthenticated
        && current.pubkey === initial.pubkey
        && current.type === initial.type
        && (initial.nosskeySessionGeneration === undefined
            || current.nosskeySessionGeneration === initial.nosskeySessionGeneration);
}

/** Internal typed marker for upload callers that expose a stable auth error. */
export class AuthenticationRequiredError extends Error {
    /** `options.cause` keeps what failed underneath, for logs. */
    constructor(options?: ErrorOptions) {
        super("Authentication required", options);
        this.name = "Error";
    }
}

/** The account is signed in to look only (`npub`): there is no key to sign or encrypt with. */
export class ReadOnlySessionError extends AuthenticationRequiredError {
    readonly code = "read_only";
}

/** The signer answered with another account's key than the session's. */
export class SignerMismatchError extends AuthenticationRequiredError {
    readonly code = "identity_mismatch";
}

export function assertActiveSession(
    authStateStore: AuthStateSource,
    sessionPubkey: string,
): void {
    const current = authStateStore.value;
    if (!current.isAuthenticated || current.pubkey !== sessionPubkey) throw new AuthenticationRequiredError();
    if (current.type === "npub") throw new ReadOnlySessionError();
}

export function captureActiveSessionPubkey(authStateStore: AuthStateSource): string {
    const sessionPubkey = authStateStore.value.pubkey;
    if (!sessionPubkey) {
        throw new AuthenticationRequiredError();
    }
    assertActiveSession(authStateStore, sessionPubkey);
    return sessionPubkey;
}
