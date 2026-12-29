<script lang="ts">
    import { untrack } from "svelte";
    import type { RxNostr } from "rx-nostr";
    import { usePostHistoryRelatedReactions } from "../../../lib/hooks/usePostHistoryRelatedReactions.svelte";
    import type { PostHistoryRelatedReactionCardTarget } from "../../../lib/hooks/usePostHistoryRelatedReactions.svelte";
    import type { RelayConfig } from "../../../lib/types";

    interface Props {
        show: boolean;
        pubkeyHex: string;
        rxNostr: RxNostr;
        relayConfig: RelayConfig;
        targets: PostHistoryRelatedReactionCardTarget[];
        readOlderPages?: boolean;
        ensureProfile?: (pubkey: string, relayHints?: string[]) => null;
        onReady?: (state: ReturnType<typeof usePostHistoryRelatedReactions>) => void;
    }

    let { show, pubkeyHex, rxNostr, relayConfig, targets, readOlderPages, ensureProfile = () => null, onReady }: Props = $props();
    const state = usePostHistoryRelatedReactions({
        getShow: () => show,
        getPubkeyHex: () => pubkeyHex,
        getRxNostr: () => rxNostr,
        getRelayConfig: () => relayConfig,
        getTargets: () => targets,
        profileSync: {
            subscribe: () => () => undefined,
            ensureProfile: (pubkey: string, relayHints?: string[]) => ensureProfile(pubkey, relayHints),
        } as any,
        readOlderPages: untrack(() => readOlderPages),
    });
    untrack(() => onReady?.(state));
</script>

{#if show}
    {#each targets as target, index (index)}
        <output data-testid={`reaction-${target.eventId}`}>
            {state.isLoaded(target.eventId) ? state.getReadModel(target.eventId)?.totalCount ?? 0 : "loading"}
        </output>
    {/each}
{/if}
