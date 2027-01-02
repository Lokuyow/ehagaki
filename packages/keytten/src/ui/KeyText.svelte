<svelte:options css="injected" />

<script lang="ts">
    import type { Messages } from "../i18n";
    import { copyText } from "./copyText";
    import { focusFirst } from "./focusFirst";
    import Icon from "./Icon.svelte";

    interface Props {
        messages: Messages;
        /**
         * A key to keep. It is in the page's elements only while it is shown,
         * which is also so after it could not be copied.
         */
        value: string;
        showLabel: string;
        copyLabel: string;
        /** Whether the focus starts on the button that shows the key. */
        takesFocus?: boolean;
        /** The user asks to see or copy the key, and may have it from then on, also when that fails. */
        onTake?: () => void;
    }

    let { messages, value, showLabel, copyLabel, takesFocus = true, onTake }: Props = $props();

    let shown = $state(false);
    let copied = $state(false);
    let copyFailed = $state(false);

    function toggle(): void {
        onTake?.();
        shown = !shown;
    }

    async function copy(): Promise<void> {
        onTake?.();
        copied = await copyText(value);
        copyFailed = !copied;
        // To be copied by hand.
        if (copyFailed) shown = true;
    }
</script>

<div class="text">
    <div class="key">
        {#if shown}
            <code translate="no">{value}</code>
        {:else}
            <!-- Unseen zeros take the room of the key, each under a dot, so that showing the key moves nothing. -->
            <span class="mask" aria-hidden="true">{#each { length: value.length }}<span>0</span>{/each}</span>
        {/if}
    </div>

    <ul class="options">
        <li>
            <button type="button" data-show-key aria-pressed={shown} onclick={toggle} {@attach takesFocus && focusFirst}>
                <Icon name={shown ? "eyeOff" : "eye"} />
                <span>{showLabel}</span>
            </button>
        </li>
        <li>
            <button type="button" data-copy-key onclick={copy}>
                <Icon name="copy" />
                <span>{copyLabel}</span>
            </button>
        </li>
    </ul>
    <p class="note" role="status">{copied ? messages.copied : copyFailed ? messages.copyByHand : ""}</p>
</div>

<style>
    /* As far apart as the rest of the panel. */
    .text {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
    }

    .key {
        display: grid;
        padding: 8px 12px;
        font: 0.9375rem/1.5 ui-monospace, monospace;
        overflow-wrap: anywhere;
        background: var(--surface-raised);
        border: 1px solid var(--line);
        border-radius: var(--radius);
    }

    code {
        font: inherit;
        user-select: all;
        -webkit-user-select: all;
    }

    .mask {
        visibility: hidden;
        user-select: none;
        -webkit-user-select: none;
    }

    .mask span {
        position: relative;
    }

    /* Outside the text, so a font of another width for the dot changes no line. */
    .mask span::after {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        visibility: visible;
        content: "•";
    }

    .note {
        color: var(--text-soft);
        font-size: 0.875rem;
    }

    /* Kept in the page while empty, so a screen reader announces the next message. */
    .note:empty {
        position: absolute;
    }
</style>
