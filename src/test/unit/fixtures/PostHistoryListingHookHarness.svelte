<script lang="ts">
    import { untrack } from "svelte";
    import type { RxNostr } from "rx-nostr";
    import type { RelayConfig } from "../../../lib/types";
    import { usePostHistoryListing } from "../../../lib/hooks/usePostHistoryListing.svelte";

    interface Props {
        show: boolean;
        pubkeyHex: string;
        rxNostr?: RxNostr | undefined;
        relayConfig?: RelayConfig | undefined;
        onReady: (history: ReturnType<typeof usePostHistoryListing>) => void;
    }

    let {
        show,
        pubkeyHex,
        rxNostr = undefined,
        relayConfig = undefined,
        onReady,
    }: Props = $props();

    const history = usePostHistoryListing({
        getShow: () => show,
        getSessionOpen: () => show,
        getPubkeyHex: () => pubkeyHex,
        getRxNostr: () => rxNostr,
        getRelayConfig: () => relayConfig,
    });

    untrack(() => onReady(history));
</script>

{#each history.posts as post (post.eventId)}
    <p>{post.content}</p>
{/each}
