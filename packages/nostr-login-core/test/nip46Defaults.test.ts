import { describe, expect, it } from 'vitest';
import { NIP46_DEFAULT_NOSTRCONNECT_RELAYS } from '@ehagaki/nostr-login-core/nip46/constants';
import { sanitizeNip46NostrConnectRelays } from '@ehagaki/nostr-login-core/nip46/relayUrls';

describe('NIP46_DEFAULT_NOSTRCONNECT_RELAYS', () => {
    it('is frozen, and every relay passes the nostrconnect relay check', () => {
        expect(Object.isFrozen(NIP46_DEFAULT_NOSTRCONNECT_RELAYS)).toBe(true);
        expect(NIP46_DEFAULT_NOSTRCONNECT_RELAYS.length).toBeGreaterThan(0);
        expect(sanitizeNip46NostrConnectRelays([...NIP46_DEFAULT_NOSTRCONNECT_RELAYS]))
            .toEqual([...NIP46_DEFAULT_NOSTRCONNECT_RELAYS]);
    });
});
