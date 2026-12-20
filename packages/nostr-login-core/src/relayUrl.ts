// Subpath import keeps the startup graph off the nostr-tools barrel bundle.
import { normalizeURL } from "nostr-tools/utils";

const ALLOWED_EXTERNAL_RELAY_PROTOCOLS = new Set(["ws:", "wss:"]);

/** Relays confirmed shut down. Add them as normalized root URLs. */
export const DECOMMISSIONED_RELAYS = [
    "wss://relay.damus.io/",
    "wss://relay.nostr.band/",
    "wss://nrelay.c-stellar.net/",
    "wss://nrelay-jp.c-stellar.net/",
] as const;

const DECOMMISSIONED_RELAY_URLS = new Set<string>(DECOMMISSIONED_RELAYS);

/**
 * A relay URL from outside input, normalized, if it is a ws:// or wss:// URL
 * with a host and no credentials. It does not check whether the relay is
 * decommissioned.
 */
export function normalizeExternalRelayUrlCandidate(url: string): string | null {
    if (typeof url !== "string") {
        return null;
    }

    const trimmed = url.trim();
    if (!trimmed) {
        return null;
    }

    try {
        if (trimmed.includes("://")) {
            const explicitUrl = new URL(trimmed);
            if (!ALLOWED_EXTERNAL_RELAY_PROTOCOLS.has(explicitUrl.protocol)) {
                return null;
            }
            if (explicitUrl.username || explicitUrl.password) {
                return null;
            }
        }

        const normalized = normalizeURL(trimmed);
        const normalizedUrl = new URL(normalized);
        if (!ALLOWED_EXTERNAL_RELAY_PROTOCOLS.has(normalizedUrl.protocol)) {
            return null;
        }
        if (!normalizedUrl.hostname) {
            return null;
        }
        if (normalizedUrl.username || normalizedUrl.password) {
            return null;
        }

        return normalized;
    } catch {
        return null;
    }
}

/** Whether the URL names a relay in `DECOMMISSIONED_RELAYS`. */
export function isDecommissionedRelayUrl(url: string): boolean {
    const normalized = normalizeExternalRelayUrlCandidate(url);
    return normalized !== null && DECOMMISSIONED_RELAY_URLS.has(normalized);
}

/** A usable relay URL from outside input, normalized, or null. */
export function normalizeExternalRelayUrl(url: string): string | null {
    const normalized = normalizeExternalRelayUrlCandidate(url);
    return normalized && !DECOMMISSIONED_RELAY_URLS.has(normalized) ? normalized : null;
}
