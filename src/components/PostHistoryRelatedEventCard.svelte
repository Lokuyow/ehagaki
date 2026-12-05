<script lang="ts">
    import type { Snippet } from "svelte";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import PostContentPreview from "./PostContentPreview.svelte";
    import PostHistoryPreviewFooter from "./PostHistoryPreviewFooter.svelte";
    import { formatPostedAt } from "../lib/postHistoryDialogUtils";
    import {
        buildPostContentRenderModel,
        type PostContentEmojiImageMeta,
        type PostContentEmojiLoadState,
        type PostContentRenderModel,
    } from "../lib/postContentPreview";
    import type { PostHistoryMediaRecord } from "../lib/storage/ehagakiDb";
    import type {
        FullscreenMediaItem,
        NostrEvent,
        ProfileData,
    } from "../lib/types";
    import { formatShortNpub } from "../lib/utils/nostrUtils";

    interface Props {
        event: NostrEvent;
        profile?: ProfileData | null;
        media?: PostHistoryMediaRecord[];
        model?: PostContentRenderModel;
        loadSensitiveBody?: () => Promise<string | null>;
        emojiLoadStateByUrl?: Record<
            string,
            PostContentEmojiLoadState | undefined
        >;
        emojiImageMetaByUrl?: Record<
            string,
            PostContentEmojiImageMeta | undefined
        >;
        scrollRoot?: HTMLElement | null;
        isTextCollapsed?: boolean;
        previewCollapseAction?: (node: HTMLDivElement, eventId: string) => { destroy?: () => void } | void;
        previewCollapseEventId?: string;
        previewContentId?: string;
        textOverlay?: Snippet;
        /** Drawn inside the content, after text and media: quoted events. */
        afterContent?: Snippet;
        onImageOpen?: (params: {
            index: number;
            mediaList: FullscreenMediaItem[];
        }) => void;
        topActions?: Snippet;
        footerLeftExtras?: Snippet;
        footerActions?: Snippet;
        footerDetails?: Snippet;
        footerMenu?: Snippet;
    }

    let {
        event,
        profile = null,
        media = undefined,
        model = undefined,
        loadSensitiveBody = undefined,
        emojiLoadStateByUrl = {},
        emojiImageMetaByUrl = {},
        scrollRoot = null,
        isTextCollapsed = false,
        previewCollapseAction = undefined,
        previewCollapseEventId = undefined,
        previewContentId = undefined,
        textOverlay = undefined,
        afterContent = undefined,
        onImageOpen = undefined,
        topActions = undefined,
        footerLeftExtras = undefined,
        footerActions = undefined,
        footerDetails = undefined,
        footerMenu = undefined,
    }: Props = $props();

    let authorName = $derived.by(() => {
        const displayName =
            profile?.displayName?.trim() || profile?.name?.trim();
        if (displayName) {
            return displayName;
        }

        return formatShortNpub(event.pubkey);
    });
    let previewModel = $derived.by(() =>
        model ??
            buildPostContentRenderModel({
                kind: event.kind,
                sourceContent: event.content,
                tags: event.tags,
                media,
            }),
    );
    let postedAt = $derived(formatPostedAt(event.created_at * 1000));
</script>

<article class="post-history-related-card">
    {@render topActions?.()}
    <div class="post-history-related-card-body">
        <div class="post-history-related-author">
            <ProfileAvatar pubkeyHex={event.pubkey} displayName={profile?.displayName} name={profile?.name}
                src={profile?.picture} alt={authorName} fallbackAriaLabel={authorName}
                rootClassName="post-history-related-avatar" imageClassName="post-history-related-avatar-image" />
            <span class="post-history-related-author-name">{authorName}</span>
        </div>
        <PostContentPreview
            model={previewModel}
            {loadSensitiveBody}
            contentWarningEventId={event.id}
            density="compact"
            contentClass="post-history-related-content"
            {emojiLoadStateByUrl}
            {emojiImageMetaByUrl}
            {scrollRoot}
            {onImageOpen}
            {isTextCollapsed}
            {previewCollapseAction}
            {previewCollapseEventId}
            {previewContentId}
            {textOverlay}
            afterContentAndMedia={afterContent}
        />
        <PostHistoryPreviewFooter
            formattedDate={postedAt}
            density="compact"
            leftExtras={footerLeftExtras}
            actions={footerActions}
            trailing={footerMenu}
        />
        {@render footerDetails?.()}
    </div>
</article>

<style>
    .post-history-related-card {
        display: grid;
        margin-inline-start: -2px;
        --post-history-related-card-bg: color-mix(
            in srgb,
            var(--dialog-bg),
            var(--border-hr) 24%
        );
        border-inline-start: 2px solid
            color-mix(in srgb, var(--theme), transparent 45%);
        background: var(--post-history-related-card-bg);
        color: var(--text);
        font-size: 0.9rem;
    }

    .post-history-related-card-body {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        min-width: 0;
        gap: 2px;
        padding: 2px 10px 0 8px;
    }

    :global(.post-history-related-card .post-preview-footer) {
        margin-inline: -8px -10px;
    }

    .post-history-related-author {
        display: flex;
        align-items: center;
        min-width: 0;
        gap: 8px;
    }

    :global(.post-history-related-avatar) {
        display: block;
        width: 24px;
        height: 24px;
        flex: 0 0 auto;
        border-radius: 50%;
        overflow: hidden;
    }
    :global(.post-history-related-avatar-image) { width: 100%; height: 100%; object-fit: cover; }

    .post-history-related-author-name {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-weight: 600;
    }

    :global(.post-history-related-card .post-history-related-content) {
        margin: 0;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        line-height: 1.45;
    }

</style>
