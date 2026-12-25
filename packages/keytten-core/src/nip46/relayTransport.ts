/**
 * NIP-46 relay transport: connecting the relay pool and negotiating the
 * final relays with the remote signer (`switch_relays`).
 */
import { createNip46RelayConnectionFailure, Nip46Error, NIP46_ERROR_MESSAGES, NIP46_NO_REACHABLE_RELAYS_DETAILS } from '../nip46ErrorMessages';
import { BunkerSigner } from 'nostr-tools/nip46';
import { SimplePool, useWebSocketImplementation } from 'nostr-tools/pool';
import type { LoginLogger } from '../logger';
import { Nip46RelayPool } from './relayPool';
import type { Nip46RelayResolution } from './types';
import { type Nip46LogFailureReason, logNip46PhaseDuration } from './logging';
import { getRelayConnectionFailureHint, normalizeSupportedNip46FinalRelay, sanitizeNip46NostrConnectRelays } from './relayUrls';

export const RELAY_CONNECT_TIMEOUT_MS = 5000;
/** How far this device's clock may be ahead of the remote signer's before its answers get lost. */
const CLOCK_SKEW_SECONDS = 60;
/** More relays than a remote signer needs; each one is a connection. */
const MAX_FINAL_RELAYS = 10;

export type RelayConnectionLogMessages = {
    connecting: string;
    connected: string;
    failed: string;
    partial: string;
};

export const FIRST_REACHABLE_RELAY_CONNECTION_LOG_MESSAGES: RelayConnectionLogMessages = {
    connecting: '[NIP-46] connecting to relay:',
    connected: '[NIP-46] relay connected:',
    failed: '[NIP-46] relay connection failed:',
    partial: '[NIP-46] continuing with first reachable relays only:',
};

export const NEGOTIATED_FINAL_RELAY_CONNECTION_LOG_MESSAGES: RelayConnectionLogMessages = {
    connecting: '[NIP-46] connecting to negotiated final relay:',
    connected: '[NIP-46] negotiated final relay connected:',
    failed: '[NIP-46] negotiated final relay connection failed:',
    partial: '[NIP-46] continuing with first reachable negotiated final relays only:',
};

/**
 * Makes the WebSocket class the NIP-46 relay pool uses.
 * - Debug logs: each open, receive, send, close and error goes to `logger`,
 *   without the message itself.
 * - limit:0 fix: nostr-tools' BunkerSigner puts `limit: 0` in its REQ
 *   filters, which some relays (ephemeral.snowflare.cc and others) refuse as
 *   "unsupported elements". It is replaced with `since`, a little before now:
 *   the answers carry the time of the remote signer's clock.
 */
export function createNip46WebSocketClass(logger: Pick<LoginLogger, 'debug'>): typeof WebSocket {
    return class Nip46WebSocket extends WebSocket {
        constructor(url: string | URL, protocols?: string | string[]) {
            super(url, protocols);
            this.addEventListener('open', () => {
                logger.debug('[NIP-46 WS] open', { direction: 'transport' });
            });
            this.addEventListener('message', () => {
                logger.debug('[NIP-46 WS] receive', { direction: 'inbound' });
            });
            this.addEventListener('close', (ev: CloseEvent) => {
                logger.debug('[NIP-46 WS] close', {
                    direction: 'transport',
                    closeCode: ev.code,
                });
            });
            this.addEventListener('error', () => {
                logger.debug('[NIP-46 WS] error', { direction: 'transport' });
            });
        }
        send(data: string | Blob | BufferSource): void {
            let outData: string | Blob | BufferSource = data;
            if (typeof data === 'string') {
                try {
                    const parsed = JSON.parse(data);
                    if (Array.isArray(parsed) && parsed[0] === 'REQ') {
                        let modified = false;
                        for (let i = 2; i < parsed.length; i++) {
                            if (parsed[i] && typeof parsed[i] === 'object' && parsed[i].limit === 0) {
                                delete parsed[i].limit;
                                parsed[i].since = Math.floor(Date.now() / 1000) - CLOCK_SKEW_SECONDS;
                                modified = true;
                            }
                        }
                        if (modified) {
                            outData = JSON.stringify(parsed);
                            logger.debug('[NIP-46 WS] patched REQ: limit:0 → since');
                        }
                    }
                } catch { /* not JSON, send as-is */ }
            }
            logger.debug('[NIP-46 WS] send', { direction: 'outbound' });
            super.send(outData);
        }
    };
}

/** The WebSocket class with logs to `globalThis.console`. */
export const Nip46WebSocket = createNip46WebSocketClass(globalThis.console);

function createSimplePool(logger: Pick<LoginLogger, 'debug'>): SimplePool {
    const origWs = globalThis.WebSocket;
    useWebSocketImplementation(createNip46WebSocketClass(logger));
    let pool: SimplePool;
    try {
        pool = new SimplePool();
    } finally {
        useWebSocketImplementation(origWs);
    }
    // For the connections made again later; the default of 3 seconds is short for a phone that just woke up.
    pool.maxWaitForConnection = RELAY_CONNECT_TIMEOUT_MS;
    return pool;
}

export interface Nip46Transport {
    logger: Pick<LoginLogger, 'debug' | 'warn'>;
    /** The pools in use; a new one is added, and leaves when it is destroyed. */
    pools: Set<Nip46RelayPool>;
}

export async function createConnectedPoolReadyOnFirstReachable(
    { logger, pools }: Nip46Transport,
    relays: string[],
    logMessages: RelayConnectionLogMessages =
        FIRST_REACHABLE_RELAY_CONNECTION_LOG_MESSAGES,
    collectReadyWindowMs: number = 0,
): Promise<{ pool: Nip46RelayPool; connectedRelays: string[] }> {
    const uniqueRelays = [...new Set(sanitizeNip46NostrConnectRelays(relays))];
    if (uniqueRelays.length === 0) {
        throw createNip46RelayConnectionFailure(NIP46_NO_REACHABLE_RELAYS_DETAILS);
    }

    const startedAt = Date.now();
    const pool = new Nip46RelayPool(() => createSimplePool(logger), logger, () => { pools.delete(pool); });
    pools.add(pool);

    const connectedRelays: string[] = [];
    const connectionErrors: string[] = [];

    let resolveFirstReachable: (() => void) | null = null;
    let rejectAllFailed: ((reason?: unknown) => void) | null = null;
    let firstReachableSettled = false;
    let remainingAttempts = uniqueRelays.length;
    const connectedRelaySet = new Set<string>();

    const firstReachable = new Promise<void>((resolve, reject) => {
        resolveFirstReachable = resolve;
        rejectAllFailed = reject;
    });

    const settleFirstReachable = (): void => {
        if (firstReachableSettled) {
            return;
        }

        firstReachableSettled = true;
        resolveFirstReachable?.();
        resolveFirstReachable = null;
        rejectAllFailed = null;
    };

    const settleAllFailed = (): void => {
        if (firstReachableSettled || remainingAttempts > 0 || connectedRelays.length > 0) {
            return;
        }

        firstReachableSettled = true;
        const hint = getRelayConnectionFailureHint(relays);
        const message = connectionErrors.length > 0
            ? connectionErrors.join('; ')
            : NIP46_NO_REACHABLE_RELAYS_DETAILS;
        rejectAllFailed?.(
            createNip46RelayConnectionFailure(hint ? `${message}. ${hint}` : message),
        );
        resolveFirstReachable = null;
        rejectAllFailed = null;
    };

    const connectionAttempts = uniqueRelays.map(async (relay, index) => {
        try {
            logger.debug(logMessages.connecting, {
                attempt: index + 1,
                total: uniqueRelays.length,
            });
            await pool.ensureRelay(relay, {
                connectionTimeout: RELAY_CONNECT_TIMEOUT_MS,
            });
            logger.debug(logMessages.connected, {
                connected: connectedRelays.length + 1,
                total: uniqueRelays.length,
            });
            connectedRelaySet.add(relay);
            connectedRelays.push(relay);
            settleFirstReachable();
        } catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            logger.warn(logMessages.failed, {
                reason: 'relay-unreachable' satisfies Nip46LogFailureReason,
                failed: connectionErrors.length + 1,
                total: uniqueRelays.length,
            });
            connectionErrors.push(`${relay}: ${msg}`);
        } finally {
            remainingAttempts -= 1;
            settleAllFailed();
        }
    });

    void Promise.allSettled(connectionAttempts);

    try {
        await firstReachable;
    } catch (error) {
        logNip46PhaseDuration(logger, 'relay-connect', startedAt, 'failure');
        pool.destroy();
        throw error;
    }

    if (collectReadyWindowMs > 0 && remainingAttempts > 0) {
        await new Promise<void>((resolve) => {
            let settled = false;
            const timer = setTimeout(() => {
                if (settled) {
                    return;
                }

                settled = true;
                resolve();
            }, collectReadyWindowMs);

            void Promise.allSettled(connectionAttempts).then(() => {
                if (settled) {
                    return;
                }

                settled = true;
                clearTimeout(timer);
                resolve();
            });
        });
    }

    const finalizedConnectedRelays = uniqueRelays.filter((relay) =>
        connectedRelaySet.has(relay),
    );

    if (connectionErrors.length > 0) {
        logger.warn(logMessages.partial, {
            connected: finalizedConnectedRelays.length,
            failed: connectionErrors.length,
        });
    }

    logNip46PhaseDuration(logger, 'relay-connect', startedAt, 'success');
    return {
        pool,
        connectedRelays: finalizedConnectedRelays,
    };
}

export const NIP46_RELAY_RECONCILIATION_TIMEOUT_MS = 5000;
export const NIP46_FINAL_RELAY_LIST_MISSING_MESSAGE = NIP46_ERROR_MESSAGES.finalRelayListMissing;
export const NIP46_FINAL_RELAY_LIST_INVALID_MESSAGE = NIP46_ERROR_MESSAGES.finalRelayListInvalid;
export const NIP46_FINAL_RELAY_NO_USABLE_MESSAGE = NIP46_ERROR_MESSAGES.finalRelayNoUsable;

export type Nip46RelayResolutionResult =
    | {
        kind: 'signer-negotiated';
        finalRelays: string[];
        sessionRelayResolution: Nip46RelayResolution;
    }
    | {
        kind: 'signer-confirmed-unchanged';
        finalRelays: string[];
        sessionRelayResolution: Nip46RelayResolution;
    }
    | {
        kind: 'method-unsupported';
        finalRelays: string[];
        sessionRelayResolution: Nip46RelayResolution;
    }
    | {
        kind: 'client-initial-unconfirmed';
        finalRelays: string[];
        sessionRelayResolution: Nip46RelayResolution;
    };

export function parseDeterministicRelayList(logger: Pick<LoginLogger, 'warn'>, value: string): {
    supportedRelays: string[];
    parsedCount: number;
    unsupportedCount: number;
} {
    let parsed: unknown;

    try {
        parsed = JSON.parse(value) as unknown;
    } catch {
        logger.warn(
            '[NIP-46] switch_relays returned malformed relay list response:',
            'invalid JSON',
        );
        throw new Nip46Error('final_relay_list_invalid', NIP46_FINAL_RELAY_LIST_INVALID_MESSAGE);
    }

    if (!Array.isArray(parsed)) {
        logger.warn(
            '[NIP-46] switch_relays returned malformed relay list response:',
            'response was not an array',
        );
        throw new Nip46Error('final_relay_list_missing', NIP46_FINAL_RELAY_LIST_MISSING_MESSAGE);
    }

    const supportedRelays: string[] = [];
    let unsupportedCount = 0;
    const seen = new Set<string>();

    for (const relay of parsed) {
        if (typeof relay !== 'string') {
            logger.warn(
                '[NIP-46] switch_relays returned malformed relay list response:',
                'relay entry was not a string',
            );
            throw new Nip46Error('final_relay_list_invalid', NIP46_FINAL_RELAY_LIST_INVALID_MESSAGE);
        }

        const normalizedRelay = normalizeSupportedNip46FinalRelay(relay);
        if (!normalizedRelay) {
            unsupportedCount += 1;
            continue;
        }

        if (seen.has(normalizedRelay)) {
            continue;
        }

        seen.add(normalizedRelay);
        if (supportedRelays.length < MAX_FINAL_RELAYS) supportedRelays.push(normalizedRelay);
    }

    return {
        supportedRelays,
        parsedCount: parsed.length,
        unsupportedCount,
    };
}

export function isUnsupportedSwitchRelaysError(error: unknown): boolean {
    const message = (
        error instanceof Error
            ? error.message
            : typeof error === 'string'
                ? error
                : ''
    ).trim().toLowerCase();

    if (!message) {
        return false;
    }

    return message.includes('unsupported')
        || message.includes('unknown method')
        || message.includes('not implemented')
        || message.includes('method not found')
        || message.includes('no such method')
        || message.includes('invalid method')
        || message.includes('no permission')
        || message.includes('not supported')
        || message.includes('not allowed')
        || /^no \S+ method$/.test(message);
}

/**
 * nostr-tools' error for an answer that holds neither a result nor an error,
 * such as `{"result": null}` from a signer with no relays to propose. It is
 * recognised by its text, as it has no code. Versions before 2.25.3 drop such
 * an answer, and an empty result too, so the request runs into its time limit.
 */
function isEmptyAnswerError(error: unknown): boolean {
    return error instanceof Error && error.message.includes('neither result nor error');
}

export async function resolveNostrConnectRelayResolution(
    logger: Pick<LoginLogger, 'debug' | 'warn'>,
    signer: BunkerSigner,
    fallbackRelays: string[],
): Promise<Nip46RelayResolutionResult> {
    const startedAt = Date.now();
    let timer: ReturnType<typeof setTimeout> | undefined;
    // An empty answer says no more than none at all, and must not end the login.
    const reconciliationResult = await Promise.race([
        signer.sendRequest('switch_relays', []).then((value) => (value === ''
            ? { type: 'timeout' as const }
            : { type: 'response' as const, value }
        )).catch((error: unknown) => (isEmptyAnswerError(error)
            ? { type: 'timeout' as const }
            : { type: 'error' as const, error }
        )),
        new Promise<{ type: 'timeout' }>((resolve) => {
            timer = setTimeout(() => {
                resolve({ type: 'timeout' });
            }, NIP46_RELAY_RECONCILIATION_TIMEOUT_MS);
        }),
    ]);
    clearTimeout(timer);

    logNip46PhaseDuration(
        logger,
        'switch_relays',
        startedAt,
        reconciliationResult.type === 'response'
            ? 'success'
            : reconciliationResult.type === 'timeout'
                ? 'timeout'
                : 'failure',
    );

    if (reconciliationResult.type === 'timeout') {
        return {
            kind: 'client-initial-unconfirmed',
            finalRelays: [...fallbackRelays],
            sessionRelayResolution: 'client-initial-unconfirmed',
        };
    }

    if (reconciliationResult.type === 'error') {
        if (isUnsupportedSwitchRelaysError(reconciliationResult.error)) {
            logger.warn('[NIP-46] switch_relays not supported by signer', {
                method: 'switch_relays',
                outcome: 'method-unsupported',
                reason: 'method-unsupported' satisfies Nip46LogFailureReason,
            });
            return {
                kind: 'method-unsupported',
                finalRelays: [...fallbackRelays],
                sessionRelayResolution: 'client-initial-fallback',
            };
        }

        throw reconciliationResult.error;
    }

    // JSON allows spaces around it. Anything else that is no list is refused below.
    if (reconciliationResult.value.trim() === 'null') {
        return {
            kind: 'signer-confirmed-unchanged',
            finalRelays: [...fallbackRelays],
            sessionRelayResolution: 'signer-confirmed-unchanged',
        };
    }

    const relayList = parseDeterministicRelayList(
        logger,
        reconciliationResult.value,
    );
    logger.debug('[NIP-46] switch_relays response classified', {
        method: 'switch_relays',
        parsed: relayList.parsedCount,
        supported: relayList.supportedRelays.length,
        unsupported: relayList.unsupportedCount,
    });

    if (relayList.supportedRelays.length === 0) {
        throw new Nip46Error('final_relay_no_usable', NIP46_FINAL_RELAY_NO_USABLE_MESSAGE);
    }

    return {
        kind: 'signer-negotiated',
        finalRelays: relayList.supportedRelays,
        sessionRelayResolution: 'signer-negotiated',
    };
}
