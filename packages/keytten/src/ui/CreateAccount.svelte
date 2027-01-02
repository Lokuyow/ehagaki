<svelte:options css="injected" />

<script lang="ts">
    import type { Messages } from "../i18n";
    import KeyText from "./KeyText.svelte";

    interface Props {
        messages: Messages;
        /** The key just made. While it is shown, which is also so after it could not be copied, it stays so behind the question whether to leave. */
        nsec: string;
        /** The key was shown or copied, so the user may have it. */
        onTake: () => void;
        /** The user says that they have a copy. */
        onNext: () => void;
    }

    let { messages, nsec, onTake, onNext }: Props = $props();

    let noted = $state(false);
</script>

<p>{messages.newKeyNotice}</p>

<div data-new-key>
    <KeyText {messages} value={nsec} showLabel={messages.showNewKey} copyLabel={messages.copyNewKey} {onTake} />
</div>

<label class="noted">
    <input type="checkbox" name="noted" bind:checked={noted} />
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

    .noted input {
        flex: none;
        width: 18px;
        height: 18px;
        margin: 3px 0 0;
        accent-color: var(--accent);
    }
</style>
