import type { RxNostr } from "rx-nostr";
import { profileMetadataCache } from "../profileMetadataCache.svelte";

export interface ZapRecipientMetadataLoadOptions {
    rxNostr?: RxNostr;
    relayHints: string[];
    signal?: AbortSignal;
}

export interface ZapRecipientMetadataPlan {
    /** Raw kind 0 content already in the session, fresh or stale. null when there is none. */
    initialMetadataRaw: string | null;
    /** Raw kind 0 content to trust: the session copy, or the result of the relay refresh. */
    metadataRawPromise: Promise<string | null>;
}

/**
 * Raw kind 0 content of a Zap recipient.
 * - Fresh session content is used without asking relays.
 * - Stale session content is returned as `initialMetadataRaw` (so the LNURL-pay request can start)
 *   while the kind 0 is refreshed. Without `rxNostr` there is nothing to refresh with, so it is used as is.
 * - Entries restored from IndexedDB keep no raw content, so those are refreshed from relays.
 */
export function planZapRecipientMetadataLoad(
    pubkey: string,
    options: ZapRecipientMetadataLoadOptions,
    now: () => number = Date.now,
): ZapRecipientMetadataPlan {
    const entry = profileMetadataCache.getReactiveEntry(pubkey);
    const cached = entry?.metadataRaw ?? null;
    const isStale = typeof entry?.staleAtMs === "number" && entry.staleAtMs <= now();

    if (cached && (!isStale || !options.rxNostr)) {
        return { initialMetadataRaw: cached, metadataRawPromise: Promise.resolve(cached) };
    }

    const metadataRawPromise = (async () => {
        await profileMetadataCache.getProfile(pubkey, {
            rxNostr: options.rxNostr,
            additionalRelays: options.relayHints,
            forceRefresh: true,
            signal: options.signal,
        });
        return profileMetadataCache.getReactiveEntry(pubkey)?.metadataRaw ?? null;
    })();
    return { initialMetadataRaw: cached, metadataRawPromise };
}
