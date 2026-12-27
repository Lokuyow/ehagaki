import { flushSync, mount, unmount, type ComponentProps } from "svelte";
import type { KeyttenProfile } from "../profile";
import AccountDialog from "./AccountDialog.svelte";
import { createHost } from "./createHost";
import type { DialogHandle } from "./dialogTypes";
import { keepFocus } from "./keepFocus";
import type { Look } from "./theme";

export { createKeyExport } from "../keyExport";

export interface AccountHandle extends DialogHandle {
    /** Shows a newer answer about the account, if it is the one shown. */
    showProfile(pubkey: string, found: KeyttenProfile): void;
}

/** Shows the account screen. */
export function mountAccount(look: Look, props: ComponentProps<typeof AccountDialog>): AccountHandle {
    const giveFocusBack = keepFocus();
    const { host, root } = createHost(look);
    const dialog = mount(AccountDialog, { target: root, props });
    flushSync();

    return {
        showProfile: dialog.showProfile,
        destroy() {
            void unmount(dialog);
            host.remove();
            giveFocusBack();
        },
    };
}
