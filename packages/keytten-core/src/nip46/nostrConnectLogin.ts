import type { LoginLogger } from '../logger';
import { Nip46Error, NIP46_ERROR_MESSAGES } from '../nip46ErrorMessages';
import { kinds, nip44 } from 'nostr-tools';
import { type BunkerSigner, createNostrConnectURI } from 'nostr-tools/nip46';
import { bytesToHex } from 'nostr-tools/utils';
import { generateSecretKey, getPublicKey } from 'nostr-tools/pure';
import type { ApprovalOptions } from './approval';
import {
    NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS,
    NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS,
    NIP46_INITIAL_READINESS_RETRY_WINDOW_MS,
    NIP46_INITIAL_RELAY_COLLECTION_WINDOW_MS,
} from './constants';
import {
    type LiveIdentityAuthChallenge,
    type Nip46ClientMetadata,
    closeNostrConnectTemporarySigner,
    createNip46SignerAdapter,
    createNostrConnectBunkerSigner,
    getNostrConnectPublicKeyWithTimeout,
    isNostrConnectPublicKeyTimeoutError,
} from './identity';
import { type Nip46LogFailureReason, logNip46PhaseDuration } from './logging';
import type { Nip46RelayPool } from './relayPool';
import {
    FIRST_REACHABLE_RELAY_CONNECTION_LOG_MESSAGES,
    NEGOTIATED_FINAL_RELAY_CONNECTION_LOG_MESSAGES,
    createConnectedPoolReadyOnFirstReachable,
    resolveNostrConnectRelayResolution,
    type Nip46Transport,
} from './relayTransport';
import { isLoopbackRelayUrl } from './relayUrls';
import type { Nip46Connection } from './signerAdapter';
import type { Nip46PendingNostrConnectSession, Nip46SessionData } from './types';

export interface NostrConnectLoginOptions {
    /** The relays to offer, checked already. */
    relays: string[];
    /** How long to wait for a remote signer. From its answer on, each step has a limit of its own. */
    timeoutMs: number;
    transport: Nip46Transport;
    logger: LoginLogger;
    clientMetadata: Nip46ClientMetadata;
    permissions: readonly string[];
    /** Shows the user a page to approve on. */
    approvals?: ApprovalOptions;
    /** See `Nip46LoginOptions`. */
    claim?: (userPubkey: string) => boolean;
    /** Puts the verified connection in use, at once; the promise is for closing the one before. */
    adopt: (connection: Nip46Connection, session: Nip46SessionData) => Promise<void>;
}

/** What the checks after the handshake end with. */
interface VerifiedSigner {
    pool: Nip46RelayPool;
    signer: BunkerSigner;
    userPubkey: string;
    relays: string[];
    relayResolution: Nip46SessionData['relayResolution'];
}

/** A promise that is settled from outside. A second time does nothing. */
class Deferred<T> {
    resolve!: (value: T) => void;
    reject!: (reason: unknown) => void;
    readonly promise = new Promise<T>((resolve, reject) => {
        this.resolve = resolve;
        this.reject = reject;
    });

    constructor() {
        // Not everyone waits for each of them.
        this.promise.catch(() => undefined);
    }
}

function createCancellationError(): Error {
    return new Nip46Error('cancelled', NIP46_ERROR_MESSAGES.nostrConnectCancelled);
}

/** Starts a login that a remote signer answers to a nostrconnect:// URI. */
export function startNostrConnectLogin(options: NostrConnectLoginOptions): Nip46PendingNostrConnectSession {
    return new NostrConnectLogin(options).start();
}

/**
 * One nostrconnect login: offers a URI on the client's relays, waits for the
 * remote signer that brings its secret back, moves to the relays that signer
 * names, and hands over a connection whose account was read there.
 *
 * A cancel can come at any `await`. It sets `settled` and closes everything
 * that is open, so each step looks at `settled` before it goes on, and what a
 * step opens is known here (`pool`, `negotiatedPool`, `signers`) as soon as it
 * is open.
 */
class NostrConnectLogin {
    private readonly clientSecretKey = generateSecretKey();
    private readonly clientPubkey = getPublicKey(this.clientSecretKey);
    private readonly sharedSecret = bytesToHex(generateSecretKey());
    private readonly logger: LoginLogger;
    /** The first one offers every relay; the one after `ready` only those that answered. */
    private connectionUri: string;

    private readonly ready = new Deferred<void>();
    private readonly handshakeStarted = new Deferred<void>();
    private readonly completion = new Deferred<string>();

    /** Whether the login is done, failed or was cancelled. */
    private settled = false;
    /** Whether a remote signer has brought the secret back. */
    private accepted = false;
    private closed = false;

    private connectedRelays: string[] = [];
    /** The connections to the relays in use. */
    private pool: Nip46RelayPool | null = null;
    /** The connections to the signer's own relays, until they are checked and become the `pool`. */
    private negotiatedPool: Nip46RelayPool | null = null;
    private handshakeSubscription: { close: () => void } | null = null;
    /** Ends the wait for a remote signer. */
    private handshakeTimer: ReturnType<typeof setTimeout> | null = null;
    /** Everything opened to ask the remote signer that is not closed yet. */
    private readonly signers = new Set<BunkerSigner>();
    private stopRetryDelay: (() => void) | null = null;
    /** Takes back a page that the user should approve on. */
    private readonly ended = new AbortController();

    constructor(private readonly options: NostrConnectLoginOptions) {
        this.logger = options.logger;
        this.connectionUri = this.createUri(options.relays);
    }

    start(): Nip46PendingNostrConnectSession {
        void this.offer();
        const readUri = () => this.connectionUri;
        return {
            get connectionUri() {
                return readUri();
            },
            ready: this.ready.promise,
            handshakeStarted: this.handshakeStarted.promise,
            completion: this.completion.promise,
            cancel: async () => {
                if (!this.settled) await this.fail(createCancellationError());
            },
        };
    }

    private createUri(relays: string[]): string {
        return createNostrConnectURI({
            clientPubkey: this.clientPubkey,
            relays,
            secret: this.sharedSecret,
            perms: [...this.options.permissions],
            ...this.options.clientMetadata,
        });
    }

    /** Ends the login, unless it has ended. What is settled already stays as it is. */
    private async fail(reason: unknown): Promise<void> {
        this.settled = true;
        await this.close();
        this.ready.reject(reason);
        this.handshakeStarted.reject(reason);
        this.completion.reject(reason);
    }

    /** No remote signer answered in time, or the relays are gone. */
    private async failWithTimeout(): Promise<void> {
        if (this.settled || this.accepted) return;
        await this.fail(new Nip46Error('nostrconnect_timeout', NIP46_ERROR_MESSAGES.nostrConnectTimeout));
    }

    private async close(): Promise<void> {
        if (this.closed) return;
        this.closed = true;

        this.stopHandshakeTimer();
        this.handshakeSubscription?.close();
        this.handshakeSubscription = null;
        this.negotiatedPool?.destroy();
        this.negotiatedPool = null;
        this.stopRetryDelay?.();
        this.ended.abort();
        for (const signer of [...this.signers]) {
            await this.closeSigner(signer);
        }
        this.pool?.destroy();
        this.pool = null;
    }

    private stopHandshakeTimer(): void {
        if (this.handshakeTimer !== null) clearTimeout(this.handshakeTimer);
        this.handshakeTimer = null;
    }

    private ensureActive(): void {
        if (this.settled) throw createCancellationError();
    }

    /** Connects to the client's relays and listens there for the answer to the URI. */
    private async offer(): Promise<void> {
        try {
            const { pool, connectedRelays } = await createConnectedPoolReadyOnFirstReachable(
                this.options.transport,
                this.options.relays,
                FIRST_REACHABLE_RELAY_CONNECTION_LOG_MESSAGES,
                NIP46_INITIAL_RELAY_COLLECTION_WINDOW_MS,
            );
            if (this.settled) {
                pool.destroy();
                return;
            }

            this.pool = pool;
            this.connectedRelays = [...connectedRelays];
            this.connectionUri = this.createUri(this.connectedRelays);

            const subscribedAt = Date.now();
            this.handshakeSubscription = pool.subscribe(
                this.connectedRelays,
                {
                    kinds: [kinds.NostrConnect],
                    '#p': [this.clientPubkey],
                    limit: 0,
                },
                {
                    oneose: () => {
                        this.logger.debug('[NIP-46] EOSE received on handshake subscription; subscription remains open awaiting signer response');
                    },
                    onevent: (event: { content: string; pubkey: string }) => this.onAnswer(event, subscribedAt),
                    onclose: async () => {
                        this.logger.debug('[NIP-46] handshake subscription closed', {
                            stage: 'closed',
                        });
                        await this.failWithTimeout();
                    },
                    maxWait: this.options.timeoutMs,
                },
            );
            // `maxWait` ends no subscription; it is the time to connect and for the stored events.
            if (!this.settled && !this.accepted) {
                this.handshakeTimer = setTimeout(() => { void this.failWithTimeout(); }, this.options.timeoutMs);
            }
            this.ready.resolve();
        } catch (error) {
            if (!this.settled) await this.fail(error);
        }
    }

    /** Whether the event brings the URI's secret back. One that cannot be read does not. */
    private isHandshakeAnswer(event: { content: string; pubkey: string }): boolean {
        try {
            const response = JSON.parse(nip44.decrypt(
                event.content,
                nip44.getConversationKey(this.clientSecretKey, event.pubkey),
            )) as { result?: unknown } | null;
            return response?.result === this.sharedSecret;
        } catch {
            return false;
        }
    }

    private async onAnswer(event: { content: string; pubkey: string }, subscribedAt: number): Promise<void> {
        this.logger.debug('[NIP-46] handshake response received', {
            stage: 'response-received',
        });

        if (this.settled || this.accepted) {
            this.logger.debug('[NIP-46] EVENT ignored: already settled');
            return;
        }

        // NIP-46: the answer brings back the secret of the URI. Others are skipped.
        if (!this.isHandshakeAnswer(event)) {
            this.logger.debug('[NIP-46] handshake response rejected', {
                stage: 'response-rejected',
                reason: 'unexpected' satisfies Nip46LogFailureReason,
            });
            return;
        }

        this.accepted = true;
        this.stopHandshakeTimer();
        this.handshakeStarted.resolve();
        const acceptedAt = Date.now();
        try {
            this.logger.debug('[NIP-46] handshake accepted', {
                stage: 'accepted',
            });
            logNip46PhaseDuration(this.logger, 'handshake-wait', subscribedAt, 'success');
            this.handshakeSubscription?.close();
            this.handshakeSubscription = null;

            const verified = await this.verify(event.pubkey);
            // A cancel can come between the last check in there and here.
            this.ensureActive();
            if (this.options.claim && !this.options.claim(verified.userPubkey)) {
                throw createCancellationError();
            }
            await this.handOver(event.pubkey, verified);

            logNip46PhaseDuration(this.logger, 'post-handshake', acceptedAt, 'success');
            this.logger.debug('[NIP-46] auth completed after identity verification');
            this.completion.resolve(verified.userPubkey);
        } catch (error) {
            if (this.settled) {
                await this.close();
                return;
            }

            logNip46PhaseDuration(this.logger, 'post-handshake', acceptedAt, 'failure');
            this.logger.debug('[NIP-46] Nostr Connect candidate verification failed');
            await this.fail(error);
        }
    }

    /** From here on a cancel comes too late: the connection is the service's. */
    private async handOver(
        remoteSignerPubkey: string,
        { pool, signer, userPubkey, relays, relayResolution }: VerifiedSigner,
    ): Promise<void> {
        this.settled = true;
        const clientSecretKeyHex = bytesToHex(this.clientSecretKey);
        await this.options.adopt({
            pool,
            clientSecretKeyHex,
            userPubkey,
            bunkerSigner: signer,
            signerAdapter: createNip46SignerAdapter(signer, userPubkey, this.logger, this.options.approvals),
        }, { clientSecretKeyHex, remoteSignerPubkey, relays, userPubkey, relayResolution });
        this.signers.delete(signer);
    }

    /** Reads the account of the remote signer, and settles which relays to use with it. */
    private async verify(remoteSignerPubkey: string): Promise<VerifiedSigner> {
        const { pool, connectedRelays } = this;
        if (!pool) {
            throw new Nip46Error('handshake_pool_unavailable', NIP46_ERROR_MESSAGES.handshakePoolUnavailable);
        }

        const first = await this.askUntilAnswered(remoteSignerPubkey, connectedRelays, pool, {
            retrying: '[NIP-46] get_public_key readiness timed out; retrying on initial ready relay',
        });
        const { kind, finalRelays, sessionRelayResolution: relayResolution } =
            await resolveNostrConnectRelayResolution(this.logger, first.signer, connectedRelays);
        this.ensureActive();

        const relays = [...finalRelays];
        if (kind === 'signer-negotiated') {
            const negotiated = await this.verifyNegotiatedRelays(remoteSignerPubkey, first.userPubkey, relays);
            await this.closeSigner(first.signer);
            pool.destroy();
            this.ensureActive();
            return { ...negotiated, relays, relayResolution };
        }
        if (kind === 'client-initial-unconfirmed') {
            this.logger.debug('[NIP-46] switch_relays timed out; verifying signer on initial ready relay');
            await this.closeSigner(first.signer);
            this.ensureActive();
            const signer = await this.verifyAgain(remoteSignerPubkey, first.userPubkey, relays, pool);
            return { pool, signer, userPubkey: first.userPubkey, relays, relayResolution };
        }
        return { ...first, pool, relays, relayResolution };
    }

    private openSigner(
        remoteSignerPubkey: string,
        relays: string[],
        pool: Nip46RelayPool,
    ): { signer: BunkerSigner; authChallenge: LiveIdentityAuthChallenge } {
        const opened = createNostrConnectBunkerSigner(
            this.clientSecretKey,
            remoteSignerPubkey,
            relays,
            this.sharedSecret,
            pool,
            this.options.approvals && { ...this.options.approvals, signal: this.ended.signal },
        );
        this.signers.add(opened.signer);
        return opened;
    }

    private async closeSigner(signer: BunkerSigner): Promise<void> {
        // A cancel may have closed it.
        if (this.signers.delete(signer)) await closeNostrConnectTemporarySigner(signer);
    }

    /**
     * Asks for the public key until it comes, each time over a new signer. A
     * remote signer may still be connecting, or waiting for its user.
     */
    private async askUntilAnswered(
        remoteSignerPubkey: string,
        relays: string[],
        pool: Nip46RelayPool,
        { retrying, onFailure }: { retrying: string; onFailure?: () => void },
    ): Promise<{ signer: BunkerSigner; userPubkey: string }> {
        const deadline = Date.now() + NIP46_INITIAL_READINESS_RETRY_WINDOW_MS;

        while (true) {
            this.ensureActive();
            const { signer, authChallenge } = this.openSigner(remoteSignerPubkey, relays, pool);

            try {
                const userPubkey = await getNostrConnectPublicKeyWithTimeout(
                    this.logger,
                    signer,
                    authChallenge,
                    NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS,
                );
                this.ensureActive();
                return { signer, userPubkey };
            } catch (error) {
                if (!this.settled) onFailure?.();
                await this.closeSigner(signer);
                this.ensureActive();

                const isLastAttempt = Date.now()
                    + NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS
                    + NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS
                    > deadline;
                if (!isNostrConnectPublicKeyTimeoutError(error) || isLastAttempt) throw error;

                this.logger.debug(retrying);
                await this.waitToRetry();
            }
        }
    }

    /** Rejects when the login is cancelled meanwhile. */
    private waitToRetry(): Promise<void> {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
                this.stopRetryDelay = null;
                resolve();
            }, NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS);
            this.stopRetryDelay = () => {
                this.stopRetryDelay = null;
                clearTimeout(timer);
                reject(createCancellationError());
            };
        });
    }

    /** Connects to the relays that the remote signer named, and reads the account there too. */
    private async verifyNegotiatedRelays(
        remoteSignerPubkey: string,
        expectedUserPubkey: string,
        relays: string[],
    ): Promise<{ pool: Nip46RelayPool; signer: BunkerSigner; userPubkey: string }> {
        let pool: Nip46RelayPool;
        try {
            ({ pool } = await createConnectedPoolReadyOnFirstReachable(
                this.options.transport,
                relays,
                NEGOTIATED_FINAL_RELAY_CONNECTION_LOG_MESSAGES,
            ));
        } catch (error) {
            this.ensureActive();
            if (relays.some((relay) => isLoopbackRelayUrl(relay))) {
                throw new Nip46Error('final_local_relay_unreachable', NIP46_ERROR_MESSAGES.finalLocalRelayUnreachable);
            }
            throw error;
        }
        if (this.settled) {
            pool.destroy();
            throw createCancellationError();
        }
        this.negotiatedPool = pool;

        const warnOfFailure = (): void => {
            this.logger.warn('[NIP-46] negotiated final relay verification failed', {
                reason: 'relay-negotiation-invalid' satisfies Nip46LogFailureReason,
            });
        };
        try {
            const { signer, userPubkey } = await this.askUntilAnswered(remoteSignerPubkey, relays, pool, {
                retrying: '[NIP-46] negotiated final relay readiness timed out; retrying',
                onFailure: warnOfFailure,
            });
            if (userPubkey === expectedUserPubkey) {
                this.pool = pool;
                this.negotiatedPool = null;
                return { pool, signer, userPubkey };
            }
            this.logger.warn('[NIP-46] negotiated final relay identity mismatch', {
                reason: 'identity-mismatch' satisfies Nip46LogFailureReason,
            });
            warnOfFailure();
            await this.closeSigner(signer);
        } catch (error) {
            // Not a fault of the relays: the user has to know that an approval is missing.
            if (error instanceof Nip46Error && error.code === 'auth_challenge') {
                this.ensureActive();
                pool.destroy();
                throw error;
            }
            // Anything else is reported below, like another account.
        }
        this.ensureActive();
        pool.destroy();
        throw new Nip46Error('final_relay_verification_failed', NIP46_ERROR_MESSAGES.finalRelayVerificationFailed);
    }

    /** The signer did not say which relays it wants, so the first ones have to answer over a new signer too. */
    private async verifyAgain(
        remoteSignerPubkey: string,
        expectedUserPubkey: string,
        relays: string[],
        pool: Nip46RelayPool,
    ): Promise<BunkerSigner> {
        const { signer, authChallenge } = this.openSigner(remoteSignerPubkey, relays, pool);
        const userPubkey = await getNostrConnectPublicKeyWithTimeout(this.logger, signer, authChallenge);
        this.ensureActive();
        if (userPubkey !== expectedUserPubkey) {
            throw new Nip46Error('final_relay_verification_failed', NIP46_ERROR_MESSAGES.finalRelayVerificationFailed);
        }
        return signer;
    }
}
