import type { RxNostr } from "rx-nostr";
import { SvelteMap } from "svelte/reactivity";
import type { NostrEvent } from "../types";
import { extractLightningAddress } from "./zapCapability";
import { fetchLnurlPayParams, resolveLnurlPayUrl, type FetchLike } from "./lnurlPay";
import { loadZapRecipientMetadataRaw } from "./zapRecipientMetadata";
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
    | { status: "resolved"; nostrPubkey: string }
    | { status: "unavailable" };

const RETRY_AFTER_MS = 10 * 60_000;

export interface ZapSignerDirectoryDeps {
    loadMetadataRaw?: typeof loadZapRecipientMetadataRaw;
    fetch?: FetchLike;
    now?: () => number;
}

export function createZapSignerDirectory(deps: ZapSignerDirectoryDeps = {}) {
    const entries = new SvelteMap<string, Entry>();
    const failedAt = new Map<string, number>();
    const loadMetadataRaw = deps.loadMetadataRaw ?? loadZapRecipientMetadataRaw;
    const now = deps.now ?? Date.now;

    async function lookup(pubkey: string, options: { rxNostr?: RxNostr; relayHints?: string[] }) {
        try {
            const metadataRaw = await loadMetadataRaw(pubkey, { rxNostr: options.rxNostr, relayHints: options.relayHints ?? [] });
            const address = extractLightningAddress(metadataRaw);
            if (!address) throw new Error("no_lightning_address");
            const params = await fetchLnurlPayParams(resolveLnurlPayUrl(address), { fetch: deps.fetch });
            entries.set(pubkey, { status: "resolved", nostrPubkey: params.nostrPubkey });
        } catch {
            failedAt.set(pubkey, now());
            entries.set(pubkey, { status: "unavailable" });
        }
    }

    return {
        /** Starts the lookup for a recipient unless it is cached or recently failed. */
        ensure(pubkey: string, options: { rxNostr?: RxNostr; relayHints?: string[] } = {}): void {
            const entry = entries.get(pubkey);
            if (entry?.status === "pending" || entry?.status === "resolved") return;
            if (entry?.status === "unavailable" && now() - (failedAt.get(pubkey) ?? 0) < RETRY_AFTER_MS) return;
            entries.set(pubkey, { status: "pending" });
            void lookup(pubkey, options);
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
            entries.clear();
            failedAt.clear();
        },
    };
}

export type ZapSignerDirectory = ReturnType<typeof createZapSignerDirectory>;

export const zapSignerDirectory = createZapSignerDirectory();

/** Valid receipts that are not known to be signed by someone other than the recipient's LNURL service. */
export function isDisplayableZapReceipt(event: NostrEvent, directory: Pick<ZapSignerDirectory, "status"> = zapSignerDirectory): boolean {
    return directory.status(event) !== "mismatch";
}
