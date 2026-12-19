import { afterEach, describe, expect, it, vi } from "vitest";

// Fixtures here sign with placeholder keys that derive to no account.
vi.mock("@ehagaki/nostr-login-core/sessionSecretKey", () => import("../sessionSecretKeyPlaceholder"));
import { finalizeEvent, generateSecretKey, getPublicKey, type EventTemplate } from "nostr-tools";
import {
    loadPollResults,
    POLL_RESPONSE_KIND,
    recordPollVote,
    setPollVotesFetcher,
    setPollVoting,
    tallyPollVotes,
    type PollResultsTarget,
} from "../../lib/pollResults";
import { PollPublishService } from "../../lib/pollPublishService";
import { createDeferred } from "../deferredTestUtils";
import { MockKeyManager } from "../helpers";
import type { AuthState, NostrEvent } from "../../lib/types";

/**
 * Issue #691: プレビューからの投票で起きる状態の不整合
 * （TTL 後に自分の投票が消える・同じ秒の投票し直し・取得失敗との競合・別アンケートへの同時投票）。
 * アンケートごとに別の pollId を使い、モジュール内に保持した自分の投票がテスト間で混ざらないようにする。
 */

const me = "9".repeat(64);
const other = "8".repeat(64);
let serial = 0;
function pollIdOf(char: string): string {
    return char.repeat(64);
}
function vote(pollId: string, pubkey: string, responses: string[], createdAt = 1_000, overrides: Partial<NostrEvent> = {}): NostrEvent {
    serial += 1;
    return {
        id: (0x1000 + serial).toString(16).padStart(64, "0"),
        pubkey,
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
function voteAs(pubkey: string): void {
    setPollVoting({ pubkey, submit: vi.fn() });
}

afterEach(() => {
    setPollVotesFetcher(null);
    setPollVoting(null);
});

describe("own votes kept across refetches (#691)", () => {
    it("keeps the own vote after the cache expires even if the read relays do not return it", async () => {
        const pollId = pollIdOf("1");
        const fetcher = vi.fn(async () => [vote(pollId, other, ["x"])]);
        setPollVotesFetcher(fetcher);
        voteAs(me);
        let now = 0;
        await loadPollResults(target(pollId), { now: () => now });
        recordPollVote(vote(pollId, me, ["y"]));
        now = 61_000;
        const results = await loadPollResults(target(pollId), { now: () => now });
        expect(fetcher).toHaveBeenCalledTimes(2);
        expect(results).toMatchObject({ counts: { x: 1, y: 1 }, voters: 2 });
        expect(results!.votersByOption.y).toEqual([me]);
    });

    it("shows the own vote recorded before the first fetch finished", async () => {
        const pollId = pollIdOf("2");
        const fetching = createDeferred<NostrEvent[] | null>();
        setPollVotesFetcher(() => fetching.promise);
        voteAs(me);
        const loading = loadPollResults(target(pollId));
        recordPollVote(vote(pollId, me, ["x"]));
        fetching.resolve([]);
        await expect(loading).resolves.toMatchObject({ counts: { x: 1, y: 0 }, voters: 1 });
    });

    it("does not count the own vote twice when the relays return the same event", async () => {
        const pollId = pollIdOf("3");
        const mine = vote(pollId, me, ["x"]);
        setPollVotesFetcher(async () => [mine]);
        voteAs(me);
        recordPollVote(mine);
        await expect(loadPollResults(target(pollId))).resolves.toMatchObject({ counts: { x: 1, y: 0 }, voters: 1 });
    });

    it("counts a newer vote of the same account from the relays instead of the kept one", async () => {
        const pollId = pollIdOf("4");
        setPollVotesFetcher(async () => [vote(pollId, me, ["y"], 2_000)]);
        voteAs(me);
        recordPollVote(vote(pollId, me, ["x"], 1_000));
        await expect(loadPollResults(target(pollId))).resolves.toMatchObject({ counts: { x: 0, y: 1 }, voters: 1 });
    });

    it("prefers the kept vote over an older vote of the same account from the relays", async () => {
        const pollId = pollIdOf("5");
        setPollVotesFetcher(async () => [vote(pollId, me, ["x"], 1_000)]);
        voteAs(me);
        recordPollVote(vote(pollId, me, ["y"], 1_001));
        await expect(loadPollResults(target(pollId))).resolves.toMatchObject({ counts: { x: 0, y: 1 }, voters: 1 });
    });

    it("keeps the own vote when the relays only have a vote of the account sent after the deadline", async () => {
        const pollId = pollIdOf("6");
        setPollVotesFetcher(async () => [vote(pollId, me, ["x"], 3_000)]);
        voteAs(me);
        recordPollVote(vote(pollId, me, ["y"], 1_000));
        await expect(loadPollResults(target(pollId, { endsAt: 2_000 })))
            .resolves.toMatchObject({ counts: { x: 0, y: 1 }, voters: 1 });
    });

    it("replaces the kept vote with a later one even in the same second", async () => {
        const pollId = pollIdOf("7");
        setPollVotesFetcher(async () => []);
        voteAs(me);
        recordPollVote(vote(pollId, me, ["x"], 1_000, { id: "0".repeat(63) + "1" }));
        recordPollVote(vote(pollId, me, ["y"], 1_000, { id: "f".repeat(64) }));
        await expect(loadPollResults(target(pollId))).resolves.toMatchObject({ counts: { x: 0, y: 1 }, voters: 1 });
    });

    it("counts kept votes of every account the same way whichever account is signed in", async () => {
        // 票数は署名者に依存しない（実際に送った投票）。「投票済み」は表示側がアカウントごとに判断する
        const pollId = pollIdOf("a");
        setPollVotesFetcher(async () => []);
        recordPollVote(vote(pollId, other, ["x"]));
        recordPollVote(vote(pollId, me, ["y"]));
        const expected = { counts: { x: 1, y: 1 }, voters: 2, votersByOption: { x: [other], y: [me] } };
        voteAs(me);
        await expect(loadPollResults(target(pollId))).resolves.toMatchObject(expected);
        setPollVoting(null);
        await expect(loadPollResults(target(pollId))).resolves.toMatchObject(expected);
        voteAs(other);
        await expect(loadPollResults(target(pollId))).resolves.toMatchObject(expected);
    });

    it("drops only the kept vote that the relays have caught up with", async () => {
        const pollId = pollIdOf("9");
        const mine = vote(pollId, me, ["x"]);
        const fetcher = vi.fn(async () => [mine]);
        setPollVotesFetcher(fetcher);
        recordPollVote(mine);
        recordPollVote(vote(pollId, other, ["y"]));
        let now = 0;
        await expect(loadPollResults(target(pollId), { now: () => now })).resolves.toMatchObject({ voters: 2 });
        // 取り直した結果に、どちらの投票も無い
        fetcher.mockImplementation(async () => []);
        now = 61_000;
        await expect(loadPollResults(target(pollId), { now: () => now }))
            .resolves.toMatchObject({ counts: { x: 0, y: 1 }, voters: 1 });
    });

    it("keeps hiding the results when a fetch fails while voting", async () => {
        const pollId = pollIdOf("b");
        const fetching = createDeferred<NostrEvent[] | null>();
        const fetcher = vi.fn(() => fetching.promise);
        setPollVotesFetcher(fetcher);
        voteAs(me);
        const loading = loadPollResults(target(pollId));
        recordPollVote(vote(pollId, me, ["x"]));
        fetching.resolve(null);
        await expect(loading).resolves.toBeNull();
        // 失敗した取得は共有せず、次の読み込みで取り直す
        fetcher.mockImplementation(async () => []);
        await expect(loadPollResults(target(pollId))).resolves.toMatchObject({ counts: { x: 1, y: 0 }, voters: 1 });
        expect(fetcher).toHaveBeenCalledTimes(2);
    });

    it("ignores events that are not poll responses", async () => {
        const pollId = pollIdOf("c");
        setPollVotesFetcher(async () => []);
        voteAs(me);
        recordPollVote(vote(pollId, me, ["x"], 1_000, { kind: 1 }));
        recordPollVote(vote(pollId, me, ["x"], 1_000, { tags: [["response", "x"]] }));
        await expect(loadPollResults(target(pollId))).resolves.toMatchObject({ voters: 0 });
    });
});

describe("tallyPollVotes with votes of the same second", () => {
    it("keeps the documented tie-break: the smaller id wins when created_at is equal", () => {
        const pollId = pollIdOf("d");
        const results = tallyPollVotes([
            vote(pollId, me, ["y"], 1_000, { id: "f".repeat(64) }),
            vote(pollId, me, ["x"], 1_000, { id: "0".repeat(63) + "1" }),
        ], target(pollId));
        expect(results.counts).toEqual({ x: 1, y: 0 });
    });
});

describe("PollPublishService.vote state (#691)", () => {
    const key = generateSecretKey();
    const owner = getPublicKey(key);
    const relay = "wss://author.example/";
    const auth: AuthState = { type: "nip07", isAuthenticated: true, pubkey: owner,
        npub: "", nprofile: "", isValid: true, isInitialized: true };

    function fixture(now = () => 2_000_000) {
        const signEvent = vi.fn(async (template: EventTemplate) => finalizeEvent(template, key));
        const publisher = {
            captureAuthorWriteRelays: vi.fn((): readonly string[] => [relay]),
            publishSignedEvent: vi.fn(async () => ({ success: true, acceptedRelays: [relay] })),
        };
        const service = new PollPublishService({ authStateStore: { value: auth }, getNip07Signer: () => ({ signEvent }),
            keyManager: new MockKeyManager("fixture", null, true), getClientTag: () => null, now, saveEvent: vi.fn() });
        return { service, signEvent, publisher };
    }
    const draft = (pollId: string, responses: string[], endsAt: number | null = null) =>
        ({ pollId, pollType: "singlechoice" as const, optionIds: ["x", "y"], responses, endsAt });

    it("makes a re-vote in the same second newer than the previous vote so the later choice is counted", async () => {
        const f = fixture();
        const pollId = pollIdOf("e");
        const first = await f.service.vote({ vote: draft(pollId, ["x"]), pollRelays: [], publisher: f.publisher, isCurrent: () => true });
        const second = await f.service.vote({ vote: draft(pollId, ["y"]), pollRelays: [], publisher: f.publisher, isCurrent: () => true });
        expect(first.event!.created_at).toBe(2_000);
        expect(second.event!.created_at).toBe(2_001);
        expect(tallyPollVotes([first.event!, second.event!], target(pollId)).counts).toEqual({ x: 0, y: 1 });
    });

    it("does not move the time of a first vote on another poll", async () => {
        const f = fixture();
        await f.service.vote({ vote: draft(pollIdOf("e"), ["x"]), pollRelays: [], publisher: f.publisher, isCurrent: () => true });
        const other = await f.service.vote({ vote: draft(pollIdOf("f"), ["x"]), pollRelays: [], publisher: f.publisher, isCurrent: () => true });
        expect(other.event!.created_at).toBe(2_000);
    });

    it("uses the current time once it is past the previous vote", async () => {
        let now = 2_000_000;
        const f = fixture(() => now);
        const pollId = pollIdOf("e");
        await f.service.vote({ vote: draft(pollId, ["x"]), pollRelays: [], publisher: f.publisher, isCurrent: () => true });
        now = 2_010_000;
        const next = await f.service.vote({ vote: draft(pollId, ["y"]), pollRelays: [], publisher: f.publisher, isCurrent: () => true });
        expect(next.event!.created_at).toBe(2_010);
    });

    it("rejects a re-vote that would have to be dated after the deadline", async () => {
        const f = fixture();
        const pollId = pollIdOf("e");
        await f.service.vote({ vote: draft(pollId, ["x"], 2_000), pollRelays: [], publisher: f.publisher, isCurrent: () => true });
        expect((await f.service.vote({ vote: draft(pollId, ["y"], 2_000), pollRelays: [], publisher: f.publisher,
            isCurrent: () => true })).error).toBe("poll_vote_invalid");
    });

    it("sends votes on different polls at the same time but still refuses a second vote on the same poll", async () => {
        const f = fixture();
        const signing = createDeferred<void>();
        f.signEvent.mockImplementationOnce(async (template) => { await signing.promise; return finalizeEvent(template, key); });
        const first = f.service.vote({ vote: draft(pollIdOf("e"), ["x"]), pollRelays: [], publisher: f.publisher, isCurrent: () => true });
        expect((await f.service.vote({ vote: draft(pollIdOf("e"), ["y"]), pollRelays: [], publisher: f.publisher,
            isCurrent: () => true })).error).toBe("poll_vote_busy");
        const otherPoll = await f.service.vote({ vote: draft(pollIdOf("f"), ["y"]), pollRelays: [], publisher: f.publisher,
            isCurrent: () => true });
        expect(otherPoll.success).toBe(true);
        signing.resolve();
        expect((await first).success).toBe(true);
        // 送信が終われば同じアンケートにまた送れる
        expect((await f.service.vote({ vote: draft(pollIdOf("e"), ["y"]), pollRelays: [], publisher: f.publisher,
            isCurrent: () => true })).success).toBe(true);
    });
});
