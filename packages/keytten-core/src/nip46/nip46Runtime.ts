import type { LoginLogger } from '../logger';
import { createNip46RelayConnectionFailure, Nip46Error, NIP46_ERROR_MESSAGES } from '../nip46ErrorMessages';
import { type BunkerSigner, parseBunkerInput } from 'nostr-tools/nip46';
import { bytesToHex, hexToBytes } from 'nostr-tools/utils';
import { generateSecretKey } from 'nostr-tools/pure';
import type { ApprovalOptions } from './approval';
import {
    NIP46_HANDED_OVER_TIMEOUT_MS,
    NIP46_LOGOUT_TIMEOUT_MS,
    NIP46_NOSTRCONNECT_TIMEOUT_MS,
    NIP46_RETIRED_RUNTIME_TIMEOUT_MS,
    NIP46_SESSION_SAVE_WAIT_MS,
} from './constants';
import { type Nip46LogFailureReason, withTimeout, logNip46PhaseDuration } from './logging';
import { isNoPermissionError, readNip46Permissions } from './permissions';
import { normalizeRelayResolution, sanitizeNip46NostrConnectRelays } from './relayUrls';
import {
    NEGOTIATED_FINAL_RELAY_CONNECTION_LOG_MESSAGES,
    createConnectedPoolReadyOnFirstReachable,
    resolveNostrConnectRelayResolution,
    type Nip46Transport,
} from './relayTransport';
import {
    NIP46_LIVE_IDENTITY_INVALID_MESSAGE,
    NIP46_LIVE_IDENTITY_MISMATCH_MESSAGE,
    type Nip46ClientMetadata,
    askRemoteSigner,
    createBunkerSigner,
    createNip46SignerAdapter,
    isValidNip46UserPubkey,
    readLiveNip46UserPubkey,
    readNip46UserPubkeyAfterConnect,
    readSessionLiveNip46UserPubkey,
    closeNostrConnectTemporarySigner,
} from './identity';
import { startNostrConnectLogin } from './nostrConnectLogin';
import type { Nip46RelayPool } from './relayPool';
import type { Nip46Connection, Nip46SignerAdapter } from './signerAdapter';
import { writeNip46Session } from './sessionStorage';
import type { Nip46ClientKeyProtection } from './clientKeyProtection';
import type { LoginStorageKeys } from '../storageKeys';
import type { Nip46PendingNostrConnectSession, Nip46ServiceOptions, Nip46SessionData } from './types';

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

/** A connection that is still being checked. It is closed unless it is put in use, which releases it. */
class CandidateConnection {
    pool: Nip46RelayPool | null = null;
    signer: BunkerSigner | null = null;

    release(): void {
        this.pool = null;
        this.signer = null;
    }

    async close(): Promise<void> {
        const { signer } = this;
        this.signer = null;
        await closeNostrConnectTemporarySigner(signer);
        this.pool?.destroy();
        this.pool = null;
    }
}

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
    /**
     * For `connect`: aborted when the login is not wanted any more. It then
     * stops waiting for an approval on a web page (`onApprovalNeeded`). The
     * other two do so by themselves.
     */
    signal?: AbortSignal;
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
    private readonly approvals: ApprovalOptions | undefined;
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
        this.approvals = options.onApprovalNeeded && { onApprovalNeeded: options.onApprovalNeeded, logger: this.logger };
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
        runtime: Nip46Connection,
        session: Nip46SessionData,
    ): void {
        this.pool = runtime.pool;
        this.clientSecretKeyHex = runtime.clientSecretKeyHex;
        this.userPubkey = runtime.userPubkey;
        this.bunkerSigner = runtime.bunkerSigner;
        this.signerAdapter = runtime.signerAdapter;
        const { signerAdapter } = runtime;
        runtime.pool.handOver({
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
        runtime: Nip46Connection,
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

    /** Connects with a saved session, and checks that its signer still has the same account. */
    private async verifySavedSession(
        session: Nip46SessionData,
        candidate: CandidateConnection,
    ): Promise<Nip46Connection & { relays: string[] }> {
        const { clientSecretKeyHex, remoteSignerPubkey, userPubkey } = session;
        const clientSecretKey = hexToBytes(clientSecretKeyHex);
        const relays = sanitizeNip46NostrConnectRelays(session.relays);
        const { pool } = await createConnectedPoolReadyOnFirstReachable(this.transport, relays);
        candidate.pool = pool;
        const { signer: bunkerSigner, authChallenge } = createBunkerSigner(clientSecretKey, {
            pubkey: remoteSignerPubkey,
            relays,
            secret: null,
        }, pool);
        candidate.signer = bunkerSigner;

        const liveUserPubkey = await readSessionLiveNip46UserPubkey(
            this.logger,
            bunkerSigner,
            authChallenge,
            remoteSignerPubkey,
            this.clientMetadata,
            this.perms,
        );
        if (liveUserPubkey !== userPubkey) {
            throw new Nip46Error('identity_mismatch', NIP46_LIVE_IDENTITY_MISMATCH_MESSAGE);
        }

        const signerAdapter = createNip46SignerAdapter(bunkerSigner, userPubkey, this.logger, this.approvals);
        return { pool, clientSecretKeyHex, userPubkey, bunkerSigner, signerAdapter, relays };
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
        const candidate = new CandidateConnection();
        const startedAt = Date.now();

        const failCandidate = async (): Promise<boolean> => {
            await candidate.close();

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
            const connection = await this.verifySavedSession(session, candidate);
            const nextSession: Nip46SessionData = {
                ...session,
                relays: connection.relays,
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

            this.adoptRuntime(connection, nextSession);
            candidate.release();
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

            const signerAdapter = createNip46SignerAdapter(bunkerSigner, userPubkey, this.logger, this.approvals);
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
        { claim, signal }: Nip46LoginOptions = {},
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
        const candidate = new CandidateConnection();

        try {
            const supportedRelays = sanitizeNip46NostrConnectRelays(bp.relays);
            const { pool } = await createConnectedPoolReadyOnFirstReachable(
                this.transport,
                supportedRelays,
            );
            candidate.pool = pool;
            const bunkerPointer = {
                ...bp,
                relays: supportedRelays,
            };
            const clientSecretKey = generateSecretKey();
            const clientSecretKeyHex = bytesToHex(clientSecretKey);
            const { signer: bunkerSigner, authChallenge } = createBunkerSigner(
                clientSecretKey,
                bunkerPointer,
                pool,
                this.approvals && { ...this.approvals, signal },
            );
            candidate.signer = bunkerSigner;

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
                    await askRemoteSigner(
                        bunkerSigner,
                        authChallenge,
                        timeoutMs,
                        NIP46_ERROR_MESSAGES.bunkerNoResponse,
                        (send) => send(() => bunkerSigner.sendRequest('connect', params)),
                    );
                    connectSucceeded = true;

                    try {
                        resolvedUserPubkey = await readNip46UserPubkeyAfterConnect(
                            this.logger,
                            bunkerSigner,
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
                            const signedProbe = await askRemoteSigner(
                                bunkerSigner,
                                authChallenge,
                                timeoutMs,
                                NIP46_ERROR_MESSAGES.signEventFallbackTimeout,
                                (send) => send(() => bunkerSigner.signEvent({
                                    kind: 1,
                                    content: '',
                                    tags: [],
                                    created_at: Math.floor(Date.now() / 1000),
                                })),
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
                    // One that wants an approval has understood this form.
                    if (
                        connectSucceeded
                        || (error instanceof Nip46Error && (error.code === 'timeout' || error.code === 'auth_challenge'))
                    ) {
                        break;
                    }
                }
            }

            if (connectError || !resolvedUserPubkey) {
                throw connectError ?? new Nip46Error('user_pubkey_unresolved', NIP46_ERROR_MESSAGES.userPubkeyUnresolved);
            }

            const signerAdapter = createNip46SignerAdapter(
                bunkerSigner,
                resolvedUserPubkey,
                this.logger,
                this.approvals,
            );
            if (claim && !claim(resolvedUserPubkey)) {
                throw new Nip46Error('cancelled', NIP46_ERROR_MESSAGES.nostrConnectCancelled);
            }
            const closingPreviousRuntime = this.replaceRuntime({
                pool,
                clientSecretKeyHex,
                userPubkey: resolvedUserPubkey,
                bunkerSigner,
                signerAdapter,
            }, {
                clientSecretKeyHex,
                remoteSignerPubkey: bunkerPointer.pubkey,
                relays: [...supportedRelays],
                userPubkey: resolvedUserPubkey,
            }, change, true);
            candidate.release();
            this.askForRelays();
            await closingPreviousRuntime;
            logNip46PhaseDuration(this.logger, 'bunker-connect', startedAt, 'success');
            return resolvedUserPubkey;
        } catch (error) {
            logNip46PhaseDuration(this.logger, 'bunker-connect', startedAt, 'failure');
            await candidate.close();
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
        return startNostrConnectLogin({
            relays: sanitizedRelays,
            timeoutMs,
            transport: this.transport,
            logger: this.logger,
            clientMetadata: this.clientMetadata,
            permissions: this.permissions,
            approvals: this.approvals,
            claim,
            adopt: (connection, session) => {
                const closingPreviousRuntime = this.replaceRuntime(connection, session, change, true);
                // The login has asked for them already.
                this.relaysAsked = true;
                return closingPreviousRuntime;
            },
        });
    }

    /** Ends with `cancelled` when another login, restore or `disconnect` that started later is done first. */
    async reconnect(session: Nip46SessionData): Promise<string> {
        const change = ++this.changesStarted;
        const sessionSnapshot: Nip46SessionData = {
            ...session,
            relays: [...session.relays],
        };
        const candidate = new CandidateConnection();
        const startedAt = Date.now();

        try {
            const connection = await this.verifySavedSession(sessionSnapshot, candidate);
            const nextSession: Nip46SessionData = {
                ...sessionSnapshot,
                relays: connection.relays,
            };

            if (this.lastChange > change) {
                throw new Nip46Error('cancelled', NIP46_ERROR_MESSAGES.nostrConnectCancelled);
            }
            const closingPreviousRuntime = this.replaceRuntime(connection, nextSession, change, false);
            candidate.release();
            this.askForRelays();
            await closingPreviousRuntime;

            logNip46PhaseDuration(this.logger, 'reconnect', startedAt, 'success');
            this.logger.debug('[NIP-46] reconnect: session restored after live identity verification');
            return sessionSnapshot.userPubkey;
        } catch (error) {
            logNip46PhaseDuration(this.logger, 'reconnect', startedAt, 'failure');
            await candidate.close();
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
