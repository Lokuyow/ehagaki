import { flushSync } from "svelte";
import type { ProfileMetadataCacheEntry } from "../../lib/profileMetadataCache.svelte";

/**
 * Observes `getReactiveEntry(pubkey)` from a real `$effect`, the same way components read it.
 * `values` records every value the effect saw, so tests can check what UI would render.
 */
export function observeReactiveProfileEntry(
    pubkey: string,
    getReactiveEntry: (pubkey: string) => ProfileMetadataCacheEntry | null,
) {
    const values: Array<ProfileMetadataCacheEntry | null> = [];
    const dispose = $effect.root(() => {
        $effect(() => {
            values.push(getReactiveEntry(pubkey));
        });
    });
    flushSync();

    return {
        values,
        latest(): ProfileMetadataCacheEntry | null {
            flushSync();
            return values.at(-1) ?? null;
        },
        dispose,
    };
}
