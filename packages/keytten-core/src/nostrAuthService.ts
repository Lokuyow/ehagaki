import type { Signer } from "nostr-tools/signer";
import type { SessionAuthSnapshot } from "./session";
import { resolveSessionSigner, type SessionSigner, type SessionSignerProviders } from "./sessionSigner";
import {
    assertActiveSession,
    AuthenticationRequiredError,
    captureActiveSessionPubkey,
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
    /** Stops the operation with an `AbortError`; the signer itself is not cancelled. */
    signal?: AbortSignal;
    /** Fails the operation once the session leaves this account. */
    expectedPubkey?: string;
}

function createAbortError(): Error {
    if (typeof DOMException !== "undefined") {
        return new DOMException("The operation was aborted.", "AbortError");
    }
    const error = new Error("The operation was aborted.");
    error.name = "AbortError";
    return error;
}

function throwIfAborted(signal?: AbortSignal): void {
    if (signal?.aborted) throw createAbortError();
}

/** Stops waiting for an external Promise on abort without cancelling its owner. */
function awaitUnlessAborted<T>(operation: PromiseLike<T>, signal?: AbortSignal): Promise<T> {
    throwIfAborted(signal);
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
        if (signal.aborted) {
            onAbort();
            return;
        }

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
 * session pubkey.
 */
export class NostrAuthService {
    constructor(
        protected readonly context: NostrAuthContext,
        protected readonly operation?: NostrAuthOperation,
    ) {}

    /** Throws if the operation was aborted or its account is no longer the session. */
    protected assertOperationActive(): void {
        throwIfAborted(this.operation?.signal);
        if (this.operation?.expectedPubkey) this.assertCurrentSession(this.operation.expectedPubkey);
    }

    protected assertCurrentSession(sessionPubkey: string): void {
        assertActiveSession(this.context.authState, sessionPubkey);
    }

    /** The session pubkey now; throws when no account that can sign is active. */
    protected captureSessionPubkey(): string {
        return captureActiveSessionPubkey(this.context.authState);
    }

    async getEventSigner(expectedPubkey?: string): Promise<Signer> {
        this.assertOperationActive();
        const sessionPubkey = expectedPubkey ?? this.captureSessionPubkey();
        this.assertCurrentSession(sessionPubkey);
        const signer = await awaitUnlessAborted(
            this.getSessionEventSigner(sessionPubkey),
            this.operation?.signal,
        );
        this.assertOperationActive();
        this.assertCurrentSession(sessionPubkey);
        return this.createSessionBoundSigner(signer, sessionPubkey);
    }

    private async getSessionEventSigner(sessionPubkey: string): Promise<SessionSigner> {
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
            providers: this.context.signerProviders,
        });
        // An abort during the remote signer lookup wins over a session failure.
        if (auth.type === 'nip46') this.assertOperationActive();
        if (!resolution.ok) throw new AuthenticationRequiredError();
        return resolution.signer;
    }

    private createSessionBoundSigner(signer: SessionSigner, sessionPubkey: string): Signer {
        return {
            getPublicKey: async () => {
                this.assertOperationActive();
                this.assertCurrentSession(sessionPubkey);
                const pubkey = await awaitUnlessAborted(
                    signer.getPublicKey(),
                    this.operation?.signal,
                );
                this.assertOperationActive();
                this.assertCurrentSession(sessionPubkey);
                if (pubkey !== sessionPubkey) {
                    throw new AuthenticationRequiredError();
                }
                return pubkey;
            },
            signEvent: async (template) => {
                this.assertOperationActive();
                this.assertCurrentSession(sessionPubkey);
                const prepared = prepareSignedEventTemplate(template);
                const signedEvent = await awaitUnlessAborted(
                    signer.signEvent(prepared.signerTemplate),
                    this.operation?.signal,
                );
                this.assertOperationActive();
                this.assertCurrentSession(sessionPubkey);
                const validated = validateSignedEventResult(
                    prepared.expectedTemplate,
                    signedEvent,
                    sessionPubkey,
                );
                this.assertOperationActive();
                this.assertCurrentSession(sessionPubkey);
                return validated;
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
