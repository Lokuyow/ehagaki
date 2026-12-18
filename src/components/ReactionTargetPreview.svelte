<script lang="ts">
    import { _ } from 'svelte-i18n';
    import type { ReactionComposerState } from '../stores/reactionComposerStore.svelte';
    import { buildComposerInteractionRenderModel, isComposerInteractionKind } from '../lib/composerTargetRelatedPreview';
    import { buildPostContentRenderModel } from '../lib/postContentPreview';
    import { formatPostedAt } from '../lib/postHistoryDialogUtils';
    import { profileMetadataCache } from '../lib/profileMetadataCache.svelte';
    import { formatShortNpub } from '../lib/utils/nostrUtils';
    import { isZapReceiptKind, msatToSats, parseZapReceipt, resolveEventDisplayAuthorPubkey } from '../lib/zap/zapReceipt';
    import { zapSignerDirectory } from '../lib/zap/zapSignerDirectory.svelte';
    import ComposerContextPreviewShell from './ComposerContextPreviewShell.svelte';
    import PostContentPreview from './PostContentPreview.svelte';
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
    let recipientName = $derived(
        zapReceipt
            ? (recipientProfile?.displayName?.trim() || recipientProfile?.name?.trim() || formatShortNpub(zapReceipt.recipientPubkey))
            : '',
    );
    let zapSignerStatus = $derived(zapReceipt ? zapSignerDirectory.status(target.event) : 'unknown');
    let authorDisplay = $derived(
        displayAuthorPubkey
            ? (senderProfile?.displayName?.trim() || senderProfile?.name?.trim() || formatShortNpub(displayAuthorPubkey))
            : '',
    );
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
                <p class="zap-receipt-invalid" role="status">{$_('zap.receipt.invalid')}</p>
            {:else}
                <div class="target-meta" data-zap-receipt-id={zapReceipt ? target.eventId : undefined}
                    data-zap-signer={zapReceipt ? zapSignerStatus : undefined}>
                    {#if zapReceipt}
                        <span class="reaction-zap-amount">
                            <span class="reaction-zap-icon svg-icon" aria-hidden="true"></span>
                            <span>{$_('zap.receipt.amount', { values: { amount: msatToSats(zapReceipt.amountMsat).toLocaleString() } })}</span>
                        </span>
                        <span class="reaction-zap-to" title={recipientName}>{$_('zap.receipt.to', { values: { name: recipientName } })}</span>
                        {#if zapSignerStatus === 'mismatch'}
                            <span class="reaction-zap-unverified" title={$_('zap.receipt.unverifiedTitle')}>{$_('zap.receipt.unverified')}</span>
                        {/if}
                    {:else}
                        <span>{target.kind === 6 ? $_('repost.entry') : target.kind === 16 ? $_('composerTarget.genericRepost')
                            : target.kind === 7 ? $_('composerTarget.reaction') : `kind ${target.kind}`}</span>
                    {/if}
                    <span>{formatPostedAt(target.event.created_at * 1000)}</span>
                </div>
                <PostContentPreview {model} contentWarningEventId={target.eventId} density="compact"
                    {emojiLoadStateByUrl} {emojiImageMetaByUrl} />
                {#if zapReceipt && !zapReceipt.targetEventId}
                    <p class="zap-receipt-profile-zap">{$_('zap.receipt.profileZap')}</p>
                {/if}
            {/if}
        {/snippet}
    </ComposerContextPreviewShell>
</div>
<style>
    .reaction-target { width: 100%; max-width: 800px; min-width: 0; flex-shrink: 0; }
    :global(.reaction-target-preview) { --preview-meta-gap: 12px; }
    .target-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; min-width: 0; overflow-wrap: anywhere; font-size: .85rem; }
    .reaction-zap-amount { display: inline-flex; flex: none; align-items: center; gap: 2px; font-weight: 600; white-space: nowrap; }
    .reaction-zap-icon { --icon-size: 18px; --svg: currentColor; mask-image: url('/icons/bolt_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg'); }
    .reaction-zap-to { flex: 0 1 auto; max-width: 100%; min-width: 0; overflow: hidden; color: var(--text-muted); text-overflow: ellipsis; white-space: nowrap; }
    .reaction-zap-unverified { flex: none; padding: 0 6px; border: 1px solid currentColor; border-radius: 4px; color: var(--text-muted); font-size: .75rem; }
    .zap-receipt-profile-zap, .zap-receipt-invalid { margin: 0; color: var(--text-muted); font-size: .875rem; }
    :global(.reaction-target-preview .reaction-target-icon) { mask-image: url('/icons/favorite_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'); }
</style>
