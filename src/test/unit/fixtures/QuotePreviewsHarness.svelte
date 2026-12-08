<script lang="ts">
    import { untrack } from 'svelte';
    import type { RxNostr } from 'rx-nostr';
    import { usePostHistoryQuotePreviews, type PostHistoryQuoteSourceEvent } from '../../../lib/hooks/usePostHistoryQuotePreviews.svelte';
    import type { PostHistoryRelatedTargetResolver } from '../../../lib/postHistoryRelatedTargetResolver.svelte';
    import type { PostHistoryRecord } from '../../../lib/storage/ehagakiDb';
    interface Props { posts: PostHistoryRecord[]; resolver: PostHistoryRelatedTargetResolver; runtime: RxNostr; show?: boolean;
        sourceEvents?: PostHistoryQuoteSourceEvent[]; }
    let { posts, resolver, runtime, show = true, sourceEvents = [] }: Props = $props();
    // rerender() replaces the whole props object; only real value changes should reach the hook.
    const currentShow = $derived(show);
    const currentRuntime = $derived(runtime);
    const quotes = usePostHistoryQuotePreviews({ getShow: () => currentShow, getPosts: () => posts,
        getSourceEvents: () => sourceEvents,
        getRxNostr: () => currentRuntime, getRelayConfig: () => null, relatedTargetResolver: untrack(() => resolver) });
</script>
{#if show}
    {#each posts as post (post.eventId)}
        <p data-testid={`quote-count-${post.eventId}`}>{quotes.getQuotePreviewsByEventId(post.eventId).length}</p>
    {/each}
    {#each [...posts.map(post => post.eventId), ...sourceEvents.map(source => source.event.id)] as sourceId (sourceId)}
        {#each quotes.getQuotePreviewsByEventId(sourceId) as preview (preview.eventId)}
            <div data-testid={sourceId}>
                <p>{preview.status}</p>
                {#if preview.status === 'resolved'}
                    <p>{preview.event.content}</p>
                    <p data-testid="quote-profile">{preview.profile?.name ?? ''}</p>
                    {#each quotes.getNestedQuotePreviews(preview.event.id) as nested (nested.eventId)}
                        <div data-testid={`nested-${preview.event.id}`}>
                            <p>{nested.status}</p>
                            {#if nested.status === 'resolved'}
                                <p>{nested.event.content}</p>
                                <p data-testid="third-level-count">{quotes.getNestedQuotePreviews(nested.event.id).length}</p>
                            {/if}
                        </div>
                    {/each}
                {/if}
            </div>
        {/each}
    {/each}
{/if}
