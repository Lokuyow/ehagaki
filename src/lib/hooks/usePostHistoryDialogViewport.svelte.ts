import { flushSync, onDestroy, tick } from "svelte";
import { formatPostHistoryMonthLabel } from "../postHistoryDialogUtils";
import type {
    PostHistoryDialogScrollAnchor,
    PostHistoryDialogScrollMode,
    PostHistoryDialogScrollState,
} from "../postHistoryDialogScrollState";
import {
    clearPostHistoryDialogScrollState,
    readPostHistoryDialogScrollState,
    writePostHistoryDialogScrollState,
} from "../postHistoryDialogScrollState";
import type { PostHistoryRecord } from "../storage/ehagakiDb";

type ViewportPost = Pick<PostHistoryRecord, "eventId" | "postedAt">;

type ThreadScrollPositionAnchor = {
    scopeEventId: string;
    eventId: string;
    top: number;
};

interface UsePostHistoryDialogViewportParams {
    getShow: () => boolean;
    getPubkeyHex: () => string | null | undefined;
    getPosts: () => ViewportPost[];
    getLocale: () => string | null | undefined;
    getContainer: () => HTMLDivElement | null;
    getIsSearchMode: () => boolean;
    getSearchQuery: () => string;
}

const HISTORY_SCROLL_VISIBLE_EDGE_TOLERANCE_PX = 1;
const HISTORY_SCROLL_BOTTOM_TOLERANCE_PX = 2;
const HISTORY_MONTH_LABEL_OFFSET_PX = 12;
/** Keeps a re-anchored item's top edge at least this far above the list bottom. */
const HISTORY_EVENT_MIN_VISIBLE_PX = 48;

/**
 * Reads a top edge from the top of the panel that holds the list. The whole panel slides while it
 * opens, so a position kept for a later comparison must not be in screen coordinates.
 */
function readTopInPanel(element: HTMLElement): number {
    const panelTop = element.closest(".dialog")?.getBoundingClientRect().top ?? 0;
    return element.getBoundingClientRect().top - panelTop;
}

export function canRestoreAutoLoadWindowScroll(
    direction: "older" | "newer",
    scrollTop: number,
    remainingScrollDistance: number,
    removedContentExtent: number,
): boolean {
    const availableDistance = direction === "older"
        ? scrollTop
        : remainingScrollDistance;
    return availableDistance + HISTORY_SCROLL_BOTTOM_TOLERANCE_PX
        >= removedContentExtent;
}

function buildSessionScrollRestoreKey(
    state: PostHistoryDialogScrollState,
): string {
    return `${state.pubkeyHex}:${state.mode}:${state.searchQuery}:${state.anchor.eventId}:${state.savedAt}`;
}

export function usePostHistoryDialogViewport({
    getShow,
    getPubkeyHex,
    getPosts,
    getLocale,
    getContainer,
    getIsSearchMode,
    getSearchQuery,
}: UsePostHistoryDialogViewportParams) {
    let generation = 0;
    let relatedLayoutRestorePending = false;
    let threadToggle: {
        scopeEventId: string;
        eventId: string;
        container: HTMLElement;
        scrollTop: number | null;
    } | null = null;
    let pendingScrollReset: "top" | "bottom" | null = null;
    const capture = () => { const epoch = generation; return () => getShow() && epoch === generation; };
    function suspend() { generation++; threadToggle = null; pendingScrollReset = null; cancelCurrentMonthLabelFrame(); }
    onDestroy(suspend);
    let currentMonthLabel = $state<string | null>(null);
    let isHistoryScrolledToTop = $state(true);
    let isHistoryScrolledToBottom = $state(true);
    let historyMonthLabelFrameId: number | null = null;
    let pendingSessionScrollRestore =
        $state<PostHistoryDialogScrollState | null>(null);
    let wasOpenForScrollRestore = false;
    let restoredSessionScrollKey: string | null = null;

    function getCurrentScrollMode(): PostHistoryDialogScrollMode {
        return getIsSearchMode() ? "search" : "normal";
    }

    function getCurrentScrollSearchQuery(): string {
        return getIsSearchMode() ? getSearchQuery() : "";
    }

    function readCurrentSessionScrollState(): PostHistoryDialogScrollState | null {
        return readPostHistoryDialogScrollState({
            pubkeyHex: getPubkeyHex(),
            mode: getCurrentScrollMode(),
            searchQuery: getCurrentScrollSearchQuery(),
        });
    }

    function hasPostForScrollAnchor(
        state: PostHistoryDialogScrollState | null,
    ): state is PostHistoryDialogScrollState {
        return (
            !!state
            && getPosts().some((post) => post.eventId === state.anchor.eventId)
        );
    }

    function saveCurrentSessionScrollAnchor(): void {
        const anchor = captureHistoryScrollAnchor();
        if (!anchor) {
            return;
        }

        writePostHistoryDialogScrollState({
            pubkeyHex: getPubkeyHex(),
            mode: getCurrentScrollMode(),
            searchQuery: getCurrentScrollSearchQuery(),
            anchor,
        });
    }

    function clearCurrentSessionScrollAnchor(): void {
        clearPostHistoryDialogScrollState({
            pubkeyHex: getPubkeyHex(),
            mode: getCurrentScrollMode(),
            searchQuery: getCurrentScrollSearchQuery(),
        });
        pendingSessionScrollRestore = null;
        restoredSessionScrollKey = null;
    }

    function clearAllSessionScrollAnchorsForCurrentPubkey(): void {
        clearPostHistoryDialogScrollState({
            pubkeyHex: getPubkeyHex(),
        });
        pendingSessionScrollRestore = null;
        restoredSessionScrollKey = null;
    }

    function resetHistoryScrollPosition(): void {
        pendingScrollReset = null;
        const container = getContainer();
        if (!container) {
            return;
        }

        container.scrollTop = 0;
        updateHistoryScrolledToTop();
        updateHistoryScrolledToBottom();
        cancelCurrentMonthLabelFrame();
        updateCurrentMonthLabel();
    }

    function resetHistoryScrollToBottomPosition(): void {
        pendingScrollReset = null;
        const container = getContainer();
        if (!container) {
            return;
        }

        container.scrollTop = container.scrollHeight;
        updateHistoryScrolledToTop();
        updateHistoryScrolledToBottom();
        cancelCurrentMonthLabelFrame();
        updateCurrentMonthLabel();
    }

    function updateHistoryScrolledToTop(): void {
        const container = getContainer();
        if (!container) {
            isHistoryScrolledToTop = true;
            return;
        }

        isHistoryScrolledToTop =
            container.scrollTop <= HISTORY_SCROLL_VISIBLE_EDGE_TOLERANCE_PX;
    }

    function updateHistoryScrolledToBottom(): void {
        const container = getContainer();
        if (!container) {
            isHistoryScrolledToBottom = true;
            return;
        }

        const remainingScroll =
            container.scrollHeight -
            container.clientHeight -
            container.scrollTop;
        isHistoryScrolledToBottom =
            remainingScroll <= HISTORY_SCROLL_BOTTOM_TOLERANCE_PX;
    }

    function findTopVisiblePostPostedAt(): number | null {
        const container = getContainer();
        if (!container) {
            return null;
        }

        const containerRect = container.getBoundingClientRect();
        const targetTop = containerRect.top + HISTORY_MONTH_LABEL_OFFSET_PX;
        const items = Array.from(
            container.querySelectorAll<HTMLElement>(
                "[data-post-history-event-id]",
            ),
        );

        let low = 0;
        let high = items.length;
        const firstVisibleTop =
            containerRect.top + HISTORY_SCROLL_VISIBLE_EDGE_TOLERANCE_PX;

        while (low < high) {
            const middle = Math.floor((low + high) / 2);
            const itemRect = items[middle].getBoundingClientRect();

            if (itemRect.bottom > firstVisibleTop) {
                high = middle;
            } else {
                low = middle + 1;
            }
        }

        let firstVisiblePostedAt: number | null = null;

        for (let index = low; index < items.length; index += 1) {
            const item = items[index];
            const itemRect = item.getBoundingClientRect();

            if (
                itemRect.top >=
                containerRect.bottom -
                    HISTORY_SCROLL_VISIBLE_EDGE_TOLERANCE_PX
            ) {
                break;
            }

            const postedAt = Number(item.dataset.postHistoryPostedAt);
            if (!Number.isFinite(postedAt)) {
                continue;
            }

            if (itemRect.top <= targetTop && itemRect.bottom > targetTop) {
                return postedAt;
            }

            if (firstVisiblePostedAt === null) {
                firstVisiblePostedAt = postedAt;
            }
        }

        return firstVisiblePostedAt;
    }

    function updateCurrentMonthLabel(): void {
        if (!getShow() || getPosts().length === 0) {
            currentMonthLabel = null;
            return;
        }

        const postedAt = findTopVisiblePostPostedAt();
        currentMonthLabel =
            postedAt === null
                ? null
                : formatPostHistoryMonthLabel(postedAt, getLocale());
    }

    function updateCurrentMonthLabelImmediately(): void {
        // A scroll anchor is meaningful only after the heading has its final
        // scroll-dependent height. Cancel the already-scheduled frame rather
        // than letting it change the heading after the anchor is restored.
        cancelCurrentMonthLabelFrame();
        updateCurrentMonthLabel();
        flushSync();
    }

    function cancelCurrentMonthLabelFrame(): void {
        if (historyMonthLabelFrameId === null) {
            return;
        }

        cancelAnimationFrame(historyMonthLabelFrameId);
        historyMonthLabelFrameId = null;
    }

    function scheduleCurrentMonthLabelUpdate(): void {
        if (!getShow()) {
            return;
        }

        cancelCurrentMonthLabelFrame();
        historyMonthLabelFrameId = requestAnimationFrame(() => {
            historyMonthLabelFrameId = null;
            updateCurrentMonthLabel();
        });
    }

    function handleHistoryScroll(): void {
        updateHistoryScrolledToTop();
        updateHistoryScrolledToBottom();
        if (isHistoryScrolledToBottom) {
            // The auto-load path captures its anchor immediately after the
            // bottom sentinel becomes visible. Settle the heading geometry in
            // the same scroll turn, rather than changing it after that anchor
            // has been captured.
            updateCurrentMonthLabelImmediately();
            return;
        }
        scheduleCurrentMonthLabelUpdate();
    }

    function resetHistoryScrollSoon(): void {
        pendingScrollReset = "top";
        const owned = capture();
        void tick().then(() => {
            if (!owned() || pendingScrollReset !== "top") {
                return;
            }

            resetHistoryScrollPosition();
        });
    }

    function resetHistoryScrollToBottomSoon(): void {
        pendingScrollReset = "bottom";
        const owned = capture();
        void tick().then(() => {
            if (!owned() || pendingScrollReset !== "bottom") {
                return;
            }

            resetHistoryScrollToBottomPosition();
        });
    }

    function findHistoryItem(container: HTMLElement, eventId: string): HTMLElement | null {
        return Array.from(
            container.querySelectorAll<HTMLElement>(
                "[data-post-history-event-id]",
            ),
        ).find((item) => item.dataset.postHistoryEventId === eventId) ?? null;
    }

    /** Reads an item's top edge in the panel, so it survives the list moving when the search bar closes. */
    function captureHistoryEventPanelTop(eventId: string): number | null {
        const container = getContainer();
        if (!container) return null;
        const item = findHistoryItem(container, eventId);
        return item ? readTopInPanel(item) : null;
    }

    /**
     * Places an item at a position in the panel after the list re-renders.
     * Without a position, the item goes to the top of the list.
     */
    function scrollHistoryEventToPanelTopSoon(
        eventId: string,
        panelTop: number | null = null,
    ): void {
        pendingScrollReset = null;
        const owned = capture();
        void tick().then(() => {
            if (!owned()) {
                return;
            }

            const container = getContainer();
            if (!container) return;
            const offsetTop = panelTop === null
                ? 0
                : Math.min(
                    Math.max(panelTop - readTopInPanel(container), 0),
                    Math.max(container.clientHeight - HISTORY_EVENT_MIN_VISIBLE_PX, 0),
                );
            restoreHistoryScrollAnchor({
                eventId,
                offsetTop,
            });
        });
    }

    function captureHistoryScrollAnchor(): PostHistoryDialogScrollAnchor | null {
        const container = getContainer();
        if (!container) {
            return null;
        }

        const containerRect = container.getBoundingClientRect();
        const items = Array.from(
            container.querySelectorAll<HTMLElement>(
                "[data-post-history-event-id]",
            ),
        );

        for (const item of items) {
            const eventId = item.dataset.postHistoryEventId;
            if (!eventId) {
                continue;
            }

            const itemRect = item.getBoundingClientRect();
            if (
                itemRect.bottom >
                    containerRect.top +
                        HISTORY_SCROLL_VISIBLE_EDGE_TOLERANCE_PX
                && itemRect.top <
                    containerRect.bottom -
                        HISTORY_SCROLL_VISIBLE_EDGE_TOLERANCE_PX
            ) {
                return {
                    eventId,
                    offsetTop: itemRect.top - containerRect.top,
                };
            }
        }

        return null;
    }

    function restoreHistoryScrollAnchor(
        anchor: PostHistoryDialogScrollAnchor | null,
        options: { flushUpdates?: boolean } = {},
    ): boolean {
        const container = getContainer();
        if (!anchor || !getShow() || !container) {
            return false;
        }

        if (options.flushUpdates !== false) {
            flushSync();
        }

        const anchoredItem = findHistoryItem(container, anchor.eventId);
        if (!anchoredItem) {
            return false;
        }

        const containerRect = container.getBoundingClientRect();
        const itemRect = anchoredItem.getBoundingClientRect();
        const nextOffsetTop = itemRect.top - containerRect.top;
        container.scrollTop += nextOffsetTop - anchor.offsetTop;
        scheduleCurrentMonthLabelUpdate();
        return true;
    }

    function canCommitAutoLoadWindowChange(
        direction: "older" | "newer",
        currentPosts: ViewportPost[],
        nextPosts: ViewportPost[],
    ): boolean {
        const container = getContainer();
        if (!container || currentPosts.length === 0) {
            return false;
        }

        const nextEventIds = new Set(nextPosts.map((post) => post.eventId));
        const elementsByEventId = new Map(
            Array.from(
                container.querySelectorAll<HTMLElement>(".post-history-item"),
                (element) => [element.dataset.postHistoryEventId, element] as const,
            ),
        );
        const currentElements = currentPosts.map((post) => ({
            post,
            element: elementsByEventId.get(post.eventId) ?? null,
        }));
        if (currentElements.some(({ element }) => !element)) {
            return false;
        }

        if (direction === "older") {
            const firstRetained = currentElements.find(
                ({ post }) => nextEventIds.has(post.eventId),
            );
            if (!firstRetained?.element) {
                return false;
            }

            if (firstRetained.post.eventId === currentPosts[0]?.eventId) {
                return true;
            }

            const firstRect = currentElements[0]?.element?.getBoundingClientRect();
            const retainedRect = firstRetained.element.getBoundingClientRect();
            if (!firstRect || !retainedRect) {
                return false;
            }

            const removedTopExtent = retainedRect.top - firstRect.top;
            return canRestoreAutoLoadWindowScroll(
                "older",
                container.scrollTop,
                0,
                removedTopExtent,
            );
        }

        let lastRetainedIndex = -1;
        for (let index = 0; index < currentElements.length; index += 1) {
            const entry = currentElements[index];
            if (entry && nextEventIds.has(entry.post.eventId)) {
                lastRetainedIndex = index;
            }
        }
        if (lastRetainedIndex < 0 || lastRetainedIndex === currentElements.length - 1) {
            return lastRetainedIndex >= 0;
        }

        const retainedElement = currentElements[lastRetainedIndex]?.element;
        const lastRemovedElement = currentElements.at(-1)?.element;
        if (!retainedElement || !lastRemovedElement) {
            return false;
        }

        const retainedRect = retainedElement.getBoundingClientRect();
        const removedRect = lastRemovedElement.getBoundingClientRect();
        const removedBottomExtent = removedRect.bottom - retainedRect.bottom;
        const remainingScrollDistance =
            container.scrollHeight - container.clientHeight - container.scrollTop;

        return canRestoreAutoLoadWindowScroll(
            "newer",
            0,
            remainingScrollDistance,
            removedBottomExtent,
        );
    }

    function findThreadScrollAnchorElement(
        scopeEventId: string,
        eventId: string,
    ): HTMLElement | null {
        const container = getContainer();
        if (!container) {
            return null;
        }

        return (
            Array.from(
                container.querySelectorAll<HTMLElement>(
                    "[data-post-history-thread-anchor-event-id]",
                ),
            ).find(
                (item) =>
                    item.dataset.postHistoryThreadAnchorScopeId ===
                        scopeEventId
                    && item.dataset.postHistoryThreadAnchorEventId === eventId,
            ) ?? null
        );
    }

    function captureThreadScrollPositionAnchor(
        scopeEventId: string,
        eventId: string,
    ): ThreadScrollPositionAnchor | null {
        const anchoredItem = findThreadScrollAnchorElement(
            scopeEventId,
            eventId,
        );
        if (!anchoredItem) {
            return null;
        }

        return {
            scopeEventId,
            eventId,
            top: readTopInPanel(anchoredItem),
        };
    }

    function restoreThreadScrollPositionAnchor(
        anchor: ThreadScrollPositionAnchor | null,
        flushUpdates = true,
    ): boolean {
        const container = getContainer();
        if (!anchor || !getShow() || !container) {
            return false;
        }

        if (flushUpdates) flushSync();

        const anchoredItem = findThreadScrollAnchorElement(
            anchor.scopeEventId,
            anchor.eventId,
        );
        if (!anchoredItem) {
            return false;
        }

        const topDelta = readTopInPanel(anchoredItem) - anchor.top;
        if (Math.abs(topDelta) < 0.5) {
            return true;
        }

        container.scrollTop += topDelta;
        scheduleCurrentMonthLabelUpdate();
        updateHistoryScrolledToTop();
        updateHistoryScrolledToBottom();
        return true;
    }

    async function preserveThreadParentToggleScroll(
        scopeEventId: string,
        eventId: string,
        action: () => void | Promise<void>,
    ): Promise<void> {
        const container = getContainer();
        if (!container) {
            await action();
            return;
        }
        const owned = capture();
        const anchor = captureThreadScrollPositionAnchor(scopeEventId, eventId);
        const toggle = { scopeEventId, eventId, container, scrollTop: null as number | null };
        threadToggle = toggle;
        try {
            const actionResult = action();
            await tick();
            if (owned() && threadToggle === toggle && getContainer() === container) {
                restoreThreadScrollPositionAnchor(anchor);
                toggle.scrollTop = container.scrollTop;
            }
            await actionResult;
        } finally {
            // Keep the clicked anchor available to the pre-effect for the last update.
            await tick();
            if (threadToggle === toggle) threadToggle = null;
        }
    }

    function preserveRelatedLayoutScroll(isCurrentWindow: () => boolean): void {
        const container = getContainer();
        if (!container || relatedLayoutRestorePending || threadToggle?.scrollTop === null) return;

        const owned = capture();
        const scrollTop = container.scrollTop;
        const toggle = threadToggle;
        const clickedAnchor = toggle?.container === container && toggle.scrollTop === scrollTop
            ? captureThreadScrollPositionAnchor(toggle.scopeEventId, toggle.eventId) : null;
        const rowAnchor = clickedAnchor ? null : captureHistoryScrollAnchor();
        if (!clickedAnchor && !rowAnchor) return;

        relatedLayoutRestorePending = true;
        void tick().then(() => {
            relatedLayoutRestorePending = false;
            if (!owned() || !isCurrentWindow() || getContainer() !== container) return;
            // Sync layout first so native scroll anchoring, when enabled, has run.
            void container.scrollHeight;
            if (Math.abs(container.scrollTop - scrollTop) >= 0.5) return;
            if (clickedAnchor) restoreThreadScrollPositionAnchor(clickedAnchor, false);
            else restoreHistoryScrollAnchor(rowAnchor, { flushUpdates: false });
        });
    }

    $effect(() => {
        if (!getShow()) {
            wasOpenForScrollRestore = false;
            pendingSessionScrollRestore = null;
            restoredSessionScrollKey = null;
            currentMonthLabel = null;
            cancelCurrentMonthLabelFrame();
            return;
        }

        if (wasOpenForScrollRestore) {
            return;
        }

        wasOpenForScrollRestore = true;
        pendingSessionScrollRestore = readCurrentSessionScrollState();
        restoredSessionScrollKey = null;
    });

    $effect(() => {
        if (!getShow() || !hasPostForScrollAnchor(pendingSessionScrollRestore)) {
            return;
        }

        const scrollState = pendingSessionScrollRestore;
        const restoreKey = buildSessionScrollRestoreKey(scrollState);
        if (restoredSessionScrollKey === restoreKey) {
            return;
        }

        const owned = capture();
        void tick().then(() => {
            if (!owned() || pendingSessionScrollRestore !== scrollState) {
                return;
            }

            restoreHistoryScrollAnchor(scrollState.anchor);
            restoredSessionScrollKey = restoreKey;
            pendingSessionScrollRestore = null;
        });
    });

    $effect(() => {
        if (!getShow()) {
            currentMonthLabel = null;
            cancelCurrentMonthLabelFrame();
            return;
        }

        getContainer();
        getPosts();
        getLocale();

        const owned = capture();
        void tick().then(() => {
            if (!owned()) {
                return;
            }

            if (pendingScrollReset === "top") {
                resetHistoryScrollPosition();
                return;
            }
            if (pendingScrollReset === "bottom") {
                resetHistoryScrollToBottomPosition();
                return;
            }

            updateCurrentMonthLabel();
            updateHistoryScrolledToTop();
            updateHistoryScrolledToBottom();
        });

        return () => {
            cancelCurrentMonthLabelFrame();
        };
    });

    return {
        suspend,
        get currentMonthLabel() {
            return currentMonthLabel;
        },
        get isHistoryScrolledToTop() {
            return isHistoryScrolledToTop;
        },
        get isHistoryScrolledToBottom() {
            return isHistoryScrolledToBottom;
        },
        readCurrentSessionScrollState,
        saveCurrentSessionScrollAnchor,
        clearCurrentSessionScrollAnchor,
        clearAllSessionScrollAnchorsForCurrentPubkey,
        handleHistoryScroll,
        resetHistoryScrollSoon,
        resetHistoryScrollToBottomSoon,
        captureHistoryEventPanelTop,
        scrollHistoryEventToPanelTopSoon,
        captureHistoryScrollAnchor,
        canCommitAutoLoadWindowChange,
        restoreHistoryScrollAnchor,
        preserveThreadParentToggleScroll,
        preserveRelatedLayoutScroll,
    };
}
