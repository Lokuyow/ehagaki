import { normalizeExternalRelayUrl } from "@ehagaki/nostr-login-core/relayUrl";

/** Relays the example publishes to when the page URL names none. */
export const DEFAULT_RELAYS = ["wss://relay.damus.io/", "wss://nos.lol/"];

/** What the example calls itself to the passkey manager. */
export const CLIENT_NAME = "nostr-login-core minimal client";

/**
 * The relays to publish to: each `?relay=` of the page URL that passes the
 * package's relay URL check, or the defaults.
 */
export function readRelays(search: string): string[] {
    const relays = new URLSearchParams(search)
        .getAll("relay")
        .map((url) => normalizeExternalRelayUrl(url))
        .filter((url): url is string => url !== null);
    return relays.length > 0 ? [...new Set(relays)] : DEFAULT_RELAYS;
}
