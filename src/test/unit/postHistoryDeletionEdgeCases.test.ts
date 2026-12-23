import { beforeEach, describe, expect, it, vi } from "vitest";
import {
    comparePostHistoryDeletionRequests,
    extractDeletionTargetEventIds,
    isPostHistoryDeletionTargetVerified,
    isSupportedPostHistoryDeletionTargetKind,
    isValidDeletionRequestForTarget,
    toPostHistoryDeletionRequestRecord,
    toPostHistoryDeletionState,
} from "../../lib/postHistoryDeletionUtils";
import { applyDeletedStateToPostHistoryRecords } from "../../lib/postHistoryListingDeletion";
import { reconcilePendingDeletionRequestsForRequestKeys } from "../../lib/postHistoryPendingDeletionRequestsReconcile";
import { buildPostHistoryReactionLifecycleRequestKey } from "../../lib/postHistoryReactionLifecycleTypes";
import { buildPostHistoryDirectReplyLifecycleRequestKey } from "../../lib/postHistoryDirectReplyLifecycleTypes";
import type { PostHistoryRecord } from "../../lib/storage/ehagakiDb";
import type { NostrEvent } from "../../lib/types";
import {
    clearPendingDeletionRequest,
    pendingDeletionRequestsState,
    replacePendingDeletionRequests,
    resetPendingDeletionRequests,
    setPendingDeletionRequest,
    updatePendingDeletionRequests,
} from "../../stores/postHistoryDeletionLifecycleStore.svelte";

const AUTHOR = "a".repeat(64);
const OTHER = "b".repeat(64);
const TARGET_ID = "1".repeat(64);
const OTHER_TARGET_ID = "2".repeat(64);
const DELETION_ID = "d".repeat(64);

function deletionEvent(overrides: Partial<NostrEvent> = {}): NostrEvent {
    return {
        id: DELETION_ID,
        pubkey: AUTHOR,
        kind: 5,
        content: "",
        tags: [["e", TARGET_ID], ["k", "1"]],
        created_at: 1_700_000_000,
        sig: "s".repeat(128),
        ...overrides,
    } as NostrEvent;
}

function postRecord(eventId: string, overrides: Partial<PostHistoryRecord> = {}): PostHistoryRecord {
    return {
        id: eventId,
        eventId,
        pubkeyHex: AUTHOR,
        kind: 1,
        content: "hello",
        tags: [],
        createdAt: 100,
        postedAt: 100,
        media: [],
        rawEvent: {},
        updatedAt: 100,
        schemaVersion: 2,
        ...overrides,
    } as PostHistoryRecord;
}

describe("postHistoryDeletionUtils edge cases", () => {
    it.each([
        ["null", null],
        ["undefined", undefined],
        ["kind:5 以外", { kind: 1, tags: [["e", TARGET_ID]] }],
    ])("%s の deletion event からは対象を取り出さない", (_name, event) => {
        expect(extractDeletionTargetEventIds(event as never)).toEqual([]);
    });

    it("e tag の重複・空値・非 e tag を除外し出現順を保つ", () => {
        expect(extractDeletionTargetEventIds({
            kind: 5,
            tags: [
                ["e", OTHER_TARGET_ID],
                ["e", ""],
                ["e"],
                ["a", `1:${AUTHOR}:x`],
                ["k", "1"],
                ["e", TARGET_ID],
                ["e", OTHER_TARGET_ID],
            ],
        })).toEqual([OTHER_TARGET_ID, TARGET_ID]);
    });

    it("e tag のない kind:5 は空配列", () => {
        expect(extractDeletionTargetEventIds({ kind: 5, tags: [] })).toEqual([]);
    });

    it("作者が異なる deletion request は対象に有効と扱わない", () => {
        expect(isValidDeletionRequestForTarget(
            deletionEvent({ pubkey: OTHER }),
            { id: TARGET_ID, pubkey: AUTHOR },
        )).toBe(false);
    });

    it("対象 id を含まない deletion request は無効", () => {
        expect(isValidDeletionRequestForTarget(
            deletionEvent(),
            { id: OTHER_TARGET_ID, pubkey: AUTHOR },
        )).toBe(false);
        expect(isValidDeletionRequestForTarget(deletionEvent(), null)).toBe(false);
    });

    it("無効な deletion request からは record を作らない", () => {
        expect(toPostHistoryDeletionRequestRecord({
            deletionEvent: deletionEvent({ pubkey: OTHER }),
            targetEvent: { id: TARGET_ID, pubkey: AUTHOR } as NostrEvent,
            fetchedAt: 1,
        })).toBeNull();
        expect(toPostHistoryDeletionRequestRecord({
            deletionEvent: deletionEvent({ id: "" }),
            targetEvent: { id: TARGET_ID, pubkey: AUTHOR } as NostrEvent,
            fetchedAt: 1,
        })).toBeNull();
    });

    it("record は秒単位の deletedAt と trim 済み reason、sanitize 済み relay を持つ", () => {
        const record = toPostHistoryDeletionRequestRecord({
            deletionEvent: deletionEvent({ content: "   " }),
            targetEvent: { id: TARGET_ID, pubkey: AUTHOR } as NostrEvent,
            relayUrls: ["wss://relay.example.com/", "wss://relay.example.com/", "not a url"],
            fetchedAt: 10,
        }, () => 20);

        expect(record).toMatchObject({
            id: `${AUTHOR}:${TARGET_ID}:${DELETION_ID}`,
            targetVerified: true,
            deletedAt: 1_700_000_000,
            reason: null,
            relayUrls: ["wss://relay.example.com/"],
            fetchedAt: 10,
            updatedAt: 20,
        });
        expect(toPostHistoryDeletionRequestRecord({
            deletionEvent: deletionEvent({ content: "  typo  " }),
            targetEvent: { id: TARGET_ID, pubkey: AUTHOR } as NostrEvent,
            fetchedAt: 10,
        })?.reason).toBe("typo");
    });

    it("record の rawEvent は入力 event と独立している", () => {
        const input = deletionEvent();
        const record = toPostHistoryDeletionRequestRecord({
            deletionEvent: input,
            targetEvent: { id: TARGET_ID, pubkey: AUTHOR } as NostrEvent,
            fetchedAt: 1,
        });
        input.tags[0]![1] = OTHER_TARGET_ID;
        expect((record?.rawEvent as NostrEvent).tags[0]![1]).toBe(TARGET_ID);
    });

    it("比較は deletedAt 昇順、同時刻は deletionEventId で決定的に並べる", () => {
        const records = [
            { deletedAt: 2, deletionEventId: "b" },
            { deletedAt: 1, deletionEventId: "z" },
            { deletedAt: 2, deletionEventId: "a" },
        ];
        expect(records.sort(comparePostHistoryDeletionRequests)).toEqual([
            { deletedAt: 1, deletionEventId: "z" },
            { deletedAt: 2, deletionEventId: "a" },
            { deletedAt: 2, deletionEventId: "b" },
        ]);
    });

    it("deletion state は秒をミリ秒に変換する (0 秒も保持)", () => {
        expect(toPostHistoryDeletionState({ deletedAt: 0, deletionEventId: "x" })).toEqual({
            deletedAt: 0,
            deletionEventId: "x",
        });
        expect(toPostHistoryDeletionState({ deletedAt: 12, deletionEventId: "x" }).deletedAt)
            .toBe(12_000);
    });

    it("targetVerified 未設定の旧 record は検証済み扱い、false のみ未検証", () => {
        expect(isPostHistoryDeletionTargetVerified({} as never)).toBe(true);
        expect(isPostHistoryDeletionTargetVerified({ targetVerified: true })).toBe(true);
        expect(isPostHistoryDeletionTargetVerified({ targetVerified: false })).toBe(false);
    });

    it.each([[1, true], [5, false], [36, true], [1068, true], [1111, true], [30023, false]])(
        "kind %i の対応可否は %s",
        (kind, expected) => {
            expect(isSupportedPostHistoryDeletionTargetKind(kind)).toBe(expected);
        },
    );
});

describe("applyDeletedStateToPostHistoryRecords", () => {
    it("空配列はそのまま返す", () => {
        const items: PostHistoryRecord[] = [];
        expect(applyDeletedStateToPostHistoryRecords(items, TARGET_ID, 1, "x")).toBe(items);
    });

    it("対象がない、または同じ削除状態なら同一参照を返して再描画を起こさない", () => {
        const items = [postRecord(TARGET_ID, { deletedAt: 1000, deletionEventId: "x" })];
        expect(applyDeletedStateToPostHistoryRecords(items, OTHER_TARGET_ID, 1, "y")).toBe(items);
        expect(applyDeletedStateToPostHistoryRecords(items, TARGET_ID, 1000, "x")).toBe(items);
    });

    it("対象だけを更新し、他の record と元配列は変更しない", () => {
        const other = postRecord(OTHER_TARGET_ID);
        const items = [postRecord(TARGET_ID), other];
        const next = applyDeletedStateToPostHistoryRecords(items, TARGET_ID, 5000, DELETION_ID);

        expect(next).not.toBe(items);
        expect(next[0]).toMatchObject({ deletedAt: 5000, deletionEventId: DELETION_ID });
        expect(next[1]).toBe(other);
        expect(items[0]!.deletedAt).toBeUndefined();
    });

    it("別の deletion event で再削除されたら新しい状態に置き換える", () => {
        const items = [postRecord(TARGET_ID, { deletedAt: 1000, deletionEventId: "old" })];
        const next = applyDeletedStateToPostHistoryRecords(items, TARGET_ID, 1000, "new");
        expect(next[0]!.deletionEventId).toBe("new");
    });
});

describe("postHistoryDeletionLifecycleStore", () => {
    beforeEach(() => {
        resetPendingDeletionRequests();
    });

    it("空の eventId は無視する", () => {
        setPendingDeletionRequest("", "pending");
        updatePendingDeletionRequests({ "": "failed" });
        clearPendingDeletionRequest("");
        expect(Object.keys(pendingDeletionRequestsState)).toEqual([]);
    });

    it("update は undefined のエントリを削除し他は保持する", () => {
        setPendingDeletionRequest("a", "pending");
        setPendingDeletionRequest("b", "processing");
        updatePendingDeletionRequests({ a: undefined, c: "failed" });
        expect({ ...pendingDeletionRequestsState }).toEqual({ b: "processing", c: "failed" });
    });

    it("replace は既存エントリを捨てて置き換える", () => {
        setPendingDeletionRequest("a", "pending");
        replacePendingDeletionRequests({ b: "failed", c: undefined });
        expect({ ...pendingDeletionRequestsState }).toEqual({ b: "failed" });
    });

    it("clear は存在しない id でも例外にならない", () => {
        expect(() => clearPendingDeletionRequest("missing")).not.toThrow();
    });
});

describe("reconcilePendingDeletionRequestsForRequestKeys mixed keys", () => {
    const PARENT_ID = "3".repeat(64);
    const REACTION_ID = "4".repeat(64);
    const REPLY_ID = "5".repeat(64);
    const REACTION_KEY = buildPostHistoryReactionLifecycleRequestKey(PARENT_ID, REACTION_ID);
    const REPLY_KEY = buildPostHistoryDirectReplyLifecycleRequestKey(PARENT_ID, REPLY_ID);

    beforeEach(() => {
        resetPendingDeletionRequests();
    });

    function emptyConsistency(): { verifyConsistency: ReturnType<typeof vi.fn> } {
        return {
            verifyConsistency: vi.fn(async () => ({
                deletedReactionEventIds: [],
                deletedReplyEventIds: [],
                correctedRequestKeys: [],
                resolvedRequestKeys: [],
                statePatches: [],
            })),
        };
    }

    it("DB に残る reaction の状態を reply 側の欠落で上書きせず、消えた reply だけ解除する", async () => {
        setPendingDeletionRequest(REACTION_ID, "pending");
        setPendingDeletionRequest(REPLY_ID, "processing");
        setPendingDeletionRequest("unrelated", "failed");

        const reactionRepository = {
            getForParentEventIds: vi.fn(),
            getMany: vi.fn(async () => [{
                requestKey: REACTION_KEY,
                parentEventId: PARENT_ID,
                reactionEventId: REACTION_ID,
                reactionAuthorPubkey: AUTHOR,
                kind: 7 as const,
                source: "inbound-realtime" as const,
                status: "failed" as const,
                attemptCount: 2,
                updatedAt: 100,
                schemaVersion: 1,
            }]),
            saveMany: vi.fn(async () => []),
            deleteMany: vi.fn(async () => undefined),
        };
        const replyRepository = {
            getForParentEventIds: vi.fn(),
            getMany: vi.fn(async () => []),
            saveMany: vi.fn(async () => []),
            deleteMany: vi.fn(async () => undefined),
        };

        await reconcilePendingDeletionRequestsForRequestKeys([REACTION_KEY, REPLY_KEY], {
            reactionDeletionStateRepository: reactionRepository,
            reactionDeletionConsistencyService: emptyConsistency() as never,
            directReplyDeletionStateRepository: replyRepository as never,
            directReplyDeletionConsistencyService: emptyConsistency() as never,
        });

        expect({ ...pendingDeletionRequestsState }).toEqual({
            [REACTION_ID]: "failed",
            unrelated: "failed",
        });
    });

    it("解析できない request key は無視する", async () => {
        setPendingDeletionRequest("kept", "pending");
        const repository = {
            getForParentEventIds: vi.fn(),
            getMany: vi.fn(async () => []),
            saveMany: vi.fn(async () => []),
            deleteMany: vi.fn(async () => undefined),
        };

        await reconcilePendingDeletionRequestsForRequestKeys(["broken-key", ""], {
            reactionDeletionStateRepository: repository,
            reactionDeletionConsistencyService: emptyConsistency() as never,
            directReplyDeletionStateRepository: repository as never,
            directReplyDeletionConsistencyService: emptyConsistency() as never,
        });

        expect({ ...pendingDeletionRequestsState }).toEqual({ kept: "pending" });
    });
});
