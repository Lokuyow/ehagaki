<script lang="ts">
    import { _ } from 'svelte-i18n';
    import type { ReactionComposerState } from '../stores/reactionComposerStore.svelte';
    import { buildComposerInteractionRenderModel, isComposerInteractionKind } from '../lib/composerTargetRelatedPreview';
    import { buildPostContentRenderModel } from '../lib/postContentPreview';
    import { formatPostedAt } from '../lib/postHistoryDialogUtils';
    import { profileMetadataCache } from '../lib/profileMetadataCache.svelte';
    import { formatProfileName } from '../lib/utils/nostrUtils';
    import { isZapReceiptKind, parseZapReceipt, resolveEventDisplayAuthorPubkey } from '../lib/zap/zapReceipt';
    import { zapSignerDirectory } from '../lib/zap/zapSignerDirectory.svelte';
    import ComposerContextPreviewShell from './ComposerContextPreviewShell.svelte';
    import PostContentPreview from './PostContentPreview.svelte';
    import ZapReceiptMeta from './ZapReceiptMeta.svelte';
    import ZapReceiptNotice from './ZapReceiptNotice.svelte';
    import type { PostContentEmojiLoadState, PostContentEmojiImageMeta } from '../lib/postContentPreview';
    import { useReactionTargetProfile, type ReactionTargetProfileService } from '../lib/hooks/useReactionTargetProfile.svelte';
    interface Props { target: ReactionComposerState; onClear: () => void;
        profileService?: ReactionTargetProfileService;
        emojiLoadStateByUrl?: Record<string, PostContentEmojiLoadState | undefined>;
        emojiImageMetaByUrl?: Record<string, PostContentEmojiImageMeta | undefined>; }
    let { target, onClear, profileService = undefined, emojiLoadStateByUrl = {}, emojiImageMetaByUrl = {} }: Props = $props();
    let expanded = $state(false);
    const author = useReactionTargetProfile({ getTarget: () => target, getProfileService: () => profileService });
    let isZapReceipt = $derived(isZapReceiptKind(target.kind));
    let zapReceipt = $derived(isZapReceipt ? parseZapReceipt(target.event) : null);
    let displayAuthorPubkey = $derived(resolveEventDisplayAuthorPubkey(target.event));
    let cachedSender = $derived(
        displayAuthorPubkey ? profileMetadataCache.getReactiveEntry(displayAuthorPubkey)?.profile ?? null : null,
    );
    let senderProfile = $derived(author.profile ?? cachedSender);
    let recipientProfile = $derived(
        zapReceipt ? profileMetadataCache.getReactiveEntry(zapReceipt.recipientPubkey)?.profile ?? null : null,
    );
    let recipientName = $derived(zapReceipt ? formatProfileName(recipientProfile, zapReceipt.recipientPubkey) : '');
    let zapSignerStatus = $derived(zapReceipt ? zapSignerDirectory.status(target.event) : 'unknown');
    let authorDisplay = $derived(displayAuthorPubkey ? formatProfileName(senderProfile, displayAuthorPubkey) : '');
    let model = $derived(isComposerInteractionKind(target.kind) ? buildComposerInteractionRenderModel(target.event)
        : buildPostContentRenderModel({ kind: target.kind, eventId: target.event.id, sourceContent: target.event.content, tags: target.event.tags }));
    $effect(() => { target.ownerToken; expanded = false; });
</script>

<div class="reaction-target" data-reaction-target-id={target.eventId}>
    <ComposerContextPreviewShell previewClass="reaction-target-preview" modeIconClass="reaction-target-icon"
        modeLabel={$_('reaction.entry')} {authorDisplay}
        authorPicture={displayAuthorPubkey ? (senderProfile?.picture ?? '') : ''}
        authorPubkeyHex={displayAuthorPubkey ?? ''}
        authorAvatarName={displayAuthorPubkey ? (senderProfile?.displayName?.trim() || senderProfile?.name?.trim() || '') : ''}
        {expanded} canToggleExpand
        toggleAriaLabel={$_('reaction.target')} clearAriaLabel={$_('reaction.clear')}
        onToggle={() => expanded = !expanded} {onClear}>
        {#snippet content()}
            {#if isZapReceipt && !zapReceipt}
                <ZapReceiptNotice kind="invalid" />
            {:else}
                <div class="target-meta" data-zap-receipt-id={zapReceipt ? target.eventId : undefined}
                    data-zap-signer={zapReceipt ? zapSignerStatus : undefined}>
                    {#if zapReceipt}
                        <ZapReceiptMeta amountMsat={zapReceipt.amountMsat} {recipientName} signerStatus={zapSignerStatus} />
                    {:else}
                        <span>{target.kind === 6 ? $_('repost.entry') : target.kind === 16 ? $_('composerTarget.genericRepost')
                            : target.kind === 7 ? $_('composerTarget.reaction') : `kind ${target.kind}`}</span>
                    {/if}
                    <span>{formatPostedAt(target.event.created_at * 1000)}</span>
                </div>
                <PostContentPreview {model} contentWarningEventId={target.eventId} density="compact"
                    {emojiLoadStateByUrl} {emojiImageMetaByUrl} />
                {#if zapReceipt && !zapReceipt.targetEventId}
                    <ZapReceiptNotice kind="profileZap" />
                {/if}
            {/if}
        {/snippet}
    </ComposerContextPreviewShell>
</div>
<style>
    .reaction-target { width: 100%; max-width: 800px; min-width: 0; flex-shrink: 0; }
    :global(.reaction-target-preview) { --preview-meta-gap: 12px; }
    .target-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; min-width: 0; overflow-wrap: anywhere; font-size: .85rem; }
    :global(.reaction-target-preview .reaction-target-icon) { mask-image: url('/icons/favorite_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'); }
</style>
