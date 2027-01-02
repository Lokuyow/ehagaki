import { flushSync, mount, unmount, type ComponentProps } from "svelte";
import type { KeyttenLocale } from "../i18n";
import type { Live } from "../live";
import { createHost } from "./createHost";
import type { DialogHandle } from "./dialogTypes";
import { keepFocus } from "./keepFocus";
import SignerApproval from "./SignerApproval.svelte";
import type { Look } from "./theme";
import { withTexts, type WithoutTexts } from "./withTexts";

/** Shows the page a signer app wants an approval on, above any other screen. */
export function mountSignerApproval(look: Look, locale: Live<KeyttenLocale>, props: WithoutTexts<ComponentProps<typeof SignerApproval>>): DialogHandle {
    const giveFocusBack = keepFocus();
    const { root, remove } = createHost(look);
    const dialog = mount(SignerApproval, { target: root, props: withTexts(locale, props) });
    flushSync();

    return {
        destroy() {
            void unmount(dialog);
            remove();
            giveFocusBack();
        },
    };
}
