import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/svelte";
import {
    PUBKEY_HEX,
    cleanupPostHistoryDialogHarness,
    createRecord,
    relayCoverageRepositoryMock,
    repositoryMock,
    resetPostHistoryDialogHarness,
} from "./postHistoryDialogTestHarness";
import PostHistoryListingHookHarness from "./fixtures/PostHistoryListingHookHarness.svelte";
import {
    readPersistedPostHistoryListingSnapshotForPubkey,
    type usePostHistoryListing,
} from "../../lib/hooks/usePostHistoryListing.svelte";

describe("usePostHistoryListing Step 2 optimizations", () => {
    beforeEach(() => {
        resetPostHistoryDialogHarness();
    });

    afterEach(() => {
        delete (repositoryMock as Record<string, unknown>).getByEventIdsForPubkey;
        cleanupPostHistoryDialogHarness();
    });

    it("初回読み込み中にリレー設定が変わっても読み直して投稿を表示する", async () => {
        const posts = [createRecord({ eventId: "e".repeat(64), content: "post after relay change" })];
        let finishFirstRead!: () => void;
        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk
            .mockImplementationOnce(() => new Promise((resolve) => {
                finishFirstRead = () => resolve(posts);
            }))
            .mockResolvedValue(posts);

        let history!: ReturnType<typeof usePostHistoryListing>;
        const props = {
            show: true,
            pubkeyHex: PUBKEY_HEX,
            onReady: (value: ReturnType<typeof usePostHistoryListing>) => {
                history = value;
            },
        };
        const view = render(PostHistoryListingHookHarness, { props });
        await waitFor(() => {
            expect(repositoryMock.getLatestVisibleChunk).toHaveBeenCalledTimes(1);
        });

        await view.rerender({
            ...props,
            relayConfig: { "wss://relay.example.com/": { read: true, write: true } },
        });
        finishFirstRead();

        await screen.findByText("post after relay change");
        await waitFor(() => {
            expect(history.initialLocalLoadStatus).toBe("ready");
        });
        expect(repositoryMock.getLatestVisibleChunk).toHaveBeenCalledTimes(2);

        view.unmount();
    });

    it("内容が変わらない再読込では loadedPosts のレコード参照を維持し余分な更新を行わない", async () => {
        const makeRecords = () => [
            createRecord({
                eventId: "a".repeat(64),
                content: "post 1",
                createdAt: 1_700_000_002,
                postedAt: 1_700_000_002_000,
            }),
            createRecord({
                eventId: "b".repeat(64),
                content: "post 2",
                createdAt: 1_700_000_001,
                postedAt: 1_700_000_001_000,
            }),
        ];

        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.getLatestVisibleChunk
            .mockResolvedValueOnce(makeRecords())
            .mockResolvedValueOnce(makeRecords());

        let history!: ReturnType<typeof usePostHistoryListing>;
        const view = render(PostHistoryListingHookHarness, {
            props: {
                show: true,
                pubkeyHex: PUBKEY_HEX,
                onReady: (value) => {
                    history = value;
                },
            },
        });

        await screen.findByText("post 1");
        const initialLoadedPosts = history.state.loadedPosts;
        const initialSnapshot = readPersistedPostHistoryListingSnapshotForPubkey(PUBKEY_HEX);
        expect(initialSnapshot.loadedPosts).toHaveLength(2);
        const firstPostRef = initialSnapshot.loadedPosts[0];
        const secondPostRef = initialSnapshot.loadedPosts[1];

        await history.refreshAfterLocalImport({
            status: "completed",
            localRevision: 0,
            restoredRangeChanged: false,
            nonEmptyLineCount: 1,
            invalidJsonCount: 0,
            invalidStructureCount: 0,
            invalidIdOrSignatureCount: 0,
            fileDuplicateCount: 0,
            otherAccountCount: 0,
            unsupportedKindCount: 0,
            uniquePostEventCount: 1,
            insertedPostCount: 0,
            updatedPostCount: 1,
            unchangedPostCount: 0,
            failedPostEventCount: 0,
            uniqueDeletionEventCount: 0,
            validDeletionETagCount: 0,
            insertedDeletionRequestCount: 0,
            updatedDeletionRequestCount: 0,
            unchangedDeletionRequestCount: 0,
            unsupportedDeletionEventCount: 0,
            failedDeletionEventCount: 0,
            appliedDeletionPostCount: 0,
            uniquePayloadEventCount: 0,
            savedPayloadCandidateCount: 0,
            failedPayloadEventCount: 0,
        });

        await waitFor(() => {
            expect(repositoryMock.getLatestVisibleChunk).toHaveBeenCalledTimes(2);
        });
        const afterSnapshot = readPersistedPostHistoryListingSnapshotForPubkey(PUBKEY_HEX);
        expect(history.state.loadedPosts).toBe(initialLoadedPosts);
        expect(afterSnapshot.loadedPosts[0]).toBe(firstPostRef);
        expect(afterSnapshot.loadedPosts[1]).toBe(secondPostRef);

        view.unmount();
    });

    it("getByEventIdsForPubkey が利用可能な場合はリレースキャン後の再読込で N+1 getByEventId を使わない", async () => {
        const eventId1 = "c".repeat(64);
        const eventId2 = "d".repeat(64);
        const initialPosts = [
            createRecord({
                eventId: eventId1,
                content: "scan 1",
                createdAt: 1_700_000_002,
                postedAt: 1_700_000_002_000,
            }),
            createRecord({
                eventId: eventId2,
                content: "scan 2",
                createdAt: 1_700_000_001,
                postedAt: 1_700_000_001_000,
            }),
        ];
        const reloadedPosts = [
            createRecord({
                eventId: eventId1,
                content: "scan 1",
                createdAt: 1_700_000_002,
                postedAt: 1_700_000_002_000,
            }),
            createRecord({
                eventId: eventId2,
                content: "scan 2 updated",
                createdAt: 1_700_000_001,
                postedAt: 1_700_000_001_000,
            }),
        ];
        const getByEventIdsForPubkey = vi.fn(async () => reloadedPosts);
        (repositoryMock as Record<string, unknown>).getByEventIdsForPubkey = getByEventIdsForPubkey;

        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.getLatestVisibleChunk.mockResolvedValue(initialPosts);
        relayCoverageRepositoryMock.getLocalRevision.mockResolvedValue(3);

        let history!: ReturnType<typeof usePostHistoryListing>;
        const view = render(PostHistoryListingHookHarness, {
            props: {
                show: true,
                pubkeyHex: PUBKEY_HEX,
                onReady: (value) => {
                    history = value;
                },
            },
        });

        await screen.findByText("scan 1");
        const initialSnapshot = readPersistedPostHistoryListingSnapshotForPubkey(PUBKEY_HEX);
        const unchangedFirstRef = initialSnapshot.loadedPosts[0];

        await history.refreshAfterRelayScan({
            status: "completed",
            ownerPubkeyHex: PUBKEY_HEX,
            localRevision: 3,
            upperBound: 1_700_000_010,
            phase: "fetching",
            elapsedMs: 10,
            receivedCount: 1,
            insertedCount: 0,
            updatedCount: 1,
            finishedRelayCount: 1,
            targetRelayCount: 1,
            relays: [],
        });

        await screen.findByText("scan 2 updated");
        expect(getByEventIdsForPubkey).toHaveBeenCalledTimes(1);
        expect(getByEventIdsForPubkey).toHaveBeenCalledWith({
            pubkeyHex: PUBKEY_HEX,
            eventIds: [eventId1, eventId2],
        });
        expect(repositoryMock.getByEventId).not.toHaveBeenCalled();

        const afterSnapshot = readPersistedPostHistoryListingSnapshotForPubkey(PUBKEY_HEX);
        expect(afterSnapshot.loadedPosts[0]).toBe(unchangedFirstRef);
        expect(afterSnapshot.loadedPosts[1].content).toBe("scan 2 updated");

        view.unmount();
    });

    it("対象外の patchDeletedPost では配列参照を維持し、対象投稿では削除状態を反映する", async () => {
        const targetId = "e".repeat(64);
        const posts = [
            createRecord({
                eventId: targetId,
                content: "delete target",
                createdAt: 1_700_000_002,
                postedAt: 1_700_000_002_000,
            }),
        ];

        repositoryMock.countForPubkey.mockResolvedValue(1);
        repositoryMock.getLatestVisibleChunk.mockResolvedValue(posts);

        let history!: ReturnType<typeof usePostHistoryListing>;
        const view = render(PostHistoryListingHookHarness, {
            props: {
                show: true,
                pubkeyHex: PUBKEY_HEX,
                onReady: (value) => {
                    history = value;
                },
            },
        });

        await screen.findByText("delete target");
        const initialLoadedPosts = history.state.loadedPosts;
        const initialSnapshot = readPersistedPostHistoryListingSnapshotForPubkey(PUBKEY_HEX);

        history.patchDeletedPost("f".repeat(64), 1_700_000_010, "1".repeat(64));
        const afterNoopSnapshot = readPersistedPostHistoryListingSnapshotForPubkey(PUBKEY_HEX);
        expect(history.state.loadedPosts).toBe(initialLoadedPosts);
        expect(afterNoopSnapshot.loadedPosts[0]).toBe(initialSnapshot.loadedPosts[0]);

        history.patchDeletedPost(targetId, 1_700_000_011, "2".repeat(64));
        expect(history.state.loadedPosts[0].deletedAt).toBe(1_700_000_011);
        await waitFor(() => {
            expect(
                readPersistedPostHistoryListingSnapshotForPubkey(PUBKEY_HEX).loadedPosts[0].deletedAt,
            ).toBe(1_700_000_011);
        });

        view.unmount();
    });

    it("連続性が維持された loadOlder では冗長な連続性トランザクションを繰り返さない", async () => {
        const page1 = [
            createRecord({
                eventId: "1".repeat(64),
                content: "page 1",
                createdAt: 1_700_000_003,
                postedAt: 1_700_000_003_000,
            }),
        ];
        const page2 = [
            createRecord({
                eventId: "2".repeat(64),
                content: "page 2",
                createdAt: 1_700_000_002,
                postedAt: 1_700_000_002_000,
            }),
        ];

        repositoryMock.countForPubkey.mockResolvedValue(2);
        repositoryMock.getLatestVisibleChunk.mockResolvedValue(page1);
        repositoryMock.getOlderVisibleChunk.mockResolvedValue(page2);

        let history!: ReturnType<typeof usePostHistoryListing>;
        const view = render(PostHistoryListingHookHarness, {
            props: {
                show: true,
                pubkeyHex: PUBKEY_HEX,
                onReady: (value) => {
                    history = value;
                },
            },
        });

        await screen.findByText("page 1");
        relayCoverageRepositoryMock.getLocalRevision.mockClear();

        await history.loadOlder();
        await screen.findByText("page 2");

        // 1 page load で continuity snapshot 読み出しは最初の検証 1 回のみ（連続性不変なら 2 回目を省略）
        expect(relayCoverageRepositoryMock.getLocalRevision).toHaveBeenCalledTimes(1);
        expect(history.posts.map((post) => post.content)).toEqual(["page 1", "page 2"]);

        view.unmount();
    });
});
