import { flushSync, mount, unmount, type ComponentProps } from "svelte";
import type { KeyttenTheme } from "../createKeytten";
import AccountDialog from "./AccountDialog.svelte";
import { createHost } from "./createHost";
import type { DialogHandle } from "./dialogTypes";
import { keepFocus } from "./keepFocus";

/** Shows the account screen. */
export function mountAccount(theme: KeyttenTheme, props: ComponentProps<typeof AccountDialog>): DialogHandle {
    const giveFocusBack = keepFocus();
    const { host, root } = createHost(theme);
    const dialog = mount(AccountDialog, { target: root, props });
    flushSync();

    return {
        destroy() {
            void unmount(dialog);
            host.remove();
            giveFocusBack();
        },
    };
}
