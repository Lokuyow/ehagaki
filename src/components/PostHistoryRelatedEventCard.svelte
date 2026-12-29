<script lang="ts">
    import { untrack, type Snippet } from "svelte";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import ZapReceiptMeta from "./ZapReceiptMeta.svelte";
    import ZapReceiptNotice from "./ZapReceiptNotice.svelte";
    import PostContentPreview from "./PostContentPreview.svelte";
    import PostHistoryPreviewFooter from "./PostHistoryPreviewFooter.svelte";
    import PostPreviewToggleButton from "./PostPreviewToggleButton.svelte";
    import { isMetadataKind } from "../lib/eventMetadataPreview";
    import { inViewportAction } from "../lib/hooks/inViewportAction.svelte";
    import { useLatestMetadataModel } from "../lib/hooks/useLatestMetadataModel.svelte";
    import { getRelatedPreviewCollapseContext } from "../lib/hooks/useRelatedPreviewCollapseContext.svelte";
    import { buildComposerInteractionRenderModel } from "../lib/composerTargetRelatedPreview";
    import { formatPostedAtCompact } from "../lib/postHistoryDialogUtils";
    import {
        buildPostContentRenderModel,
        type PostContentEmojiImageMeta,
        type PostContentEmojiLoadState,
        type PostContentRenderModel,
    } from "../lib/postContentPreview";
    import { profileMetadataCache } from "../lib/profileMetadataCache.svelte";
    import type { PostHistoryMediaRecord } from "../lib/storage/ehagakiDb";
    import type {
        FullscreenMediaItem,
        NostrEvent,
        ProfileData,
    } from "../lib/types";
    import { formatProfileName, toNpub } from "../lib/utils/nostrUtils";
    import { isZapReceiptKind, parseZapReceipt } from "../lib/zap/zapReceipt";
    import { zapSignerDirectory } from "../lib/zap/zapSignerDirectory.svelte";

    interface Props {
        event: NostrEvent;
        profile?: ProfileData | null;
        /** Where to look for a newer version of a profile or channel. */
        relayHints?: string[];
        /** Told what the card shows: the latest version of a profile or channel replaces the event's own. */
        onModelChange?: (model: PostContentRenderModel) => void;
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
        relayHints = [],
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
        onModelChange = undefined,
        afterContent = undefined,
        onImageOpen = undefined,
        topActions = undefined,
        footerLeftExtras = undefined,
        footerActions = undefined,
        footerDetails = undefined,
        footerMenu = undefined,
    }: Props = $props();

    let isZapReceipt = $derived(isZapReceiptKind(event.kind));
    let zapReceipt = $derived(isZapReceipt ? parseZapReceipt(event) : null);
    let signerNpub = $derived(zapReceipt && zapReceipt.senderPubkey !== event.pubkey ? toNpub(event.pubkey) : null);
    let senderProfile = $derived.by(() => {
        if (!zapReceipt) return profile;
        if (profile && (!signerNpub || profile.npub !== signerNpub)) return profile;
        return profileMetadataCache.getReactiveEntry(zapReceipt.senderPubkey)?.profile ?? null;
    });
    let recipientProfile = $derived(
        zapReceipt ? profileMetadataCache.getReactiveEntry(zapReceipt.recipientPubkey)?.profile ?? null : null,
    );
    let recipientName = $derived(zapReceipt ? formatProfileName(recipientProfile, zapReceipt.recipientPubkey) : "");
    let zapSignerStatus = $derived(zapReceipt ? zapSignerDirectory.status(event) : "unknown");
    let authorPubkeyHex = $derived(zapReceipt ? zapReceipt.senderPubkey : event.pubkey);
    let authorName = $derived(formatProfileName(senderProfile, authorPubkeyHex));
    let eventModel = $derived.by(() =>
        model ??
            (isZapReceipt
                ? buildComposerInteractionRenderModel(event)
                : buildPostContentRenderModel({
                    kind: event.kind,
                    eventId: event.id,
                    sourceContent: event.content,
                    tags: event.tags,
                    media,
                })),
    );
    let entered = $state(false);
    const latestMetadata = useLatestMetadataModel({
        getEvent: () => event, getModel: () => eventModel, getRelayHints: () => relayHints, getEnabled: () => entered,
    });
    let previewModel = $derived(latestMetadata.model);
    $effect(() => {
        const shown = previewModel;
        untrack(() => onModelChange?.(shown));
    });
    const componentId = $props.id();
    const ownPreviewId = `related-preview-${componentId}`;
    const collapseContext = getRelatedPreviewCollapseContext();
    const useContextCollapse = $derived(!previewCollapseAction && !!collapseContext);
    const collapseContent = $derived.by(() => {
        if (zapReceipt) return zapReceipt.comment ?? "";
        if (previewModel.metadata) return previewModel.metadata.about ?? "";
        return previewModel.previewContent.segments
            .map((segment) => {
                if (segment.type === "text" || segment.type === "link") return segment.text;
                if (segment.type === "emoji") return segment.rawShortcodeText;
                if (segment.type === "hashtag") return `#${segment.hashtag}`;
                if (segment.type === "mention") return "@";
                return "";
            })
            .join("");
    });
    const collapseEmojiUrls = $derived(previewModel.previewContent.emojiUrls);
    const collapseItem = $derived({ eventId: ownPreviewId, content: collapseContent });
    $effect(() => {
        if (!useContextCollapse || !collapseContext) return;
        const entry = {
            eventId: ownPreviewId,
            content: collapseContent,
            emojiUrls: collapseEmojiUrls,
        };
        untrack(() => collapseContext.registerPreview(entry));
    });
    $effect(() => () => {
        if (collapseContext) untrack(() => collapseContext.unregisterPreview(ownPreviewId));
    });
    let postedAt = $derived(formatPostedAtCompact(event.created_at * 1000));
</script>

<article class="post-history-related-card" use:inViewportAction={{ enabled: isMetadataKind(event.kind), once: true,
    rootMargin: "160px", onEnterView: () => { entered = true; } }}>
    {@render topActions?.()}
    <div class="post-history-related-card-body">
        {#snippet authorIdentity()}
            <ProfileAvatar pubkeyHex={authorPubkeyHex} displayName={senderProfile?.displayName} name={senderProfile?.name}
                src={senderProfile?.picture} alt={authorName} fallbackAriaLabel={authorName}
                rootClassName="post-history-related-avatar" imageClassName="post-history-related-avatar-image" />
            <span class="post-history-related-author-name" title={zapReceipt ? authorName : undefined}>{authorName}</span>
        {/snippet}
        {#snippet cardFooter()}
            <PostHistoryPreviewFooter
                formattedDate={postedAt}
                density="compact"
                leftExtras={footerLeftExtras}
                actions={footerActions}
                trailing={footerMenu}
            />
            {@render footerDetails?.()}
        {/snippet}
        {#if isZapReceipt && !zapReceipt}
            <ZapReceiptNotice kind="invalid" />
            {@render cardFooter()}
        {:else}
            {#if zapReceipt}
                <div class="post-history-related-author post-history-related-zap-header" data-zap-receipt-id={event.id} data-zap-signer={zapSignerStatus}>
                    <span class="post-history-related-zap-sender">{@render authorIdentity()}</span>
                    <ZapReceiptMeta amountMsat={zapReceipt.amountMsat} {recipientName} signerStatus={zapSignerStatus} />
                </div>
            {:else if previewModel.metadata?.type !== "profile"}
                <div class="post-history-related-author">{@render authorIdentity()}</div>
            {/if}
            {#snippet defaultTextOverlay()}
                {#if collapseContext?.shouldCollapsePost(collapseItem)}
                    <PostPreviewToggleButton
                        placement="overlay"
                        visible={true}
                        expanded={collapseContext.isPostExpanded(collapseItem)}
                        controls={ownPreviewId}
                        onToggle={() => collapseContext.togglePostExpanded(ownPreviewId)}
                    />
                {/if}
            {/snippet}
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
                isTextCollapsed={useContextCollapse && collapseContext
                    ? !collapseContext.isPostExpanded(collapseItem)
                    : isTextCollapsed}
                previewCollapseAction={previewCollapseAction ?? (useContextCollapse ? collapseContext?.previewRef : undefined)}
                previewCollapseEventId={previewCollapseEventId ?? (useContextCollapse ? ownPreviewId : undefined)}
                previewContentId={previewContentId ?? (useContextCollapse ? ownPreviewId : undefined)}
                textOverlay={textOverlay ?? (useContextCollapse ? defaultTextOverlay : undefined)}
                afterContentAndMedia={afterContent}
            >
                {#snippet footer()}
                    {#if zapReceipt && !zapReceipt.targetEventId}
                        <ZapReceiptNotice kind="profileZap" />
                    {/if}
                    {@render cardFooter()}
                {/snippet}
            </PostContentPreview>
        {/if}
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
        --post-history-related-card-pad-start: 8px;
        --post-history-related-card-pad-end: 10px;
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
        padding: 2px 0 0;
    }

    .post-history-related-card-body:global(:has(> .post-content-preview > .post-content-preview-footer + *)) {
        padding-bottom: 6px;
    }

    .post-history-related-card-body > :global(:not(.post-content-preview):not(.post-preview-footer-container)),
    .post-history-related-card-body > :global(.post-content-preview > :not(.post-content-preview-footer)),
    .post-history-related-card-body > :global(.post-content-preview > .post-content-preview-footer > :not(.post-preview-footer-container)) {
        width: auto;
        margin-inline: var(--post-history-related-card-pad-start) var(--post-history-related-card-pad-end);
    }

    :global(.post-history-related-card .post-preview-footer) {
        margin-inline: 0;
    }

    .post-history-related-author {
        display: flex;
        align-items: center;
        min-width: 0;
        gap: 8px;
    }

    .post-history-related-zap-header {
        flex-wrap: wrap;
        gap: 4px 8px;
        color: var(--btn-post-preview-action);
    }

    .post-history-related-zap-sender {
        display: inline-flex;
        flex: 0 1 auto;
        align-items: center;
        gap: 8px;
        max-width: 100%;
        min-width: 0;
        color: var(--text);
    }

    :global(.post-history-related-avatar) {
        display: block;
        width: 24px;
        height: 24px;
        flex: 0 0 auto;
        border-radius: var(--radius);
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
