import type { NosskeyServiceState } from "keytten-core/nosskey/nosskeyService";
import { flushSync, mount, unmount, type ComponentProps } from "svelte";
import type { KeyttenTheme } from "../createKeytten";
import { createHost } from "./createHost";
import NosskeyApproval from "./NosskeyApproval.svelte";

export interface ApprovalHandle {
    /** Shows, hides or annotates the approval as the service says. */
    update(state: NosskeyServiceState): void;
    destroy(): void;
}

/** Puts the Nosskey approval dialog on the page, closed until a request needs it. */
export function mountApproval(theme: KeyttenTheme, props: ComponentProps<typeof NosskeyApproval>): ApprovalHandle {
    const { host, root } = createHost(theme);
    const approval = mount(NosskeyApproval, { target: root, props });
    // Attaches the frame's container now, before the request that waits for it.
    flushSync();

    return {
        update: approval.update,
        destroy() {
            void unmount(approval);
            host.remove();
        },
    };
}
