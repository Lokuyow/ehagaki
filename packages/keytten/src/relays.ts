import { isLoopbackRelayHostname } from "keytten-core/nip46/relayUrls";
import { normalizeExternalRelayUrlCandidate } from "keytten-core/relayUrl";

/**
 * The usable relays of a page's option, each once: `wss://`, or `ws://` on
 * this device. The page decides which, so none is left out as closed.
 */
export function readRelays(relays: readonly string[]): string[] {
    return [...new Set(relays.map(normalizeExternalRelayUrlCandidate).filter((relay) => {
        if (relay === null) return false;
        const { protocol, hostname } = new URL(relay);
        return protocol === "wss:" || isLoopbackRelayHostname(hostname);
    }))] as string[];
}
