import { appModalBarrier } from "../stores/appModalBarrier.svelte";
import type { EventTemplate } from "nostr-tools";
import type { NosskeyIframeClient } from "nosskey-iframe";
import { NosskeyError, type NosskeyErrorCode } from "./nosskeyErrors";
import {
    canUseNosskey,
    nosskeyErrorMessage,
    nosskeySignerForSession,
    syncNosskeyUiState,
} from "./nosskeyBridge.svelte";
import { validateSignedEventResult } from "./signedEventResultValidator";
import { isLowerHex64 } from "./utils/nostrHexUtils";

type Client = Pick<NosskeyIframeClient, "iframe" | "ready" | "getPublicKey" | "signEvent" | "destroy">;
type Theme = "neutral-dark" | "neutral-light";
type ClientFactory = (container: HTMLElement, theme: Theme) => Promise<Client>;
type IsCurrent = () => boolean;
type NosskeyMethod = "getPublicKey" | "signEvent";

const FRAME_URL = "https://nosskey.app/#/iframe";
const READY_TIMEOUT = 15_000;
const REQUEST_TIMEOUT = "Nosskey iframe request timed out";

function normalizeError(error: unknown, method?: NosskeyMethod): NosskeyError {
    if (error instanceof NosskeyError) return error;
    const codes = { NO_KEY: "no_key", USER_REJECTED: "declined", RATE_LIMITED: "rate_limited" } as const;
    if (error instanceof Error && "code" in error) {
        const code = error.code;
        if (typeof code === "string" && Object.hasOwn(codes, code)) {
            return new NosskeyError(codes[code as keyof typeof codes]);
        }
        switch (code) {
            case "NOT_AUTHORIZED":
            case "INVALID_REQUEST":
            case "UNKNOWN_METHOD":
                console.warn("nosskey_iframe_request_failed", { code });
                break;
            case "INTERNAL": {
                let reason: NosskeyError["code"] = "connection";
                if (method === "signEvent") {
                    // The host forwards the exception message without its name.
                    // Match known WebAuthn failures without logging arbitrary host text.
                    reason = "signing_failed";
                    if (error.message === "WebAuthn is not supported on sites with TLS certificate errors.") {
                        reason = "passkey_connection_security";
                    } else if (error.message === "PRF secret not available") {
                        reason = "passkey_prf_unavailable";
                    } else if (error.message === "Authentication failed"
                        || error.message.startsWith("The operation either timed out or was not allowed.")) {
                        reason = "passkey_failed";
                    }
                }
                console.warn("nosskey_iframe_request_failed", { code, reason });
                return new NosskeyError(reason);
            }
        }
        return new NosskeyError("connection");
    }
    if (error instanceof Error && error.message.startsWith(REQUEST_TIMEOUT)) {
        return new NosskeyError("timeout");
    }
    return new NosskeyError("connection");
}

export { canUseNosskey, nosskeyErrorMessage, nosskeySignerForSession };

async function createHostedClient(container: HTMLElement, theme: Theme): Promise<Client> {
    if (!canUseNosskey() || !window.isSecureContext || typeof PublicKeyCredential === "undefined" || !navigator.credentials) {
        throw new NosskeyError("unavailable");
    }
    const { NosskeyIframeClient } = await import("nosskey-iframe");
    return new NosskeyIframeClient({ container, theme, iframeUrl: FRAME_URL });
}

export function createNosskeyService(
    createClient: ClientFactory = createHostedClient,
    onVisibilityChange?: (visible: boolean) => void,
    onNoticeChange?: (notice: NosskeyErrorCode | null) => void,
) {
    const state = $state({ visible: false, pending: 0, notice: null as NosskeyError["code"] | null, theme: "neutral-light" as Theme });
    let container: HTMLElement | undefined;
    let loading: Promise<Client> | undefined;
    let client: Client | undefined;
    let observer: MutationObserver | undefined;
    let queue = Promise.resolve();
    let notifyHidden: (() => void) | undefined;
    let frameGeneration = 0;
    const attachWaiters = new Set<() => void>();

    function setVisible(visible: boolean): void {
        state.visible = visible;
        onVisibilityChange?.(visible);
    }

    function setNotice(notice: NosskeyErrorCode | null): void {
        state.notice = notice;
        onNoticeChange?.(notice);
    }

    function dismissApproval(): void {
        // The SDK cannot cancel a single RPC. An explicit exit discards the
        // entire approval so a stuck host cannot keep the page inert.
        frameGeneration++;
        observer?.disconnect();
        observer = undefined;
        const dismissed = client;
        client = undefined;
        loading = undefined;
        setVisible(false);
        notifyHidden?.();
        dismissed?.destroy();
    }

    function attach(target: HTMLElement): () => void {
        container = target;
        for (const resolve of attachWaiters) {
            resolve();
        }
        attachWaiters.clear();
        return () => {
            if (container !== target) return;
            container = undefined;
            dismissApproval();
        };
    }

    function waitForAttach(timeoutMs = 5000): Promise<void> {
        if (container) {
            return Promise.resolve();
        }
        return new Promise<void>((resolve, reject) => {
            const finish = () => {
                clearTimeout(timer);
                attachWaiters.delete(finish);
                resolve();
            };
            const timer = setTimeout(() => {
                attachWaiters.delete(finish);
                reject(new NosskeyError("unavailable"));
            }, timeoutMs);
            attachWaiters.add(finish);
        });
    }

    async function initialize(generation: number): Promise<Client> {
        const target = container;
        if (!target) throw new NosskeyError("unavailable");
        const theme = target.ownerDocument.documentElement.classList.contains("dark") ? "neutral-dark" : "neutral-light";
        state.theme = theme;
        const instance = await createClient(target, theme);
        if (container !== target || generation !== frameGeneration) {
            instance.destroy();
            throw new NosskeyError("cancelled");
        }
        client = instance;
        const syncVisibility = () => {
            if (client !== instance) return;
            setVisible(instance.iframe.style.display !== "none");
            if (!state.visible) notifyHidden?.();
        };
        const visibilityObserver = new MutationObserver(syncVisibility);
        observer = visibilityObserver;
        visibilityObserver.observe(instance.iframe, { attributes: true, attributeFilter: ["style"] });
        syncVisibility();
        let timer: ReturnType<typeof setTimeout> | undefined;
        try {
            await Promise.race([
                instance.ready(),
                new Promise<never>((_, reject) => {
                    timer = setTimeout(() => reject(new NosskeyError("ready_timeout")), READY_TIMEOUT);
                }),
            ]);
            return instance;
        } catch (error) {
            visibilityObserver.disconnect();
            if (client === instance) {
                client = undefined;
                observer = undefined;
                setVisible(false);
                instance.destroy();
            }
            throw error;
        } finally {
            clearTimeout(timer);
        }
    }

    function getClient(): Promise<Client> {
        if (!loading) {
            const attempt = initialize(frameGeneration).catch((error: unknown) => {
                if (loading === attempt) loading = undefined;
                throw error;
            });
            loading = attempt;
        }
        return loading;
    }

    function report(error: unknown, method?: NosskeyMethod): NosskeyError {
        const normalized = normalizeError(error, method);
        if (normalized.code !== "cancelled") setNotice(normalized.code);
        return normalized;
    }

    function request<T>(method: NosskeyMethod, isCurrent: IsCurrent, run: (instance: Client) => Promise<T>): Promise<T> {
        state.pending++;
        const generation = frameGeneration;
        const current = () => generation === frameGeneration && isCurrent();
        const assertCurrent = () => {
            if (!current()) throw new NosskeyError("cancelled");
        };
        const result = queue.then(async () => {
            assertCurrent();
            setNotice(null);
            const instance = await getClient();
            assertCurrent();
            const value = await run(instance);
            assertCurrent();
            return value;
        }).catch((error: unknown) => {
            if (!current()) throw new NosskeyError("cancelled");
            throw report(error, method);
        }).finally(() => { state.pending--; });
        const waitForHidden = () => {
            if (client?.iframe.style.display === "none" || !client) return;
            return new Promise<void>((resolve) => {
                notifyHidden = () => { notifyHidden = undefined; resolve(); };
            });
        };
        // Deliver the result to the caller while an old host dialog can still be dismissed.
        queue = result.then(waitForHidden, waitForHidden);
        return result;
    }

    function readPublicKey(isCurrent: IsCurrent, expected?: string): Promise<string> {
        return request("getPublicKey", isCurrent, async (instance) => {
            const pubkey = await instance.getPublicKey();
            if (!isLowerHex64(pubkey)) throw new NosskeyError("invalid_result");
            if (expected && pubkey !== expected) throw new NosskeyError("identity_mismatch");
            return pubkey;
        });
    }

    function signer(pubkey: string, isCurrent: IsCurrent) {
        return {
            getPublicKey: async () => pubkey,
            signEvent: (event: EventTemplate) => request("signEvent", isCurrent, async (instance) => {
                if (event.kind === 22242) throw new NosskeyError("unavailable");
                const template = {
                    kind: event.kind,
                    created_at: event.created_at,
                    content: event.content,
                    tags: event.tags.map((tag) => [...tag]),
                };
                const result = await instance.signEvent(template);
                let validated;
                try {
                    if (!isLowerHex64(result?.pubkey)) throw new NosskeyError("invalid_result");
                    validated = validateSignedEventResult(template, result, result.pubkey);
                } catch {
                    throw new NosskeyError("invalid_result");
                }
                if (validated.pubkey !== pubkey) throw new NosskeyError("identity_mismatch");
                return validated;
            }),
        };
    }

    return {
        state,
        attach,
        waitForAttach,
        dismissApproval,
        readPublicKey,
        signer,
        report,
        clearNotice: () => { setNotice(null); },
    };
}

export const nosskey = createNosskeyService(
    undefined,
    (visible) => {
        appModalBarrier.active = visible;
        syncNosskeyUiState({ visible });
    },
    (notice) => {
        syncNosskeyUiState({ notice });
    },
);
