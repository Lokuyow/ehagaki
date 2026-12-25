<script lang="ts">
    import type { Snippet } from "svelte";
    import { preventKeyboardFocusChange } from "../lib/utils/keyboardFocusUtils";

    interface Props {
        /** The input. */
        children: Snippet;
        filled: boolean;
        clearLabel: string;
        /** Empties the value; the focus goes back to the input here. */
        onClear: () => void;
        /** Left out for a field with nothing to hide. */
        showLabel?: string;
        /** The input's `type` follows it; fields may share it. */
        shown?: boolean;
        disabled?: boolean;
    }

    let {
        children,
        filled,
        clearLabel,
        onClear,
        showLabel,
        shown = $bindable(false),
        disabled = false,
    }: Props = $props();

    let fieldEl: HTMLDivElement;

    function clear(): void {
        onClear();
        // The button goes away with the text.
        fieldEl.querySelector("input")?.focus({ preventScroll: true });
    }
</script>

<!-- An input for a key or a password, with buttons inside it to clear and to show what was typed. -->
<div class="secret-field" class:with-toggle={!!showLabel} bind:this={fieldEl}>
    {@render children()}
    {#if filled && !disabled}
        <button
            type="button"
            class="clear"
            aria-label={clearLabel}
            onclick={clear}
            onmousedown={preventKeyboardFocusChange}
            ontouchstart={preventKeyboardFocusChange}
        >
            <span class="clear-icon svg-icon" aria-hidden="true"></span>
        </button>
    {/if}
    {#if showLabel}
        <button
            type="button"
            class="toggle"
            aria-label={showLabel}
            aria-pressed={shown}
            onclick={() => (shown = !shown)}
            onmousedown={preventKeyboardFocusChange}
            ontouchstart={preventKeyboardFocusChange}
        >
            <span class="svg-icon" class:show-icon={!shown} class:hide-icon={shown} aria-hidden="true"></span>
        </button>
    {/if}
</div>

<style>
    .secret-field {
        position: relative;
        display: flex;
        align-items: center;
        flex: 1 1 auto;
        width: 100%;
        min-width: 0;
    }

    /* `div` too, to win over the padding each form gives its inputs. */
    div.secret-field > :global(input) {
        flex: 1;
        min-width: 0;
        padding-inline-end: 48px;
    }

    div.secret-field.with-toggle > :global(input) {
        padding-inline-end: 92px;
    }

    /* Edge adds its own button to show a password. */
    div.secret-field > :global(input::-ms-reveal) {
        display: none;
    }

    /* The app's hover background would cover the field. */
    .secret-field button.clear,
    .secret-field button.toggle {
        position: absolute;
        inset-block: 0;
        inset-inline-end: 2px;
        width: 44px;
        height: auto;
        background-color: transparent;
        color: var(--text-muted);
        /* Keeps the focus ring inside the field. */
        outline-offset: -4px;
    }

    .with-toggle button.clear {
        inset-inline-end: 46px;
    }

    .svg-icon {
        --svg: currentColor;
        --icon-size: 24px;
    }

    .clear-icon {
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .show-icon {
        mask-image: url("/icons/visibility_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .hide-icon {
        mask-image: url("/icons/visibility_off_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }
</style>
