import { ZapError } from "./lnurlPay";

/** Resolves or rejects like `promise`, but rejects with `zap_aborted` as soon as `signal` aborts. */
export function untilAborted<T>(promise: Promise<T>, signal: AbortSignal | undefined): Promise<T> {
    if (!signal) return promise;
    if (signal.aborted) {
        promise.catch(() => undefined);
        return Promise.reject(new ZapError("zap_aborted"));
    }
    return new Promise<T>((resolve, reject) => {
        const onAbort = () => reject(new ZapError("zap_aborted"));
        signal.addEventListener("abort", onAbort, { once: true });
        promise.then(
            (value) => { signal.removeEventListener("abort", onAbort); resolve(value); },
            (error) => { signal.removeEventListener("abort", onAbort); reject(error); },
        );
    });
}

export interface SharedFlight<T> {
    abort: AbortController;
    /** Callers still waiting for the result. */
    leases: number;
    promise: Promise<T>;
}

/**
 * Runs `start` once per `key` for all concurrent callers. Aborting one caller rejects only that caller
 * with `zap_aborted`; the shared operation is aborted when the last waiting caller leaves.
 */
export function runSharedFlight<T>(
    flights: Map<string, SharedFlight<T>>,
    key: string,
    start: (signal: AbortSignal) => Promise<T>,
    signal: AbortSignal | undefined,
): Promise<T> {
    if (signal?.aborted) return Promise.reject(new ZapError("zap_aborted"));

    let flight = flights.get(key);
    if (!flight) {
        const abort = new AbortController();
        const created: SharedFlight<T> = {
            abort,
            leases: 0,
            promise: start(abort.signal).finally(() => {
                if (flights.get(key) === created) flights.delete(key);
            }),
        };
        created.promise.catch(() => undefined);
        flights.set(key, created);
        flight = created;
    }
    const shared = flight;
    shared.leases += 1;

    return new Promise<T>((resolve, reject) => {
        let left = false;
        const leave = (): boolean => {
            if (left) return false;
            left = true;
            signal?.removeEventListener("abort", onAbort);
            shared.leases -= 1;
            if (shared.leases === 0) {
                // No-op when the operation already settled.
                shared.abort.abort();
                if (flights.get(key) === shared) flights.delete(key);
            }
            return true;
        };
        const onAbort = () => { if (leave()) reject(new ZapError("zap_aborted")); };
        signal?.addEventListener("abort", onAbort, { once: true });
        shared.promise.then(
            (value) => { if (leave()) resolve(value); },
            (error) => { if (leave()) reject(error); },
        );
    });
}
