import { cleanup, fireEvent, render } from "@testing-library/svelte";
import { tick } from "svelte";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../i18n";
import { locale, waitLocale } from "svelte-i18n";
import PollSummary from "../../components/PollSummary.svelte";
import { getLruEntry, setLruEntry } from "../../lib/boundedLruMap";
import { subscribePollDeadline } from "../../lib/pollDeadlineClock";
import { formatPollDeadline } from "../../lib/pollDeadlineFormat";
import {
    loadPollResults,
    POLL_RESPONSE_KIND,
    recordPollVote,
    setPollVotesFetcher,
    setPollVoting,
    type PollResultsTarget,
} from "../../lib/pollResults";
import type { NostrEvent } from "../../lib/types";

/** Issue #691 Step 3: Step 2 の最適化（共有タイマー・LRU 上限）の境界を固定する */

describe("boundedLruMap", () => {
    it("drops the least recently used entry and moves read or replaced entries to the newest", () => {
        const map = new Map<string, number>();
        setLruEntry(map, "a", 1, 2);
        setLruEntry(map, "b", 2, 2);
        expect(getLruEntry(map, "a")).toBe(1);
        setLruEntry(map, "c", 3, 2);
        expect([...map.keys()]).toEqual(["a", "c"]);
        setLruEntry(map, "a", 4, 2);
        setLruEntry(map, "d", 5, 2);
        expect([...map.entries()]).toEqual([["a", 4], ["d", 5]]);
        expect(getLruEntry(map, "missing")).toBeUndefined();
    });
});

describe("pollDeadlineClock", () => {
    beforeEach(() => {
        vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
        vi.setSystemTime(new Date("2026-12-15T00:00:00Z"));
    });
    afterEach(() => vi.useRealTimers());

    it("keeps waiting for later deadlines even if a listener throws", async () => {
        const late = vi.fn();
        const stopThrowing = subscribePollDeadline(Date.now() + 1_000, () => { throw new Error("listener"); });
        const stopLate = subscribePollDeadline(Date.now() + 2_000, late);
        expect(() => vi.advanceTimersByTime(1_000)).toThrow("listener");
        expect(vi.getTimerCount()).toBe(1);
        vi.advanceTimersByTime(1_000);
        expect(late).toHaveBeenCalledTimes(1);
        expect(vi.getTimerCount()).toBe(0);
        stopThrowing();
        stopLate();
    });

    it("moves the shared timer earlier for an earlier deadline and notifies listeners of the same time together", () => {
        const first = vi.fn();
        const second = vi.fn();
        const later = vi.fn();
        const stops = [
            subscribePollDeadline(Date.now() + 5_000, later),
            subscribePollDeadline(Date.now() + 1_000, first),
            subscribePollDeadline(Date.now() + 1_000, second),
        ];
        expect(vi.getTimerCount()).toBe(1);
        vi.advanceTimersByTime(1_000);
        expect(first).toHaveBeenCalledTimes(1);
        expect(second).toHaveBeenCalledTimes(1);
        expect(later).not.toHaveBeenCalled();
        stops.forEach((stop) => stop());
        expect(vi.getTimerCount()).toBe(0);
    });

    it("notifies right away for a deadline that has already passed", () => {
        const reached = vi.fn();
        const stop = subscribePollDeadline(Date.now() - 1, reached);
        vi.advanceTimersByTime(0);
        expect(reached).toHaveBeenCalledTimes(1);
        stop();
    });
});

describe("PollSummary deadline changes", () => {
    const start = new Date("2026-12-15T00:00:00Z").getTime();
    const poll = (endsAt: number | null) => ({ question: "Q", options: [{ id: "a", label: "A" }, { id: "b", label: "B" }],
        pollType: "singlechoice" as const, endsAt });

    beforeEach(async () => {
        locale.set("ja");
        await waitLocale("ja");
        vi.useFakeTimers({ shouldAdvanceTime: true, toFake: ["setTimeout", "clearTimeout", "Date"] });
        vi.setSystemTime(start);
    });
    afterEach(() => {
        cleanup();
        vi.useRealTimers();
    });

    it("waits for the new deadline after the poll's deadline changes and stops waiting on unmount", async () => {
        const view = render(PollSummary, { poll: poll(start / 1000 + 5), pollId: null });
        await tick();
        await view.rerender({ poll: poll(start / 1000 + 20), pollId: null });
        await vi.advanceTimersByTimeAsync(10_000);
        await tick();
        expect(view.container.textContent).toContain("まで");
        await vi.advanceTimersByTimeAsync(10_000);
        await tick();
        expect(view.container.textContent).toContain("に終了");
        expect(vi.getTimerCount()).toBe(0);

        await view.rerender({ poll: poll(start / 1000 + 100), pollId: null });
        await tick();
        expect(view.container.textContent).toContain("まで");
        expect(vi.getTimerCount()).toBe(1);
        view.unmount();
        expect(vi.getTimerCount()).toBe(0);
    });

    it("stops waiting when the deadline is removed", async () => {
        const view = render(PollSummary, { poll: poll(start / 1000 + 5), pollId: null });
        await tick();
        expect(vi.getTimerCount()).toBe(1);
        await view.rerender({ poll: poll(null), pollId: null });
        await tick();
        expect(vi.getTimerCount()).toBe(0);
    });
});

describe("formatPollDeadline", () => {
    it("reuses one formatter per locale and falls back for an invalid locale", () => {
        const spy = vi.spyOn(Intl, "DateTimeFormat");
        try {
            const at = Date.UTC(2026, 11, 15) / 1000;
            const first = formatPollDeadline(at, "en-US");
            expect(formatPollDeadline(at, "en-US")).toBe(first);
            const callsForEnglish = spy.mock.calls.filter(([tag]) => tag === "en-US").length;
            expect(callsForEnglish).toBeLessThanOrEqual(1);
            expect(formatPollDeadline(at, "not a locale!")).toBe(new Date(at * 1000).toLocaleString());
        } finally {
            spy.mockRestore();
        }
    });
});

describe("kept own votes under the LRU limit", () => {
    const me = "9".repeat(64);
    let serial = 0;
    const pollIdOf = (n: number) => (0x5000 + n).toString(16).padStart(64, "0");
    function ownVote(pollId: string, response: string): NostrEvent {
        serial += 1;
        return { id: (0x9000 + serial).toString(16).padStart(64, "0"), pubkey: me, kind: POLL_RESPONSE_KIND,
            created_at: 1_000, content: "", tags: [["e", pollId], ["response", response]], sig: "f".repeat(128) };
    }
    const target = (pollId: string): PollResultsTarget =>
        ({ pollId, relays: [], endsAt: null, pollType: "singlechoice", optionIds: ["x", "y"] });

    afterEach(() => {
        setPollVotesFetcher(null);
        setPollVoting(null);
    });

    it("keeps a vote that is being shown while many other polls are voted on, and forgets it only past the limit", async () => {
        setPollVotesFetcher(async () => []);
        setPollVoting({ pubkey: me, submit: vi.fn() });
        const shown = pollIdOf(0);
        recordPollVote(ownVote(shown, "x"));
        for (let i = 1; i <= 150; i++) recordPollVote(ownVote(pollIdOf(i), "y"));
        // 表示に使うと最も新しく使ったものになり、続く投票で先に捨てられない
        await expect(loadPollResults(target(shown))).resolves.toMatchObject({ counts: { x: 1, y: 0 } });
        for (let i = 151; i <= 349; i++) recordPollVote(ownVote(pollIdOf(i), "y"));
        await expect(loadPollResults(target(shown))).resolves.toMatchObject({ counts: { x: 1, y: 0 } });
        // 上限（200 件）を超えて使われなかった保持は捨てる。リレーに無ければ集計からも消える（既知の制限）
        for (let i = 350; i <= 550; i++) recordPollVote(ownVote(pollIdOf(i), "y"));
        await expect(loadPollResults(target(shown))).resolves.toMatchObject({ voters: 0 });
    });
});

describe("PollSummary account switches with a kept vote", () => {
    const pollId = "6".repeat(64);
    const me = "9".repeat(64);
    const other = "8".repeat(64);
    const poll = { question: "Q", options: [{ id: "a1", label: "赤" }, { id: "b2", label: "青" }],
        pollType: "singlechoice" as const, endsAt: null };

    beforeEach(async () => {
        locale.set("ja");
        await waitLocale("ja");
    });
    afterEach(() => {
        cleanup();
        setPollVotesFetcher(null);
        setPollVoting(null);
    });

    it("keeps the vote in the count for the next account and shows it as voted again after switching back", async () => {
        const fetcher = vi.fn(async () => [] as NostrEvent[]);
        setPollVotesFetcher(fetcher);
        const submit = vi.fn(async () => ({ success: true, event: { id: "7".repeat(64), pubkey: me, kind: POLL_RESPONSE_KIND,
            created_at: 1, content: "", sig: "f".repeat(128), tags: [["e", pollId], ["response", "a1"]] } }));
        setPollVoting({ pubkey: me, submit });
        const view = render(PollSummary, { poll, pollId, allowVote: true });
        await fireEvent.click(await view.findByRole("button", { name: /赤/ }));
        await fireEvent.click(view.getByRole("button", { name: "投票する" }));
        expect(await view.findByText("投票しました")).toBeTruthy();
        expect(await view.findByText("途中経過 1人")).toBeTruthy();

        // 別のアカウントには「投票済み」にしないが、票数は実際に送った投票として残す
        setPollVoting({ pubkey: other, submit: vi.fn() });
        await tick();
        await tick();
        expect(view.queryByText("投票済み")).toBeNull();
        expect(view.getByRole("button", { name: "投票する" })).toBeTruthy();
        expect(view.getByText("途中経過 1人")).toBeTruthy();

        // 元のアカウントに戻れば、読み直しを待たずに「投票済み」に戻る（二重投票を誘わない）
        setPollVoting({ pubkey: me, submit });
        await tick();
        await tick();
        expect(view.getByText("投票済み")).toBeTruthy();
        expect(view.getByRole("button", { name: "投票を変更" })).toBeTruthy();
        expect(fetcher).toHaveBeenCalledTimes(1);
    });
});
