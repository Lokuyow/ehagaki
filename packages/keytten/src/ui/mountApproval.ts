import type { NosskeyServiceState } from "keytten-core/nosskey/nosskeyService";
import { flushSync, mount, unmount, type ComponentProps } from "svelte";
import { createHost } from "./createHost";
import NosskeyApproval from "./NosskeyApproval.svelte";
import type { Look } from "./theme";

export interface ApprovalHandle {
    /** Shows, hides or annotates the approval as the service says. */
    update(state: NosskeyServiceState): void;
    destroy(): void;
}

/** Puts the Nosskey approval dialog on the page, closed until a request needs it. */
export function mountApproval(look: Look, props: ComponentProps<typeof NosskeyApproval>): ApprovalHandle {
    const { host, root } = createHost(look);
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
