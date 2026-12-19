import { resolveSessionSigner, type SessionSigner, type SessionSignerProviders } from "@ehagaki/nostr-login-core/sessionSigner";
import { isRecord } from "./utils/typeGuards";
import type { Authenticator } from "rx-nostr";
import { makeAuthEvent } from "nostr-tools/nip42";
import type { Signer } from "nostr-tools/signer";
import { RelayConfigUtils } from "./relayConfigUtils";
import type { AuthService, AuthState } from "./types";
import {
    assertActiveSession,
    AuthenticationRequiredError,
    captureActiveSessionPubkey,
} from "@ehagaki/nostr-login-core/sessionLiveness";
import {
    prepareSignedEventTemplate,
    validateSignedEventResult,
} from "@ehagaki/nostr-login-core/signedEventResult";
import { encodeBlossomAuthorizationHeader } from "./upload/blossomAuthorization";
import { awaitUploadOperation, throwIfUploadAborted } from "./upload/uploadOperation";
import { normalizeBlossomManagementServer, normalizeMediaHash } from "./upload/mediaManagementUtils";

/**
 * What upload and relay authorization need from the app: the live session and
 * the login-specific signer lookups. eHagaki binds it in `appNostrAuth.ts`.
 */
export interface NostrAuthContext {
    /** The live auth state; operations re-check it around every await. */
    authState: { readonly value: AuthState };
    signerProviders: SessionSignerProviders;
}

export interface NostrAuthOperation {
    signal?: AbortSignal;
    /** Fails the operation once the session leaves this account. */
    expectedPubkey?: string;
}

// --- NIP-98認証サービス ---
export class NostrAuthService implements AuthService {
    constructor(
        private readonly context: NostrAuthContext,
        private readonly operation?: NostrAuthOperation,
    ) {}

    private assertOperationActive(): void {
        throwIfUploadAborted(this.operation?.signal);
        if (this.operation?.expectedPubkey) this.assertCurrentSession(this.operation.expectedPubkey);
    }

    private assertCurrentSession(sessionPubkey: string): void {
        assertActiveSession(this.context.authState, sessionPubkey);
    }

    async getEventSigner(expectedPubkey?: string): Promise<Signer> {
        this.assertOperationActive();
        const sessionPubkey = expectedPubkey ?? captureActiveSessionPubkey(this.context.authState);
        this.assertCurrentSession(sessionPubkey);
        const signer = await awaitUploadOperation(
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
                const pubkey = await awaitUploadOperation(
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
                const signedEvent = await awaitUploadOperation(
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

    async buildAuthHeader(url: string, method: string = "POST", payload?: Record<string, unknown>): Promise<string> {
        this.assertOperationActive();
        const sessionPubkey = captureActiveSessionPubkey(this.context.authState);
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

    async getBlossomSigner(): Promise<Signer> {
        this.assertOperationActive();
        const sessionPubkey = captureActiveSessionPubkey(this.context.authState);
        return await this.getEventSigner(sessionPubkey);
    }

    async createBlossomManagementAuthorization(params: {
        serverUrl: string; action: "list" | "delete"; expectedPubkey: string;
        sha256?: string; kind?: "image" | "video" | "audio";
    }): Promise<{ authorization: string; assertSession: () => void }> {
        this.assertOperationActive();
        const server = new URL(normalizeBlossomManagementServer(params.serverUrl));
        const hash = normalizeMediaHash(params.sha256);
        if (params.action === "delete" && !hash) throw new Error("Invalid management hash");
        const assertSession = () => {
            this.assertOperationActive();
            this.assertCurrentSession(params.expectedPubkey);
        };
        assertSession();
        const signer = await this.getEventSigner(params.expectedPubkey);
        const now = Math.floor(Date.now() / 1000);
        const expires = now + 60;
        const tags = [["t", params.action], ["server", server.hostname.toLowerCase()], ["expiration", String(expires)]];
        if (params.action === "delete") tags.push(["x", hash!]);
        const event = await signer.signEvent({ kind: 24242, created_at: now, tags,
            content: params.action === "list" ? `List uploaded media on ${server.origin}`
                : `Delete uploaded ${params.kind ?? "media"} from ${server.origin}`,
        });
        assertSession();
        const assertValid = () => {
            assertSession();
            if (Math.floor(Date.now() / 1000) >= expires) throw new Error("Authorization expired");
        };
        assertValid();
        return { authorization: encodeBlossomAuthorizationHeader(JSON.stringify(event), server.origin), assertSession: assertValid };
    }

    async buildBlossomAuthorizationHeader(params: {
        serverUrl: string;
        method: string;
        sha256?: string;
        contentType?: string;
        contentLength?: number;
    }): Promise<string> {
        this.assertOperationActive();
        void params.contentType;
        void params.contentLength;

        const sessionPubkey = captureActiveSessionPubkey(this.context.authState);
        const signer = await this.getEventSigner(sessionPubkey);
        this.assertCurrentSession(sessionPubkey);
        const now = Math.floor(Date.now() / 1000);
        const tags = [
            ["expiration", String(now + 60)],
            ["t", params.method],
        ];
        if (params.sha256) tags.push(["x", params.sha256]);

        const event = await signer.signEvent({
            kind: 24242,
            created_at: now,
            content: "Check Blossom upload availability",
            tags,
        });

        this.assertOperationActive();
        this.assertCurrentSession(sessionPubkey);
        return encodeBlossomAuthorizationHeader(JSON.stringify(event), params.serverUrl);
    }

    async createBlossomConnectionTestAuthorization(params: {
        serverUrl: string;
        method: string;
        sha256?: string;
        contentType?: string;
        contentLength?: number;
    }): Promise<{
        authorization: string;
        assertSession: () => void;
    }> {
        this.assertOperationActive();
        const sessionPubkey = captureActiveSessionPubkey(this.context.authState);
        const authorization = await this.buildBlossomAuthorizationHeader(params);
        this.assertOperationActive();
        this.assertCurrentSession(sessionPubkey);

        return {
            authorization,
            assertSession: () => this.assertCurrentSession(sessionPubkey),
        };
    }
}

function getAuthTagValue(tags: unknown, name: string): string {
    if (!Array.isArray(tags)) throw new Error('Invalid NIP-42 authentication event');
    const tag = tags.find((candidate) => Array.isArray(candidate) && candidate[0] === name);
    if (!tag || typeof tag[1] !== 'string' || !tag[1]) {
        throw new Error('Invalid NIP-42 authentication event');
    }
    return tag[1];
}

function validateAuthEvent(
    event: unknown,
    relayUrl: string,
    challenge: string,
    sessionPubkey?: string,
): void {
    if (!isRecord(event) || event.kind !== 22242 || event.content !== '') {
        throw new Error('Invalid NIP-42 authentication event');
    }
    if (getAuthTagValue(event.tags, 'relay') !== relayUrl
        || getAuthTagValue(event.tags, 'challenge') !== challenge) {
        throw new Error('Invalid NIP-42 authentication event');
    }
    if (sessionPubkey && event.pubkey !== sessionPubkey) {
        throw new Error('Authentication required');
    }
}

export interface Nip42AuthenticatorOptions {
    /**
     * Holds a valid challenge until its relay asks for AUTH. Without it, every
     * challenge is signed when it arrives.
     */
    waitForDemand?: (relayUrl: string) => Promise<void>;
}

/**
 * rx-nostr owns AUTH transport and retry. This signer validates the relay-bound
 * challenge, supplies the canonical timestamped template required by NIP-07,
 * and resolves the active application signer lazily.
 */
export function createNip42Authenticator(
    context: NostrAuthContext,
    sessionPubkey: string,
    options: Nip42AuthenticatorOptions = {},
): (boundRelayUrl: string) => Authenticator {
    const authService = new NostrAuthService(context);
    const assertCurrentSession = (pubkey: string) => assertActiveSession(context.authState, pubkey);
    return (boundRelayUrl) => ({
        signer: {
            getPublicKey: async () => {
                assertCurrentSession(sessionPubkey);
                return sessionPubkey;
            },
            signEvent: async (params) => {
                assertCurrentSession(sessionPubkey);
                const challenge = getAuthTagValue(params.tags, 'challenge');
                const relayUrl = getAuthTagValue(params.tags, 'relay');
                // rx-nostr passes the pre-normalized URL to its authenticator
                // factory but constructs this tag from RelayConnection.url.
                // Normalize both values so a trailing-slash difference remains
                // valid, while keeping the AUTH event bound to this connection.
                const normalizedBoundRelayUrl = RelayConfigUtils.normalizeExternalRelayUrl(boundRelayUrl);
                const normalizedTaggedRelayUrl = RelayConfigUtils.normalizeExternalRelayUrl(relayUrl);
                if (!normalizedBoundRelayUrl || normalizedTaggedRelayUrl !== normalizedBoundRelayUrl) {
                    throw new Error('Invalid NIP-42 authentication event');
                }
                validateAuthEvent(params, relayUrl, challenge);
                if (options.waitForDemand) {
                    await options.waitForDemand(normalizedBoundRelayUrl);
                    assertCurrentSession(sessionPubkey);
                }
                // Timestamp the event after any wait, so a held challenge is not stale.
                const authEvent = makeAuthEvent(relayUrl, challenge);

                try {
                    console.debug('nip42_auth_sign_requested', {
                        method: 'sign_event:22242',
                        stage: 'start',
                    });
                    const signer = await authService.getEventSigner(sessionPubkey);
                    assertCurrentSession(sessionPubkey);
                    const signed = await signer.signEvent(authEvent);
                    assertCurrentSession(sessionPubkey);
                    validateAuthEvent(signed, relayUrl, challenge, sessionPubkey);
                    console.debug('nip42_auth_sign_succeeded', {
                        method: 'sign_event:22242',
                        stage: 'success',
                    });
                    return {
                        id: signed.id,
                        sig: signed.sig,
                        kind: params.kind,
                        tags: signed.tags,
                        pubkey: signed.pubkey,
                        content: signed.content,
                        created_at: signed.created_at,
                    };
                } catch (error) {
                    console.warn('nip42_auth_sign_failed', {
                        method: 'sign_event:22242',
                        stage: 'failure',
                        reason: 'unexpected',
                    });
                    throw error;
                }
            },
        },
    });
}
