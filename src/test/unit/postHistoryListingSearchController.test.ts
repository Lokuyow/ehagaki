import { beforeEach, describe, expect, it, vi } from 'vitest';

const searchMocks = vi.hoisted(() => ({
    searchLocalPosts: vi.fn(),
}));

vi.mock('../../lib/postHistoryLocalSearchService', () => ({
    postHistoryLocalSearchService: searchMocks,
}));

import {
    createPostHistoryListingSearchController,
    type PostHistoryListingSearchControllerDeps,
    type PostHistoryListingSearchState,
} from '../../lib/postHistoryListingSearchController';
import type { PostHistoryLocalLoadStatus } from '../../lib/hooks/usePostHistoryListing.svelte';
import type { PostHistoryRecord } from '../../lib/storage/ehagakiDb';

const OWNER = 'a'.repeat(64);

function post(eventId: string): PostHistoryRecord {
    return { eventId } as PostHistoryRecord;
}

function page(items: PostHistoryRecord[], total: number, hasNext: boolean) {
    return { items, total, hasNext };
}

function createHarness(overrides: Partial<PostHistoryListingSearchControllerDeps> = {}) {
    let searchLoadRequestId = 0;
    const statuses: PostHistoryLocalLoadStatus[] = [];
    const loading: boolean[] = [];
    const state: PostHistoryListingSearchState = {
        searchQuery: 'hello',
        searchPosts: [],
        searchTotalCount: 0,
        searchTotalCountKnown: false,
        searchHasNext: false,
        searchPage: 1,
    };
    const deps: PostHistoryListingSearchControllerDeps = {
        state,
        pageSize: 2,
        getShow: () => true,
        getPubkeyHex: () => OWNER,
        getSearchLoadRequestId: () => searchLoadRequestId,
        beginSearchLoadRequest: () => ++searchLoadRequestId,
        setSearchPageLoading: (value) => loading.push(value),
        setSearchResultStatus: (status) => statuses.push(status),
        hasCompletedFirstPostPaint: () => true,
        waitForFirstPostPaint: vi.fn(async () => true),
        ...overrides,
    };
    return {
        state,
        statuses,
        loading,
        controller: createPostHistoryListingSearchController(deps),
        bumpSearchLoadRequest: () => {
            searchLoadRequestId += 1;
        },
    };
}

describe('createPostHistoryListingSearchController', () => {
    beforeEach(() => {
        searchMocks.searchLocalPosts.mockReset();
    });

    it('1 ページ目で結果を置き換え、次ページでは重複を除いて追加する', async () => {
        const { state, statuses, loading, controller } = createHarness();
        searchMocks.searchLocalPosts
            .mockResolvedValueOnce(page([post('a'), post('b')], 4, true))
            .mockResolvedValueOnce(page([post('b'), post('c')], 4, false));

        await expect(controller.loadSearchPage(1, 'hello')).resolves.toBe(true);
        expect(state.searchPosts.map((item) => item.eventId)).toEqual(['a', 'b']);
        expect(state.searchTotalCount).toBe(4);
        expect(state.searchTotalCountKnown).toBe(true);
        expect(state.searchHasNext).toBe(true);

        await expect(controller.loadSearchPage(2, 'hello')).resolves.toBe(true);
        expect(state.searchPosts.map((item) => item.eventId)).toEqual(['a', 'b', 'c']);
        expect(state.searchPage).toBe(2);
        expect(state.searchHasNext).toBe(false);
        expect(statuses).toEqual(['loading', 'ready', 'loading', 'ready']);
        expect(loading).toEqual([true, false, true, false]);
    });

    it('クエリや公開鍵がなければ結果を空にして読み込まない', async () => {
        const { state, controller } = createHarness({ getPubkeyHex: () => null });
        state.searchPosts = [post('a')];
        state.searchTotalCount = 3;

        await expect(controller.loadSearchPage(1, 'hello')).resolves.toBe(false);

        expect(state.searchPosts).toEqual([]);
        expect(state.searchTotalCount).toBe(0);
        expect(searchMocks.searchLocalPosts).not.toHaveBeenCalled();
    });

    it('読み込み中に検索世代が進んだら結果を反映せず、読み込み中表示も残す', async () => {
        const harness = createHarness();
        searchMocks.searchLocalPosts.mockImplementation(async () => {
            harness.bumpSearchLoadRequest();
            return page([post('a')], 1, false);
        });

        await expect(harness.controller.loadSearchPage(1, 'hello')).resolves.toBe(false);

        expect(harness.state.searchPosts).toEqual([]);
        expect(harness.loading).toEqual([true]);
    });

    it('検索に失敗したら failed にする', async () => {
        const { statuses, loading, controller } = createHarness();
        searchMocks.searchLocalPosts.mockRejectedValue(new Error('boom'));

        await expect(controller.loadSearchPage(1, 'hello')).resolves.toBe(false);

        expect(statuses).toEqual(['loading', 'failed']);
        expect(loading).toEqual([true, false]);
    });

    it('総数を超えるページは反映せず、ready に戻す', async () => {
        const { state, statuses, controller } = createHarness();
        searchMocks.searchLocalPosts.mockResolvedValue(page([], 2, false));

        await expect(controller.loadSearchPage(5, 'hello')).resolves.toBe(false);

        expect(state.searchPage).toBe(1);
        expect(statuses).toEqual(['loading', 'ready']);
    });

    it('指定ページまでの結果を 1 ページ目から作り直す', async () => {
        const { state, controller } = createHarness();
        searchMocks.searchLocalPosts
            .mockResolvedValueOnce(page([post('a'), post('b')], 5, true))
            .mockResolvedValueOnce(page([post('c'), post('d')], 5, true))
            .mockResolvedValueOnce(page([post('e')], 5, false));

        await expect(controller.rebuildSearchResultsThroughPage(3, 'hello')).resolves.toBe(true);

        expect(searchMocks.searchLocalPosts.mock.calls.map(([input]) => input.page)).toEqual([1, 2, 3]);
        expect(state.searchPosts.map((item) => item.eventId)).toEqual(['a', 'b', 'c', 'd', 'e']);
        expect(state.searchPage).toBe(3);
        expect(state.searchHasNext).toBe(false);
    });

    it('総数を超えるページでは既存の結果・総数・次ページ有無を維持し、総数を確認済みに戻す', async () => {
        const { state, statuses, loading, controller } = createHarness();
        searchMocks.searchLocalPosts
            .mockResolvedValueOnce(page([post('a'), post('b')], 3, true))
            .mockResolvedValueOnce(page([], 1, false));

        await controller.loadSearchPage(1, 'hello');
        await expect(controller.loadSearchPage(2, 'hello')).resolves.toBe(false);

        expect(state.searchPosts.map((item) => item.eventId)).toEqual(['a', 'b']);
        expect(state.searchPage).toBe(1);
        expect(state.searchTotalCount).toBe(3);
        expect(state.searchTotalCountKnown).toBe(true);
        expect(state.searchHasNext).toBe(true);
        expect(statuses).toEqual(['loading', 'ready', 'loading', 'ready']);
        expect(loading).toEqual([true, false, true, false]);
    });

    it('総数が未確定のまま範囲外ページになった場合は確認済みにしない', async () => {
        const { state, controller } = createHarness();
        searchMocks.searchLocalPosts.mockResolvedValue(page([], 0, false));

        await expect(controller.loadSearchPage(3, 'hello')).resolves.toBe(false);

        expect(state.searchTotalCountKnown).toBe(false);
    });

    it('小数のページ番号は切り捨て、1 未満は 1 ページ目として扱う', async () => {
        const { state, controller } = createHarness();
        searchMocks.searchLocalPosts.mockResolvedValue(page([post('a')], 10, true));

        await controller.loadSearchPage(2.7, 'hello');
        await controller.loadSearchPage(-4, 'hello');

        expect(searchMocks.searchLocalPosts.mock.calls.map(([input]) => input.page)).toEqual([2, 1]);
        expect(state.searchPage).toBe(1);
    });

    it('1 ページ目だけ途中経過を受け取り、総数は未確定のまま途中結果を表示する', async () => {
        const { state, controller } = createHarness();
        let progressSnapshot: { posts: string[]; known: boolean; hasNext: boolean } | null = null;
        searchMocks.searchLocalPosts.mockImplementation(async (input) => {
            if (input.page === 1) {
                await input.onProgress?.({ phase: 'partial', items: [post('a')] });
                progressSnapshot = {
                    posts: state.searchPosts.map((item) => item.eventId),
                    known: state.searchTotalCountKnown,
                    hasNext: state.searchHasNext,
                };
            } else {
                expect(input.onProgress).toBeUndefined();
            }
            return page([post('a'), post('b')], 4, true);
        });
        state.searchHasNext = true;

        await controller.loadSearchPage(1, 'hello');
        await controller.loadSearchPage(2, 'hello');

        expect(progressSnapshot).toEqual({ posts: ['a'], known: false, hasNext: false });
        expect(state.searchTotalCountKnown).toBe(true);
    });

    it('途中経過と同じ投稿の最終結果では配列を置き換えず、表示中の参照を保つ', async () => {
        const { state, controller } = createHarness();
        const items = [post('a'), post('b')];
        let progressPosts: PostHistoryRecord[] | null = null;
        searchMocks.searchLocalPosts.mockImplementation(async (input) => {
            await input.onProgress?.({ phase: 'partial', items: items.slice() });
            progressPosts = state.searchPosts;
            return page(items.slice(), 2, false);
        });

        await controller.loadSearchPage(1, 'hello');

        expect(state.searchPosts.map((item) => item.eventId)).toEqual(['a', 'b']);
        expect(state.searchPosts).toBe(progressPosts);
    });

    it('検索世代が進んだ後の古い途中経過は反映しない', async () => {
        const harness = createHarness();
        searchMocks.searchLocalPosts.mockImplementation(async (input) => {
            harness.bumpSearchLoadRequest();
            await input.onProgress?.({ phase: 'partial', items: [post('stale')] });
            return page([post('stale')], 1, false);
        });

        await expect(harness.controller.loadSearchPage(1, 'hello')).resolves.toBe(false);

        expect(harness.state.searchPosts).toEqual([]);
        expect(harness.state.searchTotalCountKnown).toBe(false);
    });

    it('新しい検索が始まった後の古い検索の失敗では failed にせず、読み込み中表示も解除しない', async () => {
        const harness = createHarness();
        searchMocks.searchLocalPosts.mockImplementation(async () => {
            harness.bumpSearchLoadRequest();
            throw new Error('superseded');
        });

        await expect(harness.controller.loadSearchPage(1, 'hello')).resolves.toBe(false);

        expect(harness.statuses).toEqual(['loading']);
        expect(harness.loading).toEqual([true]);
    });

    it('再構築の途中で検索世代が進んだら、それまでの結果を反映しない', async () => {
        const harness = createHarness();
        harness.state.searchPosts = [post('kept')];
        harness.state.searchPage = 2;
        searchMocks.searchLocalPosts
            .mockResolvedValueOnce(page([post('a'), post('b')], 4, true))
            .mockImplementationOnce(async () => {
                harness.bumpSearchLoadRequest();
                return page([post('c'), post('d')], 4, false);
            });

        await expect(harness.controller.rebuildSearchResultsThroughPage(2, 'hello')).resolves.toBe(false);

        expect(harness.state.searchPosts.map((item) => item.eventId)).toEqual(['kept']);
        expect(harness.state.searchPage).toBe(2);
    });

    it('再構築の途中のページ取得に失敗したら failed にし、既存の結果を維持する', async () => {
        const { state, statuses, loading, controller } = createHarness();
        state.searchPosts = [post('kept')];
        searchMocks.searchLocalPosts
            .mockResolvedValueOnce(page([post('a'), post('b')], 4, true))
            .mockRejectedValueOnce(new Error('boom'));

        await expect(controller.rebuildSearchResultsThroughPage(2, 'hello')).resolves.toBe(false);

        expect(state.searchPosts.map((item) => item.eventId)).toEqual(['kept']);
        expect(statuses).toEqual(['loading', 'failed']);
        expect(loading).toEqual([true, false]);
    });

    it('再構築の対象ページが総数を超える場合は最終ページまでで止める', async () => {
        const { state, controller } = createHarness();
        searchMocks.searchLocalPosts
            .mockResolvedValueOnce(page([post('a'), post('b')], 3, true))
            .mockResolvedValueOnce(page([post('c')], 3, false));

        await expect(controller.rebuildSearchResultsThroughPage(5, 'hello')).resolves.toBe(true);

        expect(searchMocks.searchLocalPosts.mock.calls.map(([input]) => input.page)).toEqual([1, 2]);
        expect(state.searchPage).toBe(2);
        expect(state.searchTotalCountKnown).toBe(true);
    });

    it('検索結果が 0 件なら空の 1 ページ目として ready にする', async () => {
        const { state, statuses, controller } = createHarness();
        state.searchPosts = [post('old')];
        searchMocks.searchLocalPosts.mockResolvedValue(page([], 0, false));

        await expect(controller.loadSearchPage(1, 'hello')).resolves.toBe(true);

        expect(state.searchPosts).toEqual([]);
        expect(state.searchTotalCount).toBe(0);
        expect(state.searchTotalCountKnown).toBe(true);
        expect(state.searchHasNext).toBe(false);
        expect(statuses).toEqual(['loading', 'ready']);
    });

    it('isCurrentSearchLoad は世代、表示、公開鍵、クエリがすべて一致するときだけ真になる', () => {
        const { controller, bumpSearchLoadRequest } = createHarness();
        bumpSearchLoadRequest();

        expect(controller.isCurrentSearchLoad(1, 'hello', OWNER)).toBe(true);
        expect(controller.isCurrentSearchLoad(0, 'hello', OWNER)).toBe(false);
        expect(controller.isCurrentSearchLoad(1, 'other', OWNER)).toBe(false);
        expect(controller.isCurrentSearchLoad(1, 'hello', 'b'.repeat(64))).toBe(false);
    });

    it('onProgress は waitForFirstPostPaint をブロックせず 1 回だけ開始し、確定後に同じ描画待ちを完了する', async () => {
        let firstPaintDone = false;
        let resolvePaint!: (value: boolean) => void;
        let knownAtPaintAwait: boolean | null = null;
        const waitForFirstPostPaint = vi.fn(
            () => new Promise<boolean>((resolve) => {
                resolvePaint = (value) => {
                    firstPaintDone = value;
                    resolve(value);
                };
            }),
        );
        const { state, controller } = createHarness({
            hasCompletedFirstPostPaint: () => firstPaintDone,
            waitForFirstPostPaint,
        });
        let progressFinishedWhilePaintPending = false;

        searchMocks.searchLocalPosts.mockImplementation(async (input) => {
            await input.onProgress?.({ phase: 'partial', items: [post('a')] });
            await input.onProgress?.({ phase: 'partial', items: [post('a'), post('b')] });
            progressFinishedWhilePaintPending = waitForFirstPostPaint.mock.calls.length === 1;
            return page([post('a'), post('b')], 2, false);
        });

        const loadPromise = controller.loadSearchPage(1, 'hello');
        await vi.waitFor(() => {
            knownAtPaintAwait = state.searchTotalCountKnown;
            expect(knownAtPaintAwait).toBe(true);
        });
        expect(progressFinishedWhilePaintPending).toBe(true);
        expect(waitForFirstPostPaint).toHaveBeenCalledTimes(1);

        resolvePaint(true);
        await expect(loadPromise).resolves.toBe(true);
        expect(waitForFirstPostPaint).toHaveBeenCalledTimes(1);
    });

    it('次ページが空または重複のみの場合は searchPosts の参照を維持する', async () => {
        const { state, controller } = createHarness();
        const firstPost = post('a');
        const secondPost = post('b');
        searchMocks.searchLocalPosts
            .mockResolvedValueOnce(page([firstPost, secondPost], 4, true))
            .mockResolvedValueOnce(page([firstPost, secondPost], 4, false));

        await controller.loadSearchPage(1, 'hello');
        const initialRef = state.searchPosts;
        await expect(controller.loadSearchPage(2, 'hello')).resolves.toBe(true);

        expect(state.searchPosts).toBe(initialRef);
        expect(state.searchPage).toBe(2);
    });

    it('rebuildSearchResultsThroughPage は同一参照の結果なら配列を置き換えない', async () => {
        const { state, controller } = createHarness();
        const a = post('a');
        const b = post('b');
        const c = post('c');
        state.searchPosts = [a, b, c];
        const initialRef = state.searchPosts;
        searchMocks.searchLocalPosts
            .mockResolvedValueOnce(page([a, b], 3, true))
            .mockResolvedValueOnce(page([b, c], 3, false));

        await expect(controller.rebuildSearchResultsThroughPage(2, 'hello')).resolves.toBe(true);

        expect(state.searchPosts).toBe(initialRef);
        expect(state.searchTotalCount).toBe(3);
    });
});
