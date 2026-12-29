<script lang="ts">
    import PostHistoryRelatedEventCard from "../../../components/PostHistoryRelatedEventCard.svelte";
    import { usePostHistoryPreviewCollapse } from "../../../lib/hooks/usePostHistoryPreviewCollapse.svelte";
    import {
        createRelatedPreviewCollapseRegistry,
        setRelatedPreviewCollapseContext,
    } from "../../../lib/hooks/useRelatedPreviewCollapseContext.svelte";
    import type { NostrEvent } from "../../../lib/types";

    interface Props {
        events: NostrEvent[];
    }

    let { events }: Props = $props();
    let container = $state<HTMLElement | null>(null);
    const registry = createRelatedPreviewCollapseRegistry();
    const collapse = usePostHistoryPreviewCollapse<{ eventId: string; content: string }>({
        getShow: () => true,
        getPosts: () => Object.values(registry.entries),
        getContainer: () => container,
    });
    setRelatedPreviewCollapseContext({
        ...collapse,
        registerPreview: registry.registerPreview,
        unregisterPreview: registry.unregisterPreview,
    });
</script>

<div bind:this={container}>
    {#each events as event (event.id)}
        <PostHistoryRelatedEventCard {event} profile={null} />
    {/each}
</div>
