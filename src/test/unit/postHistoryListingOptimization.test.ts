import "fake-indexeddb/auto";
import Dexie from "dexie";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { RxNostr } from "rx-nostr";

vi.mock("../../lib/postHistoryRawEventVerification", () => ({
    RAW_EVENT_VERIFICATION_RULE_VERSION: 1,
    attestFullyVerifiedPostHistoryRawEvent: (event: unknown) => ({
        event,
        attestation: {},
    }),
    isCurrentPostHistoryRawEventAttestation: () => true,
}));

import { applyDeletedStateToPostHistoryRecords } from "../../lib/postHistoryListingDeletion";
import { POST_HISTORY_OLDER_BACKFILL_INITIAL_WINDOW_SECONDS } from "../../lib/postHistoryListingOlderBackfill";
import {
    createPostHistoryListingOlderBackfillController,
    type PostHistoryListingOlderBackfillControllerDeps,
    type PostHistoryListingOlderBackfillState,
} from "../../lib/postHistoryListingOlderBackfillController";
import { postHistoryRelayFetchService, type PostHistoryRelayFetchResult } from "../../lib/postHistoryRelayFetchService";
import { EHAGAKI_DB_NAME, EHagakiDB, type PostHistoryRecord } from "../../lib/storage/ehagakiDb";
import {
    comparePostHistoryTimelineOrder,
    DexiePostHistoryRepository,
    postHistoryRepository,
} from "../../lib/storage/postHistoryRepository";

const PUBKEY = "a".repeat(64);
const OTHER_PUBKEY = "b".repeat(64);
const BASE = 1_700_000_000;
const testDbNames = new Set<string>();

function createTestDb(): EHagakiDB {
    const name = `${EHAGAKI_DB_NAME}-opt-test-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    testDbNames.add(name);
    return new EHagakiDB(name, { migrateEvents: false });
}

function makeRecord(i: number, overrides: Partial<PostHistoryRecord> = {}): PostHistoryRecord {
    const id = i.toString(16).padStart(64, "0");
    const createdAt = overrides.createdAt ?? BASE - i;
    const postedAt = overrides.postedAt ?? createdAt * 1000;
    return {
        id,
        eventId: id,
        pubkeyHex: PUBKEY,
        kind: 1,
        content: `post-${i}`,
        tags: [],
        createdAt,
        postedAt,
        relayHints: [],
        acceptedRelays: [],
        media: [],
        rawEvent: {
            id,
            pubkey: overrides.pubkeyHex ?? PUBKEY,
            kind: overrides.kind ?? 1,
            content: `post-${i}`,
            tags: [],
            created_at: createdAt,
            sig: "c".repeat(128),
        },
        updatedAt: postedAt,
        schemaVersion: 2,
        ...overrides,
    };
}

async function seedRecords(db: EHagakiDB, records: PostHistoryRecord[]): Promise<void> {
    await db.transaction("rw", db.events, db.postHistory, async () => {
        await db.events.bulkPut(
            records.map((r) => ({
                id: r.eventId,
                rawEvent: r.rawEvent as any,
                verification: { status: "valid" as const, ruleVersion: 1 },
                relayUrls: r.fetchedRelays ?? [],
                receivedAt: r.postedAt,
                lastSeenAt: r.postedAt,
                relatedEventIds: [],
                ...(r.deletedAt !== undefined ? { deletedAt: r.deletedAt, deletionEventId: r.deletionEventId } : {}),
            })),
        );
        await db.postHistory.bulkPut(
            records.map(({
                rawEvent: _raw,
                content: _c,
                tags: _t,
                rawEventVerification: _v,
                fetchedRelays: _fr,
                repostTarget: _rt,
                ...proj
            }) => proj),
        );
    });
}

afterEach(async () => {
    vi.restoreAllMocks();
    for (const name of testDbNames) {
        await Dexie.delete(name);
    }
    testDbNames.clear();
});

describe("postHistoryListingOptimization", () => {
    describe("applyDeletedStateToPostHistoryRecords", () => {
        it("対象が存在しないまたは同じ削除状態なら元の配列参照をそのまま返す", () => {
            const deleted = makeRecord(1, { deletedAt: 500, deletionEventId: "del-1" });
            const intact = makeRecord(2);
            const items = [deleted, intact];

            expect(applyDeletedStateToPostHistoryRecords(items, "missing", 500, "del-x")).toBe(items);
            expect(applyDeletedStateToPostHistoryRecords(items, deleted.eventId, 500, "del-1")).toBe(items);

            const updated = applyDeletedStateToPostHistoryRecords(items, intact.eventId, 600, "del-2");
            expect(updated).not.toBe(items);
            expect(updated[0]).toBe(deleted);
            expect(updated[1]).toMatchObject({ eventId: intact.eventId, deletedAt: 600, deletionEventId: "del-2" });
            expect(intact.deletedAt).toBeUndefined();
        });
    });

    describe("DexiePostHistoryRepository adaptive queries & hydration", () => {
        beforeEach(async () => {
            // ensure clean state
        });

        it("out-of-order の postedAt と visibleUntil 境界を含むデータで全チャンク取得が timeline 順と厳密一致する", async () => {
            const db = createTestDb();
            await db.open();
            const repo = new DexiePostHistoryRepository(db, () => Date.now());

            // 120件: 先頭60件のうち一部は古い createdAt でも postedAt が新しい（ローカル再投稿・時刻ずれ）
            // 後半60件は visibleUntil より古い保存済み投稿（うち数件は postedAt が境界付近に混在）
            const visibleFloor = BASE - 59;
            const records: PostHistoryRecord[] = [];
            for (let i = 0; i < 120; i++) {
                const createdAt = BASE - i;
                let postedAt = createdAt * 1000;
                if (i === 5) postedAt = (BASE - 90) * 1000; // visible だが postedAt が古い
                if (i === 85) postedAt = (BASE - 10) * 1000; // saved だが postedAt が新しい
                records.push(makeRecord(i, { createdAt, postedAt }));
            }
            // サポート外 kind と他アカウントも混ぜる
            records.push(makeRecord(998, { kind: 36, createdAt: BASE - 2, postedAt: (BASE - 2) * 1000 }));
            records.push(makeRecord(999, { pubkeyHex: OTHER_PUBKEY, createdAt: BASE - 1, postedAt: (BASE - 1) * 1000 }));
            await seedRecords(db, records);

            const expectedSupported = records
                .filter((r) => r.pubkeyHex === PUBKEY && [1, 42, 1111].includes(r.kind))
                .sort(comparePostHistoryTimelineOrder);
            const expectedVisible = expectedSupported.filter((r) => r.createdAt >= visibleFloor);
            const expectedSparse = expectedSupported.filter((r) => r.createdAt < visibleFloor);

            const latest = await repo.getLatestVisibleChunk({ pubkeyHex: PUBKEY, visibleUntil: visibleFloor, limit: 15 });
            expect(latest.map((r) => r.eventId)).toEqual(expectedVisible.slice(0, 15).map((r) => r.eventId));

            // boundary older (0件になるケース: budget超過後に visible/remaining が正確であること)
            const lastVisible = expectedVisible[expectedVisible.length - 1]!;
            const afterBoundary = await repo.getOlderVisibleChunk({
                pubkeyHex: PUBKEY,
                visibleUntil: visibleFloor,
                cursor: lastVisible,
                limit: 10,
            });
            expect(afterBoundary).toEqual([]);

            // newer chunk (budget超過するケースを含む)
            const newer = await repo.getNewerVisibleChunk({
                pubkeyHex: PUBKEY,
                visibleUntil: visibleFloor,
                cursor: lastVisible,
                limit: 10,
            });
            expect(newer.map((r) => r.eventId)).toEqual(expectedVisible.slice(-11, -1).map((r) => r.eventId));

            // oldest visible chunk (visible が多い側 / saved が多い側の両方)
            const oldestVisible = await repo.getOldestVisibleChunk({
                pubkeyHex: PUBKEY,
                visibleUntil: visibleFloor,
                limit: 10,
            });
            expect(oldestVisible.map((r) => r.eventId)).toEqual(expectedVisible.slice(-10).map((r) => r.eventId));

            const oldestMostlyVisible = await repo.getOldestVisibleChunk({
                pubkeyHex: PUBKEY,
                visibleUntil: BASE - 110,
                limit: 10,
            });
            const expectedMostlyVisible = expectedSupported.filter((r) => r.createdAt >= BASE - 110);
            expect(oldestMostlyVisible.map((r) => r.eventId)).toEqual(
                expectedMostlyVisible.slice(-10).map((r) => r.eventId),
            );

            // date jump (80% 古い日付・予算超過)
            const jumpOld = await repo.getVisibleChunkFromCreatedAt({
                pubkeyHex: PUBKEY,
                visibleUntil: BASE - 119,
                createdAt: BASE - 100,
                limit: 10,
            });
            const expectedAnchorIdx = expectedSupported.findIndex((r) => r.createdAt <= BASE - 100);
            expect(jumpOld.map((r) => r.eventId)).toEqual(
                expectedSupported.slice(expectedAnchorIdx, expectedAnchorIdx + 10).map((r) => r.eventId),
            );

            // sparse latest / older / newer (saved が少ない側・予算超過)
            const sparseLatest = await repo.getSparseChunk({
                pubkeyHex: PUBKEY,
                visibleUntil: visibleFloor,
                direction: "latest",
                limit: 10,
            });
            expect(sparseLatest.map((r) => r.eventId)).toEqual(expectedSparse.slice(0, 10).map((r) => r.eventId));

            const sparseOlder = await repo.getSparseChunk({
                pubkeyHex: PUBKEY,
                visibleUntil: visibleFloor,
                direction: "older",
                cursor: sparseLatest[sparseLatest.length - 1]!,
                limit: 10,
            });
            expect(sparseOlder.map((r) => r.eventId)).toEqual(expectedSparse.slice(10, 20).map((r) => r.eventId));

            const sparseNewer = await repo.getSparseChunk({
                pubkeyHex: PUBKEY,
                visibleUntil: visibleFloor,
                direction: "newer",
                cursor: sparseOlder[0]!,
                limit: 10,
            });
            expect(sparseNewer.map((r) => r.eventId)).toEqual(expectedSparse.slice(0, 10).map((r) => r.eventId));

            await db.close();
        });

        it("getVisibleChunkAroundEventId は 1 回の events.bulkGet で hydrate し、getExistingEventIdsForPubkey は events.bulkGet を呼ばない", async () => {
            const db = createTestDb();
            await db.open();
            const repo = new DexiePostHistoryRepository(db, () => Date.now());
            const records = Array.from({ length: 40 }, (_, i) =>
                makeRecord(i, i === 20 ? { deletedAt: 12345, deletionEventId: "del-20" } : {}),
            );
            await seedRecords(db, records);

            const bulkGetSpy = vi.spyOn(db.events, "bulkGet");

            const around = await repo.getVisibleChunkAroundEventId({
                pubkeyHex: PUBKEY,
                visibleUntil: null,
                eventId: records[20]!.eventId,
                limit: 15,
                keepAbove: 5,
            });
            expect(around).toHaveLength(15);
            expect(around[5]?.deletedAt).toBe(12345);
            expect(around[5]?.content).toBe("post-20");
            expect(bulkGetSpy).toHaveBeenCalledTimes(1);

            bulkGetSpy.mockClear();
            const existing = await repo.getExistingEventIdsForPubkey({
                pubkeyHex: PUBKEY,
                eventIds: [records[0]!.eventId, records[1]!.eventId, "missing"],
            });
            expect(existing).toEqual([records[0]!.eventId, records[1]!.eventId]);
            expect(bulkGetSpy).not.toHaveBeenCalled();

            await db.close();
        });
    });

    describe("createPostHistoryListingOlderBackfillController multi-attempt retry optimization", () => {
        it("2回目以降の空リトライで floor が不変なら countVisibleForPubkey の再取得と重複 refresh を省略する", async () => {
            let floor = BASE - 100;
            let fetchNum = 0;
            const countVisibleSpy = vi
                .spyOn(postHistoryRepository, "countVisibleForPubkey")
                .mockResolvedValue(50);
            const upsertSpy = vi
                .spyOn(postHistoryRepository, "upsertFetchedEvents")
                .mockResolvedValue({
                    insertedCount: 0,
                    updatedCount: 0,
                    unchangedCount: 0,
                    appliedDeletionCount: 0,
                    applied: true,
                });
            const fetchSpy = vi
                .spyOn(postHistoryRelayFetchService, "fetchLatest")
                .mockImplementation((_rx, input) => {
                    fetchNum += 1;
                    return {
                        cancel: vi.fn(),
                        promise: Promise.resolve({
                            status: "success",
                            events: [],
                            fetchedAt: Date.now(),
                            nextUntil: null,
                            hasMore: false,
                            relayUrls: [],
                            observedRelayUrls: [],
                            rawCount: 0,
                            uniqueCount: 0,
                            duplicateCount: 0,
                            perRelayCounts: [],
                            oldestCreatedAt: null,
                            newestCreatedAt: null,
                            requestedRelayUrls: [],
                            eventRelayUrls: [],
                            eoseRelayUrls: [],
                            closedRelayUrls: [],
                            errorRelayUrls: [],
                            downRelayUrls: [],
                            completedByRxNostr: true,
                            completedByLocalTimeout: false,
                            hasAnyRelayResponse: true,
                            allRelaysFailed: false,
                            relayFetchCoverage: [
                                {
                                    relayUrl: "wss://relay.example.com/",
                                    ranges: [{ since: input.since ?? 0, until: input.until ?? BASE }],
                                },
                            ],
                        } as unknown as PostHistoryRelayFetchResult),
                    };
                });

            const mutableState = {
                listingMode: "contiguous" as const,
                loadedPosts: [makeRecord(0)],
                visibleUntil: floor,
                hasJumpCacheAnchors: false,
                searchQuery: "",
                searchPage: 1,
                sparseSource: null,
                hasOlderLocal: false,
                latestOlderBackfillUiResult: null,
                nextUntil: floor as number | null,
                hasMoreRemote: true,
            };
            const state: PostHistoryListingOlderBackfillState = mutableState;
            let fetchSlotValue: any = null;
            const refreshTimelineAvailability = vi.fn(async () => undefined);
            const refreshSavedPostsOutsideVisibleRange = vi.fn(async () => undefined);

            const deps: PostHistoryListingOlderBackfillControllerDeps = {
                state,
                olderBackfillSearch: {
                    windowSeconds: POST_HISTORY_OLDER_BACKFILL_INITIAL_WINDOW_SECONDS,
                    nextUntil: null,
                    consecutiveEmptyCount: 0,
                    lastRange: null,
                    continuationSince: null,
                    exhausted: false,
                },
                pageSize: 50,
                maxVisiblePosts: 150,
                getRelayConfig: () => null,
                createAuthoredScope: async () => ({
                    ownerPubkeyHex: PUBKEY,
                    kindsKey: "1,42,1111",
                    expectedRevision: 0,
                    isActive: () => true,
                }),
                fetchSlot: {
                    get: () => fetchSlotValue,
                    set: (t) => {
                        fetchSlotValue = t;
                    },
                },
                coverage: {
                    readExternalVisibleUntil: async () => floor,
                    readExternalContinuity: async () => [{ since: floor, until: BASE }],
                    updateVisibleUntilFromFetch: async () => {
                        // 1回目のみ floor が動き、2回目は floor が変わらず停止する
                        if (fetchNum === 1) {
                            floor -= 50_000;
                        }
                        mutableState.visibleUntil = floor;
                        return floor;
                    },
                    hasLocalBrowsingRanges: () => false,
                    isSparseListingContext: () => false,
                    getVisibleOldestCreatedAt: () => BASE - 1,
                },
                contiguousProgress: {
                    clear: vi.fn(),
                    reconcileAfterDatabaseChange: vi.fn(async () => false),
                },
                reveal: {
                    getLoadRequestId: () => 1,
                    commitViewport: async (apply) => apply(),
                    loadOlderVisiblePosts: vi.fn(async () => false),
                    loadOlderSavedPosts: vi.fn(async () => false),
                    loadOlderSparsePosts: vi.fn(async () => false),
                    rebuildSearchResultsThroughPage: vi.fn(async () => undefined),
                    refreshTotalCount: vi.fn(),
                    refreshTimelineAvailability,
                    refreshSavedPostsOutsideVisibleRange,
                },
            };

            const controller = createPostHistoryListingOlderBackfillController(deps);
            await controller.fetchOlderFromRelaysForRequest(
                PUBKEY,
                {} as RxNostr,
                1,
                () => true,
                {},
                vi.fn(),
            );

            // 2試行で previousCount(2回目) が再利用され、計 3 回 (1回目 prev/next + 2回目 next) に減る
            expect(state.latestOlderBackfillUiResult?.attemptIndex).toBe(2);
            expect(countVisibleSpy).toHaveBeenCalledTimes(3);
            // 2回目は floor 不変 & 0件なので重複 refresh をスキップする
            expect(refreshSavedPostsOutsideVisibleRange).toHaveBeenCalledTimes(1);
            expect(refreshTimelineAvailability).toHaveBeenCalledTimes(1);

            void upsertSpy;
            void fetchSpy;
        });
    });
});
