import { fireEvent, render, screen, waitFor } from "@testing-library/svelte";
import { beforeEach, describe, expect, it, vi } from "vitest";

import DialogHistoryHarness from "../mocks/DialogHistoryHarness.svelte";
import DialogHistoryReopenHarness from "../mocks/DialogHistoryReopenHarness.svelte";
import DialogHistorySwitchHarness from "../mocks/DialogHistorySwitchHarness.svelte";
import { resetDialogHistoryHandoffForTest } from "../../lib/hooks/useDialogHistory.svelte";

async function openHarness(onHistoryClose: () => void | boolean) {
    render(DialogHistoryHarness, {
        props: { onHistoryClose },
    });
    await fireEvent.click(screen.getByRole("button", { name: "open" }));
    await waitFor(() => expect(screen.getByTestId("open-state").textContent).toBe("open"));
    const modalId = history.state?.modalId;
    expect(typeof modalId).toBe("string");
    return modalId as string;
}

async function goBackAndWaitForPopState(): Promise<void> {
    const popped = new Promise<void>((resolve) => {
        window.addEventListener("popstate", () => resolve(), { once: true });
    });
    history.back();
    await popped;
}

function nextPopState(): Promise<void> {
    return new Promise((resolve) => {
        window.addEventListener("popstate", () => resolve(), { once: true });
    });
}

/** 遅れて届く popstate が残っていれば、ここで届く */
async function settleHistory(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 50));
}

describe("useDialogHistory", () => {
    beforeEach(async () => {
        // 前のテストの後片付けで始まった戻りを、次のテストに持ち込まない
        await settleHistory();
        history.replaceState({ testBase: true }, "", window.location.href);
        resetDialogHistoryHandoffForTest();
    });

    it("open時にmodal IDを追加し、close拒否時は同じIDを復元してopenを維持する", async () => {
        const onHistoryClose = vi.fn(() => false);
        const modalId = await openHarness(onHistoryClose);

        await goBackAndWaitForPopState();

        await waitFor(() => expect(onHistoryClose).toHaveBeenCalledOnce());
        expect(history.state?.modalId).toBe(modalId);
        expect(screen.getByTestId("open-state").textContent).toBe("open");
        expect(screen.getByTestId("close-attempts").textContent).toBe("1");

        await fireEvent.click(screen.getByRole("button", { name: "close" }));
        await waitFor(() => expect(screen.getByTestId("open-state").textContent).toBe("closed"));
    });

    it.each([
        ["true", true],
        ["void", undefined],
    ] as const)("onCloseが%sなら履歴stateを復元せずcloseする", async (_label, result) => {
        const onHistoryClose = vi.fn(() => result);
        const modalId = await openHarness(onHistoryClose);

        await goBackAndWaitForPopState();

        await waitFor(() => expect(screen.getByTestId("open-state").textContent).toBe("closed"));
        expect(onHistoryClose).toHaveBeenCalledOnce();
        expect(history.state?.modalId).not.toBe(modalId);
    });

    it("close拒否を繰り返しても履歴長を増やさず、通常closeで元のstateへ戻る", async () => {
        const onHistoryClose = vi.fn(() => false);
        const modalId = await openHarness(onHistoryClose);
        const historyLengthAfterOpen = history.length;

        await goBackAndWaitForPopState();
        await waitFor(() => expect(onHistoryClose).toHaveBeenCalledTimes(1));
        expect(history.state?.modalId).toBe(modalId);
        expect(history.length).toBe(historyLengthAfterOpen);

        await goBackAndWaitForPopState();
        await waitFor(() => expect(onHistoryClose).toHaveBeenCalledTimes(2));
        expect(history.state?.modalId).toBe(modalId);
        expect(history.length).toBe(historyLengthAfterOpen);

        const returned = new Promise<void>((resolve) => {
            window.addEventListener("popstate", () => resolve(), { once: true });
        });
        await fireEvent.click(screen.getByRole("button", { name: "close" }));
        await returned;

        expect(screen.getByTestId("open-state").textContent).toBe("closed");
        expect(history.state?.testBase).toBe(true);
    });

    it.each([
        ["閉じる側が先", false],
        ["開く側が先", true],
    ] as const)("別ダイアログへ切り替えると履歴エントリを引き継ぎ、戻る1回で閉じる（%s）", async (_label, openNextFirst) => {
        render(DialogHistorySwitchHarness, { props: { openNextFirst } });
        await fireEvent.click(screen.getByRole("button", { name: "open-a" }));
        await waitFor(() => expect(screen.getByTestId("panel").textContent).toBe("a"));
        const firstModalId = history.state?.modalId;
        const lengthAfterOpen = history.length;
        const back = vi.spyOn(history, "back");
        const go = vi.spyOn(history, "go");

        await fireEvent.click(screen.getByRole("button", { name: "switch-b" }));
        await waitFor(() => expect(screen.getByTestId("panel").textContent).toBe("b"));

        expect(back).not.toHaveBeenCalled();
        expect(go).not.toHaveBeenCalled();
        back.mockRestore();
        go.mockRestore();
        expect(history.length).toBe(lengthAfterOpen);
        expect(typeof history.state?.modalId).toBe("string");
        expect(history.state?.modalId).not.toBe(firstModalId);

        await goBackAndWaitForPopState();

        await waitFor(() => expect(screen.queryByTestId("panel")).toBeNull());
        expect(history.state?.testBase).toBe(true);
    });

    it("下位エントリを積んだダイアログから切り替えても、戻る1回で閉じて元のstateまで戻る", async () => {
        render(DialogHistorySwitchHarness, { props: { fromSubEntry: true } });
        await fireEvent.click(screen.getByRole("button", { name: "open-a" }));
        await waitFor(() => expect(history.state?.dialogSubEntry).toBe(true));
        const back = vi.spyOn(history, "back");
        const go = vi.spyOn(history, "go");

        await fireEvent.click(screen.getByRole("button", { name: "switch-b" }));
        await waitFor(() => expect(screen.getByTestId("panel").textContent).toBe("b"));

        expect(back).not.toHaveBeenCalled();
        expect(go).not.toHaveBeenCalled();
        back.mockRestore();
        go.mockRestore();
        expect(typeof history.state?.modalId).toBe("string");

        // B を閉じると A の残したエントリに着くので、自動でもう 1 つ戻る
        await goBackAndWaitForPopState();
        await waitFor(() => expect(screen.queryByTestId("panel")).toBeNull());
        await waitFor(() => expect(history.state?.testBase).toBe(true));
    });

    describe("閉じた直後（履歴の戻りが届く前）に開く", () => {
        it("同じダイアログを開き直しても閉じず、戻る1回で閉じて元のstateへ戻る", async () => {
            const onHistoryClose = vi.fn();
            await openHarness(onHistoryClose);

            const returned = nextPopState();
            await fireEvent.click(screen.getByRole("button", { name: "close" }));
            await fireEvent.click(screen.getByRole("button", { name: "open" }));
            await returned;
            await settleHistory();

            expect(screen.getByTestId("open-state").textContent).toBe("open");
            expect(onHistoryClose).not.toHaveBeenCalled();
            expect(typeof history.state?.modalId).toBe("string");

            await goBackAndWaitForPopState();
            await waitFor(() => expect(screen.getByTestId("open-state").textContent).toBe("closed"));
            expect(onHistoryClose).toHaveBeenCalledOnce();
            expect(history.state?.testBase).toBe(true);
        });

        it("別のダイアログを開いても閉じず、戻る1回で閉じて元のstateへ戻る", async () => {
            render(DialogHistoryReopenHarness);
            await fireEvent.click(screen.getByRole("button", { name: "open-a" }));
            await waitFor(() => expect(screen.getByTestId("panel").textContent).toBe("a"));

            const returned = nextPopState();
            await fireEvent.click(screen.getByRole("button", { name: "close" }));
            await fireEvent.click(screen.getByRole("button", { name: "open-b" }));
            await returned;
            await settleHistory();

            expect(screen.getByTestId("panel").textContent).toBe("b");
            expect(typeof history.state?.modalId).toBe("string");

            await goBackAndWaitForPopState();
            await waitFor(() => expect(screen.queryByTestId("panel")).toBeNull());
            expect(history.state?.testBase).toBe(true);
        });

        it("戻りが届く前にまた閉じたら、履歴を余分に戻さない", async () => {
            await openHarness(vi.fn());
            const go = vi.spyOn(history, "go");
            const returned = nextPopState();
            await fireEvent.click(screen.getByRole("button", { name: "close" }));
            await fireEvent.click(screen.getByRole("button", { name: "open" }));
            await fireEvent.click(screen.getByRole("button", { name: "close" }));
            await returned;
            await settleHistory();

            expect(go).toHaveBeenCalledOnce();
            go.mockRestore();
            expect(screen.getByTestId("open-state").textContent).toBe("closed");
            expect(history.state?.testBase).toBe(true);
        });
    });
});
