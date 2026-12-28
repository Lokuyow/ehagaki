import {
    cleanup,
    fireEvent,
    render,
    screen,
    waitFor,
} from "@testing-library/svelte";
import { tick } from "svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import PostHistoryPreviewCollapseHarness from "./fixtures/PostHistoryPreviewCollapseHarness.svelte";

describe("usePostHistoryPreviewCollapse", () => {
    afterEach(() => {
        cleanup();
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    function createItems(count: number, startAt = 0) {
        return Array.from({ length: count }, (_, index) => ({
            eventId: `preview-${startAt + index}`,
            content: Array.from(
                { length: 6 },
                (_, lineIndex) => `item ${startAt + index}, line ${lineIndex}`,
            ).join("\n"),
        }));
    }

    it("forceCollapsibleを測定前の初回描画から同期的に折りたたむ", () => {
        const content = Array.from(
            { length: 2_001 },
            (_, index) => `line ${index + 1}`,
        ).join("\n");
        const { container } = render(PostHistoryPreviewCollapseHarness, {
            content,
            forceCollapsible: true,
        });

        const previewContent = container.querySelector(".event-content");
        const expandButton = screen.getByRole("button", {
            name: "もっと見る",
        });
        expect(previewContent?.classList).toContain(
            "event-content-collapsed",
        );
        expect(previewContent?.getAttribute("style")).toContain(
            "max-height: calc(7.25em)",
        );
        expect(expandButton.getAttribute("aria-expanded")).toBe("false");
        expect(expandButton.getAttribute("aria-controls")).toBe(
            previewContent?.id,
        );
    });

    it("通常contentは初回描画では決め打ちせず非同期測定後に折りたたむ", async () => {
        const content = Array.from(
            { length: 6 },
            (_, index) => `line ${index + 1}`,
        ).join("\n");
        const { container } = render(PostHistoryPreviewCollapseHarness, {
            content,
            forceCollapsible: false,
        });

        const previewContent = container.querySelector(".event-content");
        expect(previewContent?.classList).not.toContain(
            "event-content-collapsed",
        );
        expect(
            screen.queryByRole("button", { name: "もっと見る" }),
        ).toBeNull();

        await waitFor(() => {
            expect(previewContent?.classList).toContain(
                "event-content-collapsed",
            );
            expect(
                screen.getByRole("button", { name: "もっと見る" }),
            ).not.toBeNull();
        });
    });

    it("mount と posts 更新が重なっても、新規 50 件だけを測定する", async () => {
        const getComputedStyleSpy = vi.spyOn(window, "getComputedStyle");
        const initialItems = createItems(50);
        const view = render(PostHistoryPreviewCollapseHarness, {
            items: initialItems,
        });

        await waitFor(() => {
            expect(getComputedStyleSpy).toHaveBeenCalledTimes(1);
        });

        await view.rerender({
            items: [...initialItems, ...createItems(50, 50)],
        });

        await waitFor(() => {
            expect(getComputedStyleSpy).toHaveBeenCalledTimes(2);
        });
    });

    it("短い投稿は予約済みの非同期計測で非折り畳みと判定する", async () => {
        const getComputedStyleSpy = vi.spyOn(window, "getComputedStyle");
        const initialItems = Array.from({ length: 50 }, (_, index) => ({
            eventId: `short-preview-${index}`,
            content: `short post ${index}`,
        }));
        const view = render(PostHistoryPreviewCollapseHarness, {
            items: initialItems,
        });

        await waitFor(() => {
            expect(getComputedStyleSpy).toHaveBeenCalledTimes(1);
        });

        getComputedStyleSpy.mockClear();
        view.rerender({
            items: [
                ...initialItems,
                ...Array.from({ length: 50 }, (_, index) => ({
                    eventId: `short-preview-${index + 50}`,
                    content: `short post ${index + 50}`,
                })),
            ],
        });
        expect(getComputedStyleSpy).not.toHaveBeenCalled();
        await tick();
        expect(getComputedStyleSpy).toHaveBeenCalledTimes(1);
        expect(
            view.getByTestId("preview-short-preview-50").classList,
        ).not.toContain("event-content-collapsed");
    });

    it("resize と emoji 再判定では visible preview 全件を一度だけ再測定する", async () => {
        let resizeCallback: ResizeObserverCallback | undefined;
        vi.stubGlobal(
            "ResizeObserver",
            class {
                constructor(callback: ResizeObserverCallback) {
                    resizeCallback = callback;
                }

                disconnect() {}
                observe() {}
                unobserve() {}
            },
        );
        const getComputedStyleSpy = vi.spyOn(window, "getComputedStyle");
        render(PostHistoryPreviewCollapseHarness, {
            items: createItems(50),
        });

        await waitFor(() => {
            expect(getComputedStyleSpy).toHaveBeenCalledTimes(1);
        });

        await fireEvent.click(screen.getByTestId("remeasure"));
        await waitFor(() => {
            expect(getComputedStyleSpy).toHaveBeenCalledTimes(2);
        });

        resizeCallback?.([], {} as ResizeObserver);
        await waitFor(() => {
            expect(getComputedStyleSpy).toHaveBeenCalledTimes(3);
        });
    });

    function mockScrollHeights(heightByTestId: Record<string, number>) {
        return vi
            .spyOn(HTMLElement.prototype, "scrollHeight", "get")
            .mockImplementation(function (this: HTMLElement) {
                return heightByTestId[this.dataset.testid ?? ""] ?? 0;
            });
    }

    function stubLineHeight(lineHeight: string) {
        const original = window.getComputedStyle.bind(window);
        return vi.spyOn(window, "getComputedStyle").mockImplementation(
            (element, pseudo) => {
                const style = original(element, pseudo);
                return new Proxy(style, {
                    get(target, property) {
                        if (property === "lineHeight") return lineHeight;
                        const value = Reflect.get(target, property);
                        return typeof value === "function" ? value.bind(target) : value;
                    },
                });
            },
        );
    }

    it("再測定で高さが変わった投稿の折りたたみ判定を増減どちらにも更新する", async () => {
        stubLineHeight("20px");
        const heights: Record<string, number> = {
            "preview-grows": 40,
            "preview-shrinks": 200,
        };
        mockScrollHeights(heights);
        const view = render(PostHistoryPreviewCollapseHarness, {
            items: [
                { eventId: "grows", content: "short" },
                { eventId: "shrinks", content: "short" },
            ],
        });

        await waitFor(() => {
            expect(view.getByTestId("preview-shrinks").classList).toContain(
                "event-content-collapsed",
            );
        });
        expect(view.getByTestId("preview-grows").classList).not.toContain(
            "event-content-collapsed",
        );

        // e.g. a tall emoji finished loading in one post and a wide one
        // shrank the wrapped text in the other.
        heights["preview-grows"] = 200;
        heights["preview-shrinks"] = 40;
        await fireEvent.click(screen.getByTestId("remeasure"));

        await waitFor(() => {
            expect(view.getByTestId("preview-grows").classList).toContain(
                "event-content-collapsed",
            );
        });
        expect(view.getByTestId("preview-shrinks").classList).not.toContain(
            "event-content-collapsed",
        );
    });

    it("最大行数ちょうどの高さは折りたたまず、0.5px を超えたら折りたたむ", async () => {
        stubLineHeight("20px");
        const heights: Record<string, number> = { "preview-edge": 100.5 };
        mockScrollHeights(heights);
        const view = render(PostHistoryPreviewCollapseHarness, {
            items: [{ eventId: "edge", content: "x" }],
        });
        await tick();
        await tick();
        expect(view.getByTestId("preview-edge").classList).not.toContain(
            "event-content-collapsed",
        );

        heights["preview-edge"] = 100.6;
        await fireEvent.click(screen.getByTestId("remeasure"));
        await waitFor(() => {
            expect(view.getByTestId("preview-edge").classList).toContain(
                "event-content-collapsed",
            );
        });
    });

    it("scrollHeight が 0 の要素は改行数で判定する", async () => {
        mockScrollHeights({});
        const view = render(PostHistoryPreviewCollapseHarness, {
            items: [
                { eventId: "five", content: "1\n2\n3\n4\n5" },
                { eventId: "six", content: "1\n2\n3\n4\n5\n6" },
            ],
        });

        await waitFor(() => {
            expect(view.getByTestId("preview-six").classList).toContain(
                "event-content-collapsed",
            );
        });
        expect(view.getByTestId("preview-five").classList).not.toContain(
            "event-content-collapsed",
        );
    });

    it("内容が変わった投稿だけを再測定し、他の投稿の判定は保持する", async () => {
        const scrollHeightSpy = mockScrollHeights({});
        const items = createItems(20);
        const view = render(PostHistoryPreviewCollapseHarness, { items });

        await waitFor(() => {
            expect(scrollHeightSpy).toHaveBeenCalledTimes(20);
        });
        await waitFor(() => {
            expect(
                view.getByTestId("preview-preview-0").classList,
            ).toContain("event-content-collapsed");
        });

        scrollHeightSpy.mockClear();
        await view.rerender({
            items: items.map((item, index) =>
                index === 3 ? { ...item, content: "now short" } : item,
            ),
        });

        await waitFor(() => {
            expect(
                view.getByTestId("preview-preview-3").classList,
            ).not.toContain("event-content-collapsed");
        });
        expect(scrollHeightSpy).toHaveBeenCalledTimes(1);
        expect(view.getByTestId("preview-preview-0").classList).toContain(
            "event-content-collapsed",
        );
        expect(view.getByTestId("preview-preview-19").classList).toContain(
            "event-content-collapsed",
        );
    });

    it("連続した再測定要求は 1 回の測定にまとめる", async () => {
        const scrollHeightSpy = mockScrollHeights({});
        render(PostHistoryPreviewCollapseHarness, { items: createItems(10) });
        await waitFor(() => {
            expect(scrollHeightSpy).toHaveBeenCalledTimes(10);
        });

        scrollHeightSpy.mockClear();
        const remeasure = screen.getByTestId("remeasure");
        remeasure.click();
        remeasure.click();
        remeasure.click();
        await tick();
        await tick();

        expect(scrollHeightSpy).toHaveBeenCalledTimes(10);
    });

    it("削除された投稿の判定は再測定後に残さない", async () => {
        mockScrollHeights({});
        const items = createItems(2);
        const view = render(PostHistoryPreviewCollapseHarness, { items });
        await waitFor(() => {
            expect(screen.getAllByRole("button", { name: "もっと見る" })).toHaveLength(2);
        });

        await view.rerender({ items: [items[1]] });
        await fireEvent.click(screen.getByTestId("remeasure"));
        await tick();

        expect(view.queryByTestId("preview-preview-0")).toBeNull();
        expect(screen.getAllByRole("button", { name: "もっと見る" })).toHaveLength(1);
    });

    it("forceCollapsible は測定せず、展開状態は維持する", async () => {
        const getComputedStyleSpy = vi.spyOn(window, "getComputedStyle");
        const forceContent = Array.from(
            { length: 6 },
            (_, index) => `line ${index + 1}`,
        ).join("\n");
        const { getByTestId } = render(PostHistoryPreviewCollapseHarness, {
            items: [
                {
                    eventId: "forced",
                    content: forceContent,
                    forceCollapsible: true,
                },
                {
                    eventId: "measured",
                    content: forceContent,
                },
            ],
        });

        await waitFor(() => {
            expect(getComputedStyleSpy).toHaveBeenCalledTimes(1);
        });

        const forcePreview = getByTestId("preview-forced");
        expect(forcePreview.classList).toContain("event-content-collapsed");
        const forceButton = screen.getAllByRole("button", {
            name: "もっと見る",
        })[0];
        await fireEvent.click(forceButton);

        expect(forcePreview.classList).not.toContain("event-content-collapsed");
        expect(forceButton.getAttribute("aria-expanded")).toBe("true");
    });

    it("対象 ID を指定した remeasure(eventIds) で 150 件中 K 件のみ scrollHeight を計測し、他件を保持する", async () => {
        stubLineHeight("20px");
        const items = createItems(150);
        const heights: Record<string, number> = {};
        for (let i = 0; i < 150; i++) {
            heights[`preview-preview-${i}`] = i % 2 === 0 ? 40 : 200;
        }
        const scrollHeightSpy = mockScrollHeights(heights);
        let collapseApi:
            | { remeasure: (eventIds?: Iterable<string>) => Promise<void> }
            | undefined;

        const view = render(PostHistoryPreviewCollapseHarness, {
            items,
            onReady: (api) => {
                collapseApi = api;
            },
        });

        await waitFor(() => {
            expect(scrollHeightSpy).toHaveBeenCalledTimes(150);
        });
        expect(view.getByTestId("preview-preview-0").classList).not.toContain(
            "event-content-collapsed",
        );
        expect(view.getByTestId("preview-preview-1").classList).toContain(
            "event-content-collapsed",
        );

        scrollHeightSpy.mockClear();
        await collapseApi?.remeasure([]);
        await tick();
        expect(scrollHeightSpy).not.toHaveBeenCalled();

        // Simulate height growth on preview-0 and shrinkage on preview-1.
        heights["preview-preview-0"] = 200;
        heights["preview-preview-1"] = 40;
        await collapseApi?.remeasure(["preview-0", "preview-1"]);

        await waitFor(() => {
            expect(view.getByTestId("preview-preview-0").classList).toContain(
                "event-content-collapsed",
            );
            expect(
                view.getByTestId("preview-preview-1").classList,
            ).not.toContain("event-content-collapsed");
        });
        expect(scrollHeightSpy).toHaveBeenCalledTimes(2);
        expect(view.getByTestId("preview-preview-2").classList).not.toContain(
            "event-content-collapsed",
        );
        expect(view.getByTestId("preview-preview-3").classList).toContain(
            "event-content-collapsed",
        );
    });

    it("異なる class / style を持つ要素はそれぞれ自身の lineHeight で判定する", async () => {
        const original = window.getComputedStyle.bind(window);
        vi.spyOn(window, "getComputedStyle").mockImplementation(
            (element, pseudo) => {
                const style = original(element, pseudo);
                const customLineHeight = element.classList.contains("compact")
                    ? "20px"
                    : "24px";
                return new Proxy(style, {
                    get(target, property) {
                        if (property === "lineHeight") return customLineHeight;
                        const value = Reflect.get(target, property);
                        return typeof value === "function" ? value.bind(target) : value;
                    },
                });
            },
        );
        // 110px exceeds 5 * 20px (100px) but fits in 5 * 24px (120px).
        mockScrollHeights({
            "preview-standard": 110,
            "preview-compact": 110,
        });
        const view = render(PostHistoryPreviewCollapseHarness, {
            items: [
                { eventId: "standard", content: "standard" },
                { eventId: "compact", content: "compact" },
            ],
        });
        await tick();
        view.getByTestId("preview-compact").classList.add("compact");
        await fireEvent.click(screen.getByTestId("remeasure"));

        await waitFor(() => {
            expect(view.getByTestId("preview-compact").classList).toContain(
                "event-content-collapsed",
            );
        });
        expect(view.getByTestId("preview-standard").classList).not.toContain(
            "event-content-collapsed",
        );
    });

    it("展開中の長文投稿がビューポート下端を越えている時だけ floatingCollapseEventId を返し、collapseFloatingPost で先頭へ戻しつつ折りたたむ", async () => {
        const longContent = Array.from({ length: 40 }, (_, i) => `line ${i + 1}`).join("\n");
        let collapseApi:
            | {
                  readonly floatingCollapseEventId: string | null;
                  collapseFloatingPost: () => void;
              }
            | undefined;
        let scrollTopValue = 250;
        let previewTop = -200;
        let previewBottom = 900;

        vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
            if (this.dataset.testid === "preview-tall") {
                return {
                    top: previewTop,
                    bottom: previewBottom,
                    left: 0,
                    right: 360,
                    width: 360,
                    height: previewBottom - previewTop,
                    x: 0,
                    y: previewTop,
                    toJSON: () => ({}),
                };
            }
            return {
                top: 0,
                bottom: 500,
                left: 0,
                right: 360,
                width: 360,
                height: 500,
                x: 0,
                y: 0,
                toJSON: () => ({}),
            };
        });
        Object.defineProperty(HTMLElement.prototype, "scrollTop", {
            configurable: true,
            get: () => scrollTopValue,
            set: (next: number) => {
                scrollTopValue = next;
            },
        });
        mockScrollHeights({ "preview-tall": 1100 });
        stubLineHeight("20px");

        const view = render(PostHistoryPreviewCollapseHarness, {
            items: [{ eventId: "tall", content: longContent }],
            onReady: (api) => {
                collapseApi = api;
            },
        });
        const expandButton = await screen.findByRole("button", { name: "もっと見る" });
        expect(collapseApi?.floatingCollapseEventId).toBeNull();

        await fireEvent.click(expandButton);
        await waitFor(() => {
            expect(collapseApi?.floatingCollapseEventId).toBe("tall");
        });

        // Scrolling near the end brings the inline collapse button inside the viewport.
        previewTop = -650;
        previewBottom = 480;
        const scrollContainer = view.getByTestId("preview-tall").parentElement!;
        await fireEvent.scroll(scrollContainer);
        await waitFor(() => {
            expect(collapseApi?.floatingCollapseEventId).toBeNull();
        });

        // Scroll back into the middle and collapse via floating button.
        previewTop = -200;
        previewBottom = 900;
        await fireEvent.scroll(scrollContainer);
        await waitFor(() => {
            expect(collapseApi?.floatingCollapseEventId).toBe("tall");
        });

        collapseApi?.collapseFloatingPost();
        await waitFor(() => {
            expect(collapseApi?.floatingCollapseEventId).toBeNull();
            expect(view.getByTestId("preview-tall").classList).toContain("event-content-collapsed");
        });
        expect(scrollTopValue).toBe(42);
    });
});
