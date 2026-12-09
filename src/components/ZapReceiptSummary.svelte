<script lang="ts">
    import { _ } from "svelte-i18n";
    import { nip19 } from "nostr-tools";
    import type { RxNostr } from "rx-nostr";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import { profileMetadataCache } from "../lib/profileMetadataCache.svelte";
    import type { NostrEvent } from "../lib/types";
    import { msatToSats, parseZapReceipt } from "../lib/zap/zapReceipt";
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

    function shortNpub(pubkey: string): string {
        try {
            const npub = nip19.npubEncode(pubkey);
            return `${npub.slice(0, 12)}…${npub.slice(-4)}`;
        } catch {
            return pubkey.slice(0, 12);
        }
    }

    function nameOf(profile: { displayName?: string; name?: string } | null, pubkey: string): string {
        return profile?.displayName?.trim() || profile?.name?.trim() || shortNpub(pubkey);
    }
</script>

{#if parsed}
    <div class="zap-receipt-summary" data-zap-receipt-id={event.id} data-zap-signer={signerStatus}>
        <div class="zap-receipt-row">
            <span class="zap-receipt-person">
                <ProfileAvatar pubkeyHex={parsed.senderPubkey} displayName={sender?.displayName} name={sender?.name}
                    src={sender?.picture ?? ""} alt="" rootClassName="zap-receipt-avatar"
                    imageClassName="zap-receipt-avatar-image" fallbackClassName="zap-receipt-avatar-fallback"
                    fallbackAriaLabel="" />
                <span class="zap-receipt-name" title={nameOf(sender, parsed.senderPubkey)}>{nameOf(sender, parsed.senderPubkey)}</span>
            </span>
            <span class="zap-receipt-amount">
                <span class="zap-receipt-icon svg-icon" aria-hidden="true"></span>
                <span>{$_("zap.receipt.amount", { values: { amount: msatToSats(parsed.amountMsat).toLocaleString() } })}</span>
            </span>
            {#if showRecipient}
                <span class="zap-receipt-to">{$_("zap.receipt.to", { values: { name: nameOf(recipient, parsed.recipientPubkey) } })}</span>
            {/if}
            {#if signerStatus === "mismatch"}
                <span class="zap-receipt-unverified" title={$_("zap.receipt.unverifiedTitle")}>{$_("zap.receipt.unverified")}</span>
            {/if}
        </div>
        {#if showComment && parsed.comment.trim()}
            <p class="zap-receipt-comment">{parsed.comment}</p>
        {/if}
        {#if !parsed.targetEventId}
            <p class="zap-receipt-profile-zap">{$_("zap.receipt.profileZap")}</p>
        {/if}
    </div>
{:else}
    <p class="zap-receipt-invalid" role="status">{$_("zap.receipt.invalid")}</p>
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
        border-radius: 50%;
        overflow: hidden;
    }

    :global(.zap-receipt-avatar-image),
    :global(.zap-receipt-avatar-fallback) {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .zap-receipt-amount {
        display: inline-flex;
        flex: none;
        align-items: center;
        gap: 2px;
        color: var(--text);
        font-weight: 600;
        white-space: nowrap;
    }

    .zap-receipt-icon {
        --icon-size: 20px;
        --svg: currentColor;
        mask-image: url("/icons/bolt_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .zap-receipt-to {
        flex: 0 1 auto;
        min-width: 0;
        overflow: hidden;
        color: var(--text-muted);
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .zap-receipt-unverified {
        flex: none;
        padding: 0 6px;
        border: 1px solid currentColor;
        border-radius: 4px;
        color: var(--text-muted);
        font-size: 0.75rem;
    }

    .zap-receipt-comment {
        margin: 0;
        padding-inline-start: 30px;
        color: var(--text);
        overflow-wrap: anywhere;
        white-space: pre-wrap;
    }

    .zap-receipt-profile-zap {
        padding-inline-start: 30px;
    }

    .zap-receipt-profile-zap,
    .zap-receipt-invalid {
        margin: 0;
        color: var(--text-muted);
        font-size: 0.875rem;
    }
</style>
