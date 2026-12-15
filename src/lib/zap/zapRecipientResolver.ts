import type { RxNostr } from "rx-nostr";
import { extractLightningAddress } from "./zapCapability";
import {
    ZapError,
    fetchLnurlPayParams,
    resolveLnurlPayUrl,
    type FetchLike,
    type LnurlPayParams,
} from "./lnurlPay";
import { runSharedFlight, untilAborted, type SharedFlight } from "./zapAbort";
import {
    planZapRecipientMetadataLoad,
    type ZapRecipientMetadataLoadOptions,
    type ZapRecipientMetadataPlan,
} from "./zapRecipientMetadata";

/**
 * Resolves a Zap recipient's LNURL-pay service (kind 0 → lud16/lud06 → LNURL-pay) for both
 * `ZapService.prepare` and `zapSignerDirectory`, so the two share one request and one short cache.
 */

/** How long validated LNURL-pay params are reused. A changed callback is picked up after this. */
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
    /**
     * Replaces the profile cache lookup. Concurrent loads for one pubkey are shared. With a loader
     * there is no session kind 0 to start the LNURL-pay request early.
     */
    loadMetadataRaw?: ZapMetadataRawLoader;
    fetch?: FetchLike;
    now?: () => number;
    cacheTtlMs?: number;
}

interface LnurlTarget {
    lightningAddress: string | null;
    lnurlPayUrl: string;
}

interface CachedLnurlPay {
    lnurlPay: LnurlPayParams;
    expiresAt: number;
}

/** Throws the `ZapError` the dialog shows when the kind 0 has no usable Lightning address. */
function parseLnurlTarget(metadataRaw: string | null): LnurlTarget {
    if (!metadataRaw) throw new ZapError("profile_not_found");
    const address = extractLightningAddress(metadataRaw);
    if (!address) throw new ZapError("no_lightning_address");
    return {
        lightningAddress: address.type === "lud16" ? address.value.toLowerCase() : null,
        lnurlPayUrl: resolveLnurlPayUrl(address),
    };
}

function tryParseLnurlTarget(metadataRaw: string | null): LnurlTarget | null {
    try {
        return parseLnurlTarget(metadataRaw);
    } catch {
        return null;
    }
}

export function createZapRecipientResolver(deps: ZapRecipientResolverDeps = {}) {
    const now = deps.now ?? Date.now;
    const cacheTtlMs = deps.cacheTtlMs ?? ZAP_RECIPIENT_LNURL_CACHE_TTL_MS;
    /**
     * Validated params by LNURL-pay URL. The URL is derived from the newest kind 0 on every resolve,
     * so a changed or removed address never reaches an old entry.
     */
    const lnurlCache = new Map<string, CachedLnurlPay>();
    const lnurlFlights = new Map<string, SharedFlight<LnurlPayParams>>();
    const metadataFlights = new Map<string, SharedFlight<string | null>>();
    let generation = 0;

    function planMetadataLoad(pubkey: string, options: ZapRecipientMetadataLoadOptions): ZapRecipientMetadataPlan {
        const load = deps.loadMetadataRaw;
        if (!load) return planZapRecipientMetadataLoad(pubkey, options, now);
        return {
            initialMetadataRaw: null,
            metadataRawPromise: runSharedFlight(
                metadataFlights,
                pubkey,
                (signal) => load(pubkey, { ...options, signal }),
                options.signal,
            ),
        };
    }

    async function fetchLnurlPay(lnurlPayUrl: string, signal: AbortSignal | undefined): Promise<LnurlPayParams> {
        const cached = lnurlCache.get(lnurlPayUrl);
        if (cached && cached.expiresAt > now()) return cached.lnurlPay;
        if (cached) lnurlCache.delete(lnurlPayUrl);

        const startedIn = generation;
        const lnurlPay = await runSharedFlight(
            lnurlFlights,
            lnurlPayUrl,
            (sharedSignal) => fetchLnurlPayParams(lnurlPayUrl, { fetch: deps.fetch, signal: sharedSignal }),
            signal,
        );
        // Only validated params reach this point; failures are never cached.
        if (generation === startedIn) lnurlCache.set(lnurlPayUrl, { lnurlPay, expiresAt: now() + cacheTtlMs });
        return lnurlPay;
    }

    async function resolve(pubkey: string, options: ZapRecipientResolveOptions = {}): Promise<ZapRecipientResolution> {
        const { signal } = options;
        if (signal?.aborted) throw new ZapError("zap_aborted");
        const plan = planMetadataLoad(pubkey, { rxNostr: options.rxNostr, relayHints: options.relayHints ?? [], signal });

        // A kind 0 already in the session starts the LNURL-pay request while a stale kind 0 is refreshed.
        const early = tryParseLnurlTarget(plan.initialMetadataRaw);
        const earlyAbort = new AbortController();
        const abortEarly = () => earlyAbort.abort();
        signal?.addEventListener("abort", abortEarly, { once: true });
        const earlyLnurlPay = early ? fetchLnurlPay(early.lnurlPayUrl, earlyAbort.signal) : null;
        earlyLnurlPay?.catch(() => undefined);

        try {
            const metadataRaw = await untilAborted(plan.metadataRawPromise, signal);
            if (signal?.aborted) throw new ZapError("zap_aborted");
            // The newest kind 0 decides where the Zap goes, never the address the early request used.
            const target = parseLnurlTarget(metadataRaw);
            let lnurlPay: LnurlPayParams;
            if (earlyLnurlPay && early?.lnurlPayUrl === target.lnurlPayUrl) {
                lnurlPay = await untilAborted(earlyLnurlPay, signal);
            } else {
                earlyAbort.abort();
                lnurlPay = await fetchLnurlPay(target.lnurlPayUrl, signal);
            }
            return { lightningAddress: target.lightningAddress, lnurlPay };
        } finally {
            signal?.removeEventListener("abort", abortEarly);
            // Releases the early request if it was not used; a no-op once it settled.
            earlyAbort.abort();
        }
    }

    /** Drops cached params and aborts every shared request. Results that arrive later are not cached. */
    function clear(): void {
        generation += 1;
        lnurlCache.clear();
        for (const flight of metadataFlights.values()) flight.abort.abort();
        metadataFlights.clear();
        for (const flight of lnurlFlights.values()) flight.abort.abort();
        lnurlFlights.clear();
    }

    return { resolve, clear };
}

export type ZapRecipientResolver = ReturnType<typeof createZapRecipientResolver>;

export const zapRecipientResolver = createZapRecipientResolver();

/** The shared resolver, unless the caller injects one or the dependencies to build its own. */
export function selectZapRecipientResolver(
    deps: Omit<ZapRecipientResolverDeps, "cacheTtlMs"> & { recipientResolver?: ZapRecipientResolver },
): ZapRecipientResolver {
    if (deps.recipientResolver) return deps.recipientResolver;
    if (!deps.loadMetadataRaw && !deps.fetch && !deps.now) return zapRecipientResolver;
    return createZapRecipientResolver({ loadMetadataRaw: deps.loadMetadataRaw, fetch: deps.fetch, now: deps.now });
}
