import { flushSync, mount, unmount } from "svelte";
import { createHost } from "./createHost";
import type { DialogHandle, DialogProps } from "./dialogTypes";
import { keepFocus } from "./keepFocus";
import LoginDialog from "./LoginDialog.svelte";
import type { Look } from "./theme";

/** Shows the login dialog. */
export function mountDialog(look: Look, props: DialogProps): DialogHandle {
    const giveFocusBack = keepFocus();
    const { host, root } = createHost(look);
    const dialog = mount(LoginDialog, { target: root, props });
    flushSync();

    return {
        destroy() {
            void unmount(dialog);
            host.remove();
            giveFocusBack();
        },
    };
}
