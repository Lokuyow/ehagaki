<script lang="ts">
    import { _ } from "svelte-i18n";
    import type { Snippet } from "svelte";
    import type { PostHistoryRecord } from "../lib/storage/ehagakiDb";
    import type { RepostPreviewState } from "../lib/hooks/usePostHistoryRepostPreviews.svelte";
    import type { FullscreenMediaItem } from "../lib/types";
    import type { PostContentRenderModel } from "../lib/postContentPreview";
    import { repostTargetToPost } from "../lib/postRepostUtils";
    import PostHistoryRelatedEventCard from "./PostHistoryRelatedEventCard.svelte";
    import PostHistoryPostActions from "./PostHistoryPostActions.svelte";
    import PostHistoryPreviewFooter from './PostHistoryPreviewFooter.svelte';
    import { formatPostedAtCompact } from '../lib/postHistoryDialogUtils';
    import Button from "./Button.svelte";
    import ProfileReferenceCard from "./ProfileReferenceCard.svelte";
    import { parseProfileInteractionTarget } from "../lib/profileReference";
    interface Props {
        post: PostHistoryRecord; preview: Omit<RepostPreviewState, "saveFailed"> & { saveFailed?: boolean };
        menu?: Snippet<[PostHistoryRecord, string]>;
        footerMenu?: Snippet<[PostHistoryRecord]>;
        author?: Snippet;
        channelText?: string | null;
        model?: PostContentRenderModel;
        /** Quotes of the repost target, drawn inside its card. */
        targetQuotes?: Snippet<[PostHistoryRecord]>;
        targetLabel?: string | null;
        onRetry: () => void;
        onReplyPost?: (post: PostHistoryRecord) => void | Promise<void>;
        onQuotePost?: (post: PostHistoryRecord) => void;
        onReactionPost?: (post: PostHistoryRecord) => boolean | Promise<boolean>;
        onZapPost?: (post: PostHistoryRecord) => void;
        reactionExtras?: Snippet<[PostHistoryRecord]>;
        reactionDetails?: Snippet<[PostHistoryRecord]>;
        loadSensitiveBody?: () => Promise<string | null>;
        scrollRoot?: HTMLElement | null;
        onImageOpen?: (params: { index: number; mediaList: FullscreenMediaItem[] }) => void;
        emojiLoadStateByUrl?: Record<string, import("../lib/postContentPreview").PostContentEmojiLoadState | undefined>;
        emojiImageMetaByUrl?: Record<string, import("../lib/postContentPreview").PostContentEmojiImageMeta | undefined>;
    }
    let { post, preview, menu, footerMenu, author, channelText = null, model, targetQuotes, targetLabel = null, onRetry, onReplyPost, onQuotePost, onReactionPost, onZapPost, reactionExtras: renderReactionExtras, reactionDetails: renderReactionDetails, loadSensitiveBody,
        scrollRoot = null, onImageOpen, emojiLoadStateByUrl = {}, emojiImageMetaByUrl = {} }: Props = $props();
    const target = $derived(preview.event ? repostTargetToPost(preview.event, preview.relayHints) : null);
    // A profile is also shown when the reposted one is gone from the relays.
    const profileTarget = $derived(post.deletedAt === undefined ? parseProfileInteractionTarget(post) : null);
    const showProfileCard = $derived(!!profileTarget
        && ["loading", "not-found", "error", "unsupported-reference"].includes(preview.status));
    const message = $derived(preview.status === "deleted" ? "repost.targetDeleted"
        : preview.status === "unsupported-target-kind" ? "repost.targetUnsupported"
        : preview.status === "unsupported-reference" ? "repost.referenceUnsupported"
        : preview.status === "invalid-reference" || preview.status === "invalid-target" || preview.status === "outer-target-kind-mismatch" ? "repost.targetInvalid"
        : preview.status === "loading" ? "repost.targetLoading" : "repost.targetMissing");
    const showOuterFooter = $derived(
        post.deletedAt === undefined && Boolean(onReplyPost || onQuotePost || onReactionPost || onZapPost || footerMenu || menu),
    );
</script>
{#snippet repostLabel()}
    <div class="post-history-repost-label">
        <span class="post-history-repost-title">
            {@render author?.()}
            <span
                class="post-history-repost-icon svg-icon"
                role="img"
                aria-label={$_("repost.entry")}
                title={$_("repost.entry")}
            ></span>
        </span>
        {#if post.deletedAt !== undefined}
            {@render menu?.(post, `repost-outer:${post.eventId}`)}
        {/if}
    </div>
{/snippet}
<div class="post-history-repost" data-repost-event-id={post.eventId}>
    {#if showOuterFooter}
        <PostHistoryPreviewFooter
            formattedDate={formatPostedAtCompact(post.postedAt)}
            leading={repostLabel}
            wideLeading={!!author}
        >
            {#snippet actions()}
                <PostHistoryPostActions {post} {onReplyPost} {onQuotePost} {onReactionPost} {onZapPost}>
                    {#snippet reactionExtras()}{@render renderReactionExtras?.(post)}{/snippet}
                </PostHistoryPostActions>
            {/snippet}
            {#snippet trailing()}
                {#if footerMenu}
                    {@render footerMenu(post)}
                {:else}
                    {@render menu?.(post, `repost-outer:${post.eventId}`)}
                {/if}
            {/snippet}
        </PostHistoryPreviewFooter>
        {@render renderReactionDetails?.(post)}
    {:else}
        {@render repostLabel()}
    {/if}
    {#if post.deletedAt !== undefined}
        <p>{$_("postHistory.deleted")}</p>
    {:else if preview.status === "resolved" && preview.event && target}
        <PostHistoryRelatedEventCard event={preview.event} profile={preview.profile} relayHints={preview.relayHints} {model} {loadSensitiveBody}
            {scrollRoot} {onImageOpen} {emojiLoadStateByUrl} {emojiImageMetaByUrl}>
            {#snippet topActions()}
                {#if targetLabel}<div class="repost-target-label">{targetLabel}</div>{/if}
                {#if channelText}
                    <div class="repost-channel-row">
                        <span>{$_("postHistory.channel")}</span>
                        <strong>{channelText}</strong>
                    </div>
                {/if}
            {/snippet}
            {#snippet footerActions()}
                <PostHistoryPostActions post={target} {onReplyPost} {onQuotePost} {onReactionPost} {onZapPost}>
                    {#snippet reactionExtras()}{@render renderReactionExtras?.(target)}{/snippet}
                </PostHistoryPostActions>
            {/snippet}
            {#snippet footerDetails()}{@render renderReactionDetails?.(target)}{/snippet}
            {#snippet footerMenu()}{@render menu?.(target, `repost-target:${post.eventId}:${target.eventId}`)}{/snippet}
            {#snippet afterContent()}{@render targetQuotes?.(target)}{/snippet}
        </PostHistoryRelatedEventCard>
        {#if "saveFailed" in preview && preview.saveFailed}
            <p role="status">{$_("repost.targetSaveFailed")}</p>
            <Button onClick={onRetry}>{$_("repost.retrySave")}</Button>
        {/if}
    {:else if showProfileCard && profileTarget}
        <ProfileReferenceCard profile={profileTarget} />
    {:else}
        <p role="status">{$_(message)}</p>
        {#if preview.status === "not-found" || preview.status === "error" || preview.status === "invalid-target"}
            <Button onClick={onRetry}>{$_("postHistory.contextRetry")}</Button>
        {/if}
    {/if}
</div>
<style>
    .post-history-repost { min-width: 0; }
    .post-history-repost > :global(.post-history-related-card) {
        --post-history-related-card-bg: var(--post-history-focused-bg, var(--dialog-bg));
        border-inline-start: 0;
        background: transparent;
        margin-inline-start: 0;
    }
    .repost-target-label { padding: 4px 6px; color: var(--text-muted); }
    .repost-channel-row { display: flex; flex-wrap: wrap; gap: 6px; padding: 4px 6px; overflow-wrap: anywhere; }
    .post-history-repost-label {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        min-width: 0;
        color: var(--btn-post-preview-action);
    }
    .post-history-repost-title { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .post-history-repost > .post-history-repost-label .post-history-repost-title { padding-left: 6px; }
    .post-history-repost-icon {
        --icon-size: 20px;
        --svg: color-mix(in srgb, var(--theme), transparent 45%);
        --icon-hover-color: var(--svg);
        --icon-selected-hover-color: var(--svg);
        flex: 0 0 20px;
        mask-image: url("/icons/repost.svg");
    }
    :global(.post-history-repost-label .post-history-menu-trigger) {
        inline-size: 28px;
        block-size: 28px;
        min-inline-size: 28px;
        min-block-size: 28px;
        flex: 0 0 28px;
        padding: 0;
    }
</style>
