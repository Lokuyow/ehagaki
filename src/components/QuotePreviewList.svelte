<script lang="ts">
    import type { PostHistoryQuotePreviewState } from "../lib/hooks/usePostHistoryQuotePreviews.svelte";
    import type {
        PostContentEmojiImageMeta,
        PostContentEmojiLoadState,
        PostContentRenderModel,
    } from "../lib/postContentPreview";
    import type { FullscreenMediaItem, NostrEvent } from "../lib/types";
    import PostHistoryQuotePreview from "./PostHistoryQuotePreview.svelte";
    import QuotePreviewList from "./QuotePreviewList.svelte";

    /** Display-only quote cards, nested once: a quote of a quote is the last level. */
    interface Props {
        previews: PostHistoryQuotePreviewState[];
        getModel: (eventId: string) => PostContentRenderModel | undefined;
        /** Quotes of each quoted event. Left out for the last level. */
        getNestedPreviews?: (eventId: string) => PostHistoryQuotePreviewState[];
        getNestedModel?: (eventId: string) => PostContentRenderModel | undefined;
        getSensitiveBodyLoader?: (event: NostrEvent, relayHints: string[]) => (() => Promise<string | null>) | undefined;
        emojiLoadStateByUrl?: Record<string, PostContentEmojiLoadState | undefined>;
        emojiImageMetaByUrl?: Record<string, PostContentEmojiImageMeta | undefined>;
        onImageOpen?: (params: { index: number; mediaList: FullscreenMediaItem[] }) => void;
        onRetry: (eventId: string) => void;
    }

    let {
        previews,
        getModel,
        getNestedPreviews = undefined,
        getNestedModel = undefined,
        getSensitiveBodyLoader = undefined,
        emojiLoadStateByUrl = {},
        emojiImageMetaByUrl = {},
        onImageOpen = undefined,
        onRetry,
    }: Props = $props();
</script>

{#if previews.length > 0}
    <div class="quote-preview-list">
        {#each previews as preview (preview.eventId)}
            {@const nested = preview.status === "resolved" ? getNestedPreviews?.(preview.event.id) ?? [] : []}
            {#snippet nestedQuotes()}
                <QuotePreviewList previews={nested} getModel={getNestedModel ?? getModel}
                    {getSensitiveBodyLoader} {emojiLoadStateByUrl} {emojiImageMetaByUrl} {onImageOpen} {onRetry} />
            {/snippet}
            <PostHistoryQuotePreview
                {preview}
                model={preview.status === "resolved" ? getModel(preview.event.id) : undefined}
                loadSensitiveBody={preview.status === "resolved"
                    ? getSensitiveBodyLoader?.(preview.event, preview.relayHints) : undefined}
                {emojiLoadStateByUrl}
                {emojiImageMetaByUrl}
                {onImageOpen}
                {onRetry}
                afterContent={nested.length > 0 ? nestedQuotes : undefined}
            />
        {/each}
    </div>
{/if}

<style>
    .quote-preview-list {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
    }
</style>
