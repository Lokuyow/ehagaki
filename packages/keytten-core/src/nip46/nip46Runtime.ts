import type { LoginLogger } from '../logger';
import { createNip46RelayConnectionFailure, Nip46Error, NIP46_ERROR_MESSAGES } from '../nip46ErrorMessages';
import { kinds, nip44 } from 'nostr-tools';
import { type BunkerSigner, createNostrConnectURI, parseBunkerInput } from 'nostr-tools/nip46';
import { bytesToHex, hexToBytes } from 'nostr-tools/utils';
import { generateSecretKey, getPublicKey } from 'nostr-tools/pure';
import {
    NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS,
    NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS,
    NIP46_INITIAL_READINESS_RETRY_WINDOW_MS,
    NIP46_INITIAL_RELAY_COLLECTION_WINDOW_MS,
    NIP46_HANDED_OVER_TIMEOUT_MS,
    NIP46_LOGOUT_TIMEOUT_MS,
    NIP46_NOSTRCONNECT_TIMEOUT_MS,
    NIP46_RETIRED_RUNTIME_TIMEOUT_MS,
    NIP46_SESSION_SAVE_WAIT_MS,
} from './constants';
import { type Nip46LogFailureReason, withTimeout, logNip46PhaseDuration } from './logging';
import { isNoPermissionError, readNip46Permissions } from './permissions';
import { isLoopbackRelayUrl, normalizeRelayResolution, sanitizeNip46NostrConnectRelays } from './relayUrls';
import {
    FIRST_REACHABLE_RELAY_CONNECTION_LOG_MESSAGES,
    NEGOTIATED_FINAL_RELAY_CONNECTION_LOG_MESSAGES,
    createConnectedPoolReadyOnFirstReachable,
    resolveNostrConnectRelayResolution,
    type Nip46Transport,
} from './relayTransport';
import {
    NIP46_LIVE_IDENTITY_INVALID_MESSAGE,
    NIP46_LIVE_IDENTITY_MISMATCH_MESSAGE,
    type Nip46ClientMetadata,
    createBunkerSigner,
    createNip46SignerAdapter,
    isValidNip46UserPubkey,
    readLiveNip46UserPubkey,
    readNip46UserPubkeyAfterConnect,
    readSessionLiveNip46UserPubkey,
    createNostrConnectBunkerSigner,
    closeNostrConnectTemporarySigner,
    getNostrConnectPublicKeyWithTimeout,
    isNostrConnectPublicKeyTimeoutError,
} from './identity';
import type { Nip46RelayPool } from './relayPool';
import type { Nip46SignerAdapter } from './signerAdapter';
import { writeNip46Session } from './sessionStorage';
import type { Nip46ClientKeyProtection } from './clientKeyProtection';
import type { LoginStorageKeys } from '../storageKeys';
import type { Nip46PendingNostrConnectSession, Nip46ServiceOptions, Nip46SessionData } from './types';

const NIP46_FINAL_LOCAL_RELAY_UNREACHABLE_MESSAGE = NIP46_ERROR_MESSAGES.finalLocalRelayUnreachable;
const NIP46_FINAL_RELAY_VERIFICATION_FAILED_MESSAGE = NIP46_ERROR_MESSAGES.finalRelayVerificationFailed;

type SessionPersistenceBinding = {
    storage: Storage;
    pubkeyHex?: string;
};

type Nip46RuntimeSnapshot = {
    pool: Nip46RelayPool | null;
    bunkerSigner: BunkerSigner | null;
    signerAdapter: Nip46SignerAdapter | null;
    userPubkey: string | null;
    clientSecretKeyHex: string | null;
};

/**
 * How long a request that was open when the connections were lost still
 * waits. Its answer may have been lost with them, or the user may not have
 * approved yet, and nothing tells the two apart.
 */
const ANSWER_AFTER_RECONNECT_MS = 120_000;

/** Options of `connect`, `startNostrConnect` and `restoreSessionInBackground`. */
export interface Nip46LoginOptions {
    /**
     * Asked with the user public key right before the new connection takes the
     * place of the one in use; a login has checked the remote signer by then.
     * False, for one that was given up meanwhile, closes the new connection,
     * leaves the other as it is and fails with `cancelled`.
     */
    claim?: (userPubkey: string) => boolean;
}

type Nip46SessionIdentity = Pick<
    Nip46SessionData,
    'clientSecretKeyHex' | 'remoteSignerPubkey' | 'userPubkey'
>;

/**
 * Full NIP-46 remote signer runtime. Loaded dynamically by `Nip46Service`
 * only when a bunker / nostrconnect connection or session restore runs.
 */
export class Nip46Runtime {
    private readonly clientMetadata: Nip46ClientMetadata;
    private readonly clientKeyProtection: Nip46ClientKeyProtection | undefined;
    private readonly storageKeys: LoginStorageKeys;
    private readonly logger: LoginLogger;
    /** What the remote signer is asked for, as a list and as `connect`'s comma-separated parameter. */
    private readonly permissions: readonly string[];
    private readonly perms: string;
    private bunkerSigner: BunkerSigner | null = null;
    private signerAdapter: Nip46SignerAdapter | null = null;
    private userPubkey: string | null = null;
    private clientSecretKeyHex: string | null = null;
    private pool: Nip46RelayPool | null = null;
    /** What each new pool gets; `pools` has every one in use, also those of a login or a check under way. */
    private readonly transport: Nip46Transport;
    private currentSession: Nip46SessionData | null = null;
    private persistenceBinding: SessionPersistenceBinding | null = null;
    private operationPromise: Promise<boolean> | null = null;
    private retiredRuntimeClosers = new Set<() => Promise<void>>();
    private identityMismatchHandler:
        | ((userPubkey: string) => void | Promise<void>)
        | null = null;
    /**
     * Advances whenever the session is replaced, ended or re-verified. Saved
     * credentials alone cannot tell an obsolete verification from the current
     * one, because restoring the same account again yields identical fields.
     */
    private sessionEpoch = 0;
    /** Whether the remote signer was asked for its relays since the login or restore. */
    private relaysAsked = false;
    /** The last save the login waits for. */
    private saving: Promise<void> = Promise.resolve();
    /** Numbers what takes or ends the session, in the order it started. */
    private changesStarted = 0;
    /** The number of the last one that took effect. */
    private lastChange = 0;

    constructor(options: Nip46ServiceOptions) {
        this.clientMetadata = options.clientMetadata;
        this.clientKeyProtection = options.clientKeyProtection;
        this.storageKeys = options.storageKeys;
        this.logger = options.logger ?? globalThis.console;
        this.transport = { logger: this.logger, pools: new Set() };
        this.permissions = readNip46Permissions(options.permissions);
        this.perms = this.permissions.join(',');
    }

    /**
     * For a page that comes back from the background: renews the connections
     * of the session, of replaced ones with open requests and of a login
     * under way, without a round trip to the remote signer.
     */
    renewConnection(): void {
        for (const pool of this.transport.pools) pool.renew();
    }

    /** Installs a verified runtime and publishes its session in one step. */
    private adoptRuntime(
        runtime: {
            pool: Nip46RelayPool | null;
            clientSecretKeyHex: string;
            userPubkey: string;
            bunkerSigner: BunkerSigner;
            signerAdapter: Nip46SignerAdapter;
        },
        session: Nip46SessionData,
    ): void {
        this.pool = runtime.pool;
        this.clientSecretKeyHex = runtime.clientSecretKeyHex;
        this.userPubkey = runtime.userPubkey;
        this.bunkerSigner = runtime.bunkerSigner;
        this.signerAdapter = runtime.signerAdapter;
        const { signerAdapter } = runtime;
        runtime.pool?.handOver({
            isWaiting: () => signerAdapter.hasPendingRequests,
            onReconnect: () => signerAdapter.limitPendingRequests(ANSWER_AFTER_RECONNECT_MS),
            onGivenUp: () => signerAdapter.failPendingRequests(),
        });
        this.sessionEpoch += 1;
        this.setCurrentSession(session);
    }

    private setCurrentSession(session: Nip46SessionData | null): void {
        this.currentSession = session
            ? {
                clientSecretKeyHex: session.clientSecretKeyHex,
                remoteSignerPubkey: session.remoteSignerPubkey,
                relays: [...session.relays],
                userPubkey: session.userPubkey,
                relayResolution: normalizeRelayResolution(
                    session.relayResolution,
                ),
            }
            : null;
    }

    private updateCurrentSessionFromRuntime(): void {
        if (!this.bunkerSigner || !this.userPubkey || !this.clientSecretKeyHex) {
            return;
        }

        this.setCurrentSession({
            clientSecretKeyHex: this.clientSecretKeyHex,
            remoteSignerPubkey: this.currentSession?.remoteSignerPubkey
                ?? this.bunkerSigner.bp.pubkey,
            relays: this.currentSession?.relays
                ? [...this.currentSession.relays]
                : [...this.bunkerSigner.bp.relays],
            userPubkey: this.userPubkey,
            relayResolution: this.currentSession?.relayResolution,
        });
    }

    private writeSessionSnapshot(
        storage: Storage,
        pubkeyHex: string | undefined,
        session: Nip46SessionData,
    ): Promise<void> {
        return writeNip46Session(storage, this.storageKeys, pubkeyHex, session, this.clientKeyProtection, this.logger);
    }

    /** Brings the saved session up to date, if this one is saved. */
    private updateSavedSession(session: Nip46SessionData): void {
        const binding = this.persistenceBinding;
        if (!binding || (binding.pubkeyHex !== undefined && binding.pubkeyHex !== session.userPubkey)) return;
        try {
            void this.writeSessionSnapshot(binding.storage, binding.pubkeyHex, session);
        } catch {
            // It stays as it was; the connection is good without it.
            this.logger.warn('[NIP-46] session update failed', {
                reason: 'unexpected' satisfies Nip46LogFailureReason,
            });
        }
    }

    private async closeRuntimeResources(): Promise<void> {
        const runtime = this.snapshotRuntime();
        this.detachRuntimeIfCurrent(runtime);
        await Promise.all([
            this.closeRuntimeSnapshot(runtime),
            ...Array.from(this.retiredRuntimeClosers, (close) => close()),
        ]);
    }

    /**
     * Puts a verified runtime in the place of the one in use. The two are
     * swapped without a pause between them, so that nothing else can be adopted
     * in between and stay open; the promise is for closing the old one. A new
     * login is not saved before `saveSession` is called for it: until then the
     * user may give it up, and what is saved belongs to the login before.
     */
    private replaceRuntime(
        runtime: Parameters<Nip46Runtime['adoptRuntime']>[0],
        session: Nip46SessionData,
        change: number,
        isNewLogin: boolean,
    ): Promise<void> {
        this.lastChange = Math.max(this.lastChange, change);
        // What still ran was for the session that ends here.
        this.operationPromise = null;
        this.relaysAsked = false;
        const savedFor = this.persistenceBinding?.pubkeyHex;
        if (isNewLogin || (savedFor !== undefined && savedFor !== session.userPubkey)) this.persistenceBinding = null;
        const closing = this.closeRuntimeResources();
        this.adoptRuntime(runtime, session);
        return closing;
    }

    private snapshotRuntime(): Nip46RuntimeSnapshot {
        return {
            pool: this.pool,
            bunkerSigner: this.bunkerSigner,
            signerAdapter: this.signerAdapter,
            userPubkey: this.userPubkey,
            clientSecretKeyHex: this.clientSecretKeyHex,
        };
    }

    private isCurrentRuntime(snapshot: Nip46RuntimeSnapshot): boolean {
        return this.pool === snapshot.pool
            && this.bunkerSigner === snapshot.bunkerSigner
            && this.signerAdapter === snapshot.signerAdapter
            && this.userPubkey === snapshot.userPubkey
            && this.clientSecretKeyHex === snapshot.clientSecretKeyHex;
    }

    private isCurrentSessionSnapshot(snapshot: Nip46SessionData): boolean {
        const current = this.currentSession;
        return current !== null
            && current.clientSecretKeyHex === snapshot.clientSecretKeyHex
            && current.remoteSignerPubkey === snapshot.remoteSignerPubkey
            && current.userPubkey === snapshot.userPubkey
            && current.relayResolution === snapshot.relayResolution
            && current.relays.length === snapshot.relays.length
            && current.relays.every((relay, index) => relay === snapshot.relays[index]);
    }

    private isCurrentPersistenceBinding(
        snapshot: SessionPersistenceBinding | null,
    ): boolean {
        const current = this.persistenceBinding;
        if (!snapshot || !current) {
            return snapshot === current;
        }

        return current.storage === snapshot.storage
            && current.pubkeyHex === snapshot.pubkeyHex;
    }

    private detachRuntimeIfCurrent(
        snapshot: Nip46RuntimeSnapshot,
    ): Nip46RuntimeSnapshot | null {
        if (!this.isCurrentRuntime(snapshot)) {
            return null;
        }

        this.bunkerSigner = null;
        this.signerAdapter = null;
        this.userPubkey = null;
        this.clientSecretKeyHex = null;
        this.pool = null;
        return snapshot;
    }

    private async closeRuntimeSnapshot(
        snapshot: Nip46RuntimeSnapshot,
    ): Promise<void> {
        // Before nostr-tools 2.25.3, BunkerSigner.close() does not reject its outstanding RPC promises.
        snapshot.signerAdapter?.cancelPendingRequests();
        if (snapshot.bunkerSigner) {
            try {
                await snapshot.bunkerSigner.close();
            } catch {
                // noop
            }
        }

        snapshot.pool?.destroy();
    }

    /**
     * Closes a replaced connection once its open requests are answered, or
     * after a while. That is short for one that was replaced because it may be
     * dead. With a `successor`, it was good, and new requests go there.
     */
    private async retireRuntimeSnapshot(
        snapshot: Nip46RuntimeSnapshot,
        successor?: Nip46SignerAdapter,
    ): Promise<void> {
        const { signerAdapter } = snapshot;
        const drained = successor ? signerAdapter?.handOver(successor) : signerAdapter?.retire();
        if (!signerAdapter?.hasPendingRequests) {
            await this.closeRuntimeSnapshot(snapshot);
            return;
        }

        let closing: Promise<void> | null = null;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const close = (): Promise<void> => {
            if (!closing) {
                clearTimeout(timer);
                this.retiredRuntimeClosers.delete(close);
                closing = this.closeRuntimeSnapshot(snapshot);
            }
            return closing;
        };
        this.retiredRuntimeClosers.add(close);
        timer = setTimeout(() => {
            void close().catch(() => {
                this.logger.warn('[NIP-46] retired runtime cleanup failed');
            });
        }, successor ? NIP46_HANDED_OVER_TIMEOUT_MS : NIP46_RETIRED_RUNTIME_TIMEOUT_MS);
        void drained?.then(close).catch(() => {
            this.logger.warn('[NIP-46] retired runtime cleanup failed');
        });
    }

    private isCurrentSession(
        identity: Nip46SessionIdentity,
        expectedPubkey: string = identity.userPubkey,
    ): boolean {
        return this.currentSession !== null
            && expectedPubkey === identity.userPubkey
            && this.currentSession.userPubkey === identity.userPubkey
            && this.currentSession.remoteSignerPubkey === identity.remoteSignerPubkey
            && this.currentSession.clientSecretKeyHex === identity.clientSecretKeyHex;
    }

    private getRuntimeSignerForSession(
        expectedPubkey: string,
    ): Nip46SignerAdapter | null {
        if (
            !this.currentSession
            || this.currentSession.userPubkey !== expectedPubkey
            || this.userPubkey !== expectedPubkey
            || !this.bunkerSigner
            || !this.signerAdapter
        ) {
            return null;
        }

        return this.signerAdapter;
    }

    private async rebuildConnection(): Promise<boolean> {
        if (!this.currentSession) {
            return false;
        }

        const session: Nip46SessionData = {
            ...this.currentSession,
            relays: [...this.currentSession.relays],
        };
        const runtime = this.snapshotRuntime();
        const binding = this.persistenceBinding
            ? { ...this.persistenceBinding }
            : null;
        const sessionEpoch = this.sessionEpoch;
        let candidatePool: Nip46RelayPool | null = null;
        let candidateBunkerSigner: BunkerSigner | null = null;
        const startedAt = Date.now();

        const closeCandidateResources = async (): Promise<void> => {
            if (candidateBunkerSigner) {
                try {
                    await candidateBunkerSigner.close();
                } catch {
                    // noop
                }
                candidateBunkerSigner = null;
            }

            candidatePool?.destroy();
            candidatePool = null;
        };

        const failCandidate = async (): Promise<boolean> => {
            await closeCandidateResources();

            if (
                sessionEpoch !== this.sessionEpoch
                || !this.isCurrentSessionSnapshot(session)
                || !this.isCurrentRuntime(runtime)
            ) {
                return false;
            }

            const detachedRuntime = this.detachRuntimeIfCurrent(runtime);
            if (detachedRuntime) {
                await this.closeRuntimeSnapshot(detachedRuntime);
            }

            return false;
        };

        try {
            const clientSecretKey = hexToBytes(session.clientSecretKeyHex);
            const supportedRelays = sanitizeNip46NostrConnectRelays(session.relays);
            const { pool } = await createConnectedPoolReadyOnFirstReachable(
                this.transport,
                supportedRelays,
            );
            candidatePool = pool;
            const { signer: bunkerSigner, authChallenge } = createBunkerSigner(clientSecretKey, {
                pubkey: session.remoteSignerPubkey,
                relays: supportedRelays,
                secret: null,
            }, pool);
            candidateBunkerSigner = bunkerSigner;
            const candidateSignerAdapter = createNip46SignerAdapter(
                candidateBunkerSigner,
                session.userPubkey,
                this.logger,
            );

            const liveUserPubkey = await readSessionLiveNip46UserPubkey(
                this.logger,
                candidateBunkerSigner,
                authChallenge,
                session.remoteSignerPubkey,
                this.clientMetadata,
                this.perms,
            );
            if (liveUserPubkey !== session.userPubkey) {
                throw new Nip46Error('identity_mismatch', NIP46_LIVE_IDENTITY_MISMATCH_MESSAGE);
            }

            const nextSession: Nip46SessionData = {
                ...session,
                relays: supportedRelays,
            };

            // The epoch is checked as well as the snapshots: restoring the
            // same account again makes every snapshot match an obsolete
            // candidate, which must not replace the verification in progress.
            if (
                sessionEpoch !== this.sessionEpoch
                || !this.isCurrentSessionSnapshot(session)
                || !this.isCurrentRuntime(runtime)
                || !this.isCurrentPersistenceBinding(binding)
            ) {
                return await failCandidate();
            }

            this.updateSavedSession(nextSession);

            this.adoptRuntime({
                pool: candidatePool,
                clientSecretKeyHex: session.clientSecretKeyHex,
                userPubkey: session.userPubkey,
                bunkerSigner: candidateBunkerSigner,
                signerAdapter: candidateSignerAdapter,
            }, nextSession);
            candidatePool = null;
            candidateBunkerSigner = null;
            this.askForRelays();
            await this.retireRuntimeSnapshot(runtime);
            logNip46PhaseDuration(this.logger, 'rebuild', startedAt, 'success');
            this.logger.debug('[NIP-46] rebuildConnection: pool + BunkerSigner rebuilt');
            return true;
        } catch (error) {
            logNip46PhaseDuration(this.logger, 'rebuild', startedAt, 'failure');
            await failCandidate();
            this.logger.warn('[NIP-46] rebuildConnection candidate verification failed');
            if (
                error instanceof Error
                && error.message === NIP46_LIVE_IDENTITY_MISMATCH_MESSAGE
                && sessionEpoch === this.sessionEpoch
                && this.isCurrentSessionSnapshot(session)
            ) {
                this.notifyIdentityMismatch(session.userPubkey);
            }
            return false;
        }
    }

    /**
     * NIP-46 leaves the relays to the remote signer, and has the client ask for
     * them when it connects. A nostrconnect login does so before it is done,
     * since its first relays are the client's. Any other connection works
     * already, so this happens beside it, once for each login or restore:
     * nothing waits for it, and nothing fails by it.
     */
    private askForRelays(): void {
        if (this.relaysAsked) return;
        this.relaysAsked = true;
        void this.moveToSignerRelays().catch(() => {
            this.logger.debug('[NIP-46] the relays stay as they are');
        });
    }

    /** Moves the session to the relays its remote signer names, once the signer has answered there. */
    private async moveToSignerRelays(): Promise<void> {
        const runtime = this.snapshotRuntime();
        const session = this.currentSession;
        const epoch = this.sessionEpoch;
        if (!runtime.bunkerSigner || !session) return;

        const { kind, finalRelays, sessionRelayResolution } = await resolveNostrConnectRelayResolution(
            this.logger,
            runtime.bunkerSigner,
            session.relays,
        );
        const isSame = finalRelays.length === session.relays.length
            && finalRelays.every((relay) => session.relays.includes(relay));
        if (kind !== 'signer-negotiated' || isSame || epoch !== this.sessionEpoch) return;

        const { pool } = await createConnectedPoolReadyOnFirstReachable(
            this.transport,
            finalRelays,
            NEGOTIATED_FINAL_RELAY_CONNECTION_LOG_MESSAGES,
        );
        let bunkerSigner: BunkerSigner | null = null;
        let adopted = false;
        try {
            if (epoch !== this.sessionEpoch) return;
            const candidate = createBunkerSigner(hexToBytes(session.clientSecretKeyHex), {
                pubkey: session.remoteSignerPubkey,
                relays: finalRelays,
                secret: null,
            }, pool);
            bunkerSigner = candidate.signer;
            const userPubkey = await readLiveNip46UserPubkey(this.logger, bunkerSigner, candidate.authChallenge);
            // The login waits for its own save, which a newer one would drop.
            await this.saving;
            // A reconnect under way decides by itself, and would be dropped by this.
            if (userPubkey !== session.userPubkey || epoch !== this.sessionEpoch || this.operationPromise) return;

            const signerAdapter = createNip46SignerAdapter(bunkerSigner, userPubkey, this.logger);
            const nextSession: Nip46SessionData = {
                ...session,
                relays: finalRelays,
                relayResolution: sessionRelayResolution,
            };
            this.updateSavedSession(nextSession);
            this.adoptRuntime({
                pool,
                clientSecretKeyHex: session.clientSecretKeyHex,
                userPubkey,
                bunkerSigner,
                signerAdapter,
            }, nextSession);
            adopted = true;
            this.logger.debug('[NIP-46] moved to the relays of the remote signer');
            await this.retireRuntimeSnapshot(runtime, signerAdapter);
        } finally {
            if (!adopted) {
                await closeNostrConnectTemporarySigner(bunkerSigner);
                pool.destroy();
            }
        }
    }

    private notifyIdentityMismatch(userPubkey: string): void {
        const handler = this.identityMismatchHandler;
        if (!handler) {
            return;
        }

        this.logger.warn('[NIP-46] saved session identity mismatch', {
            reason: 'identity-mismatch' satisfies Nip46LogFailureReason,
        });
        void (async () => {
            try {
                await handler(userPubkey);
            } catch {
                this.logger.error('[NIP-46] identity mismatch handler failed', {
                    reason: 'unexpected' satisfies Nip46LogFailureReason,
                });
            }
        })();
    }

    /**
     * Registers the owner to notify when the signer of the current session
     * reports a different user than the one the session was saved for.
     */
    setIdentityMismatchHandler(
        handler: ((userPubkey: string) => void | Promise<void>) | null,
    ): void {
        this.identityMismatchHandler = handler;
    }

    private async runOperation(
        task: () => Promise<boolean>,
    ): Promise<boolean> {
        const promise = (async () => await task())();
        this.operationPromise = promise;

        try {
            return await promise;
        } finally {
            if (this.operationPromise === promise) {
                this.operationPromise = null;
            }
        }
    }

    bindSessionPersistence(storage: Storage, pubkeyHex?: string): void {
        this.persistenceBinding = {
            storage,
            pubkeyHex,
        };
    }

    hasRecoverableSession(): boolean {
        return this.currentSession !== null;
    }

    /** Whether the session this service holds (saved or live) belongs to the account. */
    hasSessionFor(pubkeyHex: string): boolean {
        return this.currentSession?.userPubkey === pubkeyHex || this.userPubkey === pubkeyHex;
    }

    async connect(
        bunkerUrl: string,
        timeoutMs: number = 30000,
        { claim }: Nip46LoginOptions = {},
    ): Promise<string> {
        this.logger.debug('[NIP-46] bunker connect parsing', {
            stage: 'start',
        });
        // Anything else, parseBunkerInput would look up on the web as a NIP-05 name.
        const bp = bunkerUrl.startsWith('bunker://') ? await parseBunkerInput(bunkerUrl) : null;
        if (!bp) {
            throw new Nip46Error('invalid_bunker_url', NIP46_ERROR_MESSAGES.invalidBunkerUrl);
        }
        this.logger.debug('[NIP-46] bunker connect input parsed', {
            stage: 'parsed',
            relays: bp.relays.length,
        });

        if (bp.relays.length === 0) {
            throw new Nip46Error('bunker_url_no_relays', NIP46_ERROR_MESSAGES.bunkerUrlNoRelays);
        }

        const change = ++this.changesStarted;
        const startedAt = Date.now();
        let candidatePool: Nip46RelayPool | null = null;
        let candidateBunkerSigner: BunkerSigner | null = null;

        const closeCandidateResources = async (): Promise<void> => {
            if (candidateBunkerSigner) {
                try {
                    await candidateBunkerSigner.close();
                } catch {
                    // noop
                }
                candidateBunkerSigner = null;
            }

            candidatePool?.destroy();
            candidatePool = null;
        };

        try {
            const supportedRelays = sanitizeNip46NostrConnectRelays(bp.relays);
            const { pool } = await createConnectedPoolReadyOnFirstReachable(
                this.transport,
                supportedRelays,
            );
            candidatePool = pool;
            const bunkerPointer = {
                ...bp,
                relays: supportedRelays,
            };
            const clientSecretKey = generateSecretKey();
            const clientSecretKeyHex = bytesToHex(clientSecretKey);
            const { signer: bunkerSigner, authChallenge } = createBunkerSigner(clientSecretKey, bunkerPointer, pool);
            candidateBunkerSigner = bunkerSigner;

            const originalSecret = bunkerPointer.secret || '';
            const normalizedSecret = originalSecret.includes(' ')
                ? originalSecret.replace(/ /g, '+')
                : originalSecret;
            const secretCandidates = normalizedSecret === originalSecret
                ? [originalSecret]
                : [originalSecret, normalizedSecret];
            const connectParamCandidates = secretCandidates.flatMap((secret) => [
                [
                    bunkerPointer.pubkey,
                    secret,
                    this.perms,
                    JSON.stringify(this.clientMetadata),
                ],
                [bunkerPointer.pubkey, secret, this.perms],
                [bunkerPointer.pubkey, secret],
            ]);

            let connectError: unknown = null;
            let resolvedUserPubkey: string | null = null;
            for (const params of connectParamCandidates) {
                let connectSucceeded = false;
                try {
                    await withTimeout(
                        Promise.race([
                            candidateBunkerSigner.sendRequest('connect', params),
                            authChallenge.promise,
                        ]),
                        timeoutMs,
                        NIP46_ERROR_MESSAGES.bunkerNoResponse,
                    );
                    connectSucceeded = true;

                    try {
                        resolvedUserPubkey = await readNip46UserPubkeyAfterConnect(
                            this.logger,
                            candidateBunkerSigner,
                            authChallenge,
                        );
                        connectError = null;
                    } catch (error) {
                        // A signer that refuses get_public_key may still sign; read the key from a kind 1
                        // probe, but only when the client asked for kind 1 signing (or any kind).
                        if (
                            isNoPermissionError(error)
                            && (this.permissions.includes('sign_event:1') || this.permissions.includes('sign_event'))
                        ) {
                            const signedProbe = await withTimeout(
                                Promise.race([
                                    candidateBunkerSigner.signEvent({
                                        kind: 1,
                                        content: '',
                                        tags: [],
                                        created_at: Math.floor(Date.now() / 1000),
                                    }),
                                    authChallenge.promise,
                                ]),
                                timeoutMs,
                                NIP46_ERROR_MESSAGES.signEventFallbackTimeout,
                            ) as { pubkey?: unknown };

                            if (!isValidNip46UserPubkey(signedProbe.pubkey)) {
                                throw new Nip46Error('identity_invalid', NIP46_LIVE_IDENTITY_INVALID_MESSAGE);
                            }
                            resolvedUserPubkey = signedProbe.pubkey;
                            connectError = null;
                        } else {
                            connectError = error;
                        }
                    }

                    // connect request already succeeded; re-sending connect can consume one-time secrets.
                    break;
                } catch (error) {
                    connectError = error;
                    // A signer that does not answer will not answer another
                    // parameter form either; each would cost a full timeout.
                    if (connectSucceeded || (error instanceof Nip46Error && error.code === 'timeout')) {
                        break;
                    }
                }
            }

            if (connectError || !resolvedUserPubkey) {
                throw connectError ?? new Nip46Error('user_pubkey_unresolved', NIP46_ERROR_MESSAGES.userPubkeyUnresolved);
            }

            const candidateSignerAdapter = createNip46SignerAdapter(
                candidateBunkerSigner,
                resolvedUserPubkey,
                this.logger,
            );
            if (claim && !claim(resolvedUserPubkey)) {
                throw new Nip46Error('cancelled', NIP46_ERROR_MESSAGES.nostrConnectCancelled);
            }
            const closingPreviousRuntime = this.replaceRuntime({
                pool: candidatePool,
                clientSecretKeyHex,
                userPubkey: resolvedUserPubkey,
                bunkerSigner: candidateBunkerSigner,
                signerAdapter: candidateSignerAdapter,
            }, {
                clientSecretKeyHex,
                remoteSignerPubkey: bunkerPointer.pubkey,
                relays: [...supportedRelays],
                userPubkey: resolvedUserPubkey,
            }, change, true);
            candidatePool = null;
            candidateBunkerSigner = null;
            this.askForRelays();
            await closingPreviousRuntime;
            logNip46PhaseDuration(this.logger, 'bunker-connect', startedAt, 'success');
            return resolvedUserPubkey;
        } catch (error) {
            logNip46PhaseDuration(this.logger, 'bunker-connect', startedAt, 'failure');
            await closeCandidateResources();
            throw error;
        }
    }

    async startNostrConnect(
        relays: string[],
        timeoutMs: number = NIP46_NOSTRCONNECT_TIMEOUT_MS,
        { claim }: Nip46LoginOptions = {},
    ): Promise<Nip46PendingNostrConnectSession> {
        const sanitizedRelays = sanitizeNip46NostrConnectRelays(relays);
        if (sanitizedRelays.length === 0) {
            throw new Nip46Error('nostrconnect_relay_required', NIP46_ERROR_MESSAGES.nostrConnectRelayRequired);
        }

        const change = ++this.changesStarted;
        const clientSecretKey = generateSecretKey();
        const clientSecretKeyHex = bytesToHex(clientSecretKey);
        const clientPubkey = getPublicKey(clientSecretKey);
        const sharedSecret = bytesToHex(generateSecretKey());
        let connectionUri = createNostrConnectURI({
            clientPubkey,
            relays: sanitizedRelays,
            secret: sharedSecret,
            perms: [...this.permissions],
            ...this.clientMetadata,
        });

        let handshakeClosed = false;
        let settled = false;
        let handshakeAccepted = false;
        let handshakeSubscription: { close: () => void } | null = null;
        let interimSigner: BunkerSigner | null = null;
        let negotiatedSigner: BunkerSigner | null = null;
        let fallbackSigner: BunkerSigner | null = null;
        let pendingPool: Nip46RelayPool | null = null;
        /** The connections to the signer's own relays, until they are checked and become the `pendingPool`. */
        let negotiatedPool: Nip46RelayPool | null = null;
        let connectedRelays: string[] = [];
        let readinessRetryDelayTimer: ReturnType<typeof setTimeout> | null = null;
        let rejectReadinessRetryDelay: ((reason?: unknown) => void) | null = null;
        /** Ends the wait for a remote signer; from then on, each step has its own limit. */
        let handshakeTimer: ReturnType<typeof setTimeout> | null = null;
        let handshakeSubscribedAt: number | null = null;
        let handshakeAcceptedAt: number | null = null;

        const createNostrConnectCancellationError = (): Error =>
            new Nip46Error('cancelled', NIP46_ERROR_MESSAGES.nostrConnectCancelled);

        const stopHandshakeTimer = (): void => {
            if (handshakeTimer !== null) clearTimeout(handshakeTimer);
            handshakeTimer = null;
        };

        const closeHandshakeResources = async (): Promise<void> => {
            if (handshakeClosed) {
                return;
            }

            handshakeClosed = true;
            stopHandshakeTimer();
            handshakeSubscription?.close();
            handshakeSubscription = null;
            negotiatedPool?.destroy();
            negotiatedPool = null;

            if (readinessRetryDelayTimer) {
                clearTimeout(readinessRetryDelayTimer);
                readinessRetryDelayTimer = null;
            }
            if (rejectReadinessRetryDelay) {
                const rejectDelay = rejectReadinessRetryDelay;
                rejectReadinessRetryDelay = null;
                rejectDelay(createNostrConnectCancellationError());
            }

            await closeNostrConnectTemporarySigner(interimSigner);
            interimSigner = null;

            await closeNostrConnectTemporarySigner(negotiatedSigner);
            negotiatedSigner = null;

            await closeNostrConnectTemporarySigner(fallbackSigner);
            fallbackSigner = null;

            pendingPool?.destroy();
            pendingPool = null;
        };

        let resolveCompletion:
            | ((value: string | PromiseLike<string>) => void)
            | null = null;
        let rejectCompletion: ((reason?: unknown) => void) | null = null;
        let resolveReady: (() => void) | null = null;
        let rejectReady: ((reason?: unknown) => void) | null = null;
        let resolveHandshakeStarted: (() => void) | null = null;
        let rejectHandshakeStarted: ((reason?: unknown) => void) | null = null;
        let readySettled = false;
        let handshakeStartedSettled = false;

        const ensurePendingActive = (): void => {
            if (settled) {
                throw createNostrConnectCancellationError();
            }
        };

        /** Whether the event brings the URI's secret back. One that cannot be read does not. */
        const isHandshakeAnswer = (event: { content: string; pubkey: string }): boolean => {
            try {
                const response = JSON.parse(nip44.decrypt(
                    event.content,
                    nip44.getConversationKey(clientSecretKey, event.pubkey),
                )) as { result?: unknown } | null;
                return response?.result === sharedSecret;
            } catch {
                return false;
            }
        };

        const waitForReadinessRetryDelay = async (): Promise<void> => {
            ensurePendingActive();

            await new Promise<void>((resolve, reject) => {
                rejectReadinessRetryDelay = reject;
                readinessRetryDelayTimer = setTimeout(() => {
                    readinessRetryDelayTimer = null;
                    rejectReadinessRetryDelay = null;
                    resolve();
                }, NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS);
            });
        };

        const establishReadyRelaySigner = async (
            remoteSignerPubkey: string,
            pool: Nip46RelayPool,
        ): Promise<{ signer: BunkerSigner; userPubkey: string }> => {
            const readinessDeadline =
                Date.now() + NIP46_INITIAL_READINESS_RETRY_WINDOW_MS;

            while (true) {
                ensurePendingActive();

                const attemptCandidate = createNostrConnectBunkerSigner(
                    clientSecretKey,
                    remoteSignerPubkey,
                    connectedRelays,
                    sharedSecret,
                    pool,
                );
                const attemptSigner = attemptCandidate.signer;
                interimSigner = attemptSigner;

                try {
                    const userPubkey = await getNostrConnectPublicKeyWithTimeout(
                        this.logger,
                        attemptSigner,
                        attemptCandidate.authChallenge,
                        NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS,
                    );
                    ensurePendingActive();
                    return { signer: attemptSigner, userPubkey };
                } catch (error) {
                    if (interimSigner === attemptSigner) {
                        interimSigner = null;
                    }
                    await closeNostrConnectTemporarySigner(attemptSigner);

                    if (settled) {
                        throw createNostrConnectCancellationError();
                    }

                    if (!isNostrConnectPublicKeyTimeoutError(error)) {
                        throw error;
                    }

                    const timeoutError = error instanceof Error
                        ? error
                        : new Error(String(error));

                    if (
                        Date.now()
                        + NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS
                        + NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS
                        > readinessDeadline
                    ) {
                        throw timeoutError;
                    }

                    this.logger.debug(
                        '[NIP-46] get_public_key readiness timed out; retrying on initial ready relay',
                    );
                    await waitForReadinessRetryDelay();
                }
            }
        };

        const establishNegotiatedFinalRelaySigner = async (
            remoteSignerPubkey: string,
            expectedUserPubkey: string,
            finalRelayCandidates: string[],
        ): Promise<{
            pool: Nip46RelayPool;
            signer: BunkerSigner;
            userPubkey: string;
        }> => {
            const containsLoopbackFinalRelay = finalRelayCandidates.some((relay) =>
                isLoopbackRelayUrl(relay),
            );
            let finalConnection: {
                pool: Nip46RelayPool;
                connectedRelays: string[];
            } | null = null;
            let finalSignerCandidate: BunkerSigner | null = null;

            try {
                finalConnection = await createConnectedPoolReadyOnFirstReachable(
                    this.transport,
                    finalRelayCandidates,
                    NEGOTIATED_FINAL_RELAY_CONNECTION_LOG_MESSAGES,
                );
                ensurePendingActive();
                negotiatedPool = finalConnection.pool;
            } catch (error) {
                if (settled) {
                    finalConnection?.pool.destroy();
                    throw createNostrConnectCancellationError();
                }

                if (containsLoopbackFinalRelay) {
                    throw new Nip46Error('final_local_relay_unreachable', NIP46_FINAL_LOCAL_RELAY_UNREACHABLE_MESSAGE);
                }

                throw error;
            }

            const readinessDeadline =
                Date.now() + NIP46_INITIAL_READINESS_RETRY_WINDOW_MS;

            while (true) {
                try {
                    const finalCandidate = createNostrConnectBunkerSigner(
                        clientSecretKey,
                        remoteSignerPubkey,
                        finalRelayCandidates,
                        sharedSecret,
                        finalConnection.pool,
                    );
                    finalSignerCandidate = finalCandidate.signer;

                    const verifiedUserPubkey = await getNostrConnectPublicKeyWithTimeout(
                        this.logger,
                        finalSignerCandidate,
                        finalCandidate.authChallenge,
                    );
                    ensurePendingActive();

                    if (verifiedUserPubkey !== expectedUserPubkey) {
                        this.logger.warn(
                            '[NIP-46] negotiated final relay identity mismatch',
                            {
                                reason: 'identity-mismatch' satisfies Nip46LogFailureReason,
                            },
                        );
                        throw new Nip46Error('final_relay_verification_failed', NIP46_FINAL_RELAY_VERIFICATION_FAILED_MESSAGE);
                    }

                    return {
                        pool: finalConnection.pool,
                        signer: finalSignerCandidate,
                        userPubkey: verifiedUserPubkey,
                    };
                } catch (error) {
                    if (settled) {
                        await closeNostrConnectTemporarySigner(finalSignerCandidate);
                        throw createNostrConnectCancellationError();
                    }

                    this.logger.warn('[NIP-46] negotiated final relay verification failed', {
                        reason: 'relay-negotiation-invalid' satisfies Nip46LogFailureReason,
                    });

                    await closeNostrConnectTemporarySigner(finalSignerCandidate);
                    finalSignerCandidate = null;

                    if (!isNostrConnectPublicKeyTimeoutError(error)) {
                        finalConnection.pool.destroy();
                        throw new Nip46Error('final_relay_verification_failed', NIP46_FINAL_RELAY_VERIFICATION_FAILED_MESSAGE);
                    }

                    if (
                        Date.now()
                        + NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS
                        + NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS
                        > readinessDeadline
                    ) {
                        finalConnection.pool.destroy();
                        throw new Nip46Error('final_relay_verification_failed', NIP46_FINAL_RELAY_VERIFICATION_FAILED_MESSAGE);
                    }

                    this.logger.debug(
                        '[NIP-46] negotiated final relay readiness timed out; retrying',
                    );
                    await waitForReadinessRetryDelay();
                }
            }
        };

        const completion = new Promise<string>((resolve, reject) => {
            resolveCompletion = resolve;
            rejectCompletion = reject;
        });
        const ready = new Promise<void>((resolve, reject) => {
            resolveReady = resolve;
            rejectReady = reject;
        });

        const settleReadySuccess = (): void => {
            if (readySettled) {
                return;
            }

            readySettled = true;
            resolveReady?.();
            resolveReady = null;
            rejectReady = null;
        };

        const settleReadyFailure = (reason: unknown): void => {
            if (readySettled) {
                return;
            }

            readySettled = true;
            rejectReady?.(reason);
            resolveReady = null;
            rejectReady = null;
        };

        const settleHandshakeStartedSuccess = (): void => {
            if (handshakeStartedSettled) {
                return;
            }

            handshakeStartedSettled = true;
            resolveHandshakeStarted?.();
            resolveHandshakeStarted = null;
            rejectHandshakeStarted = null;
        };

        const settleHandshakeStartedFailure = (reason: unknown): void => {
            if (handshakeStartedSettled) {
                return;
            }

            handshakeStartedSettled = true;
            rejectHandshakeStarted?.(reason);
            resolveHandshakeStarted = null;
            rejectHandshakeStarted = null;
        };

        const handshakeStarted = new Promise<void>((resolve, reject) => {
            resolveHandshakeStarted = resolve;
            rejectHandshakeStarted = reject;
        });

        const pendingSession: Nip46PendingNostrConnectSession = {
            get connectionUri() {
                return connectionUri;
            },
            ready,
            handshakeStarted,
            completion,
            cancel: async () => {
                if (settled) {
                    return;
                }

                settled = true;
                await closeHandshakeResources();
                const cancellationError = createNostrConnectCancellationError();
                settleReadyFailure(cancellationError);
                settleHandshakeStartedFailure(cancellationError);
                rejectCompletion?.(cancellationError);
            },
        };

        /** No remote signer answered in time, or the relays are gone. */
        const failWithTimeout = async (): Promise<void> => {
            if (settled || handshakeAccepted) return;
            settled = true;
            await closeHandshakeResources();
            const timeoutError = new Nip46Error('nostrconnect_timeout', NIP46_ERROR_MESSAGES.nostrConnectTimeout);
            settleHandshakeStartedFailure(timeoutError);
            rejectCompletion?.(timeoutError);
        };

        void ready.catch(() => undefined);
        void handshakeStarted.catch(() => undefined);
        void completion.catch(() => undefined);

        void (async () => {
            try {
                const initialConnection = await createConnectedPoolReadyOnFirstReachable(
                    this.transport,
                    sanitizedRelays,
                    FIRST_REACHABLE_RELAY_CONNECTION_LOG_MESSAGES,
                    NIP46_INITIAL_RELAY_COLLECTION_WINDOW_MS,
                );
                if (settled) {
                    initialConnection.pool.destroy();
                    return;
                }

                pendingPool = initialConnection.pool;
                connectedRelays = [...initialConnection.connectedRelays];
                connectionUri = createNostrConnectURI({
                    clientPubkey,
                    relays: connectedRelays,
                    secret: sharedSecret,
                    perms: [...this.permissions],
                    ...this.clientMetadata,
                });

                if (settled) {
                    const cancellationError = createNostrConnectCancellationError();
                    await closeHandshakeResources();
                    settleReadyFailure(cancellationError);
                    const rejectCurrentCompletion = rejectCompletion as
                        | ((reason?: unknown) => void)
                        | null;
                    if (rejectCurrentCompletion) {
                        rejectCurrentCompletion(cancellationError);
                    }
                    return;
                }

                handshakeSubscribedAt = Date.now();
                handshakeSubscription = pendingPool.subscribe(
                    connectedRelays,
                    {
                        kinds: [kinds.NostrConnect],
                        '#p': [clientPubkey],
                        limit: 0,
                    },
                    {
                        oneose: () => {
                            this.logger.debug('[NIP-46] EOSE received on handshake subscription; subscription remains open awaiting signer response');
                        },
                        onevent: async (event: { id?: string; content: string; pubkey: string }) => {
                            this.logger.debug('[NIP-46] handshake response received', {
                                stage: 'response-received',
                            });

                            if (settled || handshakeAccepted) {
                                this.logger.debug('[NIP-46] EVENT ignored: already settled');
                                return;
                            }

                            // NIP-46: the answer brings back the secret of the URI. Others are skipped.
                            if (!isHandshakeAnswer(event)) {
                                this.logger.debug('[NIP-46] handshake response rejected', {
                                    stage: 'response-rejected',
                                    reason: 'unexpected' satisfies Nip46LogFailureReason,
                                });
                                return;
                            }

                            stopHandshakeTimer();
                            settleHandshakeStartedSuccess();

                            try {
                                this.logger.debug('[NIP-46] handshake accepted', {
                                    stage: 'accepted',
                                });
                                handshakeAccepted = true;
                                handshakeAcceptedAt = Date.now();
                                if (handshakeSubscribedAt !== null) {
                                    logNip46PhaseDuration(
                                        this.logger,
                                        'handshake-wait',
                                        handshakeSubscribedAt,
                                        'success',
                                    );
                                }
                                handshakeSubscription?.close();
                                handshakeSubscription = null;

                                const activePool = pendingPool;
                                if (!activePool) {
                                    throw new Nip46Error('handshake_pool_unavailable', NIP46_ERROR_MESSAGES.handshakePoolUnavailable);
                                }

                                const readiness = await establishReadyRelaySigner(
                                    event.pubkey,
                                    activePool,
                                );
                                interimSigner = readiness.signer;
                                let resolvedUserPubkey = readiness.userPubkey;

                                const relayResolution = await resolveNostrConnectRelayResolution(
                                    this.logger,
                                    interimSigner,
                                    connectedRelays,
                                );
                                ensurePendingActive();
                                let finalRelays = relayResolution.finalRelays;
                                let finalSessionRelays = [...finalRelays];

                                let finalPool = pendingPool;
                                let finalSigner = interimSigner;

                                if (relayResolution.kind === 'signer-negotiated') {
                                    const previousPool = pendingPool;
                                    const negotiatedFinalRelay =
                                        await establishNegotiatedFinalRelaySigner(
                                            event.pubkey,
                                            resolvedUserPubkey,
                                            finalRelays,
                                        );

                                    finalPool = negotiatedFinalRelay.pool;
                                    pendingPool = finalPool;
                                    negotiatedPool = null;
                                    finalSigner = negotiatedFinalRelay.signer;
                                    negotiatedSigner = finalSigner;
                                    resolvedUserPubkey =
                                        negotiatedFinalRelay.userPubkey;
                                    finalSessionRelays = [...finalRelays];

                                    await closeNostrConnectTemporarySigner(interimSigner);
                                    interimSigner = null;
                                    if (previousPool && previousPool !== finalPool) {
                                        previousPool.destroy();
                                    }
                                }

                                if (
                                    relayResolution.kind ===
                                    'client-initial-unconfirmed'
                                ) {
                                    const fallbackPool = finalPool;
                                    if (!fallbackPool) {
                                        throw new Nip46Error(
                                            'handshake_pool_unavailable',
                                            NIP46_ERROR_MESSAGES.handshakePoolUnavailable,
                                        );
                                    }

                                    this.logger.debug(
                                        '[NIP-46] switch_relays timed out; verifying signer on initial ready relay',
                                    );
                                    await closeNostrConnectTemporarySigner(interimSigner);
                                    interimSigner = null;
                                    ensurePendingActive();

                                    const fallbackCandidate = createNostrConnectBunkerSigner(
                                        clientSecretKey,
                                        event.pubkey,
                                        finalRelays,
                                        sharedSecret,
                                        fallbackPool,
                                    );
                                    fallbackSigner = fallbackCandidate.signer;
                                    finalSigner = fallbackSigner;
                                    resolvedUserPubkey = await getNostrConnectPublicKeyWithTimeout(
                                        this.logger,
                                        finalSigner,
                                        fallbackCandidate.authChallenge,
                                    );
                                    ensurePendingActive();
                                    if (resolvedUserPubkey !== readiness.userPubkey) {
                                        throw new Nip46Error(
                                            'final_relay_verification_failed',
                                            NIP46_FINAL_RELAY_VERIFICATION_FAILED_MESSAGE,
                                        );
                                    }
                                    finalSessionRelays = [...finalRelays];
                                }

                                ensurePendingActive();

                                if (claim && !claim(resolvedUserPubkey)) {
                                    throw createNostrConnectCancellationError();
                                }
                                // From here on a cancel comes too late: the connection is the service's.
                                settled = true;
                                const closingPreviousRuntime = this.replaceRuntime({
                                    pool: finalPool,
                                    clientSecretKeyHex,
                                    userPubkey: resolvedUserPubkey,
                                    bunkerSigner: finalSigner,
                                    signerAdapter: createNip46SignerAdapter(
                                        finalSigner,
                                        resolvedUserPubkey,
                                        this.logger,
                                    ),
                                }, {
                                    clientSecretKeyHex,
                                    remoteSignerPubkey: event.pubkey,
                                    relays: [...finalSessionRelays],
                                    userPubkey: resolvedUserPubkey,
                                    relayResolution:
                                        relayResolution.sessionRelayResolution,
                                }, change, true);
                                this.relaysAsked = true;
                                await closingPreviousRuntime;
                                // The adopted signer is owned by the service now; keep it out of cleanup.
                                if (finalSigner === fallbackSigner) {
                                    fallbackSigner = null;
                                }
                                if (finalSigner === negotiatedSigner) {
                                    negotiatedSigner = null;
                                }
                                if (finalSigner === interimSigner) {
                                    interimSigner = null;
                                }

                                if (handshakeAcceptedAt !== null) {
                                    logNip46PhaseDuration(
                                        this.logger,
                                        'post-handshake',
                                        handshakeAcceptedAt,
                                        'success',
                                    );
                                }
                                this.logger.debug('[NIP-46] auth completed after identity verification');
                                resolveCompletion?.(resolvedUserPubkey);
                            } catch (error) {
                                if (settled) {
                                    await closeHandshakeResources();
                                    return;
                                }

                                if (handshakeAcceptedAt !== null) {
                                    logNip46PhaseDuration(
                                        this.logger,
                                        'post-handshake',
                                        handshakeAcceptedAt,
                                        'failure',
                                    );
                                }
                                this.logger.debug('[NIP-46] Nostr Connect candidate verification failed');
                                settled = true;
                                await closeHandshakeResources();
                                rejectCompletion?.(error);
                            }
                        },
                        onclose: async () => {
                            this.logger.debug('[NIP-46] handshake subscription closed', {
                                stage: 'closed',
                            });
                            await failWithTimeout();
                        },
                        maxWait: timeoutMs,
                    },
                );
                // `maxWait` ends no subscription; it is the time to connect and for the stored events.
                if (!settled && !handshakeAccepted) {
                    handshakeTimer = setTimeout(() => { void failWithTimeout(); }, timeoutMs);
                }
                settleReadySuccess();
            } catch (error) {
                if (settled) {
                    return;
                }

                settled = true;
                await closeHandshakeResources();
                settleReadyFailure(error);
                settleHandshakeStartedFailure(error);
                const rejectCurrentCompletion = rejectCompletion as
                    | ((reason?: unknown) => void)
                    | null;
                if (rejectCurrentCompletion) {
                    rejectCurrentCompletion(error);
                }
            }
        })();

        return pendingSession;
    }

    /** Ends with `cancelled` when another login, restore or `disconnect` that started later is done first. */
    async reconnect(session: Nip46SessionData): Promise<string> {
        const change = ++this.changesStarted;
        const sessionSnapshot: Nip46SessionData = {
            ...session,
            relays: [...session.relays],
        };
        let candidatePool: Nip46RelayPool | null = null;
        let candidateBunkerSigner: BunkerSigner | null = null;
        const startedAt = Date.now();

        const closeCandidateResources = async (): Promise<void> => {
            if (candidateBunkerSigner) {
                try {
                    await candidateBunkerSigner.close();
                } catch {
                    // noop
                }
                candidateBunkerSigner = null;
            }

            candidatePool?.destroy();
            candidatePool = null;
        };

        try {
            const clientSecretKey = hexToBytes(sessionSnapshot.clientSecretKeyHex);
            const supportedRelays = sanitizeNip46NostrConnectRelays(
                sessionSnapshot.relays,
            );
            const { pool } = await createConnectedPoolReadyOnFirstReachable(
                this.transport,
                supportedRelays,
            );
            candidatePool = pool;
            const bunkerPointer = {
                pubkey: sessionSnapshot.remoteSignerPubkey,
                relays: supportedRelays,
                secret: null,
            };
            const { signer: bunkerSigner, authChallenge } = createBunkerSigner(clientSecretKey, bunkerPointer, pool);
            candidateBunkerSigner = bunkerSigner;

            const liveUserPubkey = await readSessionLiveNip46UserPubkey(
                this.logger,
                candidateBunkerSigner,
                authChallenge,
                bunkerPointer.pubkey,
                this.clientMetadata,
                this.perms,
            );
            if (liveUserPubkey !== sessionSnapshot.userPubkey) {
                throw new Nip46Error('identity_mismatch', NIP46_LIVE_IDENTITY_MISMATCH_MESSAGE);
            }

            const candidateSignerAdapter = createNip46SignerAdapter(
                candidateBunkerSigner,
                sessionSnapshot.userPubkey,
                this.logger,
            );
            const nextSession: Nip46SessionData = {
                ...sessionSnapshot,
                relays: supportedRelays,
            };

            if (this.lastChange > change) {
                throw new Nip46Error('cancelled', NIP46_ERROR_MESSAGES.nostrConnectCancelled);
            }
            const closingPreviousRuntime = this.replaceRuntime({
                pool: candidatePool,
                clientSecretKeyHex: sessionSnapshot.clientSecretKeyHex,
                userPubkey: sessionSnapshot.userPubkey,
                bunkerSigner: candidateBunkerSigner,
                signerAdapter: candidateSignerAdapter,
            }, nextSession, change, false);
            candidatePool = null;
            candidateBunkerSigner = null;
            this.askForRelays();
            await closingPreviousRuntime;

            logNip46PhaseDuration(this.logger, 'reconnect', startedAt, 'success');
            this.logger.debug('[NIP-46] reconnect: session restored after live identity verification');
            return sessionSnapshot.userPubkey;
        } catch (error) {
            logNip46PhaseDuration(this.logger, 'reconnect', startedAt, 'failure');
            await closeCandidateResources();
            throw error;
        }
    }

    /**
     * Adopts a saved session without waiting for the remote signer, so startup
     * is not blocked on a round trip through it. The connection and the live
     * identity check run as the current operation: getSignerForSession() waits
     * for it and never returns a signer that has not passed that check.
     *
     * @param persistence Where the verified session is written back. It has to
     * be bound before the operation starts, because the operation rejects a
     * candidate whose binding changed while it was being verified.
     */
    async restoreSessionInBackground(
        session: Nip46SessionData,
        persistence?: { storage: Storage; pubkeyHex?: string },
        { claim }: Nip46LoginOptions = {},
    ): Promise<string> {
        const relays = sanitizeNip46NostrConnectRelays(session.relays);
        if (relays.length === 0) {
            throw createNip46RelayConnectionFailure('no reachable relays');
        }

        if (claim && !claim(session.userPubkey)) {
            throw new Nip46Error('cancelled', NIP46_ERROR_MESSAGES.nostrConnectCancelled);
        }

        // Detach the previous runtime, swap the session and start verifying in
        // one synchronous step, so no caller can observe the new session paired
        // with the previous runtime or persistence binding.
        this.lastChange = ++this.changesStarted;
        this.operationPromise = null;
        this.sessionEpoch += 1;
        const closingPreviousRuntime = this.closeRuntimeResources();
        this.setCurrentSession({ ...session, relays });
        this.relaysAsked = false;
        this.persistenceBinding = persistence ? { ...persistence } : null;

        void this.runOperation(() => this.rebuildConnection()).catch(() => {
            this.logger.warn('[NIP-46] background session restore failed', {
                reason: 'unexpected' satisfies Nip46LogFailureReason,
            });
        });
        await closingPreviousRuntime;
        return session.userPubkey;
    }

    async disconnect(): Promise<void> {
        this.lastChange = ++this.changesStarted;
        this.operationPromise = null;
        this.sessionEpoch += 1;
        this.setCurrentSession(null);
        this.persistenceBinding = null;
        await this.closeRuntimeResources();
    }

    /**
     * Tells the remote signer that the session is over (NIP-46 `logout`), over
     * a connection of its own: the session's is closed at once, and may be
     * dead. It is a hint only, so a failure is not reported, and nothing waits
     * for it. It never rejects.
     */
    async sendLogout(session: Nip46SessionData): Promise<void> {
        let pool: Nip46RelayPool | null = null;
        let bunkerSigner: BunkerSigner | null = null;
        try {
            const relays = sanitizeNip46NostrConnectRelays(session.relays);
            ({ pool } = await createConnectedPoolReadyOnFirstReachable(this.transport, relays));
            bunkerSigner = createBunkerSigner(hexToBytes(session.clientSecretKeyHex), {
                pubkey: session.remoteSignerPubkey,
                relays,
                secret: null,
            }, pool).signer;
            await withTimeout(bunkerSigner.sendRequest('logout', []), NIP46_LOGOUT_TIMEOUT_MS, 'Timed out waiting for logout response');
            this.logger.debug('[NIP-46] logout answered');
        } catch {
            this.logger.debug('[NIP-46] logout not answered');
        } finally {
            await closeNostrConnectTemporarySigner(bunkerSigner);
            pool?.destroy();
        }
    }

    isConnected(): boolean {
        return this.bunkerSigner !== null && this.userPubkey !== null;
    }

    /**
     * バックグラウンド復帰時や signer 取得時に、保存済み session から接続を再構築する。
     * 同時要求は進行中の復旧を共有し、live identity 検証に成功した候補だけを採用する。
     *
     * バックグラウンド移行時にWebSocketが切断されると、SimplePool内のリレーオブジェクトが
     * 削除され（enableReconnect=false時）、BunkerSignerの内部サブスクリプションも失われる。
     * pool.ensureRelay()で再接続してもゾンビ接続（readyState=OPENだが実際は切断済み）の
     * 可能性があるため、常にpool + BunkerSignerを完全に再構築する。
     */
    async ensureConnection(): Promise<boolean> {
        if (this.operationPromise) {
            return await this.operationPromise;
        }

        return await this.runOperation(() => this.rebuildConnection());
    }

    async getSignerForSession(
        expectedPubkey: string,
    ): Promise<Nip46SignerAdapter | null> {
        const session = this.currentSession;
        if (!session || session.userPubkey !== expectedPubkey) {
            return null;
        }

        const sessionIdentity: Nip46SessionIdentity = {
            clientSecretKeyHex: session.clientSecretKeyHex,
            remoteSignerPubkey: session.remoteSignerPubkey,
            userPubkey: session.userPubkey,
        };
        const pendingOperationPromise = this.operationPromise;
        let pendingOperationSucceeded: boolean | null = null;

        if (pendingOperationPromise) {
            try {
                pendingOperationSucceeded = await pendingOperationPromise;
            } catch {
                pendingOperationSucceeded = false;
                this.logger.warn('[NIP-46] signer request: pending operation failed', {
                    reason: 'unexpected' satisfies Nip46LogFailureReason,
                });
            }
        }

        if (!this.isCurrentSession(sessionIdentity, expectedPubkey)) {
            return null;
        }

        if (!pendingOperationPromise || pendingOperationSucceeded === true) {
            const signer = this.getRuntimeSignerForSession(expectedPubkey);
            if (signer) {
                return signer;
            }
        }

        this.logger.debug('[NIP-46] signer request: starting limited reconnect');

        let recovered: boolean;
        try {
            recovered = await this.ensureConnection();
        } catch {
            this.logger.error('[NIP-46] signer request: reconnect threw unexpectedly', {
                reason: 'unexpected' satisfies Nip46LogFailureReason,
            });
            return null;
        }

        if (!recovered) {
            this.logger.warn('[NIP-46] signer request: limited reconnect failed');
            return null;
        }

        if (!this.isCurrentSession(sessionIdentity, expectedPubkey)) {
            return null;
        }

        const signer = this.getRuntimeSignerForSession(expectedPubkey);
        if (signer) {
            this.logger.debug('[NIP-46] signer request: limited reconnect succeeded');
        }
        return signer;
    }

    getSigner(): Nip46SignerAdapter | null {
        return this.signerAdapter;
    }

    getUserPubkey(): string | null {
        return this.userPubkey;
    }

    saveSession(storage: Storage, pubkeyHex?: string): Promise<void> {
        if (!this.currentSession) {
            this.updateCurrentSessionFromRuntime();
        }
        if (this.currentSession && pubkeyHex !== undefined && pubkeyHex !== this.currentSession.userPubkey) {
            this.logger.warn('[NIP-46] session of another account not saved', {
                reason: 'identity-mismatch' satisfies Nip46LogFailureReason,
            });
            return Promise.resolve();
        }
        this.bindSessionPersistence(storage, pubkeyHex);
        if (!this.currentSession) {
            return Promise.resolve();
        }

        const written = this.writeSessionSnapshot(storage, pubkeyHex, this.currentSession);
        // Without a protection the session is already written.
        if (!this.clientKeyProtection) {
            return written;
        }

        this.saving = new Promise((resolve) => {
            const timer = setTimeout(resolve, NIP46_SESSION_SAVE_WAIT_MS);
            void written.then(() => {
                clearTimeout(timer);
                resolve();
            });
        });
        return this.saving;
    }
}
