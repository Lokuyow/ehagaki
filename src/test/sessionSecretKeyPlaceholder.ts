import type { SessionSecretKeySource } from 'keytten-core/sessionSecretKey';

/**
 * Stand-in for `readSessionSecretKey` in suites about posting and delivery.
 * Their fixtures sign with placeholder keys ("nsec1test") that derive to no
 * account, so this skips the account check that
 * `packages/keytten-core/test/sessionSecretKey.test.ts` covers.
 */
export function readSessionSecretKey(
    source: SessionSecretKeySource,
    pubkeyHex: string,
): string | null {
    return source.getFromStore() || source.loadFromStorage(pubkeyHex);
}
