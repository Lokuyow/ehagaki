<script lang="ts">
    import { Tooltip } from "bits-ui";
    import KeyboardButtonBar from "../../../components/KeyboardButtonBar.svelte";
    import PollDialog from "../../../components/PollDialog.svelte";

    // App.svelte と同じつなぎ方で、メニューからアンケートを開く
    let open = $state(false);
    let returnFocus = $state<HTMLElement | null>(null);
</script>

<Tooltip.Provider>
    <KeyboardButtonBar
        pollAvailable={true}
        onOpenPollDialog={(trigger) => {
            returnFocus = trigger;
            open = true;
        }}
    />
    {#if open}
        <PollDialog bind:open {returnFocus} />
    {/if}
</Tooltip.Provider>
