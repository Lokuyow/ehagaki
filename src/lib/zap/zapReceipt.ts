import { validateZapRequest } from "nostr-tools/nip57";
import { RelayConfigUtils } from "../relayConfigUtils";
import type { RelatedEventReference } from "../relatedEventVerification";
import type { NostrEvent } from "../types";
import { getBolt11AmountMsat } from "./lnurlPay";

/** NIP-57 zap receipt, signed by the recipient's LNURL service. */
export const ZAP_RECEIPT_KIND = 9735;
/** NIP-57 zap request, signed by the sender and embedded in the receipt's `description`. */
export const ZAP_REQUEST_KIND = 9734;
/** Bounded LRU capacity for validated kind 9734 `description` payloads. */
export const ZAP_REQUEST_CACHE_MAX_ENTRIES = 500;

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

interface ValidatedZapRequest {
    zapRequest: NostrEvent;
    senderPubkey: string;
    recipientPubkey: string | undefined;
    targetEventId: string | undefined;
    requestedAmountMsat: number | undefined;
    kindTagValue: string | undefined;
    comment: string;
    relayHints: string[];
}

export function firstTagValue(event: Pick<NostrEvent, "tags">, name: string): string | undefined {
    const tag = event.tags.find((entry) => Array.isArray(entry) && entry[0] === name);
    return typeof tag?.[1] === "string" ? tag[1] : undefined;
}

export function isZapReceiptKind(kind: number | undefined): boolean {
    return kind === ZAP_RECEIPT_KIND;
}

const parsedCache = new WeakMap<NostrEvent, ParsedZapReceipt | null>();
// Content-keyed by exact `description` string so re-read Dexie/liveQuery clones reuse 9734 verification
// while outer 9735 tags (`p`, `e`, `P`, `bolt11`, `k`, `a`, `pubkey`) are still checked per event.
const validatedZapRequestCache = new Map<string, ValidatedZapRequest | null>();

function getCachedValidatedZapRequest(description: string): ValidatedZapRequest | null {
    if (validatedZapRequestCache.has(description)) {
        const cached = validatedZapRequestCache.get(description) ?? null;
        validatedZapRequestCache.delete(description);
        validatedZapRequestCache.set(description, cached);
        return cached;
    }

    const validated = parseAndValidateZapRequest(description);
    validatedZapRequestCache.set(description, validated);
    if (validatedZapRequestCache.size > ZAP_REQUEST_CACHE_MAX_ENTRIES) {
        const oldestKey = validatedZapRequestCache.keys().next().value;
        if (oldestKey !== undefined) {
            validatedZapRequestCache.delete(oldestKey);
        }
    }
    return validated;
}

function parseAndValidateZapRequest(description: string): ValidatedZapRequest | null {
    // Keep nostr-tools/nip57 `validateZapRequest` as the verification boundary so its NIP-57 checks stay intact.
    if (validateZapRequest(description) !== null) return null;

    let zapRequest: NostrEvent;
    try {
        zapRequest = JSON.parse(description) as NostrEvent;
    } catch {
        return null;
    }
    if (zapRequest.kind !== ZAP_REQUEST_KIND) return null;

    const requestedAmount = firstTagValue(zapRequest, "amount");
    const relaysTag = zapRequest.tags.find((tag) => tag[0] === "relays");

    return {
        zapRequest,
        senderPubkey: zapRequest.pubkey,
        recipientPubkey: firstTagValue(zapRequest, "p"),
        targetEventId: firstTagValue(zapRequest, "e"),
        requestedAmountMsat: requestedAmount !== undefined ? Number(requestedAmount) : undefined,
        kindTagValue: firstTagValue(zapRequest, "k"),
        comment: typeof zapRequest.content === "string" ? zapRequest.content : "",
        relayHints: relaysTag ? relaysTag.slice(1).filter((url): url is string => typeof url === "string") : [],
    };
}

/**
 * Reads a kind 9735 receipt. The embedded zap request must be a validly
 * signed kind 9734 that names the same recipient, target and amount as the
 * receipt, so the sender and comment come from a signature the sender made.
 * Whether the receipt signer is the recipient's LNURL service is a separate
 * check ({@link isZapReceiptSignedBy}); it needs the service's `nostrPubkey`.
 * Results are cached per event object and validated 9734 requests are LRU-cached by description.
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

    const targetEventId = firstTagValue(event, "e");
    if (targetEventId !== undefined && !HEX64.test(targetEventId)) return null;

    let amountMsat: number;
    try {
        amountMsat = getBolt11AmountMsat(bolt11);
    } catch {
        return null;
    }
    if (!Number.isSafeInteger(amountMsat) || amountMsat <= 0) return null;

    const validated = getCachedValidatedZapRequest(description);
    if (!validated) return null;
    if (validated.recipientPubkey !== recipientPubkey) return null;
    if (validated.targetEventId !== targetEventId) return null;

    const sender = firstTagValue(event, "P");
    if (sender !== undefined && sender !== validated.senderPubkey) return null;

    if (validated.requestedAmountMsat !== undefined && validated.requestedAmountMsat !== amountMsat) {
        return null;
    }

    const kindValue = firstTagValue(event, "k") ?? validated.kindTagValue;
    const targetKind = kindValue !== undefined && /^\d+$/.test(kindValue) ? Number(kindValue) : undefined;
    const targetAddress = firstTagValue(event, "a");

    return {
        senderPubkey: validated.senderPubkey,
        recipientPubkey,
        signerPubkey: event.pubkey,
        ...(targetEventId ? { targetEventId } : {}),
        ...(targetKind !== undefined ? { targetKind } : {}),
        ...(targetAddress ? { targetAddress } : {}),
        amountMsat,
        comment: validated.comment,
        relayHints: [...validated.relayHints],
        zapRequest: validated.zapRequest,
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
