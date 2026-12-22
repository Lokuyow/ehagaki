import {
    createNosskeyService,
    type NosskeyServiceState,
} from "@ehagaki/nostr-login-core/nosskey/nosskeyService";
import { appModalBarrier } from "../stores/appModalBarrier.svelte";
import { canUseNosskey, syncNosskeyUiState } from "./nosskeyBridge.svelte";

/**
 * eHagaki's Nosskey service. The bridge (`nosskeyBridge.svelte.ts`) loads this
 * module on the first request, so the service and nosskey-iframe stay out of
 * the startup bundle.
 */

/** What the approval layer shows, kept reactive for Svelte. */
export const nosskeyApprovalState = $state<NosskeyServiceState>({
    visible: false,
    pending: 0,
    notice: null,
    theme: "neutral-light",
});

export const nosskey = createNosskeyService({
    isAvailable: canUseNosskey,
    // The iframe follows eHagaki's dark mode, read when the iframe starts.
    theme: () => document.documentElement.classList.contains("dark") ? "neutral-dark" : "neutral-light",
    environment: {
        isSecureContext: window.isSecureContext,
        publicKeyCredential: typeof PublicKeyCredential === "undefined" ? undefined : PublicKeyCredential,
        credentials: navigator.credentials,
    },
    onStateChange: (state) => {
        Object.assign(nosskeyApprovalState, state);
    },
    onVisibilityChange: (visible) => {
        appModalBarrier.active = visible;
        syncNosskeyUiState({ visible });
    },
    onNoticeChange: (notice) => {
        syncNosskeyUiState({ notice });
    },
});
