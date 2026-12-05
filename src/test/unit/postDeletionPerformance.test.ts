import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render } from "@testing-library/svelte";
import { flushSync } from "svelte";
import Dexie from "dexie";
import { finalizeEvent, generateSecretKey, getPublicKey, nip19 } from "nostr-tools";

const verifyCounter = vi.hoisted(() => ({ count: 0 }));
vi.mock("nostr-tools", async (importOriginal) => {
    const actual = await importOriginal<typeof import("nostr-tools")>();
    return {
        ...actual,
        verifyEvent: (...args: Parameters<typeof actual.verifyEvent>) => {
            verifyCounter.count += 1;
            return actual.verifyEvent(...args);
        },
    };
});

import PostDeletionReactivityHarness from "./fixtures/PostDeletionReactivityHarness.svelte";
import { EHAGAKI_DB_NAME, EHagakiDB } from "../../lib/storage/ehagakiDb";
import { DexiePostHistoryDeletionRequestsRepository } from "../../lib/storage/postHistoryDeletionRequestsRepository";
import { DexiePostHistoryChildInteractionsRepository } from "../../lib/storage/postHistoryChildInteractionsRepository";
import { DexiePostHistoryRepository } from "../../lib/storage/postHistoryRepository";
import { eventRecords } from "../../lib/storage/eventRepository";
import {
    RelationDeletionCleanup,
    RelationDeletionConsistency,
} from "../../lib/postHistoryRelationDeletionLifecycle";
import { reconcilePendingDeletionRequestsForRequestKeys } from "../../lib/postHistoryPendingDeletionRequestsReconcile";
import { buildPostHistoryReactionLifecycleRequestKey } from "../../lib/postHistoryReactionLifecycleTypes";
import { buildPostHistoryDirectReplyLifecycleRequestKey } from "../../lib/postHistoryDirectReplyLifecycleTypes";
import {
    pendingDeletionRequestsState,
    replacePendingDeletionRequests,
    resetPendingDeletionRequests,
    updatePendingDeletionRequests,
} from "../../stores/postHistoryDeletionLifecycleStore.svelte";
import { PostDeletionService, postDeletionService } from "../../lib/postDeletionService";
import type { PostHistoryRecord } from "../../lib/storage/ehagakiDb";
import type { NostrEvent } from "../../lib/types";

const dbs: EHagakiDB[] = [];
function openTestDb(): EHagakiDB {
    const db = new EHagakiDB(
        `${EHAGAKI_DB_NAME}-perf-test-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        { migrateEvents: false },
    );
    dbs.push(db);
    return db;
}

function createSigned(
    secretKey: Uint8Array,
    kind: number,
    content: string,
    tags: string[][] = [],
    createdAt = 1_700_000_000,
): NostrEvent {
    return finalizeEvent({ kind, content, tags, created_at: createdAt }, secretKey) as unknown as NostrEvent;
}

function hexId(prefix: string, index: number): string {
    return `${prefix}${index.toString(16).padStart(64 - prefix.length, "0")}`;
}

afterEach(async () => {
    cleanup();
    resetPendingDeletionRequests();
    vi.restoreAllMocks();
    while (dbs.length > 0) {
        const db = dbs.pop()!;
        const name = db.name;
        db.close();
        await Dexie.delete(name);
    }
});

describe("post deletion performance optimizations", () => {
    it("getDeletedTargets skips db.events hydration and deduplicates target keys", async () => {
        const db = openTestDb();
        const repo = new DexiePostHistoryDeletionRequestsRepository(db, () => 1000);
        const key = generateSecretKey();
        const pubkey = getPublicKey(key);
        const target = createSigned(key, 1, "post");
        const deletion = createSigned(key, 5, "", [["e", target.id], ["k", "1"]], 1_700_000_100);

        await repo.upsertValidDeletionRequests({
            targetEvents: [target],
            deletionEvents: [{ event: deletion }],
            fetchedAt: 1000,
        });

        const eventsBulkGetSpy = vi.spyOn(db.events, "bulkGet");
        const anyOfArgs: unknown[] = [];
        const origWhere = db.postHistoryDeletionRequests.where.bind(db.postHistoryDeletionRequests);
        const whereSpy = vi.spyOn(db.postHistoryDeletionRequests, "where");
        whereSpy.mockImplementation(((index: string) => {
            const clause = origWhere(index);
            const origAnyOf = clause.anyOf.bind(clause);
            clause.anyOf = ((keys: unknown[]) => {
                anyOfArgs.push(keys);
                return origAnyOf(keys as never);
            }) as typeof clause.anyOf;
            return clause;
        }) as typeof db.postHistoryDeletionRequests.where);

        const result = await repo.getDeletedTargets([
            { targetAuthorPubkey: pubkey, targetEventId: target.id },
            { targetAuthorPubkey: pubkey, targetEventId: target.id },
            { targetAuthorPubkey: "", targetEventId: target.id },
        ]);

        expect(result.get(pubkey)?.has(target.id)).toBe(true);
        expect(eventsBulkGetSpy).not.toHaveBeenCalled();
        expect(anyOfArgs).toEqual([[[pubkey, target.id]]]);
    });

    it("upsertValidDeletionRequests skips bulkPut when records are unchanged", async () => {
        const db = openTestDb();
        const repo = new DexiePostHistoryDeletionRequestsRepository(db, () => 1000);
        const key = generateSecretKey();
        const target = createSigned(key, 1, "post");
        const deletion = createSigned(key, 5, "", [["e", target.id], ["k", "1"]], 1_700_000_100);

        const first = await repo.upsertValidDeletionRequests({
            targetEvents: [target],
            deletionEvents: [{ event: deletion, relayUrls: ["wss://relay.example.com/"] }],
            fetchedAt: 1000,
        });
        expect(first.insertedCount).toBe(1);

        const bulkPutSpy = vi.spyOn(db.postHistoryDeletionRequests, "bulkPut");
        const eventsBulkPutSpy = vi.spyOn(db.events, "bulkPut");
        const second = await repo.upsertValidDeletionRequests({
            targetEvents: [target],
            deletionEvents: [{ event: deletion, relayUrls: ["wss://relay.example.com/"] }],
            fetchedAt: 2000,
        });

        expect(second).toEqual({
            insertedCount: 0,
            updatedCount: 0,
            unchangedCount: 1,
            ignoredCount: 0,
        });
        expect(bulkPutSpy).not.toHaveBeenCalled();
        expect(eventsBulkPutSpy).not.toHaveBeenCalled();
    });

    it("upsertImportedDeletionEvents batches deletion queries and postHistory updates", async () => {
        const db = openTestDb();
        const postRepo = new DexiePostHistoryRepository(db, () => 1000);
        const deletionRepo = new DexiePostHistoryDeletionRequestsRepository(db, () => 1000);
        const key = generateSecretKey();
        const pubkey = getPublicKey(key);

        const deletionEvents: Array<{ event: NostrEvent }> = [];
        for (let i = 0; i < 10; i++) {
            const ev = createSigned(key, 1, `post-${i}`, [], 1_700_000_000 + i);
            await postRepo.putPostedEvent({ event: ev });
            const del = createSigned(key, 5, "", [["e", ev.id], ["k", "1"]], 1_700_001_000 + i);
            deletionEvents.push({ event: del });
        }

        const whereSpy = vi.spyOn(db.postHistoryDeletionRequests, "where");
        const postBulkPutSpy = vi.spyOn(db.postHistory, "bulkPut");
        const postPutSpy = vi.spyOn(db.postHistory, "put");

        const result = await deletionRepo.upsertImportedDeletionEvents({
            ownerPubkeyHex: pubkey,
            deletionEvents,
            fetchedAt: 2000,
        });

        expect(result.appliedDeletionCount).toBe(10);
        expect(whereSpy).toHaveBeenCalledTimes(1);
        expect(postBulkPutSpy).toHaveBeenCalledTimes(1);
        expect(postPutSpy).not.toHaveBeenCalled();
    });

    it("saveLocalDeletion avoids redundant payload reads and skips target verification when stored in postHistory", async () => {
        const db = openTestDb();
        const postRepo = new DexiePostHistoryRepository(db, () => 1000);
        const deletionRepo = new DexiePostHistoryDeletionRequestsRepository(db, () => 1000);
        const key = generateSecretKey();
        const payload = createSigned(key, 36, "secret-body", [["k", "1"]], 1_700_000_000);
        const structure = createSigned(
            key,
            1,
            "",
            [["content-warning"], ["c", payload.id, "wss://payload.example.com/"]],
            1_700_000_001,
        );
        await postRepo.putPostedEvent({ event: structure });
        await eventRecords(db, "sensitivePayloads").put({
            id: payload.id,
            pubkeyHex: payload.pubkey,
            structureKind: 1,
            createdAt: payload.created_at,
            rawEvent: payload,
            acceptedRelays: [],
            fetchedRelays: [],
            relayHints: [],
            updatedAt: 1000,
            schemaVersion: 1,
        });

        const deletion = createSigned(
            key,
            5,
            "",
            [["e", structure.id], ["k", "1"], ["e", payload.id], ["k", "36"]],
            1_700_000_100,
        );
        const payloadGetSpy = vi.spyOn(db.sensitivePayloads, "get");
        const deletionBulkPutSpy = vi.spyOn(db.postHistoryDeletionRequests, "bulkPut");

        await deletionRepo.saveLocalDeletion({
            targetEvent: structure,
            targetEventIds: [structure.id, payload.id],
            deletionEvent: deletion,
            deletedAt: 5000,
        });

        // One get for payload link verification, reused when marking sensitivePayloads deleted
        expect(payloadGetSpy).toHaveBeenCalledTimes(1);
        expect(deletionBulkPutSpy).toHaveBeenCalledTimes(1);
        await expect(eventRecords(db, "sensitivePayloads").get(payload.id)).resolves.toMatchObject({
            deletedAt: 5000,
            deletionEventId: deletion.id,
        });
    });

    it("DexiePostHistoryChildInteractionsRepository supports bulk delete by eventIds and by parents", async () => {
        const db = openTestDb();
        const repo = new DexiePostHistoryChildInteractionsRepository(db, () => 1000);
        const key = generateSecretKey();
        const parent1 = hexId("1", 1);
        const parent2 = hexId("1", 2);
        const r1 = createSigned(key, 7, "+", [["e", parent1]], 100);
        const r2 = createSigned(key, 7, "+", [["e", parent2]], 101);
        const r3 = createSigned(key, 1, "keep", [["e", parent2, "", "reply"]], 102);

        await repo.upsertChildInteractions({ parentEventId: parent1, events: [{ event: r1 }] });
        await repo.upsertChildInteractions({ parentEventId: parent2, events: [{ event: r2 }, { event: r3 }] });

        await repo.deleteChildInteractionsByEventIds([r1.id, r2.id, "", r1.id]);
        expect(await db.postHistoryChildInteractions.count()).toBe(1);

        await repo.deleteChildInteractionsForParents([parent1, parent2, parent2]);
        expect(await db.postHistoryChildInteractions.count()).toBe(0);
    });

    it("DexiePostHistoryRepository.getDeletedEventIds resolves deleted posts in bulk across metadata and events", async () => {
        const db = openTestDb();
        const repo = new DexiePostHistoryRepository(db, () => 1000);
        const key = generateSecretKey();
        const deletedInMeta = createSigned(key, 1, "deleted-meta", [], 100);
        const deletedInEvents = createSigned(key, 1, "deleted-events", [], 101);
        const activePost = createSigned(key, 1, "active", [], 102);

        await repo.putPostedEvent({ event: deletedInMeta });
        await repo.putPostedEvent({ event: deletedInEvents });
        await repo.putPostedEvent({ event: activePost });
        await repo.markDeleted(deletedInMeta.id, "d".repeat(64), 2000);
        await db.events.update(deletedInEvents.id, { deletedAt: 3000, deletionEventId: "e".repeat(64) });

        const postBulkGetSpy = vi.spyOn(db.postHistory, "bulkGet");
        const deletedIds = await repo.getDeletedEventIds([
            deletedInMeta.id,
            deletedInEvents.id,
            activePost.id,
            hexId("f", 99),
            deletedInMeta.id,
        ]);

        expect(postBulkGetSpy).toHaveBeenCalledTimes(1);
        expect(deletedIds).toEqual(new Set([deletedInMeta.id, deletedInEvents.id]));
        await expect(repo.getDeletedEventIds([])).resolves.toEqual(new Set());
    });

    it("RelationDeletionCleanup and RelationDeletionConsistency batch parent reads and cache purges when supported", async () => {
        const parent1 = hexId("1", 1);
        const parent2 = hexId("1", 2);
        const child1 = hexId("2", 1);
        const child2 = hexId("2", 2);
        const author = "a".repeat(64);

        const records = [
            { eventId: child1, parentEventId: parent1, authorPubkey: author, kind: 7, tags: [], content: "+", createdAt: 10, relayUrls: [] },
            { eventId: child2, parentEventId: parent2, authorPubkey: author, kind: 7, tags: [], content: "+", createdAt: 11, relayUrls: [] },
        ] as any[];

        const getRecords = vi.fn();
        const getRecordsForParents = vi.fn(async () => records);
        const deleteChildInteractionByEventId = vi.fn();
        const deleteChildInteractionsByEventIds = vi.fn(async () => undefined);

        const cleanupService = new RelationDeletionCleanup({
            getRecords,
            getRecordsForParents,
            deletionFetchService: { fetchDeletionRequests: vi.fn() },
            deletionRequestsRepository: {
                getDeletedTargets: vi.fn(async () => new Map([[author, new Set([child1, child2])]])),
                upsertValidDeletionRequests: vi.fn(),
            },
            childInteractionsRepository: {
                deleteChildInteractionByEventId,
                deleteChildInteractionsByEventIds,
            },
        });

        const cleanupResult = await cleanupService.cleanup({} as any, {
            parentEventIds: [parent1, parent2],
        });
        expect(cleanupResult.deletedEventIds).toEqual([child1, child2]);
        expect(getRecordsForParents).toHaveBeenCalledTimes(1);
        expect(getRecords).not.toHaveBeenCalled();
        expect(deleteChildInteractionsByEventIds).toHaveBeenCalledWith([child1, child2]);
        expect(deleteChildInteractionByEventId).not.toHaveBeenCalled();

        getRecordsForParents.mockClear();
        deleteChildInteractionsByEventIds.mockClear();

        const consistency = new RelationDeletionConsistency({
            getRecords,
            getRecordsForParents,
            toTarget: (c: any) => ({
                requestKey: c.requestKey,
                parentEventId: c.parentEventId,
                targetEventId: c.targetEventId,
                targetAuthorPubkey: author,
            }),
            hasInFlightRequest: () => false,
            buildFailedStatePatch: (c: any) => c,
            deletionRequestsRepository: {
                getDeletedTargets: vi.fn(async () => new Map([[author, new Set([child1, child2])]])),
            },
            childInteractionsRepository: {
                deleteChildInteractionByEventId,
                deleteChildInteractionsByEventIds,
            },
        });

        const consistencyResult = await consistency.verifyConsistency({
            candidates: [
                { requestKey: `${parent1}:${child1}:7`, parentEventId: parent1, targetEventId: child1 },
                { requestKey: `${parent2}:${child2}:7`, parentEventId: parent2, targetEventId: child2 },
            ],
            statesByRequestKey: new Map([
                [`${parent1}:${child1}:7`, { source: "listing-current-view", status: "processing", attemptCount: 1 }],
                [`${parent2}:${child2}:7`, { source: "listing-current-view", status: "processing", attemptCount: 1 }],
            ]),
        });
        expect(consistencyResult.deletedEventIds).toEqual([child1, child2]);
        expect(getRecordsForParents).toHaveBeenCalledTimes(1);
        expect(getRecords).not.toHaveBeenCalled();
        expect(deleteChildInteractionsByEventIds).toHaveBeenCalledWith([child1, child2]);
        expect(deleteChildInteractionByEventId).not.toHaveBeenCalled();
    });

    it("reconcilePendingDeletionRequestsForRequestKeys partitions keys to avoid querying unrelated repositories", async () => {
        const parentId = hexId("1", 1);
        const reactionId = hexId("2", 1);
        const reactionKey = buildPostHistoryReactionLifecycleRequestKey(parentId, reactionId);

        const reactionRepo = {
            getForParentEventIds: vi.fn(),
            getMany: vi.fn(async () => []),
            saveMany: vi.fn(),
            deleteMany: vi.fn(),
        };
        const replyRepo = {
            getForParentEventIds: vi.fn(),
            getMany: vi.fn(async () => []),
            saveMany: vi.fn(),
            deleteMany: vi.fn(),
        };
        const emptyConsistency = {
            verifyConsistency: vi.fn(async () => ({
                deletedReactionEventIds: [],
                deletedReplyEventIds: [],
                correctedRequestKeys: [],
                resolvedRequestKeys: [],
                statePatches: [],
            })),
        };

        await reconcilePendingDeletionRequestsForRequestKeys([reactionKey], {
            reactionDeletionStateRepository: reactionRepo,
            reactionDeletionConsistencyService: emptyConsistency as never,
            directReplyDeletionStateRepository: replyRepo as never,
            directReplyDeletionConsistencyService: emptyConsistency as never,
        });

        expect(reactionRepo.getMany).toHaveBeenCalledWith([reactionKey]);
        expect(replyRepo.getMany).not.toHaveBeenCalled();

        const replyKey = buildPostHistoryDirectReplyLifecycleRequestKey(parentId, hexId("3", 1), 1);
        reactionRepo.getMany.mockClear();
        await reconcilePendingDeletionRequestsForRequestKeys([replyKey], {
            reactionDeletionStateRepository: reactionRepo,
            reactionDeletionConsistencyService: emptyConsistency as never,
            directReplyDeletionStateRepository: replyRepo as never,
            directReplyDeletionConsistencyService: emptyConsistency as never,
        });

        expect(replyRepo.getMany).toHaveBeenCalledWith([replyKey]);
        expect(reactionRepo.getMany).not.toHaveBeenCalled();
    });

    it("PostDeletionService skips pre-send verification for ordinary posts and verifies at most once", async () => {
        const db = openTestDb();
        const postRepo = new DexiePostHistoryRepository(db, () => 1000);
        const deletionRepo = new DexiePostHistoryDeletionRequestsRepository(db, () => 1000);
        const key = generateSecretKey();
        const pubkey = getPublicKey(key);
        const event = createSigned(key, 1, "ordinary post");
        await postRepo.putPostedEvent({ event, acceptedRelays: ["wss://write.example.com/"] });
        const stored = (await postRepo.getByEventId(event.id))!;

        let verifyCountDuringSend = 0;
        const service = new PostDeletionService({
            authStateStore: {
                value: {
                    type: "nsec",
                    isAuthenticated: true,
                    pubkey,
                    npub: "npub",
                    nprofile: "nprofile",
                    isValid: true,
                    isInitialized: true,
                    isExtensionLogin: false,
                },
            },
            keyManager: {
                getFromStore: () => nip19.nsecEncode(key),
                loadFromStorage: () => null,
                isWindowNostrAvailable: () => false,
            },
            seckeySignerFn: () => ({ signEvent: async (tpl) => finalizeEvent(tpl, key) }),
            writeRelaysStore: { value: ["wss://write.example.com/"] },
            postHistoryDeletionRequestsRepository: deletionRepo,
            eventSenderFactory: () => ({
                sendEvent: async (ev) => {
                    verifyCountDuringSend = verifyCounter.count;
                    return { success: true, eventId: ev.id, acceptedRelays: ["wss://write.example.com/"] };
                },
            }),
            now: () => 5000,
        });

        verifyCounter.count = 0;
        const result = await service.requestDeletion({ post: stored, rxNostr: {} as any });

        expect(result.success).toBe(true);
        // Only validateSignedEventResult (1) + attestFullyVerifiedPostHistoryRawEvent(signedEvent) (1) before sendEvent;
        // plus 1 post-send target verification for saveLocalDeletion = 3 total (down from 7).
        expect(verifyCountDuringSend).toBe(2);
        expect(verifyCounter.count).toBe(3);
    });

    it("keyed reactivity: updating 1 item only re-evaluates its own watcher and no-op store replace triggers 0", async () => {
        const ids = Array.from({ length: 40 }, (_, i) => hexId("a", i));
        const initialEntries = Object.fromEntries(ids.map((id) => [id, "failed" as const]));
        replacePendingDeletionRequests(initialEntries);

        let api!: any;
        render(PostDeletionReactivityHarness, { props: { ids, onReady: (v) => { api = v; } } });
        flushSync();

        api.resetNotificationEvalCount();
        api.resetOperationsEvalCount();
        api.resetPendingStoreEvalCount();

        // 1) Notification deleted keyed update: 1 out of 40 watchers re-evaluates
        flushSync(() => {
            api.interactions.deleted(ids[0]!);
        });
        expect(api.getNotificationEvalCount()).toBe(1);

        // 2) No-op pendingDeletionRequestsState replace/update: 0 watchers re-evaluate
        flushSync(() => {
            replacePendingDeletionRequests(initialEntries);
            updatePendingDeletionRequests(initialEntries);
        });
        expect(api.getPendingStoreEvalCount()).toBe(0);

        // 3) usePostEventOperations pending start + finish: 2 evaluations (start + finish) for 1 out of 40 watchers
        let release!: (v: any) => void;
        const reqSpy = vi.spyOn(postDeletionService, "requestDeletion").mockImplementation(
            () => new Promise((resolve) => { release = resolve; }),
        );
        let opPromise!: Promise<any>;
        flushSync(() => {
            opPromise = api.operations.deletePost({ eventId: ids[0]!, pubkeyHex: "a".repeat(64), kind: 1 } as PostHistoryRecord);
        });
        expect(api.getOperationsEvalCount()).toBe(1);
        release({ success: true });
        await opPromise;
        flushSync();
        expect(api.getOperationsEvalCount()).toBe(2);
        reqSpy.mockRestore();
    });
});
