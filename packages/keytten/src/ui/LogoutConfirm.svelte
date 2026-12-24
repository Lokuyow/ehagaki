<svelte:options css="injected" />

<script lang="ts">
    import type { Messages } from "../i18n";
    import { focusFirst } from "./focusFirst";

    interface Props {
        messages: Messages;
        onLogout: () => void;
        onBack: () => void;
    }

    let { messages, onLogout, onBack }: Props = $props();
</script>

<p>{messages.logoutKeyNotice}</p>
<button class="primary danger" type="button" data-logout onclick={onLogout}>{messages.logout}</button>
<div class="links">
    <!-- Focused first, so that a second Enter does not remove the key. -->
    <button class="link" type="button" onclick={onBack} {@attach focusFirst}>{messages.cancel}</button>
</div>

<style>
    .primary.danger {
        color: var(--surface);
        background: var(--danger);
    }
</style>
