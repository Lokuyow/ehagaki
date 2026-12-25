<script lang="ts">
    import { usePostHistoryDialogViewport } from '../../../lib/hooks/usePostHistoryDialogViewport.svelte';
    let { ready, pubkeyHex, posts }: {
        ready: (api: ReturnType<typeof usePostHistoryDialogViewport>, container: HTMLDivElement) => void;
        pubkeyHex: string;
        posts: { eventId: string; postedAt: number }[];
    } = $props();
    let container = $state<HTMLDivElement | null>(null);
    const viewport = usePostHistoryDialogViewport({
        getShow: () => true,
        getPubkeyHex: () => pubkeyHex,
        getPosts: () => posts,
        getLocale: () => 'ja',
        getContainer: () => container,
        getIsSearchMode: () => false,
        getSearchQuery: () => '',
    });
    $effect(() => { if (container) ready(viewport, container); });
</script>
<div class="dialog">
    <div class="post-history-container" bind:this={container}>
        {#each posts as post (post.eventId)}
            <div data-post-history-event-id={post.eventId} data-post-history-posted-at={post.postedAt}
                data-post-history-thread-anchor-scope-id={post.eventId} data-post-history-thread-anchor-event-id={post.eventId}></div>
        {/each}
    </div>
</div>
