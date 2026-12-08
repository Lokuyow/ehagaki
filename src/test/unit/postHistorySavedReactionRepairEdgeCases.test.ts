import "fake-indexeddb/auto";
import Dexie from "dexie";
import { finalizeEvent, generateSecretKey } from "nostr-tools";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createPlainNostrEventSnapshot } from "../../lib/postHistoryEventUtils";
import { EHagakiDB, type PostHistoryChildInteractionRecord, type PostHistoryRecord } from "../../lib/storage/ehagakiDb";
import { eventRecords } from "../../lib/storage/eventRepository";
import { DexiePostHistoryChildInteractionsRepository } from "../../lib/storage/postHistoryChildInteractionsRepository";
import type { NostrEvent } from "../../lib/types";

// Count full signature verifications without changing their result.
const verification = vi.hoisted(() => ({ attest: undefined as unknown as ReturnType<typeof vi.fn> }));
vi.mock("../../lib/postHistoryRawEventVerification", async (importOriginal) => {
    const actual = await importOriginal<typeof import("../../lib/postHistoryRawEventVerification")>();
    verification.attest = vi.fn(actual.attestFullyVerifiedPostHistoryRawEvent);
    return { ...actual, attestFullyVerifiedPostHistoryRawEvent: verification.attest };
});

const oldParent = "1".repeat(64), newParent = "2".repeat(64);
const databases: EHagakiDB[] = [];
const sign = (kind: number, tags: string[][] = [], created_at = 100): NostrEvent =>
    finalizeEvent({ kind, tags, content: "+", created_at }, generateSecretKey());

function setup() {
    const db = new EHagakiDB(`saved-reaction-repair-edge-${crypto.randomUUID()}`);
    databases.push(db);
    return { db, repository: new DexiePostHistoryChildInteractionsRepository(db, () => 1000) };
}

function record(event: NostrEvent, parentEventId = oldParent): PostHistoryChildInteractionRecord {
    return { id: event.id, eventId: event.id, parentEventId, authorPubkey: event.pubkey, kind: event.kind,
        content: event.content, tags: event.tags.map(tag => [...tag]), createdAt: event.created_at,
        relayUrls: ["wss://provenance.example/"], discoveredAs: [event.kind === 7 ? "reaction" : "direct-reply"],
        rawEvent: createPlainNostrEventSnapshot(event), fetchedAt: 123, updatedAt: 456, schemaVersion: 1 };
}

function post(event: NostrEvent): PostHistoryRecord {
    return { id: event.id, eventId: event.id, pubkeyHex: event.pubkey, kind: event.kind,
        content: event.content, tags: event.tags, createdAt: event.created_at, postedAt: 100_000,
        relayHints: [], acceptedRelays: [], media: [], rawEvent: createPlainNostrEventSnapshot(event), updatedAt: 456, schemaVersion: 2 };
}

const kindScans = (where: { mock: { calls: unknown[][] } }) =>
    where.mock.calls.filter(([index]) => String(index) === "kind").length;

beforeEach(() => {
    verification.attest.mockClear();
});

afterEach(async () => {
    vi.restoreAllMocks();
    for (const db of databases) { db.close(); await Dexie.delete(db.name); }
    databases.length = 0;
});

describe("saved Reaction NIP-25 repair edge cases", () => {
    it("completes on an empty database and scans only once per repository instance", async () => {
        const { db, repository } = setup();
        const where = vi.spyOn(db.postHistoryChildInteractions, "where");
        expect(await repository.getReactionInteractions(newParent)).toEqual([]);
        expect(await repository.getChildInteractionsForParents([oldParent, newParent])).toEqual([]);
        expect(await repository.getDirectReplyInteractions(oldParent)).toEqual([]);
        expect(kindScans(where)).toBe(1);
        expect(verification.attest).not.toHaveBeenCalled();
    });

    it("does not start the repair for inputs that return before reading", async () => {
        const { db, repository } = setup();
        await db.postHistoryChildInteractions.put(record(sign(7, [["e", oldParent, "", "reply"], ["e", newParent]])));
        const where = vi.spyOn(db.postHistoryChildInteractions, "where");
        expect(await repository.getChildInteractions("")).toEqual([]);
        expect(await repository.getChildInteractionsForParents([])).toEqual([]);
        expect(await repository.getChildInteractionsForParents(["", ""])).toEqual([]);
        expect(await repository.upsertChildInteractions({ parentEventId: "", events: [{ event: sign(7) }] }))
            .toEqual({ insertedCount: 0, updatedCount: 0, unchangedCount: 0, ignoredCount: 1 });
        expect(await repository.upsertChildInteractions({ parentEventId: newParent, events: [] }))
            .toEqual({ insertedCount: 0, updatedCount: 0, unchangedCount: 0, ignoredCount: 0 });
        expect(kindScans(where)).toBe(0);
        expect(verification.attest).not.toHaveBeenCalled();
    });

    it("verifies each saved Reaction once, never other kinds, and not again on later reads", async () => {
        const { db, repository } = setup();
        const reactions = [1, 2, 3].map(index => record(sign(7, [["e", newParent]], 100 + index), newParent));
        const reply = record(sign(1, [["e", newParent, "", "reply"]]), newParent);
        await db.postHistoryChildInteractions.bulkPut([...reactions, reply]);
        await repository.getReactionInteractions(newParent);
        await repository.getChildInteractionsForParents([newParent]);
        await repository.upsertChildInteractions({ parentEventId: newParent, events: [{ event: reply.rawEvent as NostrEvent }] });
        expect(verification.attest).toHaveBeenCalledTimes(reactions.length);
        const verifiedIds = verification.attest.mock.calls.map(([event]) => (event as NostrEvent).id).sort();
        expect(verifiedIds).toEqual(reactions.map(row => row.id).sort());
    });

    it("repairs a mixed cache in one pass and leaves correctly routed rows, replies and posts unwritten", async () => {
        const { db, repository } = setup();
        const target = sign(1);
        const misrouted = [1, 2].map(index => record(sign(7, [["e", oldParent, "", "reply"], ["e", target.id, "", target.pubkey], ["k", "1"]], 100 + index)));
        const routed = record(sign(7, [["e", target.id, "", target.pubkey], ["k", "1"]], 110), target.id);
        const unknownParent = record(sign(7, [["e", oldParent, "", "reply"], ["e", newParent]], 120));
        const contradicting = record(sign(7, [["e", target.id], ["k", "42"]], 130), target.id);
        const mismatchedId = { ...record(sign(7, [["e", newParent]], 140), newParent), id: "f".repeat(64) };
        const reply = record(sign(1, [["e", target.id, "", "reply"]]), target.id);
        const parent = post(target);
        await db.postHistory.put(parent);
        await db.postHistoryChildInteractions.bulkPut([...misrouted, routed, unknownParent, contradicting, mismatchedId, reply]);

        expect((await repository.getReactionInteractions(target.id)).map(row => row.id).sort())
            .toEqual([...misrouted, routed].map(row => row.id).sort());

        const rows = await eventRecords(db, "postHistoryChildInteractions").bulkGet(
            [...misrouted, routed, unknownParent, contradicting, mismatchedId, reply].map(row => row.id));
        expect(rows.slice(0, 2)).toEqual(misrouted.map(row => ({ ...row, parentEventId: target.id, updatedAt: 1000 })));
        expect(rows[2]).toEqual(routed);
        expect(rows[3]).toEqual({ ...unknownParent, parentEventId: newParent, updatedAt: 1000 });
        expect(rows[4]).toBeUndefined();
        expect(rows[5]).toBeUndefined();
        expect(rows[6]).toEqual(reply);
        expect(await eventRecords(db, "postHistory").get(parent.id)).toEqual(parent);
        expect(await db.postHistoryChildInteractions.count()).toBe(5);
    });

    it("is idempotent: a fresh repository on a repaired cache changes nothing", async () => {
        const { db, repository } = setup();
        const misrouted = record(sign(7, [["e", oldParent, "", "reply"], ["e", newParent]]));
        await db.postHistoryChildInteractions.put(misrouted);
        await repository.getReactionInteractions(newParent);
        const snapshot = await db.postHistoryChildInteractions.toArray();

        const reloaded = new DexiePostHistoryChildInteractionsRepository(db, () => 2000);
        const bulkDelete = vi.spyOn(db.postHistoryChildInteractions, "bulkDelete");
        const bulkPut = vi.spyOn(db.postHistoryChildInteractions, "bulkPut");
        expect(await reloaded.getReactionInteractions(newParent)).toEqual([
            { ...misrouted, parentEventId: newParent, updatedAt: 1000 },
        ]);
        expect(bulkDelete).not.toHaveBeenCalled();
        expect(bulkPut).not.toHaveBeenCalled();
        expect(await db.postHistoryChildInteractions.toArray()).toEqual(snapshot);
    });

    it("stores upserted Reactions in a state that a later repair keeps unchanged", async () => {
        const { db, repository } = setup();
        const target = sign(1);
        await db.postHistory.put(post(target));
        const event = sign(7, [["e", oldParent, "", "root"], ["e", target.id, "", target.pubkey], ["k", "1"]]);
        expect(await repository.upsertChildInteractions({ parentEventId: target.id, events: [{ event }], fetchedAt: 5 }))
            .toMatchObject({ insertedCount: 1, ignoredCount: 0 });
        const stored = await eventRecords(db, "postHistoryChildInteractions").get(event.id);

        const reloaded = new DexiePostHistoryChildInteractionsRepository(db, () => 2000);
        expect(await reloaded.getReactionInteractions(target.id)).toEqual([stored]);
        expect(await reloaded.getReactionInteractions(oldParent)).toEqual([]);
    });

    it("deletes an unrepaired Reaction whose shared event row carries a tampered signature", async () => {
        const { db, repository } = setup();
        const event = sign(7, [["e", newParent]]);
        // Split storage (metadata row + shared events row), written before any repair.
        await eventRecords(db, "postHistoryChildInteractions").put(
            record({ ...event, sig: "0".repeat(128) }, newParent));
        expect(await db.postHistoryChildInteractions.get(event.id)).not.toHaveProperty("rawEvent");

        expect(await repository.getReactionInteractions(newParent)).toEqual([]);
        expect(await db.postHistoryChildInteractions.get(event.id)).toBeUndefined();
    });

    it("rejects every concurrent caller of a failed repair and retries it once afterwards", async () => {
        const { db, repository } = setup();
        const misrouted = record(sign(7, [["e", oldParent, "", "reply"], ["e", newParent]]));
        await db.postHistoryChildInteractions.put(misrouted);
        const where = vi.spyOn(db.postHistoryChildInteractions, "where");
        vi.spyOn(db.postHistoryChildInteractions, "bulkPut").mockRejectedValueOnce(new Error("repair write failed"));

        const results = await Promise.allSettled([
            repository.getReactionInteractions(newParent),
            repository.getChildInteractionsForParents([newParent]),
            repository.upsertChildInteractions({ parentEventId: newParent, events: [{ event: misrouted.rawEvent as NostrEvent }] }),
        ]);
        expect(results.map(result => result.status)).toEqual(["rejected", "rejected", "rejected"]);
        expect(kindScans(where)).toBe(1);
        expect(await eventRecords(db, "postHistoryChildInteractions").get(misrouted.id)).toEqual(misrouted);

        const [first, second] = await Promise.all([
            repository.getReactionInteractions(newParent),
            repository.getReactionInteractions(newParent),
        ]);
        expect(first).toEqual([{ ...misrouted, parentEventId: newParent, updatedAt: 1000 }]);
        expect(second).toEqual(first);
        expect(kindScans(where)).toBe(2);
    });

    it("keeps repair writes out of a child write rejected by an advanced generation", async () => {
        const { db, repository } = setup();
        const misrouted = record(sign(7, [["e", oldParent, "", "reply"], ["e", newParent]]));
        await db.postHistoryChildInteractions.put(misrouted);
        const event = sign(7, [["e", newParent]]);
        expect(await repository.upsertChildInteractions({
            parentEventId: newParent, events: [{ event }], expectedChildGeneration: 999,
        })).toEqual({ insertedCount: 0, updatedCount: 0, unchangedCount: 0, ignoredCount: 0 });
        expect(await db.postHistoryChildInteractions.get(event.id)).toBeUndefined();
        expect(await eventRecords(db, "postHistoryChildInteractions").get(misrouted.id))
            .toEqual({ ...misrouted, parentEventId: newParent, updatedAt: 1000 });
    });
});
