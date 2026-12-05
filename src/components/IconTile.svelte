<script lang="ts">
    import type { Snippet } from "svelte";

    interface Props {
        /** The icon to show; it inherits the theme color and size. */
        children: Snippet;
    }

    let { children }: Props = $props();
</script>

<!--
    The tinted square in front of a login method, the account being unlocked,
    or the key input. The icon is rendered by the caller, so its mask URL stays
    in the caller's CSS, where Vite rewrites it for the base path.
-->
<span class="icon-tile" aria-hidden="true">
    {@render children()}
</span>

<style>
    .icon-tile {
        flex: 0 0 44px;
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        background: color-mix(in srgb, var(--theme) 16%, transparent);
        --svg: var(--theme);
        --icon-size: 26px;
    }
</style>
