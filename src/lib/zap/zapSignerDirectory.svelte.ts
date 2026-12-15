import type { RxNostr } from "rx-nostr";
import { SvelteMap } from "svelte/reactivity";
import type { NostrEvent } from "../types";
import type { FetchLike } from "./lnurlPay";
import {
    ZAP_RECIPIENT_LNURL_CACHE_TTL_MS,
    selectZapRecipientResolver,
    type ZapMetadataRawLoader,
    type ZapRecipientResolver,
} from "./zapRecipientResolver";
import { parseZapReceipt } from "./zapReceipt";

/**
 * NIP-57 Appendix F asks clients to check that a receipt was signed by the
 * recipient's LNURL service. That needs the recipient's lud16/lud06 and one
 * LNURL request, so the result is looked up per recipient and kept for the
 * shared resolver's TTL; the lookup shares its requests with `ZapService.prepare`.
 *
 * - `verified`: signed by the service the recipient advertises now
 * - `mismatch`: signed by someone else; hidden from totals and notifications
 * - `unknown`: no Lightning address, the lookup failed, or it is still running.
 *   Such receipts are shown, as their embedded zap request is still checked.
 */
export type ZapSignerStatus = "verified" | "mismatch" | "unknown";

type Entry =
    | { status: "resolved"; nostrPubkey: string; expiresAt: number }
    | { status: "unavailable"; retryAt: number };

const RETRY_AFTER_MS = 10 * 60_000;

export interface ZapSignerDirectoryDeps {
    loadMetadataRaw?: ZapMetadataRawLoader;
    fetch?: FetchLike;
    now?: () => number;
    recipientResolver?: ZapRecipientResolver;
}

export function createZapSignerDirectory(deps: ZapSignerDirectoryDeps = {}) {
    const entries = new SvelteMap<string, Entry>();
    const inFlight = new Set<string>();
    const now = deps.now ?? Date.now;
    const resolver = selectZapRecipientResolver(deps);
    /** Bumped by `clear()` so a lookup started before it never writes afterwards. */
    let generation = 0;

    async function lookup(pubkey: string, options: { rxNostr?: RxNostr; relayHints?: string[] }, startedIn: number) {
        try {
            const resolved = await resolver.resolve(pubkey, { rxNostr: options.rxNostr, relayHints: options.relayHints ?? [] });
            if (generation !== startedIn) return;
            entries.set(pubkey, {
                status: "resolved",
                nostrPubkey: resolved.lnurlPay.nostrPubkey,
                expiresAt: now() + ZAP_RECIPIENT_LNURL_CACHE_TTL_MS,
            });
        } catch {
            if (generation !== startedIn) return;
            entries.set(pubkey, { status: "unavailable", retryAt: now() + RETRY_AFTER_MS });
        } finally {
            if (generation === startedIn) inFlight.delete(pubkey);
        }
    }

    return {
        /**
         * Starts the lookup for a recipient unless one is running, the result is fresh or it recently failed.
         * An expired result stays in place until the new lookup finishes, so receipts do not flicker to unknown.
         */
        ensure(pubkey: string, options: { rxNostr?: RxNostr; relayHints?: string[] } = {}): void {
            if (inFlight.has(pubkey)) return;
            const entry = entries.get(pubkey);
            if (entry?.status === "resolved" && now() < entry.expiresAt) return;
            if (entry?.status === "unavailable" && now() < entry.retryAt) return;
            inFlight.add(pubkey);
            void lookup(pubkey, options, generation);
        },
        /** Reactive: re-evaluates when the recipient's lookup finishes. */
        status(event: NostrEvent): ZapSignerStatus {
            const parsed = parseZapReceipt(event);
            if (!parsed) return "mismatch";
            const entry = entries.get(parsed.recipientPubkey);
            if (entry?.status !== "resolved") return "unknown";
            return entry.nostrPubkey === event.pubkey ? "verified" : "mismatch";
        },
        /** Forgets every result on account change, including the shared resolver's cache. */
        clear(): void {
            generation += 1;
            inFlight.clear();
            entries.clear();
            resolver.clear();
        },
    };
}

export type ZapSignerDirectory = ReturnType<typeof createZapSignerDirectory>;

export const zapSignerDirectory = createZapSignerDirectory();

/** Valid receipts that are not known to be signed by someone other than the recipient's LNURL service. */
export function isDisplayableZapReceipt(event: NostrEvent, directory: Pick<ZapSignerDirectory, "status"> = zapSignerDirectory): boolean {
    return directory.status(event) !== "mismatch";
}
