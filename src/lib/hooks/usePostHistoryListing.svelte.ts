import { liveQuery } from "dexie";
import { postHistoryLocalRelayService, type LocalRelayHistoryReadResult } from "../postHistoryLocalRelayService";
import type { LocalRelayTask } from "../localRelayTransport";
import { settingsStore } from "../../stores/settingsStore.svelte";
import { isSignedNostrEvent } from "../postHistoryEventUtils";
import { reconcilePostHistoryRecords } from "../postHistoryRecordReconciliation";
import { createPostHistoryAuthoredFetchScope, persistPostHistoryAuthoredFetch } from "../postHistoryAuthoredFetchPersistence";
import { getPostHistoryAuthoredRelayScopeKey, resolvePostHistoryAuthoredRelayUrls } from "../postHistoryRelayResolver";
import { arePostHistoryCoverageRangesEqual, getPostHistoryQuorumCoverage, getPostHistoryConnectedCoverageUntil, mergePostHistoryCoverageRanges, type PostHistoryCoverageRange } from "../postHistoryRelayCoverage";
import { postHistoryRelayCoverageRepository } from "../storage/postHistoryRelayCoverageRepository";
import { postHistoryImportedRangesRepository } from "../storage/postHistoryImportedRangesRepository";
import { postHistoryLocalBrowsingRangesRepository, type PostHistoryLocalBrowsingRanges } from "../storage/postHistoryLocalBrowsingRangesRepository";
import { normalizeLocalRelayUrl } from "../localRelayUrl";
import { getAppRuntimeEnvironment } from "../appRuntimeEnvironment";
import { getPostHistoryLocalRevision } from "../storage/postHistoryLocalWriteScope";
import { postHistoryContinuityTables } from "../storage/postHistoryPersistenceCoordinator";
import { getPostHistoryBrowsingContinuity } from "../postHistoryBrowsingContinuity";
import type { PostHistoryJsonlImportResult } from "../postHistoryJsonlImportService";
import type { PostHistoryFullScanResult } from "../postHistoryRelayFullScanService";
import type { RxNostr } from "rx-nostr";
import {
    POST_HISTORY_BOOTSTRAP_FETCH_LIMIT,
    POST_HISTORY_BOOTSTRAP_FETCH_TIMEOUT_MS,
    POST_HISTORY_DIALOG_OPEN_REFRESH_LIMIT,
    POST_HISTORY_DIALOG_OPEN_REFRESH_TIMEOUT_MS,
    POST_HISTORY_DIALOG_OPEN_REFRESH_TTL_MS,
    POST_HISTORY_OLDER_FETCH_LIMIT,
    POST_HISTORY_FETCH_KINDS,
    POST_HISTORY_PAGE_SIZE,
    POST_HISTORY_REPAIR_FETCH_LIMIT,
    postHistoryRelayFetchService,
    type PostHistoryRelayFetchResult,
    type PostHistoryRelayFetchTask,
} from "../postHistoryRelayFetchService";
import {
    postHistoryLightweightSyncCoordinator,
    type PostHistoryLightweightAuthoredSyncTask,
} from "../postHistoryLightweightSyncCoordinator";
import {
    collectPostHistoryMediaUrls,
    canContinueRelayHistory,
} from "../postHistoryDialogUtils";
import { postMediaCacheService } from "../postMediaCacheService";
import {
    clearPersistedPostHistoryViewStateForPubkey,
    readPersistedPostHistoryViewState,
    writePersistedPostHistoryViewState,
} from "../postHistoryDialogViewState";
import { resolvePostHistoryDialogOpenRefreshDecision } from "../postHistoryDialogOpenRefreshDecision";
import type { PostHistoryDialogScrollState } from "../postHistoryDialogScrollState";
import { postHistoryLocalSearchService } from "../postHistoryLocalSearchService";
import {
    consumePostHistoryShouldReturnToLatestAfterLocalPost,
    type PendingPostHistoryLatestRequest,
} from "../postHistoryLatestRequest";
import {
    createPostHistoryListingRepairController,
    type PostHistoryCurrentViewRefetchMessageValues,
} from "../postHistoryListingRepairController";
import { getPostHistorySearchRevision } from "../postHistoryLocalSearchRevision";
import {
    type PostHistoryVisibleRangeRelationRepairRequest,
} from "../postHistoryVisibleRangeChildInteractionRepairService";
import { createPostHistoryVisibleRangeRelationRepairCoordinator } from "../postHistoryVisibleRangeRelationRepairCoordinator";
import {
    postHistoryRepository,
    type PostHistoryTimelineCursor,
} from "../storage/postHistoryRepository";
import { postHistoryJumpCacheAnchorRepository } from "../storage/postHistoryJumpCacheAnchorRepository";
import {
    buildPostHistoryVisibleKindsKey,
    postHistoryVisibleRangeRepository,
} from "../storage/postHistoryVisibleRangeRepository";
import { ehagakiDb, type PostHistoryRecord } from "../storage/ehagakiDb";
import type { RelayConfig } from "../types";
import { onDestroy, tick, untrack } from "svelte";
import {
    createPostHistoryListingOlderBackfillController,
    type AutoLoadViewportCommit,
    type FetchOlderFromRelaysOptions,
    type LoadOlderVisiblePostsOptions,
} from "../postHistoryListingOlderBackfillController";
import { createPostHistoryListingJumpController } from "../postHistoryListingJumpController";
import { sameTimelineCursor, toTimelineCursor } from "../postHistoryTimelineCursor";
import { createPostHistoryListingSearchController } from "../postHistoryListingSearchController";
import {
    POST_HISTORY_OLDER_BACKFILL_INITIAL_WINDOW_SECONDS,
    mergeOlderVisiblePosts,
    resolveFetchedAuthoredEventIds,
    resolveNewlyVisibleOlderPosts,
    type OlderBackfillSearchState,
    type OlderBackfillUiResult,
    type OlderVisiblePostsMergeResult,
} from "../postHistoryListingOlderBackfill";
import {
    DEFAULT_PERSISTED_POST_HISTORY_LISTING_SNAPSHOT,
    readPersistedListingSnapshot,
    resolveListingSnapshotKey,
    writePersistedListingSnapshot,
} from "../postHistoryListingSnapshot";
import {
    applyDeletedStateToPostHistoryRecords,
    clearPersistedPostHistoryListingStateAfterLocalDelete,
    writeEmptyPersistedPostHistoryListingStateAfterLocalDelete,
} from "../postHistoryListingDeletion";

// 既存の import 経路を保つため、分割先の公開関数をここから再 export する。
export {
    POST_HISTORY_OLDER_BACKFILL_INITIAL_WINDOW_SECONDS,
    mergeOlderVisiblePosts,
    resolveNewlyVisibleOlderPosts,
    resolveOlderBackfillAutoRetryDecision,
    resolvePostHistoryOlderRelayFetchUntil,
} from "../postHistoryListingOlderBackfill";
export {
    clearPersistedPostHistoryListingSnapshotForPubkey,
    clearPersistedPostHistoryListingSnapshots,
    readPersistedPostHistoryListingSnapshotForPubkey,
} from "../postHistoryListingSnapshot";
export { createPostHistoryManualRepairPhaseTelemetry } from "../postHistoryListingRepair";

export type PostHistorySyncStatus =
    | "idle"
    | "syncing"
    | "older-syncing"
    | "synced"
    | "failed"
    | "no-more";

export type PostHistoryTotalCountStatus =
    | "unknown"
    | "loading"
    | "ready"
    | "refreshing"
    | "failed";

export type PostHistoryLocalLoadStatus =
    | "idle"
    | "loading"
    | "ready"
    | "failed";

type PostHistoryListingMode = "contiguous" | "sparse";
type PostHistorySparseSource = "jump" | "saved" | null;


interface UsePostHistoryListingParams {
    getShow: () => boolean;
    getSessionOpen?: () => boolean;
    getPubkeyHex: () => string | null | undefined;
    getRxNostr: () => RxNostr | undefined;
    getRelayConfig: () => RelayConfig | null | undefined;
    getSessionScrollState?: () => PostHistoryDialogScrollState | null;
    onSessionScrollStateInvalidated?: () => void;
    onSavedAuthoredPosts?: (eventIds: string[]) => void | Promise<void>;
    onLocalHistoryChanged?: (apply: () => Promise<void>) => Promise<void>;
    prepareLocalPreviews?: (posts: PostHistoryRecord[], isCurrent: () => boolean) => Promise<(() => void) | undefined> | undefined;
    onChildInteractionBadgeRefreshRequested?: (
        posts: PostHistoryRecord[],
        parentEventIds: string[],
    ) => void | Promise<void>;
    onQuoteVisibleRangeRefreshRequested?: (
        posts: PostHistoryRecord[],
    ) => void | Promise<void>;
    quoteVisibleRangeRepairExecutor?: (
        rxNostr: RxNostr,
        params: PostHistoryVisibleRangeRelationRepairRequest,
    ) => Promise<void>;
    pageSize?: number;
    searchDebounceMs?: number;
}

interface ContiguousProgressSnapshot {
    pubkeyHex: string;
    visibleUntil: number | null;
    revision: number;
    totalVisibleCount: number;
    reachedVisibleCount: number;
    oldestCursor: PostHistoryTimelineCursor;
    latestEventId: string | null;
}

/** Continuity read from one IndexedDB snapshot and adopted by the listing. */
interface ContinuitySnapshot {
    expectedLocalRevision: number;
    /** Relay quorum coverage merged with imported backup ranges. */
    externalContinuity: PostHistoryCoverageRange[];
    /** External continuity plus this session's local-relay browsing ranges. */
    browsingContinuity: PostHistoryCoverageRange[];
    restoredRanges: PostHistoryCoverageRange[];
}

const POST_HISTORY_VISIBLE_KINDS_KEY = buildPostHistoryVisibleKindsKey([
    ...POST_HISTORY_FETCH_KINDS,
]);

const MAX_SAVED_SELF_POST_RELOADS = 5;

export function usePostHistoryListing({
    getShow,
    getSessionOpen = getShow,
    getPubkeyHex,
    getRxNostr,
    getRelayConfig,
    getSessionScrollState = () => null,
    onSessionScrollStateInvalidated = () => { },
    onSavedAuthoredPosts = () => undefined,
    onLocalHistoryChanged = (apply) => apply(),
    prepareLocalPreviews,
    onChildInteractionBadgeRefreshRequested = () => undefined,
    onQuoteVisibleRangeRefreshRequested = () => undefined,
    quoteVisibleRangeRepairExecutor = undefined,
    pageSize = POST_HISTORY_PAGE_SIZE,
    searchDebounceMs = 250,
}: UsePostHistoryListingParams) {
    const persistedViewState = readPersistedPostHistoryViewState(
        getPubkeyHex(),
    );
    const persistedListingSnapshot = readPersistedListingSnapshot(
        getPubkeyHex(),
    );
    const restoredSearchState =
        persistedListingSnapshot.searchQuery === persistedViewState.searchQuery
        && persistedViewState.searchQuery.length > 0;
    const persistedTotalCountKnown =
        persistedListingSnapshot.totalCountKnown ??
        persistedListingSnapshot.totalCount > 0;
    const persistedTotalCountStatus: PostHistoryTotalCountStatus =
        persistedListingSnapshot.totalCountFailed
            ? "failed"
            : persistedTotalCountKnown
              ? "ready"
              : "unknown";
    const state = $state({
        loadedPosts: persistedListingSnapshot.loadedPosts,
        searchPosts: restoredSearchState
            ? persistedListingSnapshot.searchPosts
            : [],
        searchInput: persistedViewState.searchInput,
        searchQuery: persistedViewState.searchQuery,
        currentPage: 1,
        searchPage: restoredSearchState ? persistedViewState.searchPage : 1,
        totalCount: persistedListingSnapshot.totalCount,
        totalCountKnown: persistedTotalCountKnown,
        totalCountStatus: persistedTotalCountStatus as PostHistoryTotalCountStatus,
        searchTotalCount: persistedListingSnapshot.searchTotalCount,
        searchTotalCountKnown: restoredSearchState
            && (persistedListingSnapshot.searchTotalCountKnown ?? persistedListingSnapshot.searchTotalCount > 0),
        searchHasNext: persistedListingSnapshot.searchHasNext,
        syncStatus: "idle" as PostHistorySyncStatus,
        currentViewRefetchStatus: "idle" as "idle" | "refetching",
        currentViewRefetchMessageKey: null as string | null,
        currentViewRefetchMessageValues:
            null as PostHistoryCurrentViewRefetchMessageValues | null,
        hasMoreRemote: persistedListingSnapshot.hasMoreRemote,
        nextUntil: persistedListingSnapshot.nextUntil,
        lastDialogOpenRefreshAt: persistedListingSnapshot.lastDialogOpenRefreshAt,
        visibleUntil: persistedListingSnapshot.visibleUntil,
        hasJumpCacheAnchors: persistedListingSnapshot.hasJumpCacheAnchors,
        hasOlderLocal: persistedListingSnapshot.hasOlderLocal,
        hasNewerLocal: persistedListingSnapshot.hasNewerLocal,
        listingMode: "contiguous" as PostHistoryListingMode,
        sparseSource: null as PostHistorySparseSource,
        hasSavedPostsOutsideVisibleRange: false,
        latestOlderBackfillUiResult: null as OlderBackfillUiResult | null,
    });
    // False while the latest window's older-local value is a stale snapshot
    // or a placeholder awaiting its IndexedDB check.
    let isOlderLocalAvailabilityKnown = $state(false);
    const totalCountFailed = $derived(state.totalCountStatus === "failed");

    let coverageAnchorCreatedAt = $state<number | null>(persistedListingSnapshot.coverageAnchorCreatedAt ?? null);
    let quorumCoverage = $state<PostHistoryCoverageRange[]>([]);
    let restoredRanges = $state<PostHistoryCoverageRange[]>([]);
    let localBrowsingRanges = $state<PostHistoryCoverageRange[]>([]);
    let localBrowsingRevision: number | null = null;
    let observedLocalRevision: number | null = null;
    let localSessionGeneration = $state(postHistoryLocalRelayService.getSessionGeneration());
    const externalContinuity = $derived(getPostHistoryBrowsingContinuity(quorumCoverage, restoredRanges));
    const browsingContinuity = $derived(getPostHistoryBrowsingContinuity(quorumCoverage, restoredRanges, localBrowsingRanges));
    let openRefreshRequestId: number | null = null;
    let openRefreshSince: number | undefined;
    let activeCoverageRelayKey = getPostHistoryAuthoredRelayScopeKey(getRelayConfig());
    let activeCoverageOwner = getPubkeyHex();
    let activeCoverageRuntime = getRxNostr();
    let coverageGeneration = 0;
    let isDestroyed = false;
    let loadRequestId = 0;
    let hasCompletedFirstPostPaint = false;
    let mediaPrefetchReady = $state(false);
    let firstPaintPubkeyKey = $state<string | null>(null);
    let lastPrefetchedMediaUrlsKey: string | null = null;
    let totalCountRequestId = 0;
    let currentTotalCountRequest:
        | { requestId: number; pubkeyHex: string; promise: Promise<void> }
        | null = null;
    let searchLoadRequestId = 0;
    let isSearchPageLoading = $state(false);
    let searchResultStatus = $state<PostHistoryLocalLoadStatus>("idle");
    let hasStartedInitialSync = false;
    let forceDialogOpenRefreshAfterLocalPost = false;
    // Shows the sync loader from dialog open while the local window loads and
    // the open-time relay sync waits for its start decision.
    let pendingOpenSync = $state(false);
    // The latest window starts the relay sync after this unawaited check.
    let latestWindowAvailabilityTail: Promise<unknown> = Promise.resolve();
    let hasAttemptedInitialLocalLoad = false;
    let initialLocalLoadKey: string | null = null;
    let initialLocalLoadStatus = $state<PostHistoryLocalLoadStatus>("idle");
    let initialLocalLoadGeneration = 0;
    let activePubkeyKey = resolveListingSnapshotKey(getPubkeyHex());
    let stateOwnerPubkeyKey = $state<string | null>(activePubkeyKey);
    let forceLatestInitialLoadKey: string | null = null;
    let currentFetchTask: PostHistoryRelayFetchTask | PostHistoryLightweightAuthoredSyncTask | null = null;
    let currentLocalFetchTask: LocalRelayTask<LocalRelayHistoryReadResult> | null = null;
    let localFetchGeneration = 0;
    // Resume hint only; session-local localHasMore supplies the continuation guard.
    let localNextUntil = $state<number | null>(null);
    let localHasMore = $state(true);
    let localReadBusy = $state(false);
    let previousLocalRelayUrl = settingsStore.localRelayUrl;
    let previousLocalRelayRuntime = getRxNostr();
    let previousLocalRelaySession = postHistoryLocalRelayService.getSessionGeneration();
    let externalReadBusy = $state(false);
    let externalOperation = 0;
    let viewportCommitChain = Promise.resolve();
    let foregroundFeedback: {
        pending: number; succeeded: boolean; changed: boolean;
        resolve(changed: boolean): void; promise: Promise<boolean>;
    } | null = null;
    let dialogOpenSync = $state(false);
    let fetchRequestId = 0;
    let contiguousProgress: ContiguousProgressSnapshot | null = null;
    let syncStatusMessageClearTimeout: ReturnType<typeof setTimeout> | null = null;
    let activeOlderRevealChildInteractionRepairRxNostr = getRxNostr();
    let appliedSearchQuery = restoredSearchState
        ? persistedViewState.searchQuery
        : "";
    let searchResultsInitialized = !restoredSearchState;
    const olderBackfillSearch = $state<OlderBackfillSearchState>({
        windowSeconds: POST_HISTORY_OLDER_BACKFILL_INITIAL_WINDOW_SECONDS,
        nextUntil: null,
        consecutiveEmptyCount: 0,
        lastRange: null,
        continuationSince: null,
        exhausted: false,
    });
    const maxVisiblePosts = Math.max(pageSize * 3, pageSize);
    const {
        resetOlderBackfillSearchState,
        fetchOlderFromRelaysForRequest,
    } = createPostHistoryListingOlderBackfillController({
        state,
        olderBackfillSearch,
        pageSize,
        maxVisiblePosts,
        getRelayConfig,
        createAuthoredScope: (pubkeyHex, rxNostr, requestId) =>
            createAuthoredScope(pubkeyHex, rxNostr, requestId),
        fetchSlot: {
            get: () => currentFetchTask,
            set: (task) => { currentFetchTask = task; },
        },
        coverage: {
            readExternalVisibleUntil,
            readExternalContinuity,
            updateVisibleUntilFromFetch: (pubkeyHex, result) =>
                updateVisibleUntilFromFetch(pubkeyHex, result),
            hasLocalBrowsingRanges: () => localBrowsingRanges.length > 0,
            isSparseListingContext: (visibleUntil) => isSparseListingContext(visibleUntil),
            getVisibleOldestCreatedAt: () => visibleOldestCreatedAt,
        },
        contiguousProgress: {
            clear: clearContiguousProgress,
            reconcileAfterDatabaseChange: reconcileContiguousProgressAfterDatabaseChange,
        },
        reveal: {
            getLoadRequestId: () => loadRequestId,
            commitViewport: commitHistoryViewport,
            loadOlderVisiblePosts,
            loadOlderSavedPosts,
            loadOlderSparsePosts,
            rebuildSearchResultsThroughPage: (page, query) =>
                rebuildSearchResultsThroughPage(page, query),
            refreshTotalCount: (options) => refreshTotalCountFromRepository(options),
            refreshTimelineAvailability: (pubkeyHex) => refreshTimelineAvailability(pubkeyHex),
            refreshSavedPostsOutsideVisibleRange,
        },
    });
    const relationRepairCoordinator =
        createPostHistoryVisibleRangeRelationRepairCoordinator({
            getShow,
            getPubkeyHex,
            getRxNostr,
            getRelayConfig,
            getLoadedPosts: () => state.loadedPosts,
            onChildInteractionBadgeRefreshRequested,
            onQuoteVisibleRangeRefreshRequested,
            quoteVisibleRangeRepairExecutor,
        });
    const {
        isCurrentSearchLoad,
        loadSearchPage,
        rebuildSearchResultsThroughPage,
    } = createPostHistoryListingSearchController({
        state,
        pageSize,
        getShow,
        getPubkeyHex,
        getSearchLoadRequestId: () => searchLoadRequestId,
        beginSearchLoadRequest: () => ++searchLoadRequestId,
        setSearchPageLoading: (loading) => { isSearchPageLoading = loading; },
        setSearchResultStatus: (status) => { searchResultStatus = status; },
        hasCompletedFirstPostPaint: () => hasCompletedFirstPostPaint,
        waitForFirstPostPaint,
    });
    const { jumpToCreatedAt, jumpToEventId } = createPostHistoryListingJumpController({
        state,
        pageSize,
        maxVisiblePosts,
        getShow,
        getPubkeyHex,
        getRxNostr,
        getRelayConfig,
        getLoadRequestId: () => loadRequestId,
        beginLoadRequest: () => ++loadRequestId,
        beginFetchRequest: () => ++fetchRequestId,
        isCurrentFetchRequest,
        getCurrentFetchTask: () => currentFetchTask,
        setCurrentFetchTask: (task) => { currentFetchTask = task; },
        cancelCurrentSync,
        clearContiguousProgress,
        refreshVisibleUntil: (pubkeyHex, expectedRequestId) =>
            refreshVisibleUntil(pubkeyHex, expectedRequestId),
        createAuthoredScope: (pubkeyHex, rxNostr, requestId) =>
            createAuthoredScope(pubkeyHex, rxNostr, requestId),
        refreshTotalCount: (options) => refreshTotalCountFromRepository(options),
        resetOlderBackfillSearchState,
        refreshTimelineAvailability: (pubkeyHex, currentPosts, expectedRequestId) =>
            refreshTimelineAvailability(pubkeyHex, currentPosts, expectedRequestId),
        repairJump: (request) => relationRepairCoordinator.repairJump(request),
    });

    const isSearchMode = $derived(state.searchQuery.length > 0);
    const {
        cancelCurrentViewRefetch,
        clearCurrentViewRefetchFeedback,
        scheduleCurrentViewRefetchMessageClearIfNeeded,
        refetchAroundCurrentView,
    } = createPostHistoryListingRepairController({
        state,
        getShow,
        getPubkeyHex,
        getRxNostr,
        getRelayConfig,
        canRefetchAroundCurrentView: () => canRefetchAroundCurrentView,
        clearContiguousProgress,
        refreshVisibleUntil: (pubkeyHex) => refreshVisibleUntil(pubkeyHex),
        startLocalRepairRead: (bounds) =>
            startLocalHistoryRead("repair-visible-range", bounds),
        extendVisibleUntilAfterRefetch:
            maybeExtendVisibleUntilFromCurrentViewRefetchResult,
        rebuildSearchResultsThroughPage: (page, query) =>
            rebuildSearchResultsThroughPage(page, query),
        isShowingLatestPage: () =>
            state.loadedPosts.length === 0
            || (!state.hasNewerLocal
                && state.listingMode === "contiguous"
                && state.sparseSource === null
                && state.loadedPosts.length <= pageSize),
        loadLatestVisiblePosts: (options) => loadLatestVisiblePosts(options),
        reloadVisibleWindowFromCurrentNewest: (options) => {
            // At the latest end, newly refetched newer posts join the window.
            // A saved-posts window has its own newer boundary, so it stays put.
            const includeNewer = !state.hasNewerLocal && state.sparseSource !== "saved";
            // Keep the viewport on the posts the user is looking at while the
            // window is replaced (the dialog captures and restores its anchor).
            return commitHistoryViewport(() => onLocalHistoryChanged(() =>
                reloadVisibleWindowFromCurrentNewest({ ...options, includeNewer })));
        },
        repairCurrentViewRelations: (request) =>
            relationRepairCoordinator.repairCurrentView(request),
        cancelCurrentViewRelationRepair: () =>
            relationRepairCoordinator.cancelCurrentViewRepair(),
        refreshTotalCount: (options) => refreshTotalCountFromRepository(options),
    });
    const isRefetchingAroundCurrentView = $derived(
        state.currentViewRefetchStatus === "refetching",
    );
    const posts = $derived(
        isSearchMode ? state.searchPosts : state.loadedPosts,
    );
    const displayTotalCount = $derived(
        isSearchMode ? state.searchTotalCount : state.totalCount,
    );
    const canGoPrevious = $derived(
        !isRefetchingAroundCurrentView && isSearchMode && state.searchPage > 1,
    );
    const canGoFirst = $derived(canGoPrevious);
    const canGoNext = $derived(
        !isRefetchingAroundCurrentView
        && !isSearchPageLoading
        && isSearchMode
        && state.searchHasNext,
    );
    const canLoadOlder = $derived(
        !isRefetchingAroundCurrentView
        && (isSearchMode
            ? !isSearchPageLoading && state.searchHasNext
            : state.hasOlderLocal),
    );
    const canLoadNewer = $derived(
        !isRefetchingAroundCurrentView && !isSearchMode && state.hasNewerLocal,
    );
    const canReturnToLatest = $derived(
        !isSearchMode
        && !isRefetchingAroundCurrentView
        && (state.listingMode === "sparse" || state.hasNewerLocal),
    );
    const visibleOldestCreatedAt = $derived(
        posts.length > 0 ? posts[posts.length - 1]?.createdAt ?? null : null,
    );
    const canJumpToOldest = $derived(
        !isSearchMode
        && !isRefetchingAroundCurrentView
        && state.hasOlderLocal
        && (
            state.listingMode === "sparse"
            || !(
                typeof visibleOldestCreatedAt === "number"
                && (
                    state.visibleUntil === null
                        ? state.hasJumpCacheAnchors
                        : visibleOldestCreatedAt < state.visibleUntil
                )
            )
        ),
    );
    const canFetchOlderFromRelays = $derived(
        !isSearchMode &&
        !!getPubkeyHex() &&
        !isRefetchingAroundCurrentView &&
        (foregroundFeedback !== null || (state.syncStatus !== "syncing" && state.syncStatus !== "older-syncing")) &&
        ((!!getRxNostr() && !externalReadBusy && !olderBackfillSearch.exhausted)
            || (!!settingsStore.localRelayUrl && localSessionGeneration === postHistoryLocalRelayService.getSessionGeneration() && !localReadBusy && localHasMore
                && postHistoryLocalRelayService.isConfigured(getPubkeyHex()))),
    );
    const isFetchingOlderFromRelays = $derived(
        !isSearchMode && state.syncStatus === "older-syncing",
    );
    const isFetchingFromRelays = $derived(
        !isSearchMode &&
        (state.syncStatus === "syncing" || state.syncStatus === "older-syncing"),
    );
    const showLocalExhaustedState = $derived(
        !isSearchMode &&
        state.listingMode === "contiguous" &&
        state.loadedPosts.length > 0 &&
        !state.hasOlderLocal &&
        state.syncStatus !== "syncing",
    );
    const showSavedPostsBoundary = $derived(
        !isSearchMode
        && state.syncStatus !== "syncing"
        && state.listingMode === "contiguous"
        && typeof state.visibleUntil === "number"
        && state.loadedPosts.length > 0
        && !state.hasOlderLocal
        && state.hasSavedPostsOutsideVisibleRange,
    );
    const canRefetchAroundCurrentView = $derived(
        !!getPubkeyHex() &&
        !!getRxNostr() &&
        !isSearchMode &&
        state.loadedPosts.length > 0 &&
        !isRefetchingAroundCurrentView &&
        !pendingOpenSync &&
        state.syncStatus !== "syncing" &&
        state.syncStatus !== "older-syncing",
    );
    const syncStatusMessageKey = $derived(
        !isSearchMode && state.syncStatus === "failed"
            ? "postHistory.syncFailed"
            : null,
    );
    const showSyncLoader = $derived(
        !isSearchMode &&
        (pendingOpenSync ||
            state.syncStatus === "syncing" ||
            state.syncStatus === "older-syncing"),
    );
    const showStatusLoader = $derived(
        showSyncLoader || isRefetchingAroundCurrentView,
    );
    const currentViewRefetchStatusMessageValues = $derived(
        state.currentViewRefetchStatus === "refetching"
            ? null
            : state.currentViewRefetchMessageValues,
    );

    function cancelCurrentSync(): void {
        pendingOpenSync = false;
        dialogOpenSync = false;
        foregroundFeedback?.resolve(false);
        foregroundFeedback = null;
        externalOperation += 1;
        externalReadBusy = false;
        localReadBusy = false;
        localFetchGeneration += 1;
        currentLocalFetchTask?.cancel();
        currentLocalFetchTask = null;
        openRefreshRequestId = null;
        openRefreshSince = undefined;
        fetchRequestId += 1;
        currentFetchTask?.cancel();
        currentFetchTask = null;
        if (state.syncStatus === "older-syncing") state.syncStatus = "idle";
    }

    function beginHistoryFeedback(loading: "syncing" | "older-syncing", peers: number, isDialogOpen = false) {
        dialogOpenSync = isDialogOpen;
        foregroundFeedback?.resolve(false);
        let resolve!: (changed: boolean) => void;
        const promise = new Promise<boolean>((done) => { resolve = done; });
        const feedback = { pending: peers, succeeded: false, changed: false, resolve, promise };
        foregroundFeedback = feedback;
        state.syncStatus = loading;
        return feedback;
    }

    function finishHistoryPeer(feedback: NonNullable<typeof foregroundFeedback>, success: boolean, changed: boolean): void {
        feedback.pending -= 1;
        feedback.succeeded ||= success;
        feedback.changed ||= success && changed;
        if (success || feedback.pending === 0) feedback.resolve(feedback.changed);
        if (foregroundFeedback !== feedback || isDestroyed || !getShow()) return;
        if (feedback.succeeded) state.syncStatus = feedback.changed ? "synced" : "idle";
        else if (feedback.pending === 0) state.syncStatus = "failed";
        scheduleSyncStatusMessageClearIfNeeded();
    }

    function commitHistoryViewport(apply: () => Promise<void>): Promise<void> {
        const commit = viewportCommitChain.then(apply);
        viewportCommitChain = commit.catch(() => undefined);
        return commit;
    }

    function resetLocalContinuity(): void {
        localFetchGeneration += 1;
        currentLocalFetchTask?.cancel();
        currentLocalFetchTask = null;
        localReadBusy = false;
        localBrowsingRanges = [];
        localBrowsingRevision = null;
        localNextUntil = null;
        localHasMore = true;
        clearContiguousProgress();
    }

    function startLocalHistoryRead(
        reason: "bootstrap" | "dialog-open-refresh" | "older-backfill" | "repair-visible-range",
        bounds: { since?: number; until?: number } = {},
        options: FetchOlderFromRelaysOptions = {},
    ): LocalRelayTask<LocalRelayHistoryReadResult> | null {
        const owner = getPubkeyHex();
        if (isDestroyed || !getShow() || !owner || !postHistoryLocalRelayService.isConfigured(owner)) return null;
        if (currentLocalFetchTask) return currentLocalFetchTask;
        if (reason === "older-backfill" && !localHasMore) return null;
        const generation = ++localFetchGeneration;
        const runtime = getRxNostr();
        const url = settingsStore.localRelayUrl;
        const sessionGeneration = postHistoryLocalRelayService.getSessionGeneration();
        const previousNextUntil = localNextUntil;
        const isActive = () => !isDestroyed && getShow() && getPubkeyHex() === owner
            && getRxNostr() === runtime && generation === localFetchGeneration
            && settingsStore.localRelayUrl === url && postHistoryLocalRelayService.getSessionGeneration() === sessionGeneration;
        // After a clear/session reset, a manual read starts at the latest page.
        const task = postHistoryLocalRelayService.read({ pubkeyHex: owner, reason,
            ...(reason === "older-backfill" && previousNextUntil === null ? {} : bounds),
            limit: reason === "dialog-open-refresh" ? POST_HISTORY_DIALOG_OPEN_REFRESH_LIMIT
                : reason === "repair-visible-range" ? POST_HISTORY_REPAIR_FETCH_LIMIT : POST_HISTORY_OLDER_FETCH_LIMIT,
            targets: state.loadedPosts.flatMap((post) => isSignedNostrEvent(post.rawEvent) ? [post.rawEvent] : []), isActive });
        localReadBusy = true;
        const committedTask: LocalRelayTask<LocalRelayHistoryReadResult> = { cancel: task.cancel, promise: task.promise.then(async (result) => {
            if (!result || !isActive() || result.sessionGeneration !== sessionGeneration) return null;
            if (await postHistoryRelayCoverageRepository.getLocalRevision(owner) !== result.localRevision || !isActive()) return null;
            // This query's meta write can seed a hint before its result arrives.
            // Decide head continuation from the cursor captured at request start.
            if (reason !== "repair-visible-range" && (reason !== "dialog-open-refresh" || previousNextUntil === null)) {
                localHasMore = result.hasMore && (reason !== "older-backfill"
                    || previousNextUntil === null || (result.nextUntil !== null && result.nextUntil < previousNextUntil));
                // A durable hint may have been restored while this head read was in flight.
                // Keep the oldest resume bound rather than overwriting it with the head cursor.
                if (result.nextUntil !== null) localNextUntil = Math.min(localNextUntil ?? result.nextUntil, result.nextUntil);
            }
            let browsingChanged = false;
            await commitHistoryViewport(() => isActive() ? onLocalHistoryChanged(async () => {
                if (!isActive()) return;
                if (await postHistoryRelayCoverageRepository.getLocalRevision(owner) !== result.localRevision || !isActive()) return;
                localBrowsingRevision = result.localRevision;
                const merged = getPostHistoryBrowsingContinuity(localBrowsingRanges, result.browsingRanges);
                browsingChanged = !arePostHistoryCoverageRangesEqual(merged, localBrowsingRanges);
                if (browsingChanged) localBrowsingRanges = merged;
                clearContiguousProgress();
                if (coverageAnchorCreatedAt === null) {
                    const entry = await postHistoryRepository.getLatestVisibleChunk({ pubkeyHex: owner, visibleUntil: null, limit: pageSize });
                    if (!isActive()) return;
                    coverageAnchorCreatedAt = entry.at(-1)?.createdAt ?? null;
                }
                await refreshVisibleUntil(owner);
                if (!isActive()) return;
                if (reason === "older-backfill" && state.loadedPosts.length) {
                    await loadOlderVisiblePosts({ anchorEventId: options.anchorEventId,
                        relayFetchViewportCommit: options.viewportCommit, useContiguousProgress: false });
                } else if (!state.loadedPosts.length || (state.loadedPosts.length <= pageSize
                    && !state.hasNewerLocal && state.sparseSource === null)) {
                    await loadLatestVisiblePosts({ forceTotalCount: true });
                } else {
                    const records = await reloadLoadedPostsByIds(owner, state.loadedPosts);
                    if (!isActive()) return;
                    setLoadedPosts(records);
                }
                if (!isActive()) return;
                refreshTotalCountFromRepository({ force: true });
                await refreshTimelineAvailability(owner);
                if (!isActive()) return;
                await refreshSavedPostsOutsideVisibleRange(owner, state.visibleUntil);
            }) : Promise.resolve());
            if (!isActive() || await postHistoryRelayCoverageRepository.getLocalRevision(owner) !== result.localRevision) return null;
            if (isActive() && result.eventIds.length) await onSavedAuthoredPosts(result.eventIds);
            return { ...result, changed: result.changed || browsingChanged };
        }).catch(() => null).finally(() => {
            if (currentLocalFetchTask === committedTask) { currentLocalFetchTask = null; localReadBusy = false; }
        }) };
        currentLocalFetchTask = committedTask;
        return committedTask;
    }

    /** Assigns loadedPosts, keeping the array and record objects whose content is unchanged. */
    function setLoadedPosts(nextPosts: PostHistoryRecord[]): void {
        const reconciled = reconcilePostHistoryRecords(state.loadedPosts, nextPosts);
        if (reconciled !== state.loadedPosts) {
            state.loadedPosts = reconciled;
        }
    }

    async function reloadLoadedPostsByIds(
        pubkeyHex: string,
        currentPosts: PostHistoryRecord[],
    ): Promise<PostHistoryRecord[]> {
        if (currentPosts.length === 0) {
            return [];
        }
        if (typeof postHistoryRepository.getByEventIdsForPubkey === "function") {
            const records = await postHistoryRepository.getByEventIdsForPubkey({
                pubkeyHex,
                eventIds: currentPosts.map((post) => post.eventId),
            });
            const byId = new Map(records.map((record) => [record.eventId, record]));
            return currentPosts.flatMap((post) => {
                const record = byId.get(post.eventId);
                return record?.pubkeyHex === pubkeyHex ? [record] : [];
            });
        }
        const records = await Promise.all(
            currentPosts.map((post) => postHistoryRepository.getByEventId(post.eventId)),
        );
        return records.flatMap((record) => record?.pubkeyHex === pubkeyHex ? [record] : []);
    }

    function clearContiguousProgress(): void {
        contiguousProgress = null;
    }

    function isCurrentFetchRequest(requestId: number): boolean {
        return requestId === fetchRequestId;
    }

    function isCurrentPostHistoryLoad(
        pubkeyHex: string,
        requestId: number,
    ): boolean {
        return getShow()
            && getPubkeyHex() === pubkeyHex
            && requestId === loadRequestId;
    }

    /**
     * A sparse page read for `windowPosts` may join only that window. Paths
     * such as patchDeletedPost replace loadedPosts without a new load
     * request; joining the stale window would drop their change, and
     * availability measured for it would not describe the current one.
     */
    function isCurrentSparsePageLoad(
        pubkeyHex: string,
        requestId: number,
        windowPosts: PostHistoryRecord[],
    ): boolean {
        return isCurrentPostHistoryLoad(pubkeyHex, requestId)
            && state.loadedPosts === windowPosts;
    }

    function resetFirstPostPaintState(): void {
        hasCompletedFirstPostPaint = false;
        mediaPrefetchReady = false;
        firstPaintPubkeyKey = null;
        lastPrefetchedMediaUrlsKey = null;
    }

    async function waitForFirstPostPaint(
        pubkeyHex: string,
        isCurrent: () => boolean,
        hasPosts: () => boolean,
    ): Promise<boolean> {
        await tick();
        if (!isCurrent()) {
            return false;
        }

        if (hasCompletedFirstPostPaint) {
            firstPaintPubkeyKey = resolveListingSnapshotKey(pubkeyHex);
            return true;
        }

        if (!hasPosts()) {
            hasCompletedFirstPostPaint = true;
            firstPaintPubkeyKey = resolveListingSnapshotKey(pubkeyHex);
            mediaPrefetchReady = true;
            return true;
        }

        await new Promise<void>((resolve) => {
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
        });
        if (!isCurrent()) {
            return false;
        }

        hasCompletedFirstPostPaint = true;
        firstPaintPubkeyKey = resolveListingSnapshotKey(pubkeyHex);
        mediaPrefetchReady = true;
        return true;
    }

    function clearSyncStatusMessageClearTimeout(): void {
        if (syncStatusMessageClearTimeout !== null) {
            clearTimeout(syncStatusMessageClearTimeout);
            syncStatusMessageClearTimeout = null;
        }
    }

    function scheduleSyncStatusMessageClearIfNeeded(): void {
        clearSyncStatusMessageClearTimeout();

        if (state.syncStatus !== "synced" && state.syncStatus !== "failed") {
            return;
        }

        syncStatusMessageClearTimeout = setTimeout(() => {
            if (state.syncStatus === "synced" || state.syncStatus === "failed") {
                state.syncStatus = "idle";
            }
            syncStatusMessageClearTimeout = null;
        }, 3500);
    }

    function resetSearchState(): void {
        searchLoadRequestId += 1;
        isSearchPageLoading = false;
        searchResultStatus = "idle";
        postHistoryLocalSearchService.clearCache?.();
        resetFirstPostPaintState();
        state.searchInput = "";
        state.searchQuery = "";
        state.searchPage = 1;
        state.searchPosts = [];
        state.searchTotalCount = 0;
        state.searchTotalCountKnown = false;
        state.searchHasNext = false;
        appliedSearchQuery = "";
        persistCurrentViewState();
        persistCurrentListingSnapshot();
    }

    function clearCurrentListingState(): void {
        clearContiguousProgress();
        invalidateTotalCountRequest();
        state.loadedPosts = [];
        setTotalCountState({ known: false, status: "unknown" });
        state.currentPage = 1;
        state.syncStatus = "idle";
        state.hasMoreRemote = false;
        state.nextUntil = null;
        state.lastDialogOpenRefreshAt = null;
        state.visibleUntil = null;
        coverageAnchorCreatedAt = null;
        quorumCoverage = [];
        restoredRanges = [];
        state.hasJumpCacheAnchors = false;
        state.hasOlderLocal = false;
        state.hasNewerLocal = false;
        state.listingMode = "contiguous";
        state.sparseSource = null;
        state.hasSavedPostsOutsideVisibleRange = false;
        state.latestOlderBackfillUiResult = null;
        isOlderLocalAvailabilityKnown = false;
        resetSearchState();
    }

    function canPersistStateForCurrentPubkey(): boolean {
        const currentPubkeyKey = resolveListingSnapshotKey(getPubkeyHex());
        return !!currentPubkeyKey && currentPubkeyKey === stateOwnerPubkeyKey;
    }

    function persistCurrentViewState(): void {
        if (!canPersistStateForCurrentPubkey()) {
            return;
        }

        writePersistedPostHistoryViewState(getPubkeyHex(), {
            searchInput: state.searchInput,
            searchQuery: state.searchQuery,
            currentPage: state.currentPage,
            searchPage: state.searchPage,
        });
    }

    function persistCurrentListingSnapshot(): void {
        if (!canPersistStateForCurrentPubkey()) {
            return;
        }

        writePersistedListingSnapshot(getPubkeyHex(), {
            loadedPosts: state.loadedPosts,
            searchPosts: state.searchPosts,
            searchQuery: state.searchQuery,
            totalCount: state.totalCount,
            totalCountKnown: state.totalCountKnown,
            totalCountFailed,
            searchTotalCount: state.searchTotalCount,
            searchTotalCountKnown: state.searchTotalCountKnown,
            searchHasNext: state.searchHasNext,
            hasMoreRemote: state.hasMoreRemote,
            nextUntil: state.nextUntil,
            lastDialogOpenRefreshAt: state.lastDialogOpenRefreshAt,
            visibleUntil: state.visibleUntil,
            coverageAnchorCreatedAt,
            hasJumpCacheAnchors: state.hasJumpCacheAnchors,
            hasOlderLocal: state.hasOlderLocal,
            hasNewerLocal: state.hasNewerLocal,
        });
    }

    function markStateOwner(pubkeyHex: string | null | undefined): void {
        stateOwnerPubkeyKey = resolveListingSnapshotKey(pubkeyHex);
    }

    function resetListingStateAfterLocalDelete(): void {
        resetLocalContinuity();
        coverageAnchorCreatedAt = null;
        quorumCoverage = [];
        restoredRanges = [];
        clearContiguousProgress();
        invalidateTotalCountRequest();
        relationRepairCoordinator.resetOlderRevealRepairContext();
        state.loadedPosts = [];
        state.searchPosts = [];
        setTotalCountState({ count: 0, known: true, status: "ready" });
        state.searchTotalCount = 0;
        state.searchTotalCountKnown = false;
        state.searchHasNext = false;
        state.currentPage = 1;
        state.searchPage = 1;
        state.hasMoreRemote = false;
        state.nextUntil = null;
        state.lastDialogOpenRefreshAt = null;
        state.visibleUntil = null;
        state.hasJumpCacheAnchors = false;
        state.hasOlderLocal = false;
        state.hasNewerLocal = false;
        state.listingMode = "contiguous";
        state.sparseSource = null;
        state.hasSavedPostsOutsideVisibleRange = false;
        state.syncStatus = "idle";
        resetOlderBackfillSearchState();
        clearCurrentViewRefetchFeedback();
        clearSyncStatusMessageClearTimeout();
        resetSearchState();
        hasStartedInitialSync = true;
    }

    function isSparseListingRestoreStateActive(): boolean {
        return state.listingMode === "sparse"
            && (state.sparseSource === "saved" || state.sparseSource === "jump");
    }

    function discardSparseListingRestoreState(): boolean {
        if (!isSparseListingRestoreStateActive()) {
            return false;
        }

        const pubkeyHex = getPubkeyHex();

        clearCurrentListingState();
        resetOlderBackfillSearchState();
        clearCurrentViewRefetchFeedback();
        clearSyncStatusMessageClearTimeout();

        clearPersistedPostHistoryViewStateForPubkey(pubkeyHex);
        writePersistedListingSnapshot(pubkeyHex, {
            ...DEFAULT_PERSISTED_POST_HISTORY_LISTING_SNAPSHOT,
        });

        return true;
    }

    function invalidatePendingLoadRequests(): void {
        clearContiguousProgress();
        loadRequestId += 1;
        searchLoadRequestId += 1;
        isSearchPageLoading = false;
        searchResultStatus = "idle";
    }

    function suspend(): void {
        coverageGeneration++;
        cancelCurrentSync();
        cancelCurrentViewRefetch();
        invalidatePendingLoadRequests();
        invalidateTotalCountRequest();
        initialLocalLoadGeneration++;
        if (initialLocalLoadStatus === "loading") {
            initialLocalLoadStatus = "idle";
            hasAttemptedInitialLocalLoad = false;
        }
        state.syncStatus = "idle";
        clearCurrentViewRefetchFeedback();
        clearSyncStatusMessageClearTimeout();
        relationRepairCoordinator.resetOlderRevealRepairContext();
    }
    function prepareForClose(): boolean {
        resetLocalContinuity();
        coverageGeneration += 1;
        const shouldClearAllSessionScrollState = discardSparseListingRestoreState();
        cancelCurrentSync();
        cancelCurrentViewRefetch();
        invalidatePendingLoadRequests();
        invalidateTotalCountRequest();
        postHistoryLocalSearchService.clearCache?.();
        relationRepairCoordinator.resetOlderRevealRepairContext();
        return shouldClearAllSessionScrollState;
    }

    function resetState(): void {
        resetLocalContinuity();
        coverageGeneration += 1;
        discardSparseListingRestoreState();
        cancelCurrentSync();
        cancelCurrentViewRefetch();
        invalidatePendingLoadRequests();
        invalidateTotalCountRequest();
        postHistoryLocalSearchService.clearCache?.();
        relationRepairCoordinator.resetOlderRevealRepairContext();
        state.syncStatus = "idle";
        resetOlderBackfillSearchState();
        clearCurrentViewRefetchFeedback();
        clearSyncStatusMessageClearTimeout();
        hasStartedInitialSync = false;
        forceDialogOpenRefreshAfterLocalPost = false;
        hasAttemptedInitialLocalLoad = false;
        initialLocalLoadKey = null;
        initialLocalLoadGeneration += 1;
        initialLocalLoadStatus = "idle";
        searchResultsInitialized = false;
    }

    function updateRelayHistoryCursor(
        result: PostHistoryRelayFetchResult,
    ): void {
        const canContinue = canContinueRelayHistory(result);
        state.hasMoreRemote = canContinue;
        state.nextUntil = canContinue ? result.nextUntil : null;
    }

    function updateRelayHistoryCursorAfterDialogRefresh(
        result: PostHistoryRelayFetchResult,
    ): void {
        const canContinue = canContinueRelayHistory(result);
        if (!canContinue) {
            return;
        }

        if (state.nextUntil === null) {
            state.hasMoreRemote = true;
            state.nextUntil = result.nextUntil;
        }
    }

    async function readContinuityRecords(pubkeyHex: string) {
        // One snapshot also keeps every source observable by liveQuery.
        const url = getLocalBrowsingUrl();
        return ehagakiDb.transaction("r", postHistoryContinuityTables(ehagakiDb), async () => {
            const [revision, coverage, restored, local] = await Promise.all([
                getPostHistoryLocalRevision(ehagakiDb, pubkeyHex),
                postHistoryRelayCoverageRepository.get(pubkeyHex, POST_HISTORY_VISIBLE_KINDS_KEY),
                postHistoryImportedRangesRepository.get(pubkeyHex, POST_HISTORY_VISIBLE_KINDS_KEY),
                url
                    ? postHistoryLocalBrowsingRangesRepository.get(pubkeyHex, POST_HISTORY_VISIBLE_KINDS_KEY, url)
                    : Promise.resolve(null),
            ]);
            return [coverage, restored, revision, local, url] as const;
        });
    }

    function getLocalBrowsingUrl(): string | null {
        return getAppRuntimeEnvironment().runtimeKind === "standalone"
            ? normalizeLocalRelayUrl(settingsStore.localRelayUrl ?? "") : null;
    }

    function restoreLocalBrowsingRecord(record: PostHistoryLocalBrowsingRanges | null): void {
        if (!record || record.localRelayUrl !== getLocalBrowsingUrl() || record.localRevision !== observedLocalRevision) return;
        // A liveQuery callback can finish its revision read after a newer page
        // commits. Evidence only grows within this URL/revision; an older
        // snapshot must not retract continuity already adopted by the listing.
        const nextLocalRanges = getPostHistoryBrowsingContinuity(
            localBrowsingRevision === record.localRevision ? localBrowsingRanges : [],
            record.browsingRanges,
        );
        if (!arePostHistoryCoverageRangesEqual(localBrowsingRanges, nextLocalRanges)) {
            localBrowsingRanges = nextLocalRanges;
        }
        localBrowsingRevision = record.localRevision;
        // Never restore a hasMore/exhausted decision. A new session can recheck the relay.
        if (record.resumeHint) localNextUntil = localNextUntil === null ? record.resumeHint.nextUntil
            : Math.min(localNextUntil, record.resumeHint.nextUntil);
    }

    function currentLocalBrowsingRanges(): PostHistoryCoverageRange[] {
        return localBrowsingRevision === observedLocalRevision && getLocalBrowsingUrl()
            ? localBrowsingRanges : [];
    }

    /**
     * Reads coverage, imported ranges, local revision and local browsing
     * ranges in one transaction and adopts them. Returns null when the
     * listing moved on (account, visibility or coverage generation) meanwhile.
     */
    async function applyContinuitySnapshot(pubkeyHex: string): Promise<ContinuitySnapshot | null> {
        if (isDestroyed) return null;
        const generation = coverageGeneration;
        const relays = resolvePostHistoryAuthoredRelayUrls(getRelayConfig());
        const [record, restored, revision, local, url] = await readContinuityRecords(pubkeyHex);
        if (revision !== restored.localRevision) return null;
        if (isDestroyed || generation !== coverageGeneration || !getShow() || getPubkeyHex() !== pubkeyHex) return null;
        const ranges = getPostHistoryQuorumCoverage(record.relays, relays);
        if (!arePostHistoryCoverageRangesEqual(quorumCoverage, ranges)) quorumCoverage = ranges;
        if (!arePostHistoryCoverageRangesEqual(restoredRanges, restored.ranges)) restoredRanges = restored.ranges;
        if (observedLocalRevision !== null && observedLocalRevision !== revision) resetLocalContinuity();
        observedLocalRevision = revision;
        if (url === getLocalBrowsingUrl()) restoreLocalBrowsingRecord(local);
        const external = getPostHistoryBrowsingContinuity(ranges, restored.ranges);
        return {
            expectedLocalRevision: revision,
            externalContinuity: external,
            browsingContinuity: getPostHistoryBrowsingContinuity(external, currentLocalBrowsingRanges()),
            restoredRanges: [...restored.ranges],
        };
    }

    async function readExternalContinuity(pubkeyHex: string): Promise<PostHistoryCoverageRange[]> {
        return (await applyContinuitySnapshot(pubkeyHex))?.externalContinuity ?? [];
    }

    /** applyContinuitySnapshot, plus the visibleUntil it implies (also published to state). */
    async function readContinuitySnapshot(
        pubkeyHex: string,
    ): Promise<(ContinuitySnapshot & { visibleUntil: number | null }) | null> {
        const generation = coverageGeneration;
        const snapshot = await applyContinuitySnapshot(pubkeyHex);
        if (!snapshot) return null;
        const visibleUntil = coverageAnchorCreatedAt === null
            ? await readCertifiedVisibleUntil(pubkeyHex)
            : getPostHistoryConnectedCoverageUntil(snapshot.browsingContinuity, coverageAnchorCreatedAt);
        if (!isDestroyed && generation === coverageGeneration && getShow() && getPubkeyHex() === pubkeyHex) {
            state.visibleUntil = visibleUntil;
        }
        return { ...snapshot, visibleUntil };
    }

    async function readBrowsingContinuity(pubkeyHex: string): Promise<PostHistoryCoverageRange[]> {
        const external = await readExternalContinuity(pubkeyHex);
        return getPostHistoryBrowsingContinuity(external, currentLocalBrowsingRanges());
    }

    async function readExternalVisibleUntil(pubkeyHex: string): Promise<number | null> {
        if (coverageAnchorCreatedAt === null) return readVisibleUntil(pubkeyHex);
        return getPostHistoryConnectedCoverageUntil(await readExternalContinuity(pubkeyHex), coverageAnchorCreatedAt);
    }

    async function readCertifiedVisibleUntil(pubkeyHex: string): Promise<number | null> {
        return (await postHistoryVisibleRangeRepository.get(pubkeyHex, POST_HISTORY_VISIBLE_KINDS_KEY))?.visibleUntil ?? null;
    }

    async function readVisibleUntil(pubkeyHex: string): Promise<number | null> {
        if (coverageAnchorCreatedAt === null) {
            // Legacy state may limit the entry window, but never certifies its continuation.
            return readCertifiedVisibleUntil(pubkeyHex);
        }
        const anchor = coverageAnchorCreatedAt;
        return getPostHistoryConnectedCoverageUntil(await readBrowsingContinuity(pubkeyHex), anchor);
    }

    async function resolveVisibleUntilForSavedOlderPosts(
        pubkeyHex: string,
    ): Promise<number | null> {
        const headCreatedAt = state.loadedPosts[0]?.createdAt;
        if (typeof headCreatedAt === "number") {
            const coveredSince = mergePostHistoryCoverageRanges(await readExternalContinuity(pubkeyHex))
                .find((range) => range.since <= headCreatedAt && range.until >= headCreatedAt)
                ?.since;
            if (typeof coveredSince === "number") return coveredSince;
        }

        if (
            contiguousProgress?.pubkeyHex === pubkeyHex
            && typeof contiguousProgress.visibleUntil === "number"
        ) {
            return contiguousProgress.visibleUntil;
        }

        return refreshVisibleUntil(pubkeyHex);
    }

    async function createAuthoredScope(pubkeyHex: string, rxNostr: RxNostr, requestId: number, kinds = [...POST_HISTORY_FETCH_KINDS] as number[]) {
        const relayConfig = getRelayConfig();
        const generation = coverageGeneration;
        return createPostHistoryAuthoredFetchScope({ ownerPubkeyHex: pubkeyHex, rxNostr, kinds, relayConfig,
            getRelayConfig, isActive: () => generation === coverageGeneration && isCurrentFetchRequest(requestId)
                && getShow() && getPubkeyHex() === pubkeyHex && getRxNostr() === rxNostr });
    }

    async function refreshVisibleUntil(
        pubkeyHex: string,
        expectedRequestId: number | null = null,
    ): Promise<number | null> {
        const generation = coverageGeneration;
        const visibleUntil = await readVisibleUntil(pubkeyHex);

        if (
            !isDestroyed && generation === coverageGeneration && getShow()
            && getPubkeyHex() === pubkeyHex
            && (expectedRequestId === null || expectedRequestId === loadRequestId)
        ) {
            state.visibleUntil = visibleUntil;
        }

        return visibleUntil;
    }

    async function refreshJumpCacheAnchorAvailability(
        pubkeyHex: string,
        expectedRequestId: number | null = null,
    ): Promise<boolean> {
        const anchors = await postHistoryJumpCacheAnchorRepository.getForPubkey(
            pubkeyHex,
            {
                maxCount: 1,
            },
        );
        const hasJumpCacheAnchors = anchors.length > 0;

        if (
            getShow()
            && getPubkeyHex() === pubkeyHex
            && (expectedRequestId === null || expectedRequestId === loadRequestId)
        ) {
            state.hasJumpCacheAnchors = hasJumpCacheAnchors;
        }

        return hasJumpCacheAnchors;
    }

    async function updateVisibleUntilFromFetch(pubkeyHex: string, _result: PostHistoryRelayFetchResult): Promise<number | null> {
        const generation = coverageGeneration;
        const requestId = fetchRequestId;
        const isCurrent = () => !isDestroyed && generation === coverageGeneration && requestId === fetchRequestId
            && getShow() && getPubkeyHex() === pubkeyHex;
        if (coverageAnchorCreatedAt === null) {
            const entryPosts = await postHistoryRepository.getLatestVisibleChunk({ pubkeyHex, visibleUntil: null, limit: pageSize });
            if (!isCurrent()) return null;
            coverageAnchorCreatedAt = entryPosts.length ? Math.min(...entryPosts.map((post) => post.createdAt)) : null;
        }
        const next = await readVisibleUntil(pubkeyHex);
        if (isCurrent()) state.visibleUntil = next;
        return next;
    }

    async function maybeExtendVisibleUntilFromCurrentViewRefetchResult(
        pubkeyHex: string,
        isCurrentRepairTask: () => boolean,
    ): Promise<number | null> {
        const generation = coverageGeneration;
        const next = await readVisibleUntil(pubkeyHex);
        if (!isDestroyed && generation === coverageGeneration && isCurrentRepairTask()
            && getShow() && getPubkeyHex() === pubkeyHex) state.visibleUntil = next;
        return next;
    }

    async function countVisiblePostsForProgress(
        pubkeyHex: string,
        visibleUntil: number | null,
    ): Promise<number> {
        if (typeof visibleUntil === "number") {
            return postHistoryRepository.countVisibleForPubkey(
                pubkeyHex,
                visibleUntil,
            );
        }

        const pendingTotalCount = currentTotalCountRequest;
        if (pendingTotalCount?.pubkeyHex === pubkeyHex) {
            await pendingTotalCount.promise;
            if (state.totalCountKnown) {
                return state.totalCount;
            }
        }

        if (state.totalCountKnown) {
            return state.totalCount;
        }

        return postHistoryRepository.countForPubkey(pubkeyHex);
    }

    function isContiguousProgressShapeValid(
        pubkeyHex: string,
        snapshot: ContiguousProgressSnapshot,
    ): boolean {
        if (
            isSearchMode
            || state.listingMode !== "contiguous"
            || state.sparseSource !== null
            || getPubkeyHex() !== pubkeyHex
            || state.visibleUntil !== snapshot.visibleUntil
        ) {
            return false;
        }

        const oldestCursor = toTimelineCursor(
            state.loadedPosts[state.loadedPosts.length - 1],
        );
        return sameTimelineCursor(oldestCursor, snapshot.oldestCursor);
    }

    /** The listing still shows the window `snapshot` describes, and no post changed since. */
    function isContiguousProgressConsistent(
        pubkeyHex: string,
        snapshot: ContiguousProgressSnapshot,
    ): boolean {
        return snapshot.pubkeyHex === pubkeyHex
            && isContiguousProgressShapeValid(pubkeyHex, snapshot)
            && getPostHistorySearchRevision(pubkeyHex) === snapshot.revision;
    }

    /**
     * Synchronous re-check after a query that started from a snapshot
     * validateContiguousProgress accepted. A post write bumps the search
     * revision and an adopted coverage change moves state.visibleUntil, so
     * the asynchronous recount need not repeat. Coverage committed but not yet
     * adopted reaches the listing through its liveQuery afterwards.
     */
    function isContiguousProgressStillCurrent(
        pubkeyHex: string,
        snapshot: ContiguousProgressSnapshot,
    ): boolean {
        return contiguousProgress === snapshot
            && isContiguousProgressConsistent(pubkeyHex, snapshot);
    }

    async function validateContiguousProgress(
        pubkeyHex: string,
        expectedRequestId: number,
    ): Promise<ContiguousProgressSnapshot | null> {
        const snapshot = contiguousProgress;
        if (!snapshot || !isContiguousProgressConsistent(pubkeyHex, snapshot)) {
            return null;
        }

        const visibleUntil = await refreshVisibleUntil(
            pubkeyHex,
            expectedRequestId,
        );
        if (
            !getShow()
            || getPubkeyHex() !== pubkeyHex
            || expectedRequestId !== loadRequestId
            || !isContiguousProgressShapeValid(pubkeyHex, snapshot)
        ) {
            return null;
        }

        const [revision, totalVisibleCount] = await Promise.all([
            Promise.resolve(getPostHistorySearchRevision(pubkeyHex)),
            countVisiblePostsForProgress(pubkeyHex, visibleUntil),
        ]);
        if (
            !isContiguousProgressShapeValid(pubkeyHex, snapshot)
            || revision !== snapshot.revision
            || totalVisibleCount !== snapshot.totalVisibleCount
        ) {
            return null;
        }

        return snapshot;
    }

    async function establishContiguousProgress(
        pubkeyHex: string,
        requestId: number,
        latestPosts: PostHistoryRecord[],
        visibleUntil: number | null,
        revisionBeforeQuery: number,
    ): Promise<boolean> {
        clearContiguousProgress();
        if (
            latestPosts.length === 0
            || !getShow()
            || getPubkeyHex() !== pubkeyHex
            || requestId !== loadRequestId
            || state.listingMode !== "contiguous"
            || state.sparseSource !== null
        ) {
            return false;
        }

        const totalVisibleCount = await countVisiblePostsForProgress(
            pubkeyHex,
            visibleUntil,
        );
        // The snapshot retains the display floor; every use validates against
        // fresh persisted coverage before querying an older page.
        const currentVisibleUntil = state.visibleUntil;
        const revisionAfterQuery = getPostHistorySearchRevision(pubkeyHex);
        if (
            revisionAfterQuery !== revisionBeforeQuery
            || currentVisibleUntil !== visibleUntil
            || !getShow()
            || getPubkeyHex() !== pubkeyHex
            || requestId !== loadRequestId
            || state.listingMode !== "contiguous"
            || state.sparseSource !== null
            || state.loadedPosts[0]?.eventId !== latestPosts[0]?.eventId
            || state.loadedPosts[state.loadedPosts.length - 1]?.eventId !==
                latestPosts[latestPosts.length - 1]?.eventId
        ) {
            return false;
        }

        const oldestCursor = toTimelineCursor(
            latestPosts[latestPosts.length - 1],
        );
        if (!oldestCursor) {
            return false;
        }

        contiguousProgress = {
            pubkeyHex,
            visibleUntil,
            revision: revisionAfterQuery,
            totalVisibleCount,
            reachedVisibleCount: latestPosts.length,
            oldestCursor,
            latestEventId: latestPosts[0]?.eventId ?? null,
        };
        return true;
    }

    async function reconcileContiguousProgressAfterDatabaseChange(
        pubkeyHex: string,
        visibleUntil: number | null,
        options: { preserveReachedVisibleCount: boolean },
    ): Promise<boolean> {
        const snapshot = contiguousProgress;
        if (
            !snapshot
            || snapshot.pubkeyHex !== pubkeyHex
            || isSearchMode
            || state.listingMode !== "contiguous"
            || state.sparseSource !== null
            || getPubkeyHex() !== pubkeyHex
        ) {
            return false;
        }

        // Only the older relay backfill path can prove that new visible
        // records are strictly older than the current cursor. Other DB
        // changes may add or reorder records above the cursor and must rebase.
        if (!options.preserveReachedVisibleCount) {
            return false;
        }

        const oldestCursor = toTimelineCursor(
            state.loadedPosts[state.loadedPosts.length - 1],
        );
        if (!sameTimelineCursor(oldestCursor, snapshot.oldestCursor)) {
            return false;
        }

        const totalVisibleCount = await countVisiblePostsForProgress(
            pubkeyHex,
            visibleUntil,
        );
        if (
            !getShow()
            || getPubkeyHex() !== pubkeyHex
            || !sameTimelineCursor(
                oldestCursor,
                toTimelineCursor(state.loadedPosts[state.loadedPosts.length - 1]),
            )
        ) {
            return false;
        }

        contiguousProgress = {
            ...snapshot,
            visibleUntil,
            revision: getPostHistorySearchRevision(pubkeyHex),
            totalVisibleCount,
        };
        return true;
    }

    async function rebaseContiguousProgress(): Promise<void> {
        clearContiguousProgress();
        await loadLatestVisiblePosts({ forceWindowReplacement: true });
    }

    function isSparseListingContext(
        visibleUntil: number | null,
        currentPosts: PostHistoryRecord[] = state.loadedPosts,
    ): boolean {
        if (state.listingMode === "sparse") {
            return true;
        }

        if (state.hasJumpCacheAnchors) {
            return true;
        }

        const currentOldestCreatedAt =
            currentPosts.length > 0
                ? currentPosts[currentPosts.length - 1]?.createdAt ?? null
                : null;
        if (typeof currentOldestCreatedAt !== "number") {
            return false;
        }

        return visibleUntil === null
            ? state.hasJumpCacheAnchors
            : currentOldestCreatedAt < visibleUntil;
    }

    function setTotalCountState({
        count,
        known,
        status,
    }: {
        count?: number;
        known: boolean;
        status: PostHistoryTotalCountStatus;
    }): void {
        if (typeof count === "number") {
            state.totalCount = count;
        }
        state.totalCountKnown = known;
        state.totalCountStatus = status;
    }

    function invalidateTotalCountRequest(): void {
        totalCountRequestId += 1;
        currentTotalCountRequest = null;
        setTotalCountState({
            known: state.totalCountKnown,
            status: state.totalCountKnown ? "ready" : "unknown",
        });
    }

    function requestTotalCount(
        pubkeyHex: string,
        { force = false }: { force?: boolean } = {},
    ): void {
        if (!getShow() || getPubkeyHex() !== pubkeyHex) {
            return;
        }

        if (!force && currentTotalCountRequest?.pubkeyHex === pubkeyHex) {
            return;
        }

        const requestId = ++totalCountRequestId;
        setTotalCountState({
            known: state.totalCountKnown,
            status: state.totalCountKnown ? "refreshing" : "loading",
        });

        const promise = postHistoryRepository.countForPubkey(pubkeyHex)
            .then((count) => {
                if (
                    requestId !== totalCountRequestId
                    || !getShow()
                    || getPubkeyHex() !== pubkeyHex
                ) {
                    return;
                }

                setTotalCountState({
                    count,
                    known: true,
                    status: "ready",
                });
            })
            .catch(() => {
                if (
                    requestId !== totalCountRequestId
                    || !getShow()
                    || getPubkeyHex() !== pubkeyHex
                ) {
                    return;
                }

                setTotalCountState({
                    known: state.totalCountKnown,
                    status: "failed",
                });
            })
            .finally(() => {
                if (currentTotalCountRequest?.requestId === requestId) {
                    currentTotalCountRequest = null;
                }
            });

        currentTotalCountRequest = { requestId, pubkeyHex, promise };
    }

    function refreshTotalCountFromRepository(
        { force = false }: { force?: boolean } = {},
    ): void {
        const pubkeyHex = getPubkeyHex();
        if (!pubkeyHex || !getShow()) {
            return;
        }

        requestTotalCount(pubkeyHex, { force });
    }

    async function refreshSavedPostsOutsideVisibleRange(
        pubkeyHex: string,
        visibleUntil: number | null,
        expectedRequestId: number | null = null,
        expectedFetchRequestId: number | null = null,
    ): Promise<void> {
        const hasSavedPostsOutsideVisibleRange = typeof visibleUntil === "number"
            ? await postHistoryRepository.hasPostsBeforeCreatedAt(
                pubkeyHex,
                visibleUntil,
            )
            : false;
        if (
            !getShow()
            || getPubkeyHex() !== pubkeyHex
            || (expectedRequestId !== null && expectedRequestId !== loadRequestId)
            || (
                expectedFetchRequestId !== null
                && !isCurrentFetchRequest(expectedFetchRequestId)
            )
        ) {
            return;
        }

        state.hasSavedPostsOutsideVisibleRange = hasSavedPostsOutsideVisibleRange;
    }

    function trimVisiblePosts(
        nextPosts: PostHistoryRecord[],
        direction: "older" | "newer",
    ): PostHistoryRecord[] {
        if (nextPosts.length <= maxVisiblePosts) {
            return nextPosts;
        }

        return direction === "older"
            ? nextPosts.slice(nextPosts.length - maxVisiblePosts)
            : nextPosts.slice(0, maxVisiblePosts);
    }

    function mergeOlderVisiblePostsForState(
        currentPosts: PostHistoryRecord[],
        olderPosts: PostHistoryRecord[],
        anchorEventId?: string | null,
    ): OlderVisiblePostsMergeResult {
        return mergeOlderVisiblePosts({
            currentPosts,
            olderPosts,
            anchorEventId,
            maxVisiblePosts,
            keepAbove: pageSize,
        });
    }

    async function refreshTimelineAvailability(
        pubkeyHex: string,
        currentPosts: PostHistoryRecord[] = state.loadedPosts,
        expectedRequestId: number | null = null,
        options: {
            skipOlderCheck?: boolean;
            deferDuringOlderRelayFetch?: boolean;
            retried?: boolean;
        } = {},
    ): Promise<void> {
        const generation = coverageGeneration;
        const syncRequestId = fetchRequestId;
        if (isDestroyed || !getShow()) {
            return;
        }
        if (options.deferDuringOlderRelayFetch && isFetchingOlderFromRelays) {
            return;
        }
        if (currentPosts.length === 0) {
            if (
                getShow() &&
                getPubkeyHex() === pubkeyHex &&
                (expectedRequestId === null || expectedRequestId === loadRequestId)
            ) {
                state.hasOlderLocal = false;
                state.hasNewerLocal = false;
            }
            return;
        }

        const newestCursor = toTimelineCursor(currentPosts[0]);
        const oldestCursor = toTimelineCursor(currentPosts[currentPosts.length - 1]);
        const visibleUntil = state.visibleUntil;
        const newerPostsPromise = state.sparseSource === "saved" && typeof visibleUntil === "number"
            ? newestCursor
                ? postHistoryRepository.getSparseChunk({
                    pubkeyHex,
                    visibleUntil,
                    cursor: newestCursor,
                    direction: "newer",
                    limit: 1,
                })
                : Promise.resolve([])
            : newestCursor
                ? postHistoryRepository.getNewerVisibleChunk({
                    pubkeyHex,
                    visibleUntil,
                    cursor: newestCursor,
                    limit: 1,
                })
                : Promise.resolve([]);
        const olderPostsPromise = options.skipOlderCheck
            ? Promise.resolve([])
            : state.sparseSource === "saved" && typeof visibleUntil === "number"
                ? oldestCursor
                    ? postHistoryRepository.getSparseChunk({
                        pubkeyHex,
                        visibleUntil,
                        cursor: oldestCursor,
                        direction: "older",
                        limit: 1,
                    })
                    : Promise.resolve([])
                : state.sparseSource === "jump"
                    ? oldestCursor
                        ? postHistoryRepository.getOlderVisibleChunk({
                            pubkeyHex,
                            visibleUntil: null,
                            cursor: oldestCursor,
                            limit: 1,
                        })
                        : Promise.resolve([])
                : oldestCursor
                    ? postHistoryRepository.getOlderVisibleChunk({
                        pubkeyHex,
                        visibleUntil,
                        cursor: oldestCursor,
                        limit: 1,
                    })
                    : Promise.resolve([]);
        const [newerPosts, olderPosts] = await Promise.all([
            newerPostsPromise,
            olderPostsPromise,
        ]);

        const measuredNewestEventId = currentPosts[0]?.eventId ?? null;
        const measuredOldestEventId = currentPosts[currentPosts.length - 1]?.eventId ?? null;
        const shownPosts = state.loadedPosts;
        const ownerIsCurrent = !isDestroyed
            && getShow()
            && getPubkeyHex() === pubkeyHex;
        const requestIsCurrent = expectedRequestId === null
            || expectedRequestId === loadRequestId;
        const retryRequestId = requestIsCurrent ? expectedRequestId : null;
        const showsMeasuredWindow = shownPosts.length === currentPosts.length
            && (shownPosts[0]?.eventId ?? null) === measuredNewestEventId
            && (shownPosts[shownPosts.length - 1]?.eventId ?? null) === measuredOldestEventId;
        if (!showsMeasuredWindow) {
            // The visible window may change while the IndexedDB availability
            // reads are in flight. Recheck the current window once so a stale
            // read cannot leave its navigation controls out of sync.
            if (options.retried || !ownerIsCurrent) {
                return;
            }
            return refreshTimelineAvailability(pubkeyHex, shownPosts, retryRequestId, {
                ...options,
                retried: true,
            });
        }

        if (visibleUntil !== state.visibleUntil) {
            if (options.retried || !ownerIsCurrent) {
                return;
            }
            return refreshTimelineAvailability(pubkeyHex, shownPosts, retryRequestId, {
                ...options,
                retried: true,
            });
        }

        const viewIsCurrent = ownerIsCurrent && requestIsCurrent;
        const deferredFetchChanged = options.deferDuringOlderRelayFetch
            && (isFetchingOlderFromRelays || syncRequestId !== fetchRequestId);
        if (generation !== coverageGeneration && !options.retried && ownerIsCurrent && !deferredFetchChanged) {
            // Coverage can be invalidated while the IndexedDB reads are in
            // flight (for example, by a completed import). Recheck once using
            // the latest visible window so the navigation flags reflect the
            // current coverage generation.
            return refreshTimelineAvailability(pubkeyHex, state.loadedPosts, retryRequestId, {
                ...options,
                retried: true,
            });
        }

        if (!requestIsCurrent && !options.retried && ownerIsCurrent && !deferredFetchChanged) {
            // A newer navigation request can supersede this read without
            // changing the visible window. Recheck that current window once
            // so stale availability flags do not hide its navigation controls.
            return refreshTimelineAvailability(pubkeyHex, state.loadedPosts, null, {
                ...options,
                retried: true,
            });
        }

        if (!viewIsCurrent || generation !== coverageGeneration || deferredFetchChanged) {
            return;
        }

        state.hasNewerLocal = newerPosts.length > 0;
        if (!options.skipOlderCheck) {
            state.hasOlderLocal = olderPosts.length > 0;
            isOlderLocalAvailabilityKnown = true;
        }
    }

    async function loadLatestVisiblePosts(
        {
            forceTotalCount = false,
            skipTotalCountRefresh = false,
            skipOlderAvailabilityCheck = false,
            awaitProgress = false,
            awaitAvailability = false,
            forceWindowReplacement = false,
        }: {
            forceTotalCount?: boolean;
            skipTotalCountRefresh?: boolean;
            skipOlderAvailabilityCheck?: boolean;
            awaitProgress?: boolean;
            awaitAvailability?: boolean;
            forceWindowReplacement?: boolean;
        } = {},
    ): Promise<void> {
        clearContiguousProgress();
        const pubkeyHex = getPubkeyHex();
        if (!pubkeyHex) {
            stateOwnerPubkeyKey = null;
            clearCurrentListingState();
            return;
        }

        const requestId = ++loadRequestId;
        let visibleUntil = await refreshVisibleUntil(pubkeyHex, requestId);
        const revisionBeforeLatestQuery = getPostHistorySearchRevision(pubkeyHex);
        const latestPosts = await postHistoryRepository.getLatestVisibleChunk({
            pubkeyHex,
            limit: pageSize,
            visibleUntil,
        });
        const isCurrent = () => isCurrentPostHistoryLoad(pubkeyHex, requestId);
        const preparation = prepareLocalPreviews?.(latestPosts, isCurrent);
        const publishPreviews = preparation && await preparation.catch(() => undefined);

        if (!isCurrent()) {
            return;
        }

        markStateOwner(pubkeyHex);
        state.listingMode = "contiguous";
        state.sparseSource = null;
        publishPreviews?.();
        if (forceWindowReplacement) {
            // A rebase must cancel in-flight loads, which detect a replaced
            // window by array identity, even when the content is unchanged.
            state.loadedPosts = [...reconcilePostHistoryRecords(state.loadedPosts, latestPosts)];
        } else {
            setLoadedPosts(latestPosts);
        }
        state.hasNewerLocal = false;
        isOlderLocalAvailabilityKnown = false;
        const nextCoverageAnchor = latestPosts.length > 0
            ? Math.min(...latestPosts.map((post) => post.createdAt)) : null;
        const needsCoverageProjection = coverageAnchorCreatedAt !== nextCoverageAnchor;
        // A rebuilt latest window must not inherit an older window's continuity
        // across an uncovered gap, even when that older coverage remains valid.
        coverageAnchorCreatedAt = nextCoverageAnchor;
        const projectionGeneration = coverageGeneration;
        const projectedVisibleUntilPromise = needsCoverageProjection
            ? readVisibleUntil(pubkeyHex).catch(() => undefined)
            : null;
        if (!await waitForFirstPostPaint(
            pubkeyHex,
            () => isCurrentPostHistoryLoad(pubkeyHex, requestId),
            () => state.loadedPosts.length > 0,
        )) {
            return;
        }
        if (needsCoverageProjection) {
            const projectedVisibleUntil = coverageGeneration === projectionGeneration && projectedVisibleUntilPromise
                ? await projectedVisibleUntilPromise
                : undefined;
            if (!isCurrentPostHistoryLoad(pubkeyHex, requestId)) return;
            if (projectedVisibleUntil !== undefined && coverageGeneration === projectionGeneration && !isDestroyed) {
                visibleUntil = projectedVisibleUntil;
                state.visibleUntil = projectedVisibleUntil;
            } else {
                visibleUntil = await refreshVisibleUntil(pubkeyHex, requestId);
                if (!isCurrentPostHistoryLoad(pubkeyHex, requestId)) return;
            }
        }
        if (!skipTotalCountRefresh) {
            refreshTotalCountFromRepository({ force: forceTotalCount });
        }

        void refreshJumpCacheAnchorAvailability(pubkeyHex, requestId).catch(() => {
            // Anchor availability is auxiliary and must not delay the first post.
        });

        const progressReady = establishContiguousProgress(
            pubkeyHex,
            requestId,
            latestPosts,
            visibleUntil,
            revisionBeforeLatestQuery,
        );
        let progressEstablished = false;
        if (awaitProgress) {
            progressEstablished = await progressReady.catch(() => {
                clearContiguousProgress();
                return false;
            });
        } else {
            void progressReady.catch(() => { clearContiguousProgress(); });
        }

        // Skip the query only when the snapshot can answer it; otherwise the
        // older-local value would stay unmeasured.
        const canSkipOlderAvailability =
            skipOlderAvailabilityCheck && progressEstablished && contiguousProgress !== null;
        if (skipOlderAvailabilityCheck && !canSkipOlderAvailability) {
            // A failed/stale rebase must not leave the previous window's
            // availability value visible while the safe query recomputes it.
            state.hasOlderLocal = false;
        } else if (canSkipOlderAvailability && contiguousProgress) {
            // The awaited snapshot describes this exact latest window, so its
            // remaining visible count is the authoritative older availability.
            state.hasOlderLocal =
                contiguousProgress.totalVisibleCount
                > contiguousProgress.reachedVisibleCount;
            isOlderLocalAvailabilityKnown = true;
        }

        const savedAvailability = refreshSavedPostsOutsideVisibleRange(
            pubkeyHex,
            visibleUntil,
            requestId,
        ).catch(() => {
            // Saved-range detection is auxiliary and must not delay the first post.
        });

        const timelineAvailability = refreshTimelineAvailability(
            pubkeyHex,
            latestPosts,
            requestId,
            { skipOlderCheck: canSkipOlderAvailability },
        )
            .then(() => {
                if (
                    !getShow()
                    || getPubkeyHex() !== pubkeyHex
                    || requestId !== loadRequestId
                ) {
                    return;
                }

                startOpenRelayFetchAfterLocalLoad(pubkeyHex, latestPosts);
            })
            .catch(() => {
                // Preserve the existing behavior: no relay refresh follows a
                // failed timeline availability check.
                if (getPubkeyHex() !== pubkeyHex || requestId !== loadRequestId) return;
                // Without a measurement, keep the current value usable so the
                // local end still offers relay continuation.
                isOlderLocalAvailabilityKnown = true;
            });
        latestWindowAvailabilityTail = timelineAvailability;
        if (awaitAvailability) await Promise.all([savedAvailability, timelineAvailability]);
    }

    /**
     * Reloads the shown window in place after a manual refetch. The top post is
     * read again by id so refetched updates replace the in-memory record, and
     * at the latest end (no newer local post) newly saved newer posts are
     * prepended so a refetch still shows them.
     */
    async function reloadVisibleWindowFromCurrentNewest(
        {
            skipTotalCountRefresh = false,
            includeNewer = false,
        }: { skipTotalCountRefresh?: boolean; includeNewer?: boolean } = {},
    ): Promise<void> {
        clearContiguousProgress();
        const pubkeyHex = getPubkeyHex();
        const currentPosts = state.loadedPosts;
        if (!pubkeyHex || currentPosts.length === 0) {
            await loadLatestVisiblePosts({ skipTotalCountRefresh });
            return;
        }

        const newestPost = currentPosts[0];
        const newestCursor = toTimelineCursor(newestPost);
        if (!newestCursor) {
            await loadLatestVisiblePosts({ skipTotalCountRefresh });
            return;
        }

        const requestId = ++loadRequestId;
        const revisionBeforeQuery = getPostHistorySearchRevision(pubkeyHex);
        const visibleUntil = await refreshVisibleUntil(pubkeyHex);
        // Only a window that is sparse itself ignores the display floor. Jump
        // cache anchors elsewhere must not let a contiguous window read across
        // an uncovered gap.
        const oldestCreatedAt = currentPosts[currentPosts.length - 1]?.createdAt;
        const isSparseContext = state.listingMode === "sparse"
            || (typeof visibleUntil === "number"
                && typeof oldestCreatedAt === "number"
                && oldestCreatedAt < visibleUntil);
        const windowVisibleUntil = isSparseContext ? null : visibleUntil;
        // Newer posts only fill free room, so the posts below the viewport are
        // never trimmed; anything beyond stays behind the newer affordance.
        const newerLimit = includeNewer
            ? Math.min(pageSize, Math.max(0, maxVisiblePosts - currentPosts.length))
            : 0;
        const [reloadedNewest, olderPosts, newerPosts] = await Promise.all([
            reloadLoadedPostsByIds(pubkeyHex, [newestPost]),
            currentPosts.length > 1
                ? postHistoryRepository.getOlderVisibleChunk({
                    pubkeyHex,
                    visibleUntil: windowVisibleUntil,
                    cursor: newestCursor,
                    limit: currentPosts.length - 1,
                })
                : Promise.resolve([]),
            newerLimit > 0
                ? postHistoryRepository.getNewerVisibleChunk({
                    pubkeyHex,
                    visibleUntil,
                    cursor: newestCursor,
                    limit: newerLimit,
                })
                : Promise.resolve([]),
        ]);

        if (!getShow() || requestId !== loadRequestId) {
            return;
        }

        const topPosts = reloadedNewest.filter((post) =>
            windowVisibleUntil === null || post.createdAt >= windowVisibleUntil);
        const nextPosts = [...newerPosts, ...topPosts, ...olderPosts];
        if (nextPosts.length === 0) {
            await loadLatestVisiblePosts({ skipTotalCountRefresh });
            return;
        }

        setLoadedPosts(nextPosts);
        if (!await waitForFirstPostPaint(
            pubkeyHex,
            () => isCurrentPostHistoryLoad(pubkeyHex, requestId),
            () => state.loadedPosts.length > 0,
        )) {
            return;
        }
        if (!skipTotalCountRefresh) {
            refreshTotalCountFromRepository();
        }
        // The window starts at the newest visible post only when the newer read
        // came back short; contiguous progress counts from there.
        if (newerLimit > 0 && !isSparseContext && newerPosts.length < newerLimit) {
            await establishContiguousProgress(
                pubkeyHex,
                requestId,
                nextPosts,
                visibleUntil,
                revisionBeforeQuery,
            );
            if (!isCurrentPostHistoryLoad(pubkeyHex, requestId)) {
                return;
            }
        }
        await refreshTimelineAvailability(pubkeyHex, nextPosts, requestId);
    }

    function shouldApplyPendingLatestRequest(
        pendingRequest: PendingPostHistoryLatestRequest | null,
        scrollState: PostHistoryDialogScrollState | null,
    ): pendingRequest is PendingPostHistoryLatestRequest {
        return !!pendingRequest
            && (!scrollState || pendingRequest.requestedAt > scrollState.savedAt);
    }

    async function refreshPreservedVisibleWindow(
        scrollState: PostHistoryDialogScrollState | null,
        pendingLatestRequest: PendingPostHistoryLatestRequest | null,
    ): Promise<void> {
        clearContiguousProgress();
        if (shouldApplyPendingLatestRequest(pendingLatestRequest, scrollState)) {
            onSessionScrollStateInvalidated();
            await loadLatestVisiblePosts();
            return;
        }

        const pubkeyHex = getPubkeyHex();
        const currentPosts = state.loadedPosts;
        const newestCursor = toTimelineCursor(currentPosts[0]);
        const oldestCursor = toTimelineCursor(
            currentPosts[currentPosts.length - 1],
        );
        if (!pubkeyHex || !getShow() || currentPosts.length === 0) {
            return;
        }

        const requestId = ++loadRequestId;
        const visibleUntil = await refreshVisibleUntil(pubkeyHex);
        const [newerPosts, olderPosts] = await Promise.all([
            newestCursor
                ? postHistoryRepository.getNewerVisibleChunk({
                    pubkeyHex,
                    visibleUntil,
                    cursor: newestCursor,
                    limit: 1,
                })
                : Promise.resolve([]),
            oldestCursor
                ? postHistoryRepository.getOlderVisibleChunk({
                    pubkeyHex,
                    visibleUntil,
                    cursor: oldestCursor,
                    limit: 1,
                })
                : Promise.resolve([]),
        ]);
        if (!getShow() || requestId !== loadRequestId) {
            return;
        }

        state.hasNewerLocal = newerPosts.length > 0;
        state.hasOlderLocal = olderPosts.length > 0;
        // Leave isOlderLocalAvailabilityKnown to refreshTimelineAvailability below.
        // Setting it here lets the bottom edge start a relay continuation before
        // the open refresh starts; that refresh then supersedes the continuation
        // and discards its result, wasting a relay request.
        if (!await waitForFirstPostPaint(
            pubkeyHex,
            () => isCurrentPostHistoryLoad(pubkeyHex, requestId),
            () => state.loadedPosts.length > 0,
        )) {
            return;
        }
        refreshTotalCountFromRepository();
        await refreshTimelineAvailability(pubkeyHex, state.loadedPosts, requestId);
        if (!isCurrentPostHistoryLoad(pubkeyHex, requestId)) {
            return;
        }
        startOpenRelayFetchAfterLocalLoad(pubkeyHex, state.loadedPosts);
    }

    function getNormalSessionScrollStateForCurrentPubkey(): PostHistoryDialogScrollState | null {
        const scrollState = getSessionScrollState();
        if (
            !scrollState ||
            scrollState.mode !== "normal" ||
            scrollState.pubkeyHex !== getPubkeyHex()
        ) {
            return null;
        }

        return scrollState;
    }

    function canPreserveSessionVisibleWindow(
        scrollState: PostHistoryDialogScrollState | null,
    ): scrollState is PostHistoryDialogScrollState {
        if (isSearchMode || state.loadedPosts.length === 0) {
            return false;
        }

        if (!scrollState) {
            return false;
        }

        return state.loadedPosts.some(
            (post) => post.eventId === scrollState.anchor.eventId,
        );
    }

    async function loadVisibleWindowAroundSessionAnchor(
        scrollState: PostHistoryDialogScrollState,
    ): Promise<boolean> {
        clearContiguousProgress();
        const pubkeyHex = getPubkeyHex();
        if (!pubkeyHex || !getShow()) {
            return false;
        }

        const requestId = ++loadRequestId;
        const visibleUntil = await refreshVisibleUntil(pubkeyHex);
        const restoredPosts = await postHistoryRepository.getVisibleChunkAroundEventId({
                pubkeyHex,
                visibleUntil,
                eventId: scrollState.anchor.eventId,
                limit: maxVisiblePosts,
                keepAbove: pageSize,
            });

        if (!getShow() || requestId !== loadRequestId) {
            return false;
        }

        if (restoredPosts.length === 0) {
            onSessionScrollStateInvalidated();
            await loadLatestVisiblePosts();
            return false;
        }

        const isCurrent = () => isCurrentPostHistoryLoad(pubkeyHex, requestId);
        const preparation = prepareLocalPreviews?.(restoredPosts, isCurrent);
        const publishPreviews = preparation && await preparation.catch(() => undefined);
        if (!isCurrent()) return false;
        publishPreviews?.();
        setLoadedPosts(restoredPosts);
        if (!await waitForFirstPostPaint(
            pubkeyHex,
            () => isCurrentPostHistoryLoad(pubkeyHex, requestId),
            () => state.loadedPosts.length > 0,
        )) {
            return false;
        }
        refreshTotalCountFromRepository();
        await refreshTimelineAvailability(pubkeyHex, restoredPosts, requestId);
        if (!isCurrentPostHistoryLoad(pubkeyHex, requestId)) {
            return false;
        }
        void startOpenRelayFetchAfterLocalLoad(pubkeyHex, restoredPosts);
        return true;
    }

    async function loadOlderVisiblePosts(
        options: LoadOlderVisiblePostsOptions = {},
    ): Promise<boolean> {
        const currentLoadedPosts = state.loadedPosts;
        const metrics = options.metrics;
        if (metrics) {
            metrics.loadedPostsBeforeLength = currentLoadedPosts.length;
            metrics.loadedPostsAfterLength = currentLoadedPosts.length;
            metrics.olderPostsLength = 0;
            metrics.visibleOldestBefore =
                currentLoadedPosts.length > 0
                    ? currentLoadedPosts[currentLoadedPosts.length - 1]?.createdAt ?? null
                    : null;
            metrics.visibleOldestAfter =
                currentLoadedPosts.length > 0
                    ? currentLoadedPosts[currentLoadedPosts.length - 1]?.createdAt ?? null
                    : null;
            metrics.didTrimForOlderAppend = false;
            metrics.didDeferOlderPosts = false;
            metrics.maxVisiblePosts = maxVisiblePosts;
        }

        const pubkeyHex = getPubkeyHex();
        const oldestCursor = toTimelineCursor(
            state.loadedPosts[state.loadedPosts.length - 1],
        );
        if (!pubkeyHex || !oldestCursor) {
            await loadLatestVisiblePosts();
            if (metrics) {
                metrics.loadedPostsAfterLength = state.loadedPosts.length;
                metrics.olderPostsLength = state.loadedPosts.length;
                metrics.visibleOldestAfter =
                    state.loadedPosts.length > 0
                        ? state.loadedPosts[state.loadedPosts.length - 1]?.createdAt ?? null
                        : null;
            }
            return state.loadedPosts.length > 0;
        }

        const useContiguousProgress = options.useContiguousProgress !== false
            && contiguousProgress !== null;
        const progressToExtend = options.preserveContiguousProgressAfterDatabaseChange
            ? contiguousProgress
            : null;

        const requestId = ++loadRequestId;
        const progress = useContiguousProgress
            ? await validateContiguousProgress(pubkeyHex, requestId)
            : null;
        if (useContiguousProgress && !progress) {
            await rebaseContiguousProgress();
            if (metrics) {
                metrics.loadedPostsAfterLength = state.loadedPosts.length;
                metrics.visibleOldestAfter = state.loadedPosts.length > 0
                    ? state.loadedPosts[state.loadedPosts.length - 1]?.createdAt ?? null
                    : null;
            }
            return false;
        }

        const visibleUntil = progress?.visibleUntil ??
            await refreshVisibleUntil(pubkeyHex, requestId);
        const remainingVisibleCount = progress
            ? Math.max(
                0,
                progress.totalVisibleCount - progress.reachedVisibleCount,
            )
            : pageSize;
        if (progress && remainingVisibleCount === 0) {
            state.hasOlderLocal = false;
            if (metrics) {
                metrics.loadedPostsAfterLength = state.loadedPosts.length;
                metrics.visibleOldestAfter = state.loadedPosts.length > 0
                    ? state.loadedPosts[state.loadedPosts.length - 1]?.createdAt ?? null
                    : null;
            }
            await refreshTimelineAvailability(
                pubkeyHex,
                state.loadedPosts,
                requestId,
                { skipOlderCheck: true },
            );
            return false;
        }

        const queryLimit = Math.min(pageSize, remainingVisibleCount);
        const olderPosts = await postHistoryRepository.getOlderVisibleChunk({
            pubkeyHex,
            visibleUntil,
            cursor: oldestCursor,
            limit: queryLimit,
        });
        const isCurrent = () => isCurrentPostHistoryLoad(pubkeyHex, requestId)
            && state.loadedPosts === currentLoadedPosts;
        const preparation = prepareLocalPreviews?.(olderPosts, isCurrent);
        const publishPreviews = preparation && await preparation.catch(() => undefined);
        if (metrics) {
            metrics.olderPostsLength = olderPosts.length;
        }

        if (!isCurrent()) {
            return false;
        }

        const progressAfterQuery = progress
            ? (isContiguousProgressStillCurrent(pubkeyHex, progress) ? progress : null)
            : null;
        if (progress && !progressAfterQuery) {
            await rebaseContiguousProgress();
            return false;
        }

        if (olderPosts.length === 0) {
            if (progress) {
                // A non-zero remaining count is an invariant violation unless
                // the database changed between the bounded query and this
                // check. Do not convert it into a false end-of-history result.
                await rebaseContiguousProgress();
            } else {
                state.hasOlderLocal = false;
            }
            if (metrics) {
                metrics.loadedPostsAfterLength = state.loadedPosts.length;
                metrics.visibleOldestAfter =
                    state.loadedPosts.length > 0
                        ? state.loadedPosts[state.loadedPosts.length - 1]?.createdAt ?? null
                        : null;
            }
            return false;
        }

        const autoLoadAnchorEventId = options.autoLoadViewportCommit
            ? options.autoLoadViewportCommit.captureAnchorEventId()
            : null;
        if (options.autoLoadViewportCommit && !autoLoadAnchorEventId) {
            return false;
        }

        const relayFetchAnchorEventId =
            options.relayFetchViewportCommit?.captureAnchorEventId();
        const mergedResult = mergeOlderVisiblePostsForState(
            currentLoadedPosts,
            olderPosts,
            autoLoadAnchorEventId ?? relayFetchAnchorEventId ?? options.anchorEventId,
        );
        const newlyVisibleOlderPosts =
            options.reason === "normal-older-reveal"
                ? resolveNewlyVisibleOlderPosts(
                    currentLoadedPosts,
                    mergedResult.posts,
                )
                : [];
        if (
            options.autoLoadViewportCommit
            && (!autoLoadAnchorEventId
                || !mergedResult.posts.some(
                    (post) => post.eventId === autoLoadAnchorEventId,
                )
                || newlyVisibleOlderPosts.length === 0)
        ) {
            return false;
        }
        if (
            options.autoLoadViewportCommit
            && !options.autoLoadViewportCommit.canCommitWindowChange(
                "older",
                currentLoadedPosts,
                mergedResult.posts,
            )
        ) {
            return false;
        }
        if (!isCurrent()) return false;
        publishPreviews?.();
        state.loadedPosts = mergedResult.posts;
        if (newlyVisibleOlderPosts.length > 0) {
            relationRepairCoordinator.scheduleOlderRevealRepair(
                newlyVisibleOlderPosts,
            );
        }
        if (mergedResult.didDeferOlderPosts) {
            state.hasOlderLocal = true;
        }
        if (mergedResult.didTrimForOlderAppend) {
            // The bounded window just discarded known local posts from its
            // newer side. Publish that availability before the caller restores
            // the scroll anchor; the background confirmation must not insert
            // the newer-navigation control afterwards and move the anchor.
            state.hasNewerLocal = true;
        }
        const newlyVisibleCount = newlyVisibleOlderPosts.length;
        if (progressAfterQuery) {
            contiguousProgress = {
                ...progressAfterQuery,
                reachedVisibleCount: Math.min(
                    progressAfterQuery.totalVisibleCount,
                    progressAfterQuery.reachedVisibleCount + newlyVisibleCount,
                ),
                oldestCursor: toTimelineCursor(
                    mergedResult.posts[mergedResult.posts.length - 1],
                ) ?? progressAfterQuery.oldestCursor,
            };
        } else if (
            !useContiguousProgress
            && progressToExtend
            && getPostHistorySearchRevision(pubkeyHex) === progressToExtend.revision
        ) {
            if (sameTimelineCursor(oldestCursor, progressToExtend.oldestCursor)) {
                contiguousProgress = {
                    ...progressToExtend,
                    reachedVisibleCount: Math.min(
                        progressToExtend.totalVisibleCount,
                        progressToExtend.reachedVisibleCount + newlyVisibleCount,
                    ),
                    oldestCursor: toTimelineCursor(
                        mergedResult.posts[mergedResult.posts.length - 1],
                    ) ?? progressToExtend.oldestCursor,
                };
            } else {
                clearContiguousProgress();
            }
        }
        const canDeriveOlderAvailability = useContiguousProgress
            && progressAfterQuery !== null
            && contiguousProgress !== null;
        const hasReachedVisibleEnd = !!contiguousProgress
            && contiguousProgress.reachedVisibleCount >=
                contiguousProgress.totalVisibleCount;
        if (canDeriveOlderAvailability && contiguousProgress) {
            state.hasOlderLocal =
                contiguousProgress.totalVisibleCount
                > contiguousProgress.reachedVisibleCount;
        }
        if (metrics) {
            metrics.loadedPostsAfterLength = mergedResult.posts.length;
            metrics.visibleOldestAfter =
                mergedResult.posts.length > 0
                    ? mergedResult.posts[mergedResult.posts.length - 1]?.createdAt ?? null
                    : null;
            metrics.didTrimForOlderAppend = mergedResult.didTrimForOlderAppend;
            metrics.didDeferOlderPosts = mergedResult.didDeferOlderPosts;
        }
        options.autoLoadViewportCommit?.onCommitted();
        options.relayFetchViewportCommit?.onCommitted();
        if (canDeriveOlderAvailability) {
            // Trimming proves newer posts exist (hasNewerLocal was set above);
            // a window still headed by the latest post proves none do.
            const isNewerAvailabilityKnown =
                mergedResult.didTrimForOlderAppend
                || (
                    !state.hasNewerLocal
                    && mergedResult.posts[0]?.eventId === contiguousProgress?.latestEventId
                );
            if (!isNewerAvailabilityKnown) {
                void refreshTimelineAvailability(
                    pubkeyHex,
                    mergedResult.posts,
                    requestId,
                    { skipOlderCheck: true },
                ).catch(() => undefined);
            }
            return true;
        }

        await refreshTimelineAvailability(
            pubkeyHex,
            mergedResult.posts,
            requestId,
            { skipOlderCheck: useContiguousProgress && hasReachedVisibleEnd },
        );
        return true;
    }

    async function loadOlderSparsePosts(
        pubkeyHex: string,
        requestId: number,
        options: LoadOlderVisiblePostsOptions = {},
    ): Promise<boolean> {
        clearContiguousProgress();
        const currentLoadedPosts = state.loadedPosts;
        const oldestCursor = toTimelineCursor(
            currentLoadedPosts[currentLoadedPosts.length - 1],
        );
        if (!oldestCursor) {
            return false;
        }

        // Continue from the timeline cursor, the same query that
        // refreshTimelineAvailability uses for jump sparse. A created_at
        // bound skips posts sharing the oldest post's second, and with no
        // older post it falls back to the oldest chunk, duplicating posts
        // that are already shown.
        const olderPosts = await postHistoryRepository.getOlderVisibleChunk({
            pubkeyHex,
            visibleUntil: null,
            cursor: oldestCursor,
            limit: pageSize,
        });

        if (!isCurrentSparsePageLoad(pubkeyHex, requestId, currentLoadedPosts)) {
            return false;
        }

        if (olderPosts.length === 0) {
            state.hasOlderLocal = false;
            return false;
        }

        const mergedResult = mergeOlderVisiblePostsForState(
            currentLoadedPosts,
            olderPosts,
            options.relayFetchViewportCommit?.captureAnchorEventId()
                ?? options.anchorEventId,
        );
        state.loadedPosts = mergedResult.posts;
        if (options.relayFetchViewportCommit && mergedResult.didTrimForOlderAppend) {
            state.hasNewerLocal = true;
        }
        options.relayFetchViewportCommit?.onCommitted();
        await refreshTimelineAvailability(pubkeyHex, mergedResult.posts, requestId);
        if (mergedResult.didDeferOlderPosts) {
            state.hasOlderLocal = true;
        }

        return true;
    }

    async function loadOlderSavedPosts(
        pubkeyHex: string,
        requestId: number,
        options: LoadOlderVisiblePostsOptions = {},
    ): Promise<boolean> {
        clearContiguousProgress();
        const currentLoadedPosts = state.loadedPosts;
        if (typeof state.visibleUntil !== "number") {
            return false;
        }

        const oldestCursor = toTimelineCursor(
            currentLoadedPosts[currentLoadedPosts.length - 1],
        );
        if (!oldestCursor) {
            return false;
        }

        const olderPosts = await postHistoryRepository.getSparseChunk({
            pubkeyHex,
            visibleUntil: state.visibleUntil,
            cursor: oldestCursor,
            direction: "older",
            limit: pageSize,
        });

        if (!isCurrentSparsePageLoad(pubkeyHex, requestId, currentLoadedPosts)) {
            return false;
        }

        if (olderPosts.length === 0) {
            state.hasOlderLocal = false;
            return false;
        }

        const mergedResult = mergeOlderVisiblePostsForState(
            currentLoadedPosts,
            olderPosts,
            options.relayFetchViewportCommit?.captureAnchorEventId()
                ?? options.anchorEventId,
        );
        state.loadedPosts = mergedResult.posts;
        if (options.relayFetchViewportCommit && mergedResult.didTrimForOlderAppend) {
            state.hasNewerLocal = true;
        }
        options.relayFetchViewportCommit?.onCommitted();
        await refreshTimelineAvailability(pubkeyHex, mergedResult.posts, requestId);
        if (mergedResult.didDeferOlderPosts) {
            state.hasOlderLocal = true;
        }

        return true;
    }

    async function loadNewerVisiblePosts(
        autoLoadViewportCommit?: AutoLoadViewportCommit,
    ): Promise<boolean> {
        const pubkeyHex = getPubkeyHex();
        const newestCursor = toTimelineCursor(state.loadedPosts[0]);
        if (!pubkeyHex || !newestCursor) {
            return false;
        }

        const requestId = ++loadRequestId;
        const progressBefore = contiguousProgress;
        const progress = progressBefore
            ? await validateContiguousProgress(pubkeyHex, requestId)
            : null;
        if (progressBefore && !progress) {
            await rebaseContiguousProgress();
            return false;
        }
        const visibleUntil = progress?.visibleUntil ??
            await refreshVisibleUntil(pubkeyHex, requestId);
        const newerPosts = await postHistoryRepository.getNewerVisibleChunk({
            pubkeyHex,
            visibleUntil,
            cursor: newestCursor,
            limit: pageSize,
        });
        const before = state.loadedPosts;
        const isCurrent = () => isCurrentPostHistoryLoad(pubkeyHex, requestId)
            && state.loadedPosts === before;
        const preparation = prepareLocalPreviews?.(newerPosts, isCurrent);
        const publishPreviews = preparation && await preparation.catch(() => undefined);

        if (!isCurrent()) {
            return false;
        }

        if (newerPosts.length === 0) {
            state.hasNewerLocal = false;
            return false;
        }

        if (progress) {
            if (!isContiguousProgressStillCurrent(pubkeyHex, progress)) {
                await rebaseContiguousProgress();
                return false;
            }
        }

        const anchorEventId = autoLoadViewportCommit?.captureAnchorEventId();
        if (autoLoadViewportCommit && !anchorEventId) {
            return false;
        }

        const currentPosts = state.loadedPosts;
        const nextPosts = trimVisiblePosts(
            [...newerPosts, ...currentPosts],
            "newer",
        );
        if (
            autoLoadViewportCommit
            && !nextPosts.some((post) => post.eventId === anchorEventId)
        ) {
            return false;
        }
        if (
            autoLoadViewportCommit
            && !autoLoadViewportCommit.canCommitWindowChange(
                "newer",
                currentPosts,
                nextPosts,
            )
        ) {
            return false;
        }
        if (!isCurrent()) return false;
        publishPreviews?.();
        state.loadedPosts = nextPosts;
        const removedOlderCount = Math.max(
            0,
            currentPosts.length + newerPosts.length - nextPosts.length,
        );
        if (progress) {
            contiguousProgress = {
                ...progress,
                reachedVisibleCount: Math.max(
                    0,
                    progress.reachedVisibleCount - removedOlderCount,
                ),
                oldestCursor: toTimelineCursor(
                    nextPosts[nextPosts.length - 1],
                ) ?? progress.oldestCursor,
            };
        }
        if (removedOlderCount > 0) {
            state.hasOlderLocal = true;
        } else if (progress && contiguousProgress) {
            state.hasOlderLocal =
                contiguousProgress.totalVisibleCount
                > contiguousProgress.reachedVisibleCount;
        }
        autoLoadViewportCommit?.onCommitted();
        if (progress && nextPosts[0]?.eventId === progress.latestEventId) {
            state.hasNewerLocal = false;
        } else {
            await refreshTimelineAvailability(
                pubkeyHex,
                nextPosts,
                requestId,
                { skipOlderCheck: removedOlderCount > 0 || progress !== null },
            );
        }
        if (!getShow() || requestId !== loadRequestId) {
            return false;
        }
        return true;
    }

    async function bootstrapFromRelays(): Promise<void> {
        clearContiguousProgress();
        const pubkeyHex = getPubkeyHex();
        const rxNostr = getRxNostr();
        if (!pubkeyHex || !rxNostr) {
            return;
        }

        cancelCurrentSync();
        const requestId = ++fetchRequestId;
        const localTask = startLocalHistoryRead("bootstrap");
        const feedback = beginHistoryFeedback("syncing", localTask ? 2 : 1, true);
        if (localTask) void localTask.promise.then(result => finishHistoryPeer(feedback, !!result, result?.changed ?? false));
        const operation = ++externalOperation;
        externalReadBusy = true;
        let externalSuccess = false;
        let externalChanged = false;
        try {
            const previousVisibleUntil = await refreshVisibleUntil(pubkeyHex);
            if (
                !isCurrentFetchRequest(requestId) ||
                !getShow() ||
                getPubkeyHex() !== pubkeyHex
            ) {
                return;
            }

            const authoredScope = await createAuthoredScope(pubkeyHex, rxNostr, requestId);
            if (!authoredScope.isActive()) return;
            const task = postHistoryRelayFetchService.fetchLatest(rxNostr, {
                pubkeyHex,
                relayConfig: getRelayConfig(),
                reason: "bootstrap",
                limit: POST_HISTORY_BOOTSTRAP_FETCH_LIMIT,
                timeoutMs: POST_HISTORY_BOOTSTRAP_FETCH_TIMEOUT_MS,
            });
            currentFetchTask = task;

            const result = await task.promise;
            let upsertSummary = {
                insertedCount: 0,
                updatedCount: 0,
                unchangedCount: 0,
                appliedDeletionCount: 0,
            };

            if (!isCurrentFetchRequest(requestId) || currentFetchTask !== task) {
                return;
            }

            currentFetchTask = null;
            if (!authoredScope.isActive() || result.status === "cancelled") {
                return;
            }

            if (result.events.length > 0 || result.relayFetchCoverage?.length) {
                const saved = await persistPostHistoryAuthoredFetch(result, authoredScope);
                if (saved.applied === false || !authoredScope.isActive()) return;
                upsertSummary = saved;
                const savedEventIds = resolveFetchedAuthoredEventIds(result.events);
                if (savedEventIds.length > 0) {
                    await onSavedAuthoredPosts(savedEventIds);
                }
            }
            if (!isCurrentFetchRequest(requestId) || !getShow()) {
                return;
            }

            const nextVisibleUntil = await updateVisibleUntilFromFetch(
                pubkeyHex,
                result,
            );
            if (!isCurrentFetchRequest(requestId) || !getShow()) {
                return;
            }

            const didVisibleMateriallyChange =
                nextVisibleUntil !== previousVisibleUntil;

            updateRelayHistoryCursor(result);

            await commitHistoryViewport(async () => {
                if (!authoredScope.isActive()) return;
                if (state.searchQuery) {
                    await rebuildSearchResultsThroughPage(
                        state.searchPage,
                        state.searchQuery,
                    );
                } else if (state.loadedPosts.length === 0 || (!state.hasNewerLocal
                    && (!localBrowsingRanges.length || state.loadedPosts.length <= pageSize))) {
                    await loadLatestVisiblePosts({
                        forceTotalCount:
                            upsertSummary.insertedCount + upsertSummary.updatedCount > 0,
                    });
                } else {
                    refreshTotalCountFromRepository({
                        force: upsertSummary.insertedCount + upsertSummary.updatedCount > 0,
                    });
                    await refreshTimelineAvailability(pubkeyHex);
                }
            });
            externalSuccess = result.status === "success" && authoredScope.isActive();
            externalChanged = upsertSummary.insertedCount + upsertSummary.updatedCount > 0 || didVisibleMateriallyChange;
        } finally {
            if (operation === externalOperation) externalReadBusy = false;
            finishHistoryPeer(feedback, externalSuccess, externalChanged);
        }
    }

    function getDialogOpenConnectionRange(ranges: PostHistoryCoverageRange[], anchor: number | null): PostHistoryCoverageRange | undefined {
        return anchor === null ? ranges.at(-1)
            : ranges.find((range) => range.since <= anchor && range.until >= anchor)
            ?? ranges.filter((range) => range.until < anchor).at(-1)
            ?? ranges.at(-1);
    }

    function shouldReplanActiveOpenRefresh(): boolean {
        if (openRefreshRequestId === null || (openRefreshSince === undefined && currentFetchTask === null)) return false;
        const range = getDialogOpenConnectionRange(externalContinuity, coverageAnchorCreatedAt);
        return range !== undefined
            && restoredRanges.some((restored) => restored.since <= range.until && restored.until >= range.until)
            && (openRefreshSince === undefined || range.until + 1 > openRefreshSince);
    }

    async function refreshRecentFromRelaysOnDialogOpen(): Promise<void> {
        const pubkeyHex = getPubkeyHex();
        const rxNostr = getRxNostr();
        if (!pubkeyHex || !rxNostr) {
            return;
        }

        cancelCurrentSync();
        const requestId = ++fetchRequestId;
        openRefreshRequestId = requestId;
        const localTask = startLocalHistoryRead("dialog-open-refresh");
        const feedback = beginHistoryFeedback("syncing", localTask ? 2 : 1, true);
        if (localTask) void localTask.promise.then(result => finishHistoryPeer(feedback, !!result, result?.changed ?? false));
        const operation = ++externalOperation;
        externalReadBusy = true;
        let externalSuccess = false;
        let externalChanged = false;
        try {
            state.lastDialogOpenRefreshAt = Date.now();
            const upperBound = Math.floor(state.lastDialogOpenRefreshAt / 1000);
            const generation = coverageGeneration;
            const relayConfig = getRelayConfig();
            const isActive = () => !isDestroyed && generation === coverageGeneration
                && isCurrentFetchRequest(requestId) && getShow()
                && getPubkeyHex() === pubkeyHex && getRxNostr() === rxNostr;
            const continuitySnapshot = await readContinuitySnapshot(pubkeyHex);
            if (!isActive() || !continuitySnapshot) return;
            const expectedLocalRevision = continuitySnapshot.expectedLocalRevision;
            const previousVisibleUntil = continuitySnapshot.visibleUntil;
            const previousCoverage = continuitySnapshot.externalContinuity;
            const restoredBeforeRefresh = continuitySnapshot.restoredRanges;
            const anchor = coverageAnchorCreatedAt;
            // A partial recent query can leave a separate head above the entry
            // window. Reconnect to its saved component, not to that detached head.
            const previousRange = getDialogOpenConnectionRange(previousCoverage, anchor);
            // An explicit lower bound also certifies empty seconds between the new
            // head and the previous range. Backup restoration supplies only the
            // browsing boundary; the query still produces its own relay evidence.
            const restoredUpper = previousRange && restoredRanges.some((range) => range.since <= previousRange.until && range.until >= previousRange.until);
            const since = previousRange ? Math.min(previousRange.until, upperBound) + (restoredUpper ? 1 : 0) : undefined;
            openRefreshSince = since;
            if (!isActive()) return;
            if (since !== undefined && since > upperBound) {
                externalSuccess = true;
                openRefreshRequestId = null;
                return;
            }

            let until = upperBound;
            let frontier = upperBound + 1;
            let catchingUp = false;
            let result: PostHistoryRelayFetchResult;
            const upsertSummary = { insertedCount: 0, updatedCount: 0 };
            while (true) {
                const task = postHistoryLightweightSyncCoordinator.runAuthored(rxNostr, {
                    ownerPubkeyHex: pubkeyHex, relayConfig, getRelayConfig, isActive,
                    expectedLocalRevision,
                    reason: catchingUp ? "dialog-open-catchup" : "dialog-open-refresh",
                    ...(since === undefined ? {} : { since }), until,
                    limit: catchingUp ? POST_HISTORY_OLDER_FETCH_LIMIT : POST_HISTORY_DIALOG_OPEN_REFRESH_LIMIT,
                    timeoutMs: POST_HISTORY_DIALOG_OPEN_REFRESH_TIMEOUT_MS,
                    onSavedSelfPosts: onSavedAuthoredPosts,
                });
                currentFetchTask = task;
                const page = await task.promise;
                if (!isActive() || currentFetchTask !== task) return;
                currentFetchTask = null;
                result = page.fetchResult;
                if (result.status === "cancelled") {
                    openRefreshRequestId = null;
                    return;
                }
                upsertSummary.insertedCount += page.upsertSummary.insertedCount;
                upsertSummary.updatedCount += page.upsertSummary.updatedCount;
                if (since === undefined) break;

                const ranges = await readExternalContinuity(pubkeyHex);
                if (!isActive()) return;
                const nextFrontier = ranges.find((range) => range.since <= upperBound && range.until >= upperBound)?.since
                    ?? upperBound + 1;
                if (nextFrontier <= since || (catchingUp && nextFrontier >= frontier)) break;
                frontier = nextFrontier;
                // Requery the saturated boundary second; until - 1 here skips only
                // seconds already covered, never an unresolved same-second limit.
                until = Math.min(upperBound, frontier - 1);
                catchingUp = true;
            }

            const nextVisibleUntil = await updateVisibleUntilFromFetch(
                pubkeyHex,
                result,
            );
            if (!isCurrentFetchRequest(requestId) || !getShow()) {
                return;
            }

            // An import may have already exposed older saved rows while this query
            // was pending. Its metadata alone must not reset that browsing window.
            const visibleUntilFromRelayRefresh = anchor === null ? nextVisibleUntil
                : getPostHistoryConnectedCoverageUntil(
                    getPostHistoryBrowsingContinuity(quorumCoverage, restoredBeforeRefresh), anchor,
                );
            const refreshDecision = resolvePostHistoryDialogOpenRefreshDecision({
                insertedCount: upsertSummary.insertedCount,
                updatedCount: upsertSummary.updatedCount,
                previousVisibleUntil,
                nextVisibleUntil: visibleUntilFromRelayRefresh,
                searchQuery: state.searchQuery,
                loadedPostsLength: state.loadedPosts.length,
                hasNewerLocal: state.hasNewerLocal,
            });

            updateRelayHistoryCursorAfterDialogRefresh(result);

            await commitHistoryViewport(async () => {
                if (!isActive()) return;
                if (localBrowsingRanges.length && (state.loadedPosts.length > pageSize || state.hasNewerLocal)) {
                    clearContiguousProgress();
                    refreshTotalCountFromRepository({ force: refreshDecision.didMateriallyChange });
                    await refreshTimelineAvailability(pubkeyHex);
                } else if (refreshDecision.applyAction === "reload-search-page") {
                    await rebuildSearchResultsThroughPage(
                        state.searchPage,
                        state.searchQuery,
                    );
                } else if (refreshDecision.applyAction === "load-latest-visible-posts") {
                    const requiresBoundedRebase =
                        refreshDecision.didMateriallyChange
                        && !refreshDecision.didVisibleMateriallyChange;
                    await loadLatestVisiblePosts({
                        forceTotalCount: refreshDecision.didMateriallyChange,
                        skipOlderAvailabilityCheck: requiresBoundedRebase,
                        awaitProgress: requiresBoundedRebase,
                        awaitAvailability: true,
                    });
                } else if (
                    refreshDecision.applyAction === "refresh-count-and-availability"
                ) {
                    if (refreshDecision.didMateriallyChange) {
                        // Any dialog-open insert/update can add or reorder records above
                        // the current cursor. Rebuild the latest window and establish a
                        // fresh progress snapshot instead of carrying reached forward.
                        await loadLatestVisiblePosts({
                            forceTotalCount: refreshDecision.didMateriallyChange,
                            skipOlderAvailabilityCheck:
                                !refreshDecision.didVisibleMateriallyChange,
                            awaitProgress: !refreshDecision.didVisibleMateriallyChange,
                            awaitAvailability: true,
                        });
                    } else {
                        clearContiguousProgress();
                        refreshTotalCountFromRepository({
                            force: refreshDecision.didMateriallyChange,
                        });
                        await refreshTimelineAvailability(pubkeyHex);
                    }
                }
            });
            if (!isActive()) return;
            externalSuccess = result.status === "success";
            externalChanged = refreshDecision.didMateriallyChange;
            openRefreshRequestId = null;
        } finally {
            if (operation === externalOperation) externalReadBusy = false;
            finishHistoryPeer(feedback, externalSuccess, externalChanged);
        }
    }

    function shouldRunDialogOpenRefresh(): boolean {
        if (typeof state.lastDialogOpenRefreshAt !== "number") {
            return true;
        }

        return Date.now() - state.lastDialogOpenRefreshAt >=
            POST_HISTORY_DIALOG_OPEN_REFRESH_TTL_MS;
    }

    function startOpenRelayFetchAfterLocalLoad(
        pubkeyHex: string,
        localPosts: PostHistoryRecord[],
    ): void {
        pendingOpenSync = false;
        if (
            hasStartedInitialSync ||
            !getShow() ||
            getPubkeyHex() !== pubkeyHex ||
            !getRxNostr()
        ) {
            return;
        }

        hasStartedInitialSync = true;
        if (localPosts.length === 0) {
            void bootstrapFromRelays();
            return;
        }

        const latestCoveredUntil = externalContinuity.at(-1)?.until;
        const latestAnchor = coverageAnchorCreatedAt;
        const hasUncoveredLatest = (latestCoveredUntil !== undefined
            && localPosts.some((post) => post.createdAt > latestCoveredUntil))
            || (latestAnchor !== null && !externalContinuity.some((range) =>
                range.since <= latestAnchor && range.until >= latestAnchor));
        if (forceDialogOpenRefreshAfterLocalPost || hasUncoveredLatest || shouldRunDialogOpenRefresh()) {
            forceDialogOpenRefreshAfterLocalPost = false;
            void refreshRecentFromRelaysOnDialogOpen();
        } else {
            const task = startLocalHistoryRead("dialog-open-refresh");
            if (task) {
                const feedback = beginHistoryFeedback("syncing", 1, true);
                void task.promise.then(result => finishHistoryPeer(feedback, !!result, result?.changed ?? false));
            }
        }
    }

    function goPreviousPage(): boolean {
        if (!isSearchMode || !canGoPrevious) {
            return false;
        }

        state.searchPage -= 1;
        return true;
    }

    function goFirstPage(): boolean {
        if (!isSearchMode || !canGoFirst) {
            return false;
        }

        state.searchPage = 1;
        return true;
    }

    async function goToNextPage(): Promise<boolean> {
        if (!isSearchMode || !canGoNext) {
            return false;
        }

        const nextPage = state.searchPage + 1;
        return loadSearchPage(nextPage, state.searchQuery);
    }

    async function loadOlder(
        autoLoadViewportCommit?: AutoLoadViewportCommit,
    ): Promise<boolean> {
        if (!isSearchMode && localBrowsingRanges.length) {
            let changed = false;
            const owner = getPubkeyHex();
            await commitHistoryViewport(async () => {
                if (!isDestroyed && getShow() && getPubkeyHex() === owner) changed = await loadOlderForCurrentWindow(autoLoadViewportCommit);
            });
            return changed;
        }
        return loadOlderForCurrentWindow(autoLoadViewportCommit);
    }

    async function loadOlderForCurrentWindow(autoLoadViewportCommit?: AutoLoadViewportCommit): Promise<boolean> {
        if (isSearchMode) {
            return goToNextPage();
        }

        if (state.sparseSource === "saved") {
            const pubkeyHex = getPubkeyHex();
            if (!pubkeyHex) {
                return false;
            }
            return loadOlderSavedPosts(pubkeyHex, ++loadRequestId, {
                reason: "normal-older-reveal",
            });
        }

        if (state.sparseSource === "jump") {
            const pubkeyHex = getPubkeyHex();
            if (!pubkeyHex) {
                return false;
            }
            return loadOlderSparsePosts(pubkeyHex, ++loadRequestId, {
                reason: "normal-older-reveal",
            });
        }

        return loadOlderVisiblePosts({
            reason: "normal-older-reveal",
            autoLoadViewportCommit,
        });
    }

    async function loadNewer(
        autoLoadViewportCommit?: AutoLoadViewportCommit,
    ): Promise<boolean> {
        if (isSearchMode) {
            return Promise.resolve(goPreviousPage());
        }

        return state.sparseSource === "saved"
            ? loadNewerSparsePosts()
            : loadNewerVisiblePosts(autoLoadViewportCommit);
    }

    async function returnToLatest(): Promise<boolean> {
        if (isSearchMode) {
            return Promise.resolve(goFirstPage());
        }

        await loadLatestVisiblePosts();
        return true;
    }

    /**
     * Show posts the user just saved unless they are browsing older history.
     * Background work overlaps the save: an availability read can report the
     * post as "newer" before its save signal arrives, and an automatic load can
     * supersede the reload and discard its result. Neither means the user left
     * the latest window, so check what is newer and reload until it is shown.
     */
    async function showSavedSelfPosts(eventIds: readonly string[]): Promise<void> {
        const pubkeyHex = getPubkeyHex();
        for (let attempt = 0; attempt < MAX_SAVED_SELF_POST_RELOADS; attempt += 1) {
            if (attempt > 0 || canReturnToLatest) {
                const shownPosts = state.loadedPosts;
                const cursor = toTimelineCursor(shownPosts[0]);
                if (!pubkeyHex || !cursor || state.listingMode !== "contiguous") return;
                const newerPosts = await postHistoryRepository.getNewerVisibleChunk({
                    pubkeyHex,
                    visibleUntil: state.visibleUntil,
                    cursor,
                    limit: eventIds.length + 1,
                });
                if (isDestroyed || !getShow() || isSearchMode || getPubkeyHex() !== pubkeyHex) return;
                if (state.loadedPosts !== shownPosts) continue;
                if (attempt > 0 && newerPosts.length === 0) return;
                if (newerPosts.some((post) => !eventIds.includes(post.eventId))) return;
            }
            await loadLatestVisiblePosts();
        }
    }

    async function showSavedOlderPosts(): Promise<boolean> {
        const pubkeyHex = getPubkeyHex();
        if (!pubkeyHex) {
            return false;
        }
        const visibleUntil = await resolveVisibleUntilForSavedOlderPosts(pubkeyHex);
        if (typeof visibleUntil !== "number") return false;

        const requestId = ++loadRequestId;
        const posts = await postHistoryRepository.getSparseChunk({
            pubkeyHex,
            visibleUntil,
            direction: "latest",
            limit: pageSize,
        });
        if (!getShow() || getPubkeyHex() !== pubkeyHex || requestId !== loadRequestId) {
            return false;
        }

        if (posts.length === 0) {
            state.hasSavedPostsOutsideVisibleRange = false;
            return false;
        }

        state.listingMode = "sparse";
        state.sparseSource = "saved";
        setLoadedPosts(posts);
        refreshTotalCountFromRepository();
        await refreshTimelineAvailability(pubkeyHex, posts, requestId);
        await refreshSavedPostsOutsideVisibleRange(pubkeyHex, visibleUntil, requestId);
        return true;
    }

    async function jumpToOldest(): Promise<boolean> {
        if (isSearchMode || !canJumpToOldest) {
            return false;
        }

        if (state.listingMode === "sparse") {
            clearContiguousProgress();
            const pubkeyHex = getPubkeyHex();
            if (!pubkeyHex) {
                return false;
            }

            const requestId = ++loadRequestId;
            const posts = await postHistoryRepository.getOldestVisibleChunk({
                pubkeyHex,
                visibleUntil: state.visibleUntil,
                limit: pageSize,
                query: {
                    contiguous: false,
                },
            });

            if (!getShow() || requestId !== loadRequestId) {
                return false;
            }

            if (posts.length === 0) {
                return false;
            }

            refreshTotalCountFromRepository();
            state.loadedPosts = posts;
            resetOlderBackfillSearchState();
            state.hasOlderLocal = false;
            await refreshTimelineAvailability(
                pubkeyHex,
                posts,
                requestId,
                { skipOlderCheck: true },
            );
            return true;
        }

        clearContiguousProgress();
        const pubkeyHex = getPubkeyHex();
        if (!pubkeyHex) {
            return false;
        }

        const requestId = ++loadRequestId;
        const visibleUntil = await refreshVisibleUntil(pubkeyHex, requestId);
        const posts = await postHistoryRepository.getOldestVisibleChunk({
            pubkeyHex,
            visibleUntil,
            limit: pageSize,
        });

        if (!getShow() || requestId !== loadRequestId) {
            return false;
        }

        if (posts.length === 0) {
            refreshTotalCountFromRepository();
            state.loadedPosts = [];
            state.hasOlderLocal = false;
            state.hasNewerLocal = false;
            return false;
        }

        refreshTotalCountFromRepository();
        state.listingMode = "contiguous";
        state.sparseSource = null;
        state.loadedPosts = posts;
        resetOlderBackfillSearchState();
        state.hasOlderLocal = false;
        await refreshTimelineAvailability(
            pubkeyHex,
            posts,
            requestId,
            { skipOlderCheck: true },
        );
        return true;
    }

    async function fetchOlderFromRelays(
        options: FetchOlderFromRelaysOptions = {},
    ): Promise<boolean> {
        const pubkeyHex = getPubkeyHex();
        const rxNostr = getRxNostr();
        if (!getShow() || !pubkeyHex || !canFetchOlderFromRelays) {
            return false;
        }

        const runExternal = !!rxNostr && !externalReadBusy && !olderBackfillSearch.exhausted;
        const runLocal = !localReadBusy && localHasMore && postHistoryLocalRelayService.isConfigured(pubkeyHex);
        if (!runExternal && !runLocal) return false;
        const feedback = beginHistoryFeedback("older-syncing", Number(runExternal) + Number(runLocal));
        // A local-only operation must not invalidate the pending external peer.
        const requestId = runExternal ? ++fetchRequestId : fetchRequestId;
        const generation = coverageGeneration;
        const relayScopeKey = getPostHistoryAuthoredRelayScopeKey(getRelayConfig());
        const isActive = () => !isDestroyed && generation === coverageGeneration
            && isCurrentFetchRequest(requestId) && getShow()
            && getPubkeyHex() === pubkeyHex && getRxNostr() === rxNostr
            && getPostHistoryAuthoredRelayScopeKey(getRelayConfig()) === relayScopeKey;
        const localTask = runLocal ? startLocalHistoryRead("older-backfill", {
            until: localNextUntil ?? Math.floor(Date.now() / 1000),
        }, options) : null;
        if (runLocal) {
            void (localTask?.promise ?? Promise.resolve(null)).then(result => finishHistoryPeer(feedback, !!result, result?.changed ?? false));
        }
        if (runExternal && rxNostr) {
            const operation = ++externalOperation;
            externalReadBusy = true;
            let success = true;
            void fetchOlderFromRelaysForRequest(pubkeyHex, rxNostr, requestId, isActive, options,
                (completed) => { success = completed; })
                .then(changed => finishHistoryPeer(feedback, success && isActive(), changed))
                .catch(() => finishHistoryPeer(feedback, false, false))
                .finally(() => { if (operation === externalOperation) externalReadBusy = false; });
        }
        return feedback.promise;
    }

    async function deleteLocalHistory(): Promise<boolean> {
        const pubkeyHex = getPubkeyHex();
        if (!pubkeyHex) {
            return false;
        }

        cancelCurrentSync();
        cancelCurrentViewRefetch();
        invalidatePendingLoadRequests();
        const generation = coverageGeneration;
        const canApply = () => !isDestroyed && getShow() && getPubkeyHex() === pubkeyHex
            && generation === coverageGeneration;

        postHistoryLightweightSyncCoordinator.cancelOwnerTasks(pubkeyHex);
        const results = await Promise.allSettled([
            postHistoryRepository.deleteLocalHistoryForPubkey(pubkeyHex),
        ]);

        if (results.some((result) => result.status === "rejected")) {
            if (!canApply()) return false;
            if (getShow() && getPubkeyHex() === pubkeyHex) {
                invalidateTotalCountRequest();
                setTotalCountState({
                    known: state.totalCountKnown,
                    status: "failed",
                });
            }
            clearCurrentViewRefetchFeedback();
            state.currentViewRefetchMessageKey = "postHistory.deleteLocalHistoryFailed";
            state.currentViewRefetchMessageValues = null;
            return false;
        }

        clearPersistedPostHistoryListingStateAfterLocalDelete(pubkeyHex);
        if (!canApply()) return true;
        invalidatePendingLoadRequests();
        resetListingStateAfterLocalDelete();
        state.currentViewRefetchMessageKey = "postHistory.deleteLocalHistorySuccess";
        state.currentViewRefetchMessageValues = null;
        writeEmptyPersistedPostHistoryListingStateAfterLocalDelete(pubkeyHex);
        return true;
    }

    async function loadNewerSparsePosts(): Promise<boolean> {
        clearContiguousProgress();
        const pubkeyHex = getPubkeyHex();
        const currentLoadedPosts = state.loadedPosts;
        const newestCursor = toTimelineCursor(currentLoadedPosts[0]);
        if (!pubkeyHex || !newestCursor || typeof state.visibleUntil !== "number") {
            return false;
        }

        const requestId = ++loadRequestId;
        const newerPosts = await postHistoryRepository.getSparseChunk({
            pubkeyHex,
            visibleUntil: state.visibleUntil,
            cursor: newestCursor,
            direction: "newer",
            limit: pageSize,
        });
        if (!isCurrentSparsePageLoad(pubkeyHex, requestId, currentLoadedPosts)) {
            return false;
        }

        if (newerPosts.length === 0) {
            state.hasNewerLocal = false;
            return false;
        }

        const nextPosts = trimVisiblePosts(
            [...newerPosts, ...currentLoadedPosts],
            "newer",
        );
        state.loadedPosts = nextPosts;
        await refreshTimelineAvailability(pubkeyHex, nextPosts, requestId);
        return true;
    }

    async function refreshAfterRelayScan(result: PostHistoryFullScanResult): Promise<void> {
        const owner = getPubkeyHex();
        const generation = coverageGeneration;
        let requestId = loadRequestId;
        const current = () => !isDestroyed && getShow() && getPubkeyHex() === owner
            && generation === coverageGeneration && requestId === loadRequestId;
        if (!owner || owner !== result.ownerPubkeyHex || !current()
            || await postHistoryRelayCoverageRepository.getLocalRevision(owner) !== result.localRevision || !current()) return;
        invalidatePendingLoadRequests(); clearContiguousProgress();
        requestId = loadRequestId;
        if (state.searchQuery) {
            await rebuildSearchResultsThroughPage(state.searchPage, state.searchQuery);
            return;
        }
        const posts = state.loadedPosts;
        const records = await reloadLoadedPostsByIds(owner, posts);
        if (!current() || state.loadedPosts !== posts) return;
        setLoadedPosts(records);
        if (!posts.length) { await loadLatestVisiblePosts({ forceTotalCount: true }); return; }
        const visibleUntil = await refreshVisibleUntil(owner);
        if (!current()) return;
        refreshTotalCountFromRepository({ force: true });
        await refreshTimelineAvailability(owner, state.loadedPosts, requestId);
        if (current()) await refreshSavedPostsOutsideVisibleRange(owner, visibleUntil, requestId);
    }

    async function refreshAfterLocalImport(result?: PostHistoryJsonlImportResult): Promise<void> {
        const owner = getPubkeyHex();
        if (!owner || !getShow()) return;
        const generation = coverageGeneration;
        if (result?.localRevision !== undefined
            && await postHistoryRelayCoverageRepository.getLocalRevision(owner) !== result.localRevision) return;
        if (isDestroyed || generation !== coverageGeneration || getPubkeyHex() !== owner || !getShow()) return;
        if (result?.restoredRangeChanged) await readBrowsingContinuity(owner);
        if (isDestroyed || generation !== coverageGeneration || getPubkeyHex() !== owner || !getShow()) return;
        const resumeOpenRefresh = result?.restoredRangeChanged === true && shouldReplanActiveOpenRefresh();
        if (resumeOpenRefresh) { cancelCurrentSync(); state.syncStatus = "idle"; }
        invalidatePendingLoadRequests();
        if (result?.restoredRangeChanged && result.insertedPostCount + result.updatedPostCount + result.appliedDeletionPostCount === 0) {
            await refreshVisibleUntil(owner);
            await refreshTimelineAvailability(owner);
        } else await refreshLocalImportListing();
        if (result?.localRevision !== undefined
            && await postHistoryRelayCoverageRepository.getLocalRevision(owner) !== result.localRevision) return;
        const newest = state.loadedPosts[0]?.createdAt;
        const newestRange = newest === undefined ? undefined : externalContinuity.find((range) => range.since <= newest && range.until >= newest);
        // A slow import can finish after the previous open query timed out.
        // Reconnect a detached head inside the entry window even inside TTL.
        const hasDetachedEntryHead = !isSearchMode && state.listingMode === "contiguous"
            && newest !== undefined && coverageAnchorCreatedAt !== null
            && (!newestRange || newestRange.since > coverageAnchorCreatedAt);
        if (result?.restoredRangeChanged && (resumeOpenRefresh || (hasDetachedEntryHead && openRefreshRequestId === null))
            && !isDestroyed && generation === coverageGeneration && getPubkeyHex() === owner && getShow()) {
            void refreshRecentFromRelaysOnDialogOpen();
        }
    }

    async function refreshLocalImportListing(): Promise<void> {
        clearContiguousProgress();
        if (!getPubkeyHex()) {
            return;
        }

        if (state.searchQuery) {
            await rebuildSearchResultsThroughPage(
                state.searchPage,
                state.searchQuery,
            );
            return;
        }

        if (state.sparseSource === "saved") {
            const pubkeyHex = getPubkeyHex();
            if (!pubkeyHex) return;
            const visibleUntil = await refreshVisibleUntil(pubkeyHex);
            refreshTotalCountFromRepository({ force: true });
            await refreshTimelineAvailability(pubkeyHex);
            await refreshSavedPostsOutsideVisibleRange(pubkeyHex, visibleUntil);
            return;
        }

        await loadLatestVisiblePosts({ forceTotalCount: true });
    }

    function patchDeletedPost(
        eventId: string,
        deletedAt: number,
        deletionEventId: string,
    ): void {
        const applyDeletedState = (items: PostHistoryRecord[]) =>
            applyDeletedStateToPostHistoryRecords(
                items,
                eventId,
                deletedAt,
                deletionEventId,
            );

        const nextLoadedPosts = applyDeletedState(state.loadedPosts);
        if (nextLoadedPosts !== state.loadedPosts) {
            state.loadedPosts = nextLoadedPosts;
        }
        const nextSearchPosts = applyDeletedState(state.searchPosts);
        if (nextSearchPosts !== state.searchPosts) {
            state.searchPosts = nextSearchPosts;
        }
    }

    function startInitialLocalLoad(load: () => Promise<unknown>): void {
        const pubkeyHex = getPubkeyHex();
        const pubkeyKey = resolveListingSnapshotKey(pubkeyHex);
        if (!pubkeyHex || !pubkeyKey) {
            return;
        }

        const generation = ++initialLocalLoadGeneration;
        const startedCoverageGeneration = coverageGeneration;
        initialLocalLoadStatus = "loading";
        latestWindowAvailabilityTail = Promise.resolve();
        // Predict only cases that are known to sync before the local window
        // loads; coverage-gap refreshes still start their loader on decision.
        pendingOpenSync = untrack(() => !hasStartedInitialSync
            && !!getRxNostr()
            && (forceDialogOpenRefreshAfterLocalPost
                || shouldRunDialogOpenRefresh()
                || postHistoryLocalRelayService.isConfigured(pubkeyHex)));
        void load()
            .then(() => {
                if (
                    getShow()
                    && getPubkeyHex() === pubkeyHex
                    && initialLocalLoadKey === pubkeyKey
                    && generation === initialLocalLoadGeneration
                ) {
                    // A relay or runtime change while this load was reading
                    // discards its result, so read again instead of reporting
                    // an empty history.
                    if (coverageGeneration !== startedCoverageGeneration && state.loadedPosts.length === 0) {
                        startInitialLocalLoad(load);
                        return;
                    }
                    initialLocalLoadStatus = "ready";
                }
            })
            .catch(() => {
                if (
                    getShow()
                    && getPubkeyHex() === pubkeyHex
                    && initialLocalLoadKey === pubkeyKey
                    && generation === initialLocalLoadGeneration
                ) {
                    initialLocalLoadStatus = "failed";
                }
            })
            .then(() => latestWindowAvailabilityTail)
            .then(() => {
                // Superseded or failed loads never reach the relay start
                // decision; the loader must not outlive the initial load.
                if (generation === initialLocalLoadGeneration) pendingOpenSync = false;
            });
    }

    $effect(() => {
        const key = getPostHistoryAuthoredRelayScopeKey(getRelayConfig());
        const owner = getPubkeyHex();
        const runtime = getRxNostr();
        const localUrl = getLocalBrowsingUrl();
        if (key !== activeCoverageRelayKey || owner !== activeCoverageOwner || runtime !== activeCoverageRuntime) {
            activeCoverageRelayKey = key;
            activeCoverageOwner = owner;
            activeCoverageRuntime = runtime;
            coverageGeneration += 1;
            untrack(() => {
                cancelCurrentSync(); cancelCurrentViewRefetch(); invalidatePendingLoadRequests();
                if (state.syncStatus === "syncing") state.syncStatus = "idle";
            });
        }
        if (!getShow() || !owner) return;
        const generation = coverageGeneration;
        const relays = resolvePostHistoryAuthoredRelayUrls(getRelayConfig());
        // Dexie must retain its observation context across both async reads.
        const subscription = liveQuery(async () => await readContinuityRecords(owner))
            .subscribe({ next: async ([record, restored, beforeRevision, local, url]) => {
                if (beforeRevision !== restored.localRevision) return;
                if (observedLocalRevision !== null && beforeRevision < observedLocalRevision) return;
                if (isDestroyed || generation !== coverageGeneration || !getShow() || getPubkeyHex() !== owner
                    || url !== localUrl || url !== getLocalBrowsingUrl()) return;
                const nextQuorumCoverage = getPostHistoryQuorumCoverage(record.relays, relays);
                if (!arePostHistoryCoverageRangesEqual(quorumCoverage, nextQuorumCoverage)) {
                    quorumCoverage = nextQuorumCoverage;
                }
                if (!arePostHistoryCoverageRangesEqual(restoredRanges, restored.ranges)) {
                    restoredRanges = restored.ranges;
                }
                if (observedLocalRevision !== null && observedLocalRevision !== beforeRevision) resetLocalContinuity();
                observedLocalRevision = beforeRevision;
                restoreLocalBrowsingRecord(local);
                // The same boundary check also handles restoration committed by
                // another tab, without restarting a head query for older ranges.
                if (shouldReplanActiveOpenRefresh()) void refreshRecentFromRelaysOnDialogOpen();
                if (coverageAnchorCreatedAt === null) return;
                const next = getPostHistoryConnectedCoverageUntil(browsingContinuity, coverageAnchorCreatedAt);
                if (next === state.visibleUntil) return;
                state.visibleUntil = next; clearContiguousProgress();
                // The active backfill owns availability for the rows it commits.
                // Publishing it against the old rows can remove the bottom
                // controls and clamp scrollTop before that page is appended.
                if (hasCompletedFirstPostPaint) void refreshTimelineAvailability(
                    owner,
                    state.loadedPosts,
                    null,
                    { deferDuringOlderRelayFetch: true },
                );
            }, error: () => { /* A failed read grants no additional coverage. */ } });
        return () => subscription.unsubscribe();
    });

    $effect(() => {
        const nextPubkeyKey = resolveListingSnapshotKey(getPubkeyHex());
        if (nextPubkeyKey === activePubkeyKey) {
            return;
        }

        activePubkeyKey = nextPubkeyKey;
        resetFirstPostPaintState();
        resetLocalContinuity();
        stateOwnerPubkeyKey = null;
        forceLatestInitialLoadKey = nextPubkeyKey;
        cancelCurrentSync();
        cancelCurrentViewRefetch();
        invalidatePendingLoadRequests();
        clearCurrentListingState();
        clearCurrentViewRefetchFeedback();
        clearSyncStatusMessageClearTimeout();
        resetOlderBackfillSearchState();
        relationRepairCoordinator.resetOlderRevealRepairContext();
        hasStartedInitialSync = false;
        forceDialogOpenRefreshAfterLocalPost = false;
        hasAttemptedInitialLocalLoad = false;
        initialLocalLoadKey = null;
        initialLocalLoadGeneration += 1;
        initialLocalLoadStatus = "idle";
    });

    $effect(() => {
        const nextRxNostr = getRxNostr();
        if (nextRxNostr === activeOlderRevealChildInteractionRepairRxNostr) {
            return;
        }

        activeOlderRevealChildInteractionRepairRxNostr = nextRxNostr;
        relationRepairCoordinator.resetOlderRevealRepairContext();
    });

    $effect(() => {
        persistCurrentViewState();
    });

    $effect(() => {
        persistCurrentListingSnapshot();
    });

    $effect(() => {
        if (getSessionOpen()) return;
        untrack(resetState);
    });

    $effect(() => {
        const url = settingsStore.localRelayUrl;
        const runtime = getRxNostr();
        if (!getShow()) return;
        untrack(() => {
            const session = postHistoryLocalRelayService.getSessionGeneration();
            if (url !== previousLocalRelayUrl || runtime !== previousLocalRelayRuntime || session !== previousLocalRelaySession) resetLocalContinuity();
            previousLocalRelayUrl = url;
            previousLocalRelayRuntime = runtime;
            previousLocalRelaySession = session;
            localSessionGeneration = session;
        });
        const unsubscribe = postHistoryLocalRelayService.onSessionInvalidated(() => {
            const hadLocalRead = localBrowsingRevision !== null || currentLocalFetchTask !== null;
            resetLocalContinuity();
            localSessionGeneration = postHistoryLocalRelayService.getSessionGeneration();
            previousLocalRelaySession = localSessionGeneration;
            const owner = getPubkeyHex();
            const generation = coverageGeneration;
            const isActive = () => !isDestroyed && getShow() && coverageGeneration === generation
                && getPubkeyHex() === owner && getRxNostr() === runtime && settingsStore.localRelayUrl === url;
            if (hadLocalRead && isActive() && owner) void refreshVisibleUntil(owner)
                .then(() => { if (isActive()) return refreshTimelineAvailability(owner); }).catch(() => undefined);
        });
        return () => {
            unsubscribe();
            untrack(() => {
                localFetchGeneration++;
                currentLocalFetchTask?.cancel();
                currentLocalFetchTask = null;
                localReadBusy = false;
                if (!getSessionOpen()) resetLocalContinuity();
            });
        };
    });

    $effect(() => {
        if (!getShow()) {
            return;
        }

        return () => {
            cancelCurrentSync();
        };
    });

    $effect(() => {
        return () => {
            relationRepairCoordinator.dispose();
        };
    });

    $effect(() => {
        if (!getShow()) {
            clearSyncStatusMessageClearTimeout();
            return;
        }

        scheduleSyncStatusMessageClearIfNeeded();
        return () => {
            clearSyncStatusMessageClearTimeout();
        };
    });

    $effect(() => {
        if (!getShow()) {
            return;
        }

        const nextSearchQuery = state.searchInput.trim();
        if (nextSearchQuery !== state.searchQuery) {
            searchResultStatus = "loading";
        }
        const timeoutId = setTimeout(() => {
            state.searchQuery = nextSearchQuery;
        }, searchDebounceMs);

        return () => {
            clearTimeout(timeoutId);
        };
    });

    $effect(() => {
        if (!getShow() || isSearchMode) {
            return;
        }

        const nextInitialLoadKey = resolveListingSnapshotKey(getPubkeyHex()) ?? "";
        if (
            hasAttemptedInitialLocalLoad
            && initialLocalLoadKey === nextInitialLoadKey
        ) {
            return;
        }

        hasAttemptedInitialLocalLoad = true;
        initialLocalLoadKey = nextInitialLoadKey;

        if (forceLatestInitialLoadKey === nextInitialLoadKey) {
            forceLatestInitialLoadKey = null;
            startInitialLocalLoad(loadLatestVisiblePosts);
            return;
        }

        const sessionScrollState = getNormalSessionScrollStateForCurrentPubkey();
        const pendingLatestRequest =
            consumePostHistoryShouldReturnToLatestAfterLocalPost(getPubkeyHex());
        if (shouldApplyPendingLatestRequest(pendingLatestRequest, sessionScrollState)) {
            forceDialogOpenRefreshAfterLocalPost = true;
            onSessionScrollStateInvalidated();
            startInitialLocalLoad(loadLatestVisiblePosts);
            return;
        }

        if (canPreserveSessionVisibleWindow(sessionScrollState)) {
            startInitialLocalLoad(() =>
                refreshPreservedVisibleWindow(
                    sessionScrollState,
                    pendingLatestRequest,
                ),
            );
            return;
        }

        if (sessionScrollState) {
            startInitialLocalLoad(() =>
                loadVisibleWindowAroundSessionAnchor(sessionScrollState),
            );
            return;
        }

        startInitialLocalLoad(loadLatestVisiblePosts);
    });

    $effect(() => {
        if (getShow()) {
            return;
        }

        resetFirstPostPaintState();
    });

    $effect(() => {
        if (!getShow()
            || !mediaPrefetchReady
            || firstPaintPubkeyKey !== resolveListingSnapshotKey(getPubkeyHex())) {
            return;
        }

        const currentPosts = posts;
        if (currentPosts.length === 0) {
            return;
        }

        if (!postMediaCacheService.canUsePersistentCache()) {
            return;
        }

        const urls = collectPostHistoryMediaUrls(currentPosts);
        if (urls.length === 0) {
            return;
        }

        const urlsKey = [...urls].sort().join("\u0000");
        if (urlsKey === lastPrefetchedMediaUrlsKey) {
            return;
        }
        lastPrefetchedMediaUrlsKey = urlsKey;

        void Promise.resolve(
            postMediaCacheService.prefetchCachedMediaDescriptors(urls),
        ).catch(() => {
            // Media descriptor prefetch is best-effort and must not block listing updates.
        });
    });

    onDestroy(() => {
        isDestroyed = true;
        resetLocalContinuity();
        coverageGeneration += 1;
        cancelCurrentSync();
        cancelCurrentViewRefetch();
        loadRequestId += 1;
        searchLoadRequestId += 1;
        initialLocalLoadGeneration += 1;
        postHistoryLocalSearchService.clearCache?.();
        initialLocalLoadStatus = "idle";
        firstPaintPubkeyKey = null;
        mediaPrefetchReady = false;
    });

    $effect(() => {
        if (!getShow()) {
            return;
        }

        if (!state.searchQuery) {
            const wasSearchMode = appliedSearchQuery !== "";
            resetFirstPostPaintState();
            searchLoadRequestId += 1;
            isSearchPageLoading = false;
            searchResultStatus = "idle";
            postHistoryLocalSearchService.clearCache?.();
            appliedSearchQuery = "";
            searchResultsInitialized = false;
            if (state.searchPage !== 1) {
                state.searchPage = 1;
                if (wasSearchMode) {
                    const pubkeyHex = getPubkeyHex();
                    if (pubkeyHex) {
                        void waitForFirstPostPaint(
                            pubkeyHex,
                            () => isCurrentPostHistoryLoad(pubkeyHex, loadRequestId),
                            () => state.loadedPosts.length > 0,
                        );
                    }
                }
                return;
            }

            state.searchPosts = [];
            state.searchTotalCount = 0;
            state.searchTotalCountKnown = false;
            state.searchHasNext = false;
            if (wasSearchMode) {
                const pubkeyHex = getPubkeyHex();
                if (pubkeyHex) {
                    void waitForFirstPostPaint(
                        pubkeyHex,
                        () => isCurrentPostHistoryLoad(pubkeyHex, loadRequestId),
                        () => state.loadedPosts.length > 0,
                    );
                }
            }
            return;
        }

        if (state.searchQuery !== appliedSearchQuery) {
            resetFirstPostPaintState();
            if (appliedSearchQuery === "" && state.searchPosts.length === 0) {
                state.searchPosts = state.loadedPosts;
            }
            appliedSearchQuery = state.searchQuery;
            state.searchPage = 1;
            searchResultsInitialized = true;
            void loadSearchPage(1, state.searchQuery);
            return;
        }

        appliedSearchQuery = state.searchQuery;
        if (!searchResultsInitialized) {
            searchResultsInitialized = true;
            const pubkeyHex = getPubkeyHex();
            const query = state.searchQuery;
            const requestId = ++searchLoadRequestId;
            const hasRestoredSearchPosts = state.searchPosts.length > 0;
            if (pubkeyHex && hasRestoredSearchPosts) {
                void waitForFirstPostPaint(
                    pubkeyHex,
                    () => isCurrentSearchLoad(requestId, query, pubkeyHex),
                    () => state.searchPosts.length > 0,
                );
            }
            void rebuildSearchResultsThroughPage(
                state.searchPage,
                query,
                requestId,
            );
        }
    });

    return {
        state,
        get isSearchMode() {
            return isSearchMode;
        },
        get posts() {
            return posts;
        },
        get displayTotalCount() {
            return displayTotalCount;
        },
        get displayTotalCountKnown() {
            return isSearchMode ? state.searchTotalCountKnown : state.totalCountKnown;
        },
        get displayTotalCountStatus(): PostHistoryTotalCountStatus {
            return isSearchMode
                ? state.searchTotalCountKnown
                    ? "ready"
                    : searchResultStatus === "failed" ? "failed" : "loading"
                : state.totalCountStatus;
        },
        get canLoadOlder() {
            return canLoadOlder;
        },
        get canLoadNewer() {
            return canLoadNewer;
        },
        get canReturnToLatest() {
            return canReturnToLatest;
        },
        get canJumpToOldest() {
            return canJumpToOldest;
        },
        get canFetchOlderFromRelays() {
            return canFetchOlderFromRelays;
        },
        get isFetchingOlderFromRelays() {
            return isFetchingOlderFromRelays;
        },
        get isFetchingFromRelays() {
            return isFetchingFromRelays;
        },
        get isRefetchingAroundCurrentView() {
            return isRefetchingAroundCurrentView;
        },
        get showLocalExhaustedState() {
            return showLocalExhaustedState;
        },
        /** Whether `hasOlderLocal` was measured since the latest window was replaced. */
        get isOlderLocalAvailabilityKnown() {
            return isOlderLocalAvailabilityKnown;
        },
        get showSavedPostsBoundary() {
            return showSavedPostsBoundary;
        },
        get isShowingSavedOlderPosts() {
            return state.listingMode === "sparse" && state.sparseSource === "saved";
        },
        get latestOlderBackfillUiResult() {
            return state.latestOlderBackfillUiResult;
        },
        get syncStatus() {
            return state.syncStatus;
        },
        get syncStatusMessageKey() {
            return syncStatusMessageKey;
        },
        get showStatusLoader() {
            return showStatusLoader;
        },
        get isSearchPageLoading() {
            return isSearchPageLoading;
        },
        get searchResultStatus() {
            return searchResultStatus;
        },
        get initialLocalLoadStatus() {
            return initialLocalLoadStatus;
        },
        get canRefetchAroundCurrentView() {
            return canRefetchAroundCurrentView;
        },
        get currentViewRefetchStatusMessageKey() {
            return state.currentViewRefetchMessageKey;
        },
        get currentViewRefetchStatusMessageValues() {
            return currentViewRefetchStatusMessageValues;
        },
        prepareForClose,
        suspend,
        loadOlder,
        loadNewer,
        returnToLatest,
        showSavedSelfPosts,
        showSavedOlderPosts,
        jumpToOldest,
        jumpToCreatedAt,
        jumpToEventId,
        fetchOlderFromRelays,
        refetchAroundCurrentView,
        resetSearchState,
        refreshAfterLocalImport,
        refreshAfterRelayScan,
        deleteLocalHistory,
        patchDeletedPost,
    };
}
