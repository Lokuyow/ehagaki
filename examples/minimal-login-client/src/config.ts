import { NIP46_DEFAULT_NOSTRCONNECT_RELAYS } from "@ehagaki/nostr-login-core/nip46/constants";
import { sanitizeNip46NostrConnectRelays } from "@ehagaki/nostr-login-core/nip46/relayUrls";
import { normalizeExternalRelayUrl } from "@ehagaki/nostr-login-core/relayUrl";

/**
 * Relays the example publishes to when the page URL names none. They must
 * pass the package's relay check (`normalizeExternalRelayUrl`), which refuses
 * decommissioned relays.
 */
export const DEFAULT_RELAYS = ["wss://nos.lol/", "wss://yabu.me/"];

/**
 * What the example asks a remote signer for: the public key, and signing the
 * kind 1 notes it publishes.
 */
export const NIP46_PERMISSIONS = ["get_public_key", "sign_event:1"];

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

/**
 * The relays for a nostrconnect:// URI: each `?nip46-relay=` of the page URL,
 * or the package's defaults (`NIP46_DEFAULT_NOSTRCONNECT_RELAYS`).
 */
export function readNostrConnectRelays(search: string): string[] {
    const relays = sanitizeNip46NostrConnectRelays(new URLSearchParams(search).getAll("nip46-relay"));
    return relays.length > 0 ? relays : [...NIP46_DEFAULT_NOSTRCONNECT_RELAYS];
}
