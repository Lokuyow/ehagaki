/**
 * Where the login services report the session they established.
 *
 * The login services (`AuthService`, its runtime and `KeyManager`) write the
 * current session only through this interface, so they do not depend on the
 * app's Svelte stores. eHagaki binds it to `authStore` in
 * `src/lib/appAuthService.ts`; another client can bind it to its own state.
 */

/** Records an authenticated session of one login method. */
export type AuthSessionSetter = (pubkeyHex: string, npub: string, nprofile: string) => void;

/** Holds the decoded nsec of the current session in memory. */
export interface SecretKeyCell {
    readonly value: string | null;
    set(value: string | null): void;
}

export interface AuthSessionSink {
    setPublicKeyAuth: AuthSessionSetter;
    setNsecAuth: AuthSessionSetter;
    setNip07Auth: AuthSessionSetter;
    setNip46Auth: AuthSessionSetter;
    setParentClientAuth: AuthSessionSetter;
    setNosskeyAuth: AuthSessionSetter;
    /** Drops the session; whether startup has finished is kept. */
    clearAuthState(): void;
    /** Marks that startup restore has finished, signed in or not. */
    markAuthInitialized(): void;
    secretKey: SecretKeyCell;
}
