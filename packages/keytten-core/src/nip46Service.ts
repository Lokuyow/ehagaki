import { Nip46Error, NIP46_ERROR_MESSAGES } from './nip46ErrorMessages';
import { NIP46_NOSTRCONNECT_TIMEOUT_MS } from './nip46/constants';
import type { Nip46ClientMetadata } from './nip46/identity';
import type { Nip46LoginOptions, Nip46Runtime } from './nip46/nip46Runtime';
import type { Nip46SignerAdapter } from './nip46/signerAdapter';
import { clearNip46Session, loadNip46Session, readNip46Session } from './nip46/sessionStorage';
import type { Nip46PendingNostrConnectSession, Nip46ServiceOptions, Nip46SessionData } from './nip46/types';
import type { Nip46ClientKeyProtection } from './nip46/clientKeyProtection';
import type { LoginLogger } from './logger';
import { assertLoginStorageKeys, type LoginStorageKeys } from './storageKeys';
import { readNip46Permissions } from './nip46/permissions';

export const BUNKER_REGEX = /^bunker:\/\/([0-9a-f]{64})\??([?\/\w:.=&%-]*)$/;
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
        // Checked here so a wrong list fails when the service is made, not on the first connect.
        this.options = { ...options, permissions: readNip46Permissions(options.permissions) };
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
     * while it loads cancels the operation. Once it is loaded, a disconnect
     * ends the session in use, and a login under way goes on: only the one who
     * started it knows whether it was meant.
     */
    private async loadRuntimeForOperation(): Promise<Nip46Runtime> {
        if (this.runtime) return this.runtime;
        const epoch = this.disconnectEpoch;
        const runtime = await this.getOrCreateRuntime();
        if (epoch !== this.disconnectEpoch) {
            throw new Nip46Error('cancelled', NIP46_ERROR_MESSAGES.nostrConnectCancelled);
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

    /** Takes a `bunker://` URL only, not a NIP-05 name. */
    async connect(bunkerUrl: string, timeoutMs: number = 30000, options?: Nip46LoginOptions): Promise<string> {
        const runtime = await this.loadRuntimeForOperation();
        return await runtime.connect(bunkerUrl, timeoutMs, options);
    }

    async startNostrConnect(
        relays: string[],
        timeoutMs: number = NIP46_NOSTRCONNECT_TIMEOUT_MS,
        options?: Nip46LoginOptions,
    ): Promise<Nip46PendingNostrConnectSession> {
        const runtime = await this.loadRuntimeForOperation();
        return await runtime.startNostrConnect(relays, timeoutMs, options);
    }

    async reconnect(session: Nip46SessionData): Promise<string> {
        const runtime = await this.loadRuntimeForOperation();
        return await runtime.reconnect(session);
    }

    async restoreSessionInBackground(
        session: Nip46SessionData,
        persistence?: { storage: Storage; pubkeyHex?: string },
        options?: Nip46LoginOptions,
    ): Promise<string> {
        const runtime = await this.loadRuntimeForOperation();
        return await runtime.restoreSessionInBackground(session, persistence, options);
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

    /**
     * Call it when the page comes back from the background, where a phone cuts
     * its connections without a sign. It returns at once, asks the remote
     * signer nothing and does nothing without a connection.
     */
    renewConnection(): void {
        this.runtime?.renewConnection();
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

    /**
     * Saves the connected session for the account and keeps it up to date.
     * Wait for the promise before you treat the login as done: with
     * `clientKeyProtection` the client key is sealed first, so a page that
     * reloads earlier finds no session. The promise never rejects. It also
     * settles when the write fails, which is logged, and after 3 seconds
     * when sealing does not finish; the write then goes on in the background.
     * Without `clientKeyProtection` the session is written at once, and a
     * storage that refuses it throws from this call. A session of another
     * account than `pubkeyHex` is not written.
     */
    saveSession(storage: Storage, pubkeyHex?: string): Promise<void> {
        if (this.runtime) return this.runtime.saveSession(storage, pubkeyHex);
        this.bindSessionPersistence(storage, pubkeyHex);
        return Promise.resolve();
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

    /**
     * For a user who logs the account out: removes its saved session at once,
     * and then tells the remote signer that the session is over (NIP-46
     * `logout`), so that it can drop the session too. That is a hint, sent in
     * the background: it needs the relays and may get lost. A live connection
     * stays as it is; `disconnect` closes it. Use `clearSavedSession` where
     * the user did not log out.
     */
    logoutSavedSession(storage: Storage, pubkeyHex: string): void {
        // Reads the storage before it returns, and leaves it as it is.
        const { storageKeys, clientKeyProtection, logger } = this.options;
        void readNip46Session(storage, storageKeys, pubkeyHex, clientKeyProtection, logger).then(async (session) => {
            if (session?.userPubkey === pubkeyHex) await (await this.getOrCreateRuntime()).sendLogout(session);
        }).catch(() => {
            logger?.debug('[NIP-46] logout not sent');
        });
        this.clearSavedSession(storage, pubkeyHex);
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
