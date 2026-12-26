<svelte:options css="injected" />

<script lang="ts">
    // The version alone ends up in the build, not the rest of the file.
    import { version } from "../../package.json";
</script>

<p>keytten {version}</p>

<style>
    /* The last line of a screen, close to the edge: it is there for bug reports, not for the user's task. */
    p {
        margin-block: -4px -12px;
        color: var(--text-soft);
        font-size: 0.75rem;
        line-height: 1rem;
        text-align: center;
    }
</style>
