import type { EventTemplate } from "nostr-tools";
import { bindNip44Cipher, type Nip44Cipher } from "./nip44";
import type { SessionAuthSnapshot } from "./session";

/**
 * Picks the signer for the current login, the one rule shared by posting,
 * deletion, reactions, reposts and upload/relay authorization.
 *
 * This module is the boundary planned for the reusable login core (see
 * docs/AUTH_ARCHITECTURE.md): it imports no store, singleton or window, and
 * every login-specific lookup comes in through `providers`.
 *
 * - A snapshot of nobody signed in, or of another account, has no signer.
 * - NIP-07 signs with the extension; without `signEvent` it fails instead of
 *   falling back to a stored secret key.
 * - NIP-46 waits for the provider, then re-checks that the same NIP-46 session
 *   is still current.
 * - Parent-client, Nosskey and stored-key logins use their provider's signer.
 *   The Nosskey provider gets an `isActive` that is also false once the live
 *   session is no longer the one the operation started with: logged out,
 *   another method or account, or another `nosskeySessionGeneration`.
 *
 * Only a provider that returns a promise (the NIP-46 remote signer lookup)
 * makes the result a promise. Every other login resolves synchronously, so a
 * caller that signs right away keeps signing in the same turn.
 *
 * Provider errors are thrown as they are so each caller keeps its own error
 * handling. Callers still check session liveness around signing and validate
 * the signed event against the session pubkey.
 */

/**
 * The NIP-07-compatible subset every login method resolves to. `nip44` is
 * left out when the login's signer cannot encrypt. It is the signer's own:
 * `NostrAuthService` adds the checks around it.
 */
export interface SessionSigner {
    getPublicKey(): Promise<string>;
    signEvent(template: EventTemplate): Promise<unknown>;
    nip44?: Nip44Cipher;
}

/** A provider's signer before resolution; any part may be missing. */
export interface SessionSignerCandidate {
    getPublicKey?: () => Promise<string>;
    signEvent?: (template: EventTemplate) => Promise<unknown>;
    nip44?: Nip44Cipher;
    /** The same signer, whose open requests end once the signal is aborted. Only used for NIP-46 and Nosskey. */
    withSignal?: (signal: AbortSignal) => SessionSignerCandidate;
}

export type SessionSignerSource = "nip07" | "nip46" | "parentClient" | "secretKey" | "nosskey";

export type SessionSignerError =
    | "nostr_sign_event_not_supported"
    | "nip46_signer_not_available"
    | "parent_client_signer_not_available"
    | "nosskey_signer_not_available"
    | "key_not_found";

export type SessionSignerResolution =
    | { ok: true; source: SessionSignerSource; signer: SessionSigner }
    | { ok: false; error: SessionSignerError };

/** What a login method without a signer resolves as. */
const MISSING_SIGNER_ERRORS: Record<SessionAuthSnapshot["type"], SessionSignerError> = {
    nip07: "nostr_sign_event_not_supported",
    nip46: "nip46_signer_not_available",
    parentClient: "parent_client_signer_not_available",
    nosskey: "nosskey_signer_not_available",
    nsec: "key_not_found",
    npub: "key_not_found",
    none: "key_not_found",
};

type MaybeSigner = SessionSignerCandidate | null | undefined;

/**
 * The signer lookups of each login method. Every one may be left out: a
 * method without its lookup resolves as having no signer, so a client passes
 * only the methods it offers. An nsec login needs both `getSecretKey` and
 * `createSecretKeySigner` (`createSecretKeySigner` in `./secretKeySigner` is
 * one).
 */
export interface SessionSignerProviders {
    nip07?: () => MaybeSigner;
    nip46?: (pubkey: string) => MaybeSigner | Promise<MaybeSigner>;
    parentClient?: () => MaybeSigner;
    nosskey?: (auth: SessionAuthSnapshot, isActive: () => boolean) => MaybeSigner;
    getSecretKey?: (pubkey: string) => string | null | undefined;
    createSecretKeySigner?: (secretKey: string) => SessionSignerCandidate;
}

export interface ResolveSessionSignerParams {
    /** The auth snapshot the operation started with. */
    auth: SessionAuthSnapshot;
    /** The session pubkey the signer must belong to. */
    pubkey: string;
    /**
     * Reads the live auth state: for the NIP-46 re-check after awaiting, and
     * for the Nosskey signer, which checks it before each request. Give each
     * Nosskey session its own `nosskeySessionGeneration` so a signature still
     * waiting also stops after a logout and a new login to the same account.
     */
    getCurrentAuth: () => Pick<SessionAuthSnapshot, "isAuthenticated" | "type" | "pubkey" | "nosskeySessionGeneration">;
    /** Extra liveness condition handed to signers that check it per request. */
    isActive?: () => boolean;
    /** Ends the requests to a remote signer (NIP-46) or Nosskey that are open when it is aborted. */
    signal?: AbortSignal;
    providers: SessionSignerProviders;
}

function bindSigner(
    candidate: MaybeSigner,
    source: SessionSignerSource,
    sessionPubkey: string,
    missingSignerError: SessionSignerError,
): SessionSignerResolution {
    if (!candidate) return { ok: false, error: missingSignerError };
    const { signEvent, getPublicKey } = candidate;
    if (typeof signEvent !== "function") return { ok: false, error: "nostr_sign_event_not_supported" };
    const nip44 = bindNip44Cipher(candidate.nip44);
    return {
        ok: true,
        source,
        signer: {
            getPublicKey: typeof getPublicKey === "function"
                ? getPublicKey.bind(candidate)
                : async () => sessionPubkey,
            signEvent: signEvent.bind(candidate),
            ...(nip44 ? { nip44 } : {}),
        },
    };
}

/** The candidate for an operation that may be given up, where the login's signer can end a request. */
function forSignal(candidate: MaybeSigner, signal: AbortSignal | undefined): MaybeSigner {
    return (signal && candidate?.withSignal?.(signal)) ?? candidate;
}

function isPromiseLike<T>(value: T | PromiseLike<T>): value is PromiseLike<T> {
    return typeof (value as { then?: unknown } | null | undefined)?.then === "function";
}

export function resolveSessionSigner(
    params: ResolveSessionSignerParams,
): SessionSignerResolution | Promise<SessionSignerResolution> {
    const { auth, pubkey, providers } = params;
    const isActive = params.isActive ?? (() => true);
    // The signer would be another account's, or nobody's.
    if (!auth.isAuthenticated || auth.pubkey !== pubkey) return { ok: false, error: MISSING_SIGNER_ERRORS[auth.type] };

    switch (auth.type) {
        case "nip07":
            return bindSigner(providers.nip07?.(), "nip07", pubkey, "nostr_sign_event_not_supported");

        case "nip46": {
            const recheck = (signer: MaybeSigner): SessionSignerResolution => {
                const current = params.getCurrentAuth();
                if (!current.isAuthenticated || current.type !== "nip46" || current.pubkey !== pubkey) {
                    return { ok: false, error: "nip46_signer_not_available" };
                }
                return bindSigner(forSignal(signer, params.signal), "nip46", pubkey, "nip46_signer_not_available");
            };
            const signer = providers.nip46?.(pubkey);
            return isPromiseLike(signer) ? Promise.resolve(signer).then(recheck) : recheck(signer);
        }

        case "parentClient":
            return bindSigner(
                providers.parentClient?.(),
                "parentClient",
                pubkey,
                "parent_client_signer_not_available",
            );

        case "nosskey": {
            // The Nosskey signer asks `isActive` before each request, so a
            // logout or an account switch stops a signature still waiting.
            // Still logged in to the same account with Nosskey. A client that
            // gives each Nosskey session a generation (eHagaki, the package's
            // session layer) also stops it after logging out and back in to
            // the same account; without one, fields are compared, since a
            // client's store may hand out a new object on each read.
            const isSameSession = () => {
                const current = params.getCurrentAuth();
                return current.isAuthenticated
                    && current.type === "nosskey"
                    && current.pubkey === pubkey
                    // As `isSameAuthSession`: the generation counts when the session started with one.
                    && (auth.nosskeySessionGeneration === undefined
                        || current.nosskeySessionGeneration === auth.nosskeySessionGeneration);
            };
            return bindSigner(
                forSignal(providers.nosskey?.(auth, () => isSameSession() && isActive()), params.signal),
                "nosskey",
                pubkey,
                "nosskey_signer_not_available",
            );
        }

        case "nsec": {
            const secretKey = providers.getSecretKey?.(pubkey);
            if (!secretKey) return { ok: false, error: "key_not_found" };
            if (!providers.createSecretKeySigner) return { ok: false, error: "nostr_sign_event_not_supported" };
            const signer = providers.createSecretKeySigner(secretKey);
            // A stored key signs for the session pubkey it was looked up by.
            return bindSigner(
                { signEvent: signer.signEvent?.bind(signer), nip44: signer.nip44 },
                "secretKey",
                pubkey,
                "nostr_sign_event_not_supported",
            );
        }

        case "npub":
        case "none":
            return { ok: false, error: "key_not_found" };

        default: {
            const unknownAuth: never = auth.type;
            void unknownAuth;
            return { ok: false, error: "key_not_found" };
        }
    }
}
