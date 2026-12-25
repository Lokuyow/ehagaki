<script lang="ts">
    import type { Snippet } from "svelte";
    import { preventKeyboardFocusChange } from "../lib/utils/keyboardFocusUtils";

    interface Props {
        /** The input. */
        children: Snippet;
        showLabel: string;
        /** The input's `type` follows it; fields may share it. */
        shown: boolean;
    }

    let { children, showLabel, shown = $bindable() }: Props = $props();
</script>

<!-- An input for a key or a password, with a button inside it to show what was typed. -->
<div class="secret-field">
    {@render children()}
    <button
        type="button"
        aria-label={showLabel}
        aria-pressed={shown}
        onclick={() => (shown = !shown)}
        onmousedown={preventKeyboardFocusChange}
    >
        <span class="svg-icon" class:show-icon={!shown} class:hide-icon={shown} aria-hidden="true"></span>
    </button>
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

    /* Edge adds its own button to show a password. */
    div.secret-field > :global(input::-ms-reveal) {
        display: none;
    }

    /* The app's hover background would cover the field. */
    .secret-field button[aria-pressed] {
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

    .svg-icon {
        --svg: currentColor;
        --icon-size: 24px;
    }

    .show-icon {
        mask-image: url("/icons/visibility_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .hide-icon {
        mask-image: url("/icons/visibility_off_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }
</style>
