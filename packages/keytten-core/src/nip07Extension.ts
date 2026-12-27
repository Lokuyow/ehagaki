import type { Nip07Extension, Nip07Host } from "./nip07Types";

/** Whether the value has what a login needs of a NIP-07 extension. */
export function isNip07Extension(value: unknown): value is Nip07Extension {
    if (typeof value !== "object" || value === null) return false;
    try {
        const { getPublicKey, signEvent } = value as Partial<Record<keyof Nip07Extension, unknown>>;
        return typeof getPublicKey === "function" && typeof signEvent === "function";
    } catch {
        // One that cannot even be looked at is none.
        return false;
    }
}

/** The extension at the host, if it can be read. */
export function readNip07Extension(host: Nip07Host): Nip07Extension | null {
    try {
        const { nostr } = host;
        return isNip07Extension(nostr) ? nostr : null;
    } catch {
        return null;
    }
}

/** Most extensions come while the page loads. After that, a wait may go on for as long as the page is open. */
function nextLookMs(elapsedMs: number): number {
    if (elapsedMs < 1_000) return 10;
    return elapsedMs < 5_000 ? 100 : 1_000;
}

/**
 * Waits until the host has an extension, which may be injected after the page's
 * own scripts ran. Nothing announces it, so this looks again and again, and
 * never touches the host's `nostr`. Gives `undefined` when none came within
 * `timeoutMs` (without a limit when that is not positive) or the wait was
 * aborted, and leaves no timer behind.
 */
export function waitForNip07Extension(
    host: Nip07Host,
    timeoutMs: number,
    { signal }: { signal?: AbortSignal } = {},
): Promise<Nip07Extension | undefined> {
    const limitMs = timeoutMs > 0 ? timeoutMs : Number.POSITIVE_INFINITY;
    const startedAt = Date.now();
    return new Promise((resolve) => {
        let timer: ReturnType<typeof setTimeout> | undefined;

        function finish(found?: Nip07Extension): void {
            clearTimeout(timer);
            signal?.removeEventListener("abort", onAbort);
            resolve(found);
        }
        function onAbort(): void {
            finish();
        }
        function look(): void {
            const found = signal?.aborted ? null : readNip07Extension(host);
            const elapsedMs = Date.now() - startedAt;
            if (found || signal?.aborted || elapsedMs >= limitMs) {
                finish(found ?? undefined);
                return;
            }
            timer = setTimeout(look, Math.min(nextLookMs(elapsedMs), limitMs - elapsedMs));
        }

        signal?.addEventListener("abort", onAbort, { once: true });
        look();
    });
}
