import { cleanup, fireEvent, render } from "@testing-library/svelte";
import { tick } from "svelte";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../i18n";
import { locale, waitLocale } from "svelte-i18n";
import PostContentPreview from "../../components/PostContentPreview.svelte";
import { buildPostContentRenderModel } from "../../lib/postContentPreview";
import { setPollVotesFetcher, setPollVoting } from "../../lib/pollResults";

/** Issue #691: 開いている間に締め切りを過ぎたときの投票欄と表示 */
describe("PollSummary deadline while open (#691)", () => {
    const start = new Date("2026-12-15T00:00:00Z").getTime();
    const endsAt = start / 1000 + 5;

    beforeEach(async () => {
        locale.set("ja");
        await waitLocale("ja");
        vi.useFakeTimers({ shouldAdvanceTime: true, toFake: ["setTimeout", "clearTimeout", "Date"] });
        vi.setSystemTime(start);
        setPollVotesFetcher(async () => []);
    });

    afterEach(() => {
        cleanup();
        vi.useRealTimers();
        setPollVotesFetcher(null);
        setPollVoting(null);
    });

    function renderPoll(pollId: string) {
        const model = buildPostContentRenderModel({ kind: 1068, eventId: pollId, sourceContent: "どれ？",
            tags: [["option", "a1", "赤"], ["option", "b2", "青"], ["endsAt", String(endsAt)]] });
        return render(PostContentPreview, { model });
    }

    it("removes the vote button and switches to the final results when the deadline passes", async () => {
        setPollVoting({ pubkey: "9".repeat(64), submit: vi.fn() });
        const view = renderPoll("1".repeat(64));
        expect(await view.findByText("途中経過 0人")).toBeTruthy();
        expect(view.getByRole("button", { name: "投票する" })).toBeTruthy();
        expect(view.getByText(/まで$/)).toBeTruthy();
        await vi.advanceTimersByTimeAsync(5_000);
        await tick();
        expect(view.getByText("結果 0人")).toBeTruthy();
        expect(view.getByText(/に終了$/)).toBeTruthy();
        expect(view.queryByRole("button", { name: "投票する" })).toBeNull();
        expect(view.queryByRole("button", { name: /赤/ })).toBeNull();
    });

    it("explains that the poll has ended when the vote is rejected after the deadline", async () => {
        const submit = vi.fn(async () => {
            // 送信中に締め切りを過ぎ、投票イベントの組み立てが拒否した
            vi.setSystemTime(start + 6_000);
            return { success: false, error: "poll_vote_invalid" };
        });
        setPollVoting({ pubkey: "9".repeat(64), submit });
        const view = renderPoll("2".repeat(64));
        await fireEvent.click(await view.findByRole("button", { name: /赤/ }));
        await fireEvent.click(view.getByRole("button", { name: "投票する" }));
        expect(await view.findByText("締め切りを過ぎたため投票できません")).toBeTruthy();
        expect(view.getByText("結果 0人")).toBeTruthy();
        expect(view.queryByRole("button", { name: "投票する" })).toBeNull();
    });

    it("does not send a vote once the deadline has passed before the timer fires", async () => {
        const submit = vi.fn();
        setPollVoting({ pubkey: "9".repeat(64), submit });
        const view = renderPoll("3".repeat(64));
        await fireEvent.click(await view.findByRole("button", { name: /赤/ }));
        // 時計だけ進み、締め切りのタイマーがまだ動いていない
        vi.setSystemTime(start + 6_000);
        await fireEvent.click(view.getByRole("button", { name: "投票する" }));
        expect(submit).not.toHaveBeenCalled();
        expect(await view.findByText("締め切りを過ぎたため投票できません")).toBeTruthy();
        expect(view.getByText("結果 0人")).toBeTruthy();
    });

    it("keeps a generic message for an invalid vote before the deadline", async () => {
        setPollVoting({ pubkey: "9".repeat(64), submit: vi.fn(async () => ({ success: false, error: "poll_vote_invalid" })) });
        const view = renderPoll("4".repeat(64));
        await fireEvent.click(await view.findByRole("button", { name: /赤/ }));
        await fireEvent.click(view.getByRole("button", { name: "投票する" }));
        expect(await view.findByText("投票できませんでした")).toBeTruthy();
        expect(view.getByRole("button", { name: "投票する" })).toBeTruthy();
    });
});
