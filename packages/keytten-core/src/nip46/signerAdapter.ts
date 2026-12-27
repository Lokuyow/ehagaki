/**
 * Adapts a NIP-46 `BunkerSigner` to the signer the app uses, and lets a
 * replaced connection finish the requests it already sent.
 */
import type { VerifiedEvent } from 'nostr-tools';
import type { BunkerSigner } from 'nostr-tools/nip46';
import { createAbortError } from '../abortError';
import type { LoginLogger } from '../logger';
import type { Nip44Cipher } from '../nip44';
import { Nip46Error, NIP46_ERROR_MESSAGES } from '../nip46ErrorMessages';
import { type ApprovalOptions, offerApproval } from './approval';
import { NIP46_AUTH_URL_WAIT_MS } from './constants';
import type { Nip46LogFailureReason } from './logging';
import type { Nip46RelayPool } from './relayPool';
import type { Nip46RequestWatch } from './requestWatch';

/** A connection to a remote signer whose account was read over it, ready to be put in use. */
export interface Nip46Connection {
    pool: Nip46RelayPool;
    clientSecretKeyHex: string;
    userPubkey: string;
    bunkerSigner: BunkerSigner;
    signerAdapter: Nip46SignerAdapter;
}

type Nip46SignEventParams<K extends number> = {
    kind: K;
    content: string;
    tags?: string[][];
    created_at?: number;
    pubkey?: string;
};

// --- rx-nostr EventSigner アダプタ ---
export class Nip46SignerAdapter {
    private pendingRequests = new Set<(reason: Error) => void>();
    private retired = false;
    private drainPromise: Promise<void> | null = null;
    private resolveDrained: (() => void) | null = null;
    private limitTimer: ReturnType<typeof setTimeout> | undefined;
    /** Takes the requests made from now on: the same account on the connection that replaced this one. */
    private successor: Nip46SignerAdapter | null = null;

    constructor(
        private bunkerSigner: BunkerSigner,
        private fallbackPubkey: string | null = null,
        private logger: Pick<LoginLogger, 'debug' | 'error'> = globalThis.console,
        private requestWatch?: Nip46RequestWatch,
        /** Shows the user a page to approve a request on. */
        private approvals?: ApprovalOptions,
    ) { }

    get hasPendingRequests(): boolean {
        return this.pendingRequests.size > 0;
    }

    /** Stop accepting new requests, retaining the subscription for requests already sent. */
    retire(): Promise<void> {
        this.retired = true;
        if (!this.hasPendingRequests) return Promise.resolve();
        this.drainPromise ??= new Promise<void>((resolve) => {
            this.resolveDrained = resolve;
        });
        return this.drainPromise;
    }

    /** As `retire`, but new requests go to `successor`, so whoever holds this signer notices nothing. */
    handOver(successor: Nip46SignerAdapter): Promise<void> {
        this.successor = successor;
        return this.retire();
    }

    cancelPendingRequests(): void {
        this.retired = true;
        this.failPendingRequests();
    }

    /** Ends the open requests; new ones can still be made. */
    failPendingRequests(requests: Iterable<(reason: Error) => void> = this.pendingRequests): void {
        for (const cancel of requests) {
            cancel(new Nip46Error('signer_closed', NIP46_ERROR_MESSAGES.signerClosed));
        }
    }

    /** Ends the requests open now unless they are answered in time. A later call starts the time again. */
    limitPendingRequests(timeoutMs: number): void {
        const requests = [...this.pendingRequests];
        clearTimeout(this.limitTimer);
        this.limitTimer = setTimeout(() => this.failPendingRequests(requests), timeoutMs);
    }

    /** `signal` ends this request alone: nobody waits for its answer any more, so no page to approve it on is shown either. */
    private async runRequest<T>(request: (signer: BunkerSigner) => Promise<T>, signal?: AbortSignal): Promise<T> {
        if (this.successor) return this.successor.runRequest(request, signal);
        if (signal?.aborted) throw createAbortError();
        if (this.retired) throw new Nip46Error('signer_closed', NIP46_ERROR_MESSAGES.signerClosed);
        let cancel!: (reason: Error) => void;
        const cancellation = new Promise<never>((_, reject) => { cancel = reject; });
        this.pendingRequests.add(cancel);
        const onAbort = () => cancel(createAbortError());
        signal?.addEventListener('abort', onAbort, { once: true });
        const send = () => request(this.bunkerSigner);
        let endApproval: (() => void) | null = null;
        const onAuthUrl = (url: unknown) => {
            // The first page stays: another must not take its place while the user reads it.
            if (endApproval || signal?.aborted) return;
            const giveUp = () => cancel(new Nip46Error('auth_challenge', NIP46_ERROR_MESSAGES.authChallenge));
            endApproval = this.approvals ? offerApproval(this.approvals, url, giveUp) : null;
            if (endApproval) return;
            // There is no page to show. The user may still approve in the signer itself,
            // and the answer then comes to the same request, so it ends only after a while.
            this.logger.debug('[NIP-46] request waits for an approval on a web page');
            const timer = setTimeout(giveUp, NIP46_AUTH_URL_WAIT_MS);
            endApproval = () => clearTimeout(timer);
        };
        let watched: { answer: Promise<T>; stop: () => void } | undefined;
        try {
            watched = this.requestWatch?.track(send, onAuthUrl);
            return await Promise.race([watched ? watched.answer : send(), cancellation]);
        } finally {
            signal?.removeEventListener('abort', onAbort);
            watched?.stop();
            (endApproval as (() => void) | null)?.();
            this.pendingRequests.delete(cancel);
            if (!this.hasPendingRequests) {
                clearTimeout(this.limitTimer);
                this.resolveDrained?.();
                this.resolveDrained = null;
            }
        }
    }

    /** This signer for someone who may stop waiting. An abort leaves the requests of everyone else alone. */
    withSignal(signal: AbortSignal): Pick<Nip46SignerAdapter, 'getPublicKey' | 'signEvent' | 'nip44'> {
        return {
            getPublicKey: () => this.runRequest((signer) => signer.getPublicKey(), signal),
            signEvent: (params) => this.runSignEvent(params, signal),
            nip44: this.createCipher(signal),
        };
    }

    async signEvent<K extends number>(params: Nip46SignEventParams<K>): Promise<VerifiedEvent> {
        return await this.runSignEvent(params);
    }

    private async runSignEvent<K extends number>(
        params: Nip46SignEventParams<K>,
        signal?: AbortSignal,
    ): Promise<VerifiedEvent> {
        const effectivePubkey =
            typeof params.pubkey === 'string' && params.pubkey.length > 0
                ? params.pubkey
                : this.fallbackPubkey;
        const template = {
            kind: params.kind,
            content: params.content,
            tags: params.tags ?? [],
            created_at: params.created_at ?? Math.floor(Date.now() / 1000),
            ...(effectivePubkey ? { pubkey: effectivePubkey } : {}),
        };
        const startedAt = Date.now();
        this.logger.debug('[NIP-46] sign_event start', {
            method: 'sign_event',
            stage: 'start',
            kind: template.kind,
        });

        try {
            const signedEvent = await this.runRequest((signer) => signer.signEvent(template), signal);
            const durationMs = Date.now() - startedAt;
            this.logger.debug('[NIP-46] sign_event resolved', {
                method: 'sign_event',
                stage: 'success',
                kind: template.kind,
                durationMs,
            });
            return signedEvent;
        } catch (error) {
            const durationMs = Date.now() - startedAt;
            this.logFailure('sign_event', { kind: template.kind, durationMs }, signal);
            throw error;
        }
    }

    async getPublicKey(): Promise<string> {
        return await this.runRequest((signer) => signer.getPublicKey());
    }

    /**
     * NIP-44 through the remote signer. A signer that was not given the
     * `nip44_encrypt` or `nip44_decrypt` permission asks its user, or refuses.
     */
    readonly nip44: Nip44Cipher = this.createCipher();

    private createCipher(signal?: AbortSignal): Nip44Cipher {
        return {
            encrypt: (pubkey, plaintext) =>
                this.runCipher('nip44_encrypt', (signer) => signer.nip44Encrypt(pubkey, plaintext), signal),
            decrypt: (pubkey, payload) =>
                this.runCipher('nip44_decrypt', (signer) => signer.nip44Decrypt(pubkey, payload), signal),
        };
    }

    /** One that was given up is no error. */
    private logFailure(
        method: 'sign_event' | 'nip44_encrypt' | 'nip44_decrypt',
        details: { kind?: number; durationMs: number },
        signal?: AbortSignal,
    ): void {
        const isCancelled = signal?.aborted === true;
        this.logger[isCancelled ? 'debug' : 'error'](`[NIP-46] ${method} failed`, {
            method,
            stage: 'failure',
            ...details,
            reason: (isCancelled ? 'cancelled' : 'unexpected') satisfies Nip46LogFailureReason,
        });
    }

    /** Logs the method and the outcome only: the error can hold the signer's own text. */
    private async runCipher(
        method: 'nip44_encrypt' | 'nip44_decrypt',
        request: (signer: BunkerSigner) => Promise<string>,
        signal?: AbortSignal,
    ): Promise<string> {
        const startedAt = Date.now();
        this.logger.debug(`[NIP-46] ${method} start`, { method, stage: 'start' });
        try {
            const result = await this.runRequest(request, signal);
            this.logger.debug(`[NIP-46] ${method} resolved`, {
                method,
                stage: 'success',
                durationMs: Date.now() - startedAt,
            });
            return result;
        } catch (error) {
            this.logFailure(method, { durationMs: Date.now() - startedAt }, signal);
            throw error;
        }
    }
}
