import { createRxForwardReq, type RxNostr } from "rx-nostr";
import type { NostrEvent } from "../types";

export const ZAP_RECEIPT_KIND = 9735;
export const ZAP_RECEIPT_WATCH_TIMEOUT_MS = 10 * 60_000;
/** Receipts may be stamped slightly before our clock reached the request. */
const ZAP_RECEIPT_SINCE_SLACK_SEC = 60;

export interface ZapReceiptMatchParams {
    invoice: string;
    zapRequestId: string;
    /** `nostrPubkey` advertised by the recipient's LNURL service. */
    receiptSignerPubkey: string;
    targetEventId: string;
    recipientPubkey: string;
}

function firstTagValue(event: NostrEvent, name: string): string | undefined {
    const tag = event.tags.find((entry) => Array.isArray(entry) && entry[0] === name);
    return typeof tag?.[1] === "string" ? tag[1] : undefined;
}

/**
 * NIP-57 Appendix F: a receipt counts only when the LNURL service signed it,
 * it carries our invoice, and its description is the zap request we sent.
 * rx-nostr has already verified the event signature.
 */
export function isMatchingZapReceipt(event: NostrEvent, params: ZapReceiptMatchParams): boolean {
    if (!event || event.kind !== ZAP_RECEIPT_KIND) return false;
    if (event.pubkey !== params.receiptSignerPubkey) return false;
    if (firstTagValue(event, "bolt11")?.trim().toLowerCase() !== params.invoice) return false;
    if (firstTagValue(event, "e") !== params.targetEventId) return false;
    if (firstTagValue(event, "p") !== params.recipientPubkey) return false;
    const description = firstTagValue(event, "description");
    if (!description) return false;
    try {
        const zapRequest = JSON.parse(description) as { id?: unknown };
        return zapRequest?.id === params.zapRequestId;
    } catch {
        return false;
    }
}

export interface WatchZapReceiptParams extends ZapReceiptMatchParams {
    rxNostr: Pick<RxNostr, "use">;
    relays: string[];
    sinceSec: number;
    timeoutMs?: number;
    onPaid: (receipt: NostrEvent) => void;
    onTimeout?: () => void;
}

/** Subscribes for the receipt of one invoice. The returned function stops it; it also stops on match or timeout. */
export function watchZapReceipt(params: WatchZapReceiptParams): () => void {
    let active = true;
    let subscription: { unsubscribe(): void } | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const stop = () => {
        if (!active) return;
        active = false;
        if (timer !== undefined) clearTimeout(timer);
        subscription?.unsubscribe();
        subscription = undefined;
    };

    try {
        const rxReq = createRxForwardReq();
        subscription = params.rxNostr.use(rxReq, {
            on: params.relays.length > 0 ? { relays: params.relays } : { defaultReadRelays: true },
        }).subscribe({
            next: (packet) => {
                if (!active) return;
                const event = packet.event as NostrEvent | undefined;
                if (!event || !isMatchingZapReceipt(event, params)) return;
                stop();
                params.onPaid(event);
            },
            error: () => undefined,
        });
        if (!active) {
            subscription?.unsubscribe();
            return stop;
        }
        rxReq.emit({
            kinds: [ZAP_RECEIPT_KIND],
            "#e": [params.targetEventId],
            "#p": [params.recipientPubkey],
            since: Math.max(0, params.sinceSec - ZAP_RECEIPT_SINCE_SLACK_SEC),
        });
        timer = setTimeout(() => {
            if (!active) return;
            stop();
            params.onTimeout?.();
        }, params.timeoutMs ?? ZAP_RECEIPT_WATCH_TIMEOUT_MS);
    } catch {
        stop();
    }
    return stop;
}
