import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LOOKUP_LIMIT_MS, waitForLookup } from "../src/ui/waitForLookup";

const never = new Promise<void>(() => {});

describe("waitForLookup", () => {
    beforeEach(() => { vi.useFakeTimers(); });
    afterEach(() => {
        expect(vi.getTimerCount()).toBe(0);
        vi.useRealTimers();
    });

    it.each([
        ["found", () => Promise.resolve({})],
        ["failed", () => Promise.reject(new Error("offline"))],
    ])("ends once when the lookup has %s", async (_, look) => {
        const onEnd = vi.fn();
        waitForLookup(look(), onEnd);
        expect(onEnd).not.toHaveBeenCalled();
        await vi.advanceTimersByTimeAsync(LOOKUP_LIMIT_MS * 2);
        expect(onEnd).toHaveBeenCalledOnce();
    });

    it("ends at the limit when there is no answer, and not again when it comes late", async () => {
        let answer!: () => void;
        const onEnd = vi.fn();
        waitForLookup(new Promise<void>((resolve) => { answer = resolve; }), onEnd);
        await vi.advanceTimersByTimeAsync(LOOKUP_LIMIT_MS - 1);
        expect(onEnd).not.toHaveBeenCalled();
        await vi.advanceTimersByTimeAsync(1);
        answer();
        await vi.advanceTimersByTimeAsync(0);
        expect(onEnd).toHaveBeenCalledOnce();
    });

    it("says nothing once it is stopped", async () => {
        const onEnd = vi.fn();
        waitForLookup(never, onEnd)();
        await vi.advanceTimersByTimeAsync(LOOKUP_LIMIT_MS * 2);
        expect(onEnd).not.toHaveBeenCalled();
    });
});
