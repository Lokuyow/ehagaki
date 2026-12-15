import { cleanup, fireEvent, render, within } from "@testing-library/svelte";
import { tick } from "svelte";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
vi.unmock("../../stores/authStore.svelte");
import "../../i18n";
import { locale, waitLocale } from "svelte-i18n";
import PollSummary from "../../components/PollSummary.svelte";
import type { PollSummaryData } from "../../lib/pollQuote";
import * as pollResults from "../../lib/pollResults";
import {
    POLL_RESPONSE_KIND,
    getPollVoting,
    onPollResultsChange,
    setPollVoterProfileSource,
    setPollVotesFetcher,
    setPollVoting,
    type PollVotesFetcher,
    type PollVoting,
} from "../../lib/pollResults";
import type { NostrEvent } from "../../lib/types";
import {
    clearAuthState,
    setNip07Auth,
    setNsecAuth,
    setPublicKeyAuth,
    updateAuthState,
} from "../../stores/authStore.svelte";
import { createPollVotingRegistrationHookHarness } from "../helpers/pollVotingRegistrationHookHarness.svelte";

vi.mock("../../lib/pollResults", async (importOriginal) => {
    const actual = await importOriginal<typeof import("../../lib/pollResults")>();
    return {
        ...actual,
        loadPollResults: vi.fn(actual.loadPollResults),
    };
});

const K = 10;
const me = "9".repeat(64);
const other = "7".repeat(64);

function makePollId(index: number): string {
    return index.toString(16).padStart(2, "0").repeat(32);
}

const poll: PollSummaryData = {
    question: "どれ？",
    options: [{ id: "a1", label: "赤" }, { id: "b2", label: "青" }],
    pollType: "singlechoice",
    endsAt: null,
};

let serial = 0;
function vote(pollId: string, pubkey: string, response: string, createdAt = 1): NostrEvent {
    serial += 1;
    return {
        id: serial.toString(16).padStart(64, "0"),
        pubkey,
        kind: POLL_RESPONSE_KIND,
        created_at: createdAt,
        content: "",
        tags: [["e", pollId], ["response", response]],
        sig: "f".repeat(128),
    };
}

async function flush(): Promise<void> {
    await tick();
    await tick();
}

beforeEach(async () => {
    locale.set("ja");
    await waitLocale("ja");
    vi.mocked(pollResults.loadPollResults).mockClear();
    clearAuthState(false);
});

afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    setPollVotesFetcher(null);
    setPollVoting(null);
    setPollVoterProfileSource(null);
    clearAuthState(false);
});

describe("poll change notifications perf (#689)", () => {
    it("reloads only the voted poll (K -> 1) within TTL when 1 of K=10 polls is voted on", async () => {
        const pollIds = Array.from({ length: K }, (_, i) => makePollId(i + 1));
        const loadSpy = vi.mocked(pollResults.loadPollResults);
        let nowMs = 1_000_000;
        vi.spyOn(Date, "now").mockImplementation(() => nowMs);

        const fetcher = vi.fn<PollVotesFetcher>(async (req) => [vote(req.pollId, "1".repeat(64), "a1", 10)]);
        const submit = vi.fn<PollVoting["submit"]>(async (req) => ({
            success: true,
            event: vote(req.pollId, me, req.responses[0]!, 20),
        }));
        setPollVotesFetcher(fetcher);
        setPollVoting({ pubkey: me, submit });

        const views = pollIds.map((id) => within(render(PollSummary, { poll, pollId: id, allowVote: true }).container));
        for (const v of views) {
            expect(await v.findByText("途中経過 1人")).toBeTruthy();
        }

        loadSpy.mockClear();
        fetcher.mockClear();

        await fireEvent.click(views[0]!.getByRole("button", { name: /青/ }));
        await fireEvent.click(views[0]!.getByRole("button", { name: "投票する" }));
        expect(await views[0]!.findByText("途中経過 2人")).toBeTruthy();
        expect(views[0]!.getByText("投票しました")).toBeTruthy();
        await flush();

        expect(loadSpy).toHaveBeenCalledTimes(1);
        expect(loadSpy.mock.calls[0]![0].pollId).toBe(pollIds[0]);
        expect(fetcher).toHaveBeenCalledTimes(0);
        for (const v of views.slice(1)) {
            expect(v.getByText("途中経過 1人")).toBeTruthy();
        }
    });

    it("fetches only the voted poll (K -> 1) after TTL expires", async () => {
        const pollIds = Array.from({ length: K }, (_, i) => makePollId(i + 1));
        const loadSpy = vi.mocked(pollResults.loadPollResults);
        let nowMs = 1_000_000;
        vi.spyOn(Date, "now").mockImplementation(() => nowMs);

        const fetcher = vi.fn<PollVotesFetcher>(async (req) => [vote(req.pollId, "1".repeat(64), "a1", 10)]);
        const submit = vi.fn<PollVoting["submit"]>(async (req) => ({
            success: true,
            event: vote(req.pollId, me, req.responses[0]!, 20),
        }));
        setPollVotesFetcher(fetcher);
        setPollVoting({ pubkey: me, submit });

        const views = pollIds.map((id) => within(render(PollSummary, { poll, pollId: id, allowVote: true }).container));
        for (const v of views) {
            expect(await v.findByText("途中経過 1人")).toBeTruthy();
        }

        nowMs += 60_001;
        loadSpy.mockClear();
        fetcher.mockClear();

        await fireEvent.click(views[0]!.getByRole("button", { name: /青/ }));
        await fireEvent.click(views[0]!.getByRole("button", { name: "投票する" }));
        expect(await views[0]!.findByText("途中経過 1人")).toBeTruthy();
        await flush();

        expect(loadSpy).toHaveBeenCalledTimes(1);
        expect(loadSpy.mock.calls[0]![0].pollId).toBe(pollIds[0]);
        expect(fetcher).toHaveBeenCalledTimes(1);
        expect(fetcher.mock.calls[0]![0].pollId).toBe(pollIds[0]);
    });

    it("does not reload or fetch any of K=10 polls on account switch or logout after TTL", async () => {
        const pollIds = Array.from({ length: K }, (_, i) => makePollId(i + 1));
        const loadSpy = vi.mocked(pollResults.loadPollResults);
        let nowMs = 1_000_000;
        vi.spyOn(Date, "now").mockImplementation(() => nowMs);

        const fetcher = vi.fn<PollVotesFetcher>(async (req) => [vote(req.pollId, me, "a1", 10)]);
        setPollVotesFetcher(fetcher);
        setPollVoting({ pubkey: me, submit: vi.fn() });

        const views = pollIds.map((id) => within(render(PollSummary, { poll, pollId: id, allowVote: true }).container));
        for (const v of views) {
            expect(await v.findByText("投票済み")).toBeTruthy();
        }

        nowMs += 60_001;
        loadSpy.mockClear();
        fetcher.mockClear();

        setPollVoting({ pubkey: other, submit: vi.fn() });
        await flush();
        expect(loadSpy).toHaveBeenCalledTimes(0);
        expect(fetcher).toHaveBeenCalledTimes(0);
        expect(views[0]!.queryByText("投票済み")).toBeNull();
        expect(views[0]!.getByRole("button", { name: "投票する" })).toBeTruthy();

        nowMs += 60_001;
        setPollVoting(null);
        await flush();
        expect(loadSpy).toHaveBeenCalledTimes(0);
        expect(fetcher).toHaveBeenCalledTimes(0);
        expect(views[0]!.queryByRole("button", { name: "投票する" })).toBeNull();
    });

    it("does not notify when updateAuthState keeps the same voting account, and tracks switches/logout", async () => {
        const listener = vi.fn();
        const stop = onPollResultsChange(listener);
        const composer = { votePoll: vi.fn() };
        const harness = createPollVotingRegistrationHookHarness(composer);

        try {
            await flush();
            expect(getPollVoting()).toBeNull();
            listener.mockClear();

            setNsecAuth(me, "npub1me", "nprofile1me");
            await flush();
            expect(listener).toHaveBeenCalledTimes(1);
            expect(listener).toHaveBeenLastCalledWith({ type: "voting" });
            expect(getPollVoting()?.pubkey).toBe(me);

            listener.mockClear();
            updateAuthState({ isInitialized: true });
            updateAuthState({ nprofile: "nprofile1updated" });
            await flush();
            expect(listener).toHaveBeenCalledTimes(0);
            expect(getPollVoting()?.pubkey).toBe(me);

            setNip07Auth(other, "npub1other", "nprofile1other");
            await flush();
            expect(listener).toHaveBeenCalledTimes(1);
            expect(listener).toHaveBeenLastCalledWith({ type: "voting" });
            expect(getPollVoting()?.pubkey).toBe(other);

            listener.mockClear();
            setPublicKeyAuth(other, "npub1other", "nprofile1other");
            await flush();
            expect(listener).toHaveBeenCalledTimes(1);
            expect(getPollVoting()).toBeNull();

            setNsecAuth(me, "npub1me", "nprofile1me");
            await flush();
            listener.mockClear();
            clearAuthState();
            await flush();
            expect(listener).toHaveBeenCalledTimes(1);
            expect(getPollVoting()).toBeNull();

            setNsecAuth(me, "npub1me", "nprofile1me");
            await flush();
            expect(getPollVoting()?.pubkey).toBe(me);
        } finally {
            harness.dispose();
            stop();
        }
        expect(getPollVoting()).toBeNull();
    });

    it("skips voting notifications in setPollVoting when pubkey and submit are unchanged", () => {
        const listener = vi.fn();
        const stop = onPollResultsChange(listener);
        const submit = vi.fn();
        const first = { pubkey: me, submit };
        const second = { pubkey: me, submit };
        const otherSubmit = { pubkey: me, submit: vi.fn() };
        const otherPubkey = { pubkey: other, submit };

        try {
            setPollVoting(first);
            expect(listener).toHaveBeenCalledTimes(1);
            expect(listener).toHaveBeenLastCalledWith({ type: "voting" });

            setPollVoting(second);
            expect(listener).toHaveBeenCalledTimes(1);
            expect(getPollVoting()).toBe(second);

            setPollVoting(otherSubmit);
            expect(listener).toHaveBeenCalledTimes(2);
            expect(listener).toHaveBeenLastCalledWith({ type: "voting" });

            setPollVoting(otherPubkey);
            expect(listener).toHaveBeenCalledTimes(3);
            expect(listener).toHaveBeenLastCalledWith({ type: "voting" });
        } finally {
            stop();
        }
    });

    it("avoids redundant voterProfiles.load calls on unrelated polls, voting changes, and unchanged voter lists", async () => {
        const pollIds = Array.from({ length: K }, (_, i) => makePollId(i + 1));
        let ts = 10;
        const fetcher = vi.fn<PollVotesFetcher>(async (req) => [vote(req.pollId, "1".repeat(64), "a1", 10)]);
        const submit = vi.fn<PollVoting["submit"]>(async (req) => ({
            success: true,
            event: vote(req.pollId, me, req.responses[0]!, ++ts),
        }));
        const voterLoad = vi.fn();
        setPollVoterProfileSource({ read: () => undefined, load: voterLoad });
        setPollVotesFetcher(fetcher);
        setPollVoting({ pubkey: me, submit });

        const views = pollIds.map((id) => within(render(PollSummary, { poll, pollId: id, allowVote: true }).container));
        for (const v of views) {
            expect(await v.findByText("途中経過 1人")).toBeTruthy();
            await fireEvent.click(v.getByRole("button", { name: "投票者" }));
        }
        await flush();

        voterLoad.mockClear();
        await fireEvent.click(views[0]!.getByRole("button", { name: /青/ }));
        await fireEvent.click(views[0]!.getByRole("button", { name: "投票する" }));
        expect(await views[0]!.findByText("途中経過 2人")).toBeTruthy();
        await flush();

        // Only the voted poll added a new voter (me), so voterLoad runs once (not K=10 times)
        expect(voterLoad).toHaveBeenCalledTimes(1);
        expect(voterLoad.mock.calls[0]![0]).toEqual([
            { pubkey: "1".repeat(64), relayHints: [] },
            { pubkey: me, relayHints: [] },
        ]);

        voterLoad.mockClear();
        setPollVoting({ pubkey: other, submit });
        await flush();
        expect(voterLoad).toHaveBeenCalledTimes(0);

        // Even when the fetcher is replaced and returns the same voter pubkeys, voterLoad does not re-run
        setPollVotesFetcher(vi.fn<PollVotesFetcher>(async (req) => {
            if (req.pollId === pollIds[0]) {
                return [vote(req.pollId, "1".repeat(64), "a1", 10), vote(req.pollId, me, "b2", 11)];
            }
            return [vote(req.pollId, "1".repeat(64), "a1", 10)];
        }));
        await flush();
        await flush();
        expect(voterLoad).toHaveBeenCalledTimes(0);
    });

    it("updates all PollSummary instances sharing the voted pollId while skipping other polls", async () => {
        const pollA = makePollId(1);
        const pollB = makePollId(2);
        const loadSpy = vi.mocked(pollResults.loadPollResults);
        const fetcher = vi.fn<PollVotesFetcher>(async (req) => [vote(req.pollId, "1".repeat(64), "a1", 10)]);
        const submit = vi.fn<PollVoting["submit"]>(async (req) => ({
            success: true,
            event: vote(req.pollId, me, req.responses[0]!, 20),
        }));
        setPollVotesFetcher(fetcher);
        setPollVoting({ pubkey: me, submit });

        const a1 = within(render(PollSummary, { poll, pollId: pollA, allowVote: true }).container);
        const a2 = within(render(PollSummary, { poll, pollId: pollA, allowVote: true }).container);
        const b = within(render(PollSummary, { poll, pollId: pollB, allowVote: true }).container);

        expect(await a1.findByText("途中経過 1人")).toBeTruthy();
        expect(await a2.findByText("途中経過 1人")).toBeTruthy();
        expect(await b.findByText("途中経過 1人")).toBeTruthy();

        loadSpy.mockClear();
        fetcher.mockClear();

        await fireEvent.click(a1.getByRole("button", { name: /青/ }));
        await fireEvent.click(a1.getByRole("button", { name: "投票する" }));
        expect(await a1.findByText("途中経過 2人")).toBeTruthy();
        expect(await a2.findByText("途中経過 2人")).toBeTruthy();
        await flush();

        expect(loadSpy).toHaveBeenCalledTimes(2);
        expect(loadSpy.mock.calls.every(([target]) => target.pollId === pollA)).toBe(true);
        expect(fetcher).toHaveBeenCalledTimes(0);
        expect(b.getByText("途中経過 1人")).toBeTruthy();
    });
});
