import type { LoginLogger } from './logger';
import type { Authenticator } from "rx-nostr";
import { makeAuthEvent } from "nostr-tools/nip42";
import { NostrAuthService, type NostrAuthContext } from "./nostrAuthService";
import { normalizeExternalRelayUrl } from "./relayUrl";
import { assertActiveSession } from "./sessionLiveness";

/** Plain object check for untrusted input (arrays and null are rejected). */
function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getAuthTagValue(tags: unknown, name: string): string {
    if (!Array.isArray(tags)) throw new Error('Invalid NIP-42 authentication event');
    const [tag, ...others] = tags.filter((candidate) => Array.isArray(candidate) && candidate[0] === name);
    if (!tag || others.length > 0 || typeof tag[1] !== 'string' || !tag[1]) {
        throw new Error('Invalid NIP-42 authentication event');
    }
    return tag[1];
}

/**
 * Checks the fields that bind an AUTH event to a relay, a challenge and an
 * account: `kind` is 22242, `content` is empty, the only `relay` and
 * `challenge` tags match, and, when `sessionPubkey` is given, the `pubkey`
 * field equals it.
 *
 * It does not verify the signature (`id` / `sig`), `created_at` or the rest
 * of the event's structure. Verify those separately; `createNip42Authenticator`
 * signs through `NostrAuthService`, whose signer already does.
 */
export function validateAuthEvent(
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
    if (sessionPubkey !== undefined && event.pubkey !== sessionPubkey) {
        throw new Error('Authentication required');
    }
}

export interface Nip42AuthenticatorOptions {
    /**
     * Holds a valid challenge until its relay asks for AUTH. Without it, every
     * challenge is signed when it arrives.
     */
    waitForDemand?: (relayUrl: string) => Promise<void>;
    /** Receives the AUTH signing logs. Default: `globalThis.console`. */
    logger?: Pick<LoginLogger, 'debug' | 'warn'>;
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
    const logger = options.logger ?? globalThis.console;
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
                const normalizedBoundRelayUrl = normalizeExternalRelayUrl(boundRelayUrl);
                const normalizedTaggedRelayUrl = normalizeExternalRelayUrl(relayUrl);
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
                    logger.debug('nip42_auth_sign_requested', {
                        method: 'sign_event:22242',
                        stage: 'start',
                    });
                    const signer = await authService.getEventSigner(sessionPubkey);
                    assertCurrentSession(sessionPubkey);
                    const signed = await signer.signEvent(authEvent);
                    assertCurrentSession(sessionPubkey);
                    validateAuthEvent(signed, relayUrl, challenge, sessionPubkey);
                    logger.debug('nip42_auth_sign_succeeded', {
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
                    logger.warn('nip42_auth_sign_failed', {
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
