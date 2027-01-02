import { flushSync, mount, unmount, type ComponentProps } from "svelte";
import type { KeyttenLocale } from "../i18n";
import type { Live } from "../live";
import type { KeyttenProfile } from "../profile";
import AccountDialog from "./AccountDialog.svelte";
import { createHost } from "./createHost";
import type { DialogHandle } from "./dialogTypes";
import { keepFocus } from "./keepFocus";
import type { Look } from "./theme";
import { withTexts, type WithoutTexts } from "./withTexts";

export { createKeyExport } from "../keyExport";

export interface AccountHandle extends DialogHandle {
    /** Shows a newer answer about the account, if it is the one shown. */
    showProfile(pubkey: string, found: KeyttenProfile): void;
}

/** Shows the account screen. */
export function mountAccount(look: Look, locale: Live<KeyttenLocale>, props: WithoutTexts<ComponentProps<typeof AccountDialog>>): AccountHandle {
    const giveFocusBack = keepFocus();
    const { root, remove } = createHost(look);
    const dialog = mount(AccountDialog, { target: root, props: withTexts(locale, props) });
    flushSync();

    return {
        showProfile: dialog.showProfile,
        destroy() {
            void unmount(dialog);
            remove();
            giveFocusBack();
        },
    };
}
