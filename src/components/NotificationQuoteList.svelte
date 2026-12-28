<script lang="ts">
    import type { PostHistoryQuotePreviewState } from '../lib/hooks/usePostHistoryQuotePreviews.svelte';
    import type { SensitiveBodyLoader } from '../lib/postContentPreview';
    import type { FullscreenMediaItem, NostrEvent } from '../lib/types';
    import NotificationPost from './NotificationPost.svelte';
    import NotificationQuoteList from './NotificationQuoteList.svelte';
    import PostHistoryQuotePreview from './PostHistoryQuotePreview.svelte';

    interface Props {
        previews: PostHistoryQuotePreviewState[];
        /** Quotes of each quoted event. Left out for the last level, a quote of a quote. */
        getNested?: (eventId: string) => PostHistoryQuotePreviewState[];
        sensitiveBody: (event: NostrEvent, relayHints: string[]) => SensitiveBodyLoader | undefined;
        onRetry: (eventId: string) => void;
        onImageOpen: (value: { index: number; mediaList: FullscreenMediaItem[] }) => void;
    }
    let { previews, getNested, sensitiveBody, onRetry, onImageOpen }: Props = $props();
</script>

{#if previews.length > 0}
    <div class="notification-quote-list">
        {#each previews as preview (preview.eventId)}
            {#if preview.status === 'resolved'}
                {@const nested = getNested?.(preview.event.id) ?? []}
                {#snippet nestedQuotes()}
                    <div class="notification-nested-quotes">
                        <NotificationQuoteList previews={nested} {sensitiveBody} {onRetry} {onImageOpen} />
                    </div>
                {/snippet}
                <NotificationPost relayUrls={preview.relayHints} event={preview.event} profile={preview.profile} {onImageOpen}
                    loadSensitiveBody={sensitiveBody(preview.event, preview.relayHints)} keepQuoteUris={!getNested}
                    afterContent={nested.length > 0 ? nestedQuotes : undefined} />
            {:else}
                <PostHistoryQuotePreview {preview} {onImageOpen} onRetry={(eventId) => onRetry(eventId)} />
            {/if}
        {/each}
    </div>
{/if}

<style>
    .notification-quote-list { display: grid; gap: 6px; min-width: 0; }
    .notification-nested-quotes { display: grid; gap: 4px; min-width: 0; }
</style>
