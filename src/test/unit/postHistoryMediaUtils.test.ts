import { describe, expect, it } from "vitest";
import { extractPostHistoryMedia, restoreAvifHistoryMedia } from "../../lib/postHistoryMediaUtils";

describe("postHistoryMediaUtils", () => {
    it("preserves imeta tag order, keeps unmatched imeta for compatibility, then appends new content media", () => {
        expect(
            extractPostHistoryMedia({
                content:
                    "https://example.com/content.jpg https://example.com/duplicate.jpg https://example.com/video.mp4",
                tags: [
                    [
                        "imeta",
                        "url https://example.com/unmatched.jpg",
                        "m image/jpeg",
                        "alt unmatched",
                    ],
                    [
                        "imeta",
                        "url https://example.com/duplicate.jpg",
                        "m image/webp",
                        "dim 640x480",
                    ],
                ],
            }),
        ).toEqual([
            {
                url: "https://example.com/unmatched.jpg",
                mimeType: "image/jpeg",
                alt: "unmatched",
                blurhash: undefined,
                dim: undefined,
                size: undefined,
                uploadProtocol: undefined,
            },
            {
                url: "https://example.com/duplicate.jpg",
                mimeType: "image/webp",
                alt: undefined,
                blurhash: undefined,
                dim: "640x480",
                size: undefined,
                uploadProtocol: undefined,
            },
            {
                url: "https://example.com/content.jpg",
                mimeType: "image/jpeg",
            },
            {
                url: "https://example.com/video.mp4",
                mimeType: "video/mp4",
            },
        ]);
    });

    it("uses shared trailing parsing for content media URLs", () => {
        expect(
            extractPostHistoryMedia({
                content:
                    "画像（https://example.com/image.jpg）。動画 https://example.com/video.mp4!?",
                tags: [],
            }),
        ).toEqual([
            {
                url: "https://example.com/image.jpg",
                mimeType: "image/jpeg",
            },
            {
                url: "https://example.com/video.mp4",
                mimeType: "video/mp4",
            },
        ]);
    });

    it("keeps balanced URL parentheses when extracting media", () => {
        expect(
            extractPostHistoryMedia({
                content: "https://example.com/image_(small).jpg)",
                tags: [],
            }),
        ).toEqual([
            {
                url: "https://example.com/image_(small).jpg",
                mimeType: "image/jpeg",
            },
        ]);
    });

    it("keeps URL-internal apostrophes and full-width punctuation in media URLs", () => {
        expect(
            extractPostHistoryMedia({
                content:
                    "https://example.com/foo'bar/image.jpg https://example.com/記事。続き/video.mp4",
                tags: [],
            }),
        ).toEqual([
            {
                url: "https://example.com/foo'bar/image.jpg",
                mimeType: "image/jpeg",
            },
            {
                url: "https://example.com/%E8%A8%98%E4%BA%8B%E3%80%82%E7%B6%9A%E3%81%8D/video.mp4",
                mimeType: "video/mp4",
            },
        ]);
    });

    it("keeps internal closing brackets in media URLs", () => {
        expect(
            extractPostHistoryMedia({
                content:
                    "https://example.com/foo)bar/image.jpg https://example.com/foo]bar/video.mp4",
                tags: [],
            }),
        ).toEqual([
            {
                url: "https://example.com/foo)bar/image.jpg",
                mimeType: "image/jpeg",
            },
            {
                url: "https://example.com/foo]bar/video.mp4",
                mimeType: "video/mp4",
            },
        ]);
    });

    it("keeps closing brackets inside outer-bracketed media URLs", () => {
        expect(
            extractPostHistoryMedia({
                content: "（https://example.com/foo）bar/image.jpg）",
                tags: [],
            }),
        ).toEqual([
            {
                url: "https://example.com/foo%EF%BC%89bar/image.jpg",
                mimeType: "image/jpeg",
            },
        ]);
    });

    it("extracts media when URL syntax continues after an outer-bracket candidate", () => {
        expect(
            extractPostHistoryMedia({
                content: "(https://example.com/foo)bar/image.jpg)",
                tags: [],
            }),
        ).toEqual([
            {
                url: "https://example.com/foo)bar/image.jpg",
                mimeType: "image/jpeg",
            },
        ]);
    });

    it("keeps prose after punctuation-confirmed media boundaries", () => {
        expect(
            extractPostHistoryMedia({
                content: "(https://example.com/image.jpg.)next)",
                tags: [],
            }),
        ).toEqual([
            {
                url: "https://example.com/image.jpg",
                mimeType: "image/jpeg",
            },
        ]);
    });

    it("keeps prose after the earliest natural media boundary", () => {
        expect(
            extractPostHistoryMedia({
                content: "(https://example.com/foo)bar/image.jpg.)next)",
                tags: [],
            }),
        ).toEqual([
            {
                url: "https://example.com/foo)bar/image.jpg",
                mimeType: "image/jpeg",
            },
        ]);
    });

    it("extracts media without absorbing prose after an outer Japanese bracket", () => {
        expect(
            extractPostHistoryMedia({
                content: "（https://example.com/image.jpg）。次の説明（補足）",
                tags: [],
            }),
        ).toEqual([
            {
                url: "https://example.com/image.jpg",
                mimeType: "image/jpeg",
            },
        ]);
    });

    it("ignores invalid, relative, and non-HTTP media-looking values", () => {
        expect(
            extractPostHistoryMedia({
                content:
                    "https://] /image.jpg data:image/png,abc ftp://example.com/image.jpg",
                tags: [],
            }),
        ).toEqual([]);
    });

    it("recognizes AVIF paths with queries and restores missing history attachments once", () => {
        const url = "https://example.com/frame.AVIF?token=1";
        const content = "(" + url + "). " + url + " https://example.com/download?name=other.avif";
        const oldMedia = [{ url: "https://example.com/previous.png", mimeType: "image/png" }];
        const restored = restoreAvifHistoryMedia(content, oldMedia);

        expect(extractPostHistoryMedia({ content: url, tags: [] })).toEqual([{ url, mimeType: "image/avif" }]);
        expect(restored).toEqual([...oldMedia, { url, mimeType: "image/avif" }]);
        expect(restoreAvifHistoryMedia(content, restored)).toBe(restored);
    });

    it("extracts audio URLs from content with an inferred audio MIME type", () => {
        expect(
            extractPostHistoryMedia({
                content: "voice https://example.com/a/voice.mp3 https://example.com/b.m4a?x=1 https://example.com/c.opus",
                tags: [],
            }),
        ).toEqual([
            { url: "https://example.com/a/voice.mp3", mimeType: "audio/mpeg" },
            { url: "https://example.com/b.m4a?x=1", mimeType: "audio/mp4" },
            { url: "https://example.com/c.opus", mimeType: "audio/ogg" },
        ]);
    });

    it("uses imeta MIME hints before extension fallback when classifying media", () => {
        expect(
            extractPostHistoryMedia({
                content:
                    "https://example.com/extension.jpg https://example.com/hinted.bin",
                tags: [
                    [
                        "imeta",
                        "url https://example.com/hinted.bin",
                        "m video/mp4",
                    ],
                ],
            }),
        ).toEqual([
            {
                url: "https://example.com/hinted.bin",
                mimeType: "video/mp4",
                alt: undefined,
                blurhash: undefined,
                dim: undefined,
                size: undefined,
                uploadProtocol: undefined,
            },
            {
                url: "https://example.com/extension.jpg",
                mimeType: "image/jpeg",
            },
        ]);
    });
});
