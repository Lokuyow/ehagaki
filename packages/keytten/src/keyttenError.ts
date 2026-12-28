import { Nip44Error, type Nip44ErrorCode } from "keytten-core/nip44";
import { Nip46Error, type Nip46ErrorCode } from "keytten-core/nip46ErrorMessages";
import { NosskeyError, type NosskeyErrorCode } from "keytten-core/nosskey/nosskeyErrors";
import { AuthenticationRequiredError, ReadOnlySessionError, SignerMismatchError } from "keytten-core/sessionLiveness";
import { SignedEventError } from "keytten-core/signedEventResult";

/** What a call failed with. Later versions may add more. */
export type KeyttenErrorCode =
    /** Nobody is signed in, or the login ended while the call waited. */
    | "not_logged_in"
    /** Another login took the place of the one that the call was for. */
    | "session_changed"
    /** The login is view-only (`"npub"`). */
    | "read_only"
    /** The extension, the remote signer or Nosskey answered for another account. */
    | "identity_mismatch"
    /** The login's signer cannot be reached, or does not say whose key it has. */
    | "signer_unavailable"
    /** The event to sign is not one. */
    | "invalid_event"
    /** The signer's answer is not what was asked for. */
    | "invalid_result"
    /** `destroy` was called. */
    | "destroyed"
    | `nip44_${Nip44ErrorCode}`
    /** Why the remote signer or Nosskey failed, as in the `error` of a login. */
    | Nip46ErrorCode
    | NosskeyErrorCode;

/**
 * What keytten's own calls, also those at `window.nostr`, reject with. An
 * error of the extension or the remote signer itself is passed on as it came.
 */
export class KeyttenError extends Error {
    constructor(
        /** Tells failures apart. The `message` is for logs, and may change. */
        readonly code: KeyttenErrorCode,
        message: string = code,
        options?: ErrorOptions,
    ) {
        super(message, options);
        this.name = "KeyttenError";
    }
}

export function createDestroyedError(): KeyttenError {
    return new KeyttenError("destroyed", "keytten was destroyed");
}

function readCode(error: unknown): KeyttenErrorCode | null {
    if (error instanceof Nip44Error) return `nip44_${error.code}`;
    if (error instanceof Nip46Error || error instanceof NosskeyError || error instanceof SignedEventError
        || error instanceof ReadOnlySessionError || error instanceof SignerMismatchError) return error.code;
    return error instanceof AuthenticationRequiredError ? "signer_unavailable" : null;
}

/**
 * A failure of `keytten-core` as a `KeyttenError` with the same message, and
 * any other as it is. `ended` says how the login ended meanwhile, if it did:
 * then that is why the call failed, unless the signer has another account.
 */
export function toKeyttenError(error: unknown, ended: "not_logged_in" | "session_changed" | null): unknown {
    const code = readCode(error);
    if (!code) return error;
    return new KeyttenError(code === "identity_mismatch" ? code : ended ?? code, (error as Error).message, { cause: error });
}
