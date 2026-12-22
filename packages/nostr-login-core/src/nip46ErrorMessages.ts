/**
 * The errors `Nip46Service` throws for its own failures: a `Nip46Error` with a
 * code, and a fixed English message for logs and for clients that show the
 * message. Errors the remote signer itself returns are passed on as they come.
 * Side-effect free: safe to import from UI code without loading the service.
 */
export const NIP46_ERROR_MESSAGES = {
    invalidBunkerUrl: 'Invalid bunker URL',
    bunkerUrlNoRelays: 'No relays specified in bunker URL',
    userPubkeyUnresolved: 'Failed to resolve user public key after connect',
    signerClosed: 'NIP-46 signer connection was closed',
    nostrConnectRelayRequired: 'At least one public wss relay is required for nostrconnect',
    nostrConnectTimeout: 'Nostr Connect timed out before the remote signer connected',
    nostrConnectCancelled: 'Nostr Connect connection was cancelled',
    handshakePoolUnavailable: 'Nostr Connect handshake pool is unavailable',
    finalRelayListMissing: 'Remote signer did not return final relay list',
    finalRelayListInvalid: 'Remote signer returned an invalid final relay list',
    finalRelayNoUsable: 'Remote signer did not return any usable connection relay',
    finalLocalRelayUnreachable: 'Could not connect to the local relay specified by the remote signer',
    finalRelayVerificationFailed:
        'Communication could not be verified on the relay selected by the remote signer',
} as const;

/** What a `Nip46Error` reports. */
export type Nip46ErrorCode =
    /** The bunker:// URL cannot be read. */
    | 'invalid_bunker_url'
    /** The bunker:// URL names no relay. */
    | 'bunker_url_no_relays'
    /** `connect` was answered, but the signer gave no user public key. */
    | 'user_pubkey_unresolved'
    /** `startNostrConnect` got no usable wss:// relay. */
    | 'nostrconnect_relay_required'
    /** No remote signer answered the nostrconnect:// URI in time. */
    | 'nostrconnect_timeout'
    /** The connection was cancelled (by `disconnect` or a newer attempt). */
    | 'cancelled'
    /** The relay pool of a Nostr Connect handshake was gone when it was needed. */
    | 'handshake_pool_unavailable'
    /** None of the relays could be reached. The message ends with the details. */
    | 'relay_connection_failed'
    /** The signer gave no final relay list. */
    | 'final_relay_list_missing'
    /** The signer's final relay list cannot be read. */
    | 'final_relay_list_invalid'
    /** None of the signer's final relays can be used. */
    | 'final_relay_no_usable'
    /** The local relay the signer picked cannot be reached. */
    | 'final_local_relay_unreachable'
    /** The signer did not answer on the relay it picked. */
    | 'final_relay_verification_failed'
    /** The signer returned a user public key that is not 64 lowercase hex characters. */
    | 'identity_invalid'
    /** The signer returned another account's public key than the saved session's. */
    | 'identity_mismatch'
    /** The signer asked for authentication while a saved session was being checked without the user. */
    | 'identity_auth_challenge'
    /** The signer this adapter used was closed or replaced. */
    | 'signer_closed'
    /** The signer did not answer a request in time. */
    | 'timeout';

/** A NIP-46 failure of the package's own, with a code to tell it by. */
export class Nip46Error extends Error {
    constructor(
        readonly code: Nip46ErrorCode,
        message: string,
        options?: ErrorOptions,
    ) {
        super(message, options);
    }
}

/** Relay pool failures are thrown as `${prefix}: ${details}`. */
export const NIP46_RELAY_CONNECTION_FAILED_PREFIX = 'Relay connection failed';

export function formatNip46RelayConnectionFailure(details: string): string {
    return `${NIP46_RELAY_CONNECTION_FAILED_PREFIX}: ${details}`;
}

/** A `relay_connection_failed` error with the given details. */
export function createNip46RelayConnectionFailure(details: string): Nip46Error {
    return new Nip46Error('relay_connection_failed', formatNip46RelayConnectionFailure(details));
}
