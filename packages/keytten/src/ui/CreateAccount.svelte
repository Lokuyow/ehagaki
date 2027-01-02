<svelte:options css="injected" />

<script lang="ts">
    import type { Messages } from "../i18n";
    import KeyText from "./KeyText.svelte";

    interface Props {
        messages: Messages;
        /** The key just made. While it is shown, which is also so after it could not be copied, it stays so behind the question whether to leave. */
        nsec: string;
        /** Whether the key was ever shown or copied. Before that nobody can have a copy of it. */
        taken: boolean;
        /** The user shows or copies the key. */
        onTake: () => void;
        /** The user says that they have a copy. */
        onNext: () => void;
    }

    let { messages, nsec, taken, onTake, onNext }: Props = $props();

    let noted = $state(false);
</script>

<p>{messages.newKeyNotice}</p>

<div data-new-key>
    <KeyText {messages} value={nsec} showLabel={messages.showNewKey} copyLabel={messages.copyNewKey} {onTake} />
</div>

<label class={["noted", { off: !taken }]}>
    <input type="checkbox" name="noted" disabled={!taken} bind:checked={noted} />
    <span>{messages.newKeyNoted}</span>
</label>
<button class="primary" type="button" data-next disabled={!noted} onclick={onNext}>{messages.next}</button>

<style>
    .noted {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        cursor: pointer;
    }

    /* As a button that cannot be pressed yet. */
    .off {
        opacity: 0.65;
        cursor: default;
    }

    .noted input {
        flex: none;
        width: 18px;
        height: 18px;
        margin: 3px 0 0;
        accent-color: var(--accent);
    }
</style>
