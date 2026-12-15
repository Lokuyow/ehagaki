import type { RxNostr } from "rx-nostr";
import { SvelteMap } from "svelte/reactivity";
import type { NostrEvent } from "../types";
import type { FetchLike } from "./lnurlPay";
import type { loadZapRecipientMetadataRaw } from "./zapRecipientMetadata";
import {
    ZAP_RECIPIENT_LNURL_CACHE_TTL_MS,
    createZapRecipientResolver,
    zapRecipientResolver,
    type ZapRecipientResolver,
} from "./zapRecipientResolver";
import { parseZapReceipt } from "./zapReceipt";

/**
 * NIP-57 Appendix F asks clients to check that a receipt was signed by the
 * recipient's LNURL service. That needs the recipient's lud16/lud06 and one
 * LNURL request, so the result is looked up once per recipient and cached.
 *
 * - `verified`: signed by the service the recipient advertises now
 * - `mismatch`: signed by someone else; hidden from totals and notifications
 * - `unknown`: no Lightning address, the lookup failed, or it is still running.
 *   Such receipts are shown, as their embedded zap request is still checked.
 */
export type ZapSignerStatus = "verified" | "mismatch" | "unknown";

type Entry =
    | { status: "pending" }
    | { status: "resolved"; nostrPubkey: string; expiresAt: number }
    | { status: "unavailable" };

const RETRY_AFTER_MS = 10 * 60_000;

export interface ZapSignerDirectoryDeps {
    loadMetadataRaw?: typeof loadZapRecipientMetadataRaw;
    fetch?: FetchLike;
    now?: () => number;
    recipientResolver?: ZapRecipientResolver;
}

export function createZapSignerDirectory(deps: ZapSignerDirectoryDeps = {}) {
    const entries = new SvelteMap<string, Entry>();
    const failedAt = new Map<string, number>();
    const inFlightPubkeys = new Set<string>();
    const now = deps.now ?? Date.now;
    const useSharedDefaultResolver = !deps.recipientResolver && !deps.loadMetadataRaw && !deps.fetch && !deps.now;
    const resolver = deps.recipientResolver ?? (useSharedDefaultResolver
        ? zapRecipientResolver
        : createZapRecipientResolver({
            loadMetadataRaw: deps.loadMetadataRaw,
            fetch: deps.fetch,
            now,
        }));
    let generation = 0;

    async function lookup(
        pubkey: string,
        options: { rxNostr?: RxNostr; relayHints?: string[] },
        opGeneration: number,
    ) {
        try {
            const resolved = await resolver.resolve(pubkey, {
                rxNostr: options.rxNostr,
                relayHints: options.relayHints ?? [],
            });
            if (generation !== opGeneration) return;
            failedAt.delete(pubkey);
            entries.set(pubkey, {
                status: "resolved",
                nostrPubkey: resolved.lnurlPay.nostrPubkey,
                expiresAt: now() + ZAP_RECIPIENT_LNURL_CACHE_TTL_MS,
            });
        } catch {
            if (generation !== opGeneration) return;
            failedAt.set(pubkey, now());
            entries.set(pubkey, { status: "unavailable" });
        } finally {
            if (generation === opGeneration) {
                inFlightPubkeys.delete(pubkey);
            }
        }
    }

    return {
        /** Starts the lookup for a recipient unless it is cached or recently failed. */
        ensure(pubkey: string, options: { rxNostr?: RxNostr; relayHints?: string[] } = {}): void {
            if (inFlightPubkeys.has(pubkey)) return;
            const entry = entries.get(pubkey);
            if (entry?.status === "pending") return;
            if (entry?.status === "resolved" && now() < entry.expiresAt) return;
            if (entry?.status === "unavailable" && now() - (failedAt.get(pubkey) ?? 0) < RETRY_AFTER_MS) return;
            if (entry?.status !== "resolved") {
                entries.set(pubkey, { status: "pending" });
            }
            inFlightPubkeys.add(pubkey);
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
        clear(): void {
            generation += 1;
            inFlightPubkeys.clear();
            entries.clear();
            failedAt.clear();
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
