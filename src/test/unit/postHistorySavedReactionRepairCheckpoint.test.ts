import "fake-indexeddb/auto";
import Dexie from "dexie";
import { finalizeEvent, generateSecretKey } from "nostr-tools";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createPlainNostrEventSnapshot } from "../../lib/postHistoryEventUtils";
import {
    EHagakiDB,
    type PostHistoryChildInteractionRecord,
    type PostHistoryRecord,
} from "../../lib/storage/ehagakiDb";
import { eventRecords } from "../../lib/storage/eventRepository";
import {
    DexiePostHistoryChildInteractionsRepository,
    SAVED_REACTION_REPAIR_CHECKPOINT_ID,
} from "../../lib/storage/postHistoryChildInteractionsRepository";
import type { NostrEvent } from "../../lib/types";

const verification = vi.hoisted(() => ({
    attest: undefined as unknown as ReturnType<typeof vi.fn>,
}));

vi.mock("../../lib/postHistoryRawEventVerification", async (importOriginal) => {
    const actual = await importOriginal<typeof import("../../lib/postHistoryRawEventVerification")>();
    verification.attest = vi.fn(actual.attestFullyVerifiedPostHistoryRawEvent);
    return { ...actual, attestFullyVerifiedPostHistoryRawEvent: verification.attest };
});

const oldParent = "1".repeat(64);
const newParent = "2".repeat(64);
const databases: EHagakiDB[] = [];

const sign = (kind: number, tags: string[][] = [], createdAt = 100): NostrEvent =>
    finalizeEvent({ kind, tags, content: "+", created_at: createdAt }, generateSecretKey());

function setup() {
    const db = new EHagakiDB(`saved-reaction-repair-checkpoint-${crypto.randomUUID()}`);
    databases.push(db);
    return { db, repository: new DexiePostHistoryChildInteractionsRepository(db, () => 1000) };
}

function record(event: NostrEvent, parentEventId = oldParent): PostHistoryChildInteractionRecord {
    return {
        id: event.id,
        eventId: event.id,
        parentEventId,
        authorPubkey: event.pubkey,
        kind: event.kind,
        content: event.content,
        tags: event.tags.map((tag) => [...tag]),
        createdAt: event.created_at,
        relayUrls: ["wss://provenance.example/"],
        discoveredAs: [event.kind === 7 ? "reaction" : "direct-reply"],
        rawEvent: createPlainNostrEventSnapshot(event),
        fetchedAt: 123,
        updatedAt: 456,
        schemaVersion: 1,
    };
}

function post(event: NostrEvent): PostHistoryRecord {
    return {
        id: event.id,
        eventId: event.id,
        pubkeyHex: event.pubkey,
        kind: event.kind,
        content: event.content,
        tags: event.tags,
        createdAt: event.created_at,
        postedAt: 100_000,
        relayHints: [],
        acceptedRelays: [],
        media: [],
        rawEvent: createPlainNostrEventSnapshot(event),
        updatedAt: 456,
        schemaVersion: 2,
    };
}

const kindScans = (where: { mock: { calls: unknown[][] } }) =>
    where.mock.calls.filter(([index]) => String(index) === "kind").length;

beforeEach(() => {
    verification.attest.mockClear();
});

afterEach(async () => {
    vi.restoreAllMocks();
    for (const db of databases) {
        db.close();
        await Dexie.delete(db.name);
    }
    databases.length = 0;
});

describe("saved Reaction repair persistent checkpoint", () => {
    it("skips full kind-7 scan, signature verification, postHistory.bulkGet, and rw repair transaction after reload", async () => {
        const { db, repository } = setup();
        const target = sign(1);
        const misrouted = record(sign(7, [["e", oldParent, "", "reply"], ["e", target.id, "", target.pubkey], ["k", "1"]], 101));
        const routed = record(sign(7, [["e", target.id, "", target.pubkey], ["k", "1"]], 102), target.id);
        const reply = record(sign(1, [["e", target.id, "", "reply"]], 103), target.id);
        await db.postHistory.put(post(target));
        await db.postHistoryChildInteractions.bulkPut([misrouted, routed, reply]);

        const whereSession1 = vi.spyOn(db.postHistoryChildInteractions, "where");
        const initial = await repository.getReactionInteractions(target.id);
        expect(initial.map((row) => row.id)).toEqual([misrouted.id, routed.id]);
        expect(kindScans(whereSession1)).toBe(1);
        expect(verification.attest).toHaveBeenCalledTimes(2);
        expect(await db.legacyImportState.get(SAVED_REACTION_REPAIR_CHECKPOINT_ID)).toEqual({
            id: SAVED_REACTION_REPAIR_CHECKPOINT_ID,
            done: true,
            updatedAt: 1000,
        });

        vi.restoreAllMocks();
        verification.attest.mockClear();

        const reloaded = new DexiePostHistoryChildInteractionsRepository(db, () => 2000);
        const whereReloaded = vi.spyOn(db.postHistoryChildInteractions, "where");
        const txReloaded = vi.spyOn(db, "transaction");
        const bulkGetReloaded = vi.spyOn(db.postHistory, "bulkGet");

        const reloadedReactions = await reloaded.getReactionInteractions(target.id);
        const reloadedAll = await reloaded.getChildInteractionsForParents([target.id]);

        expect(reloadedReactions).toEqual([
            { ...misrouted, parentEventId: target.id, updatedAt: 1000, schemaVersion: 1 },
            { ...routed, updatedAt: 456, schemaVersion: 1 },
        ]);
        expect(reloadedAll.map((row) => row.id).sort()).toEqual([misrouted.id, routed.id, reply.id].sort());
        expect(kindScans(whereReloaded)).toBe(0);
        expect(verification.attest).not.toHaveBeenCalled();
        expect(txReloaded.mock.calls.filter(([mode]) => mode === "rw")).toHaveLength(0);
        expect(bulkGetReloaded).not.toHaveBeenCalled();
    });

    it("rolls back the repair atomically when checkpoint write fails and retries cleanly", async () => {
        const { db, repository } = setup();
        const valid = record(sign(7, [["e", oldParent, "", "reply"], ["e", newParent]]));
        const invalid = record(sign(7));
        await db.postHistoryChildInteractions.bulkPut([valid, invalid]);

        vi.spyOn(db.legacyImportState, "put").mockRejectedValueOnce(new Error("checkpoint write failed"));
        await expect(repository.getReactionInteractions(newParent)).rejects.toThrow("checkpoint write failed");

        expect(await db.postHistoryChildInteractions.bulkGet([valid.id, invalid.id])).toEqual([valid, invalid]);
        expect(await db.legacyImportState.get(SAVED_REACTION_REPAIR_CHECKPOINT_ID)).toBeUndefined();

        const retried = await repository.getReactionInteractions(newParent);
        expect(retried).toEqual([{ ...valid, parentEventId: newParent, updatedAt: 1000 }]);
        expect(await db.postHistoryChildInteractions.get(invalid.id)).toBeUndefined();
        expect(await db.legacyImportState.get(SAVED_REACTION_REPAIR_CHECKPOINT_ID)).toEqual({
            id: SAVED_REACTION_REPAIR_CHECKPOINT_ID,
            done: true,
            updatedAt: 1000,
        });

        verification.attest.mockClear();
        const reloaded = new DexiePostHistoryChildInteractionsRepository(db, () => 2000);
        const whereReloaded = vi.spyOn(db.postHistoryChildInteractions, "where");
        expect(await reloaded.getReactionInteractions(newParent)).toEqual([
            { ...valid, parentEventId: newParent, updatedAt: 1000 },
        ]);
        expect(kindScans(whereReloaded)).toBe(0);
        expect(verification.attest).not.toHaveBeenCalled();
    });

    it("scans and verifies only once when concurrent repository instances initialize on an unrepaired DB", async () => {
        const { db } = setup();
        const reactions = [1, 2, 3].map((index) =>
            record(sign(7, [["e", oldParent, "", "reply"], ["e", newParent]], 100 + index)),
        );
        await db.postHistoryChildInteractions.bulkPut(reactions);

        const whereSpy = vi.spyOn(db.postHistoryChildInteractions, "where");
        const repoA = new DexiePostHistoryChildInteractionsRepository(db, () => 1000);
        const repoB = new DexiePostHistoryChildInteractionsRepository(db, () => 1500);

        const [resultA, resultB] = await Promise.all([
            repoA.getReactionInteractions(newParent),
            repoB.getReactionInteractions(newParent),
        ]);

        expect(resultA).toHaveLength(3);
        expect(resultB).toHaveLength(3);
        expect(kindScans(whereSpy)).toBe(1);
        expect(verification.attest).toHaveBeenCalledTimes(reactions.length);
        expect(await db.legacyImportState.get(SAVED_REACTION_REPAIR_CHECKPOINT_ID)).toMatchObject({
            id: SAVED_REACTION_REPAIR_CHECKPOINT_ID,
            done: true,
        });
    });

    it("does not suppress repair when only an obsolete checkpoint key exists", async () => {
        const { db, repository } = setup();
        const misrouted = record(sign(7, [["e", oldParent, "", "reply"], ["e", newParent]]));
        await db.postHistoryChildInteractions.put(misrouted);
        await db.legacyImportState.put({
            id: "repaired.postHistory.savedReactions.v0.rule1",
            done: true,
            updatedAt: 500,
        });

        const whereSpy = vi.spyOn(db.postHistoryChildInteractions, "where");
        expect(await repository.getReactionInteractions(newParent)).toEqual([
            { ...misrouted, parentEventId: newParent, updatedAt: 1000 },
        ]);
        expect(kindScans(whereSpy)).toBe(1);
        expect(verification.attest).toHaveBeenCalledTimes(1);
        expect(await db.legacyImportState.get(SAVED_REACTION_REPAIR_CHECKPOINT_ID)).toEqual({
            id: SAVED_REACTION_REPAIR_CHECKPOINT_ID,
            done: true,
            updatedAt: 1000,
        });
    });

    it("retains delayed target contradiction filtering on a checkpointed reload without scanning", async () => {
        const { db, repository } = setup();
        const reaction = record(sign(7, [["e", newParent], ["k", "1"]]), newParent);
        await db.postHistoryChildInteractions.put(reaction);

        expect(await repository.getReactionInteractions(newParent)).toHaveLength(1);
        expect(await db.legacyImportState.get(SAVED_REACTION_REPAIR_CHECKPOINT_ID)).toMatchObject({ done: true });

        verification.attest.mockClear();
        const reloaded = new DexiePostHistoryChildInteractionsRepository(db, () => 2000);
        const whereReloaded = vi.spyOn(db.postHistoryChildInteractions, "where");

        expect(await reloaded.getChildInteractionsForParents(
            [newParent],
            [{ eventId: newParent, targetKind: 42 }],
        )).toEqual([]);
        expect(kindScans(whereReloaded)).toBe(0);
        expect(verification.attest).not.toHaveBeenCalled();
        expect(await db.postHistoryChildInteractions.get(reaction.id)).toBeUndefined();
    });

    it("checkpoints an empty cache so Reactions saved later are not rescanned after reload", async () => {
        const { db, repository } = setup();
        expect(await repository.getReactionInteractions(newParent)).toEqual([]);
        expect(await db.legacyImportState.get(SAVED_REACTION_REPAIR_CHECKPOINT_ID)).toMatchObject({ done: true });

        const event = sign(7, [["e", oldParent, "", "root"], ["e", newParent]]);
        expect(await repository.upsertChildInteractions({ parentEventId: newParent, events: [{ event }] }))
            .toMatchObject({ insertedCount: 1 });

        verification.attest.mockClear();
        const reloaded = new DexiePostHistoryChildInteractionsRepository(db, () => 2000);
        const whereReloaded = vi.spyOn(db.postHistoryChildInteractions, "where");
        expect((await reloaded.getReactionInteractions(newParent)).map((row) => row.id)).toEqual([event.id]);
        expect(kindScans(whereReloaded)).toBe(0);
        expect(verification.attest).not.toHaveBeenCalled();
    });

    it("persists the checkpoint even when all cached kind-7 reactions are invalid and deleted", async () => {
        const { db, repository } = setup();
        const invalid = record(sign(7));
        await db.postHistoryChildInteractions.put(invalid);

        expect(await repository.getReactionInteractions(oldParent)).toEqual([]);
        expect(await eventRecords(db, "postHistoryChildInteractions").get(invalid.id)).toBeUndefined();
        expect(await db.legacyImportState.get(SAVED_REACTION_REPAIR_CHECKPOINT_ID)).toEqual({
            id: SAVED_REACTION_REPAIR_CHECKPOINT_ID,
            done: true,
            updatedAt: 1000,
        });

        verification.attest.mockClear();
        const reloaded = new DexiePostHistoryChildInteractionsRepository(db, () => 2000);
        const whereReloaded = vi.spyOn(db.postHistoryChildInteractions, "where");
        expect(await reloaded.getReactionInteractions(oldParent)).toEqual([]);
        expect(kindScans(whereReloaded)).toBe(0);
        expect(verification.attest).not.toHaveBeenCalled();
    });
});
