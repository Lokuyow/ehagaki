import { tick } from "svelte";
import type { PostHistoryLocalLoadStatus } from "./hooks/usePostHistoryListing.svelte";
import { resolveSafePage } from "./postHistoryDialogUtils";
import {
    postHistoryLocalSearchService,
    type SearchLocalPostsResult,
} from "./postHistoryLocalSearchService";
import type { PostHistoryRecord } from "./storage/ehagakiDb";

/** The slice of the listing hook's reactive state that local search reads and writes. */
export interface PostHistoryListingSearchState {
    readonly searchQuery: string;
    searchPosts: PostHistoryRecord[];
    searchTotalCount: number;
    searchTotalCountKnown: boolean;
    searchHasNext: boolean;
    searchPage: number;
}

export interface PostHistoryListingSearchControllerDeps {
    state: PostHistoryListingSearchState;
    pageSize: number;
    getShow: () => boolean;
    getPubkeyHex: () => string | null | undefined;
    /** The search generation shared with the hook's resets and restores. */
    getSearchLoadRequestId: () => number;
    /** Start a new search generation and return it. */
    beginSearchLoadRequest: () => number;
    setSearchPageLoading: (loading: boolean) => void;
    setSearchResultStatus: (status: PostHistoryLocalLoadStatus) => void;
    hasCompletedFirstPostPaint: () => boolean;
    waitForFirstPostPaint: (
        pubkeyHex: string,
        isCurrent: () => boolean,
        hasPosts: () => boolean,
    ) => Promise<boolean>;
}

/**
 * Local post history search pages. The hook owns the reactive state and the
 * search generation; this controller loads and rebuilds result pages against
 * them.
 */
export function createPostHistoryListingSearchController(
    deps: PostHistoryListingSearchControllerDeps,
) {
    const { state, pageSize } = deps;

    function areSamePostReferences(
        left: readonly PostHistoryRecord[],
        right: readonly PostHistoryRecord[],
    ): boolean {
        return left === right
            || (left.length === right.length && left.every((post, index) => post === right[index]));
    }

    function mergeSearchPageResults(
        currentPosts: PostHistoryRecord[],
        nextPosts: PostHistoryRecord[],
    ): PostHistoryRecord[] {
        if (nextPosts.length === 0) {
            return currentPosts;
        }

        const knownEventIds = new Set(currentPosts.map((post) => post.eventId));
        let mergedPosts: PostHistoryRecord[] | null = null;

        for (const post of nextPosts) {
            if (knownEventIds.has(post.eventId)) {
                continue;
            }

            knownEventIds.add(post.eventId);
            if (!mergedPosts) {
                mergedPosts = [...currentPosts];
            }
            mergedPosts.push(post);
        }

        return mergedPosts ?? currentPosts;
    }

    function isCurrentSearchLoad(
        requestId: number,
        query: string,
        pubkeyHex: string,
    ): boolean {
        return requestId === deps.getSearchLoadRequestId()
            && deps.getShow()
            && deps.getPubkeyHex() === pubkeyHex
            && query === state.searchQuery;
    }

    async function fetchSearchPage(
        page: number,
        query: string,
        requestId: number,
        showProgress = false,
        onFirstPaintStarted?: (promise: Promise<boolean>) => void,
    ): Promise<SearchLocalPostsResult | null> {
        const pubkeyHex = deps.getPubkeyHex();
        if (!pubkeyHex || !query) {
            return null;
        }

        const firstPageProgress: { items: PostHistoryRecord[] | null } = { items: null };
        let startedFirstPaint = false;
        const result = await postHistoryLocalSearchService.searchLocalPosts({
            pubkeyHex,
            query,
            page,
            pageSize,
            onProgress: showProgress
                ? async (progress) => {
                    if (!isCurrentSearchLoad(requestId, query, pubkeyHex)) return;
                    firstPageProgress.items = progress.items;
                    if (!areSamePostReferences(state.searchPosts, progress.items)) {
                        state.searchPosts = progress.items;
                    }
                    state.searchTotalCountKnown = false;
                    state.searchHasNext = false;
                    if (progress.phase === "partial" && !deps.hasCompletedFirstPostPaint() && !startedFirstPaint) {
                        startedFirstPaint = true;
                        const paintPromise = deps.waitForFirstPostPaint(
                            pubkeyHex,
                            () => isCurrentSearchLoad(requestId, query, pubkeyHex),
                            () => state.searchPosts.length > 0,
                        );
                        paintPromise.catch(() => false);
                        onFirstPaintStarted?.(paintPromise);
                    }
                    await tick();
                }
                : undefined,
        });

        if (!isCurrentSearchLoad(requestId, query, pubkeyHex)) return null;
        // Count completion must not replace identical, already operable previews.
        const publishedPosts = firstPageProgress.items;
        if (publishedPosts !== null
            && publishedPosts.length === result.items.length
            && result.items.every((post, index) => post === publishedPosts[index])) {
            return { ...result, items: state.searchPosts };
        }
        return result;
    }

    async function loadSearchPage(page: number, query: string): Promise<boolean> {
        const pubkeyHex = deps.getPubkeyHex();
        if (!pubkeyHex || !query) {
            state.searchPosts = [];
            state.searchTotalCount = 0;
            state.searchTotalCountKnown = false;
            state.searchHasNext = false;
            return false;
        }

        const requestId = deps.beginSearchLoadRequest();
        const normalizedPage = Math.max(1, Math.trunc(page));
        const previousTotalCountKnown = state.searchTotalCountKnown;
        let firstPaintPromise: Promise<boolean> | null = null;
        deps.setSearchPageLoading(true);
        deps.setSearchResultStatus("loading");
        state.searchTotalCountKnown = false;
        try {
            const result = await fetchSearchPage(
                normalizedPage,
                query,
                requestId,
                normalizedPage === 1,
                (paintPromise) => {
                    firstPaintPromise = paintPromise;
                },
            );
            if (!result) {
                return false;
            }

            const safePage = resolveSafePage(
                normalizedPage,
                result.total,
                pageSize,
            );
            if (safePage !== normalizedPage) {
                if (
                    requestId === deps.getSearchLoadRequestId()
                    && isCurrentSearchLoad(requestId, query, pubkeyHex)
                ) {
                    // The visible results are kept, so keep their count state too.
                    state.searchTotalCountKnown = previousTotalCountKnown;
                    deps.setSearchResultStatus("ready");
                }
                return false;
            }

            state.searchTotalCount = result.total;
            state.searchTotalCountKnown = true;
            const nextPosts = normalizedPage === 1
                ? result.items
                : mergeSearchPageResults(state.searchPosts, result.items);
            if (!areSamePostReferences(state.searchPosts, nextPosts)) {
                state.searchPosts = nextPosts;
            }
            state.searchPage = safePage;
            state.searchHasNext = result.hasNext;
            deps.setSearchResultStatus("ready");
            if (!deps.hasCompletedFirstPostPaint()) {
                if (!await (firstPaintPromise ?? deps.waitForFirstPostPaint(
                    pubkeyHex,
                    () => isCurrentSearchLoad(requestId, query, pubkeyHex),
                    () => state.searchPosts.length > 0,
                ))) {
                    return false;
                }
            }
            return true;
        } catch {
            if (requestId === deps.getSearchLoadRequestId()) {
                deps.setSearchResultStatus("failed");
            }
            return false;
        } finally {
            if (requestId === deps.getSearchLoadRequestId()) {
                deps.setSearchPageLoading(false);
            }
        }
    }

    async function rebuildSearchResultsThroughPage(
        page: number,
        query: string,
        requestId: number = deps.beginSearchLoadRequest(),
    ): Promise<boolean> {
        const pubkeyHex = deps.getPubkeyHex();
        if (!pubkeyHex || !query) {
            return false;
        }
        const normalizedPage = Math.max(1, Math.trunc(page));
        let firstPaintPromise: Promise<boolean> | null = null;
        deps.setSearchPageLoading(true);
        deps.setSearchResultStatus("loading");
        state.searchTotalCountKnown = false;

        try {
            const firstPage = await fetchSearchPage(
                1,
                query,
                requestId,
                normalizedPage === 1,
                (paintPromise) => {
                    firstPaintPromise = paintPromise;
                },
            );
            if (!firstPage) {
                return false;
            }

            const lastPage = resolveSafePage(
                normalizedPage,
                firstPage.total,
                pageSize,
            );
            let rebuiltPosts = firstPage.items;
            let lastResult = firstPage;

            if (lastPage > 1) {
                const mergedPosts = [...firstPage.items];
                const knownEventIds = new Set(firstPage.items.map((post) => post.eventId));

                for (let currentPage = 2; currentPage <= lastPage; currentPage += 1) {
                    const result = await fetchSearchPage(
                        currentPage,
                        query,
                        requestId,
                    );
                    if (!result) {
                        return false;
                    }

                    for (let i = 0; i < result.items.length; i += 1) {
                        const post = result.items[i];
                        if (knownEventIds.has(post.eventId)) {
                            continue;
                        }
                        knownEventIds.add(post.eventId);
                        mergedPosts.push(post);
                    }
                    lastResult = result;
                }

                rebuiltPosts = mergedPosts;
            }

            if (!areSamePostReferences(state.searchPosts, rebuiltPosts)) {
                state.searchPosts = rebuiltPosts;
            }
            state.searchTotalCount = firstPage.total;
            state.searchTotalCountKnown = true;
            state.searchPage = lastPage;
            state.searchHasNext = lastResult.hasNext;
            deps.setSearchResultStatus("ready");
            if (!deps.hasCompletedFirstPostPaint()) {
                if (!await (firstPaintPromise ?? deps.waitForFirstPostPaint(
                    pubkeyHex,
                    () => isCurrentSearchLoad(requestId, query, pubkeyHex),
                    () => state.searchPosts.length > 0,
                ))) {
                    return false;
                }
            }
            return true;
        } catch {
            if (requestId === deps.getSearchLoadRequestId()) {
                deps.setSearchResultStatus("failed");
            }
            return false;
        } finally {
            if (requestId === deps.getSearchLoadRequestId()) {
                deps.setSearchPageLoading(false);
            }
        }
    }

    return {
        isCurrentSearchLoad,
        loadSearchPage,
        rebuildSearchResultsThroughPage,
    };
}
