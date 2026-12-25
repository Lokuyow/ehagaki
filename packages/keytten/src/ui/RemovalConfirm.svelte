<svelte:options css="injected" />

<script lang="ts">
    import { npubEncode } from "nostr-tools/nip19";
    import type { Messages } from "../i18n";
    import { focusFirst } from "./focusFirst";
    import { shortNpub } from "./shortNpub";

    interface Props {
        messages: Messages;
        /** Whose secret key goes. */
        pubkey: string;
        /** What removes it: a logout, or a login by another method. */
        reason: "logout" | "replace";
        onConfirm: () => void;
        onBack: () => void;
    }

    let { messages, pubkey, reason, onConfirm, onBack }: Props = $props();

    let npub = $derived(npubEncode(pubkey));
</script>

<p class="account" title={npub}>{shortNpub(npub)}</p>
<p>{reason === "logout" ? messages.logoutKeyNotice : messages.replaceKeyNotice}</p>
<button
    class="primary danger"
    type="button"
    data-logout={reason === "logout" ? "" : undefined}
    data-replace={reason === "replace" ? "" : undefined}
    onclick={onConfirm}
>
    {reason === "logout" ? messages.logout : messages.replaceKey}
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
    }
</style>
