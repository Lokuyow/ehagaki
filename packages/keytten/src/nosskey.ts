import type { EventTemplate } from "nostr-tools";
import type { LoginLogger } from "keytten-core/logger";
import type { NosskeyPort } from "keytten-core/loginSession";
import type { Nip44Cipher } from "keytten-core/nip44";
import { createNosskeyService } from "keytten-core/nosskey/nosskeyService";
import type { KeyttenLocale, Messages } from "./i18n";
import type { ApprovalHandle } from "./ui/mountApproval";
import type { Look } from "./ui/theme";

export interface KeyttenNosskeyOptions {
    messages: Messages;
    locale: KeyttenLocale;
    look: Look;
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
export function createKeyttenNosskey({ messages, locale, look, logger }: KeyttenNosskeyOptions): KeyttenNosskey {
    let destroyed = false;
    let approval: ApprovalHandle | null = null;
    let mounting: Promise<void> | null = null;

    const service = createNosskeyService({
        logger,
        theme: () => (look.isDark() ? "neutral-dark" : "neutral-light"),
        onStateChange: (state) => approval?.update(state),
    });

    function showable(): Promise<void> {
        mounting ??= import("./ui/mountApproval").then(({ mountApproval }) => {
            if (destroyed) throw new Error("keytten was destroyed");
            approval = mountApproval(look, {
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

    function signerOf(pubkey: string, isCurrent: () => boolean, signal?: AbortSignal) {
        const signer = service.signer(pubkey, isCurrent, signal);
        const nip44: Nip44Cipher = {
            async encrypt(peer, plaintext) {
                await showable();
                return signer.nip44.encrypt(peer, plaintext);
            },
            async decrypt(peer, payload) {
                await showable();
                return signer.nip44.decrypt(peer, payload);
            },
        };
        return {
            getPublicKey: signer.getPublicKey,
            async signEvent(event: EventTemplate) {
                await showable();
                return signer.signEvent(event);
            },
            nip44,
        };
    }

    return {
        port: {
            async readPublicKey(isCurrent, expected) {
                await showable();
                return service.readPublicKey(isCurrent, expected);
            },
            signer: (pubkey, isCurrent) => ({
                ...signerOf(pubkey, isCurrent),
                withSignal: (signal) => signerOf(pubkey, isCurrent, signal),
            }),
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
