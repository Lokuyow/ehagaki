import { validateZapRequest } from "nostr-tools/nip57";
import { RelayConfigUtils } from "../relayConfigUtils";
import type { RelatedEventReference } from "../relatedEventVerification";
import type { NostrEvent } from "../types";
import { getBolt11AmountMsat } from "./lnurlPay";

/** NIP-57 zap receipt, signed by the recipient's LNURL service. */
export const ZAP_RECEIPT_KIND = 9735;
/** NIP-57 zap request, signed by the sender and embedded in the receipt's `description`. */
export const ZAP_REQUEST_KIND = 9734;

const HEX64 = /^[0-9a-f]{64}$/;
const BOLT11 = /^lnbc[0-9a-z]+$/;

export interface ParsedZapReceipt {
    /** Pubkey of the person who paid (the zap request author), never the receipt signer. */
    senderPubkey: string;
    recipientPubkey: string;
    /** Receipt signer, the LNURL service's `nostrPubkey`. */
    signerPubkey: string;
    targetEventId?: string;
    targetKind?: number;
    targetAddress?: string;
    amountMsat: number;
    /** Zap request content. The receipt's own `content` is not shown. */
    comment: string;
    relayHints: string[];
    zapRequest: NostrEvent;
}

export function firstTagValue(event: Pick<NostrEvent, "tags">, name: string): string | undefined {
    const tag = event.tags.find((entry) => Array.isArray(entry) && entry[0] === name);
    return typeof tag?.[1] === "string" ? tag[1] : undefined;
}

export function isZapReceiptKind(kind: number | undefined): boolean {
    return kind === ZAP_RECEIPT_KIND;
}

const parsedCache = new WeakMap<NostrEvent, ParsedZapReceipt | null>();

/**
 * Reads a kind 9735 receipt. The embedded zap request must be a validly
 * signed kind 9734 that names the same recipient, target and amount as the
 * receipt, so the sender and comment come from a signature the sender made.
 * Whether the receipt signer is the recipient's LNURL service is a separate
 * check ({@link isZapReceiptSignedBy}); it needs the service's `nostrPubkey`.
 * Results are cached per event object.
 */
export function parseZapReceipt(event: NostrEvent | null | undefined): ParsedZapReceipt | null {
    if (!event || event.kind !== ZAP_RECEIPT_KIND || !Array.isArray(event.tags)) return null;
    const cached = parsedCache.get(event);
    if (cached !== undefined) return cached;
    const parsed = parseUncached(event);
    parsedCache.set(event, parsed);
    return parsed;
}

function parseUncached(event: NostrEvent): ParsedZapReceipt | null {
    const recipientPubkey = firstTagValue(event, "p");
    const bolt11 = firstTagValue(event, "bolt11")?.trim().toLowerCase();
    const description = firstTagValue(event, "description");
    if (!recipientPubkey || !HEX64.test(recipientPubkey) || !bolt11 || !BOLT11.test(bolt11) || !description) {
        return null;
    }
    if (validateZapRequest(description) !== null) return null;

    let zapRequest: NostrEvent;
    try {
        zapRequest = JSON.parse(description) as NostrEvent;
    } catch {
        return null;
    }
    if (zapRequest.kind !== ZAP_REQUEST_KIND) return null;
    if (firstTagValue(zapRequest, "p") !== recipientPubkey) return null;

    const targetEventId = firstTagValue(event, "e");
    if (targetEventId !== undefined && !HEX64.test(targetEventId)) return null;
    if (firstTagValue(zapRequest, "e") !== targetEventId) return null;

    const sender = firstTagValue(event, "P");
    if (sender !== undefined && sender !== zapRequest.pubkey) return null;

    let amountMsat: number;
    try {
        amountMsat = getBolt11AmountMsat(bolt11);
    } catch {
        return null;
    }
    if (!Number.isSafeInteger(amountMsat) || amountMsat <= 0) return null;
    const requestedAmount = firstTagValue(zapRequest, "amount");
    if (requestedAmount !== undefined && Number(requestedAmount) !== amountMsat) return null;

    const kindValue = firstTagValue(event, "k") ?? firstTagValue(zapRequest, "k");
    const targetKind = kindValue !== undefined && /^\d+$/.test(kindValue) ? Number(kindValue) : undefined;
    const relaysTag = zapRequest.tags.find((tag) => tag[0] === "relays");

    return {
        senderPubkey: zapRequest.pubkey,
        recipientPubkey,
        signerPubkey: event.pubkey,
        ...(targetEventId ? { targetEventId } : {}),
        ...(targetKind !== undefined ? { targetKind } : {}),
        ...(firstTagValue(event, "a") ? { targetAddress: firstTagValue(event, "a") } : {}),
        amountMsat,
        comment: typeof zapRequest.content === "string" ? zapRequest.content : "",
        relayHints: relaysTag ? relaysTag.slice(1).filter((url): url is string => typeof url === "string") : [],
        zapRequest,
    };
}

/** The zapped event, in the shape the related-target resolver takes. Profile zaps have none. */
export function parseZapReceiptReference(event: NostrEvent):
    { status: "valid"; reference: RelatedEventReference }
    | { status: "invalid-reference" | "unsupported-reference"; reference: null } {
    const parsed = parseZapReceipt(event);
    if (!parsed) return { status: "invalid-reference", reference: null };
    if (!parsed.targetEventId) return { status: "unsupported-reference", reference: null };
    const eTag = event.tags.find((tag) => tag[0] === "e");
    return {
        status: "valid",
        reference: {
            eventId: parsed.targetEventId,
            authorHint: parsed.recipientPubkey,
            targetKindHint: parsed.targetKind ?? null,
            relayHints: RelayConfigUtils.sanitizeExternalRelayUrls([eTag?.[2] ?? "", ...parsed.relayHints], {
                limit: RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT,
            }),
        },
    };
}

/** NIP-57 Appendix F: the receipt must be signed by the recipient's LNURL `nostrPubkey`. */
export function isZapReceiptSignedBy(event: NostrEvent, lnurlNostrPubkey: string | null | undefined): boolean {
    return !!lnurlNostrPubkey && event.pubkey === lnurlNostrPubkey;
}

export function msatToSats(amountMsat: number): number {
    return Math.floor(amountMsat / 1000);
}

/** Short sats label for tight footers: 999, 1.2k, 12k, 1.2M. */
export function formatCompactSats(sats: number): string {
    if (sats < 1000) return String(sats);
    const units: Array<[number, string]> = [[1_000_000_000, "B"], [1_000_000, "M"], [1_000, "k"]];
    for (const [size, suffix] of units) {
        if (sats >= size) {
            const value = sats / size;
            const rounded = value >= 10 ? Math.floor(value) : Math.floor(value * 10) / 10;
            return `${rounded}${suffix}`;
        }
    }
    return String(sats);
}
