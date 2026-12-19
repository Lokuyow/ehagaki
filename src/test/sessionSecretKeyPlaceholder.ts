import type { SessionSecretKeySource } from '@ehagaki/nostr-login-core/sessionSecretKey';

/**
 * Stand-in for `readSessionSecretKey` in suites about posting and delivery.
 * Their fixtures sign with placeholder keys ("nsec1test") that derive to no
 * account, so this skips the account check that
 * `packages/nostr-login-core/test/sessionSecretKey.test.ts` covers.
 */
export function readSessionSecretKey(
    source: SessionSecretKeySource,
    pubkeyHex: string,
): string | null {
    return source.getFromStore() || source.loadFromStorage(pubkeyHex);
}
