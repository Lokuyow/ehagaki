import type { LoginLogger } from "keytten-core/logger";
import type { Nip46Approval } from "keytten-core/nip46/types";
import type { KeyttenTheme } from "./createKeytten";
import type { KeyttenLocale, Messages } from "./i18n";
import type { DialogHandle } from "./ui/dialogTypes";

export interface SignerApprovals {
    /** Asks the user to open the page that the signer app wants an approval on. */
    ask(approval: Nip46Approval): void;
    destroy(): void;
}

/**
 * The screens for pages of a signer app, one at a time and in the order they
 * came. One stays until it is answered or given up: another page never takes
 * its place, so what the user reads is what the button opens.
 */
export function createSignerApprovals(options: {
    messages: Messages;
    locale: KeyttenLocale;
    theme: KeyttenTheme;
    logger: Pick<LoginLogger, "error">;
}): SignerApprovals {
    const { messages, locale, theme, logger } = options;
    let waiting: Nip46Approval[] = [];
    let shown: Nip46Approval | null = null;
    /** Stays after its answer until the next one takes its place, so that the page behind does not flash up. */
    let screen: DialogHandle | null = null;

    function removeScreen(): void {
        screen?.destroy();
        screen = null;
    }

    /** The requests that wait for the same page go with it. */
    function giveUp({ url }: Nip46Approval): void {
        for (const approval of waiting.filter((other) => other.url === url)) approval.cancel();
    }

    function onEnd(ended: Nip46Approval): void {
        waiting = waiting.filter((approval) => approval !== ended);
        if (shown !== ended) return;
        shown = null;
        if (waiting.length === 0) removeScreen();
        void showNext();
    }

    async function showNext(): Promise<void> {
        const [approval] = waiting;
        if (shown || !approval) return;
        shown = approval;
        try {
            const { mountSignerApproval } = await import("./ui/mountSignerApproval");
            // Over before its screen was there.
            if (shown !== approval) return;
            removeScreen();
            screen = mountSignerApproval(theme, { messages, locale, url: approval.url, onCancel: () => giveUp(approval) });
        } catch (error) {
            logger.error("the approval screen could not be shown", error);
            // Over by now, and the next one tries for itself.
            if (shown !== approval) return;
            giveUp(approval);
        }
    }

    return {
        ask(approval) {
            if (approval.signal.aborted) return;
            waiting.push(approval);
            approval.signal.addEventListener("abort", () => onEnd(approval), { once: true });
            void showNext();
        },
        destroy() {
            for (const approval of [...waiting]) approval.cancel();
        },
    };
}
