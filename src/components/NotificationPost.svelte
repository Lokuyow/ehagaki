<script lang="ts">
    import { untrack, type Snippet } from 'svelte';
    import { _ } from 'svelte-i18n';
    import { getNotificationPostInteractions } from '../lib/hooks/useNotificationPostInteractions.svelte';
    import { inViewportAction } from '../lib/hooks/inViewportAction.svelte';
    import PostEventMenu from './PostEventMenu.svelte';
    import type { FullscreenMediaItem, NostrEvent, ProfileData } from '../lib/types';
    import PostHistoryRelatedEventCard from './PostHistoryRelatedEventCard.svelte';
    import PostHistoryPostActions from './PostHistoryPostActions.svelte';
    import { repostTargetToPost } from '../lib/postRepostUtils';
    import { buildComposerInteractionRenderModel, isComposerInteractionKind } from '../lib/composerTargetRelatedPreview';
    import { buildPostContentRenderModel, type PostContentRenderModel, type SensitiveBodyLoader } from '../lib/postContentPreview';
    import { stripPostHistoryInlineQuoteUrisForDisplay } from '../lib/postHistoryQuoteUtils';
    import { isZapReceiptKind, parseZapReceipt } from '../lib/zap/zapReceipt';
    import PostPreviewToggleButton from './PostPreviewToggleButton.svelte';
    interface Props {
        event: NostrEvent;
        profile?: ProfileData | null;
        relayUrls?: string[];
        plain?: boolean;
        loadSensitiveBody?: SensitiveBodyLoader;
        onImageOpen: (value: { index: number; mediaList: FullscreenMediaItem[] }) => void;
        /** Keep quote URIs in the text: for the last quote level, whose quotes get no cards. */
        keepQuoteUris?: boolean;
        /** Quote cards drawn inside this card. */
        afterContent?: Snippet;
    }
    let { event, profile = null, relayUrls = [], plain = false, loadSensitiveBody, onImageOpen,
        keepQuoteUris = false, afterContent }: Props = $props();
    const componentId = $props.id();
    const previewId = `notification-preview-${componentId}`;
    const interactions = getNotificationPostInteractions();
    // Collapse measurement and emoji loading are owned by the list, as in post history.
    const preview = interactions.preview!;
    const basePost = $derived(repostTargetToPost(event, relayUrls));
    const deleted = $derived(interactions.isDeleted(event.id));
    const post = $derived(deleted ? { ...basePost, deletedAt: 1 } : basePost);
    const model = $derived(deleted ? buildPostContentRenderModel({ kind: event.kind, sourceContent: $_('postHistory.deleted'), tags: [] }) : isComposerInteractionKind(event.kind) ? buildComposerInteractionRenderModel(event) : buildPostContentRenderModel({ kind: event.kind, sourceContent: event.content, eventId: event.id,
        tags: event.tags, displayContent: keepQuoteUris ? undefined : stripPostHistoryInlineQuoteUrisForDisplay(event) }));
    // The card may show a newer version of a profile or channel, whose text is the one to measure and load emoji for.
    let reportedModel = $state.raw<PostContentRenderModel | null>(null);
    const shownModel = $derived(reportedModel?.metadata ? reportedModel : model);
    const collapseContent = $derived(isZapReceiptKind(event.kind) ? (parseZapReceipt(event)?.comment ?? '')
        : shownModel.metadata ? shownModel.metadata.about ?? '' : event.content);
    const collapsePost = $derived({ eventId: previewId, content: collapseContent });
    const emojiUrls = $derived(shownModel.previewContent.segments.flatMap(segment => segment.type === 'emoji' ? [segment.url] : []));
    $effect(() => {
        const entry = { eventId: previewId, content: collapseContent, emojiUrls };
        untrack(() => interactions.registerPreview(entry));
    });
    $effect(() => () => untrack(() => interactions.unregisterPreview(previewId)));
    let entered = $state(false);
    // Deletion is watched once a card has been near the viewport; leaving it keeps the watch.
    $effect(() => {
        if (!entered) return;
        const target = { eventId: event.id, pubkeyHex: event.pubkey };
        untrack(() => interactions.register(previewId, target));
    });
    $effect(() => () => untrack(() => interactions.unregister(previewId)));
    const callbacks = $derived(interactions.props());
</script>

<div class="notification-post" use:inViewportAction={{ enabled: true, once: true, rootMargin: '160px', onEnterView: () => { entered = true; } }} class:plain>
<PostHistoryRelatedEventCard {event} {profile} relayHints={relayUrls} {model} onModelChange={(value) => { reportedModel = value; }} {onImageOpen} {loadSensitiveBody}
    previewCollapseAction={preview.previewRef} previewCollapseEventId={previewId} previewContentId={previewId}
    isTextCollapsed={!preview.isPostExpanded(collapsePost)}
    emojiLoadStateByUrl={preview.emojiLoadStateByUrl} emojiImageMetaByUrl={preview.emojiImageMetaByUrl} {afterContent}>
    {#snippet textOverlay()}
        <PostPreviewToggleButton placement="overlay" visible={preview.shouldCollapsePost(collapsePost)}
            expanded={preview.isPostExpanded(collapsePost)} controls={previewId}
            onToggle={() => preview.togglePostExpanded(previewId)} />
    {/snippet}
    {#snippet footerActions()}
        {#if !callbacks.readOnly}
            <PostHistoryPostActions {post} onReplyPost={!post.deletedAt && event.kind !== 42 ? callbacks.onReplyPost : undefined}
                onQuotePost={!post.deletedAt && event.kind !== 42 ? callbacks.onQuotePost : undefined} onReactionPost={callbacks.onReactionPost}
                onZapPost={callbacks.onZapPost} />
        {/if}
    {/snippet}
    {#snippet footerMenu()}
        <PostEventMenu {post} readOnly={callbacks.readOnly} owner={callbacks.pubkeyHex} rxNostr={callbacks.rxNostr} relayConfig={callbacks.relayConfig}
            operations={interactions.operations} active={interactions.active} onDeleted={interactions.deleted}
            onRepost={callbacks.onRepostPost} repostPending={callbacks.repostPending} />
    {/snippet}
</PostHistoryRelatedEventCard>

</div>
<style>
    .notification-post { min-width: 0; }
    .plain > :global(.post-history-related-card) {
        --post-history-related-card-bg: var(--dialog-bg);
        --post-history-related-card-pad-start: 0px;
        --post-history-related-card-pad-end: 0px;
        border-inline-start: 0;
        background: transparent;
        margin-inline-start: 0;
    }
    .notification-post.plain > :global(.post-history-related-card) > :global(.post-history-related-card-body) { padding-inline: 0; padding-bottom: 0; }
    .plain > :global(.post-history-related-card) > :global(.post-history-related-card-body) > :global(.post-preview-footer-container) > :global(.post-preview-footer),
    .plain > :global(.post-history-related-card) > :global(.post-history-related-card-body) > :global(.post-content-preview) > :global(.post-content-preview-footer) > :global(.post-preview-footer-container) > :global(.post-preview-footer) { margin-inline: 0; padding-inline-start: 0; }
</style>
