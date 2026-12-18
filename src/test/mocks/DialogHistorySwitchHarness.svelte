<script lang="ts">
    import { tick } from "svelte";
    import { beginDialogHistoryHandoff } from "../../lib/hooks/useDialogHistory.svelte";
    import DialogHistoryPanel from "./DialogHistoryPanel.svelte";

    interface Props {
        /** 切り替え時に新しいパネルを先に描画するか（効果の実行順の両方を確かめる） */
        openNextFirst?: boolean;
        /** A が下位エントリ（設定のカテゴリ相当）を積んだ状態から切り替えるか */
        fromSubEntry?: boolean;
    }

    let { openNextFirst = false, fromSubEntry = false }: Props = $props();
    let active = $state<"a" | "b" | null>(null);
    let panelA = $state<{ pushSub(): void; closeForSwitch(): void } | null>(null);

    async function openA() {
        active = "a";
        await tick();
        if (fromSubEntry) panelA?.pushSub();
    }

    function switchToB() {
        beginDialogHistoryHandoff();
        panelA?.closeForSwitch();
        active = "b";
    }
</script>

<button type="button" onclick={openA}>open-a</button>
<button type="button" onclick={switchToB}>switch-b</button>
{#if openNextFirst && active === "b"}
    <DialogHistoryPanel name="b" onClose={() => (active = null)} />
{/if}
{#if active === "a"}
    <DialogHistoryPanel bind:this={panelA} name="a" pushSubEntry={fromSubEntry} onClose={() => (active = null)} />
{/if}
{#if !openNextFirst && active === "b"}
    <DialogHistoryPanel name="b" onClose={() => (active = null)} />
{/if}
