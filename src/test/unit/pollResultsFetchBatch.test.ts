/**
 * Issue #690（アンケート集計の表示時取得・一括取得）で変わりやすい現仕様を固定する。
 * - 集計（tallyPollVotes）は、複数のアンケートの回答を混ぜて渡しても 1 件ずつ渡したときと同じ
 * - loadPollResults の取得要求・キャッシュ（キー・TTL・同時呼び出し・中止・失敗・接続切り替え）
 * - fetchPollVotes の宛先リレー・フィルタ・時間切れ・異常系
 * - PollSummary（共通の投稿プレビュー）の読み込み
 */
import { cleanup, render, within } from "@testing-library/svelte";
import { createRxBackwardReq, type RxNostr } from "rx-nostr";
import { Observable } from "rxjs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../i18n";
import { locale, waitLocale } from "svelte-i18n";
import PostContentPreview from "../../components/PostContentPreview.svelte";
import { buildPostContentRenderModel } from "../../lib/postContentPreview";
import {
    loadPollResults,
    onPollResultsChange,
    POLL_RESPONSE_KIND,
    recordPollVote,
    setPollVotesFetcher,
    tallyPollVotes,
    type PollResultsTarget,
    type PollVotesFetcher,
} from "../../lib/pollResults";
import { fetchPollVotes } from "../../lib/pollResultsFetchService";
import type { NostrEvent } from "../../lib/types";

const pollA = "a".repeat(64);
const pollB = "b".repeat(64);
const pollC = "c".repeat(64);

let serial = 0;
function vote(poll: string, pubkey: string, responses: string[], createdAt = 1_000, overrides: Partial<NostrEvent> = {}): NostrEvent {
    serial += 1;
    return {
        id: serial.toString(16).padStart(64, "0"),
        pubkey: pubkey.repeat(64),
        kind: POLL_RESPONSE_KIND,
        created_at: createdAt,
        content: "",
        tags: [["e", poll], ...responses.map((id) => ["response", id])],
        sig: "f".repeat(128),
        ...overrides,
    };
}

function target(pollId: string, overrides: Partial<PollResultsTarget> = {}): PollResultsTarget {
    return { pollId, relays: [], endsAt: null, pollType: "singlechoice", optionIds: ["x", "y"], ...overrides };
}

type FetchRequest = Parameters<PollVotesFetcher>[0];

function deferred<T>() {
    let resolve!: (value: T) => void;
    let reject!: (error: unknown) => void;
    const promise = new Promise<T>((res, rej) => {
        resolve = res;
        reject = rej;
    });
    return { promise, resolve, reject };
}

afterEach(() => setPollVotesFetcher(null));

describe("tallyPollVotes on votes fetched for several polls at once", () => {
    it("gives every poll the same result as when its votes are fetched alone", () => {
        const aVotes = [vote(pollA, "1", ["x"], 1_000), vote(pollA, "1", ["y"], 2_000), vote(pollA, "2", ["x"])];
        const bVotes = [vote(pollB, "1", ["x", "y"]), vote(pollB, "3", ["y"]), vote(pollB, "4", ["unknown"])];
        const cVotes = [vote(pollC, "5", ["x"], 500)];
        const mixed = [...bVotes, ...aVotes, ...cVotes].sort((a, b) => a.id.localeCompare(b.id)).reverse();
        for (const [poll, alone, pollType] of [
            [pollA, aVotes, "singlechoice"],
            [pollB, bVotes, "multiplechoice"],
            [pollC, cVotes, "singlechoice"],
        ] as const) {
            const t = target(poll, { pollType });
            expect(tallyPollVotes(mixed, t)).toEqual(tallyPollVotes(alone, t));
        }
    });

    it("keeps one vote per person per poll when the same person answers several polls", () => {
        const events = [vote(pollA, "1", ["x"], 1_000), vote(pollB, "1", ["y"], 2_000)];
        expect(tallyPollVotes(events, target(pollA))).toMatchObject({ counts: { x: 1, y: 0 }, voters: 1 });
        expect(tallyPollVotes(events, target(pollB))).toMatchObject({ counts: { x: 0, y: 1 }, voters: 1 });
    });

    it("counts a vote that refers to several polls for each of them", () => {
        const both = vote(pollA, "1", ["x"], 1_000, { tags: [["e", pollA], ["e", pollB], ["response", "x"]] });
        expect(tallyPollVotes([both], target(pollA)).voters).toBe(1);
        expect(tallyPollVotes([both], target(pollB)).voters).toBe(1);
    });

    it("applies each poll's own deadline when the votes are fetched without until", () => {
        // 締め切り時刻ちょうどの回答は数え、それより後は数えない。後から変えた票は締め切り前の票に戻る
        const events = [
            vote(pollA, "1", ["x"], 1_000),
            vote(pollA, "1", ["y"], 1_001),
            vote(pollA, "2", ["y"], 1_000),
            vote(pollB, "1", ["x"], 1_000),
            vote(pollB, "1", ["y"], 5_000),
        ];
        expect(tallyPollVotes(events, target(pollA, { endsAt: 1_000 }))).toMatchObject({ counts: { x: 1, y: 1 }, voters: 2 });
        expect(tallyPollVotes(events, target(pollB, { endsAt: 10_000 }))).toMatchObject({ counts: { x: 0, y: 1 }, voters: 1 });
        expect(tallyPollVotes(events, target(pollB))).toMatchObject({ counts: { x: 0, y: 1 }, voters: 1 });
    });

    it("breaks a tie between votes of the same second by the smaller event id, whatever the order", () => {
        const small = vote(pollA, "1", ["x"], 1_000, { id: "0".repeat(63) + "1" });
        const large = vote(pollA, "1", ["y"], 1_000, { id: "0".repeat(63) + "2" });
        expect(tallyPollVotes([small, large], target(pollA)).counts).toEqual({ x: 1, y: 0 });
        expect(tallyPollVotes([large, small], target(pollA)).counts).toEqual({ x: 1, y: 0 });
    });

    it("does not let a newer invalid vote fall back to an older valid one", () => {
        // 最新の回答が未知の選択肢だけなら、その人は数えない（前の有効な票には戻らない）
        const events = [vote(pollA, "1", ["x"], 1_000), vote(pollA, "1", ["unknown"], 2_000)];
        expect(tallyPollVotes(events, target(pollA))).toMatchObject({ counts: { x: 0, y: 0 }, voters: 0 });
    });

    it("returns zero counts for no votes", () => {
        expect(tallyPollVotes([], target(pollA))).toEqual({ counts: { x: 0, y: 0 }, voters: 0, votersByOption: { x: [], y: [] } });
    });
});

describe("loadPollResults requests and cache", () => {
    it("asks for each poll with its own relays and deadline and routes the votes to it", async () => {
        const fetcher = vi.fn<PollVotesFetcher>(async (request) => [
            vote(pollA, "1", ["x"]),
            vote(pollB, "2", ["y"]),
        ].filter((event) => event.tags.some((tag) => tag[0] === "e" && tag[1] === request.pollId)));
        setPollVotesFetcher(fetcher);
        const [a, b] = await Promise.all([
            loadPollResults(target(pollA, { relays: ["wss://a.example", "javascript:x"], endsAt: 2_000 })),
            loadPollResults(target(pollB, { relays: [] })),
        ]);
        expect(a).toMatchObject({ counts: { x: 1, y: 0 }, voters: 1 });
        expect(b).toMatchObject({ counts: { x: 0, y: 1 }, voters: 1 });
        // relay タグは検証前のまま渡す（検証は取得側の fetchPollVotes が行う）
        expect(fetcher.mock.calls.map(([request]) => request)).toEqual(expect.arrayContaining([
            { pollId: pollA, relays: ["wss://a.example", "javascript:x"], until: 2_000 },
            { pollId: pollB, relays: [], until: null },
        ]));
        for (const [, signal] of fetcher.mock.calls) expect(signal).toBeInstanceOf(AbortSignal);
    });

    it("does not fetch for an invalid poll id or an already aborted caller", async () => {
        const fetcher = vi.fn(async () => []);
        setPollVotesFetcher(fetcher);
        await expect(loadPollResults(target("A".repeat(64)))).resolves.toBeNull();
        await expect(loadPollResults(target(""))).resolves.toBeNull();
        const controller = new AbortController();
        controller.abort();
        await expect(loadPollResults(target(pollA), { signal: controller.signal })).resolves.toBeNull();
        expect(fetcher).not.toHaveBeenCalled();
    });

    it("shares one in-flight fetch between concurrent callers of the same poll", async () => {
        const pending = deferred<NostrEvent[] | null>();
        const fetcher = vi.fn(() => pending.promise);
        setPollVotesFetcher(fetcher);
        const first = loadPollResults(target(pollA));
        const second = loadPollResults(target(pollA, { pollType: "multiplechoice" }));
        expect(fetcher).toHaveBeenCalledTimes(1);
        pending.resolve([vote(pollA, "1", ["x", "y"])]);
        // 同じ取得でも、呼び出しごとの回答形式で集計する
        await expect(first).resolves.toMatchObject({ counts: { x: 1, y: 0 }, voters: 1 });
        await expect(second).resolves.toMatchObject({ counts: { x: 1, y: 1 }, voters: 1 });
    });

    it("shares the fetch between previews of the same poll even when their relay hints differ", async () => {
        const fetcher = vi.fn<PollVotesFetcher>(async () => [vote(pollA, "1", ["x"])]);
        setPollVotesFetcher(fetcher);
        await loadPollResults(target(pollA, { relays: ["wss://one.example"] }));
        await loadPollResults(target(pollA, { relays: ["wss://two.example"] }));
        expect(fetcher).toHaveBeenCalledTimes(1);
        expect(fetcher.mock.calls[0]![0].relays).toEqual(["wss://one.example"]);
    });

    it("fetches separately for the same poll with a different deadline", async () => {
        const fetcher = vi.fn<PollVotesFetcher>(async () => [vote(pollA, "1", ["x"], 1_000), vote(pollA, "2", ["y"], 3_000)]);
        setPollVotesFetcher(fetcher);
        await expect(loadPollResults(target(pollA, { endsAt: 2_000 }))).resolves.toMatchObject({ voters: 1 });
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ voters: 2 });
        expect(fetcher.mock.calls.map(([request]) => request.until)).toEqual([2_000, null]);
    });

    it("keeps the cache for exactly 60 seconds", async () => {
        const fetcher = vi.fn(async () => []);
        setPollVotesFetcher(fetcher);
        let now = 1_000_000;
        await loadPollResults(target(pollA), { now: () => now });
        now += 60_000;
        await loadPollResults(target(pollA), { now: () => now });
        expect(fetcher).toHaveBeenCalledTimes(1);
        now += 1;
        await loadPollResults(target(pollA), { now: () => now });
        expect(fetcher).toHaveBeenCalledTimes(2);
    });

    it("does not stop the shared fetch when one caller aborts", async () => {
        const pending = deferred<NostrEvent[] | null>();
        let sharedSignal: AbortSignal | undefined;
        setPollVotesFetcher(vi.fn((_request: FetchRequest, signal: AbortSignal) => {
            sharedSignal = signal;
            return pending.promise;
        }));
        const controller = new AbortController();
        const aborted = loadPollResults(target(pollA), { signal: controller.signal });
        const other = loadPollResults(target(pollA));
        controller.abort();
        expect(sharedSignal?.aborted).toBe(false);
        pending.resolve([vote(pollA, "1", ["y"])]);
        await expect(aborted).resolves.toBeNull();
        await expect(other).resolves.toMatchObject({ counts: { x: 0, y: 1 }, voters: 1 });
    });

    it("treats a rejected fetch as a failure and retries it next time", async () => {
        const fetcher = vi.fn<PollVotesFetcher>()
            .mockRejectedValueOnce(new Error("relay down"))
            .mockResolvedValueOnce([vote(pollA, "1", ["x"])]);
        setPollVotesFetcher(fetcher);
        await expect(loadPollResults(target(pollA))).resolves.toBeNull();
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ voters: 1 });
        expect(fetcher).toHaveBeenCalledTimes(2);
    });

    it("shares a failure with the callers that were waiting for it, then retries", async () => {
        const pending = deferred<NostrEvent[] | null>();
        const fetcher = vi.fn<PollVotesFetcher>().mockReturnValueOnce(pending.promise).mockResolvedValue([]);
        setPollVotesFetcher(fetcher);
        const first = loadPollResults(target(pollA));
        const second = loadPollResults(target(pollA));
        pending.resolve(null);
        await expect(first).resolves.toBeNull();
        await expect(second).resolves.toBeNull();
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ voters: 0 });
        expect(fetcher).toHaveBeenCalledTimes(2);
    });

    it("treats an empty answer as a result, not a failure, and keeps it cached", async () => {
        const fetcher = vi.fn(async () => []);
        setPollVotesFetcher(fetcher);
        await expect(loadPollResults(target(pollA))).resolves.toEqual({ counts: { x: 0, y: 0 }, voters: 0, votersByOption: { x: [], y: [] } });
        await loadPollResults(target(pollA));
        expect(fetcher).toHaveBeenCalledTimes(1);
    });

    it("returns null to callers of a fetch started on a connection that has since changed", async () => {
        const pending = deferred<NostrEvent[] | null>();
        setPollVotesFetcher(vi.fn(() => pending.promise));
        const stale = loadPollResults(target(pollA));
        const next = vi.fn(async () => [vote(pollA, "1", ["x"])]);
        setPollVotesFetcher(next);
        pending.resolve([vote(pollA, "2", ["y"])]);
        await expect(stale).resolves.toBeNull();
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ counts: { x: 1, y: 0 } });
        expect(next).toHaveBeenCalledTimes(1);
    });

    it("drops the cache when the fetcher is removed and registered again", async () => {
        const fetcher = vi.fn(async () => []);
        setPollVotesFetcher(fetcher);
        await loadPollResults(target(pollA));
        setPollVotesFetcher(null);
        await expect(loadPollResults(target(pollA))).resolves.toBeNull();
        setPollVotesFetcher(fetcher);
        await loadPollResults(target(pollA));
        expect(fetcher).toHaveBeenCalledTimes(2);
    });
});

describe("recordPollVote with the shared cache", () => {
    it("adds the own vote only to the cached results of its poll, for every deadline key", async () => {
        const fetcher = vi.fn(async (request: FetchRequest) => request.pollId === pollA ? [vote(pollA, "1", ["x"])] : []);
        setPollVotesFetcher(fetcher);
        await loadPollResults(target(pollA));
        await loadPollResults(target(pollA, { endsAt: 9_999 }));
        await loadPollResults(target(pollB));
        recordPollVote(vote(pollA, "2", ["y"], 2_000));
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ counts: { x: 1, y: 1 }, voters: 2 });
        await expect(loadPollResults(target(pollA, { endsAt: 9_999 }))).resolves.toMatchObject({ counts: { x: 1, y: 1 }, voters: 2 });
        await expect(loadPollResults(target(pollB))).resolves.toMatchObject({ voters: 0 });
        expect(fetcher).toHaveBeenCalledTimes(3);
    });

    it("replaces the voter's earlier vote with the recorded one", async () => {
        setPollVotesFetcher(vi.fn(async () => [vote(pollA, "1", ["x"], 1_000)]));
        await loadPollResults(target(pollA));
        recordPollVote(vote(pollA, "1", ["y"], 2_000));
        await expect(loadPollResults(target(pollA))).resolves.toMatchObject({ counts: { x: 0, y: 1 }, voters: 1 });
    });

    it("ignores events that are not votes or refer to no poll", async () => {
        const listener = vi.fn();
        const stop = onPollResultsChange(listener);
        recordPollVote(vote(pollA, "1", ["x"], 1_000, { kind: 1 }));
        recordPollVote(vote(pollA, "1", ["x"], 1_000, { tags: [["response", "x"]] }));
        stop();
        expect(listener).not.toHaveBeenCalled();
    });
});

describe("fetchPollVotes relays, filter and failures", () => {
    interface RxOptions {
        events?: NostrEvent[];
        complete?: boolean;
        error?: unknown;
        defaultRelays?: Record<string, { url: string; read: boolean; write: boolean }>;
    }
    function createRx({ events = [], complete = true, error, defaultRelays }: RxOptions = {}) {
        const unsubscribed = vi.fn();
        const use = vi.fn((req: ReturnType<typeof createRxBackwardReq>, _options?: unknown) => new Observable((subscriber) => {
            const sub = req.getReqPacketObservable().subscribe({
                next: () => {
                    for (const event of events) subscriber.next({ event, from: "wss://relay.example.com/" });
                    if (error !== undefined) subscriber.error(error);
                },
                complete: () => {
                    if (complete && error === undefined) subscriber.complete();
                },
            });
            return () => {
                unsubscribed();
                sub.unsubscribe();
            };
        }));
        const rx = { use, ...(defaultRelays ? { getDefaultRelays: () => defaultRelays } : {}) } as unknown as RxNostr;
        return { rx, use, unsubscribed };
    }
    function spyReq() {
        const emitted: unknown[] = [];
        const createReq = vi.fn(() => {
            const req = createRxBackwardReq();
            const emit = req.emit.bind(req);
            vi.spyOn(req, "emit").mockImplementation((filter) => {
                emitted.push(filter);
                return emit(filter);
            });
            return req;
        }) as unknown as typeof createRxBackwardReq;
        return { createReq, emitted };
    }

    it("sends one REQ per poll with limit 500 and without until when there is no deadline", async () => {
        const { rx, use } = createRx();
        const { createReq, emitted } = spyReq();
        await expect(fetchPollVotes(rx, { pollId: pollA, relays: [], until: null }, { createRxBackwardReqFn: createReq }))
            .resolves.toEqual([]);
        expect(createReq).toHaveBeenCalledTimes(1);
        expect(use).toHaveBeenCalledTimes(1);
        expect(emitted).toEqual([{ kinds: [POLL_RESPONSE_KIND], "#e": [pollA], limit: 500 }]);
    });

    it("uses only the default read relays when the poll has no valid relay tag", async () => {
        const { rx, use } = createRx({ defaultRelays: {
            "wss://read.example/": { url: "wss://read.example/", read: true, write: false },
            "wss://write.example/": { url: "wss://write.example/", read: false, write: true },
        } });
        await fetchPollVotes(rx, { pollId: pollA, relays: ["http://not-a-relay.example", "javascript:x"], until: null });
        expect(use.mock.calls[0]![1]).toEqual({ on: { relays: ["wss://read.example/"] } });
    });

    it("adds up to three sanitized poll relays to the default read relays", async () => {
        const { rx, use } = createRx({ defaultRelays: {
            "wss://read.example/": { url: "wss://read.example/", read: true, write: true },
        } });
        await fetchPollVotes(rx, { pollId: pollA, until: null, relays: [
            "wss://one.example", "wss://one.example/", "javascript:x", "wss://two.example",
            "wss://three.example", "wss://four.example", "wss://read.example",
        ] });
        expect(use.mock.calls[0]![1]).toEqual({ on: { relays: [
            "wss://one.example/", "wss://two.example/", "wss://three.example/", "wss://read.example/",
        ] } });
    });

    it("keeps only kind 1018 replies to this poll and drops duplicates delivered by several relays", async () => {
        const mine = vote(pollA, "1", ["x"]);
        const { rx } = createRx({ events: [
            mine,
            mine,
            vote(pollB, "2", ["x"]),
            vote(pollA, "3", ["x"], 1_000, { kind: 1 }),
            vote(pollA, "4", ["x"], 1_000, { tags: [["p", pollA], ["response", "x"]] }),
        ] });
        await expect(fetchPollVotes(rx, { pollId: pollA, relays: [], until: null })).resolves.toEqual([mine]);
    });

    it("returns the votes received so far when the relays do not finish in time", async () => {
        const received = vote(pollA, "1", ["x"]);
        const { rx, unsubscribed } = createRx({ events: [received], complete: false });
        await expect(fetchPollVotes(rx, { pollId: pollA, relays: [], until: null }, { timeoutMs: 20 })).resolves.toEqual([received]);
        expect(unsubscribed).toHaveBeenCalled();
    });

    it("returns an empty list when no relay answers before the timeout", async () => {
        const { rx } = createRx({ complete: false });
        await expect(fetchPollVotes(rx, { pollId: pollA, relays: [], until: null }, { timeoutMs: 20 })).resolves.toEqual([]);
    });

    it("keeps the votes received before a relay error, and fails without any", async () => {
        const received = vote(pollA, "1", ["x"]);
        const withVotes = createRx({ events: [received], error: new Error("closed") });
        await expect(fetchPollVotes(withVotes.rx, { pollId: pollA, relays: [], until: null })).resolves.toEqual([received]);
        const withoutVotes = createRx({ error: new Error("closed") });
        await expect(fetchPollVotes(withoutVotes.rx, { pollId: pollA, relays: [], until: null })).resolves.toBeNull();
    });

    it("resolves null and closes the subscription when aborted while waiting", async () => {
        const { rx, unsubscribed } = createRx({ events: [vote(pollA, "1", ["x"])], complete: false });
        const controller = new AbortController();
        const pending = fetchPollVotes(rx, { pollId: pollA, relays: [], until: null }, { signal: controller.signal, timeoutMs: 60_000 });
        await Promise.resolve();
        controller.abort();
        await expect(pending).resolves.toBeNull();
        expect(unsubscribed).toHaveBeenCalled();
    });

    it("resolves null when the request cannot be created", async () => {
        const { rx, use } = createRx();
        const createReq = vi.fn(() => {
            throw new Error("boom");
        }) as unknown as typeof createRxBackwardReq;
        await expect(fetchPollVotes(rx, { pollId: pollA, relays: [], until: null }, { createRxBackwardReqFn: createReq })).resolves.toBeNull();
        expect(use).not.toHaveBeenCalled();
    });
});

describe("PollSummary loading in the shared post preview", () => {
    beforeEach(async () => {
        locale.set("ja");
        await waitLocale("ja");
    });
    afterEach(() => cleanup());

    function pollModel(eventId: string | undefined, extraTags: string[][] = []) {
        return buildPostContentRenderModel({
            kind: 1068,
            ...(eventId ? { eventId } : {}),
            sourceContent: "どれ？",
            tags: [["option", "a1", "赤"], ["option", "b2", "青"], ...extraTags],
        });
    }

    it("does nothing without a registered fetcher (Lite)", async () => {
        const view = render(PostContentPreview, { model: pollModel(pollA) });
        await Promise.resolve();
        expect(view.queryByText(/途中経過/)).toBeNull();
        expect(view.container.querySelector(".poll-summary")).toBeTruthy();
    });

    it("does not fetch for a poll without an event id", async () => {
        const fetcher = vi.fn(async () => []);
        setPollVotesFetcher(fetcher);
        const view = render(PostContentPreview, { model: pollModel(undefined) });
        await Promise.resolve();
        expect(fetcher).not.toHaveBeenCalled();
        expect(view.queryByText(/途中経過/)).toBeNull();
    });

    it("passes the poll's relay tags and deadline to the fetcher", async () => {
        const fetcher = vi.fn(async () => []);
        setPollVotesFetcher(fetcher);
        const view = render(PostContentPreview, { model: pollModel(pollA, [["relay", "wss://poll.example"], ["endsAt", "1000"]]) });
        expect(await view.findByText("結果 0人")).toBeTruthy();
        expect(fetcher).toHaveBeenCalledWith({ pollId: pollA, relays: ["wss://poll.example"], until: 1_000 }, expect.any(AbortSignal));
    });

    it("fetches once for two previews of the same poll and shows each poll its own votes", async () => {
        const fetcher = vi.fn(async (request: FetchRequest) => request.pollId === pollA
            ? [vote(pollA, "1", ["a1"]), vote(pollA, "2", ["a1"])]
            : [vote(pollB, "3", ["b2"])]);
        setPollVotesFetcher(fetcher);
        const first = render(PostContentPreview, { model: pollModel(pollA) });
        const second = render(PostContentPreview, { model: pollModel(pollA) });
        const other = render(PostContentPreview, { model: pollModel(pollB) });
        // 複数のプレビューを同じ body に描くので、それぞれの中で探す
        expect(await within(first.container).findByText("途中経過 2人")).toBeTruthy();
        expect(await within(second.container).findByText("途中経過 2人")).toBeTruthy();
        expect(await within(other.container).findByText("途中経過 1人")).toBeTruthy();
        expect(fetcher.mock.calls.filter(([request]) => request.pollId === pollA)).toHaveLength(1);
        expect(fetcher.mock.calls.filter(([request]) => request.pollId === pollB)).toHaveLength(1);
    });

    it("keeps the shared fetch for other previews when one preview is removed while loading", async () => {
        const pending = deferred<NostrEvent[] | null>();
        const fetcher = vi.fn(() => pending.promise);
        setPollVotesFetcher(fetcher);
        const removed = render(PostContentPreview, { model: pollModel(pollC) });
        const kept = render(PostContentPreview, { model: pollModel(pollC) });
        removed.unmount();
        pending.resolve([vote(pollC, "1", ["b2"])]);
        expect(await within(kept.container).findByText("途中経過 1人")).toBeTruthy();
        expect(fetcher).toHaveBeenCalledTimes(1);
    });
});
