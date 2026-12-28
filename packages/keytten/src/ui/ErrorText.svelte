<svelte:options css="injected" />

<script module lang="ts">
    /** The site that some of the messages name. */
    const SITE = "nosskey.app";
</script>

<script lang="ts">
    interface Props {
        /** One of keytten's own messages, never a text from outside: a name in it becomes a link. */
        message: string;
    }

    let { message }: Props = $props();
</script>

{#each message.split(SITE) as part, index}{#if index > 0}<a href="https://{SITE}/" target="_blank" rel="noopener noreferrer">{SITE}</a>{/if}{part}{/each}

<style>
    a {
        /* Easier to press, without moving the text around it. */
        padding: 12px 4px;
        margin-inline: -4px;
        color: inherit;
        text-decoration: underline;
        text-underline-offset: 2px;
        border-radius: var(--radius);
    }
</style>
