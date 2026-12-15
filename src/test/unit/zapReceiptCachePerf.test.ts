import "fake-indexeddb/auto";
import { afterEach, describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey } from "nostr-tools";
import { isNotificationEvent } from "../../lib/notification";
import { buildPostHistoryZapReadModels } from "../../lib/postHistoryZapReadModel";
import { EHagakiDB, type PostHistoryChildInteractionRecord } from "../../lib/storage/ehagakiDb";
import { NotificationRepository } from "../../lib/storage/notificationRepository";
import type { NostrEvent } from "../../lib/types";
import { ZAP_REQUEST_CACHE_MAX_ENTRIES, parseZapReceipt } from "../../lib/zap/zapReceipt";

const senderKey = generateSecretKey();
const serviceKey = generateSecretKey();
const RECIPIENT = "a".repeat(64);
const TARGET = "e".repeat(64);

const signatureChecks = vi.hoisted(() => ({ count: 0 }));
vi.mock("nostr-tools/nip57", async importOriginal => {
    const actual = await importOriginal<typeof import("nostr-tools/nip57")>();
    return {
        ...actual,
        validateZapRequest: (value: string) => {
            signatureChecks.count++;
            return actual.validateZapRequest(value);
        },
    };
});

function countSignatureChecks() {
    signatureChecks.count = 0;
    return {
        get calls() {
            return signatureChecks.count;
        },
        reset() {
            signatureChecks.count = 0;
        },
    };
}

function createSignedReceipt(options: { createdAt?: number; comment?: string; amountMsat?: number } = {}): NostrEvent {
    const amountMsat = options.amountMsat ?? 21_000;
    const request = finalizeEvent({
        kind: 9734,
        created_at: options.createdAt ?? 1_700_000_000,
        content: options.comment ?? "nice",
        tags: [
            ["relays", "wss://relay.example"],
            ["p", RECIPIENT],
            ["e", TARGET],
            ["amount", String(amountMsat)],
            ["k", "1"],
        ],
    }, senderKey) as NostrEvent;

    const sats = Math.floor(amountMsat / 1000);
    return finalizeEvent({
        kind: 9735,
        created_at: (options.createdAt ?? 1_700_000_000) + 100,
        content: "",
        tags: [
            ["p", RECIPIENT],
            ["e", TARGET, "wss://hint.example"],
            ["P", request.pubkey],
            ["bolt11", `lnbc${sats}0n1${"p".repeat(60)}`],
            ["description", JSON.stringify(request)],
        ],
    }, serviceKey) as NostrEvent;
}

describe("zap receipt content-keyed cache performance metrics (#692)", () => {
    const databases: EHagakiDB[] = [];
    afterEach(async () => {
        vi.restoreAllMocks();
        for (const db of databases.splice(0)) await db.delete();
    });

    it("checks the zap request signature once for the same receipt read as two objects (2 -> 1)", () => {
        const original = createSignedReceipt({ createdAt: 1_700_000_001 });
        const clone = structuredClone(original);
        const checks = countSignatureChecks();
        const jsonParseSpy = vi.spyOn(JSON, "parse");

        expect(parseZapReceipt(original)).not.toBeNull();
        expect(parseZapReceipt(clone)).not.toBeNull();

        expect(checks.calls).toBe(1);
        // First call runs JSON.parse inside validateZapRequest and parseUncached; second hit runs 0.
        expect(jsonParseSpy).toHaveBeenCalledTimes(2);
    });

    it("checks no signatures when NotificationRepository.list reruns after markRead (N -> 0)", async () => {
        const db = new EHagakiDB(`zap-perf-${crypto.randomUUID()}`);
        databases.push(db);
        const repository = new NotificationRepository(db, () => 1234);
        const n = 5;
        const zaps = Array.from({ length: n }, (_, index) =>
            createSignedReceipt({ createdAt: 1_700_001_000 + index, comment: `zap-${index}` }),
        );

        const checks = countSignatureChecks();
        await repository.upsert(RECIPIENT, zaps.map(event => ({ event })));
        expect(checks.calls).toBe(n);

        checks.reset();
        const firstList = await repository.list(RECIPIENT);
        expect(firstList).toHaveLength(n);
        expect(checks.calls).toBe(0);

        await repository.markRead(RECIPIENT, zaps.map(event => event.id));
        checks.reset();
        const secondList = await repository.list(RECIPIENT);
        expect(secondList).toHaveLength(n);
        expect(secondList.every(row => row.unread === 0)).toBe(true);
        expect(checks.calls).toBe(0);
    });

    it("checks N signatures for two buildPostHistoryZapReadModels runs over re-read records (2N -> N)", () => {
        const n = 5;
        const zaps = Array.from({ length: n }, (_, index) =>
            createSignedReceipt({ createdAt: 1_700_002_000 + index, comment: `history-${index}` }),
        );
        const toRecords = (events: NostrEvent[]): PostHistoryChildInteractionRecord[] =>
            events.map(event => ({
                eventId: event.id,
                parentEventId: TARGET,
                rawEvent: structuredClone(event),
            }) as PostHistoryChildInteractionRecord);

        const checks = countSignatureChecks();
        const first = buildPostHistoryZapReadModels(toRecords(zaps), { recipientPubkey: RECIPIENT });
        expect(first.get(TARGET)?.count).toBe(n);
        expect(checks.calls).toBe(n);

        const jsonParseSpy = vi.spyOn(JSON, "parse");
        const second = buildPostHistoryZapReadModels(toRecords(zaps), { recipientPubkey: RECIPIENT });
        expect(second.get(TARGET)?.count).toBe(n);
        expect(checks.calls).toBe(n);
        expect(jsonParseSpy).not.toHaveBeenCalled();
    });

    it("does not re-run JSON.parse or signature verification when same-object and cloned notification checks run", () => {
        const original = createSignedReceipt({ createdAt: 1_700_003_000 });
        const checks = countSignatureChecks();

        expect(isNotificationEvent(original, RECIPIENT)).toBe(true);
        expect(checks.calls).toBe(1);

        const jsonParseSpy = vi.spyOn(JSON, "parse");
        expect(isNotificationEvent(original, RECIPIENT)).toBe(true);
        expect(isNotificationEvent(structuredClone(original), RECIPIENT)).toBe(true);
        expect(checks.calls).toBe(1);
        expect(jsonParseSpy).not.toHaveBeenCalled();
    });

    it("rejects outer-tag tampering on cloned receipts without re-verifying valid descriptions", () => {
        const original = createSignedReceipt({ createdAt: 1_700_004_000 });
        const checks = countSignatureChecks();
        expect(parseZapReceipt(original)).not.toBeNull();
        expect(checks.calls).toBe(1);

        const tamperedAmount = structuredClone(original);
        tamperedAmount.tags = tamperedAmount.tags.map(tag => tag[0] === "bolt11" ? ["bolt11", `lnbc10n1${"p".repeat(60)}`] : tag);
        expect(parseZapReceipt(tamperedAmount)).toBeNull();

        const tamperedRecipient = structuredClone(original);
        tamperedRecipient.tags = tamperedRecipient.tags.map(tag => tag[0] === "p" ? ["p", "b".repeat(64)] : tag);
        expect(parseZapReceipt(tamperedRecipient)).toBeNull();

        expect(checks.calls).toBe(1);
    });

    it("caches invalid description rejections without re-running JSON.parse or signature verification", () => {
        const invalidJsonReceipt = finalizeEvent({
            kind: 9735,
            created_at: 1_700_005_000,
            content: "",
            tags: [
                ["p", RECIPIENT],
                ["bolt11", `lnbc210n1${"p".repeat(60)}`],
                ["description", "{invalid-json-perf-case"],
            ],
        }, serviceKey) as NostrEvent;

        const checks = countSignatureChecks();
        expect(parseZapReceipt(invalidJsonReceipt)).toBeNull();
        expect(checks.calls).toBe(1);

        const jsonParseSpy = vi.spyOn(JSON, "parse");
        expect(parseZapReceipt(structuredClone(invalidJsonReceipt))).toBeNull();
        expect(checks.calls).toBe(1);
        expect(jsonParseSpy).not.toHaveBeenCalled();
    });

    it("promotes LRU cache hits and evicts the least-recently-used entry at capacity", () => {
        const receipts = Array.from({ length: ZAP_REQUEST_CACHE_MAX_ENTRIES + 1 }, (_, index) =>
            createSignedReceipt({ createdAt: 1_700_100_000 + index, comment: `lru-${index}` }),
        );
        const checks = countSignatureChecks();

        for (let i = 0; i < ZAP_REQUEST_CACHE_MAX_ENTRIES; i++) {
            expect(parseZapReceipt(receipts[i]!)).not.toBeNull();
        }
        expect(checks.calls).toBe(ZAP_REQUEST_CACHE_MAX_ENTRIES);

        // Touch entry 0 as a cloned object: WeakMap misses, LRU hits and promotes entry 0 ahead of entry 1.
        checks.reset();
        expect(parseZapReceipt(structuredClone(receipts[0]!))).not.toBeNull();
        expect(checks.calls).toBe(0);

        // Adding entry MAX_ENTRIES overflows capacity and must evict entry 1 (oldest), keeping entry 0.
        expect(parseZapReceipt(receipts[ZAP_REQUEST_CACHE_MAX_ENTRIES]!)).not.toBeNull();
        expect(checks.calls).toBe(1);

        checks.reset();
        expect(parseZapReceipt(structuredClone(receipts[0]!))).not.toBeNull();
        expect(checks.calls).toBe(0);

        expect(parseZapReceipt(structuredClone(receipts[1]!))).not.toBeNull();
        expect(checks.calls).toBe(1);
    });
});
