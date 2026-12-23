import { flushSync, mount, unmount } from "svelte";
import type { DialogHandle, DialogProps } from "./dialogTypes";
import LoginDialog from "./LoginDialog.svelte";

/** Shows the dialog in a shadow root of its own, so the page's styles do not reach it. */
export function mountDialog(props: DialogProps): DialogHandle {
    const previousFocus = document.activeElement;
    const host = document.createElement("div");
    host.dataset.keytten = "";
    // The page's inherited styles stop here; its `--keytten-*` properties still pass.
    host.style.setProperty("all", "initial");
    const root = host.attachShadow({ mode: "open" });
    document.body.append(host);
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
