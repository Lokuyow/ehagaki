<svelte:options css="injected" />

<script lang="ts">
    import Icon from "./Icon.svelte";

    interface Props {
        /** Already checked by `loadProfile`. */
        picture: string | undefined;
    }

    let { picture }: Props = $props();

    let failed = $state<string>();
</script>

<!-- An account's picture, filling what it is in, or a person without one that loads. -->
{#if picture && picture !== failed}
    <img src={picture} alt="" referrerpolicy="no-referrer" onerror={() => { failed = picture; }} />
{:else}
    <Icon name="user" />
{/if}

<style>
    img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
</style>
