import { derivePublicKeyFromNsec } from '../utils/nostrUtils';

/** Where the nsec of an nsec session can be read from. */
export interface SessionSecretKeySource {
    /** The nsec held in memory, if any. It may belong to another account. */
    getFromStore(): string | null;
    /** The nsec saved for the account. */
    loadFromStorage(pubkeyHex: string): string | null;
}

/**
 * Reads the nsec of the account `pubkeyHex`: the in-memory key when it belongs
 * to that account, otherwise the key saved for it. A key that derives to
 * another account is never returned, so a stale in-memory key cannot sign for
 * the session.
 */
export function readSessionSecretKey(
    source: SessionSecretKeySource,
    pubkeyHex: string,
): string | null {
    if (!pubkeyHex) {
        return null;
    }

    const belongsToSession = (key: string | null): key is string =>
        !!key && derivePublicKeyFromNsec(key).hex === pubkeyHex;

    const currentKey = source.getFromStore();
    if (belongsToSession(currentKey)) {
        return currentKey;
    }

    const savedKey = source.loadFromStorage(pubkeyHex);
    return belongsToSession(savedKey) ? savedKey : null;
}
