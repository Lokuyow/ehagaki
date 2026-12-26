/**
 * NIP-46 identity checks: reading the user public key from the remote signer
 * and the `connect` handshake used to re-verify a saved session.
 */
import { isLowerHex64 } from '../hex';
import { Nip46Error, NIP46_ERROR_MESSAGES } from '../nip46ErrorMessages';
import type { LoginLogger } from '../logger';
import { BunkerSigner } from 'nostr-tools/nip46';
import type { SimplePool } from 'nostr-tools/pool';
import { type ApprovalOptions, offerApproval } from './approval';
import { withTimeout, logNip46PhaseDuration } from './logging';
import {
    NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS,
    NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS,
    NIP46_INITIAL_READINESS_RETRY_WINDOW_MS,
} from './constants';
import type { Nip46RelayPool } from './relayPool';
import { Nip46RequestWatch } from './requestWatch';
import { Nip46SignerAdapter } from './signerAdapter';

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

/** What an `auth_url` does to a connection that is being checked. */
export type LiveIdentityAuthChallenge = {
    /** Rejects with the first one, when there is nobody to show the page to. */
    promise: Promise<never>;
    reject: () => void;
    /** Shows the user the page, so that the login can go on. */
    approvals?: ApprovalOptions;
};

export function createLiveIdentityAuthChallenge(approvals?: ApprovalOptions): LiveIdentityAuthChallenge {
    let rejected = false;
    let rejectChallenge: ((reason?: unknown) => void) | null = null;

    const promise = new Promise<never>((_, reject) => {
        rejectChallenge = reject;
    });
    // Not everyone who opens a connection waits for it.
    promise.catch(() => undefined);

    return {
        promise,
        reject: () => {
            if (rejected) {
                return;
            }

            rejected = true;
            rejectChallenge?.(new Nip46Error('auth_challenge', NIP46_LIVE_IDENTITY_AUTH_CHALLENGE_MESSAGE));
        },
        approvals,
    };
}

/** Makes one request of an `askRemoteSigner`. */
type SendRequest = <R>(request: () => Promise<R>) => Promise<R>;

/**
 * One step of a login: what `ask` requests, within `timeoutMs`. When the
 * remote signer wants an approval on a web page for one of these requests,
 * the user's time to give it takes the place of that limit.
 */
export async function askRemoteSigner<T>(
    signer: BunkerSigner,
    authChallenge: LiveIdentityAuthChallenge,
    timeoutMs: number,
    timeoutMessage: string,
    ask: (send: SendRequest, isWaitingForApproval: () => boolean) => Promise<T>,
): Promise<T> {
    const { approvals } = authChallenge;
    const requestWatch = requestWatches.get(signer);
    if (!approvals || !requestWatch) {
        return await withTimeout(
            Promise.race([ask((request) => request(), () => false), authChallenge.promise]),
            timeoutMs,
            timeoutMessage,
        );
    }

    let fail!: (reason: Error) => void;
    const failed = new Promise<never>((_, reject) => { fail = reject; });
    const giveUp = (): void => fail(new Nip46Error('auth_challenge', NIP46_LIVE_IDENTITY_AUTH_CHALLENGE_MESSAGE));
    const timer = setTimeout(() => fail(new Nip46Error('timeout', timeoutMessage)), timeoutMs);
    let endApproval: (() => void) | null = null;
    const onAuthUrl = (url: unknown): void => {
        // The first page stays: another must not take its place while the user reads it.
        if (endApproval) return;
        clearTimeout(timer);
        endApproval = offerApproval(approvals, url, giveUp);
        if (!endApproval) giveUp();
    };
    const stops: (() => void)[] = [];
    try {
        return await Promise.race([
            ask((request) => {
                const { answer, stop } = requestWatch.track(request, onAuthUrl);
                stops.push(stop);
                return answer;
            }, () => endApproval !== null),
            failed,
        ]);
    } finally {
        clearTimeout(timer);
        for (const stop of stops) stop();
        (endApproval as (() => void) | null)?.();
    }
}

export function isValidNip46UserPubkey(value: unknown): value is string {
    return isLowerHex64(value);
}

export async function readLiveNip46UserPubkey(
    logger: Pick<LoginLogger, 'debug'>,
    signer: BunkerSigner,
    authChallenge: LiveIdentityAuthChallenge,
    timeoutMs: number = NIP46_LIVE_IDENTITY_TIMEOUT_MS,
    ask: Parameters<typeof askRemoteSigner<string>>[4] = (send) => send(() => signer.sendRequest('get_public_key', [])),
): Promise<string> {
    const startedAt = Date.now();
    let response: string;
    try {
        response = await askRemoteSigner(signer, authChallenge, timeoutMs, NIP46_GET_PUBLIC_KEY_TIMEOUT_MESSAGE, ask);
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

/**
 * The first `get_public_key` of a `bunker://` login. The secret of the URL may
 * be used up by now, so it asks again for as long as a nostrconnect login
 * does, and takes the first key that comes, also one for an earlier request.
 * A refusal of the first request ends it at once. A later one may only mean
 * that the first still waits for the user, so it counts when the time is up
 * and nothing better came.
 */
export async function readNip46UserPubkeyAfterConnect(
    logger: Pick<LoginLogger, 'debug'>,
    signer: BunkerSigner,
    authChallenge: LiveIdentityAuthChallenge,
): Promise<string> {
    let timer: ReturnType<typeof setInterval> | undefined;
    let refusal: unknown = null;
    const ask = async (send: SendRequest): Promise<string> => await send(() => signer.sendRequest('get_public_key', []));
    try {
        return await readLiveNip46UserPubkey(
            logger,
            signer,
            authChallenge,
            NIP46_INITIAL_READINESS_RETRY_WINDOW_MS,
            (send, isWaitingForApproval) => new Promise((resolve, reject) => {
                ask(send).then(resolve, reject);
                timer = setInterval(() => {
                    // Asking again would only open another approval.
                    if (isWaitingForApproval()) return;
                    logger.debug('[NIP-46] get_public_key not answered yet; asking again');
                    ask(send).then(resolve, (error: unknown) => { refusal = error; });
                }, NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS + NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS);
            }),
        );
    } catch (error) {
        throw refusal !== null && error instanceof Nip46Error && error.code === 'timeout' ? refusal : error;
    } finally {
        clearInterval(timer);
    }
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
            await askRemoteSigner(
                signer,
                authChallenge,
                NIP46_LIVE_IDENTITY_TIMEOUT_MS,
                'Timed out waiting for reconnect connect response',
                (send) => send(() => signer.sendRequest('connect', params)),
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
 * nostr-tools would not be recognised as a timeout. The same goes for its
 * limit of 5 minutes for an approval on a web page. Older versions, which the
 * peer range also allows, do not know the options and never give up.
 */
const NO_REQUEST_TIMEOUT = { timeout: 0, authTimeout: 0 };

const requestWatches = new WeakMap<BunkerSigner, Nip46RequestWatch>();

/** The signer of a session, for a connection made here. */
export function createNip46SignerAdapter(
    signer: BunkerSigner,
    userPubkey: string,
    logger: Pick<LoginLogger, 'debug' | 'error'>,
    approvals?: ApprovalOptions,
): Nip46SignerAdapter {
    return new Nip46SignerAdapter(signer, userPubkey, logger, requestWatches.get(signer), approvals);
}

/**
 * The only place that opens a connection to a remote signer. `approvals` is
 * for a login only: its user is there, while a check in the background fails.
 */
export function createBunkerSigner(
    clientSecretKey: Uint8Array,
    pointer: { pubkey: string; relays: string[]; secret: string | null },
    pool: Nip46RelayPool,
    approvals?: ApprovalOptions,
): { signer: BunkerSigner; authChallenge: LiveIdentityAuthChallenge } {
    // Ends a check that shows nobody the page. Everything else goes by `requestWatch`.
    const authChallenge = createLiveIdentityAuthChallenge(approvals);
    const requestWatch = new Nip46RequestWatch(clientSecretKey, pointer.pubkey);
    const signer = BunkerSigner.fromBunker(clientSecretKey, pointer, {
        // BunkerSigner only subscribes and publishes.
        pool: requestWatch.wrap(pool) as unknown as SimplePool,
        onauth: authChallenge.reject,
        ...NO_REQUEST_TIMEOUT,
    });
    requestWatches.set(signer, requestWatch);
    return { signer, authChallenge };
}

export function createNostrConnectBunkerSigner(
    clientSecretKey: Uint8Array,
    remoteSignerPubkey: string,
    relays: string[],
    sharedSecret: string,
    pool: Nip46RelayPool,
    approvals?: ApprovalOptions,
): { signer: BunkerSigner; authChallenge: LiveIdentityAuthChallenge } {
    return createBunkerSigner(clientSecretKey, { pubkey: remoteSignerPubkey, relays, secret: sharedSecret }, pool, approvals);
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
