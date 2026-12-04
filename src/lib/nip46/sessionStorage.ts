/**
 * Saved NIP-46 sessions: the client key, the remote signer, its relays and the
 * user public key, stored per account. A saved entry that is malformed reads
 * as no session.
 */
import type { Nip46SessionData } from '../types';
import { getNip46SessionStorageKey } from '../authStorageKeys';
import { normalizeRelayResolution, sanitizeNip46NostrConnectRelays } from './relayUrls';

export function loadNip46Session(storage: Storage, pubkeyHex?: string): Nip46SessionData | null {
    const data = storage.getItem(getNip46SessionStorageKey(pubkeyHex));
    if (!data) return null;
    try {
        const session = JSON.parse(data) as Partial<Nip46SessionData> | null;
        if (
            !session
            || typeof session.clientSecretKeyHex !== 'string'
            || typeof session.remoteSignerPubkey !== 'string'
            || !Array.isArray(session.relays)
            || typeof session.userPubkey !== 'string'
        ) {
            return null;
        }

        return {
            clientSecretKeyHex: session.clientSecretKeyHex,
            remoteSignerPubkey: session.remoteSignerPubkey,
            relays: sanitizeNip46NostrConnectRelays(
                session.relays.filter((relay): relay is string => typeof relay === 'string'),
            ),
            userPubkey: session.userPubkey,
            ...(normalizeRelayResolution(session.relayResolution)
                ? {
                    relayResolution: normalizeRelayResolution(
                        session.relayResolution,
                    ),
                }
                : {}),
        };
    } catch {
        return null;
    }
}

export function writeNip46Session(
    storage: Storage,
    pubkeyHex: string | undefined,
    session: Nip46SessionData,
): void {
    storage.setItem(
        getNip46SessionStorageKey(pubkeyHex),
        JSON.stringify(session),
    );
}

export function clearNip46Session(storage: Storage, pubkeyHex?: string): void {
    storage.removeItem(getNip46SessionStorageKey(pubkeyHex));
}
