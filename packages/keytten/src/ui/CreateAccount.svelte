<svelte:options css="injected" />

<script lang="ts">
    import type { Messages } from "../i18n";
    import { copyText } from "./copyText";
    import { focusFirst } from "./focusFirst";
    import Icon from "./Icon.svelte";

    interface Props {
        messages: Messages;
        /**
         * The key just made. It is in the page's elements only while it is
         * shown, which is also so behind the question whether to leave, and
         * after it could not be copied.
         */
        nsec: string;
        /** The user says that they have a copy. */
        onNext: () => void;
    }

    let { messages, nsec, onNext }: Props = $props();

    let shown = $state(false);
    let noted = $state(false);
    let copied = $state(false);
    let copyFailed = $state(false);

    async function copy(): Promise<void> {
        copied = await copyText(nsec);
        copyFailed = !copied;
        // To be copied by hand.
        if (copyFailed) shown = true;
    }
</script>

<p>{messages.newKeyNotice}</p>

<div class="key" data-new-key>
    {#if shown}
        <code translate="no">{nsec}</code>
    {:else}
        <!-- Unseen zeros take the room of the key, each under a dot, so that showing the key moves nothing. -->
        <span class="mask" aria-hidden="true">{#each { length: nsec.length }}<span>0</span>{/each}</span>
    {/if}
</div>

<ul class="options">
    <li>
        <button type="button" data-show-key aria-pressed={shown} onclick={() => { shown = !shown; }} {@attach focusFirst}>
            <Icon name={shown ? "eyeOff" : "eye"} />
            <span>{messages.showNewKey}</span>
        </button>
    </li>
    <li>
        <button type="button" data-copy-key onclick={copy}>
            <Icon name="copy" />
            <span>{messages.copyNewKey}</span>
        </button>
    </li>
</ul>
<p class="note" role="status">{copied ? messages.copiedNewKey : copyFailed ? messages.copyByHand : ""}</p>

<label class="noted">
    <input type="checkbox" name="noted" bind:checked={noted} />
    <span>{messages.newKeyNoted}</span>
</label>
<button class="primary" type="button" data-next disabled={!noted} onclick={onNext}>{messages.next}</button>

<style>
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

    .noted {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        cursor: pointer;
    }

    .noted input {
        flex: none;
        width: 18px;
        height: 18px;
        margin: 3px 0 0;
        accent-color: var(--accent);
    }
</style>
