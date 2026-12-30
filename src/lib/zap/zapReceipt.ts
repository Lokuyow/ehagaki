import { validateEvent, verifyEvent } from "nostr-tools/pure";
import { RelayConfigUtils } from "../relayConfigUtils";
import type { RelatedEventReference } from "../relatedEventVerification";
import type { NostrEvent } from "../types";
import { getBolt11AmountMsat } from "./lnurlPay";

/** NIP-57 zap receipt, signed by the recipient's LNURL service. */
export const ZAP_RECEIPT_KIND = 9735;
/** NIP-57 zap request, signed by the sender and embedded in the receipt's `description`. */
export const ZAP_REQUEST_KIND = 9734;
/** How many zap request descriptions {@link parseZapReceipt} keeps verified results for. */
export const ZAP_REQUEST_CACHE_MAX_ENTRIES = 500;

const HEX64 = /^[0-9a-f]{64}$/;
const BOLT11 = /^lnbc[0-9][0-9a-z]+$/;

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

/** A kind 9734 that passed the checks below, with the tag values receipts are compared against. */
interface VerifiedZapRequest {
    zapRequest: NostrEvent;
    recipientPubkey: string | undefined;
    targetEventId: string | undefined;
    requestedAmount: string | undefined;
    kindTagValue: string | undefined;
    relayHints: readonly string[];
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
 * Verified zap requests by exact `description` text, rejections included.
 * Their signature and tags depend on that text alone, so a receipt read back
 * as a new object skips the signature check. The receipt's own tags (`p`,
 * `e`, `P`, `bolt11`, `k`, `a`, its signer) are still compared on every parse.
 * Insertion order is recency: a hit moves to the end, the first key is evicted.
 */
const zapRequestCache = new Map<string, VerifiedZapRequest | null>();

function verifiedZapRequest(description: string): VerifiedZapRequest | null {
    const cached = zapRequestCache.get(description);
    if (cached !== undefined) {
        zapRequestCache.delete(description);
        zapRequestCache.set(description, cached);
        return cached;
    }
    const verified = verifyZapRequest(description);
    zapRequestCache.set(description, verified);
    if (zapRequestCache.size > ZAP_REQUEST_CACHE_MAX_ENTRIES) {
        zapRequestCache.delete(zapRequestCache.keys().next().value!);
    }
    return verified;
}

/**
 * The checks of nostr-tools' `validateZapRequest` (2.25), run on one parse of
 * the description instead of two: a valid, validly signed event with a hex
 * `p` tag, a hex `e` tag when there is one, and a `relays` tag. Its kind must
 * be 9734.
 */
function verifyZapRequest(description: string): VerifiedZapRequest | null {
    let zapRequest: NostrEvent;
    try {
        zapRequest = JSON.parse(description) as NostrEvent;
    } catch {
        return null;
    }
    if (!validateEvent(zapRequest) || zapRequest.kind !== ZAP_REQUEST_KIND) return null;
    const firstWithValue = (name: string) => zapRequest.tags.find(([tagName, value]) => tagName === name && value);
    const p = firstWithValue("p");
    const e = firstWithValue("e");
    const relays = firstWithValue("relays");
    if (!p || !HEX64.test(p[1]!) || (e && !HEX64.test(e[1]!)) || !relays) return null;
    // Last: the signature check is the expensive one.
    if (!verifyEvent(zapRequest)) return null;

    return {
        zapRequest,
        recipientPubkey: firstTagValue(zapRequest, "p"),
        targetEventId: firstTagValue(zapRequest, "e"),
        requestedAmount: firstTagValue(zapRequest, "amount"),
        kindTagValue: firstTagValue(zapRequest, "k"),
        relayHints: Object.freeze(zapRequest.tags.find((tag) => tag[0] === "relays")?.slice(1) ?? []),
    };
}

/**
 * Reads a kind 9735 receipt. The embedded zap request must be a validly
 * signed kind 9734 that names the same recipient, target and amount as the
 * receipt, so the sender and comment come from a signature the sender made.
 * Whether the receipt signer is the recipient's LNURL service is a separate
 * check ({@link isZapReceiptSignedBy}); it needs the service's `nostrPubkey`.
 * Results are cached per event object; see {@link zapRequestCache} for re-read copies.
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

    const verified = verifiedZapRequest(description);
    if (!verified) return null;
    const { zapRequest } = verified;
    if (verified.recipientPubkey !== recipientPubkey) return null;
    if (verified.targetEventId !== targetEventId) return null;

    const sender = firstTagValue(event, "P");
    if (sender !== undefined && sender !== zapRequest.pubkey) return null;
    if (verified.requestedAmount !== undefined && Number(verified.requestedAmount) !== amountMsat) return null;

    const kindValue = firstTagValue(event, "k") ?? verified.kindTagValue;
    const targetKind = kindValue !== undefined && /^\d+$/.test(kindValue) ? Number(kindValue) : undefined;
    const targetAddress = firstTagValue(event, "a");

    return {
        senderPubkey: zapRequest.pubkey,
        recipientPubkey,
        signerPubkey: event.pubkey,
        ...(targetEventId ? { targetEventId } : {}),
        ...(targetKind !== undefined ? { targetKind } : {}),
        ...(targetAddress ? { targetAddress } : {}),
        amountMsat,
        comment: zapRequest.content,
        relayHints: [...verified.relayHints],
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

/**
 * Display author pubkey for an event: for a kind 9735 zap receipt this is the
 * verified zap request sender (never the LNURL service signer), or null when
 * the receipt is invalid so the signer is never shown as the zap sender.
 */
export function resolveEventDisplayAuthorPubkey(
    event: NostrEvent | null | undefined,
): string | null {
    if (!event) return null;
    if (event.kind === ZAP_RECEIPT_KIND) {
        return parseZapReceipt(event)?.senderPubkey ?? null;
    }
    return event.pubkey || null;
}

/** Relay hints for fetching the display author's profile. */
export function resolveEventDisplayProfileRelayHints(
    event: NostrEvent | null | undefined,
    relayHints: readonly string[] = [],
): string[] {
    if (event?.kind === ZAP_RECEIPT_KIND) {
        const parsed = parseZapReceipt(event);
        if (!parsed) return [];
        return RelayConfigUtils.sanitizeExternalRelayUrls(
            [...relayHints, ...parsed.relayHints],
            { limit: RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT },
        );
    }
    return RelayConfigUtils.sanitizeExternalRelayUrls([...relayHints], {
        limit: RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT,
    });
}

/**
 * Whether a draft's saved author name/picture belong to the author it displays now.
 * Older drafts did not record the pubkey and saved the profile of `event.pubkey`,
 * which for a zap receipt is the LNURL service, not the displayed sender.
 */
export function isDraftAuthorPresentationForDisplayAuthor(entry: {
    authorPubkey: string | null;
    authorPresentationPubkey?: string | null;
    referencedEvent?: NostrEvent | null;
}): boolean {
    const isZapReceipt = isZapReceiptKind(entry.referencedEvent?.kind);
    const displayAuthorPubkey = resolveReplyQuoteDisplayAuthorPubkey(entry);
    // An invalid receipt has no sender to show a profile for.
    if (isZapReceipt && !displayAuthorPubkey) return false;
    if (entry.authorPresentationPubkey !== undefined) {
        return entry.authorPresentationPubkey === displayAuthorPubkey;
    }
    return !isZapReceipt;
}

/** Display author pubkey for a reply/quote reference (falls back to authorHint only before hydration). */
export function resolveReplyQuoteDisplayAuthorPubkey(reference: {
    authorPubkey: string | null;
    referencedEvent?: NostrEvent | null;
}): string | null {
    if (reference.referencedEvent) {
        return resolveEventDisplayAuthorPubkey(reference.referencedEvent);
    }
    return reference.authorPubkey;
}
