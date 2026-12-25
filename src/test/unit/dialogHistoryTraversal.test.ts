import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
    afterDialogHistoryTraversal,
    DIALOG_HISTORY_TRAVERSAL_TIMEOUT_MS,
    resetDialogHistoryTraversalForTest,
    skipDialogHistoryEntry,
    traverseDialogHistory,
} from "../../lib/dialogHistoryTraversal";

function arrive(state: unknown = null): void {
    window.dispatchEvent(new PopStateEvent("popstate", { state }));
}

describe("dialogHistoryTraversal", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        resetDialogHistoryTraversalForTest();
        vi.spyOn(history, "go").mockImplementation(() => {});
    });

    afterEach(() => {
        resetDialogHistoryTraversalForTest();
        vi.restoreAllMocks();
        vi.useRealTimers();
    });

    it("戻りの途中でなければ、その場で呼ぶ", () => {
        const callback = vi.fn();
        afterDialogHistoryTraversal(callback);
        expect(callback).toHaveBeenCalledOnce();
    });

    it("戻りがすべて届くまで待ち、頼まれた順に1回ずつ呼ぶ", () => {
        const calls: string[] = [];
        traverseDialogHistory(-1);
        traverseDialogHistory(-2);
        afterDialogHistoryTraversal(() => calls.push("first"));
        afterDialogHistoryTraversal(() => calls.push("second"));

        arrive();
        expect(calls).toEqual([]);
        arrive();
        expect(calls).toEqual(["first", "second"]);
        arrive();
        vi.advanceTimersByTime(DIALOG_HISTORY_TRAVERSAL_TIMEOUT_MS);
        expect(calls).toEqual(["first", "second"]);
        expect(vi.mocked(history.go).mock.calls).toEqual([[-1], [-2]]);
    });

    it("popstateが届かなければ、上限の時間で待つのをやめる", () => {
        const callback = vi.fn();
        traverseDialogHistory(-1);
        afterDialogHistoryTraversal(callback);

        vi.advanceTimersByTime(DIALOG_HISTORY_TRAVERSAL_TIMEOUT_MS - 1);
        expect(callback).not.toHaveBeenCalled();
        vi.advanceTimersByTime(1);
        expect(callback).toHaveBeenCalledOnce();
    });

    it("取り消したものは呼ばない", () => {
        const callback = vi.fn();
        traverseDialogHistory(-1);
        afterDialogHistoryTraversal(callback)();
        arrive();
        expect(callback).not.toHaveBeenCalled();
    });

    it("読み飛ばすエントリに着いたら、もう1つ戻り終わるまで待つ", () => {
        const callback = vi.fn();
        skipDialogHistoryEntry("modal-left");
        traverseDialogHistory(-1);
        afterDialogHistoryTraversal(callback);

        arrive({ modalId: "modal-left" });
        expect(vi.mocked(history.go).mock.calls).toEqual([[-1], [-1]]);
        expect(callback).not.toHaveBeenCalled();

        arrive({ modalId: "modal-left" });
        expect(history.go).toHaveBeenCalledTimes(2);
        expect(callback).toHaveBeenCalledOnce();
    });
});
