<script lang="ts">
    import { _ } from "svelte-i18n";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import type { NotificationRecord } from "../lib/storage/notificationRepository";
    import type { ProfileData } from "../lib/types";
    import { shortenMiddle } from "../lib/utils/textDisplayUtils";
    import { msatToSats, parseZapReceipt } from "../lib/zap/zapReceipt";

    interface Props {
        /** Displayable kind 9735 receipts of one notification card, newest first. */
        zaps: NotificationRecord[];
        profiles: ReadonlyMap<string, ProfileData>;
        /** Puts the chosen receipt into the target dialog, as a reaction chip does. */
        onSelect: (eventId: string) => void;
    }

    let { zaps, profiles, onSelect }: Props = $props();

    const items = $derived(zaps.flatMap(record => {
        const parsed = parseZapReceipt(record.event);
        if (!parsed) return [];
        const profile = profiles.get(parsed.senderPubkey);
        const name = profile?.displayName || profile?.name || shortenMiddle(parsed.senderPubkey, 12, 4);
        const sats = msatToSats(parsed.amountMsat);
        return [{ eventId: record.eventId, pubkey: parsed.senderPubkey, profile, name, sats,
            comment: parsed.comment.trim(), profileZap: !parsed.targetEventId }];
    }));
    const single = $derived(items.length === 1 ? items[0] : null);
    const totalSats = $derived(items.reduce((sum, item) => sum + item.sats, 0));
    const amountText = (sats: number) => $_("zap.receipt.amount", { values: { amount: sats.toLocaleString() } });
    const actorLabel = (item: (typeof items)[number]) => `${item.name} ${amountText(item.sats)}`;
</script>

{#snippet avatar(item: (typeof items)[number], className: string)}
    <ProfileAvatar pubkeyHex={item.pubkey} displayName={item.profile?.displayName} name={item.profile?.name}
        src={item.profile?.picture || ""} alt={item.name} rootClassName={className}
        imageClassName="post-preview-reaction-avatar-image" fallbackClassName="post-preview-reaction-avatar-fallback"
        fallbackAriaLabel="" fallbackDelayMs={0} />
{/snippet}

{#if single}
    <!-- One zap: bolt, amount, avatar and name; the comment wraps on the line below inside the chip. -->
    <button type="button" class="notification-zap-chip post-preview-reaction-chip" class:has-detail={!!single.comment || single.profileZap}
        data-notification-event={single.eventId} title={actorLabel(single)} onclick={() => onSelect(single.eventId)}>
        <span class="notification-zap-head">
            <span class="notification-zap-bolt svg-icon" aria-hidden="true"></span>
            <span class="notification-zap-amount">{amountText(single.sats)}</span>
            <span class="post-preview-reaction-actor">{@render avatar(single, "post-preview-reaction-avatar")}</span>
            <span class="notification-zap-name">{single.name}</span>
        </span>
        {#if single.comment}<span class="notification-zap-comment">{single.comment}</span>{/if}
        {#if single.profileZap}<span class="notification-zap-note">{$_("zap.receipt.profileZap")}</span>{/if}
    </button>
{:else if items.length > 1}
    <!-- Several zaps: bolt, total and one avatar button per zap; commented zaps follow as their own small chips. -->
    <div class="notification-zap-chip post-preview-reaction-chip">
        <span class="notification-zap-head">
            <span class="notification-zap-bolt svg-icon" aria-hidden="true"></span>
            <span class="notification-zap-amount">{amountText(totalSats)}</span>
            <span class="post-preview-reaction-actors">
                {#each items as item (item.eventId)}
                    <button type="button" class="post-preview-reaction-actor notification-zap-actor" data-notification-event={item.eventId}
                        title={actorLabel(item)} aria-label={actorLabel(item)} onclick={() => onSelect(item.eventId)}>
                        {@render avatar(item, "post-preview-reaction-avatar")}
                    </button>
                {/each}
            </span>
        </span>
    </div>
    {#each items.filter(item => item.comment) as item (item.eventId)}
        <button type="button" class="notification-zap-comment-chip post-preview-reaction-chip" data-notification-event={item.eventId}
            title={actorLabel(item)} onclick={() => onSelect(item.eventId)}>
            <span class="notification-zap-comment-avatar">{@render avatar(item, "post-preview-reaction-avatar")}</span>
            <span class="notification-zap-comment-amount">{amountText(item.sats)}</span>
            <span class="notification-zap-comment">{item.comment}</span>
        </button>
    {/each}
{/if}

<style>
    .notification-zap-chip, .notification-zap-comment-chip {
        align-self: flex-start;
        box-sizing: border-box;
        height: auto;
        min-height: 34px;
        max-width: 100%;
        min-width: 0;
        border: 0;
        font: inherit;
        text-align: start;
    }

    button.notification-zap-chip { cursor: pointer; }
    .notification-zap-chip.has-detail { flex-direction: column; align-items: stretch; gap: 2px; padding-block: 5px; padding-inline-end: 12px; }

    .notification-zap-head { display: inline-flex; align-items: center; gap: 6px; min-width: 0; max-width: 100%; }
    .notification-zap-head > .post-preview-reaction-actors { min-width: 0; }

    .notification-zap-bolt {
        --icon-size: 20px;
        --svg: var(--accent-color);
        flex: 0 0 auto;
        mask-image: url("/icons/bolt_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .notification-zap-amount, .notification-zap-comment-amount { flex: none; font-weight: 600; white-space: nowrap; }
    .notification-zap-comment-amount { color: var(--text-muted); font-size: 0.875rem; }

    .notification-zap-name {
        min-width: 0;
        max-inline-size: 16ch;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .notification-zap-actor { padding: 0; min-height: 0; border: 0; background: transparent; color: inherit; }

    /* Comment and profile-zap note sit under the name, past the bolt and amount. */
    .notification-zap-comment, .notification-zap-note { display: block; min-width: 0; overflow-wrap: anywhere; white-space: pre-wrap; }
    .notification-zap-chip .notification-zap-comment, .notification-zap-chip .notification-zap-note { padding-inline-start: 26px; }
    .notification-zap-note { color: var(--text-muted); font-size: 0.8125rem; }

    .notification-zap-comment-chip { gap: 6px; padding-inline-end: 12px; margin-inline-start: 16px; }
    .notification-zap-comment-avatar { display: inline-flex; flex: 0 0 auto; width: 22px; height: 22px; border-radius: 50%; overflow: hidden; }
    .notification-zap-comment-chip .notification-zap-comment { flex: 0 1 auto; }
</style>
