import { createRxBackwardReq, type RxNostr } from "rx-nostr";
import { Observable } from "rxjs";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
    loadPollResults,
    onPollResultsChange,
    recordPollVote,
    POLL_RESPONSE_KIND,
    setPollVotesFetcher,
    setPollVoting,
    tallyPollVotes,
    type PollResultsTarget,
} from "../../lib/pollResults";
import { fetchPollVotes } from "../../lib/pollResultsFetchService";
import type { NostrEvent } from "../../lib/types";

const pollId = "a".repeat(64);
let serial = 0;
function vote(pubkey: string, responses: string[], createdAt = 1_000, overrides: Partial<NostrEvent> = {}): NostrEvent {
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

const single: PollResultsTarget = { pollId, relays: [], endsAt: null, pollType: "singlechoice", optionIds: ["x", "y"] };

afterEach(() => {
    setPollVotesFetcher(null);
    setPollVoting(null);
});

describe("tallyPollVotes", () => {
    it("counts one latest vote per pubkey and only the first response for single choice", () => {
        expect(tallyPollVotes([
            vote("1", ["x"], 1_000),
            vote("1", ["y"], 2_000),
            vote("2", ["x", "y"]),
            vote("3", ["unknown"]),
        ], single)).toEqual({ counts: { x: 1, y: 1 }, voters: 2,
            votersByOption: { x: ["2".repeat(64)], y: ["1".repeat(64)] } });
    });

    it("lists voters of each option with the newest vote first", () => {
        expect(tallyPollVotes([vote("1", ["x"], 1_000), vote("2", ["x"], 3_000), vote("3", ["x"], 2_000)], single).votersByOption.x)
            .toEqual(["2".repeat(64), "3".repeat(64), "1".repeat(64)]);
    });

    it("counts each option once per voter for multiple choice", () => {
        expect(tallyPollVotes([vote("1", ["x", "y", "x"]), vote("2", ["y"])], { ...single, pollType: "multiplechoice" }))
            .toEqual({ counts: { x: 1, y: 2 }, voters: 2, votersByOption: { x: ["1".repeat(64)], y: ["1".repeat(64), "2".repeat(64)] } });
    });

    it("ignores votes after the deadline, for other polls and of other kinds", () => {
        expect(tallyPollVotes([
            vote("1", ["x"], 1_000),
            vote("1", ["y"], 3_000),
            vote("2", ["x"], 1_000, { tags: [["e", "b".repeat(64)], ["response", "x"]] }),
            vote("3", ["x"], 1_000, { kind: 1 }),
            vote("4", ["x"], 1_000, { pubkey: "not-a-pubkey" }),
        ], { ...single, endsAt: 2_000 })).toEqual({ counts: { x: 1, y: 0 }, voters: 1, votersByOption: { x: ["1".repeat(64)], y: [] } });
    });
});

describe("loadPollResults", () => {
    it("returns null without a registered fetcher or with an invalid poll id", async () => {
        await expect(loadPollResults(single)).resolves.toBeNull();
        setPollVotesFetcher(vi.fn(async () => []));
        await expect(loadPollResults({ ...single, pollId: "bad" })).resolves.toBeNull();
    });

    it("shares one fetch between previews of the same poll until the cache expires", async () => {
        const fetcher = vi.fn(async (_request: { pollId: string; relays: string[]; until: number | null }) => [vote("1", ["x"])]);
        setPollVotesFetcher(fetcher);
        let now = 0;
        const [first, second] = await Promise.all([
            loadPollResults(single, { now: () => now }),
            loadPollResults(single, { now: () => now }),
        ]);
        expect(first).toMatchObject({ counts: { x: 1, y: 0 }, voters: 1 });
        expect(second).toEqual(first);
        expect(fetcher).toHaveBeenCalledTimes(1);
        expect(fetcher.mock.calls[0]![0]).toEqual({ pollId, relays: [], until: null });
        now = 61_000;
        await loadPollResults(single, { now: () => now });
        expect(fetcher).toHaveBeenCalledTimes(2);
    });

    it("retries after a failed fetch and drops the cache when the connection changes", async () => {
        const failing = vi.fn(async () => null);
        setPollVotesFetcher(failing);
        await expect(loadPollResults(single)).resolves.toBeNull();
        await expect(loadPollResults(single)).resolves.toBeNull();
        expect(failing).toHaveBeenCalledTimes(2);
        const next = vi.fn(async () => [vote("1", ["y"])]);
        setPollVotesFetcher(next);
        await expect(loadPollResults(single)).resolves.toMatchObject({ counts: { x: 0, y: 1 }, voters: 1 });
    });

    it("notifies listeners only when the fetcher actually changes", () => {
        const listener = vi.fn();
        const stop = onPollResultsChange(listener);
        const fetcher = vi.fn(async () => []);
        setPollVotesFetcher(fetcher);
        setPollVotesFetcher(fetcher);
        setPollVotesFetcher(null);
        stop();
        setPollVotesFetcher(fetcher);
        expect(listener).toHaveBeenCalledTimes(2);
    });

    it("adds a recorded own vote to the shared results and notifies", async () => {
        const fetcher = vi.fn(async () => [vote("1", ["x"])]);
        setPollVotesFetcher(fetcher);
        // 保持した自分の投票は、いま投票できるアカウントのものだけ集計に重ねる
        setPollVoting({ pubkey: "2".repeat(64), submit: vi.fn() });
        await loadPollResults(single);
        const listener = vi.fn();
        const stop = onPollResultsChange(listener);
        recordPollVote(vote("2", ["y"]));
        stop();
        expect(listener).toHaveBeenCalledTimes(1);
        await expect(loadPollResults(single)).resolves.toMatchObject({ counts: { x: 1, y: 1 }, voters: 2 });
        expect(fetcher).toHaveBeenCalledTimes(1);
    });

    it("returns null to an aborted caller", async () => {
        setPollVotesFetcher(vi.fn(async () => [vote("1", ["x"])]));
        const controller = new AbortController();
        const loading = loadPollResults(single, { signal: controller.signal });
        controller.abort();
        await expect(loading).resolves.toBeNull();
    });
});

describe("fetchPollVotes", () => {
    function createRx(events: NostrEvent[], use = vi.fn()) {
        use.mockImplementation((req: ReturnType<typeof createRxBackwardReq>) => new Observable((subscriber) => {
            const sub = req.getReqPacketObservable().subscribe({
                next: () => {
                    for (const event of events) subscriber.next({ event, from: "wss://relay.example.com" });
                },
                complete: () => subscriber.complete(),
            });
            return () => sub.unsubscribe();
        }));
        return { rx: { use } as unknown as RxNostr, use };
    }

    it("asks the poll relays for kind 1018 replies to the poll until the deadline", async () => {
        const replies = [vote("1", ["x"]), vote("2", ["y"])];
        const { rx, use } = createRx([...replies, replies[0]!, vote("3", ["x"], 1_000, { kind: 1 })]);
        let emit: ReturnType<typeof vi.spyOn> | undefined;
        const createReq = vi.fn(() => {
            const req = createRxBackwardReq();
            emit = vi.spyOn(req, "emit");
            return req;
        }) as unknown as typeof createRxBackwardReq;
        const result = await fetchPollVotes(rx, { pollId, relays: ["wss://relay.example.com", "javascript:x"], until: 2_000 },
            { createRxBackwardReqFn: createReq });
        expect(result).toEqual(replies);
        expect(use.mock.calls[0]![1]).toEqual({ on: { relays: ["wss://relay.example.com/"] } });
        expect(emit).toHaveBeenCalledWith({ kinds: [POLL_RESPONSE_KIND], "#e": [pollId], limit: 500, until: 2_000 });
    });

    it("resolves null when aborted", async () => {
        const controller = new AbortController();
        controller.abort();
        const { rx, use } = createRx([]);
        await expect(fetchPollVotes(rx, { pollId, relays: [], until: null }, { signal: controller.signal })).resolves.toBeNull();
        expect(use).not.toHaveBeenCalled();
    });
});
