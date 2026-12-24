import { flushSync, mount, unmount, type ComponentProps } from "svelte";
import type { KeyttenTheme } from "../createKeytten";
import AccountButton from "./AccountButton.svelte";
import { createHost } from "./createHost";
import type { ButtonAccount } from "./dialogTypes";

export interface AccountButtonHandle {
    show(account: ButtonAccount | null): void;
    destroy(): void;
}

/** Puts the account button on the page, not shown until it is given an account. */
export function mountAccountButton(theme: KeyttenTheme, props: ComponentProps<typeof AccountButton>): AccountButtonHandle {
    const { host, root } = createHost(theme);
    const button = mount(AccountButton, { target: root, props });
    flushSync();

    return {
        show: button.show,
        destroy() {
            void unmount(button);
            host.remove();
        },
    };
}
