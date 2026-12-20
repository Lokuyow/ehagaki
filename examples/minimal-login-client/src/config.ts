import { sanitizeNip46NostrConnectRelays } from "@ehagaki/nostr-login-core/nip46Service";
import { normalizeExternalRelayUrl } from "@ehagaki/nostr-login-core/relayUrl";

/**
 * Relays the example publishes to when the page URL names none. They must
 * pass the package's relay check (`normalizeExternalRelayUrl`), which refuses
 * decommissioned relays.
 */
export const DEFAULT_RELAYS = ["wss://nos.lol/", "wss://yabu.me/"];

/**
 * Relays a nostrconnect:// URI offers the remote signer when the page URL
 * names none: eHagaki's candidates (`src/lib/nip46ConnectUiUtils.ts`), which
 * the package does not ship. The URI keeps the ones that answer first.
 */
export const DEFAULT_NOSTRCONNECT_RELAYS = [
    "wss://nostr.oxtr.dev/",
    "wss://theforest.nostr1.com/",
    "wss://relay.primal.net/",
    "wss://ephemeral.snowflare.cc/",
];

/** What the example calls itself to the passkey manager and to remote signers. */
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

/** The relays for a nostrconnect:// URI: each `?nip46-relay=` of the page URL, or the defaults. */
export function readNostrConnectRelays(search: string): string[] {
    const relays = sanitizeNip46NostrConnectRelays(new URLSearchParams(search).getAll("nip46-relay"));
    return relays.length > 0 ? relays : DEFAULT_NOSTRCONNECT_RELAYS;
}
