/**
 * Reverse index from a custom emoji URL to the preview event IDs whose text
 * contains it, so an emoji state change re-measures only those previews.
 */
export type EmojiUrlPreviewIndex = ReadonlyMap<string, readonly string[]>;

export interface EmojiUrlPreviewEntry {
    eventId: string;
    emojiUrls: readonly string[];
}

export function buildEmojiUrlPreviewIndex(
    entries: Iterable<EmojiUrlPreviewEntry>,
): EmojiUrlPreviewIndex {
    const index = new Map<string, string[]>();
    for (const { eventId, emojiUrls } of entries) {
        for (const url of emojiUrls) {
            const eventIds = index.get(url);
            if (eventIds) {
                eventIds.push(eventId);
            } else {
                index.set(url, [eventId]);
            }
        }
    }
    return index;
}

export function collectPreviewEventIdsForEmojiUrls(
    index: EmojiUrlPreviewIndex,
    emojiUrls: Iterable<string>,
): Set<string> {
    const eventIds = new Set<string>();
    for (const url of emojiUrls) {
        for (const eventId of index.get(url) ?? []) {
            eventIds.add(eventId);
        }
    }
    return eventIds;
}
