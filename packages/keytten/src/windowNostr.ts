import type { Event, EventTemplate } from "nostr-tools";
import type { Nip07Extension, Nip07Host } from "keytten-core/nip07Types";

const POLL_INTERVAL_MS = 50;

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
    let extension: unknown = page.nostr;
    try {
        Object.defineProperty(page, "nostr", {
            configurable: true,
            enumerable: true,
            get: () => provider,
            set: (value: unknown) => {
                // A script may write back what it read, as in `window.nostr = window.nostr || other`.
                if (value !== provider) extension = value;
            },
        });
    } catch {
        // The extension made the property its own for good.
    }

    function currentExtension(): unknown {
        const current = page.nostr;
        return current === provider ? extension : current;
    }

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
                    if (found || signal?.aborted || Date.now() >= deadline) {
                        // `Nip07AuthService` checks what was found.
                        resolve((found || undefined) as Nip07Extension | undefined);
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
