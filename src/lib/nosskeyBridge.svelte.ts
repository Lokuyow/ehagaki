import type { EventTemplate } from "nostr-tools";
import { isSameAuthSession, type AuthStateSource } from "@ehagaki/nostr-login-core/sessionLiveness";
import {
    NosskeyError,
    type NosskeyErrorCode,
    nosskeyErrorMessage,
} from "@ehagaki/nostr-login-core/nosskey/nosskeyErrors";
import type { NosskeyMethod } from "@ehagaki/nostr-login-core/nosskey/nosskeyService";
import { getAppRuntimeEnvironment } from "./appRuntimeEnvironment";

type NosskeyServiceModule = typeof import("./appNosskeyService.svelte");
type NosskeyServiceInstance = NosskeyServiceModule["nosskey"];
type IsCurrent = () => boolean;

export { nosskeyErrorMessage };

export function canUseNosskey(): boolean {
    return getAppRuntimeEnvironment().runtimeKind === "standalone";
}

export const nosskeyUiState = $state<{
    visible: boolean;
    notice: NosskeyErrorCode | null;
}>({
    visible: false,
    notice: null,
});

let loadedService: NosskeyServiceInstance | null = null;
let servicePromise: Promise<NosskeyServiceInstance> | null = null;
let approvalHostLoader: (() => Promise<void>) | null = null;

export function syncNosskeyUiState(next: {
    visible?: boolean;
    notice?: NosskeyErrorCode | null;
}): void {
    if (next.visible !== undefined) {
        nosskeyUiState.visible = next.visible;
    }
    if (next.notice !== undefined) {
        nosskeyUiState.notice = next.notice;
    }
}

export function clearNosskeyNotice(): void {
    nosskeyUiState.notice = null;
    loadedService?.clearNotice();
}

export function registerNosskeyApprovalHost(ensureHost: () => Promise<void>): () => void {
    approvalHostLoader = ensureHost;
    return () => {
        if (approvalHostLoader === ensureHost) {
            approvalHostLoader = null;
        }
    };
}

async function loadNosskeyService(): Promise<NosskeyServiceInstance> {
    if (loadedService) {
        return loadedService;
    }
    if (!servicePromise) {
        servicePromise = import("./appNosskeyService.svelte")
            .then((mod) => {
                loadedService = mod.nosskey;
                return mod.nosskey;
            })
            .catch((error) => {
                servicePromise = null;
                throw error;
            });
    }
    return await servicePromise;
}

async function ensureNosskeyReady(): Promise<NosskeyServiceInstance> {
    const ensureHost = approvalHostLoader;
    if (!ensureHost) {
        return await loadNosskeyService();
    }
    const [service] = await Promise.all([
        loadNosskeyService(),
        ensureHost(),
    ]);
    await service.waitForAttach();
    return service;
}

/**
 * Loads the service and the approval layer for one request. A failure here
 * happens before the service sees the request, so it is reported here: the
 * notice is how the user learns about Nosskey errors.
 */
async function prepareRequest(isCurrent: IsCurrent): Promise<NosskeyServiceInstance> {
    if (!isCurrent()) {
        throw new NosskeyError("cancelled");
    }
    let service: NosskeyServiceInstance;
    try {
        service = await ensureNosskeyReady();
    } catch (error) {
        if (!isCurrent()) {
            throw new NosskeyError("cancelled");
        }
        // A chunk that failed to load is a connection problem to the user.
        const failure = error instanceof NosskeyError ? error : new NosskeyError("connection");
        reportNosskeyError(failure);
        throw failure;
    }
    if (!isCurrent()) {
        throw new NosskeyError("cancelled");
    }
    return service;
}

export async function readNosskeyPublicKey(
    isCurrent: IsCurrent,
    expected?: string,
): Promise<string> {
    const service = await prepareRequest(isCurrent);
    return await service.readPublicKey(isCurrent, expected);
}

/**
 * Shows the notice for an error. Before the service has loaded, the only
 * errors are the bridge's own NosskeyErrors and load failures, so nothing
 * needs the service's error mapping.
 */
export function reportNosskeyError(error: unknown, method?: NosskeyMethod): void {
    if (loadedService) {
        loadedService.report(error, method);
        return;
    }
    const code = error instanceof NosskeyError ? error.code : "connection";
    if (code !== "cancelled") {
        nosskeyUiState.notice = code;
    }
}

export function nosskeySignerForSession(
    source: AuthStateSource,
    snapshot = source.value,
    isActive: IsCurrent = () => true,
) {
    if (!canUseNosskey() || snapshot.type !== "nosskey" || !snapshot.isAuthenticated) {
        return null;
    }
    const isCurrent = () => isSameAuthSession(source.value, snapshot) && isActive();
    return {
        getPublicKey: async () => snapshot.pubkey,
        signEvent: async (event: EventTemplate) => {
            const service = await prepareRequest(isCurrent);
            return await service.signer(snapshot.pubkey, isCurrent).signEvent(event);
        },
    };
}
