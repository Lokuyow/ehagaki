import { flushSync, mount, unmount } from "svelte";
import type { KeyttenLocale } from "../i18n";
import type { Live } from "../live";
import { createHost } from "./createHost";
import type { DialogHandle, DialogProps } from "./dialogTypes";
import { keepFocus } from "./keepFocus";
import LoginDialog from "./LoginDialog.svelte";
import type { Look } from "./theme";
import { withTexts, type WithoutTexts } from "./withTexts";

/** Shows the login dialog. */
export function mountDialog(look: Look, locale: Live<KeyttenLocale>, props: WithoutTexts<DialogProps>): DialogHandle {
    const giveFocusBack = keepFocus();
    const { root, remove } = createHost(look);
    const dialog = mount(LoginDialog, { target: root, props: withTexts(locale, props) });
    flushSync();

    return {
        destroy() {
            void unmount(dialog);
            remove();
            giveFocusBack();
        },
    };
}
