/**
 * Saved NIP-46 sessions: the client key, the remote signer, its relays and the
 * user public key, stored per account. A saved entry that is malformed reads
 * as no session.
 *
 * With a {@link Nip46ClientKeyProtection}, the client key is saved sealed
 * (`sealedClientSecretKey`) instead of as `clientSecretKeyHex`. A session
 * saved in the clear by an older version is still read, and sealed in place.
 */
import type { LoginLogger } from '../logger';
import type { Nip46SessionData } from './types';
import type { LoginStorageKeys } from '../storageKeys';
import {
    isSealedNip46ClientKey,
    type Nip46ClientKeyProtection,
    type SealedNip46ClientKey,
} from './clientKeyProtection';
import { normalizeRelayResolution, sanitizeNip46NostrConnectRelays } from './relayUrls';

type SavedNip46Session = Omit<Nip46SessionData, 'clientSecretKeyHex'> & (
    | { clientSecretKeyHex: string; sealedClientSecretKey?: undefined }
    | { clientSecretKeyHex?: undefined; sealedClientSecretKey: SealedNip46ClientKey }
);

/**
 * Bumped on every write and clear of a storage key, so a write that waits for
 * sealing lands only if nothing newer happened to that key meanwhile. Keyed by
 * the storage key rather than the Storage object, so a clear through another
 * wrapper of the same storage still counts.
 */
const writeGenerations = new Map<string, number>();

interface SealedEntry {
    protection: Nip46ClientKeyProtection;
    clientSecretKeyHex: string;
    sealed: SealedNip46ClientKey;
}
/**
 * The sealed client key of each saved session, so writes after the first need
 * no wait. Dropped when the session is cleared, so the key is not kept here
 * after logout.
 */
const sealedSessions = new Map<string, SealedEntry>();

function nextGeneration(storageKey: string): number {
    const generation = (writeGenerations.get(storageKey) ?? 0) + 1;
    writeGenerations.set(storageKey, generation);
    return generation;
}

function isCurrentGeneration(storageKey: string, generation: number | undefined): boolean {
    return writeGenerations.get(storageKey) === generation;
}

function rememberSealed(
    storageKey: string,
    protection: Nip46ClientKeyProtection,
    clientSecretKeyHex: string,
    sealed: SealedNip46ClientKey,
): void {
    sealedSessions.set(storageKey, { protection, clientSecretKeyHex, sealed });
}

function findSealed(
    storageKey: string,
    protection: Nip46ClientKeyProtection,
    clientSecretKeyHex: string,
): SealedNip46ClientKey | null {
    const entry = sealedSessions.get(storageKey);
    return entry?.protection === protection && entry.clientSecretKeyHex === clientSecretKeyHex
        ? entry.sealed
        : null;
}

function serializeSealed(session: Nip46SessionData, sealed: SealedNip46ClientKey): string {
    const { clientSecretKeyHex: _clientSecretKeyHex, ...rest } = session;
    return JSON.stringify({ ...rest, sealedClientSecretKey: sealed });
}

function parseSavedSession(data: string): SavedNip46Session | null {
    try {
        const session = JSON.parse(data) as Partial<SavedNip46Session> | null;
        if (
            !session
            || typeof session.remoteSignerPubkey !== 'string'
            || !Array.isArray(session.relays)
            || typeof session.userPubkey !== 'string'
        ) {
            return null;
        }
        const relayResolution = normalizeRelayResolution(session.relayResolution);
        const rest = {
            remoteSignerPubkey: session.remoteSignerPubkey,
            relays: sanitizeNip46NostrConnectRelays(
                session.relays.filter((relay): relay is string => typeof relay === 'string'),
            ),
            userPubkey: session.userPubkey,
            ...(relayResolution ? { relayResolution } : {}),
        };
        if (typeof session.clientSecretKeyHex === 'string') {
            return { ...rest, clientSecretKeyHex: session.clientSecretKeyHex };
        }
        if (isSealedNip46ClientKey(session.sealedClientSecretKey)) {
            return {
                ...rest,
                sealedClientSecretKey: {
                    version: session.sealedClientSecretKey.version,
                    iv: session.sealedClientSecretKey.iv,
                    ciphertext: session.sealedClientSecretKey.ciphertext,
                },
            };
        }
        return null;
    } catch {
        return null;
    }
}

/**
 * Reads the account's session and leaves what is stored as it is. A sealed
 * client key needs `protection`, and the browser key it was sealed with:
 * without them the session reads as none. A key that cannot be unsealed is
 * reported to `logger`.
 */
export function readNip46Session(
    storage: Storage,
    storageKeys: LoginStorageKeys,
    pubkeyHex?: string,
    protection?: Nip46ClientKeyProtection,
    logger?: Pick<LoginLogger, 'warn'>,
): Promise<Nip46SessionData | null> {
    return openNip46Session(storage, storageKeys, pubkeyHex, protection, logger, false);
}

/** As {@link readNip46Session}, and seals a client key that is still saved in the clear. */
export function loadNip46Session(
    storage: Storage,
    storageKeys: LoginStorageKeys,
    pubkeyHex?: string,
    protection?: Nip46ClientKeyProtection,
    logger?: Pick<LoginLogger, 'warn'>,
): Promise<Nip46SessionData | null> {
    return openNip46Session(storage, storageKeys, pubkeyHex, protection, logger, true);
}

async function openNip46Session(
    storage: Storage,
    storageKeys: LoginStorageKeys,
    pubkeyHex: string | undefined,
    protection: Nip46ClientKeyProtection | undefined,
    logger: Pick<LoginLogger, 'warn'> = globalThis.console,
    seals: boolean,
): Promise<Nip46SessionData | null> {
    const storageKey = storageKeys.nip46Session(pubkeyHex);
    const data = storage.getItem(storageKey);
    if (!data) return null;
    const saved = parseSavedSession(data);
    if (!saved) return null;

    if (saved.clientSecretKeyHex !== undefined) {
        const session: Nip46SessionData = { ...saved, clientSecretKeyHex: saved.clientSecretKeyHex };
        if (protection && seals) await sealInPlace(storage, storageKey, data, session, protection);
        return session;
    }

    if (!protection) return null;
    const { sealedClientSecretKey, ...rest } = saved;
    try {
        const generation = writeGenerations.get(storageKey);
        const clientSecretKeyHex = await protection.unseal(sealedClientSecretKey);
        if (isCurrentGeneration(storageKey, generation)) {
            rememberSealed(storageKey, protection, clientSecretKeyHex, sealedClientSecretKey);
        }
        return { ...rest, clientSecretKeyHex };
    } catch {
        logger.warn('nip46_session_client_key_unavailable', { stage: 'unseal', reason: 'unsealable' });
        return null;
    }
}

/** Replaces a session saved in the clear, unless it changed meanwhile. */
async function sealInPlace(
    storage: Storage,
    storageKey: string,
    data: string,
    session: Nip46SessionData,
    protection: Nip46ClientKeyProtection,
): Promise<void> {
    const generation = writeGenerations.get(storageKey);
    try {
        const sealed = await protection.seal(session.clientSecretKeyHex);
        if (!isCurrentGeneration(storageKey, generation)) return;
        if (storage.getItem(storageKey) !== data) return;
        storage.setItem(storageKey, serializeSealed(session, sealed));
        rememberSealed(storageKey, protection, session.clientSecretKeyHex, sealed);
    } catch {
        // Left as it was; the next write tries again.
    }
}

/**
 * Saves the account's session. With `protection` the client key is sealed;
 * the first write for a key waits for sealing and is dropped if a newer write
 * or a clear comes first. If sealing fails, the session is saved in the clear
 * as before, so the login still survives a reload.
 */
export function writeNip46Session(
    storage: Storage,
    storageKeys: LoginStorageKeys,
    pubkeyHex: string | undefined,
    session: Nip46SessionData,
    protection?: Nip46ClientKeyProtection,
    logger: Pick<LoginLogger, 'warn'> = globalThis.console,
): Promise<void> {
    const storageKey = storageKeys.nip46Session(pubkeyHex);
    const generation = nextGeneration(storageKey);
    if (!protection) {
        sealedSessions.delete(storageKey);
        storage.setItem(storageKey, JSON.stringify(session));
        return Promise.resolve();
    }

    const sealed = findSealed(storageKey, protection, session.clientSecretKeyHex);
    // The session stays as it was, as a failed synchronous write would leave it.
    const reportFailedWrite = () => {
        logger.warn('nip46_session_write_failed', { stage: 'write', reason: 'storage' });
    };
    if (sealed) {
        try {
            storage.setItem(storageKey, serializeSealed(session, sealed));
        } catch {
            reportFailedWrite();
        }
        return Promise.resolve();
    }

    const snapshot: Nip46SessionData = { ...session, relays: [...session.relays] };
    return protection.seal(snapshot.clientSecretKeyHex).then(
        (sealedKey) => {
            if (!isCurrentGeneration(storageKey, generation)) return;
            storage.setItem(storageKey, serializeSealed(snapshot, sealedKey));
            rememberSealed(storageKey, protection, snapshot.clientSecretKeyHex, sealedKey);
        },
        () => {
            if (!isCurrentGeneration(storageKey, generation)) return;
            logger.warn('nip46_session_client_key_unprotected', { stage: 'seal', reason: 'unavailable' });
            storage.setItem(storageKey, JSON.stringify(snapshot));
        },
    ).catch(reportFailedWrite);
}

export function clearNip46Session(storage: Storage, storageKeys: LoginStorageKeys, pubkeyHex?: string): void {
    const storageKey = storageKeys.nip46Session(pubkeyHex);
    nextGeneration(storageKey);
    sealedSessions.delete(storageKey);
    storage.removeItem(storageKey);
}

/**
 * Cancels every write still waiting for sealing and forgets the sealed keys,
 * for code that removes saved sessions without {@link clearNip46Session}
 * (the reset after the last logout).
 */
export function cancelPendingNip46SessionWrites(): void {
    for (const storageKey of writeGenerations.keys()) nextGeneration(storageKey);
    sealedSessions.clear();
}
