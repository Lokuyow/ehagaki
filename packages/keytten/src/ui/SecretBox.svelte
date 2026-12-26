<svelte:options css="injected" />

<script lang="ts">
    import type { Snippet } from "svelte";
    import Icon from "./Icon.svelte";

    interface Props {
        /** What the button does, for a screen reader. */
        label: string;
        shown: boolean;
        onToggle: () => void;
        /** The input, of type `password` unless `shown`. */
        children: Snippet;
    }

    let { label, shown, onToggle, children }: Props = $props();
</script>

<!-- A field for a key or a password in a `.form`, with a button that shows what was typed. -->
<div class="secret">
    {@render children()}
    <button class="icon-button" type="button" aria-label={label} aria-pressed={shown} onclick={onToggle}>
        <Icon name={shown ? "eyeOff" : "eye"} />
    </button>
</div>

<style>
    .secret {
        position: relative;
    }

    /* `.form` too, to win over the shared field and button styles. */
    :global(.form) .secret :global(input) {
        padding-inline-end: 48px;
    }

    /* Edge adds its own button to show a password. */
    :global(.form) .secret :global(input::-ms-reveal) {
        display: none;
    }

    :global(.form) .secret button {
        position: absolute;
        inset-block: 0;
        inset-inline-end: 0;
        /* Keeps the focus ring inside the field, off its border. */
        outline-offset: -5px;
    }

    @media (hover: hover) {
        /* A background would cover the field's border. */
        :global(.form) .secret button:hover {
            color: var(--text);
            background: none;
        }
    }
</style>
