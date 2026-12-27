<svelte:options css="injected" />

<script lang="ts">
    import { npubEncode } from "nostr-tools/nip19";
    import type { Messages } from "../i18n";
    import { focusFirst } from "./focusFirst";
    import { shortNpub } from "./shortNpub";

    interface Props {
        messages: Messages;
        /** Whose secret key goes, when it is one that was in use. */
        pubkey?: string;
        /** What removes it: a logout, a login by another method, or leaving a new key that is not saved yet. */
        reason: "logout" | "replace" | "discard";
        onConfirm: () => void;
        onBack: () => void;
    }

    let { messages, pubkey, reason, onConfirm, onBack }: Props = $props();

    let npub = $derived(pubkey && npubEncode(pubkey));
    let texts = $derived({
        logout: { notice: messages.logoutKeyNotice, action: messages.logout },
        replace: { notice: messages.replaceKeyNotice, action: messages.replaceKey },
        discard: { notice: messages.discardKeyNotice, action: messages.discardKey },
    }[reason]);
</script>

{#if npub}
    <p class="account" title={npub}>{shortNpub(npub)}</p>
{/if}
<p>{texts.notice}</p>
<button
    class="primary danger"
    type="button"
    data-logout={reason === "logout" ? "" : undefined}
    data-replace={reason === "replace" ? "" : undefined}
    data-discard={reason === "discard" ? "" : undefined}
    onclick={onConfirm}
>
    {texts.action}
</button>
<div class="links">
    <!-- Focused first, so that a second Enter does not remove the key. -->
    <button class="link" type="button" onclick={onBack} {@attach focusFirst}>{messages.cancel}</button>
</div>

<style>
    .account {
        color: var(--text-soft);
        overflow-wrap: anywhere;
    }

    .primary.danger {
        color: var(--surface);
        background: var(--danger);
        border-color: transparent;
    }
</style>
