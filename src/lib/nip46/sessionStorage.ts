/**
 * Saved NIP-46 sessions: the client key, the remote signer, its relays and the
 * user public key, stored per account. A saved entry that is malformed reads
 * as no session.
 *
 * With a {@link Nip46ClientKeyProtection}, the client key is saved sealed
 * (`sealedClientSecretKey`) instead of as `clientSecretKeyHex`. A session
 * saved in the clear by an older version is still read, and sealed in place.
 */
import type { Nip46SessionData } from '../types';
import { getNip46SessionStorageKey } from '../authStorageKeys';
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
 * sealing lands only if nothing newer happened to that key meanwhile.
 */
const writeGenerations = new WeakMap<Storage, Map<string, number>>();
/** Sealed values by client key, so writes after the first need no wait. */
const sealedClientKeys = new WeakMap<Nip46ClientKeyProtection, Map<string, SealedNip46ClientKey>>();

function nextGeneration(storage: Storage, key: string): number {
    let generations = writeGenerations.get(storage);
    if (!generations) {
        generations = new Map();
        writeGenerations.set(storage, generations);
    }
    const generation = (generations.get(key) ?? 0) + 1;
    generations.set(key, generation);
    return generation;
}

function isCurrentGeneration(storage: Storage, key: string, generation: number): boolean {
    return writeGenerations.get(storage)?.get(key) === generation;
}

function rememberSealed(
    protection: Nip46ClientKeyProtection,
    clientSecretKeyHex: string,
    sealed: SealedNip46ClientKey,
): void {
    let sealedKeys = sealedClientKeys.get(protection);
    if (!sealedKeys) {
        sealedKeys = new Map();
        sealedClientKeys.set(protection, sealedKeys);
    }
    sealedKeys.set(clientSecretKeyHex, sealed);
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
 * Reads the account's session. A sealed client key needs `protection`, and
 * the browser key it was sealed with: without them the session reads as none.
 */
export async function loadNip46Session(
    storage: Storage,
    pubkeyHex?: string,
    protection?: Nip46ClientKeyProtection,
): Promise<Nip46SessionData | null> {
    const storageKey = getNip46SessionStorageKey(pubkeyHex);
    const data = storage.getItem(storageKey);
    if (!data) return null;
    const saved = parseSavedSession(data);
    if (!saved) return null;

    if (saved.clientSecretKeyHex !== undefined) {
        const session: Nip46SessionData = { ...saved, clientSecretKeyHex: saved.clientSecretKeyHex };
        if (protection) await sealInPlace(storage, storageKey, data, session, protection);
        return session;
    }

    if (!protection) return null;
    const { sealedClientSecretKey, ...rest } = saved;
    try {
        const clientSecretKeyHex = await protection.unseal(sealedClientSecretKey);
        rememberSealed(protection, clientSecretKeyHex, sealedClientSecretKey);
        return { ...rest, clientSecretKeyHex };
    } catch {
        console.warn('nip46_session_client_key_unavailable', { stage: 'unseal', reason: 'unsealable' });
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
    const generation = writeGenerations.get(storage)?.get(storageKey);
    try {
        const sealed = await protection.seal(session.clientSecretKeyHex);
        rememberSealed(protection, session.clientSecretKeyHex, sealed);
        if (writeGenerations.get(storage)?.get(storageKey) !== generation) return;
        if (storage.getItem(storageKey) !== data) return;
        storage.setItem(storageKey, serializeSealed(session, sealed));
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
    pubkeyHex: string | undefined,
    session: Nip46SessionData,
    protection?: Nip46ClientKeyProtection,
): Promise<void> {
    const storageKey = getNip46SessionStorageKey(pubkeyHex);
    const generation = nextGeneration(storage, storageKey);
    if (!protection) {
        storage.setItem(storageKey, JSON.stringify(session));
        return Promise.resolve();
    }

    const sealed = sealedClientKeys.get(protection)?.get(session.clientSecretKeyHex);
    if (sealed) {
        storage.setItem(storageKey, serializeSealed(session, sealed));
        return Promise.resolve();
    }

    const snapshot: Nip46SessionData = { ...session, relays: [...session.relays] };
    return protection.seal(snapshot.clientSecretKeyHex).then(
        (sealedKey) => {
            rememberSealed(protection, snapshot.clientSecretKeyHex, sealedKey);
            if (!isCurrentGeneration(storage, storageKey, generation)) return;
            storage.setItem(storageKey, serializeSealed(snapshot, sealedKey));
        },
        () => {
            if (!isCurrentGeneration(storage, storageKey, generation)) return;
            console.warn('nip46_session_client_key_unprotected', { stage: 'seal', reason: 'unavailable' });
            storage.setItem(storageKey, JSON.stringify(snapshot));
        },
    );
}

export function clearNip46Session(storage: Storage, pubkeyHex?: string): void {
    const storageKey = getNip46SessionStorageKey(pubkeyHex);
    nextGeneration(storage, storageKey);
    storage.removeItem(storageKey);
}
