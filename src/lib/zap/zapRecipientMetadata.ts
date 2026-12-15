import type { RxNostr } from "rx-nostr";
import { profileMetadataCache } from "../profileMetadataCache.svelte";

export interface ZapRecipientMetadataLoadOptions {
    rxNostr?: RxNostr;
    relayHints: string[];
    signal?: AbortSignal;
}

export interface ZapRecipientMetadataPlan {
    /** Session kind 0 already available synchronously (fresh or stale). */
    initialMetadataRaw: string | null;
    /** Authoritative metadataRaw once any needed relay refresh completes. */
    metadataRawPromise: Promise<string | null>;
}

/** Raw kind 0 content of a Zap recipient. Entries restored from IndexedDB keep no raw content, so those are fetched again. */
export async function loadZapRecipientMetadataRaw(
    pubkey: string,
    options: ZapRecipientMetadataLoadOptions,
): Promise<string | null> {
    const cached = profileMetadataCache.getReactiveEntry(pubkey)?.metadataRaw;
    if (cached) return cached;
    await profileMetadataCache.getProfile(pubkey, {
        rxNostr: options.rxNostr,
        additionalRelays: options.relayHints,
        forceRefresh: true,
        signal: options.signal,
    });
    return profileMetadataCache.getReactiveEntry(pubkey)?.metadataRaw ?? null;
}

/**
 * Inspects session cache for a recipient's kind 0.
 * - Fresh session `metadataRaw`: resolves immediately without relay queries.
 * - Stale session `metadataRaw` (with `rxNostr`): returns `initialMetadataRaw` so LNURL resolution
 *   can start concurrently while kind 0 refreshes from relays.
 * - Missing `metadataRaw` (e.g. IndexedDB-restored): refreshes from relays with `forceRefresh: true`.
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
        return {
            initialMetadataRaw: cached,
            metadataRawPromise: Promise.resolve(cached),
        };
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

    return {
        initialMetadataRaw: cached,
        metadataRawPromise,
    };
}
