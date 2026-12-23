import { flushSync, mount, unmount } from "svelte";
import { createHost } from "./createHost";
import type { DialogHandle, DialogProps } from "./dialogTypes";
import LoginDialog from "./LoginDialog.svelte";

/** Shows the login dialog. */
export function mountDialog(props: DialogProps): DialogHandle {
    const previousFocus = document.activeElement;
    const { host, root } = createHost();
    const dialog = mount(LoginDialog, { target: root, props });
    flushSync();

    return {
        destroy() {
            void unmount(dialog);
            host.remove();
            // Removing an open dialog does not give the focus back by itself.
            if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
        },
    };
}
