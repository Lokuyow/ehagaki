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
    maxLines?: number;
}

export function usePostHistoryPreviewCollapse<
    T extends PreviewCollapseItem,
>({
    getShow,
    getSessionOpen = getShow,
    getPosts,
    getContainer,
    maxLines = 5,
}: UsePostHistoryPreviewCollapseParams<T>) {
    let collapsiblePosts = $state<Record<string, boolean>>({});
    let expandedPosts = $state<Record<string, boolean>>({});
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
        });
        resizeObserver.observe(historyContainer);
    }

    function disposeResizeObserver(): void {
        resizeObserver?.disconnect();
        resizeObserver = null;
    }

    function suspend(): void {
        scheduledMeasurementRevision++; scheduledMeasurement = null;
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

    onDestroy(() => {
        disposeResizeObserver();
    });

    return {
        suspend,
        previewRef,
        isPostExpanded,
        remeasure,
        togglePostExpanded,
        shouldCollapsePost,
    };
}
