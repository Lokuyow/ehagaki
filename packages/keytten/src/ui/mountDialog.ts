import { flushSync, mount, unmount } from "svelte";
import type { KeyttenTheme } from "../createKeytten";
import { createHost } from "./createHost";
import type { DialogHandle, DialogProps } from "./dialogTypes";
import { keepFocus } from "./keepFocus";
import LoginDialog from "./LoginDialog.svelte";

/** Shows the login dialog. */
export function mountDialog(theme: KeyttenTheme, props: DialogProps): DialogHandle {
    const giveFocusBack = keepFocus();
    const { host, root } = createHost(theme);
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
