<svelte:options css="injected" />

<script lang="ts">
    import { onMount } from "svelte";
    import type { KeyttenLocale, Messages } from "../i18n";
    import DialogShell from "./DialogShell.svelte";
    import { focusFirst } from "./focusFirst";
    import Icon from "./Icon.svelte";

    interface Props {
        messages: Messages;
        locale: KeyttenLocale;
        /** Checked by `keytten-core`: `https:`, without a user name. */
        url: string;
        onCancel: () => void;
    }

    /** It appears unasked, so a press that was meant for what was there before must not open a page. */
    const READY_MS = 700;

    let { messages, locale, url, onCancel }: Props = $props();

    let ready = $state(false);
    let opened = $state(false);
    /** As the browser goes there: letters that look like others are in their `xn--` form. */
    let host = $derived(new URL(url).host);

    onMount(() => {
        const timer = setTimeout(() => { ready = true; }, READY_MS);
        return () => clearTimeout(timer);
    });

    /** Not a link: a browser may look up or load where a link leads before it is pressed. */
    function openPage(): void {
        window.open(url, "_blank", "noopener,noreferrer");
        opened = true;
    }
</script>

<DialogShell open {locale} {onCancel}>
    <header>
        <!-- Focused first, so that a second Enter opens nothing. -->
        <h1 id="title" tabindex="-1" {@attach focusFirst}>{messages.approvalTitle}</h1>
        <button class="icon-button" type="button" aria-label={messages.close} onclick={onCancel}>
            <Icon name="close" />
        </button>
    </header>
    <p>{messages.approvalNotice}</p>
    <p class="host" data-host><bdi dir="ltr">{host}</bdi></p>
    <button class="primary" type="button" data-approve disabled={!ready} onclick={openPage}>{messages.approvalOpen}</button>
    <p class="soft" role="status">{opened ? messages.approvalWaiting : ""}</p>
    <div class="links">
        <button class="link" type="button" data-cancel onclick={onCancel}>{messages.cancel}</button>
    </div>
</DialogShell>

<style>
    /* Nothing to press; `header` puts this before the rule of the dialog. */
    header h1:focus {
        outline: none;
    }

    /* Never cut short: the end of a host says whose it is. */
    .host {
        padding: 10px 12px;
        font-weight: 600;
        text-align: center;
        overflow-wrap: anywhere;
        background: var(--surface-raised);
        border-radius: var(--radius);
    }

    .soft {
        color: var(--text-soft);
        font-size: 0.875rem;
        text-align: center;
    }

    .soft:empty {
        position: absolute;
    }
</style>
