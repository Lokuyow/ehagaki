import { getContext, setContext } from "svelte";

export interface RelatedPreviewCollapseEntry {
    eventId: string;
    content: string;
    emojiUrls: string[];
}

export interface RelatedPreviewCollapseContext {
    previewRef: (
        node: HTMLElement,
        eventId: string,
    ) => { destroy?: () => void } | void;
    isPostExpanded: (post: { eventId: string; content: string }) => boolean;
    shouldCollapsePost: (post: { eventId: string; content: string }) => boolean;
    togglePostExpanded: (eventId: string) => void;
    registerPreview: (entry: RelatedPreviewCollapseEntry) => void;
    unregisterPreview: (eventId: string) => void;
}

const RELATED_PREVIEW_COLLAPSE_KEY = Symbol("related-preview-collapse");

export function createRelatedPreviewCollapseRegistry() {
    let entries = $state.raw<Record<string, RelatedPreviewCollapseEntry>>({});

    function registerPreview(entry: RelatedPreviewCollapseEntry): void {
        const previous = entries[entry.eventId];
        if (
            previous?.content === entry.content
            && previous.emojiUrls.length === entry.emojiUrls.length
            && previous.emojiUrls.every(
                (url, index) => url === entry.emojiUrls[index],
            )
        ) {
            return;
        }
        entries = { ...entries, [entry.eventId]: entry };
    }

    function unregisterPreview(eventId: string): void {
        if (!(eventId in entries)) return;
        const next = { ...entries };
        delete next[eventId];
        entries = next;
    }

    return {
        get entries() {
            return entries;
        },
        registerPreview,
        unregisterPreview,
    };
}

export function setRelatedPreviewCollapseContext(
    context: RelatedPreviewCollapseContext,
): void {
    setContext(RELATED_PREVIEW_COLLAPSE_KEY, context);
}

export function getRelatedPreviewCollapseContext():
    | RelatedPreviewCollapseContext
    | undefined {
    return getContext<RelatedPreviewCollapseContext | undefined>(
        RELATED_PREVIEW_COLLAPSE_KEY,
    );
}
