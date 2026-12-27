import { flushSync, mount, unmount, type ComponentProps } from "svelte";
import { createHost } from "./createHost";
import type { DialogHandle } from "./dialogTypes";
import { keepFocus } from "./keepFocus";
import SignerApproval from "./SignerApproval.svelte";
import type { Look } from "./theme";

/** Shows the page a signer app wants an approval on, above any other screen. */
export function mountSignerApproval(look: Look, props: ComponentProps<typeof SignerApproval>): DialogHandle {
    const giveFocusBack = keepFocus();
    const { host, root } = createHost(look);
    const dialog = mount(SignerApproval, { target: root, props });
    flushSync();

    return {
        destroy() {
            void unmount(dialog);
            host.remove();
            giveFocusBack();
        },
    };
}
