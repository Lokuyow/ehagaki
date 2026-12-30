import { describe, expect, it } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import {
    formatCompactSats,
    isZapReceiptSignedBy,
    parseZapReceipt,
} from "../../lib/zap/zapReceipt";
import type { NostrEvent } from "../../lib/types";

const senderKey = generateSecretKey();
const SENDER = getPublicKey(senderKey);
const serviceKey = generateSecretKey();
const SERVICE = getPublicKey(serviceKey);
const RECIPIENT = "a".repeat(64);
const TARGET = "e".repeat(64);
const INVOICE = `lnbc210n1${"p".repeat(60)}`;

function zapRequest(overrides: { p?: string; e?: string | null; amount?: string | null; content?: string; kind?: number } = {}) {
    const tags: string[][] = [
        ["relays", "wss://relay.example"],
        ["p", overrides.p ?? RECIPIENT],
    ];
    if (overrides.e !== null) tags.push(["e", overrides.e ?? TARGET]);
    if (overrides.amount !== null) tags.push(["amount", overrides.amount ?? "21000"]);
    tags.push(["k", "1"]);
    return finalizeEvent({ kind: overrides.kind ?? 9734, created_at: 1_700_000_000, content: overrides.content ?? "nice", tags }, senderKey) as NostrEvent;
}

function receipt(overrides: { request?: NostrEvent; description?: string; p?: string; e?: string | null; P?: string | null; bolt11?: string } = {}) {
    const request = overrides.request ?? zapRequest();
    const tags: string[][] = [["p", overrides.p ?? RECIPIENT]];
    if (overrides.e !== null) tags.push(["e", overrides.e ?? TARGET]);
    if (overrides.P !== null) tags.push(["P", overrides.P ?? SENDER]);
    tags.push(["bolt11", overrides.bolt11 ?? INVOICE]);
    tags.push(["description", overrides.description ?? JSON.stringify(request)]);
    return finalizeEvent({ kind: 9735, created_at: 1_700_000_100, content: "ignored", tags }, serviceKey) as NostrEvent;
}

describe("parseZapReceipt", () => {
    it("reads the sender, amount and comment from the signed zap request", () => {
        expect(parseZapReceipt(receipt())).toMatchObject({
            senderPubkey: SENDER,
            recipientPubkey: RECIPIENT,
            signerPubkey: SERVICE,
            targetEventId: TARGET,
            targetKind: 1,
            amountMsat: 21_000,
            comment: "nice",
            relayHints: ["wss://relay.example"],
        });
    });

    it("accepts profile zaps without an e tag and receipts without a P tag", () => {
        const parsed = parseZapReceipt(receipt({ request: zapRequest({ e: null }), e: null, P: null }));
        expect(parsed?.targetEventId).toBeUndefined();
        expect(parsed?.senderPubkey).toBe(SENDER);
    });

    it("accepts a zap request without an amount tag", () => {
        expect(parseZapReceipt(receipt({ request: zapRequest({ amount: null }) }))?.amountMsat).toBe(21_000);
    });

    it.each([
        ["a tampered zap request", () => receipt({ description: JSON.stringify({ ...zapRequest(), content: "forged" }) })],
        ["a malformed description", () => receipt({ description: "{" })],
        ["a zap request of another kind", () => receipt({ request: zapRequest({ kind: 1 }) })],
        ["a different recipient", () => receipt({ p: "b".repeat(64) })],
        ["a different target", () => receipt({ e: "f".repeat(64) })],
        ["a target missing from the receipt", () => receipt({ e: null })],
        ["a P tag naming someone else", () => receipt({ P: "c".repeat(64) })],
        ["an amount that differs from the invoice", () => receipt({ request: zapRequest({ amount: "1000" }) })],
        ["a broken bolt11", () => receipt({ bolt11: "not-an-invoice" })],
        ["a bolt11 without an amount", () => receipt({ bolt11: `lnbc1${"p".repeat(60)}` })],
        ["a regtest bolt11", () => receipt({ bolt11: `lnbcrt210n1${"p".repeat(60)}` })],
    ])("rejects %s", (_label, build) => {
        expect(parseZapReceipt(build())).toBeNull();
    });

    it("rejects other kinds", () => {
        expect(parseZapReceipt({ ...receipt(), kind: 1 })).toBeNull();
    });
});

describe("isZapReceiptSignedBy", () => {
    it("requires the LNURL service pubkey", () => {
        const event = receipt();
        expect(isZapReceiptSignedBy(event, SERVICE)).toBe(true);
        expect(isZapReceiptSignedBy(event, SENDER)).toBe(false);
        expect(isZapReceiptSignedBy(event, null)).toBe(false);
    });
});

describe("formatCompactSats", () => {
    it.each([
        [0, "0"], [999, "999"], [1000, "1k"], [1250, "1.2k"], [12_999, "12k"], [1_500_000, "1.5M"], [2_000_000_000, "2B"],
    ])("%d → %s", (sats, label) => {
        expect(formatCompactSats(sats)).toBe(label);
    });
});

import {
    resolveEventDisplayAuthorPubkey,
    resolveEventDisplayProfileRelayHints,
    resolveReplyQuoteDisplayAuthorPubkey,
} from "../../lib/zap/zapReceipt";

describe("resolveEventDisplayAuthorPubkey", () => {
    it("returns the zap sender pubkey for valid kind 9735 receipts instead of the LNURL service pubkey", () => {
        const event = receipt();
        expect(event.pubkey).toBe(SERVICE);
        expect(resolveEventDisplayAuthorPubkey(event)).toBe(SENDER);
    });

    it("returns null for invalid kind 9735 receipts so the LNURL signer pubkey is never used", () => {
        const invalidReceipt = receipt({ description: "{not-json" });
        expect(invalidReceipt.pubkey).toBe(SERVICE);
        expect(resolveEventDisplayAuthorPubkey(invalidReceipt)).toBeNull();
    });

    it("returns event.pubkey unchanged for regular non-zap events and null for missing events", () => {
        const note = finalizeEvent({ kind: 1, created_at: 1_700_000_000, content: "hello", tags: [] }, senderKey) as NostrEvent;
        expect(resolveEventDisplayAuthorPubkey(note)).toBe(SENDER);
        expect(resolveEventDisplayAuthorPubkey(null)).toBeNull();
        expect(resolveEventDisplayAuthorPubkey(undefined)).toBeNull();
    });
});

describe("resolveEventDisplayProfileRelayHints", () => {
    it("includes zap request relays for valid kind 9735 receipts and ignores hints for invalid receipts", () => {
        const valid = receipt();
        const invalid = receipt({ description: "invalid" });
        const note = finalizeEvent({ kind: 1, created_at: 1_700_000_000, content: "hello", tags: [] }, senderKey) as NostrEvent;

        expect(resolveEventDisplayProfileRelayHints(valid, ["wss://shared.example", "wss://extra.example"])).toEqual([
            "wss://shared.example/",
            "wss://extra.example/",
            "wss://relay.example/",
        ]);
        expect(resolveEventDisplayProfileRelayHints(invalid, ["wss://extra.example"])).toEqual([]);
        expect(resolveEventDisplayProfileRelayHints(note, ["wss://target.example"])).toEqual(["wss://target.example/"]);
    });
});

describe("resolveReplyQuoteDisplayAuthorPubkey", () => {
    it("resolves zap sender for valid 9735 references, null for invalid 9735, and authorPubkey otherwise", () => {
        const valid = receipt();
        const invalid = receipt({ description: "{}" });
        const note = finalizeEvent({ kind: 1, created_at: 1_700_000_000, content: "hello", tags: [] }, senderKey) as NostrEvent;

        expect(resolveReplyQuoteDisplayAuthorPubkey({ authorPubkey: SERVICE, referencedEvent: valid })).toBe(SENDER);
        expect(resolveReplyQuoteDisplayAuthorPubkey({ authorPubkey: SERVICE, referencedEvent: invalid })).toBeNull();
        expect(resolveReplyQuoteDisplayAuthorPubkey({ authorPubkey: note.pubkey, referencedEvent: note })).toBe(note.pubkey);
        expect(resolveReplyQuoteDisplayAuthorPubkey({ authorPubkey: SERVICE, referencedEvent: null })).toBe(SERVICE);
    });
});
