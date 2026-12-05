import { describe, expect, it, vi } from "vitest";

vi.mock("svelte", async (importOriginal) => ({
    ...await importOriginal<typeof import("svelte")>(),
    onDestroy: vi.fn(),
}));

import {
    loadChildInteractionRecordsByParent,
    purgeChildInteractionCache,
} from "../../lib/postHistoryChildInteractionCache";
import { RefCountedTargetRegistry } from "../../lib/refCountedTargetRegistry";
import type { PostHistoryChildInteractionRecord, PostHistoryRecord } from "../../lib/storage/ehagakiDb";
import { createPostHistoryThreadGraphHookHarness } from "../helpers/postHistoryThreadGraphHookHarness.svelte";

const PARENT_A = "1".repeat(64);
const PARENT_B = "2".repeat(64);
const REPLY_ID = "3".repeat(64);
const AUTHOR = "a".repeat(64);

function childRecord(eventId: string, parentEventId: string): PostHistoryChildInteractionRecord {
    return {
        id: eventId,
        eventId,
        parentEventId,
        authorPubkey: AUTHOR,
        kind: 1,
        content: "reply",
        tags: [["e", parentEventId, "", "reply"], ["p", AUTHOR]],
        createdAt: 200,
        relayUrls: [],
        discoveredAs: ["direct-reply"],
        rawEvent: null,
        fetchedAt: 1,
        updatedAt: 1,
        schemaVersion: 1,
    };
}

describe("purgeChildInteractionCache", () => {
    it("空・重複を除いて一括削除を 1 回だけ呼ぶ", async () => {
        const repository = {
            deleteChildInteractionByEventId: vi.fn(),
            deleteChildInteractionsByEventIds: vi.fn(async () => undefined),
        };
        await purgeChildInteractionCache(repository, ["x", "", "y", "x"]);
        expect(repository.deleteChildInteractionsByEventIds).toHaveBeenCalledExactlyOnceWith(["x", "y"]);
        expect(repository.deleteChildInteractionByEventId).not.toHaveBeenCalled();
    });

    it("一括削除がない repository では 1 件ずつ削除する", async () => {
        const repository = { deleteChildInteractionByEventId: vi.fn(async () => undefined) };
        await purgeChildInteractionCache(repository, new Set(["x", "y"]));
        expect(repository.deleteChildInteractionByEventId.mock.calls).toEqual([["x"], ["y"]]);
    });

    it("対象が空なら repository を呼ばない", async () => {
        const repository = {
            deleteChildInteractionByEventId: vi.fn(),
            deleteChildInteractionsByEventIds: vi.fn(),
        };
        await purgeChildInteractionCache(repository, ["", ""]);
        expect(repository.deleteChildInteractionsByEventIds).not.toHaveBeenCalled();
        expect(repository.deleteChildInteractionByEventId).not.toHaveBeenCalled();
    });
});

describe("loadChildInteractionRecordsByParent", () => {
    it("一括取得は 1 回で、要求外の親は捨て、記録のない親も空配列で返す", async () => {
        const getRecords = vi.fn();
        const getRecordsForParents = vi.fn(async () => [
            childRecord("r1", PARENT_A),
            childRecord("r2", "unrequested"),
            childRecord("r3", PARENT_A),
        ]);

        const grouped = await loadChildInteractionRecordsByParent(
            { getRecords, getRecordsForParents },
            [PARENT_A, PARENT_B],
        );

        expect(getRecordsForParents).toHaveBeenCalledOnce();
        expect(getRecords).not.toHaveBeenCalled();
        expect([...grouped.keys()]).toEqual([PARENT_A, PARENT_B]);
        expect(grouped.get(PARENT_A)!.map((record) => record.eventId)).toEqual(["r1", "r3"]);
        expect(grouped.get(PARENT_B)).toEqual([]);
    });

    it("一括取得がない loader では親ごとに取得し、method の this を保つ", async () => {
        const loader = {
            records: new Map([[PARENT_A, [childRecord("r1", PARENT_A)]]]),
            async getRecords(parentEventId: string) {
                return this.records.get(parentEventId) ?? [];
            },
        };

        const grouped = await loadChildInteractionRecordsByParent(loader, [PARENT_A, PARENT_B]);

        expect(grouped.get(PARENT_A)!.map((record) => record.eventId)).toEqual(["r1"]);
        expect(grouped.get(PARENT_B)).toEqual([]);
    });
});

describe("RefCountedTargetRegistry", () => {
    it("同じ target を複数 owner が共有しても集合の変化だけを報告する", () => {
        const registry = new RefCountedTargetRegistry<string>();
        expect(registry.register("card-1", "t1", "T1")).toBe(true);
        expect(registry.register("card-2", "t1", "T1")).toBe(false);
        expect(registry.size).toBe(1);

        expect(registry.unregister("card-1")).toBe(false);
        expect(registry.targets()).toEqual(["T1"]);
        expect(registry.unregister("card-2")).toBe(true);
        expect(registry.size).toBe(0);
    });

    it("同じ owner が同じ key で再登録しても参照数を増やさない", () => {
        const registry = new RefCountedTargetRegistry<string>();
        registry.register("card-1", "t1", "T1");
        expect(registry.register("card-1", "t1", "T1")).toBe(false);
        expect(registry.unregister("card-1")).toBe(true);
    });

    it("owner の target 切り替えは古い参照を解放する", () => {
        const registry = new RefCountedTargetRegistry<string>();
        registry.register("card-1", "t1", "T1");
        registry.register("card-2", "t2", "T2");

        // t1 is released (set changes) and t2 already exists.
        expect(registry.register("card-1", "t2", "T2")).toBe(true);
        expect(registry.targets()).toEqual(["T2"]);
        // t2 is still held by card-1 after card-2 leaves.
        expect(registry.unregister("card-2")).toBe(false);
        expect(registry.unregister("card-1")).toBe(true);
    });

    it("未登録 owner の解除は変化なし", () => {
        expect(new RefCountedTargetRegistry<string>().unregister("missing")).toBe(false);
    });
});

describe("thread graph: locally deleted cached replies", () => {
    function createPost(eventId: string): PostHistoryRecord {
        return {
            id: eventId,
            eventId,
            pubkeyHex: AUTHOR,
            kind: 1,
            content: "parent",
            tags: [],
            createdAt: 100,
            postedAt: 100_000,
            relayHints: [],
            acceptedRelays: [],
            fetchedRelays: [],
            media: [],
            rawEvent: null,
            updatedAt: 100_000,
            schemaVersion: 1,
        };
    }

    function createGraph(postHistoryRepositoryImpl: {
        getByEventId: ReturnType<typeof vi.fn>;
        getDeletedEventIds?: ReturnType<typeof vi.fn>;
    }) {
        const childInteractionsRepositoryImpl = {
            upsertChildInteractions: vi.fn().mockResolvedValue(undefined),
            deleteChildInteractionByEventId: vi.fn().mockResolvedValue(undefined),
        };
        const harness = createPostHistoryThreadGraphHookHarness({
            getShow: () => true,
            getPubkeyHex: () => AUTHOR,
            getRxNostr: () => undefined,
            getRelayConfig: () => null,
            directReplyRecordsAdapterImpl: {
                getDirectReplyRecords: vi.fn(async (parentEventId: string) =>
                    parentEventId === PARENT_A ? [childRecord(REPLY_ID, PARENT_A)] : []),
            },
            reactionRecordsAdapterImpl: {
                getReactionRecords: vi.fn().mockResolvedValue([]),
            },
            deletionRequestsRepositoryImpl: {
                getDeletedTargets: vi.fn().mockResolvedValue(new Map()),
                upsertValidDeletionRequests: vi.fn().mockResolvedValue(undefined),
            },
            childInteractionsRepositoryImpl,
            postHistoryRepositoryImpl: {
                markDeleted: vi.fn().mockResolvedValue(undefined),
                ...postHistoryRepositoryImpl,
            } as never,
            profileSyncCoordinator: {
                ensureProfile: vi.fn(() => null),
                subscribe: vi.fn(() => vi.fn()),
                reset: vi.fn(),
                dispose: vi.fn(),
            },
            relatedTargetResolver: {
                getScopeRevision: vi.fn(() => 0),
                getTargetSnapshot: vi.fn(() => null),
                ensureTarget: vi.fn().mockResolvedValue(null),
                invalidateScope: vi.fn(),
                reset: vi.fn(),
            } as never,
        });
        return { ...harness, childInteractionsRepositoryImpl };
    }

    it.each([
        [
            "一括判定",
            () => ({
                getByEventId: vi.fn(),
                getDeletedEventIds: vi.fn(async (ids: string[]) =>
                    new Set(ids.filter((id) => id === REPLY_ID))),
            }),
        ],
        [
            "1 件ずつの判定",
            () => ({
                getByEventId: vi.fn(async (id: string) =>
                    id === REPLY_ID ? { eventId: id, deletedAt: 1000 } : null),
            }),
        ],
    ])("%s でも削除済み返信を隠してキャッシュから消す", async (_label, createRepository) => {
        const repository = createRepository();
        const { graph, dispose, childInteractionsRepositoryImpl } = createGraph(repository);

        await graph.loadCachedChildInteractionStateForPosts([createPost(PARENT_A)]);

        await vi.waitFor(() => {
            expect(childInteractionsRepositoryImpl.deleteChildInteractionByEventId)
                .toHaveBeenCalledWith(REPLY_ID);
        });
        expect(graph.getAnchorState(createPost(PARENT_A)).repliesActionState.replyCount).toBe(0);
        if ("getDeletedEventIds" in repository) {
            expect(repository.getByEventId).not.toHaveBeenCalled();
        }
        dispose();
    });
});
