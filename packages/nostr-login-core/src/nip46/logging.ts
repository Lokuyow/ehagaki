import type { LoginLogger } from '../logger';
import { Nip46Error } from '../nip46ErrorMessages';

/**
 * Shared NIP-46 logging and timeout helpers. Logs carry phase names,
 * outcomes and durations only, never keys, tokens or request bodies.
 */

export type Nip46LogFailureReason =
    | 'unexpected'
    | 'identity-invalid'
    | 'identity-mismatch'
    | 'permission-denied'
    | 'timeout'
    | 'auth-challenge'
    | 'relay-unreachable'
    | 'relay-negotiation-invalid'
    | 'cancelled'
    | 'method-unsupported';

export function withTimeout<T>(
    promise: Promise<T>,
    timeoutMs: number,
    timeoutMessage: string,
): Promise<T> {
    return new Promise<T>((resolve, reject) => {
        const timeoutId = setTimeout(() => {
            reject(new Nip46Error('timeout', timeoutMessage));
        }, timeoutMs);

        void promise.then(
            (value) => {
                clearTimeout(timeoutId);
                resolve(value);
            },
            (error) => {
                clearTimeout(timeoutId);
                reject(error);
            },
        );
    });
}

export type Nip46TimedPhase =
    | 'relay-connect'
    | 'handshake-wait'
    | 'post-handshake'
    | 'get_public_key'
    | 'switch_relays'
    | 'bunker-connect'
    | 'reconnect'
    | 'rebuild';

/**
 * Reports how long one phase took so slow logins can be attributed to a relay
 * or signer round trip. Only the phase name, outcome and duration are logged.
 */
export function logNip46PhaseDuration(
    logger: Pick<LoginLogger, 'debug'>,
    phase: Nip46TimedPhase,
    startedAt: number,
    outcome: 'success' | 'failure' | 'timeout',
): void {
    logger.debug('[NIP-46] phase timing', {
        phase,
        outcome,
        durationMs: Date.now() - startedAt,
    });
}
