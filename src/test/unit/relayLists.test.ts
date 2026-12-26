import { describe, expect, it } from 'vitest';

import { FALLBACK_RELAYS } from '../../lib/relayLists';
import { DECOMMISSIONED_RELAYS } from 'keytten-core/relayUrl';
import { RelayConfigUtils } from '../../lib/relayConfigUtils';

describe('relay lists', () => {
    it('has no decommissioned relay among the fallback relays', () => {
        expect(FALLBACK_RELAYS.filter((relay) => (DECOMMISSIONED_RELAYS as readonly string[]).includes(relay))).toEqual([]);
    });

    it('filters a decommissioned relay from externally supplied configuration with or without a trailing slash', () => {
        expect(RelayConfigUtils.filterDecommissionedRelayConfig([
            'wss://relay.nostr.band',
            'wss://relay.nostr.band/',
            'wss://relay.example.com',
        ])).toEqual(['wss://relay.example.com']);
    });

    // It was on the list until December 2026, though it runs.
    it('keeps Damus in the relays of a user', () => {
        const config = { 'wss://relay.damus.io/': { read: true, write: true } };
        expect(RelayConfigUtils.filterDecommissionedRelayConfig(config)).toEqual(config);
        expect(RelayConfigUtils.normalizeExternalRelayUrl('wss://relay.damus.io')).toBe('wss://relay.damus.io/');
    });
});
