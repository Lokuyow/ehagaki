import type { RxNostr } from "rx-nostr";
import { profileMetadataCache } from "../profileMetadataCache.svelte";

/** Raw kind 0 content of a Zap recipient. Entries restored from IndexedDB keep no raw content, so those are fetched again. */
export async function loadZapRecipientMetadataRaw(
    pubkey: string,
    options: { rxNostr?: RxNostr; relayHints: string[]; signal?: AbortSignal },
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
