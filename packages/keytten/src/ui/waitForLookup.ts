/** No longer than the relays are asked. A page's own `getProfile` may never answer. */
export const LOOKUP_LIMIT_MS = 8_000;

/**
 * Calls `onEnd` once when the lookup is over or has taken too long, for the
 * shape that stands in until then. Returns what stops the wait without a call.
 */
export function waitForLookup(lookup: Promise<unknown>, onEnd: () => void): () => void {
    let waiting = true;
    const limit = setTimeout(end, LOOKUP_LIMIT_MS);

    function stop(): void {
        waiting = false;
        clearTimeout(limit);
    }
    function end(): void {
        if (!waiting) return;
        stop();
        onEnd();
    }

    void lookup.then(end, end);
    return stop;
}
