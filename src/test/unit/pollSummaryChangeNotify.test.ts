import { cleanup, fireEvent, render, within } from "@testing-library/svelte";
import { tick } from "svelte";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../i18n";
import { locale, waitLocale } from "svelte-i18n";
import PollSummary from "../../components/PollSummary.svelte";
import type { PollSummaryData } from "../../lib/pollQuote";
import {
    POLL_RESPONSE_KIND,
    setPollVotesFetcher,
    setPollVoting,
    type PollVoting,
    type PollVotesFetcher,
    resetPollResultsForTests,
} from "../../lib/pollResults";
import type { NostrEvent } from "../../lib/types";
import { createDeferred } from "../deferredTestUtils";

/**
 * Issue #689: 変更通知を種類ごとに絞る最適化の前に、PollSummary が通知で更新される現仕様を固定する。
 * 取得関数の登録・差し替え、投票の記録、投票の登録（アカウント）の変化それぞれで、表示が正しく変わることを見る。
 */

const pollA = "a".repeat(64);
const pollB = "b".repeat(64);
const me = "9".repeat(64);
const other = "7".repeat(64);

const poll: PollSummaryData = {
    question: "どれ？",
    options: [{ id: "a1", label: "赤" }, { id: "b2", label: "青" }],
    pollType: "singlechoice",
    endsAt: null,
};

let serial = 0;
function vote(pollId: string, pubkey: string, response: string, createdAt = 1): NostrEvent {
    serial += 1;
    return { id: serial.toString(16).padStart(64, "0"), pubkey, kind: POLL_RESPONSE_KIND, created_at: createdAt,
        content: "", tags: [["e", pollId], ["response", response]], sig: "f".repeat(128) };
}

function fetcherFor(votesByPoll: Record<string, NostrEvent[]>) {
    return vi.fn<PollVotesFetcher>(async (request) => votesByPoll[request.pollId] ?? []);
}

function votingAs(pubkey: string, submit: PollVoting["submit"] = vi.fn()): PollVoting {
    return { pubkey, submit };
}

function renderPoll(pollId: string, allowVote = true) {
    const view = render(PollSummary, { poll, pollId, allowVote });
    return within(view.container);
}

async function flush(): Promise<void> {
    await tick();
    await tick();
}

beforeEach(async () => {
    locale.set("ja");
    await waitLocale("ja");
});

afterEach(() => {
    cleanup();
    setPollVotesFetcher(null);
    setPollVoting(null);
    resetPollResultsForTests();
});

describe("PollSummary change notifications (#689 baseline)", () => {
    it("loads every shown poll once the fetcher is registered late", async () => {
        const a = renderPoll(pollA);
        const b = renderPoll(pollB);
        await flush();
        expect(a.queryByText(/途中経過/)).toBeNull();
        const fetcher = fetcherFor({ [pollA]: [vote(pollA, "1".repeat(64), "a1")], [pollB]: [] });
        setPollVotesFetcher(fetcher);
        expect(await a.findByText("途中経過 1人")).toBeTruthy();
        expect(await b.findByText("途中経過 0人")).toBeTruthy();
        expect(fetcher).toHaveBeenCalledTimes(2);
    });

    it("fetches again when the fetcher is replaced, keeping the current results until the new ones arrive", async () => {
        setPollVotesFetcher(fetcherFor({ [pollA]: [vote(pollA, "1".repeat(64), "a1")] }));
        const view = renderPoll(pollA);
        expect(await view.findByText("途中経過 1人")).toBeTruthy();
        const pending = createDeferred<NostrEvent[] | null>();
        const next = vi.fn<PollVotesFetcher>(() => pending.promise);
        setPollVotesFetcher(next);
        await flush();
        expect(next).toHaveBeenCalledTimes(1);
        expect(view.getByText("途中経過 1人")).toBeTruthy();
        pending.resolve([vote(pollA, "1".repeat(64), "b2"), vote(pollA, "2".repeat(64), "b2")]);
        expect(await view.findByText("途中経過 2人")).toBeTruthy();
        expect(view.getByText("2票 (100%)")).toBeTruthy();
    });

    it("shows the own vote right away in the voted poll and leaves the other poll's results as they were", async () => {
        const fetcher = fetcherFor({ [pollA]: [vote(pollA, "1".repeat(64), "a1")], [pollB]: [vote(pollB, "1".repeat(64), "b2")] });
        setPollVotesFetcher(fetcher);
        const submit = vi.fn<PollVoting["submit"]>(async (request) => ({ success: true, event: vote(request.pollId, me, request.responses[0]!, 2) }));
        setPollVoting(votingAs(me, submit));
        const a = renderPoll(pollA);
        const b = renderPoll(pollB);
        expect(await a.findByText("途中経過 1人")).toBeTruthy();
        expect(await b.findByText("途中経過 1人")).toBeTruthy();

        await fireEvent.click(a.getByRole("button", { name: /青/ }));
        await fireEvent.click(a.getByRole("button", { name: "投票する" }));
        expect(await a.findByText("途中経過 2人")).toBeTruthy();
        expect(a.getByText("投票しました")).toBeTruthy();
        expect(a.getByRole("button", { name: "投票を変更" })).toBeTruthy();
        expect(a.getByRole("button", { name: /青/ }).getAttribute("aria-pressed")).toBe("true");

        await flush();
        expect(b.getByText("途中経過 1人")).toBeTruthy();
        expect(b.getByText("1票 (100%)")).toBeTruthy();
        expect(b.getByRole("button", { name: "投票する" })).toBeTruthy();
        // TTL 内なので、投票してもリレーには取り直さない
        expect(fetcher).toHaveBeenCalledTimes(2);
    });

    it("keeps the selection in progress and the results when the same account is registered again", async () => {
        const fetcher = fetcherFor({ [pollA]: [] });
        setPollVotesFetcher(fetcher);
        setPollVoting(votingAs(me));
        const view = renderPoll(pollA);
        expect(await view.findByText("途中経過 0人")).toBeTruthy();
        await fireEvent.click(view.getByRole("button", { name: /赤/ }));
        // App は authState が更新されるたびに、いったん解除してから新しいオブジェクトで登録し直す
        setPollVoting(null);
        setPollVoting(votingAs(me));
        await flush();
        expect(view.getByRole("button", { name: /赤/ }).getAttribute("aria-pressed")).toBe("true");
        expect((view.getByRole("button", { name: "投票する" }) as HTMLButtonElement).disabled).toBe(false);
        expect(view.getByText("途中経過 0人")).toBeTruthy();
        expect(fetcher).toHaveBeenCalledTimes(1);
    });

    it("switches the vote UI to the new account and back off on logout, keeping the results", async () => {
        const fetcher = fetcherFor({ [pollA]: [vote(pollA, me, "a1")] });
        setPollVotesFetcher(fetcher);
        setPollVoting(votingAs(me));
        const view = renderPoll(pollA);
        expect(await view.findByText("投票済み")).toBeTruthy();
        expect(view.getByRole("button", { name: /赤/ }).getAttribute("aria-pressed")).toBe("true");
        expect(view.getByRole("button", { name: "投票を変更" })).toBeTruthy();

        setPollVoting(votingAs(other));
        await flush();
        expect(view.queryByText("投票済み")).toBeNull();
        expect(view.getByRole("button", { name: /赤/ }).getAttribute("aria-pressed")).toBe("false");
        expect(view.getByRole("button", { name: "投票する" })).toBeTruthy();

        setPollVoting(null);
        await flush();
        expect(view.queryByRole("button", { name: "投票する" })).toBeNull();
        expect(view.queryByRole("button", { name: /赤/ })).toBeNull();
        expect(view.getByText("途中経過 1人")).toBeTruthy();
        expect(fetcher).toHaveBeenCalledTimes(1);
    });

    it("does not show the send result to the account that took over while sending", async () => {
        setPollVotesFetcher(fetcherFor({ [pollA]: [] }));
        const sending = createDeferred<Awaited<ReturnType<PollVoting["submit"]>>>();
        setPollVoting(votingAs(me, vi.fn(() => sending.promise)));
        const view = renderPoll(pollA);
        await fireEvent.click(await view.findByRole("button", { name: /赤/ }));
        await fireEvent.click(view.getByRole("button", { name: "投票する" }));
        expect(view.getByRole("button", { name: "送信中…" })).toBeTruthy();
        setPollVoting(votingAs(other));
        await flush();
        sending.resolve({ success: true, event: vote(pollA, me, "a1", 2) });
        // 送れた投票は集計には入るが、新しいアカウントの「投票しました」や「投票済み」にはしない
        expect(await view.findByText("途中経過 1人")).toBeTruthy();
        expect(view.queryByText("投票しました")).toBeNull();
        expect(view.queryByText("投票済み")).toBeNull();
        expect(view.getByRole("button", { name: "投票する" })).toBeTruthy();
    });

    it("stops listening after it is removed", async () => {
        setPollVotesFetcher(fetcherFor({ [pollA]: [] }));
        const view = render(PollSummary, { poll, pollId: pollA });
        expect(await within(view.container).findByText("途中経過 0人")).toBeTruthy();
        view.unmount();
        const next = fetcherFor({ [pollA]: [] });
        setPollVotesFetcher(next);
        setPollVoting(votingAs(me));
        await flush();
        expect(next).not.toHaveBeenCalled();
    });
});
