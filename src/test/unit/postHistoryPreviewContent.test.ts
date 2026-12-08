import { render, screen } from "@testing-library/svelte";
import { describe, expect, it } from "vitest";
import PostHistoryPreviewContent from "../../components/PostHistoryPreviewContent.svelte";
import { settingsStore } from "../../stores/settingsStore.svelte";

const emojiUrl = "https://example.com/blobcat.webp";

const previewContent = {
    segments: [
        { type: "text" as const, text: "before " },
        {
            type: "emoji" as const,
            shortcode: "blobcat",
            shortcodeLower: "blobcat",
            rawShortcodeText: ":blobcat:",
            url: emojiUrl,
        },
        { type: "text" as const, text: " after" },
    ],
    emojiUrls: [emojiUrl],
};

describe("PostHistoryPreviewContent", () => {
    it("links hashtags to the configured external client and keeps plain text when unsupported", () => {
        const hashtagContent = {
            segments: [
                { type: "text" as const, text: "see " },
                { type: "hashtag" as const, hashtag: "nostr" },
            ],
            emojiUrls: [],
        };
        const previous = settingsStore.externalNostrClient;
        try {
            settingsStore.externalNostrClient = "nostter";
            const view = render(PostHistoryPreviewContent, { props: { previewContent: hashtagContent } });
            const link = view.container.querySelector("a.hashtag-link");
            expect(link?.getAttribute("href")).toBe("https://nostter.app/search?q=%23nostr");
            expect(link?.getAttribute("target")).toBe("_blank");
            expect(link?.textContent).toBe("#nostr");
            view.unmount();

            settingsStore.externalNostrClient = "njump";
            const plain = render(PostHistoryPreviewContent, { props: { previewContent: hashtagContent } });
            expect(plain.container.querySelector("a.hashtag-link")).toBeNull();
            expect(plain.container.textContent).toContain("#nostr");
        } finally {
            settingsStore.externalNostrClient = previous;
        }
    });

    it("renders a placeholder slot while loading and uses stored aspect ratio width", () => {
        const { container } = render(PostHistoryPreviewContent, {
            props: {
                previewContent,
                emojiLoadStateByUrl: {
                    [emojiUrl]: "loading",
                },
                emojiImageMetaByUrl: {
                    [emojiUrl]: {
                        aspectRatio: 2,
                    },
                },
            },
        });

        const slot = container.querySelector(
            ".post-history-custom-emoji-slot",
        ) as HTMLSpanElement | null;
        expect(slot).toBeTruthy();
        expect(slot?.getAttribute("style")).toContain("60px");
        expect(
            container.querySelector(".post-history-custom-emoji-placeholder"),
        ).toBeTruthy();
        expect(screen.queryByText(":blobcat:")).toBeNull();
    });

    it("falls back to the default slot width when metadata is unavailable", () => {
        const { container } = render(PostHistoryPreviewContent, {
            props: {
                previewContent,
                emojiLoadStateByUrl: {
                    [emojiUrl]: "loading",
                },
            },
        });

        const slot = container.querySelector(
            ".post-history-custom-emoji-slot",
        ) as HTMLSpanElement | null;
        expect(slot?.getAttribute("style")).toContain("30px");
    });

    it("resizes a non-square emoji slot when its aspect ratio arrives after the first render", async () => {
        const view = render(PostHistoryPreviewContent, {
            props: {
                previewContent,
                emojiLoadStateByUrl: { [emojiUrl]: "loading" },
            },
        });
        const getSlotStyle = (selector = ".post-history-custom-emoji-slot") =>
            view.container.querySelector(selector)?.getAttribute("style");
        expect(getSlotStyle()).toContain("width: 30px");

        await view.rerender({
            previewContent,
            emojiLoadStateByUrl: { [emojiUrl]: "ready" },
            emojiImageMetaByUrl: { [emojiUrl]: { aspectRatio: 2 } },
        });

        expect(getSlotStyle()).toContain("width: 60px");
        expect(getSlotStyle()).toContain("height: 30px");

        await view.rerender({
            previewContent,
            emojiLoadStateByUrl: { [emojiUrl]: "failed" },
            emojiImageMetaByUrl: { [emojiUrl]: { aspectRatio: 2 } },
        });

        const failedEmoji = view.container.querySelector(
            ".post-history-custom-emoji-failed",
        );
        expect(failedEmoji?.getAttribute("style")).toContain("width: 60px");
        expect(failedEmoji?.getAttribute("aria-label")).toBe(":blobcat:");
        expect(failedEmoji?.getAttribute("tabindex")).toBe("0");
    });

    it("keeps the resolved slot width stable across load state changes", async () => {
        const view = render(PostHistoryPreviewContent, {
            props: {
                previewContent,
                emojiLoadStateByUrl: { [emojiUrl]: "loading" },
                emojiImageMetaByUrl: { [emojiUrl]: { aspectRatio: 1.5 } },
            },
        });
        const slot = () =>
            view.container.querySelector(".post-history-custom-emoji-slot");
        const loadingStyle = slot()?.getAttribute("style");
        expect(loadingStyle).toContain("width: 45px");

        await view.rerender({
            previewContent,
            emojiLoadStateByUrl: { [emojiUrl]: "ready" },
            emojiImageMetaByUrl: { [emojiUrl]: { aspectRatio: 1.5 } },
        });

        expect(slot()?.getAttribute("style")).toBe(loadingStyle);
        expect(view.container.querySelector("img.post-history-custom-emoji")).toBeTruthy();
    });

    it("recomputes the slot width and height when emojiSize changes", async () => {
        const view = render(PostHistoryPreviewContent, {
            props: {
                previewContent,
                emojiLoadStateByUrl: { [emojiUrl]: "ready" },
                emojiImageMetaByUrl: { [emojiUrl]: { aspectRatio: 2 } },
                emojiSize: 30,
            },
        });
        const slot = () =>
            view.container.querySelector(".post-history-custom-emoji-slot");
        expect(slot()?.getAttribute("style")).toContain("width: 60px");

        await view.rerender({
            previewContent,
            emojiLoadStateByUrl: { [emojiUrl]: "ready" },
            emojiImageMetaByUrl: { [emojiUrl]: { aspectRatio: 2 } },
            emojiSize: 24,
        });

        expect(slot()?.getAttribute("style")).toContain("width: 48px");
        expect(slot()?.getAttribute("style")).toContain("height: 24px");
    });

    it.each([
        ["zero", 0],
        ["negative", -2],
        ["NaN", Number.NaN],
        ["Infinity", Number.POSITIVE_INFINITY],
    ])("falls back to a square slot for a %s aspect ratio", (_label, aspectRatio) => {
        const { container } = render(PostHistoryPreviewContent, {
            props: {
                previewContent,
                emojiLoadStateByUrl: { [emojiUrl]: "ready" },
                emojiImageMetaByUrl: { [emojiUrl]: { aspectRatio } },
            },
        });

        expect(
            container.querySelector(".post-history-custom-emoji-slot")
                ?.getAttribute("style"),
        ).toContain("width: 30px");
    });

    it("formats fractional slot widths without trailing zeros", () => {
        const { container } = render(PostHistoryPreviewContent, {
            props: {
                previewContent,
                emojiLoadStateByUrl: { [emojiUrl]: "ready" },
                emojiImageMetaByUrl: { [emojiUrl]: { aspectRatio: 1 / 3 } },
            },
        });

        expect(
            container.querySelector(".post-history-custom-emoji-slot")
                ?.getAttribute("style"),
        ).toContain("width: 10px");
    });

    it("sizes every occurrence of the same emoji URL from the shared metadata", async () => {
        const repeatedContent = {
            segments: [
                previewContent.segments[1],
                { type: "text" as const, text: " and " },
                previewContent.segments[1],
            ],
            emojiUrls: [emojiUrl],
        };
        const view = render(PostHistoryPreviewContent, {
            props: {
                previewContent: repeatedContent,
                emojiLoadStateByUrl: { [emojiUrl]: "loading" },
            },
        });

        await view.rerender({
            previewContent: repeatedContent,
            emojiLoadStateByUrl: { [emojiUrl]: "ready" },
            emojiImageMetaByUrl: { [emojiUrl]: { aspectRatio: 0.5 } },
        });

        const slots = view.container.querySelectorAll(
            ".post-history-custom-emoji-slot",
        );
        expect(slots).toHaveLength(2);
        for (const slot of slots) {
            expect(slot.getAttribute("style")).toContain("width: 15px");
        }
    });

    it("renders text without emoji slots when the preview has no emoji", () => {
        const { container } = render(PostHistoryPreviewContent, {
            props: {
                previewContent: {
                    segments: [{ type: "text" as const, text: "plain text" }],
                    emojiUrls: [],
                },
                emojiLoadStateByUrl: { [emojiUrl]: "ready" },
                emojiImageMetaByUrl: { [emojiUrl]: { aspectRatio: 2 } },
            },
        });

        expect(container.textContent).toContain("plain text");
        expect(
            container.querySelector(".post-history-custom-emoji-slot"),
        ).toBeNull();
    });

    it("renders the emoji image inside the same 30px high bottom-aligned slot when ready", () => {
        const { container } = render(PostHistoryPreviewContent, {
            props: {
                previewContent,
                emojiLoadStateByUrl: {
                    [emojiUrl]: "ready",
                },
                emojiImageMetaByUrl: {
                    [emojiUrl]: {
                        aspectRatio: 1.5,
                    },
                },
            },
        });

        const slot = container.querySelector(
            ".post-history-custom-emoji-slot",
        ) as HTMLSpanElement | null;
        const image = screen.getByRole("img", { name: ":blobcat:" });

        expect(slot).toBeTruthy();
        expect(
            container.querySelector(".post-history-custom-emoji-placeholder"),
        ).toBeNull();
        expect(slot?.getAttribute("style")).toContain("height: 30px");
        expect(slot?.getAttribute("style")).toContain("vertical-align: bottom");
        expect((image as HTMLImageElement).className).toContain(
            "post-history-custom-emoji",
        );
    });

    it("shows shortcode fallback only when the emoji load failed", () => {
        const { container } = render(PostHistoryPreviewContent, {
            props: {
                previewContent,
                emojiLoadStateByUrl: {
                    [emojiUrl]: "failed",
                },
            },
        });

        const failedSlot = container.querySelector(
            ".post-history-custom-emoji-failed",
        );
        expect(failedSlot).toBeTruthy();
        expect(failedSlot?.getAttribute("style")).toContain("width: 30px");
        expect(failedSlot?.getAttribute("aria-label")).toBe(":blobcat:");
        expect(failedSlot?.getAttribute("title")).toBe(":blobcat:");
    });

    it("renders native links with safe external attributes while preserving surrounding text", () => {
        const { container } = render(PostHistoryPreviewContent, {
            props: {
                previewContent: {
                    segments: [
                        { type: "text", text: "before\n" },
                        {
                            type: "link",
                            text: "https://例え.テスト/パス",
                            href: "https://xn--r8jz45g.xn--zckzah/%E3%83%91%E3%82%B9",
                        },
                        { type: "text", text: " after" },
                    ],
                    emojiUrls: [],
                },
                isCollapsed: true,
            },
        });

        const link = screen.getByRole("link", {
            name: "https://例え.テスト/パス",
        });
        expect(link.getAttribute("href")).toBe(
            "https://xn--r8jz45g.xn--zckzah/%E3%83%91%E3%82%B9",
        );
        expect(link.getAttribute("target")).toBe("_blank");
        expect(link.getAttribute("rel")).toBe("noopener noreferrer");
        expect(container.querySelector(".post-history-preview-text")?.textContent)
            .toBe("before\nhttps://例え.テスト/パス after");
        expect(container.querySelector(".post-history-preview-text")?.classList)
            .toContain("post-history-preview-text-collapsed");
    });
});
