import type { Signer } from "nostr-tools/signer";
import { createAbortError } from "./abortError";
import { isLowerHex64 } from "./hex";
import { isNip44Payload, Nip44Error, type Nip44Cipher } from "./nip44";
import type { SessionAuthSnapshot } from "./session";
import {
    resolveSessionSigner,
    type SessionSigner,
    type SessionSignerProviders,
    type SessionSignerSource,
} from "./sessionSigner";
import {
    assertActiveSession,
    AuthenticationRequiredError,
    captureActiveSessionPubkey,
    isSameLogin,
    SignerMismatchError,
} from "./sessionLiveness";
import { prepareSignedEventTemplate, validateSignedEventResult } from "./signedEventResult";

/**
 * What signing for the session needs from the app: the live session and the
 * login-specific signer lookups.
 */
export interface NostrAuthContext {
    /** The live auth state; operations re-check it around every await. */
    authState: { readonly value: SessionAuthSnapshot };
    signerProviders: SessionSignerProviders;
}

export interface NostrAuthOperation {
    /**
     * Stops the operation with an `AbortError`. A remote signer (NIP-46) is not
     * waited for any more, and any approval page it asked for is taken back.
     * So is the approval of a Nosskey signer that has `withSignal`. Other
     * signers are not cancelled: an extension's own window stays.
     */
    signal?: AbortSignal;
    /** Fails the operation once the session leaves this account. */
    expectedPubkey?: string;
}

/** A signer bound to the session's account. `nip44` is left out when the login's signer cannot encrypt. */
export interface SessionBoundSigner extends Signer {
    nip44?: Nip44Cipher;
}

function throwIfAborted(signal?: AbortSignal): void {
    if (signal?.aborted) throw createAbortError();
}

/** Stops waiting for an external Promise on abort without cancelling its owner. */
export function awaitUnlessAborted<T>(operation: PromiseLike<T>, signal?: AbortSignal): Promise<T> {
    if (!signal) return Promise.resolve(operation);

    return new Promise<T>((resolve, reject) => {
        let settled = false;
        const cleanup = () => signal.removeEventListener("abort", onAbort);
        const onAbort = () => {
            if (settled) return;
            settled = true;
            cleanup();
            reject(createAbortError());
        };
        const finish = (complete: () => void) => {
            if (settled) return;
            if (signal.aborted) {
                onAbort();
                return;
            }
            settled = true;
            cleanup();
            complete();
        };

        signal.addEventListener("abort", onAbort, { once: true });
        if (signal.aborted) onAbort();

        // Also after an abort: a failure that nobody waits for is not an unhandled one.
        Promise.resolve(operation).then(
            (value) => finish(() => resolve(value)),
            (error: unknown) => finish(() => reject(error)),
        );
    });
}

/**
 * Signs events for the active session and builds NIP-98 HTTP authorization.
 * Every await re-checks the session, the operation's account and its abort
 * signal, and every signed event is checked against the request and the
 * session pubkey. The signer also encrypts and decrypts (NIP-44) where the
 * login's signer can.
 */
export class NostrAuthService {
    constructor(
        protected readonly context: NostrAuthContext,
        protected readonly operation?: NostrAuthOperation,
    ) {}

    /** Throws if the operation was aborted or its account is no longer the session. */
    protected assertOperationActive(): void {
        throwIfAborted(this.operation?.signal);
        // An empty one was taken while nobody was signed in, and matches no account.
        if (this.operation?.expectedPubkey !== undefined) this.assertCurrentSession(this.operation.expectedPubkey);
    }

    protected assertCurrentSession(sessionPubkey: string): void {
        assertActiveSession(this.context.authState, sessionPubkey);
    }

    /** Throws unless the login that `auth` was taken from is still the session. */
    private assertSameLogin(auth: SessionAuthSnapshot): void {
        this.assertOperationActive();
        this.assertCurrentSession(auth.pubkey);
        if (!isSameLogin(this.context.authState.value, auth)) throw new AuthenticationRequiredError();
    }

    /** The session pubkey now; throws when no account that can sign is active. */
    protected captureSessionPubkey(): string {
        return captureActiveSessionPubkey(this.context.authState);
    }

    async getEventSigner(expectedPubkey?: string): Promise<SessionBoundSigner> {
        this.assertOperationActive();
        const sessionPubkey = expectedPubkey ?? this.captureSessionPubkey();
        this.assertCurrentSession(sessionPubkey);
        // A copy: what a client's store hands out may change with the session.
        const auth = { ...this.context.authState.value };
        const { signer, source } = await awaitUnlessAborted(
            this.getSessionEventSigner(sessionPubkey),
            this.operation?.signal,
        );
        this.assertSameLogin(auth);
        return this.createSessionBoundSigner(signer, auth, source);
    }

    private async getSessionEventSigner(
        sessionPubkey: string,
    ): Promise<{ signer: SessionSigner; source: SessionSignerSource }> {
        const { authState } = this.context;
        const auth = authState.value;
        if (!auth.isAuthenticated || auth.pubkey !== sessionPubkey) {
            throw new AuthenticationRequiredError();
        }

        const resolution = await resolveSessionSigner({
            auth,
            pubkey: sessionPubkey,
            getCurrentAuth: () => authState.value,
            isActive: () => !this.operation?.signal?.aborted,
            signal: this.operation?.signal,
            providers: this.context.signerProviders,
        });
        // An abort during the remote signer lookup wins over a session failure.
        if (auth.type === 'nip46') this.assertOperationActive();
        if (!resolution.ok) throw new AuthenticationRequiredError();
        return resolution;
    }

    private createSessionBoundSigner(
        signer: SessionSigner,
        auth: SessionAuthSnapshot,
        source: SessionSignerSource,
    ): SessionBoundSigner {
        const sessionPubkey = auth.pubkey;
        const getPublicKey = async () => {
            const pubkey = await this.askSigner(auth, () => signer.getPublicKey());
            if (pubkey !== sessionPubkey) {
                throw new SignerMismatchError();
            }
            return pubkey;
        };
        return {
            getPublicKey,
            signEvent: async (template) => {
                this.assertSameLogin(auth);
                const prepared = prepareSignedEventTemplate(template);
                const signedEvent = await awaitUnlessAborted(
                    signer.signEvent(prepared.signerTemplate),
                    this.operation?.signal,
                );
                this.assertSameLogin(auth);
                const validated = validateSignedEventResult(
                    prepared.expectedTemplate,
                    signedEvent,
                    sessionPubkey,
                );
                this.assertSameLogin(auth);
                return validated;
            },
            ...(signer.nip44
                ? {
                    nip44: this.createSessionBoundCipher(
                        signer.nip44,
                        auth,
                        // Neither an encrypted text nor a decrypted one says
                        // whose key was used, and an extension may have moved
                        // on to another account. One that moves on between
                        // this question and the next goes unnoticed.
                        source === "nip07" ? getPublicKey : null,
                    ),
                }
                : {}),
        };
    }

    /** Asks the signer something, and drops the answer once the operation or the session has ended. */
    private async askSigner<T>(auth: SessionAuthSnapshot, ask: () => PromiseLike<T>): Promise<T> {
        this.assertSameLogin(auth);
        const answer = await awaitUnlessAborted(ask(), this.operation?.signal);
        this.assertSameLogin(auth);
        return answer;
    }

    /**
     * The signer's NIP-44 with its input checked before the signer is asked,
     * and its answer checked before it is handed on: a signer that gives back
     * readable text for an encryption would otherwise have it published.
     */
    private createSessionBoundCipher(
        cipher: Nip44Cipher,
        auth: SessionAuthSnapshot,
        checkAccount: (() => Promise<unknown>) | null,
    ): Nip44Cipher {
        return {
            encrypt: async (pubkey, plaintext) => {
                if (!isLowerHex64(pubkey)) throw new Nip44Error("invalid_pubkey");
                if (typeof plaintext !== "string" || !plaintext) throw new Nip44Error("invalid_plaintext");
                await checkAccount?.();
                const payload: unknown = await this.askSigner(auth, () => cipher.encrypt(pubkey, plaintext));
                if (!isNip44Payload(payload)) throw new Nip44Error("invalid_result");
                return payload;
            },
            decrypt: async (pubkey, payload) => {
                if (!isLowerHex64(pubkey)) throw new Nip44Error("invalid_pubkey");
                if (!isNip44Payload(payload)) throw new Nip44Error("invalid_payload");
                await checkAccount?.();
                const plaintext: unknown = await this.askSigner(auth, () => cipher.decrypt(pubkey, payload));
                if (typeof plaintext !== "string" || !plaintext) throw new Nip44Error("invalid_result");
                return plaintext;
            },
        };
    }

    /** A NIP-98 `Authorization` header value for the URL and method, signed by the session. */
    async buildAuthHeader(url: string, method: string = "POST", payload?: Record<string, unknown>): Promise<string> {
        this.assertOperationActive();
        const sessionPubkey = this.captureSessionPubkey();
        const signer = await this.getEventSigner(sessionPubkey);
        this.assertCurrentSession(sessionPubkey);
        const { getToken } = await import("nostr-tools/nip98");
        this.assertOperationActive();
        this.assertCurrentSession(sessionPubkey);
        const token = await getToken(
            url,
            method,
            async (template) => await signer.signEvent(template),
            true,
            ...(payload ? [payload] as const : []),
        );
        this.assertOperationActive();
        this.assertCurrentSession(sessionPubkey);
        return token;
    }
}
