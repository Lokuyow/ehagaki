import { untrack } from "svelte";

/**
 * Runs `onOpen` each time `isOpen()` turns true, including when the component
 * mounts already open. Reads inside `onOpen` do not rerun it.
 */
export function useOnDialogOpen(isOpen: () => boolean, onOpen: () => void): void {
    let wasOpen = false;

    $effect(() => {
        const open = isOpen();
        if (open && !wasOpen) {
            untrack(onOpen);
        }
        wasOpen = open;
    });
}
