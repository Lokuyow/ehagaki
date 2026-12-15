import "fake-indexeddb/auto";
import { afterEach, describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import { isNotificationEvent } from "../../lib/notification";
import { buildPostHistoryZapReadModels } from "../../lib/postHistoryZapReadModel";
import { EHagakiDB, type PostHistoryChildInteractionRecord } from "../../lib/storage/ehagakiDb";
import { NotificationRepository } from "../../lib/storage/notificationRepository";
import type { NostrEvent } from "../../lib/types";
import { ZAP_REQUEST_CACHE_MAX_ENTRIES, parseZapReceipt, parseZapReceiptReference } from "../../lib/zap/zapReceipt";
import { createZapSignerDirectory } from "../../lib/zap/zapSignerDirectory.svelte";

/*
 * Issue #692: verified zap requests are cached by description, so a receipt
 * read back as a new object gives the same result (rejections included) without
 * a second signature check, and a receipt that reuses an id with other content
 * is judged on its own content.
 * Keys are generated per run and never printed.
 */

const senderKey = generateSecretKey();
const SENDER = getPublicKey(senderKey);
const otherSenderKey = generateSecretKey();
const OTHER_SENDER = getPublicKey(otherSenderKey);
const serviceKey = generateSecretKey();
const SERVICE = getPublicKey(serviceKey);
const RECIPIENT = "a".repeat(64);
const TARGET = "e".repeat(64);

function invoice(amount: string): string {
    return `lnbc${amount}1${"p".repeat(60)}`;
}

function zapRequest(options: {
    key?: Uint8Array;
    p?: string;
    e?: string | null;
    amount?: string | null;
    content?: string;
    relays?: boolean;
    extraTags?: string[][];
} = {}): NostrEvent {
    const tags: string[][] = [];
    if (options.relays !== false) tags.push(["relays", "wss://relay.example"]);
    tags.push(["p", options.p ?? RECIPIENT]);
    if (options.e !== null) tags.push(["e", options.e ?? TARGET]);
    if (options.amount !== null) tags.push(["amount", options.amount ?? "21000"]);
    tags.push(["k", "1"], ...(options.extraTags ?? []));
    return finalizeEvent({ kind: 9734, created_at: 1_700_000_000, content: options.content ?? "nice", tags },
        options.key ?? senderKey) as NostrEvent;
}

function receiptTags(options: {
    request?: NostrEvent;
    description?: string;
    p?: string;
    e?: string | null;
    P?: string | null;
    bolt11?: string;
    extraTags?: string[][];
} = {}): string[][] {
    const request = options.request ?? zapRequest();
    const tags: string[][] = [["p", options.p ?? RECIPIENT]];
    if (options.e !== null) tags.push(["e", options.e ?? TARGET, "wss://hint.example"]);
    if (options.P !== null) tags.push(["P", options.P ?? request.pubkey]);
    tags.push(["bolt11", options.bolt11 ?? invoice("210n")]);
    tags.push(["description", options.description ?? JSON.stringify(request)]);
    tags.push(...(options.extraTags ?? []));
    return tags;
}

function receipt(options: Parameters<typeof receiptTags>[0] & { createdAt?: number } = {}): NostrEvent {
    return finalizeEvent({ kind: 9735, created_at: options.createdAt ?? 1_700_000_100, content: "",
        tags: receiptTags(options) }, serviceKey) as NostrEvent;
}

/** A copy of `event` that keeps its id (and by default its sig) but carries other tags. */
function sameIdWithTags(event: NostrEvent, tags: string[][], sig = event.sig): NostrEvent {
    return { ...event, tags, sig };
}

function withTag(event: NostrEvent, name: string, value: string): NostrEvent {
    return sameIdWithTags(event, event.tags.map(tag => tag[0] === name ? [name, value, ...tag.slice(2)] : [...tag]));
}

/** Drops symbol-keyed library caches (nostr-tools' verified flag) before comparing. */
function plain<T>(value: T): unknown {
    return JSON.parse(JSON.stringify(value instanceof Map ? [...value] : value));
}

/** What a Dexie read or a liveQuery rerun hands back: equal content, new objects. */
function reread(event: NostrEvent): NostrEvent {
    return structuredClone(event);
}

/*
 * Counts zap request signature checks: zapReceipt.ts calls verifyEvent from
 * "nostr-tools/pure" once per check. Receipt signatures elsewhere (the
 * notification upsert) go through other imports and are not counted.
 */
const signatureChecks = vi.hoisted(() => ({ count: 0 }));
vi.mock("nostr-tools/pure", async importOriginal => {
    const actual = await importOriginal<typeof import("nostr-tools/pure")>();
    return { ...actual, verifyEvent: (event: Parameters<typeof actual.verifyEvent>[0]) => {
        signatureChecks.count++;
        return actual.verifyEvent(event);
    } };
});

function countSignatureChecks() {
    signatureChecks.count = 0;
    return { get calls() { return signatureChecks.count; }, reset() { signatureChecks.count = 0; } };
}

afterEach(() => { vi.restoreAllMocks(); });

describe("parse results do not depend on the event object", () => {
    it("gives an equal result for the same receipt read back as a new object", () => {
        const original = receipt();
        const first = parseZapReceipt(original);
        const second = parseZapReceipt(reread(original));
        expect(first).not.toBeNull();
        expect(plain(second)).toEqual(plain(first));
        expect(parseZapReceiptReference(reread(original))).toEqual(parseZapReceiptReference(original));
    });

    it.each([
        ["a zap request with a forged comment", () => receipt({ description: JSON.stringify({ ...zapRequest(), content: "forged" }) })],
        ["a zap request with a forged signature", () => receipt({ description: JSON.stringify({ ...zapRequest(), sig: "0".repeat(128) }) })],
        ["a zap request with a forged id", () => receipt({ description: JSON.stringify({ ...zapRequest(), id: "1".repeat(64) }) })],
        ["a description that is not JSON", () => receipt({ description: "{" })],
        ["a description that is JSON but not an event", () => receipt({ description: "[]" })],
        ["a zap request without relays", () => receipt({ request: zapRequest({ relays: false }) })],
        ["a bolt11 without an amount", () => receipt({ bolt11: `lnbc1${"p".repeat(60)}` })],
    ])("rejects %s every time it is read", (_label, build) => {
        const original = build();
        expect(parseZapReceipt(original)).toBeNull();
        expect(parseZapReceipt(original)).toBeNull();
        expect(parseZapReceipt(reread(original))).toBeNull();
        expect(parseZapReceiptReference(reread(original))).toEqual({ status: "invalid-reference", reference: null });
    });

    it("returns the zap request as an event whose content matches the description", () => {
        const request = zapRequest({ content: "hello" });
        const parsed = parseZapReceipt(reread(receipt({ request })));
        expect(plain(parsed?.zapRequest)).toEqual(plain(request));
        expect(parsed?.comment).toBe("hello");
    });
});

describe("a receipt that reuses an id with other content", () => {
    // Callers pass unverified objects too: the saved-reaction filter rebuilds
    // receipts from stored rows with `sig: ""`. Neither the id nor the id and
    // sig together may stand for the description.
    it.each([
        ["the same sig", (event: NostrEvent) => event.sig],
        ["an empty sig", () => ""],
    ])("is rejected after a valid read when its zap request was tampered with (%s)", (_label, sig) => {
        const valid = receipt();
        expect(parseZapReceipt(valid)).not.toBeNull();
        const forged = sameIdWithTags(valid, receiptTags({
            description: JSON.stringify({ ...zapRequest(), content: "forged" }),
        }), sig(valid));
        expect(forged.id).toBe(valid.id);
        expect(parseZapReceipt(forged)).toBeNull();
        expect(parseZapReceiptReference(forged)).toEqual({ status: "invalid-reference", reference: null });
        expect(isNotificationEvent(forged, RECIPIENT)).toBe(false);
    });

    it.each([
        ["the same sig", (event: NostrEvent) => event.sig],
        ["an empty sig", () => ""],
    ])("is accepted after a rejected read when it carries a valid zap request (%s)", (_label, sig) => {
        const valid = receipt();
        const broken = sameIdWithTags(valid, receiptTags({ description: "{" }), sig(valid));
        expect(parseZapReceipt(broken)).toBeNull();
        expect(parseZapReceipt(sameIdWithTags(valid, valid.tags.map(tag => [...tag]), sig(valid)))?.senderPubkey).toBe(SENDER);
    });

    it("reads the sender and comment from its own validly signed zap request", () => {
        const original = receipt();
        expect(parseZapReceipt(original)?.senderPubkey).toBe(SENDER);
        const swapped = sameIdWithTags(original, receiptTags({
            request: zapRequest({ key: otherSenderKey, content: "other" }),
        }));
        expect(parseZapReceipt(swapped)).toMatchObject({ senderPubkey: OTHER_SENDER, comment: "other" });
        expect(parseZapReceipt(original)).toMatchObject({ senderPubkey: SENDER, comment: "nice" });
    });

    it.each([
        ["a bolt11 that disagrees with the requested amount", (event: NostrEvent) => withTag(event, "bolt11", invoice("10n"))],
        ["a bolt11 without an amount", (event: NostrEvent) => withTag(event, "bolt11", `lnbc1${"p".repeat(60)}`)],
        ["a malformed bolt11", (event: NostrEvent) => withTag(event, "bolt11", "not-an-invoice")],
        ["another recipient", (event: NostrEvent) => withTag(event, "p", "b".repeat(64))],
        ["another target", (event: NostrEvent) => withTag(event, "e", "f".repeat(64))],
        ["a P tag naming someone else", (event: NostrEvent) => withTag(event, "P", "c".repeat(64))],
        ["a kind other than 9735", (event: NostrEvent) => ({ ...event, kind: 1 })],
    ])("is rejected after a valid read when it carries %s", (_label, change) => {
        const valid = receipt();
        expect(parseZapReceipt(valid)).not.toBeNull();
        expect(parseZapReceipt(change(reread(valid)))).toBeNull();
    });

    it("reads its own amount when the zap request has no amount tag", () => {
        const valid = receipt({ request: zapRequest({ amount: null }) });
        expect(parseZapReceipt(valid)?.amountMsat).toBe(21_000);
        expect(parseZapReceipt(withTag(valid, "bolt11", invoice("1u")))?.amountMsat).toBe(100_000);
    });

    it("reads its own receipt-side hints and signer", () => {
        const valid = receipt();
        const parsed = parseZapReceiptReference(valid);
        expect(parsed.reference?.relayHints).toEqual(["wss://hint.example/", "wss://relay.example/"]);
        const rehinted = sameIdWithTags(valid, valid.tags.map(tag => tag[0] === "e" ? ["e", TARGET, "wss://other.example"] : [...tag]));
        expect(parseZapReceiptReference(rehinted).reference?.relayHints).toEqual(["wss://other.example/", "wss://relay.example/"]);
        expect(parseZapReceipt({ ...reread(valid), pubkey: "d".repeat(64) })?.signerPubkey).toBe("d".repeat(64));
    });
});

describe("receipt field edge cases", () => {
    it.each([
        ["1m", 100_000_000],
        ["25u", 2_500_000],
        ["1n", 100],
        ["10p", 1],
        ["2", 200_000_000_000],
    ])("reads bolt11 amount %s as %d msat", (amount, msat) => {
        expect(parseZapReceipt(receipt({ request: zapRequest({ amount: null }), bolt11: invoice(amount) }))?.amountMsat).toBe(msat);
    });

    it("accepts an uppercase bolt11 and compares it after lowering", () => {
        expect(parseZapReceipt(receipt({ bolt11: invoice("210n").toUpperCase() }))?.amountMsat).toBe(21_000);
    });

    it.each([
        ["an amount below one msat", "1p"],
        ["an amount past the safe integer range", "100000000"],
    ])("rejects %s", (_label, amount) => {
        expect(parseZapReceipt(receipt({ request: zapRequest({ amount: null }), bolt11: invoice(amount) }))).toBeNull();
    });

    it.each([
        ["an empty amount tag", ""],
        ["a non-numeric amount tag", "lots"],
        ["an amount tag one msat off", "21001"],
    ])("rejects %s", (_label, amount) => {
        expect(parseZapReceipt(receipt({ request: zapRequest({ amount }) }))).toBeNull();
    });

    it.each([
        ["an e tag the zap request lacks", () => receipt({ request: zapRequest({ e: null }) })],
        ["a receipt e tag that is not hex", () => receipt({ request: zapRequest({ e: null }), e: "not-hex" })],
        ["a receipt p tag that is not hex", () => receipt({ p: "not-hex", request: zapRequest({ p: "not-hex" }) })],
        ["a receipt without a p tag", () => sameIdWithTags(receipt(), receipt().tags.filter(tag => tag[0] !== "p"))],
        ["a receipt without a description", () => sameIdWithTags(receipt(), receipt().tags.filter(tag => tag[0] !== "description"))],
        ["a receipt with an empty p tag", () => receipt({ p: "" })],
        ["a zap request with an empty p tag", () => receipt({ request: zapRequest({ p: "" }) })],
        ["tags that are not an array", () => ({ ...receipt(), tags: undefined as unknown as string[][] })],
    ])("rejects %s", (_label, build) => {
        expect(parseZapReceipt(build())).toBeNull();
    });

    // The zap request checks mirror nostr-tools' validateZapRequest.
    it.each([
        ["a description of JSON null", () => receipt({ description: "null" })],
        ["a zap request with a non-string tag value", () => receipt({
            description: JSON.stringify({ ...zapRequest(), tags: [["relays", 1], ["p", RECIPIENT], ["e", TARGET]] }),
        })],
        ["a zap request whose relays tag has no URL", () => receipt({ request: zapRequest({ relays: false, extraTags: [["relays"]] }) })],
        ["a zap request with an uppercase p tag", () => {
            const request = zapRequest({ p: RECIPIENT.toUpperCase() });
            return receipt({ request, p: RECIPIENT });
        }],
    ])("rejects %s", (_label, build) => {
        expect(parseZapReceipt(build())).toBeNull();
    });

    it("finds the relays tag that has a URL, as validateZapRequest does", () => {
        expect(parseZapReceipt(receipt({ request: zapRequest({ relays: false, extraTags: [["relays"], ["relays", "wss://late.example"]] }) }))).not.toBeNull();
    });

    it("ignores empty tags and prefers the receipt's k tag over the zap request's", () => {
        expect(parseZapReceipt(receipt({ extraTags: [[]] }))?.targetKind).toBe(1);
        expect(parseZapReceipt(receipt({ extraTags: [["k", "30023"]] }))?.targetKind).toBe(30023);
    });

    it("returns null for missing events", () => {
        expect(parseZapReceipt(null)).toBeNull();
        expect(parseZapReceipt(undefined)).toBeNull();
    });
});

describe("callers read stored receipts as new objects", () => {
    const databases: EHagakiDB[] = [];
    afterEach(async () => { for (const db of databases.splice(0)) await db.delete(); });

    function childRecord(event: NostrEvent): PostHistoryChildInteractionRecord {
        return { eventId: event.id, parentEventId: TARGET, rawEvent: event } as PostHistoryChildInteractionRecord;
    }

    it("builds the same zap read model from re-read records and drops a tampered copy", () => {
        const zaps = [receipt({ createdAt: 1_700_000_100 }),
            receipt({ createdAt: 1_700_000_200, request: zapRequest({ key: otherSenderKey, content: "second" }) })];
        const first = buildPostHistoryZapReadModels(zaps.map(childRecord), { recipientPubkey: RECIPIENT });
        const second = buildPostHistoryZapReadModels(zaps.map(reread).map(childRecord), { recipientPubkey: RECIPIENT });
        expect(first.get(TARGET)).toMatchObject({ totalMsat: 42_000, count: 2 });
        expect(plain(second)).toEqual(plain(first));

        const forged = sameIdWithTags(zaps[0]!, receiptTags({ description: JSON.stringify({ ...zapRequest(), content: "forged" }) }));
        const third = buildPostHistoryZapReadModels([forged, zaps[1]!].map(childRecord), { recipientPubkey: RECIPIENT });
        expect(third.get(TARGET)).toMatchObject({ totalMsat: 21_000, count: 1 });
    });

    it("keeps the zap signer status of re-read receipts", () => {
        const directory = createZapSignerDirectory();
        const valid = receipt();
        expect(directory.status(valid)).toBe("unknown");
        expect(directory.status(reread(valid))).toBe("unknown");
        const forged = sameIdWithTags(valid, receiptTags({ description: "{" }));
        expect(directory.status(forged)).toBe("mismatch");
    });

    it("lists the same zap notifications after markRead re-reads them", async () => {
        const db = new EHagakiDB(`zap-cache-${crypto.randomUUID()}`);
        databases.push(db);
        const repository = new NotificationRepository(db, () => 1234);
        const zaps = [1, 2, 3].map(index => receipt({ createdAt: 1_700_000_100 + index }));
        await repository.upsert(RECIPIENT, zaps.map(event => ({ event })));
        const first = await repository.list(RECIPIENT);
        expect(first.map(row => row.eventId)).toEqual([...zaps].reverse().map(event => event.id));
        await repository.markRead(RECIPIENT, zaps.map(event => event.id));
        const second = await repository.list(RECIPIENT);
        expect(second.map(row => row.eventId)).toEqual(first.map(row => row.eventId));
        expect(second.every(row => row.unread === 0)).toBe(true);
        expect(second[0]!.event).not.toBe(first[0]!.event);
    });
});

describe("signature checks (#692 metrics)", () => {
    const databases: EHagakiDB[] = [];
    afterEach(async () => { for (const db of databases.splice(0)) await db.delete(); });

    /** A receipt whose description no other test uses, so the first parse misses the cache. */
    function freshReceipt(label: string, createdAt = 1_700_000_100): NostrEvent {
        return receipt({ createdAt, request: zapRequest({ content: `${label}-${crypto.randomUUID()}` }) });
    }

    function childRecords(events: NostrEvent[]): PostHistoryChildInteractionRecord[] {
        return events.map(event => ({ eventId: event.id, parentEventId: TARGET, rawEvent: reread(event) }) as PostHistoryChildInteractionRecord);
    }

    it("checks the zap request signature once for repeated reads of one object", () => {
        const event = freshReceipt("same-object");
        const checks = countSignatureChecks();
        parseZapReceipt(event);
        parseZapReceipt(event);
        parseZapReceiptReference(event);
        isNotificationEvent(event, RECIPIENT);
        expect(checks.calls).toBe(1);
    });

    it("does not check signatures for receipts rejected before the zap request is read", () => {
        const checks = countSignatureChecks();
        expect(parseZapReceipt(receipt({ bolt11: "not-an-invoice" }))).toBeNull();
        expect(parseZapReceipt(receipt({ p: "not-hex" }))).toBeNull();
        expect(parseZapReceipt(receipt({ request: zapRequest({ relays: false, content: crypto.randomUUID() }) }))).toBeNull();
        expect(checks.calls).toBe(0);
    });

    it("checks the signature once and parses the description once for one receipt read as two objects (2 → 1)", () => {
        const original = freshReceipt("two-objects");
        const checks = countSignatureChecks();
        const parses = vi.spyOn(JSON, "parse");
        expect(parseZapReceipt(original)).not.toBeNull();
        expect(parses).toHaveBeenCalledTimes(1);
        expect(parseZapReceipt(reread(original))).not.toBeNull();
        expect(checks.calls).toBe(1);
        expect(parses).toHaveBeenCalledTimes(1);
    });

    it("checks no signatures when NotificationRepository.list reruns after markRead (N → 0)", async () => {
        const db = new EHagakiDB(`zap-cache-metrics-${crypto.randomUUID()}`);
        databases.push(db);
        const repository = new NotificationRepository(db, () => 1234);
        const zaps = Array.from({ length: 5 }, (_, index) => freshReceipt("notification", 1_700_001_000 + index));
        const checks = countSignatureChecks();
        await repository.upsert(RECIPIENT, zaps.map(event => ({ event })));
        expect(checks.calls).toBe(zaps.length);

        checks.reset();
        expect(await repository.list(RECIPIENT)).toHaveLength(zaps.length);
        await repository.markRead(RECIPIENT, zaps.map(event => event.id));
        expect(await repository.list(RECIPIENT)).toHaveLength(zaps.length);
        expect(checks.calls).toBe(0);
    });

    it("checks N signatures for two buildPostHistoryZapReadModels runs over re-read records (2N → N)", () => {
        const zaps = Array.from({ length: 5 }, (_, index) => freshReceipt("history", 1_700_002_000 + index));
        const checks = countSignatureChecks();
        expect(buildPostHistoryZapReadModels(childRecords(zaps), { recipientPubkey: RECIPIENT }).get(TARGET)?.count).toBe(zaps.length);
        const parses = vi.spyOn(JSON, "parse");
        expect(buildPostHistoryZapReadModels(childRecords(zaps), { recipientPubkey: RECIPIENT }).get(TARGET)?.count).toBe(zaps.length);
        expect(checks.calls).toBe(zaps.length);
        expect(parses).not.toHaveBeenCalled();
    });

    it("checks the signature once for a re-read receipt whose own tags were tampered with", () => {
        const original = freshReceipt("outer-tags");
        const checks = countSignatureChecks();
        expect(parseZapReceipt(original)).not.toBeNull();
        expect(parseZapReceipt(withTag(reread(original), "bolt11", invoice("10n")))).toBeNull();
        expect(parseZapReceipt(withTag(reread(original), "p", "b".repeat(64)))).toBeNull();
        expect(checks.calls).toBe(1);
    });

    it.each([
        ["a description that is not JSON", () => `{not-json-${crypto.randomUUID()}`],
        ["a zap request with a forged comment", () => JSON.stringify({ ...zapRequest({ content: crypto.randomUUID() }), content: "forged" })],
    ])("remembers the rejection of %s for re-read copies", (_label, description) => {
        const rejected = receipt({ description: description() });
        const checks = countSignatureChecks();
        expect(parseZapReceipt(rejected)).toBeNull();
        const firstChecks = checks.calls;
        const parses = vi.spyOn(JSON, "parse");
        expect(parseZapReceipt(reread(rejected))).toBeNull();
        expect(checks.calls).toBe(firstChecks);
        expect(parses).not.toHaveBeenCalled();
    });

    it("evicts the least recently used description once the cache is full", () => {
        // Unsigned receipts with rejected descriptions keep this fast: a miss
        // parses the description once, a hit not at all.
        const base = receipt();
        const request = zapRequest();
        const receipts = Array.from({ length: ZAP_REQUEST_CACHE_MAX_ENTRIES + 1 }, (_, index) =>
            sameIdWithTags(base, receiptTags({ request, description: `{lru-${index}-${crypto.randomUUID()}` }), ""));
        const parses = vi.spyOn(JSON, "parse");
        for (const event of receipts.slice(0, ZAP_REQUEST_CACHE_MAX_ENTRIES)) expect(parseZapReceipt(event)).toBeNull();
        expect(parses).toHaveBeenCalledTimes(ZAP_REQUEST_CACHE_MAX_ENTRIES);

        // A hit on the oldest entry moves it ahead of the second one.
        parses.mockClear();
        parseZapReceipt(reread(receipts[0]!));
        expect(parses).not.toHaveBeenCalled();
        parseZapReceipt(receipts[ZAP_REQUEST_CACHE_MAX_ENTRIES]!);
        expect(parses).toHaveBeenCalledTimes(1);

        parses.mockClear();
        parseZapReceipt(reread(receipts[0]!));
        expect(parses).not.toHaveBeenCalled();
        parseZapReceipt(reread(receipts[1]!));
        expect(parses).toHaveBeenCalledTimes(1);
    });
});
