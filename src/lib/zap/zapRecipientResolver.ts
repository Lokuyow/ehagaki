import type { RxNostr } from "rx-nostr";
import { extractLightningAddress } from "./zapCapability";
import {
    ZapError,
    fetchLnurlPayParams,
    resolveLnurlPayUrl,
    type FetchLike,
    type LnurlPayParams,
} from "./lnurlPay";
import {
    planZapRecipientMetadataLoad,
    type ZapRecipientMetadataLoadOptions,
} from "./zapRecipientMetadata";

export const ZAP_RECIPIENT_LNURL_CACHE_TTL_MS = 3 * 60_000;

export type ZapMetadataRawLoader = (
    pubkey: string,
    options: ZapRecipientMetadataLoadOptions,
) => Promise<string | null>;

export interface ZapRecipientResolution {
    /** lud16 address (lowercased) for display. null when the profile has only lud06. */
    lightningAddress: string | null;
    lnurlPay: LnurlPayParams;
}

export interface ZapRecipientResolveOptions {
    rxNostr?: RxNostr;
    relayHints?: string[];
    signal?: AbortSignal;
}

export interface ZapRecipientResolverDeps {
    loadMetadataRaw?: ZapMetadataRawLoader;
    fetch?: FetchLike;
    now?: () => number;
    cacheTtlMs?: number;
}

interface CachedLnurlEntry {
    lnurlPayUrl: string;
    lnurlPay: LnurlPayParams;
    expiresAt: number;
}

interface SharedFlight<T> {
    abort: AbortController;
    leases: Set<object>;
    promise: Promise<T>;
}

/** Resolves or rejects like `promise`, but rejects with `zap_aborted` as soon as `signal` aborts. */
function untilAborted<T>(promise: Promise<T>, signal: AbortSignal | undefined): Promise<T> {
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

/**
 * Shares an in-flight async operation across concurrent callers with reference-counted abort leases.
 * Aborting one caller rejects only that caller unless all active callers have aborted.
 */
function runSharedFlight<T>(
    flights: Map<string, SharedFlight<T>>,
    key: string,
    start: (signal: AbortSignal) => Promise<T>,
    signal: AbortSignal | undefined,
): Promise<T> {
    if (signal?.aborted) {
        return Promise.reject(new ZapError("zap_aborted"));
    }

    let existing = flights.get(key);
    const lease = {};
    if (!existing || existing.abort.signal.aborted) {
        const abort = new AbortController();
        const leases = new Set<object>([lease]);
        const created: SharedFlight<T> = {
            abort,
            leases,
            promise: Promise.resolve() as Promise<T>,
        };
        flights.set(key, created);
        created.promise = (async () => {
            try {
                return await start(abort.signal);
            } finally {
                if (flights.get(key) === created) {
                    flights.delete(key);
                }
            }
        })();
        created.promise.catch(() => undefined);
        existing = created;
    } else {
        existing.leases.add(lease);
    }

    const flight = existing;
    return new Promise<T>((resolve, reject) => {
        let settled = false;
        const release = () => {
            if (settled) return false;
            settled = true;
            signal?.removeEventListener("abort", onAbort);
            flight.leases.delete(lease);
            if (flight.leases.size === 0 && !flight.abort.signal.aborted) {
                flight.abort.abort();
                if (flights.get(key) === flight) {
                    flights.delete(key);
                }
            }
            return true;
        };
        const onAbort = () => {
            if (release()) {
                reject(new ZapError("zap_aborted"));
            }
        };
        signal?.addEventListener("abort", onAbort, { once: true });
        if (signal?.aborted) {
            onAbort();
            return;
        }
        flight.promise.then(
            (value) => {
                if (!release()) return;
                resolve(value);
            },
            (error) => {
                if (!release()) return;
                reject(error);
            },
        );
    });
}

function tryParseTarget(metadataRaw: string | null): { lightningAddress: string | null; lnurlPayUrl: string } | null {
    if (!metadataRaw) return null;
    const address = extractLightningAddress(metadataRaw);
    if (!address) return null;
    try {
        return {
            lightningAddress: address.type === "lud16" ? address.value.toLowerCase() : null,
            lnurlPayUrl: resolveLnurlPayUrl(address),
        };
    } catch {
        return null;
    }
}

export function createZapRecipientResolver(deps: ZapRecipientResolverDeps = {}) {
    const now = deps.now ?? Date.now;
    const cacheTtlMs = deps.cacheTtlMs ?? ZAP_RECIPIENT_LNURL_CACHE_TTL_MS;
    const lnurlCache = new Map<string, CachedLnurlEntry>();
    const inFlightLnurl = new Map<string, SharedFlight<LnurlPayParams>>();
    const inFlightMetadata = new Map<string, SharedFlight<string | null>>();
    let generation = 0;

    function parseTargetOrThrow(pubkey: string, metadataRaw: string | null): { lightningAddress: string | null; lnurlPayUrl: string } {
        if (!metadataRaw) {
            lnurlCache.delete(pubkey);
            throw new ZapError("profile_not_found");
        }
        const address = extractLightningAddress(metadataRaw);
        if (!address) {
            lnurlCache.delete(pubkey);
            throw new ZapError("no_lightning_address");
        }
        try {
            return {
                lightningAddress: address.type === "lud16" ? address.value.toLowerCase() : null,
                lnurlPayUrl: resolveLnurlPayUrl(address),
            };
        } catch (error) {
            lnurlCache.delete(pubkey);
            throw error;
        }
    }

    async function resolveLnurlForUrl(
        pubkey: string,
        lnurlPayUrl: string,
        signal: AbortSignal | undefined,
        opGeneration: number,
    ): Promise<LnurlPayParams> {
        const cached = lnurlCache.get(pubkey);
        if (cached && cached.lnurlPayUrl === lnurlPayUrl && cached.expiresAt > now()) {
            return cached.lnurlPay;
        }

        const params = await runSharedFlight(
            inFlightLnurl,
            lnurlPayUrl,
            (sharedSignal) => fetchLnurlPayParams(lnurlPayUrl, { fetch: deps.fetch, signal: sharedSignal }),
            signal,
        );
        if (generation === opGeneration) {
            lnurlCache.set(pubkey, {
                lnurlPayUrl,
                lnurlPay: params,
                expiresAt: now() + cacheTtlMs,
            });
        }
        return params;
    }

    async function resolve(
        pubkey: string,
        options: ZapRecipientResolveOptions = {},
    ): Promise<ZapRecipientResolution> {
        if (options.signal?.aborted) throw new ZapError("zap_aborted");
        const opGeneration = generation;
        const relayHints = options.relayHints ?? [];

        if (deps.loadMetadataRaw) {
            const loadMetadataRaw = deps.loadMetadataRaw;
            const metadataRaw = await runSharedFlight(
                inFlightMetadata,
                pubkey,
                (sharedSignal) => loadMetadataRaw(pubkey, {
                    rxNostr: options.rxNostr,
                    relayHints,
                    signal: sharedSignal,
                }),
                options.signal,
            );
            if (options.signal?.aborted) throw new ZapError("zap_aborted");
            const { lightningAddress, lnurlPayUrl } = parseTargetOrThrow(pubkey, metadataRaw);
            const lnurlPay = await resolveLnurlForUrl(pubkey, lnurlPayUrl, options.signal, opGeneration);
            return { lightningAddress, lnurlPay };
        }

        const plan = planZapRecipientMetadataLoad(pubkey, {
            rxNostr: options.rxNostr,
            relayHints,
            signal: options.signal,
        }, now);
        const speculativeTarget = tryParseTarget(plan.initialMetadataRaw);
        if (!speculativeTarget) {
            const metadataRaw = await untilAborted(plan.metadataRawPromise, options.signal);
            if (options.signal?.aborted) throw new ZapError("zap_aborted");
            const { lightningAddress, lnurlPayUrl } = parseTargetOrThrow(pubkey, metadataRaw);
            const lnurlPay = await resolveLnurlForUrl(pubkey, lnurlPayUrl, options.signal, opGeneration);
            return { lightningAddress, lnurlPay };
        }

        // Known kind 0 already has a Lightning address: start LNURL resolution immediately
        // while any stale kind 0 refresh runs concurrently.
        const speculativeController = new AbortController();
        const abortSpeculative = () => speculativeController.abort();
        options.signal?.addEventListener("abort", abortSpeculative, { once: true });
        let speculativeUsed = false;
        const speculativeLnurlPromise = resolveLnurlForUrl(
            pubkey,
            speculativeTarget.lnurlPayUrl,
            speculativeController.signal,
            opGeneration,
        );
        speculativeLnurlPromise.catch(() => undefined);

        try {
            const metadataRaw = await untilAborted(plan.metadataRawPromise, options.signal);
            if (options.signal?.aborted) throw new ZapError("zap_aborted");
            const actualTarget = parseTargetOrThrow(pubkey, metadataRaw);
            if (actualTarget.lnurlPayUrl === speculativeTarget.lnurlPayUrl) {
                speculativeUsed = true;
                const lnurlPay = await untilAborted(speculativeLnurlPromise, options.signal);
                return { lightningAddress: actualTarget.lightningAddress, lnurlPay };
            }

            speculativeController.abort();
            lnurlCache.delete(pubkey);
            const lnurlPay = await resolveLnurlForUrl(pubkey, actualTarget.lnurlPayUrl, options.signal, opGeneration);
            return { lightningAddress: actualTarget.lightningAddress, lnurlPay };
        } finally {
            options.signal?.removeEventListener("abort", abortSpeculative);
            if (!speculativeUsed) {
                speculativeController.abort();
            }
        }
    }

    function clear(): void {
        generation += 1;
        lnurlCache.clear();
        for (const flight of inFlightMetadata.values()) {
            flight.abort.abort();
        }
        inFlightMetadata.clear();
        for (const flight of inFlightLnurl.values()) {
            flight.abort.abort();
        }
        inFlightLnurl.clear();
    }

    return {
        resolve,
        clear,
    };
}

export type ZapRecipientResolver = ReturnType<typeof createZapRecipientResolver>;

export const zapRecipientResolver = createZapRecipientResolver();
