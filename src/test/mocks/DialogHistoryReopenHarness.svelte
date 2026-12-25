<script lang="ts">
    import DialogHistoryPanel from "./DialogHistoryPanel.svelte";

    // 受け渡しを使わずに、A を閉じた直後（履歴の戻りが届く前）に B を開く
    let active = $state<"a" | "b" | null>(null);
</script>

<button type="button" onclick={() => (active = "a")}>open-a</button>
<button type="button" onclick={() => (active = null)}>close</button>
<button type="button" onclick={() => (active = "b")}>open-b</button>
{#if active === "a"}
    <DialogHistoryPanel name="a" onClose={() => (active = null)} />
{/if}
{#if active === "b"}
    <DialogHistoryPanel name="b" onClose={() => (active = null)} />
{/if}
