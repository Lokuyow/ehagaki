import { NIP46_ERROR_MESSAGES } from './nip46ErrorMessages';
import type { Nip46SessionData } from './types';
import { NIP46_NOSTRCONNECT_TIMEOUT_MS } from './nip46/constants';
import type { Nip46ClientMetadata } from './nip46/identity';
import type { Nip46Runtime } from './nip46/nip46Runtime';
import type { Nip46SignerAdapter } from './nip46/signerAdapter';
import { clearNip46Session, loadNip46Session } from './nip46/sessionStorage';
import type { Nip46PendingNostrConnectSession, Nip46ServiceOptions } from './nip46/types';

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

// --- NIP-46サービス（遅延ロードファサード） ---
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
        this.options = options;
    }

    private get currentSession(): Nip46SessionData | null {
        return this.runtime
            ? (this.runtime as unknown as { currentSession: Nip46SessionData | null }).currentSession
            : null;
    }

    private get persistenceBinding(): SessionPersistenceBinding | null {
        return this.runtime
            ? (this.runtime as unknown as { persistenceBinding: SessionPersistenceBinding | null }).persistenceBinding
            : this.pendingPersistenceBinding;
    }

    private get signerAdapter(): Nip46SignerAdapter | null {
        return this.runtime?.getSigner() ?? null;
    }

    private set signerAdapter(value: Nip46SignerAdapter | null) {
        if (this.runtime) {
            (this.runtime as unknown as { signerAdapter: Nip46SignerAdapter | null }).signerAdapter = value;
        }
    }

    private async getOrCreateRuntime(): Promise<Nip46Runtime> {
        if (this.runtime) {
            return this.runtime;
        }
        if (!this.runtimePromise) {
            this.runtimePromise = import('./nip46/nip46Runtime')
                .then(({ Nip46Runtime }) => {
                    const runtime = new Nip46Runtime({
                        ...this.options,
                        ensureConnection: () => this.ensureConnection(),
                    });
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
        const epoch = this.disconnectEpoch;
        const runtime = await this.getOrCreateRuntime();
        if (epoch !== this.disconnectEpoch) {
            throw new Error(NIP46_ERROR_MESSAGES.nostrConnectCancelled);
        }
        return await runtime.connect(bunkerUrl, timeoutMs);
    }

    async startNostrConnect(
        relays: string[],
        timeoutMs: number = NIP46_NOSTRCONNECT_TIMEOUT_MS,
    ): Promise<Nip46PendingNostrConnectSession> {
        const epoch = this.disconnectEpoch;
        const runtime = await this.getOrCreateRuntime();
        if (epoch !== this.disconnectEpoch) {
            throw new Error(NIP46_ERROR_MESSAGES.nostrConnectCancelled);
        }
        return await runtime.startNostrConnect(relays, timeoutMs);
    }

    async reconnect(session: Nip46SessionData): Promise<string> {
        const epoch = this.disconnectEpoch;
        const runtime = await this.getOrCreateRuntime();
        if (epoch !== this.disconnectEpoch) {
            throw new Error(NIP46_ERROR_MESSAGES.nostrConnectCancelled);
        }
        return await runtime.reconnect(session);
    }

    async restoreSessionInBackground(
        session: Nip46SessionData,
        persistence?: { storage: Storage; pubkeyHex?: string },
    ): Promise<string> {
        const epoch = this.disconnectEpoch;
        const runtime = await this.getOrCreateRuntime();
        if (epoch !== this.disconnectEpoch) {
            throw new Error(NIP46_ERROR_MESSAGES.nostrConnectCancelled);
        }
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

    static loadSession(storage: Storage, pubkeyHex?: string): Nip46SessionData | null {
        return loadNip46Session(storage, pubkeyHex);
    }

    static clearSession(storage: Storage, pubkeyHex?: string): void {
        clearNip46Session(storage, pubkeyHex);
    }
}
