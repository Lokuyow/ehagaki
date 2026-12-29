import { cleanup, render } from "@testing-library/svelte";
import { afterEach, describe, expect, it, vi } from "vitest";
import PostHistoryReactionActionButton from "../../components/PostHistoryReactionActionButton.svelte";

describe("PostHistoryReactionActionButton", () => {
    afterEach(() => cleanup());

    it.each([
        [9, false],
        [999, false],
        [1319, true],
        [12345, true],
    ])("shows the full count %i and widens only from four digits on (%s)", (count, isLong) => {
        const { getByRole } = render(PostHistoryReactionActionButton, {
            props: { count, expanded: false, ariaLabel: "reactions", onToggle: vi.fn() },
        });
        const button = getByRole("button", { name: "reactions" });

        expect(button.textContent?.trim()).toBe(String(count));
        expect(button.classList.contains("has-long-count")).toBe(isLong);
    });
});
