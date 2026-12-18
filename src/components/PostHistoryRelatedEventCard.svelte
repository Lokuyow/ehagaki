<script lang="ts">
    import type { Snippet } from "svelte";
    import { _ } from "svelte-i18n";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import PostContentPreview from "./PostContentPreview.svelte";
    import PostHistoryPreviewFooter from "./PostHistoryPreviewFooter.svelte";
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
    import { formatShortNpub, toNpub } from "../lib/utils/nostrUtils";
    import { isZapReceiptKind, msatToSats, parseZapReceipt } from "../lib/zap/zapReceipt";
    import { zapSignerDirectory } from "../lib/zap/zapSignerDirectory.svelte";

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
    let recipientName = $derived.by(() => {
        if (!zapReceipt) return "";
        return (
            recipientProfile?.displayName?.trim()
            || recipientProfile?.name?.trim()
            || formatShortNpub(zapReceipt.recipientPubkey)
        );
    });
    let zapSignerStatus = $derived(zapReceipt ? zapSignerDirectory.status(event) : "unknown");
    let authorPubkeyHex = $derived(zapReceipt ? zapReceipt.senderPubkey : event.pubkey);
    let authorName = $derived.by(() => {
        const displayName =
            senderProfile?.displayName?.trim() || senderProfile?.name?.trim();
        if (displayName) {
            return displayName;
        }

        return formatShortNpub(authorPubkeyHex);
    });
    let previewModel = $derived.by(() =>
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
    let postedAt = $derived(formatPostedAtCompact(event.created_at * 1000));
</script>

<article class="post-history-related-card">
    {@render topActions?.()}
    <div class="post-history-related-card-body">
        {#if isZapReceipt && !zapReceipt}
            <p class="post-history-related-zap-invalid" role="status">{$_("zap.receipt.invalid")}</p>
        {:else if isZapReceipt && zapReceipt}
            <div class="post-history-related-author post-history-related-zap-header" data-zap-receipt-id={event.id} data-zap-signer={zapSignerStatus}>
                <span class="post-history-related-zap-sender">
                    <ProfileAvatar pubkeyHex={authorPubkeyHex} displayName={senderProfile?.displayName} name={senderProfile?.name}
                        src={senderProfile?.picture} alt={authorName} fallbackAriaLabel={authorName}
                        rootClassName="post-history-related-avatar" imageClassName="post-history-related-avatar-image" />
                    <span class="post-history-related-author-name" title={authorName}>{authorName}</span>
                </span>
                <span class="post-history-related-zap-amount">
                    <span class="post-history-related-zap-icon svg-icon" aria-hidden="true"></span>
                    <span>{$_("zap.receipt.amount", { values: { amount: msatToSats(zapReceipt.amountMsat).toLocaleString() } })}</span>
                </span>
                <span class="post-history-related-zap-to" title={recipientName}>{$_("zap.receipt.to", { values: { name: recipientName } })}</span>
                {#if zapSignerStatus === "mismatch"}
                    <span class="post-history-related-zap-unverified" title={$_("zap.receipt.unverifiedTitle")}>{$_("zap.receipt.unverified")}</span>
                {/if}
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
            {#if !zapReceipt.targetEventId}
                <p class="post-history-related-zap-profile">{$_("zap.receipt.profileZap")}</p>
            {/if}
        {:else}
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
        {/if}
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

    .post-history-related-zap-amount {
        display: inline-flex;
        flex: none;
        align-items: center;
        gap: 2px;
        color: var(--text);
        font-weight: 600;
        white-space: nowrap;
    }

    .post-history-related-zap-icon {
        --icon-size: 18px;
        --svg: currentColor;
        mask-image: url("/icons/bolt_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .post-history-related-zap-to {
        flex: 0 1 auto;
        max-width: 100%;
        min-width: 0;
        overflow: hidden;
        color: var(--text-muted);
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .post-history-related-zap-unverified {
        flex: none;
        padding: 0 6px;
        border: 1px solid currentColor;
        border-radius: 4px;
        color: var(--text-muted);
        font-size: 0.75rem;
    }

    .post-history-related-zap-profile,
    .post-history-related-zap-invalid {
        margin: 0;
        color: var(--text-muted);
        font-size: 0.875rem;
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
