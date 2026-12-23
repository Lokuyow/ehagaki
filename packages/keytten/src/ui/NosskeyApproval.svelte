<svelte:options css="injected" />

<script lang="ts">
    import type { NosskeyServiceState } from "keytten-core/nosskey/nosskeyService";
    import type { KeyttenTheme } from "../createKeytten";
    import type { KeyttenLocale, Messages } from "../i18n";
    import DialogShell from "./DialogShell.svelte";
    import Icon from "./Icon.svelte";

    interface Props {
        messages: Messages;
        locale: KeyttenLocale;
        theme: KeyttenTheme;
        /** Gives the service the element its iframe goes in; returns what takes it back. */
        attachFrame: (container: HTMLElement) => () => void;
        onDismiss: () => void;
    }

    let { messages, locale, theme, attachFrame, onDismiss }: Props = $props();

    let request = $state.raw<NosskeyServiceState | null>(null);
    let visible = $derived(request?.visible ?? false);
    let note = $derived(
        request?.notice === "timeout"
            ? messages.nosskeyTimedOut
            : (request?.pending ?? 0) > 1 ? messages.nosskeyQueued : "",
    );

    export function update(next: NosskeyServiceState): void {
        request = next;
    }
</script>

<DialogShell open={visible} {theme} {locale} onCancel={onDismiss}>
    <header>
        <h1 id="title">{messages.nosskeyApprovalTitle}</h1>
        <button class="icon-button" type="button" aria-label={messages.nosskeyDismiss} onclick={onDismiss}>
            <Icon name="close" />
        </button>
    </header>
    <!-- Never moved or removed while in use: either would load the iframe again. -->
    <div class={["frame", { dark: request?.theme === "neutral-dark" }]} {@attach attachFrame}></div>
    <p class="note" role="status">{note}</p>
</DialogShell>

<style>
    .frame :global(iframe) {
        width: 100%;
        height: min(520px, calc(100vh - 140px));
        height: min(520px, calc(100dvh - 140px));
        background: #fff;
        border: 0;
        border-radius: var(--radius);
    }

    .frame.dark :global(iframe) {
        background: #141414;
    }

    .note {
        font-size: 0.875rem;
    }

    .note:empty {
        position: absolute;
    }
</style>
