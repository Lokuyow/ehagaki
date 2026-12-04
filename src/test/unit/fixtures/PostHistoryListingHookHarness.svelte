<script lang="ts">
    import { untrack } from "svelte";
    import type { RxNostr } from "rx-nostr";
    import { usePostHistoryListing } from "../../../lib/hooks/usePostHistoryListing.svelte";

    interface Props {
        show: boolean;
        pubkeyHex: string;
        rxNostr?: RxNostr | undefined;
        onReady: (history: ReturnType<typeof usePostHistoryListing>) => void;
    }

    let { show, pubkeyHex, rxNostr = undefined, onReady }: Props = $props();

    const history = usePostHistoryListing({
        getShow: () => show,
        getSessionOpen: () => show,
        getPubkeyHex: () => pubkeyHex,
        getRxNostr: () => rxNostr,
        getRelayConfig: () => undefined,
    });

    untrack(() => onReady(history));
</script>

{#each history.posts as post (post.eventId)}
    <p>{post.content}</p>
{/each}
