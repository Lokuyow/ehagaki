import { flushSync, mount, unmount, type ComponentProps } from "svelte";
import type { KeyttenLocale } from "../i18n";
import type { Live } from "../live";
import type { KeyttenProfile } from "../profile";
import AccountButton from "./AccountButton.svelte";
import { createHost } from "./createHost";
import type { ButtonAccount } from "./dialogTypes";
import { keepInTarget } from "./keepInTarget";
import type { Look } from "./theme";
import { withTexts, type WithoutTexts } from "./withTexts";

export interface AccountButtonHandle {
    show(account: ButtonAccount | null): void;
    /** Shows what a lookup of the account finds, and that it goes on, if it is the one shown. */
    follow(pubkey: string, lookup: Promise<KeyttenProfile>): void;
    /** Shows a newer answer about the account, if it is still the one shown. */
    showProfile(pubkey: string, found: KeyttenProfile): void;
    destroy(): void;
}

/**
 * Puts the account button on the page, not shown until it is given an account:
 * in the page's own element with `target`, and in a corner without.
 */
export function mountAccountButton(
    look: Look,
    locale: Live<KeyttenLocale>,
    target: string | Element | null,
    props: WithoutTexts<ComponentProps<typeof AccountButton>>,
): AccountButtonHandle {
    const { host, root, remove } = createHost(look, target === null ? document.body : null);
    const button = mount(AccountButton, { target: root, props: withTexts(locale, props) });
    flushSync();
    const placed = target === null ? null : keepInTarget(host, target);
    if (placed) {
        // Without an account it takes no room, not even the gap of a flex container.
        host.style.display = "none";
        host.style.verticalAlign = "middle";
        if (props.showName) {
            // A long name is cut short before it widens the page's element.
            host.style.minWidth = "0";
            host.style.maxWidth = "100%";
        }
    }

    return {
        show(account) {
            button.show(account);
            if (!placed) return;
            host.style.display = account ? "inline-block" : "none";
            if (account) placed.start();
            else placed.stop();
        },
        follow: button.follow,
        showProfile: button.showProfile,
        destroy() {
            placed?.stop();
            void unmount(button);
            remove();
        },
    };
}
