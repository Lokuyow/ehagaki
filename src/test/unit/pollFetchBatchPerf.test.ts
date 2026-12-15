/**
 * Step 2 (Issue #690 / PR #702) パフォーマンス最適化の検証テスト:
 * - IntersectionObserver によるビューポート進入ゲート（画面外 K 件を除外し、画面内 M 件のみ取得）
 * - 同一ティックの一括バッチ取得（fetcher 呼び出し K + M -> 1、createRxBackwardReq 生成数 M -> 1）
 * - until グループ分け、チャンク分割と limit 計算、relay タグ和集合のサニタイズ、e タグ振り分け
 * - Lite（取得関数未登録）時の no-op と、呼び出しごとの AbortSignal 分離
 */
import { cleanup, render, within } from "@testing-library/svelte";
import { createRxBackwardReq, type RxNostr } from "rx-nostr";
import { Observable } from "rxjs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../i18n";
import { locale, waitLocale } from "svelte-i18n";
import PollSummary from "../../components/PollSummary.svelte";
import PostContentPreview from "../../components/PostContentPreview.svelte";
import { buildPostContentRenderModel } from "../../lib/postContentPreview";
import {
    canLoadPollResults,
    loadPollResults,
    onPollResultsChange,
    POLL_RESPONSE_KIND,
    setPollVotesBatchFetcher,
    setPollVotesFetcher,
    type PollResultsTarget,
    type PollVotesBatchFetcher,
} from "../../lib/pollResults";
import {
    fetchPollVotesBatch,
    POLL_VOTES_BATCH_CHUNK_SIZE,
    POLL_VOTES_FETCH_LIMIT,
} from "../../lib/pollResultsFetchService";
import type { NostrEvent } from "../../lib/types";

function pollHex(index: number): string {
    return (index + 1).toString(16).padStart(64, "0");
}

let voteSerial = 0;
function makeVote(pollId: string, voterHexPrefix: string, optionId: string, createdAt = 1_000, overrides: Partial<NostrEvent> = {}): NostrEvent {
    voteSerial += 1;
    return {
        id: voteSerial.toString(16).padStart(64, "0"),
        pubkey: voterHexPrefix.repeat(64),
        kind: POLL_RESPONSE_KIND,
        created_at: createdAt,
        content: "",
        tags: [["e", pollId], ["response", optionId]],
        sig: "f".repeat(128),
        ...overrides,
    };
}

function pollModel(eventId: string, extraTags: string[][] = []) {
    return buildPostContentRenderModel({
        kind: 1068,
        eventId,
        sourceContent: `Poll ${eventId.slice(0, 6)}`,
        tags: [["option", "a1", "Yes"], ["option", "b2", "No"], ...extraTags],
    });
}

function createMockIntersectionObserver() {
    const observed = new Map<Element, IntersectionObserverCallback>();
    const instances: Array<{ root: Element | Document | null; rootMargin: string; disconnect: ReturnType<typeof vi.fn> }> = [];

    class MockIntersectionObserver implements IntersectionObserver {
        readonly root: Element | Document | null;
        readonly rootMargin: string;
        readonly scrollMargin: string = "0px";
        readonly thresholds: ReadonlyArray<number>;
        disconnect = vi.fn(() => {
            for (const [el, cb] of observed) {
                if (cb === this.callback) observed.delete(el);
            }
        });
        observe = vi.fn((el: Element) => {
            observed.set(el, this.callback);
        });
        takeRecords = vi.fn(() => []);
        unobserve = vi.fn((el: Element) => {
            observed.delete(el);
        });
        private callback: IntersectionObserverCallback;

        constructor(callback: IntersectionObserverCallback, options: IntersectionObserverInit = {}) {
            this.callback = callback;
            this.root = options.root ?? null;
            this.rootMargin = options.rootMargin ?? "0px";
            const t = options.threshold ?? 0;
            this.thresholds = Array.isArray(t) ? t : [t];
            instances.push({ root: this.root, rootMargin: this.rootMargin, disconnect: this.disconnect });
        }
    }

    function triggerIntersect(elements: Element[], isIntersecting = true) {
        const byCallback = new Map<IntersectionObserverCallback, IntersectionObserverEntry[]>();
        for (const el of elements) {
            const cb = observed.get(el);
            if (!cb) continue;
            const list = byCallback.get(cb) ?? [];
            list.push({
                target: el,
                isIntersecting,
                intersectionRatio: isIntersecting ? 1 : 0,
            } as IntersectionObserverEntry);
            byCallback.set(cb, list);
        }
        for (const [cb, entries] of byCallback) {
            cb(entries, {} as IntersectionObserver);
        }
    }

    return { MockIntersectionObserver, instances, triggerIntersect, observed };
}

function createRx(events: NostrEvent[] = [], defaultRelays?: Record<string, { url: string; read: boolean; write: boolean }>, options: { error?: unknown } = {}) {
    const emittedFilters: Array<Record<string, unknown>> = [];
    const createReq = vi.fn(() => {
        const req = createRxBackwardReq();
        const origEmit = req.emit.bind(req);
        vi.spyOn(req, "emit").mockImplementation((filter) => {
            emittedFilters.push(filter as Record<string, unknown>);
            return origEmit(filter);
        });
        return req;
    }) as unknown as typeof createRxBackwardReq;

    const use = vi.fn((req: ReturnType<typeof createRxBackwardReq>, _options?: unknown) => new Observable((subscriber) => {
        const sub = req.getReqPacketObservable().subscribe({
            next: () => {
                for (const event of events) subscriber.next({ event, from: "wss://relay.example.com/" });
                if (options.error !== undefined) subscriber.error(options.error);
            },
            complete: () => {
                if (options.error === undefined) subscriber.complete();
            },
        });
        return () => sub.unsubscribe();
    }));

    const rx = { use, ...(defaultRelays ? { getDefaultRelays: () => defaultRelays } : {}) } as unknown as RxNostr;
    return { rx, use, createReq, emittedFilters };
}

beforeEach(async () => {
    locale.set("ja");
    await waitLocale("ja");
});

afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    setPollVotesBatchFetcher(null);
    setPollVotesFetcher(null);
});

describe("PollSummary viewport gating + microtask batching", () => {
    it("defers K offscreen polls and batches M onscreen polls into 1 fetcher call (K+M -> 1) and 1 REQ", async () => {
        const io = createMockIntersectionObserver();
        vi.stubGlobal("IntersectionObserver", io.MockIntersectionObserver);

        const K = 10;
        const M = 5;
        const pollIds = Array.from({ length: K + M }, (_, i) => pollHex(i));
        const votes = pollIds.map((id, i) => makeVote(id, ((i % 9) + 1).toString(), "a1"));
        const { rx, createReq, emittedFilters } = createRx(votes);

        const batchSpy = vi.fn<PollVotesBatchFetcher>((requests, signal) =>
            fetchPollVotesBatch(rx, requests, { signal, createRxBackwardReqFn: createReq }),
        );
        setPollVotesBatchFetcher(batchSpy);

        const views = pollIds.map((id) => render(PostContentPreview, { model: pollModel(id) }));

        // Before entering viewport: 0 fetcher calls and 0 REQs even though 15 PollSummary instances mounted
        await Promise.resolve();
        await Promise.resolve();
        expect(batchSpy).not.toHaveBeenCalled();
        expect(createReq).not.toHaveBeenCalled();
        expect(io.instances.every((instance) => instance.rootMargin === "160px")).toBe(true);

        // Simulate the M=5 onscreen polls entering the viewport together
        const onscreenElements = views.slice(0, M).map((v) => v.container.querySelector(".poll-summary")!);
        io.triggerIntersect(onscreenElements, true);

        for (let i = 0; i < M; i++) {
            expect(await within(views[i]!.container).findByText("途中経過 1人")).toBeTruthy();
        }
        for (let i = M; i < K + M; i++) {
            expect(within(views[i]!.container).queryByText(/途中経過/)).toBeNull();
        }

        // K+M (15) -> 1 batch fetcher call and 1 createRxBackwardReq call for all M=5 onscreen polls
        expect(batchSpy).toHaveBeenCalledTimes(1);
        expect(batchSpy.mock.calls[0]![0].map((r) => r.pollId)).toEqual(pollIds.slice(0, M));
        expect(createReq).toHaveBeenCalledTimes(1);
        expect(emittedFilters).toEqual([
            {
                kinds: [POLL_RESPONSE_KIND],
                "#e": pollIds.slice(0, M),
                limit: M * POLL_VOTES_FETCH_LIMIT,
            },
        ]);

        // Scrolling 1 offscreen poll into view fetches only that poll
        const newlyVisible = views[M]!.container.querySelector(".poll-summary")!;
        io.triggerIntersect([newlyVisible], true);
        expect(await within(views[M]!.container).findByText("途中経過 1人")).toBeTruthy();
        expect(batchSpy).toHaveBeenCalledTimes(2);
        expect(batchSpy.mock.calls[1]![0].map((r) => r.pollId)).toEqual([pollIds[M]]);
        expect(createReq).toHaveBeenCalledTimes(2);
    });

    it("does nothing in both PostContentPreview and editor-style PollSummary when no fetcher is registered (Lite)", async () => {
        const io = createMockIntersectionObserver();
        vi.stubGlobal("IntersectionObserver", io.MockIntersectionObserver);

        expect(canLoadPollResults()).toBe(false);

        const pollId = pollHex(99);
        const previewView = render(PostContentPreview, { model: pollModel(pollId) });
        const editorCardView = render(PollSummary, {
            poll: pollModel(pollId).poll!,
            pollId,
            relays: ["wss://poll.example"],
        });

        io.triggerIntersect([
            previewView.container.querySelector(".poll-summary")!,
            editorCardView.container.querySelector(".poll-summary")!,
        ], true);
        await Promise.resolve();
        await Promise.resolve();

        expect(within(previewView.container).queryByText(/途中経過|結果|集計を読み込み中/)).toBeNull();
        expect(within(editorCardView.container).queryByText(/途中経過|結果|集計を読み込み中/)).toBeNull();
    });
});

describe("fetchPollVotesBatch grouping, chunking, relays, and fan-out", () => {
    it("groups requests by until (null vs exact timestamps) and creates 1 REQ per group", async () => {
        const a = pollHex(0);
        const b = pollHex(1);
        const c = pollHex(2);
        const d = pollHex(3);
        const { rx, createReq, emittedFilters } = createRx([
            makeVote(a, "1", "a1"),
            makeVote(b, "2", "b2"),
            makeVote(c, "3", "a1"),
            makeVote(d, "4", "b2"),
        ]);

        const result = await fetchPollVotesBatch(rx, [
            { pollId: a, relays: [], until: null },
            { pollId: b, relays: [], until: 2_000 },
            { pollId: c, relays: [], until: null },
            { pollId: d, relays: [], until: 5_000 },
        ], { createRxBackwardReqFn: createReq });

        expect(createReq).toHaveBeenCalledTimes(3);
        expect(emittedFilters).toEqual([
            { kinds: [POLL_RESPONSE_KIND], "#e": [a, c], limit: 2 * POLL_VOTES_FETCH_LIMIT },
            { kinds: [POLL_RESPONSE_KIND], "#e": [b], limit: POLL_VOTES_FETCH_LIMIT, until: 2_000 },
            { kinds: [POLL_RESPONSE_KIND], "#e": [d], limit: POLL_VOTES_FETCH_LIMIT, until: 5_000 },
        ]);
        expect(result?.get(a)).toHaveLength(1);
        expect(result?.get(b)).toHaveLength(1);
        expect(result?.get(c)).toHaveLength(1);
        expect(result?.get(d)).toHaveLength(1);
    });

    it("splits large groups into chunks so limit scales per chunk and avoids crowding out", async () => {
        const total = POLL_VOTES_BATCH_CHUNK_SIZE + 3;
        const requests = Array.from({ length: total }, (_, i) => ({
            pollId: pollHex(i),
            relays: [],
            until: null,
        }));
        const { rx, createReq, emittedFilters } = createRx();

        const result = await fetchPollVotesBatch(rx, requests, { createRxBackwardReqFn: createReq });

        expect(createReq).toHaveBeenCalledTimes(2);
        expect(emittedFilters[0]).toEqual({
            kinds: [POLL_RESPONSE_KIND],
            "#e": requests.slice(0, POLL_VOTES_BATCH_CHUNK_SIZE).map((r) => r.pollId),
            limit: POLL_VOTES_BATCH_CHUNK_SIZE * POLL_VOTES_FETCH_LIMIT,
        });
        expect(emittedFilters[1]).toEqual({
            kinds: [POLL_RESPONSE_KIND],
            "#e": requests.slice(POLL_VOTES_BATCH_CHUNK_SIZE).map((r) => r.pollId),
            limit: 3 * POLL_VOTES_FETCH_LIMIT,
        });
        for (const req of requests) {
            expect(result?.get(req.pollId)).toEqual([]);
        }
    });

    it("sanitizes each poll's relay hints up to EXTERNAL_INPUT_RELAY_LIMIT and combines their union with default read relays", async () => {
        const { rx, use } = createRx([], {
            "wss://read.example/": { url: "wss://read.example/", read: true, write: false },
            "wss://write.example/": { url: "wss://write.example/", read: false, write: true },
        });

        await fetchPollVotesBatch(rx, [
            { pollId: pollHex(0), relays: ["javascript:bad", "wss://one.example", "wss://two.example/"], until: null },
            { pollId: pollHex(1), relays: ["wss://one.example/", "wss://three.example", "wss://four.example"], until: null },
        ]);

        expect(use).toHaveBeenCalledTimes(1);
        expect(use.mock.calls[0]![1]).toEqual({
            on: {
                relays: [
                    "wss://one.example/",
                    "wss://two.example/",
                    "wss://three.example/",
                    "wss://four.example/",
                    "wss://read.example/",
                ],
            },
        });
    });

    it("deduplicates events by id and fans out multi-e-tag responses to every matching poll", async () => {
        const a = pollHex(0);
        const b = pollHex(1);
        const sharedVote = makeVote(a, "1", "a1", 1_000, {
            tags: [["e", a], ["e", b], ["response", "a1"]],
        });
        const wrongKind = makeVote(a, "2", "b2", 1_000, { kind: 1 });
        const { rx } = createRx([sharedVote, sharedVote, wrongKind]);

        const result = await fetchPollVotesBatch(rx, [
            { pollId: a, relays: [], until: null },
            { pollId: b, relays: [], until: null },
        ]);

        expect(result?.get(a)).toEqual([sharedVote]);
        expect(result?.get(b)).toEqual([sharedVote]);
    });

    it("isolates per-caller AbortSignal and fetcher generation changes during microtask batching", async () => {
        const a = pollHex(0);
        const b = pollHex(1);
        let batchSignal: AbortSignal | undefined;
        const batchFetcher = vi.fn<PollVotesBatchFetcher>(async (requests, signal) => {
            batchSignal = signal;
            return new Map(requests.map((r) => [r.pollId, [makeVote(r.pollId, "1", "a1")]]));
        });
        setPollVotesBatchFetcher(batchFetcher);

        const targetA: PollResultsTarget = { pollId: a, relays: [], endsAt: null, pollType: "singlechoice", optionIds: ["a1", "b2"] };
        const targetB: PollResultsTarget = { pollId: b, relays: [], endsAt: null, pollType: "singlechoice", optionIds: ["a1", "b2"] };

        const controller = new AbortController();
        const abortedPromise = loadPollResults(targetA, { signal: controller.signal });
        const keptPromise = loadPollResults(targetB);
        controller.abort();

        await expect(abortedPromise).resolves.toBeNull();
        await expect(keptPromise).resolves.toMatchObject({ counts: { a1: 1, b2: 0 }, voters: 1 });
        expect(batchSignal?.aborted).toBe(false);
        expect(batchFetcher).toHaveBeenCalledTimes(1);

        // Changing fetcher mid-flight invalidates pending callers
        let resolveSlow!: (v: Map<string, NostrEvent[] | null> | null) => void;
        let markStarted!: () => void;
        const started = new Promise<void>((res) => { markStarted = res; });
        setPollVotesBatchFetcher(vi.fn<PollVotesBatchFetcher>(() => {
            markStarted();
            return new Promise<Map<string, NostrEvent[] | null> | null>((res) => { resolveSlow = res; });
        }));
        const stale = loadPollResults({ ...targetA, pollId: pollHex(2) });
        await started;
        setPollVotesBatchFetcher(vi.fn(async () => new Map([[pollHex(2), []]])));
        resolveSlow(new Map([[pollHex(2), [makeVote(pollHex(2), "1", "a1")]]]));
        await expect(stale).resolves.toBeNull();

        // Changing fetcher before the batch window flushes cancels the pending batch cleanly
        const secondFetcher = vi.fn(async () => new Map<string, NostrEvent[] | null>());
        const queuedBeforeSwitch = loadPollResults({ ...targetA, pollId: pollHex(3) });
        setPollVotesBatchFetcher(secondFetcher);
        await expect(queuedBeforeSwitch).resolves.toBeNull();
        expect(secondFetcher).not.toHaveBeenCalled();
    });

    it("coalesces requests arriving across consecutive microtasks within the batch window", async () => {
        const a = pollHex(0);
        const b = pollHex(1);
        const batchFetcher = vi.fn<PollVotesBatchFetcher>(async (requests) =>
            new Map(requests.map((r) => [r.pollId, [makeVote(r.pollId, "1", "a1")]])),
        );
        setPollVotesBatchFetcher(batchFetcher);

        const targetA: PollResultsTarget = { pollId: a, relays: [], endsAt: null, pollType: "singlechoice", optionIds: ["a1", "b2"] };
        const targetB: PollResultsTarget = { pollId: b, relays: [], endsAt: null, pollType: "singlechoice", optionIds: ["a1", "b2"] };

        const p1 = loadPollResults(targetA);
        await Promise.resolve();
        const p2 = loadPollResults(targetB);

        await expect(p1).resolves.toMatchObject({ counts: { a1: 1, b2: 0 }, voters: 1 });
        await expect(p2).resolves.toMatchObject({ counts: { a1: 1, b2: 0 }, voters: 1 });
        expect(batchFetcher).toHaveBeenCalledTimes(1);
        expect(batchFetcher.mock.calls[0]![0].map((r) => r.pollId)).toEqual([a, b]);
    });
});

describe("batch loading edge cases (Step 3)", () => {
    const target = (pollId: string, endsAt: number | null = null): PollResultsTarget =>
        ({ pollId, relays: [], endsAt, pollType: "singlechoice", optionIds: ["a1", "b2"] });

    it("treats a batch fetcher that throws synchronously as a failure and retries next time", async () => {
        const fetcher = vi.fn<PollVotesBatchFetcher>()
            .mockImplementationOnce(() => {
                throw new Error("boom");
            })
            .mockImplementation(async (requests) => new Map(requests.map((r) => [r.pollId, [makeVote(r.pollId, "1", "a1")]])));
        setPollVotesBatchFetcher(fetcher);
        await expect(loadPollResults(target(pollHex(0)))).resolves.toBeNull();
        await expect(loadPollResults(target(pollHex(0)))).resolves.toMatchObject({ voters: 1 });
        expect(fetcher).toHaveBeenCalledTimes(2);
    });

    it("sends the same poll with different deadlines in separate batches so results are not mixed up", async () => {
        const poll = pollHex(0);
        const fetcher = vi.fn<PollVotesBatchFetcher>(async (requests) => new Map(requests.map((r) => [r.pollId,
            r.until === null ? [makeVote(poll, "1", "a1"), makeVote(poll, "2", "b2", 5_000)] : [makeVote(poll, "1", "a1")]])));
        setPollVotesBatchFetcher(fetcher);
        const [open, closed] = await Promise.all([loadPollResults(target(poll)), loadPollResults(target(poll, 2_000))]);
        expect(open).toMatchObject({ voters: 2 });
        expect(closed).toMatchObject({ voters: 1 });
        expect(fetcher).toHaveBeenCalledTimes(2);
        expect(fetcher.mock.calls.map(([requests]) => requests.map((r) => r.until))).toEqual([[null], [2_000]]);
    });

    it("fails only the polls missing from the batch result and retries just those", async () => {
        const fetcher = vi.fn<PollVotesBatchFetcher>()
            .mockResolvedValueOnce(new Map([[pollHex(0), []]]))
            .mockResolvedValue(new Map([[pollHex(1), []]]));
        setPollVotesBatchFetcher(fetcher);
        const [kept, missing] = await Promise.all([loadPollResults(target(pollHex(0))), loadPollResults(target(pollHex(1)))]);
        expect(kept).toMatchObject({ voters: 0 });
        expect(missing).toBeNull();
        await loadPollResults(target(pollHex(0)));
        await expect(loadPollResults(target(pollHex(1)))).resolves.toMatchObject({ voters: 0 });
        expect(fetcher.mock.calls.map(([requests]) => requests.map((r) => r.pollId))).toEqual([[pollHex(0), pollHex(1)], [pollHex(1)]]);
    });

    it("returns null to an aborted caller without waiting for the batch window", async () => {
        const fetcher = vi.fn<PollVotesBatchFetcher>(async () => new Map());
        setPollVotesBatchFetcher(fetcher);
        const controller = new AbortController();
        const pending = loadPollResults(target(pollHex(0)), { signal: controller.signal });
        controller.abort();
        await expect(pending).resolves.toBeNull();
        expect(fetcher).not.toHaveBeenCalled();
    });

    it("re-registers when the same function switches between single and batch modes", () => {
        const listener = vi.fn();
        const stop = onPollResultsChange(listener);
        const fn = vi.fn(async () => null);
        setPollVotesFetcher(fn);
        setPollVotesBatchFetcher(fn);
        setPollVotesBatchFetcher(fn);
        setPollVotesBatchFetcher(null);
        stop();
        expect(listener).toHaveBeenCalledTimes(3);
        expect(canLoadPollResults()).toBe(false);
    });

    it("keeps each poll's own relay hints when many polls are batched into one REQ", async () => {
        const requests = [0, 1, 2, 3].map((index) => ({ pollId: pollHex(index), relays: [`wss://poll${index}.example`], until: null }));
        const use = vi.fn((req: ReturnType<typeof createRxBackwardReq>, _options?: unknown) => new Observable((subscriber) => {
            const sub = req.getReqPacketObservable().subscribe({ complete: () => subscriber.complete() });
            return () => sub.unsubscribe();
        }));
        await fetchPollVotesBatch({ use } as unknown as RxNostr, requests);
        expect(use).toHaveBeenCalledTimes(1);
        expect(use.mock.calls[0]![1]).toEqual({ on: { relays: requests.map((r) => `${r.relays[0]}/`) } });
    });
});
