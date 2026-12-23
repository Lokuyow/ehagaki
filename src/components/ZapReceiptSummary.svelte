<script lang="ts">
    import { _ } from "svelte-i18n";
    import type { RxNostr } from "rx-nostr";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import ZapReceiptMeta from "./ZapReceiptMeta.svelte";
    import ZapReceiptNotice from "./ZapReceiptNotice.svelte";
    import { profileMetadataCache } from "../lib/profileMetadataCache.svelte";
    import type { NostrEvent } from "../lib/types";
    import { formatProfileName } from "../lib/utils/nostrUtils";
    import { parseZapReceipt } from "../lib/zap/zapReceipt";
    import { zapSignerDirectory, type ZapSignerStatus } from "../lib/zap/zapSignerDirectory.svelte";

    interface Props {
        /** A kind 9735 receipt. */
        event: NostrEvent;
        rxNostr?: RxNostr;
        relayHints?: string[];
        showRecipient?: boolean;
        showComment?: boolean;
        /** Check the receipt signer against the recipient's LNURL service. */
        verifySigner?: boolean;
    }

    let {
        event,
        rxNostr,
        relayHints = [],
        showRecipient = true,
        showComment = true,
        verifySigner = true,
    }: Props = $props();

    const parsed = $derived(parseZapReceipt(event));
    const sender = $derived(parsed ? profileMetadataCache.getReactiveEntry(parsed.senderPubkey)?.profile ?? null : null);
    const recipient = $derived(parsed ? profileMetadataCache.getReactiveEntry(parsed.recipientPubkey)?.profile ?? null : null);
    const signerStatus = $derived<ZapSignerStatus>(verifySigner ? zapSignerDirectory.status(event) : "unknown");

    $effect(() => {
        const current = parsed;
        if (!current) return;
        const options = { rxNostr, additionalRelays: relayHints };
        for (const pubkey of showRecipient ? [current.senderPubkey, current.recipientPubkey] : [current.senderPubkey]) {
            if (!profileMetadataCache.getReactiveEntry(pubkey)) {
                void profileMetadataCache.getProfile(pubkey, options).catch(() => null);
            }
        }
        if (verifySigner) zapSignerDirectory.ensure(current.recipientPubkey, { rxNostr, relayHints });
    });

    const senderName = $derived(parsed ? formatProfileName(sender, parsed.senderPubkey) : "");
</script>

{#if parsed}
    <div class="zap-receipt-summary" data-zap-receipt-id={event.id} data-zap-signer={signerStatus}>
        <div class="zap-receipt-row">
            <span class="zap-receipt-person">
                <ProfileAvatar pubkeyHex={parsed.senderPubkey} displayName={sender?.displayName} name={sender?.name}
                    src={sender?.picture ?? ""} alt="" rootClassName="zap-receipt-avatar"
                    imageClassName="zap-receipt-avatar-image" fallbackClassName="zap-receipt-avatar-fallback"
                    fallbackAriaLabel="" />
                <span class="zap-receipt-name" title={senderName}>{senderName}</span>
            </span>
            <ZapReceiptMeta amountMsat={parsed.amountMsat} {signerStatus}
                recipientName={showRecipient ? formatProfileName(recipient, parsed.recipientPubkey) : null} />
        </div>
        {#if showComment && parsed.comment.trim()}
            <p class="zap-receipt-comment">{parsed.comment}</p>
        {/if}
        {#if !parsed.targetEventId}
            <div class="zap-receipt-indented"><ZapReceiptNotice kind="profileZap" /></div>
        {/if}
    </div>
{:else}
    <ZapReceiptNotice kind="invalid" />
{/if}

<style>
    /* Avatar, name and amount on one row (the name is shortened); the comment follows below, under the name. */
    .zap-receipt-summary {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
        padding-inline-start: 6px;
    }

    .zap-receipt-row {
        display: flex;
        flex-wrap: nowrap;
        align-items: center;
        gap: 8px;
        min-width: 0;
        color: var(--btn-post-preview-action);
        --zap-receipt-icon-size: 20px;
    }

    .zap-receipt-person {
        display: inline-flex;
        flex: 0 1 auto;
        align-items: center;
        gap: 6px;
        min-width: 0;
    }

    .zap-receipt-name {
        min-width: 0;
        overflow: hidden;
        color: var(--text);
        font-weight: 600;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    :global(.zap-receipt-avatar) {
        flex: 0 0 auto;
        width: 24px;
        height: 24px;
        border-radius: var(--radius);
        overflow: hidden;
    }

    :global(.zap-receipt-avatar-image),
    :global(.zap-receipt-avatar-fallback) {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .zap-receipt-comment {
        margin: 0;
        padding-inline-start: 30px;
        color: var(--text);
        overflow-wrap: anywhere;
        white-space: pre-wrap;
    }

    .zap-receipt-indented {
        padding-inline-start: 30px;
    }
</style>
