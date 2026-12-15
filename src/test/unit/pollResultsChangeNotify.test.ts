import { afterEach, describe, expect, it, vi } from "vitest";
import {
    getPollVoting,
    loadPollResults,
    POLL_RESPONSE_KIND,
    recordPollVote,
    setPollVotesFetcher,
    setPollVoting,
    type PollResultsTarget,
    type PollVotesFetcher,
    resetPollResultsForTests,
} from "../../lib/pollResults";
import type { NostrEvent } from "../../lib/types";
import { createDeferred } from "../deferredTestUtils";

/**
 * Issue #689: 変更通知を種類ごとに絞る最適化の前に、集計キャッシュと投票の記録の現仕様を固定する。
 * 通知の配り方（API の形）には依存せず、公開関数の結果と取得関数の呼び出し回数だけを見る。
 */

const pollA = "a".repeat(64);
const pollB = "b".repeat(64);
let serial = 0;

function vote(pollId: string, pubkey: string, responses: string[], createdAt = 1_000, overrides: Partial<NostrEvent> = {}): NostrEvent {
    serial += 1;
    return {
        id: serial.toString(16).padStart(64, "0"),
        pubkey: pubkey.repeat(64),
        kind: POLL_RESPONSE_KIND,
        created_at: createdAt,
        content: "",
        tags: [["e", pollId], ...responses.map((id) => ["response", id])],
        sig: "f".repeat(128),
        ...overrides,
    };
}

function target(pollId: string, overrides: Partial<PollResultsTarget> = {}): PollResultsTarget {
    return { pollId, relays: [], endsAt: null, pollType: "singlechoice", optionIds: ["x", "y"], ...overrides };
}

/** アンケートごとに決まった回答を返す取得関数 */
function fetcherFor(votesByPoll: Record<string, NostrEvent[]>) {
    return vi.fn<PollVotesFetcher>(async (request) => votesByPoll[request.pollId] ?? []);
}

afterEach(() => {
    setPollVotesFetcher(null);
    setPollVoting(null);
    resetPollResultsForTests();
});

describe("poll results cache (#689 baseline)", () => {
    it("keeps the cache when the same fetcher is registered again", async () => {
        const fetcher = fetcherFor({ [pollA]: [vote(pollA, "1", ["x"])] });
        setPollVotesFetcher(fetcher);
        await loadPollResults(target(pollA));
        setPollVotesFetcher(fetcher);
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ counts: { x: 1, y: 0 } });
        expect(fetcher).toHaveBeenCalledTimes(1);
    });

    it("fetches again from the new fetcher when the fetcher is replaced", async () => {
        const first = fetcherFor({ [pollA]: [vote(pollA, "1", ["x"])] });
        setPollVotesFetcher(first);
        await loadPollResults(target(pollA));
        const second = fetcherFor({ [pollA]: [vote(pollA, "1", ["y"]), vote(pollA, "2", ["y"])] });
        setPollVotesFetcher(second);
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ counts: { x: 0, y: 2 }, voters: 2 });
        expect(first).toHaveBeenCalledTimes(1);
        expect(second).toHaveBeenCalledTimes(1);
    });

    it("returns null to a load that started before the fetcher was replaced", async () => {
        const pending = createDeferred<NostrEvent[] | null>();
        setPollVotesFetcher(vi.fn<PollVotesFetcher>(() => pending.promise));
        const stale = loadPollResults(target(pollA));
        setPollVotesFetcher(fetcherFor({}));
        pending.resolve([vote(pollA, "1", ["x"])]);
        await expect(stale).resolves.toBeNull();
    });

    it("keeps a cached entry for exactly the TTL and fetches again after it", async () => {
        const fetcher = fetcherFor({ [pollA]: [] });
        setPollVotesFetcher(fetcher);
        await loadPollResults(target(pollA), { now: () => 0 });
        await loadPollResults(target(pollA), { now: () => 60_000 });
        expect(fetcher).toHaveBeenCalledTimes(1);
        await loadPollResults(target(pollA), { now: () => 60_001 });
        expect(fetcher).toHaveBeenCalledTimes(2);
    });

    it("caches each poll separately, and the same poll separately per deadline", async () => {
        const fetcher = fetcherFor({ [pollA]: [vote(pollA, "1", ["x"], 1_000), vote(pollA, "2", ["y"], 3_000)] });
        setPollVotesFetcher(fetcher);
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ voters: 2 });
        await expect(loadPollResults(target(pollA, { endsAt: 2_000 }))).resolves.toMatchObject({ counts: { x: 1, y: 0 }, voters: 1 });
        await expect(loadPollResults(target(pollB))).resolves.toMatchObject({ voters: 0 });
        expect(fetcher.mock.calls.map(([request]) => request)).toEqual([
            { pollId: pollA, relays: [], until: null },
            { pollId: pollA, relays: [], until: 2_000 },
            { pollId: pollB, relays: [], until: null },
        ]);
    });

    it("does not let one aborted caller cancel the fetch shared with another", async () => {
        const pending = createDeferred<NostrEvent[] | null>();
        let fetchSignal: AbortSignal | undefined;
        setPollVotesFetcher(vi.fn<PollVotesFetcher>((_request, signal) => {
            fetchSignal = signal;
            return pending.promise;
        }));
        const controller = new AbortController();
        const aborted = loadPollResults(target(pollA), { signal: controller.signal });
        const other = loadPollResults(target(pollA));
        controller.abort();
        pending.resolve([vote(pollA, "1", ["x"])]);
        await expect(aborted).resolves.toBeNull();
        await expect(other).resolves.toMatchObject({ counts: { x: 1, y: 0 } });
        expect(fetchSignal?.aborted).toBe(false);
    });

    it("treats a thrown fetch as a failure and fetches again next time", async () => {
        const fetcher = vi.fn<PollVotesFetcher>()
            .mockRejectedValueOnce(new Error("relay down"))
            .mockResolvedValueOnce([vote(pollA, "1", ["y"])]);
        setPollVotesFetcher(fetcher);
        await expect(loadPollResults(target(pollA))).resolves.toBeNull();
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ counts: { x: 0, y: 1 } });
        expect(fetcher).toHaveBeenCalledTimes(2);
    });

    it("does not fetch for an invalid poll id or an already aborted caller", async () => {
        const fetcher = fetcherFor({});
        setPollVotesFetcher(fetcher);
        await expect(loadPollResults(target("A".repeat(64)))).resolves.toBeNull();
        await expect(loadPollResults(target(""))).resolves.toBeNull();
        const controller = new AbortController();
        controller.abort();
        await expect(loadPollResults(target(pollA), { signal: controller.signal })).resolves.toBeNull();
        expect(fetcher).not.toHaveBeenCalled();
    });
});

describe("recordPollVote (#689 baseline)", () => {
    it("reflects the own vote only in the voted poll, without fetching again within the TTL", async () => {
        const fetcher = fetcherFor({ [pollA]: [vote(pollA, "1", ["x"])], [pollB]: [vote(pollB, "1", ["x"])] });
        setPollVotesFetcher(fetcher);
        await loadPollResults(target(pollA));
        await loadPollResults(target(pollB));
        recordPollVote(vote(pollA, "2", ["y"]));
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ counts: { x: 1, y: 1 }, voters: 2 });
        await expect(loadPollResults(target(pollB))).resolves.toMatchObject({ counts: { x: 1, y: 0 }, voters: 1 });
        expect(fetcher).toHaveBeenCalledTimes(2);
    });

    it("replaces the voter's earlier vote with the newer recorded one", async () => {
        setPollVotesFetcher(fetcherFor({ [pollA]: [vote(pollA, "1", ["x"], 1_000), vote(pollA, "2", ["x"], 1_000)] }));
        await loadPollResults(target(pollA));
        recordPollVote(vote(pollA, "1", ["y"], 2_000));
        await expect(loadPollResults(target(pollA))).resolves.toEqual({
            counts: { x: 1, y: 1 },
            voters: 2,
            votersByOption: { x: ["2".repeat(64)], y: ["1".repeat(64)] },
        });
    });

    it("applies to every cached deadline of the same poll", async () => {
        setPollVotesFetcher(fetcherFor({ [pollA]: [] }));
        await loadPollResults(target(pollA));
        await loadPollResults(target(pollA, { endsAt: 5_000 }));
        recordPollVote(vote(pollA, "1", ["x"], 1_000));
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ voters: 1 });
        await expect(loadPollResults(target(pollA, { endsAt: 5_000 }))).resolves.toMatchObject({ voters: 1 });
    });

    it("adds the own vote to a fetch that is still in flight", async () => {
        const pending = createDeferred<NostrEvent[] | null>();
        const fetcher = vi.fn<PollVotesFetcher>(() => pending.promise);
        setPollVotesFetcher(fetcher);
        const loading = loadPollResults(target(pollA));
        recordPollVote(vote(pollA, "2", ["y"]));
        const after = loadPollResults(target(pollA));
        pending.resolve([vote(pollA, "1", ["x"])]);
        await expect(after).resolves.toMatchObject({ counts: { x: 1, y: 1 }, voters: 2 });
        // 保持した投票は集計するときに重ねるので、記録の前に始めた読み込みにも反映される（#691）
        await expect(loading).resolves.toMatchObject({ counts: { x: 1, y: 1 }, voters: 2 });
        expect(fetcher).toHaveBeenCalledTimes(1);
    });

    it("fetches from the relays when nothing of the poll is cached", async () => {
        const fetcher = fetcherFor({ [pollA]: [vote(pollA, "1", ["x"]), vote(pollA, "2", ["y"])] });
        setPollVotesFetcher(fetcher);
        recordPollVote(vote(pollA, "2", ["y"]));
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ counts: { x: 1, y: 1 }, voters: 2 });
        expect(fetcher).toHaveBeenCalledTimes(1);
    });

    it("ignores events that are not poll responses or name no poll", async () => {
        const fetcher = fetcherFor({ [pollA]: [] });
        setPollVotesFetcher(fetcher);
        await loadPollResults(target(pollA));
        recordPollVote(vote(pollA, "1", ["x"], 1_000, { kind: 1 }));
        recordPollVote(vote(pollA, "2", ["x"], 1_000, { tags: [["response", "x"]] }));
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ voters: 0 });
        expect(fetcher).toHaveBeenCalledTimes(1);
    });

    it("keeps a sent vote across a new connection until its relays return it (#691)", async () => {
        setPollVotesFetcher(fetcherFor({ [pollA]: [] }));
        await loadPollResults(target(pollA));
        const sent = vote(pollA, "1", ["x"]);
        recordPollVote(sent);
        // 新しい接続の読み込みリレーに投票が届いていなくても、送った投票は消さない
        setPollVotesFetcher(fetcherFor({ [pollA]: [] }));
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ counts: { x: 1, y: 0 }, voters: 1 });
        // リレーから同じ投票が返れば、二重に数えない
        setPollVotesFetcher(fetcherFor({ [pollA]: [sent] }));
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ counts: { x: 1, y: 0 }, voters: 1 });
    });
});

describe("setPollVoting (#689 baseline)", () => {
    it("exposes the latest registration, including a new object for the same account", () => {
        const submit = vi.fn();
        const first = { pubkey: "9".repeat(64), submit };
        const second = { pubkey: "9".repeat(64), submit };
        setPollVoting(first);
        expect(getPollVoting()).toBe(first);
        setPollVoting(null);
        setPollVoting(second);
        expect(getPollVoting()).toBe(second);
    });

    it("does not touch the results cache", async () => {
        const fetcher = fetcherFor({ [pollA]: [vote(pollA, "1", ["x"])] });
        setPollVotesFetcher(fetcher);
        await loadPollResults(target(pollA));
        setPollVoting({ pubkey: "9".repeat(64), submit: vi.fn() });
        setPollVoting(null);
        setPollVoting({ pubkey: "7".repeat(64), submit: vi.fn() });
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ voters: 1 });
        expect(fetcher).toHaveBeenCalledTimes(1);
    });
});
