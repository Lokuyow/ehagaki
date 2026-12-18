<script lang="ts">
    import {
        isDialogHistoryHandoffClosing,
        orphanDialogHistoryEntry,
        useDialogHistory,
    } from "../../lib/hooks/useDialogHistory.svelte";

    interface Props {
        name: string;
        onClose: () => void;
        /** 設定のカテゴリのように、開いた後に自分の下位エントリを 1 つ積むか */
        pushSubEntry?: boolean;
    }

    let { name, onClose, pushSubEntry = false }: Props = $props();
    let open = $state(true);

    const handle = useDialogHistory(
        () => open,
        () => {
            open = false;
            onClose();
        },
    );

    export function pushSub(): void {
        history.pushState({ dialogSubEntry: true }, "", window.location.href);
    }

    export function closeForSwitch(): void {
        if (pushSubEntry && isDialogHistoryHandoffClosing()) orphanDialogHistoryEntry(handle.getModalId());
        open = false;
    }
</script>

<output data-testid="panel">{name}</output>
