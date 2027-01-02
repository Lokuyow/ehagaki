import type { EventTemplate } from "nostr-tools";
import type { NosskeyIframeClient } from "nosskey-iframe";
import { isLowerHex64 } from "../hex";
import { validateSignedEventResult } from "../signedEventResult";
import type { LoginLogger } from "../logger";
import type { Nip44Cipher } from "../nip44";
import { isLoopbackHostname } from "../loopbackHost";
import { NosskeyError, type NosskeyErrorCode } from "./nosskeyErrors";

/** The part of the nosskey-iframe client the service uses. */
export type NosskeyClient = Pick<NosskeyIframeClient, "iframe" | "ready" | "getPublicKey" | "signEvent" | "destroy">
    & Partial<Pick<NosskeyIframeClient, "nip44">>;
export type NosskeyTheme = "neutral-dark" | "neutral-light";
export type NosskeyClientFactory = (container: HTMLElement, theme: NosskeyTheme) => Promise<NosskeyClient>;
type IsCurrent = () => boolean;
export type NosskeyMethod = "getPublicKey" | "signEvent" | "nip44Encrypt" | "nip44Decrypt";

/** The Nosskey approval page the default client embeds. */
export const NOSSKEY_IFRAME_URL = "https://nosskey.app/#/iframe";

/** What the default client checks before it loads nosskey-iframe. */
export interface NosskeyEnvironment {
    isSecureContext: boolean;
    /** The page's `PublicKeyCredential`, or `undefined` without WebAuthn. */
    publicKeyCredential: unknown;
    /** The page's `navigator.credentials`, or `undefined` without WebAuthn. */
    credentials: unknown;
}

/** What the approval layer shows. */
export interface NosskeyServiceState {
    /** Whether the Nosskey iframe asks for an approval. */
    visible: boolean;
    /** Requests waiting for or in an approval. */
    pending: number;
    notice: NosskeyErrorCode | null;
    theme: NosskeyTheme;
}

export interface NosskeyServiceOptions {
    /**
     * Makes the iframe client. The default loads nosskey-iframe on the first
     * request and embeds `iframeUrl`.
     */
    createClient?: NosskeyClientFactory;
    /**
     * Whether Nosskey may be used here (eHagaki: the standalone app only).
     * Default: always. Only the default client asks it, when it starts the
     * iframe client; with your own `createClient`, check it there.
     */
    isAvailable?: () => boolean;
    /** WebAuthn support the default client requires. Default: read from `globalThis` when a request starts. */
    environment?: NosskeyEnvironment;
    /**
     * The approval page for the default client. Default (also for an empty
     * string): `NOSSKEY_IFRAME_URL`.
     * The iframe may use the page's passkeys (WebAuthn), so pass only a
     * Nosskey origin you trust (`https:`, or localhost while developing),
     * never a URL a user typed. Anything else that is not `https:` (apart
     * from `http:` on localhost), or a URL with a user name or password,
     * makes `createNosskeyService` throw a `TypeError`.
     */
    iframeUrl?: string;
    /** The approval appeared or went away; a host can block its own dialogs meanwhile. */
    onVisibilityChange?: (visible: boolean) => void;
    /** The notice to show the user changed. */
    onNoticeChange?: (notice: NosskeyErrorCode | null) => void;
    /**
     * A field of `state` changed to a different value. Receives a copy. Not
     * called when a value is set to what it already was.
     */
    onStateChange?: (state: NosskeyServiceState) => void;
    /**
     * The iframe's theme, read each time the iframe client starts. Default:
     * `"neutral-light"`. Pass a function to follow the page's own theme
     * (eHagaki reads `<html class="dark">`).
     */
    theme?: NosskeyTheme | (() => NosskeyTheme);
    /** Receives failed iframe requests. Default: `globalThis.console`. */
    logger?: Pick<LoginLogger, "warn">;
}
const READY_TIMEOUT = 15_000;
const REQUEST_TIMEOUT = "Nosskey iframe request timed out";

function normalizeError(
    logger: Pick<LoginLogger, "warn">,
    error: unknown,
    method?: NosskeyMethod,
): NosskeyError {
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
                logger.warn("nosskey_iframe_request_failed", { code });
                break;
            case "INTERNAL": {
                let reason: NosskeyError["code"] = "connection";
                if (method && method !== "getPublicKey") {
                    // The host forwards the exception message without its name.
                    // Match known WebAuthn failures without logging arbitrary host text.
                    reason = method === "signEvent" ? "signing_failed" : "cipher_failed";
                    if (error.message === "WebAuthn is not supported on sites with TLS certificate errors.") {
                        reason = "passkey_connection_security";
                    } else if (error.message === "PRF secret not available") {
                        reason = "passkey_prf_unavailable";
                    } else if (error.message === "Authentication failed"
                        || error.message.startsWith("The operation either timed out or was not allowed.")) {
                        reason = "passkey_failed";
                    }
                }
                logger.warn("nosskey_iframe_request_failed", { code, reason });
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

/**
 * The approval page may use the page's passkeys, so the default client embeds
 * only an `https:` page, or `http:` on this device (localhost, 127.0.0.0/8,
 * ::1) while developing, and never a URL with a user name or password.
 * Whether the origin is a Nosskey one you trust is still the caller's call.
 */
function checkIframeUrl(iframeUrl: string): string {
    let url: URL;
    try {
        url = new URL(iframeUrl);
    } catch {
        throw new TypeError("createNosskeyService: iframeUrl must be an absolute URL");
    }
    const isLocal = url.protocol === "http:" && isLoopbackHostname(url.hostname);
    if (url.protocol !== "https:" && !isLocal) {
        throw new TypeError("createNosskeyService: iframeUrl must use https: (or http: on localhost)");
    }
    if (url.username || url.password) {
        throw new TypeError("createNosskeyService: iframeUrl must not contain a user name or password");
    }
    return iframeUrl;
}

function readGlobalEnvironment(): NosskeyEnvironment {
    const scope = globalThis as typeof globalThis & { PublicKeyCredential?: unknown };
    return {
        isSecureContext: scope.isSecureContext === true,
        publicKeyCredential: scope.PublicKeyCredential,
        credentials: scope.navigator?.credentials,
    };
}

function createHostedClientFactory(
    isAvailable: () => boolean,
    environment: NosskeyEnvironment | undefined,
    iframeUrl: string,
): NosskeyClientFactory {
    return async (container, theme) => {
        const env = environment ?? readGlobalEnvironment();
        if (!isAvailable() || !env.isSecureContext || env.publicKeyCredential === undefined || !env.credentials) {
            throw new NosskeyError("unavailable");
        }
        const { NosskeyIframeClient } = await import("nosskey-iframe");
        return new NosskeyIframeClient({ container, theme, iframeUrl });
    };
}

export type NosskeyService = ReturnType<typeof createNosskeyService>;

export function createNosskeyService(options: NosskeyServiceOptions = {}) {
    const {
        isAvailable = () => true,
        onVisibilityChange,
        onNoticeChange,
        onStateChange,
        theme: themeOption = "neutral-light",
        logger = globalThis.console,
    } = options;
    const createClient = options.createClient
        // An empty iframeUrl (an unset setting) means the default page.
        ?? createHostedClientFactory(isAvailable, options.environment, checkIframeUrl(options.iframeUrl || NOSSKEY_IFRAME_URL));
    // A fixed theme is known from the start; a function is read when the iframe starts.
    let state: Readonly<NosskeyServiceState> = {
        visible: false,
        pending: 0,
        notice: null,
        theme: typeof themeOption === "function" ? "neutral-light" : themeOption,
    };

    /** Replaces `state` with a new object, so a snapshot can be compared by reference. */
    function update(next: Partial<NosskeyServiceState>): void {
        const changed = (Object.keys(next) as (keyof NosskeyServiceState)[])
            .some((key) => next[key] !== state[key]);
        if (!changed) return;
        state = { ...state, ...next };
        onStateChange?.({ ...state });
    }
    let container: HTMLElement | undefined;
    let loading: Promise<NosskeyClient> | undefined;
    let client: NosskeyClient | undefined;
    let observer: MutationObserver | undefined;
    let queue = Promise.resolve();
    let notifyHidden: (() => void) | undefined;
    let frameGeneration = 0;
    /** Goes up with each `dismissApproval`, which also cancels the requests that wait for their turn. */
    let dismissals = 0;
    const attachWaiters = new Set<() => void>();

    function setVisible(visible: boolean): void {
        update({ visible });
        onVisibilityChange?.(visible);
    }

    function setNotice(notice: NosskeyErrorCode | null): void {
        update({ notice });
        onNoticeChange?.(notice);
    }

    function dismissApproval(): void {
        dismissals++;
        discardFrame();
    }

    /** The next request starts a new one. */
    function discardFrame(): void {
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

    async function initialize(generation: number): Promise<NosskeyClient> {
        const target = container;
        if (!target) throw new NosskeyError("unavailable");
        const theme = typeof themeOption === "function" ? themeOption() : themeOption;
        update({ theme });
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

    function getClient(): Promise<NosskeyClient> {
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
        const normalized = normalizeError(logger, error, method);
        if (normalized.code !== "cancelled") setNotice(normalized.code);
        return normalized;
    }

    /** `signal` ends this request alone. The ones that wait behind it go on. */
    function request<T>(
        method: NosskeyMethod,
        isCurrent: IsCurrent,
        run: (instance: NosskeyClient) => Promise<T>,
        signal?: AbortSignal,
    ): Promise<T> {
        if (signal?.aborted) return Promise.reject(new NosskeyError("cancelled"));
        update({ pending: state.pending + 1 });
        const dismissal = dismissals;
        const current = () => dismissal === dismissals && !signal?.aborted && isCurrent();
        const assertCurrent = () => {
            if (!current()) throw new NosskeyError("cancelled");
        };
        /** The host has the request, so it may show an approval for it. */
        let asked = false;
        let ended = false;
        const end = () => {
            if (ended) return;
            ended = true;
            signal?.removeEventListener("abort", onAbort);
            update({ pending: state.pending - 1 });
        };
        const onAbort = () => {
            end();
            if (asked) discardFrame();
        };
        signal?.addEventListener("abort", onAbort);
        const result = queue.then(async () => {
            assertCurrent();
            setNotice(null);
            const instance = await getClient();
            assertCurrent();
            asked = true;
            const value = await run(instance);
            assertCurrent();
            return value;
        }).catch((error: unknown) => {
            if (!current()) throw new NosskeyError("cancelled");
            throw report(error, method);
        }).finally(end);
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

    /** NIP-44 of the iframe client; one passed in as `createClient` may lack it. */
    function cipherOf(instance: NosskeyClient): Nip44Cipher {
        if (!instance.nip44) throw new NosskeyError("cipher_failed");
        return instance.nip44;
    }

    /**
     * Once `signal` is aborted, the signer's requests end with `cancelled`, one
     * that still waits for its turn when that comes, and the approval of the
     * one that is open goes away. Other requests go on.
     */
    function signer(pubkey: string, isCurrent: IsCurrent, signal?: AbortSignal) {
        // Nosskey does not say which account encrypted. With another one
        // chosen there, decrypting fails, and so does signing the event that
        // would carry the encrypted text (`identity_mismatch`).
        const nip44: Nip44Cipher = {
            encrypt: (peer, plaintext) =>
                request("nip44Encrypt", isCurrent, (instance) => cipherOf(instance).encrypt(peer, plaintext), signal),
            decrypt: (peer, payload) =>
                request("nip44Decrypt", isCurrent, (instance) => cipherOf(instance).decrypt(peer, payload), signal),
        };
        return {
            getPublicKey: async () => pubkey,
            signEvent: (event: EventTemplate) => request("signEvent", isCurrent, async (instance) => {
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
            }, signal),
            nip44,
        };
    }

    return {
        /**
         * The current state; not reactive. It is a new object after every
         * change, so it can be compared by reference. Use `onStateChange` to
         * follow it.
         */
        get state(): Readonly<NosskeyServiceState> {
            return state;
        },
        attach,
        waitForAttach,
        dismissApproval,
        readPublicKey,
        signer,
        report,
        clearNotice: () => { setNotice(null); },
    };
}
