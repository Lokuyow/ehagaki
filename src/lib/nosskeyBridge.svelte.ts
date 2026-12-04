import type { EventTemplate } from "nostr-tools";
import { isSameAuthSession, type AuthStateSource } from "./sessionLiveness";
import {
    NosskeyError,
    type NosskeyErrorCode,
    nosskeyErrorMessage,
} from "./nosskeyErrors";
import { getAppRuntimeEnvironment } from "./appRuntimeEnvironment";

type NosskeyServiceModule = typeof import("./nosskeyService.svelte");
type NosskeyServiceInstance = NosskeyServiceModule["nosskey"];
type NosskeyMethod = "getPublicKey" | "signEvent";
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
        servicePromise = import("./nosskeyService.svelte")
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

export async function readNosskeyPublicKey(
    isCurrent: IsCurrent,
    expected?: string,
): Promise<string> {
    if (!isCurrent()) {
        throw new NosskeyError("cancelled");
    }
    const service = await ensureNosskeyReady();
    if (!isCurrent()) {
        throw new NosskeyError("cancelled");
    }
    return await service.readPublicKey(isCurrent, expected);
}

export function reportNosskeyError(error: unknown, method?: NosskeyMethod): void {
    if (loadedService) {
        loadedService.report(error, method);
        return;
    }
    if (error instanceof NosskeyError) {
        if (error.code !== "cancelled") {
            nosskeyUiState.notice = error.code;
        }
        return;
    }
    void loadNosskeyService().then((service) => {
        service.report(error, method);
    });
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
            if (!isCurrent()) {
                throw new NosskeyError("cancelled");
            }
            const service = await ensureNosskeyReady();
            if (!isCurrent()) {
                throw new NosskeyError("cancelled");
            }
            return await service.signer(snapshot.pubkey, isCurrent).signEvent(event);
        },
    };
}
