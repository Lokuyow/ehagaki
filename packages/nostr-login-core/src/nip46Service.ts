import { NIP46_ERROR_MESSAGES } from './nip46ErrorMessages';
import { NIP46_NOSTRCONNECT_TIMEOUT_MS } from './nip46/constants';
import type { Nip46ClientMetadata } from './nip46/identity';
import type { Nip46Runtime } from './nip46/nip46Runtime';
import type { Nip46SignerAdapter } from './nip46/signerAdapter';
import { clearNip46Session, loadNip46Session } from './nip46/sessionStorage';
import type { Nip46PendingNostrConnectSession, Nip46ServiceOptions, Nip46SessionData } from './nip46/types';
import type { Nip46ClientKeyProtection } from './nip46/clientKeyProtection';
import type { LoginLogger } from './logger';
import { assertLoginStorageKeys, type LoginStorageKeys } from './storageKeys';

export const BUNKER_REGEX = /^bunker:\/\/([0-9a-f]{64})\??([?\/\w:.=&%-]*)$/;
export { NIP46_REQUESTED_PERMISSIONS, NIP46_REQUESTED_PERMS } from './nip46/permissions';
export { Nip46SignerAdapter } from './nip46/signerAdapter';
export type { Nip46ClientMetadata } from './nip46/identity';
export { normalizeSupportedNip46FinalRelay, sanitizeNip46NostrConnectRelays } from './nip46/relayUrls';
export {
    NIP46_INITIAL_READINESS_ATTEMPT_TIMEOUT_MS,
    NIP46_INITIAL_READINESS_RETRY_INTERVAL_MS,
    NIP46_INITIAL_READINESS_RETRY_WINDOW_MS,
    NIP46_INITIAL_RELAY_COLLECTION_WINDOW_MS,
    NIP46_NOSTRCONNECT_TIMEOUT_MS,
    NIP46_RETIRED_RUNTIME_TIMEOUT_MS,
} from './nip46/constants';
export type {
    Nip46PendingNostrConnectSession,
    Nip46ServiceOptions,
} from './nip46/types';

type SessionPersistenceBinding = {
    storage: Storage;
    pubkeyHex?: string;
};

/**
 * The NIP-46 entry point the app holds from startup. The protocol code
 * (`nip46/nip46Runtime.ts`, nostr-tools' NIP-46 and pool) loads on the first
 * connect, nostrconnect or restore. Until then nothing can hold a session, so
 * the read methods answer "no session" without loading it.
 */
export class Nip46Service {
    private readonly options: Nip46ServiceOptions;
    private runtime: Nip46Runtime | null = null;
    private runtimePromise: Promise<Nip46Runtime> | null = null;
    private disconnectEpoch = 0;
    private pendingPersistenceBinding: SessionPersistenceBinding | null = null;
    private identityMismatchHandler:
        | ((userPubkey: string) => void | Promise<void>)
        | null
        | undefined = undefined;

    constructor(options: Nip46ServiceOptions) {
        assertLoginStorageKeys(options?.storageKeys, 'Nip46Service');
        this.options = options;
    }

    private async getOrCreateRuntime(): Promise<Nip46Runtime> {
        if (this.runtime) {
            return this.runtime;
        }
        if (!this.runtimePromise) {
            this.runtimePromise = import('./nip46/nip46Runtime')
                .then(({ Nip46Runtime }) => {
                    const runtime = new Nip46Runtime(this.options);
                    if (this.identityMismatchHandler !== undefined) {
                        runtime.setIdentityMismatchHandler(this.identityMismatchHandler);
                    }
                    if (this.pendingPersistenceBinding) {
                        runtime.bindSessionPersistence(
                            this.pendingPersistenceBinding.storage,
                            this.pendingPersistenceBinding.pubkeyHex,
                        );
                    }
                    this.runtime = runtime;
                    return runtime;
                })
                .catch((error) => {
                    this.runtimePromise = null;
                    throw error;
                });
        }
        return await this.runtimePromise;
    }

    /**
     * Loads the runtime for a connect, nostrconnect or restore. A disconnect
     * while it loads cancels the operation, as it would on a loaded runtime.
     */
    private async loadRuntimeForOperation(): Promise<Nip46Runtime> {
        const epoch = this.disconnectEpoch;
        const runtime = await this.getOrCreateRuntime();
        if (epoch !== this.disconnectEpoch) {
            throw new Error(NIP46_ERROR_MESSAGES.nostrConnectCancelled);
        }
        return runtime;
    }

    setIdentityMismatchHandler(
        handler: ((userPubkey: string) => void | Promise<void>) | null,
    ): void {
        this.identityMismatchHandler = handler;
        this.runtime?.setIdentityMismatchHandler(handler);
    }

    bindSessionPersistence(storage: Storage, pubkeyHex?: string): void {
        this.pendingPersistenceBinding = {
            storage,
            pubkeyHex,
        };
        this.runtime?.bindSessionPersistence(storage, pubkeyHex);
    }

    hasRecoverableSession(): boolean {
        return this.runtime?.hasRecoverableSession() ?? false;
    }

    /** Whether the session this service holds (saved or live) belongs to the account. */
    hasSessionFor(pubkeyHex: string): boolean {
        return this.runtime?.hasSessionFor(pubkeyHex) ?? false;
    }

    async connect(bunkerUrl: string, timeoutMs: number = 30000): Promise<string> {
        const runtime = await this.loadRuntimeForOperation();
        return await runtime.connect(bunkerUrl, timeoutMs);
    }

    async startNostrConnect(
        relays: string[],
        timeoutMs: number = NIP46_NOSTRCONNECT_TIMEOUT_MS,
    ): Promise<Nip46PendingNostrConnectSession> {
        const runtime = await this.loadRuntimeForOperation();
        return await runtime.startNostrConnect(relays, timeoutMs);
    }

    async reconnect(session: Nip46SessionData): Promise<string> {
        const runtime = await this.loadRuntimeForOperation();
        return await runtime.reconnect(session);
    }

    async restoreSessionInBackground(
        session: Nip46SessionData,
        persistence?: { storage: Storage; pubkeyHex?: string },
    ): Promise<string> {
        const runtime = await this.loadRuntimeForOperation();
        return await runtime.restoreSessionInBackground(session, persistence);
    }

    async disconnect(): Promise<void> {
        this.disconnectEpoch += 1;
        this.pendingPersistenceBinding = null;
        if (!this.runtime) {
            return;
        }
        await this.runtime.disconnect();
    }

    isConnected(): boolean {
        return this.runtime?.isConnected() ?? false;
    }

    async ensureConnection(): Promise<boolean> {
        if (!this.runtime) {
            return false;
        }
        return await this.runtime.ensureConnection();
    }

    async getSignerForSession(
        expectedPubkey: string,
    ): Promise<Nip46SignerAdapter | null> {
        if (!this.runtime) {
            return null;
        }
        return await this.runtime.getSignerForSession(expectedPubkey);
    }

    getSigner(): Nip46SignerAdapter | null {
        return this.runtime?.getSigner() ?? null;
    }

    getUserPubkey(): string | null {
        return this.runtime?.getUserPubkey() ?? null;
    }

    saveSession(storage: Storage, pubkeyHex?: string): void {
        this.bindSessionPersistence(storage, pubkeyHex);
        this.runtime?.saveSession(storage, pubkeyHex);
    }

    /** How saved sessions seal the client key; pass it to {@link Nip46Service.loadSession}. */
    get clientKeyProtection(): Nip46ClientKeyProtection | undefined {
        return this.options.clientKeyProtection;
    }

    /**
     * Reads the account's saved session, opening a sealed client key with this
     * service's `clientKeyProtection`. Null when none is saved for the account.
     */
    loadSavedSession(storage: Storage, pubkeyHex: string): Promise<Nip46SessionData | null> {
        return loadNip46Session(
            storage,
            this.options.storageKeys,
            pubkeyHex,
            this.options.clientKeyProtection,
            this.options.logger,
        );
    }

    /** Removes the account's saved session; a live connection stays as it is. */
    clearSavedSession(storage: Storage, pubkeyHex: string): void {
        clearNip46Session(storage, this.options.storageKeys, pubkeyHex);
    }

    /** The keys this service saves sessions under. */
    get storageKeys(): LoginStorageKeys {
        return this.options.storageKeys;
    }

    static loadSession(
        storage: Storage,
        storageKeys: LoginStorageKeys,
        pubkeyHex?: string,
        protection?: Nip46ClientKeyProtection,
        logger?: Pick<LoginLogger, 'warn'>,
    ): Promise<Nip46SessionData | null> {
        assertLoginStorageKeys(storageKeys, 'Nip46Service.loadSession');
        return loadNip46Session(storage, storageKeys, pubkeyHex, protection, logger);
    }

    static clearSession(storage: Storage, storageKeys: LoginStorageKeys, pubkeyHex?: string): void {
        assertLoginStorageKeys(storageKeys, 'Nip46Service.clearSession');
        clearNip46Session(storage, storageKeys, pubkeyHex);
    }
}
