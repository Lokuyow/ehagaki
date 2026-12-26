import type { Event, EventTemplate } from "nostr-tools";
import type { Nip07Extension, Nip07Host } from "keytten-core/nip07Types";

const POLL_INTERVAL_MS = 50;

/**
 * Marks a provider of this package, and answers with the extension it keeps
 * aside. In the global registry, because a second copy of this module (a hot
 * reload, a second script) must know the first one's provider too.
 */
const KEPT_EXTENSION = Symbol.for("keytten.keptExtension");

function isKeyttenProvider(value: unknown): value is { [KEPT_EXTENSION](): unknown } {
    return typeof value === "object" && value !== null && KEPT_EXTENSION in value;
}

/** The extension behind what `window.nostr` holds, which may be a provider of this package. */
function extensionBehind(value: unknown): unknown {
    return isKeyttenProvider(value) ? value[KEPT_EXTENSION]() : value;
}

/**
 * Some scripts put an object of their own at `window.nostr` before the
 * extension comes. As `Nip07AuthService` decides, and one that cannot even be
 * looked at is none.
 */
function isExtension(value: unknown): value is Nip07Extension {
    if (typeof value !== "object" || value === null) return false;
    try {
        const { getPublicKey, signEvent } = value as Partial<Record<keyof Nip07Extension, unknown>>;
        return typeof getPublicKey === "function" && typeof signEvent === "function";
    } catch {
        return false;
    }
}

/** What `window.nostr` answers with: a NIP-07 provider for the public key and signatures only. */
export interface WindowNostrProvider {
    getPublicKey(): Promise<string>;
    signEvent(event: EventTemplate): Promise<Event>;
}

export interface WindowNostr {
    /**
     * The browser's own extension, for the NIP-07 login. It is never the
     * provider installed here: that one would ask itself forever.
     */
    extensionHost: Nip07Host;
    /** Waits for the extension, which may come after the page; for `Nip07AuthService`. */
    waitForExtension(timeoutMs: number, options?: { signal?: AbortSignal }): Promise<Nip07Extension | undefined>;
    /** Gives `window.nostr` back to the extension, or removes it. */
    uninstall(): void;
}

/**
 * Puts the provider at `window.nostr` and keeps the extension that is there,
 * or comes later, aside. An extension that redefines the property wins: it is
 * not taken back, and one that locked the property is left alone.
 */
export function installWindowNostr(target: object, provider: WindowNostrProvider): WindowNostr {
    const page = target as { nostr?: unknown };
    // Never another keytten's provider: the login would ask that one instead of an extension.
    let extension: unknown = extensionBehind(page.nostr);
    Object.defineProperty(provider, KEPT_EXTENSION, { configurable: true, value: () => extension });
    try {
        Object.defineProperty(page, "nostr", {
            configurable: true,
            enumerable: true,
            get: () => provider,
            set: (value: unknown) => {
                // A script may write back what it read, as in `window.nostr = window.nostr || other`.
                if (!isKeyttenProvider(value)) extension = value;
            },
        });
    } catch {
        // The extension made the property its own for good.
    }

    const currentExtension = () => extensionBehind(page.nostr);

    return {
        extensionHost: {
            get nostr() { return currentExtension(); },
        },
        waitForExtension(timeoutMs, { signal } = {}) {
            const deadline = Date.now() + timeoutMs;
            // Polled: nothing tells when an extension redefines the property.
            return new Promise((resolve) => {
                function check(): void {
                    const found = currentExtension();
                    if (isExtension(found) || signal?.aborted || Date.now() >= deadline) {
                        resolve(isExtension(found) ? found : undefined);
                        return;
                    }
                    setTimeout(check, POLL_INTERVAL_MS);
                }
                check();
            });
        },
        uninstall() {
            if (page.nostr !== provider) return;
            if (extension === undefined) {
                delete page.nostr;
                return;
            }
            Object.defineProperty(page, "nostr", { configurable: true, enumerable: true, writable: true, value: extension });
        },
    };
}
