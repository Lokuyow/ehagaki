/**
 * NIP-46 identity checks: reading the user public key from the remote signer
 * and the `connect` handshake used to re-verify a saved session.
 */
import { isLowerHex64 } from '../hex';
import { Nip46Error, NIP46_ERROR_MESSAGES } from '../nip46ErrorMessages';
import type { LoginLogger } from '../logger';
import { BunkerSigner } from 'nostr-tools/nip46';
import type { SimplePool } from 'nostr-tools/pool';
import { withTimeout, logNip46PhaseDuration } from './logging';
import type { Nip46RelayPool } from './relayPool';

export const NIP46_GET_PUBLIC_KEY_TIMEOUT_MS = 5000;
export const NIP46_LIVE_IDENTITY_TIMEOUT_MS = 5000;

export const NIP46_GET_PUBLIC_KEY_TIMEOUT_MESSAGE = NIP46_ERROR_MESSAGES.publicKeyTimeout;

export const NIP46_LIVE_IDENTITY_AUTH_CHALLENGE_MESSAGE = NIP46_ERROR_MESSAGES.authChallenge;

export const NIP46_LIVE_IDENTITY_INVALID_MESSAGE = NIP46_ERROR_MESSAGES.userPubkeyInvalid;

export const NIP46_LIVE_IDENTITY_MISMATCH_MESSAGE = NIP46_ERROR_MESSAGES.userPubkeyMismatch;

/**
 * How the client introduces itself to the remote signer, in the `connect`
 * request and the nostrconnect:// URI. Each app passes its own.
 */
export interface Nip46ClientMetadata {
    readonly name: string;
    readonly url?: string;
    readonly image?: string;
}

export type LiveIdentityAuthChallenge = {
    promise: Promise<never>;
    reject: () => void;
};

export function createLiveIdentityAuthChallenge(): LiveIdentityAuthChallenge {
    let rejected = false;
    let rejectChallenge: ((reason?: unknown) => void) | null = null;

    const promise = new Promise<never>((_, reject) => {
        rejectChallenge = reject;
    });

    return {
        promise,
        reject: () => {
            if (rejected) {
                return;
            }

            rejected = true;
            rejectChallenge?.(new Nip46Error('auth_challenge', NIP46_LIVE_IDENTITY_AUTH_CHALLENGE_MESSAGE));
        },
    };
}

export function isValidNip46UserPubkey(value: unknown): value is string {
    return isLowerHex64(value);
}

export async function readLiveNip46UserPubkey(
    logger: Pick<LoginLogger, 'debug'>,
    signer: BunkerSigner,
    authChallenge: LiveIdentityAuthChallenge,
    timeoutMs: number = NIP46_LIVE_IDENTITY_TIMEOUT_MS,
): Promise<string> {
    const startedAt = Date.now();
    let response: string;
    try {
        response = await withTimeout(
            Promise.race([
                signer.sendRequest('get_public_key', []),
                authChallenge.promise,
            ]),
            timeoutMs,
            NIP46_GET_PUBLIC_KEY_TIMEOUT_MESSAGE,
        );
    } catch (error) {
        logNip46PhaseDuration(
            logger,
            'get_public_key',
            startedAt,
            error instanceof Error
                && error.message === NIP46_GET_PUBLIC_KEY_TIMEOUT_MESSAGE
                ? 'timeout'
                : 'failure',
        );
        throw error;
    }
    logNip46PhaseDuration(logger, 'get_public_key', startedAt, 'success');

    if (!isValidNip46UserPubkey(response)) {
        throw new Nip46Error('identity_invalid', NIP46_LIVE_IDENTITY_INVALID_MESSAGE);
    }

    return response;
}

export function isSignerErrorResponse(error: unknown): boolean {
    const message = error instanceof Error
        ? error.message
        : typeof error === 'string'
            ? error
            : '';

    return message !== NIP46_GET_PUBLIC_KEY_TIMEOUT_MESSAGE
        && message !== NIP46_LIVE_IDENTITY_AUTH_CHALLENGE_MESSAGE
        && message !== NIP46_LIVE_IDENTITY_INVALID_MESSAGE;
}

export async function sendSessionConnectRequest(
    signer: BunkerSigner,
    authChallenge: LiveIdentityAuthChallenge,
    remoteSignerPubkey: string,
    clientMetadata: Nip46ClientMetadata,
    /** `connect`'s comma-separated permission parameter. */
    perms: string,
): Promise<void> {
    const connectParamCandidates = [
        [
            remoteSignerPubkey,
            '',
            perms,
            JSON.stringify(clientMetadata),
        ],
        [remoteSignerPubkey, '', perms],
        [remoteSignerPubkey, ''],
    ];

    let connectError: unknown = null;
    for (const params of connectParamCandidates) {
        try {
            await withTimeout(
                Promise.race([
                    signer.sendRequest('connect', params),
                    authChallenge.promise,
                ]),
                NIP46_LIVE_IDENTITY_TIMEOUT_MS,
                'Timed out waiting for reconnect connect response',
            );
            return;
        } catch (error) {
            connectError = error;
        }
    }

    throw connectError;
}

/**
 * Verifies a saved session with a single get_public_key round trip. A signer
 * that answers with an error may require `connect` for each new connection, so
 * only that case pays for the extra round trips. A signer that does not answer
 * at all is treated as offline: `connect` would wait just as long.
 */
export async function readSessionLiveNip46UserPubkey(
    logger: Pick<LoginLogger, 'debug'>,
    signer: BunkerSigner,
    authChallenge: LiveIdentityAuthChallenge,
    remoteSignerPubkey: string,
    clientMetadata: Nip46ClientMetadata,
    perms: string,
): Promise<string> {
    try {
        return await readLiveNip46UserPubkey(logger, signer, authChallenge);
    } catch (error) {
        if (!isSignerErrorResponse(error)) {
            throw error;
        }
    }

    logger.debug('[NIP-46] get_public_key rejected; retrying after connect');
    await sendSessionConnectRequest(signer, authChallenge, remoteSignerPubkey, clientMetadata, perms);
    return await readLiveNip46UserPubkey(logger, signer, authChallenge);
}

/**
 * How long nostr-tools itself waits for each answer: no limit. From 2.25.3 it
 * gives up after 30 seconds by default, too soon for a user who has to open
 * the signer app to approve a signature. The requests of a login have limits
 * of their own here (`withTimeout`), which must run out first: an error of
 * nostr-tools would not be recognised as a timeout. Older versions, which the
 * peer range also allows, do not know the option and never give up.
 */
const NO_REQUEST_TIMEOUT = { timeout: 0 };

/** The only place that opens a connection to a remote signer. */
export function createBunkerSigner(
    clientSecretKey: Uint8Array,
    pointer: { pubkey: string; relays: string[]; secret: string | null },
    pool: Nip46RelayPool,
): { signer: BunkerSigner; authChallenge: LiveIdentityAuthChallenge } {
    const authChallenge = createLiveIdentityAuthChallenge();
    const signer = BunkerSigner.fromBunker(clientSecretKey, pointer, {
        // BunkerSigner only subscribes and publishes.
        pool: pool as unknown as SimplePool,
        onauth: authChallenge.reject,
        ...NO_REQUEST_TIMEOUT,
    });
    return { signer, authChallenge };
}

export function createNostrConnectBunkerSigner(
    clientSecretKey: Uint8Array,
    remoteSignerPubkey: string,
    relays: string[],
    sharedSecret: string,
    pool: Nip46RelayPool,
): { signer: BunkerSigner; authChallenge: LiveIdentityAuthChallenge } {
    return createBunkerSigner(clientSecretKey, { pubkey: remoteSignerPubkey, relays, secret: sharedSecret }, pool);
}

export async function closeNostrConnectTemporarySigner(
    signer: BunkerSigner | null,
): Promise<void> {
    if (!signer) {
        return;
    }

    try {
        await signer.close();
    } catch {
        // noop
    }
}

export async function getNostrConnectPublicKeyWithTimeout(
    logger: Pick<LoginLogger, 'debug'>,
    signer: BunkerSigner,
    authChallenge: LiveIdentityAuthChallenge,
    timeoutMs: number = NIP46_GET_PUBLIC_KEY_TIMEOUT_MS,
): Promise<string> {
    return await readLiveNip46UserPubkey(logger, signer, authChallenge, timeoutMs);
}

export function isNostrConnectPublicKeyTimeoutError(error: unknown): boolean {
    return error instanceof Error && error.message === NIP46_GET_PUBLIC_KEY_TIMEOUT_MESSAGE;
}
