import { onDestroy, tick, untrack } from "svelte";

interface PreviewCollapseItem {
    eventId: string;
    content: string;
    forceCollapsible?: boolean;
}

interface UsePostHistoryPreviewCollapseParams<
    T extends PreviewCollapseItem,
> {
    getShow: () => boolean;
    getSessionOpen?: () => boolean;
    getPosts: () => T[];
    getContainer: () => HTMLElement | null;
    getScrollContainer?: () => HTMLElement | null;
    maxLines?: number;
}

export function usePostHistoryPreviewCollapse<
    T extends PreviewCollapseItem,
>({
    getShow,
    getSessionOpen = getShow,
    getPosts,
    getContainer,
    getScrollContainer = getContainer,
    maxLines = 5,
}: UsePostHistoryPreviewCollapseParams<T>) {
    let collapsiblePosts = $state<Record<string, boolean>>({});
    let expandedPosts = $state<Record<string, boolean>>({});
    let floatingCollapseEventId = $state<string | null>(null);
    let postPreviewElements: Record<string, HTMLElement | null> = {};
    let resizeObserver: ResizeObserver | null = null;
    let observedPostInputs = new Map<
        string,
        Pick<PreviewCollapseItem, "content" | "forceCollapsible">
    >();
    let dirtyPostEventIds = new Set<string>();
    let measureAllVisiblePreviews = false;
    let scheduledMeasurement: Promise<void> | null = null;
    let scheduledMeasurementRevision = 0;
    let floatingUpdateFrame: number | null = null;

    function getLineHeight(element: HTMLElement): number {
        const style = getComputedStyle(element);
        const parsedLineHeight = parseFloat(style.lineHeight);
        if (!parsedLineHeight || Number.isNaN(parsedLineHeight)) {
            const parsedFontSize = parseFloat(style.fontSize);
            return parsedFontSize && !Number.isNaN(parsedFontSize)
                ? parsedFontSize * 1.5
                : 24;
        }
        return parsedLineHeight;
    }

    function previewRef(node: HTMLElement, eventId: string) {
        postPreviewElements[eventId] = node;
        void requestMeasurement(eventId);

        return {
            destroy() {
                if (postPreviewElements[eventId] === node) {
                    delete postPreviewElements[eventId];
                }
            },
        };
    }

    function replaceCollapsiblePosts(
        nextCollapsiblePosts: Record<string, boolean>,
    ): void {
        const currentEventIds = Object.keys(collapsiblePosts);
        const nextEventIds = Object.keys(nextCollapsiblePosts);
        if (
            currentEventIds.length === nextEventIds.length
            && currentEventIds.every(
                (eventId) =>
                    collapsiblePosts[eventId]
                    === nextCollapsiblePosts[eventId],
            )
        ) {
            return;
        }

        collapsiblePosts = nextCollapsiblePosts;
    }

    function measureRequestedPreviews(): void {
        if (!getShow()) {
            dirtyPostEventIds.clear();
            measureAllVisiblePreviews = false;
            replaceCollapsiblePosts({});
            return;
        }

        const posts = getPosts();
        const dirtyEventIds = dirtyPostEventIds;
        const measureAll = measureAllVisiblePreviews;
        dirtyPostEventIds = new Set();
        measureAllVisiblePreviews = false;
        const nextCollapsiblePosts: Record<string, boolean> = {};
        const lineHeightByKey = new Map<string, number>();

        for (const post of posts) {
            if (post.forceCollapsible) {
                continue;
            }

            if (!measureAll && !dirtyEventIds.has(post.eventId)) {
                const existingResult = collapsiblePosts[post.eventId];
                if (existingResult !== undefined) {
                    nextCollapsiblePosts[post.eventId] = existingResult;
                }
                continue;
            }

            const previewEl = postPreviewElements[post.eventId];
            if (!previewEl) {
                continue;
            }

            const lineHeightKey = `${previewEl.className}\0${previewEl.parentElement?.getAttribute("style") ?? ""}`;
            let lineHeight = lineHeightByKey.get(lineHeightKey);
            if (lineHeight === undefined) {
                lineHeight = getLineHeight(previewEl);
                lineHeightByKey.set(lineHeightKey, lineHeight);
            }
            const maxHeight = lineHeight * maxLines;
            const renderedHeight = previewEl.scrollHeight;
            nextCollapsiblePosts[post.eventId] = renderedHeight > 0
                ? renderedHeight > maxHeight + 0.5
                : post.content.split("\n").length > maxLines;
        }

        replaceCollapsiblePosts(nextCollapsiblePosts);
    }

    function scheduleMeasurement(): Promise<void> {
        if (scheduledMeasurement) {
            return scheduledMeasurement;
        }

        const revision = ++scheduledMeasurementRevision;
        const measurement = tick().then(() => {
            if (revision !== scheduledMeasurementRevision) {
                return;
            }

            scheduledMeasurement = null;
            measureRequestedPreviews();
        });
        scheduledMeasurement = measurement;
        return measurement;
    }

    function requestMeasurement(eventId?: string): Promise<void> {
        if (eventId) {
            dirtyPostEventIds.add(eventId);
        } else {
            measureAllVisiblePreviews = true;
        }

        return scheduleMeasurement();
    }

    function remeasure(eventIds?: Iterable<string>): Promise<void> {
        if (eventIds === undefined) {
            return requestMeasurement();
        }
        let added = false;
        for (const eventId of eventIds) {
            if (eventId) {
                dirtyPostEventIds.add(eventId);
                added = true;
            }
        }
        if (!added) {
            return scheduledMeasurement ?? Promise.resolve();
        }
        return scheduleMeasurement();
    }

    function cancelFloatingUpdate(): void {
        if (floatingUpdateFrame !== null && typeof cancelAnimationFrame === "function") {
            cancelAnimationFrame(floatingUpdateFrame);
        }
        floatingUpdateFrame = null;
    }

    function resolveFloatingCollapseEventId(): string | null {
        if (!getShow()) return null;
        const scrollContainer = getScrollContainer();
        if (!scrollContainer) return null;
        const viewportRect = scrollContainer.getBoundingClientRect();
        if (viewportRect.height <= 0) return null;

        let bestEventId: string | null = null;
        let bestOverlap = 0;

        for (const [eventId, expanded] of Object.entries(expandedPosts)) {
            if (!expanded) continue;
            const el = postPreviewElements[eventId];
            if (!el?.isConnected) continue;
            const rect = el.getBoundingClientRect();
            if (rect.height <= 0) continue;
            if (
                rect.top < viewportRect.bottom - 48
                && rect.bottom > viewportRect.top + 48
                && rect.bottom > viewportRect.bottom + 24
            ) {
                const overlap =
                    Math.min(rect.bottom, viewportRect.bottom)
                    - Math.max(rect.top, viewportRect.top);
                if (overlap > bestOverlap) {
                    bestOverlap = overlap;
                    bestEventId = eventId;
                }
            }
        }

        return bestEventId;
    }

    function updateFloatingCollapseTarget(): void {
        floatingCollapseEventId = resolveFloatingCollapseEventId();
    }

    function scheduleFloatingCollapseUpdate(): void {
        if (typeof requestAnimationFrame !== "function") {
            updateFloatingCollapseTarget();
            return;
        }
        if (floatingUpdateFrame !== null) return;
        floatingUpdateFrame = requestAnimationFrame(() => {
            floatingUpdateFrame = null;
            updateFloatingCollapseTarget();
        });
    }

    function collapseFloatingPost(): void {
        const eventId = floatingCollapseEventId;
        if (!eventId) return;
        const scrollContainer = getScrollContainer();
        const el = postPreviewElements[eventId];
        if (scrollContainer && el?.isConnected) {
            const viewportRect = scrollContainer.getBoundingClientRect();
            const targetEl =
                el.closest<HTMLElement>(
                    ".post-history-related-card, .post-history-item, .notification-entry, .target-preview",
                ) ?? el;
            const targetRect = targetEl.getBoundingClientRect();
            if (targetRect.top < viewportRect.top) {
                scrollContainer.scrollTop = Math.max(
                    0,
                    scrollContainer.scrollTop
                        + (targetRect.top - viewportRect.top)
                        - 8,
                );
            }
        }
        togglePostExpanded(eventId);
        floatingCollapseEventId = null;
    }

    function setupResizeObserver(): void {
        const historyContainer = getContainer();
        if (typeof ResizeObserver === "undefined" || !historyContainer) {
            return;
        }

        if (resizeObserver) {
            return;
        }

        resizeObserver = new ResizeObserver(() => {
            void requestMeasurement();
            scheduleFloatingCollapseUpdate();
        });
        resizeObserver.observe(historyContainer);
    }

    function disposeResizeObserver(): void {
        resizeObserver?.disconnect();
        resizeObserver = null;
    }

    function suspend(): void {
        scheduledMeasurementRevision++; scheduledMeasurement = null;
        cancelFloatingUpdate();
        floatingCollapseEventId = null;
        disposeResizeObserver();
        postPreviewElements = {};
    }
    function resetState(): void {
        suspend();
        replaceCollapsiblePosts({});
        expandedPosts = {};
        postPreviewElements = {};
        observedPostInputs.clear();
        dirtyPostEventIds.clear();
        measureAllVisiblePreviews = false;
        disposeResizeObserver();
    }

    function isPostExpanded(post: T): boolean {
        return expandedPosts[post.eventId] ?? false;
    }

    function togglePostExpanded(eventId: string): void {
        expandedPosts = {
            ...expandedPosts,
            [eventId]: !expandedPosts[eventId],
        };
    }

    function shouldCollapsePost(post: T): boolean {
        return post.forceCollapsible === true
            || (collapsiblePosts[post.eventId] ?? false);
    }

    $effect(() => {
        if (getSessionOpen()) return;
        untrack(resetState);
    });

    $effect(() => {
        if (!getShow()) {
            return;
        }

        const posts = getPosts();
        const nextObservedPostInputs = new Map<
            string,
            Pick<PreviewCollapseItem, "content" | "forceCollapsible">
        >();
        for (const post of posts) {
            const nextInput = {
                content: post.content,
                forceCollapsible: post.forceCollapsible,
            };
            const previousInput = observedPostInputs.get(post.eventId);
            if (
                previousInput?.content !== nextInput.content
                || previousInput.forceCollapsible !== nextInput.forceCollapsible
            ) {
                dirtyPostEventIds.add(post.eventId);
            }
            nextObservedPostInputs.set(post.eventId, nextInput);
        }
        observedPostInputs = nextObservedPostInputs;

        void scheduleMeasurement();
    });

    $effect(() => {
        if (!getShow() || !getContainer()) {
            return;
        }

        setupResizeObserver();
        return () => {
            disposeResizeObserver();
        };
    });

    $effect(() => {
        const show = getShow();
        const expanded = expandedPosts;
        collapsiblePosts;
        const scrollContainer = getScrollContainer();
        const hasExpanded = Object.values(expanded).some(Boolean);
        if (!show || !hasExpanded || !scrollContainer) {
            cancelFloatingUpdate();
            floatingCollapseEventId = null;
            return;
        }
        updateFloatingCollapseTarget();
        const handleScroll = () => scheduleFloatingCollapseUpdate();
        scrollContainer.addEventListener("scroll", handleScroll, { passive: true });
        return () => {
            scrollContainer.removeEventListener("scroll", handleScroll);
            cancelFloatingUpdate();
        };
    });

    onDestroy(() => {
        cancelFloatingUpdate();
        floatingCollapseEventId = null;
        disposeResizeObserver();
    });

    return {
        suspend,
        previewRef,
        isPostExpanded,
        remeasure,
        togglePostExpanded,
        shouldCollapsePost,
        get floatingCollapseEventId() {
            return floatingCollapseEventId;
        },
        collapseFloatingPost,
    };
}
