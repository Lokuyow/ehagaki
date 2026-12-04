import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/svelte";
import {
    PUBKEY_HEX,
    cleanupPostHistoryDialogHarness,
    createRecord,
    repositoryMock,
    resetPostHistoryDialogHarness,
} from "./postHistoryDialogTestHarness";
import PostHistoryListingHookHarness from "./fixtures/PostHistoryListingHookHarness.svelte";
import type { usePostHistoryListing } from "../../lib/hooks/usePostHistoryListing.svelte";
import type { PostHistoryRecord } from "../../lib/storage/ehagakiDb";

// Sparse windows (after a date jump, or saved posts outside the visible range)
// load their next page asynchronously. Another path can replace loadedPosts
// meanwhile, for example a deletion being reflected. The page must not be
// merged into the window it was read for, or that change is lost.

type History = ReturnType<typeof usePostHistoryListing>;

function deferred<T>() {
    let resolve!: (value: T) => void;
    const promise = new Promise<T>((done) => {
        resolve = done;
    });
    return { promise, resolve };
}

const newer = createRecord({
    eventId: "e".repeat(64),
    content: "sparse newer",
    createdAt: 1_600_000_300,
    postedAt: 1_600_000_300_000,
}) as PostHistoryRecord;
const head = createRecord({
    eventId: "d".repeat(64),
    content: "sparse head",
    createdAt: 1_600_000_200,
    postedAt: 1_600_000_200_000,
}) as PostHistoryRecord;
const tail = createRecord({
    eventId: "c".repeat(64),
    content: "sparse tail",
    createdAt: 1_600_000_100,
    postedAt: 1_600_000_100_000,
}) as PostHistoryRecord;
const older = createRecord({
    eventId: "b".repeat(64),
    content: "sparse older",
    createdAt: 1_600_000_000,
    postedAt: 1_600_000_000_000,
}) as PostHistoryRecord;
const latest = createRecord({
    eventId: "f".repeat(64),
    content: "latest post",
    createdAt: 1_700_000_000,
    postedAt: 1_700_000_000_000,
}) as PostHistoryRecord;

async function renderSparseWindow(sparseSource: "jump" | "saved"): Promise<History> {
    repositoryMock.countForPubkey.mockResolvedValue(5);
    repositoryMock.getLatestVisibleChunk.mockResolvedValue([latest]);

    let history!: History;
    render(PostHistoryListingHookHarness, {
        props: {
            show: true,
            pubkeyHex: PUBKEY_HEX,
            onReady: (value) => {
                history = value;
            },
        },
    });
    await screen.findByText("latest post");

    // Enter the sparse window directly; the date jump and saved-post reveal
    // that normally lead here have their own tests.
    history.state.listingMode = "sparse";
    history.state.sparseSource = sparseSource;
    history.state.visibleUntil = 1_650_000_000;
    history.state.loadedPosts = [head, tail];
    history.state.hasOlderLocal = true;
    history.state.hasNewerLocal = true;
    return history;
}

describe("usePostHistoryListing sparse page loads", () => {
    beforeEach(() => {
        resetPostHistoryDialogHarness();
    });

    afterEach(() => {
        cleanupPostHistoryDialogHarness();
    });

    it.each([
        ["jump", "getOlderVisibleChunk"],
        ["saved", "getSparseChunk"],
    ] as const)(
        "%s の古い投稿の読み込み中に削除が反映されたら、読み込み結果でその削除を消さない",
        async (sparseSource, queryName) => {
            const history = await renderSparseWindow(sparseSource);
            const page = deferred<PostHistoryRecord[]>();
            repositoryMock[queryName].mockReturnValueOnce(page.promise);

            const loading = history.loadOlder();
            history.patchDeletedPost(tail.eventId, 1_700_000_100, "1".repeat(64));
            page.resolve([older]);

            await expect(loading).resolves.toBe(false);
            expect(history.state.loadedPosts.map((post) => post.eventId))
                .toEqual([head.eventId, tail.eventId]);
            expect(history.state.loadedPosts[1].deletedAt).toBe(1_700_000_100);
            // Availability was not measured against this window; keep it.
            expect(history.state.hasOlderLocal).toBe(true);
        },
    );

    it("jump の古い投稿の読み込み中に一覧が変わらなければ、そのまま末尾に足す", async () => {
        const history = await renderSparseWindow("jump");
        repositoryMock.getOlderVisibleChunk.mockResolvedValueOnce([older]);

        await expect(history.loadOlder()).resolves.toBe(true);
        expect(history.state.loadedPosts.map((post) => post.eventId))
            .toEqual([head.eventId, tail.eventId, older.eventId]);
    });

    it("saved の新しい投稿の読み込み中に一覧が差し替わったら、別の一覧に結合しない", async () => {
        const history = await renderSparseWindow("saved");
        const page = deferred<PostHistoryRecord[]>();
        repositoryMock.getSparseChunk.mockReturnValueOnce(page.promise);

        const loading = history.loadNewer();
        history.state.loadedPosts = [older];
        page.resolve([newer]);

        await expect(loading).resolves.toBe(false);
        expect(history.state.loadedPosts.map((post) => post.eventId)).toEqual([older.eventId]);
        expect(history.state.hasNewerLocal).toBe(true);
    });

    it("saved の新しい投稿の読み込み中に一覧が変わらなければ、そのまま先頭に足す", async () => {
        const history = await renderSparseWindow("saved");
        repositoryMock.getSparseChunk.mockResolvedValueOnce([newer]);

        await expect(history.loadNewer()).resolves.toBe(true);
        expect(history.state.loadedPosts.map((post) => post.eventId))
            .toEqual([newer.eventId, head.eventId, tail.eventId]);
    });
});
