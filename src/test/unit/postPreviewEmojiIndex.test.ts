import { describe, expect, it } from "vitest";
import {
    buildEmojiUrlPreviewIndex,
    collectPreviewEventIdsForEmojiUrls,
} from "../../lib/postPreviewEmojiIndex";

const URL_A = "https://example.com/a.png";
const URL_B = "https://example.com/b.png";
const URL_C = "https://example.com/c.png";

describe("postPreviewEmojiIndex", () => {
    const index = buildEmojiUrlPreviewIndex([
        { eventId: "post-1", emojiUrls: [URL_A, URL_B] },
        { eventId: "post-2", emojiUrls: [URL_B] },
        { eventId: "post-3", emojiUrls: [] },
    ]);

    it("indexes every preview that contains each emoji URL", () => {
        expect(index.get(URL_A)).toEqual(["post-1"]);
        expect(index.get(URL_B)).toEqual(["post-1", "post-2"]);
        expect(index.has(URL_C)).toBe(false);
    });

    it("collects each affected preview once across changed URLs", () => {
        expect([...collectPreviewEventIdsForEmojiUrls(index, [URL_A, URL_B])])
            .toEqual(["post-1", "post-2"]);
    });

    it("returns no previews for URLs only used outside preview text", () => {
        expect(collectPreviewEventIdsForEmojiUrls(index, [URL_C]).size).toBe(0);
        expect(collectPreviewEventIdsForEmojiUrls(index, []).size).toBe(0);
    });

    it("builds an empty index from no entries", () => {
        expect(buildEmojiUrlPreviewIndex([]).size).toBe(0);
    });
});
