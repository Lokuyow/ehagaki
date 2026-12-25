import type { LoginLogger } from "keytten-core/logger";
import type { NosskeyPort } from "keytten-core/loginSession";
import { createNosskeyService } from "keytten-core/nosskey/nosskeyService";
import type { KeyttenTheme } from "./createKeytten";
import type { KeyttenLocale, Messages } from "./i18n";
import type { ApprovalHandle } from "./ui/mountApproval";

export interface KeyttenNosskeyOptions {
    messages: Messages;
    locale: KeyttenLocale;
    theme: KeyttenTheme;
    logger: LoginLogger;
}

export interface KeyttenNosskey {
    /** Nosskey for the session layer; the first request puts the approval dialog on the page. */
    port: NosskeyPort;
    destroy(): void;
}

/** Whether Nosskey can work in this page: it needs passkeys and a secure connection. */
export function isNosskeySupported(): boolean {
    return isSecureContext && typeof PublicKeyCredential !== "undefined" && Boolean(navigator.credentials);
}

/**
 * Nosskey with its approval dialog. The dialog stays on the page after the
 * first request, apart from the login dialog, because signing asks for an
 * approval too and moving the iframe would load it again.
 */
export function createKeyttenNosskey({ messages, locale, theme, logger }: KeyttenNosskeyOptions): KeyttenNosskey {
    let destroyed = false;
    let approval: ApprovalHandle | null = null;
    let mounting: Promise<void> | null = null;

    const service = createNosskeyService({
        logger,
        theme: () => theme === "dark" || (theme === "auto" && matchMedia("(prefers-color-scheme: dark)").matches)
            ? "neutral-dark"
            : "neutral-light",
        onStateChange: (state) => approval?.update(state),
    });

    function showable(): Promise<void> {
        mounting ??= import("./ui/mountApproval").then(({ mountApproval }) => {
            if (destroyed) throw new Error("keytten was destroyed");
            approval = mountApproval(theme, {
                messages,
                locale,
                attachFrame: service.attach,
                onDismiss: service.dismissApproval,
            });
        }).catch((error: unknown) => {
            // The next request tries again.
            mounting = null;
            throw error;
        });
        return mounting;
    }

    return {
        port: {
            async readPublicKey(isCurrent, expected) {
                await showable();
                return service.readPublicKey(isCurrent, expected);
            },
            signer(pubkey, isCurrent) {
                const signer = service.signer(pubkey, isCurrent);
                return {
                    getPublicKey: signer.getPublicKey,
                    async signEvent(event) {
                        await showable();
                        return signer.signEvent(event);
                    },
                    nip44: {
                        async encrypt(peer, plaintext) {
                            await showable();
                            return signer.nip44.encrypt(peer, plaintext);
                        },
                        async decrypt(peer, payload) {
                            await showable();
                            return signer.nip44.decrypt(peer, payload);
                        },
                    },
                };
            },
            dismissApproval: service.dismissApproval,
        },
        destroy() {
            destroyed = true;
            // Taking the frame off the page also ends a request that waits in it.
            approval?.destroy();
            approval = null;
        },
    };
}
