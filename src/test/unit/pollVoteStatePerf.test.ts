import { cleanup, render } from "@testing-library/svelte";
import { tick } from "svelte";
import { finalizeEvent, generateSecretKey, getPublicKey, type EventTemplate } from "nostr-tools";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../../i18n";
import { locale, waitLocale } from "svelte-i18n";
import PollSummary from "../../components/PollSummary.svelte";
import { subscribePollDeadline } from "../../lib/pollDeadlineClock";
import {
    loadPollResults,
    POLL_RESPONSE_KIND,
    recordPollVote,
    setPollVotesFetcher,
    setPollVoting,
    type PollResultsTarget,
} from "../../lib/pollResults";
import { PollPublishService } from "../../lib/pollPublishService";
import { MockKeyManager } from "../helpers";
import type { AuthState, NostrEvent } from "../../lib/types";

describe("Poll vote state Step 2 optimizations (#691)", () => {
    beforeEach(async () => {
        locale.set("ja");
        await waitLocale("ja");
    });

    afterEach(() => {
        cleanup();
        vi.useRealTimers();
        vi.restoreAllMocks();
        setPollVotesFetcher(null);
        setPollVoting(null);
    });

    it("shares a single setTimeout and reuses Intl.DateTimeFormat across N=50 active PollSummary instances", async () => {
        const start = new Date("2026-12-15T00:00:00Z").getTime();
        vi.useFakeTimers({ shouldAdvanceTime: true, toFake: ["setTimeout", "clearTimeout", "Date"] });
        vi.setSystemTime(start);

        const setTimeoutSpy = vi.spyOn(globalThis, "setTimeout");
        const OrigDateTimeFormat = Intl.DateTimeFormat;
        let dtfCount = 0;
        vi.spyOn(Intl, "DateTimeFormat").mockImplementation(function (
            this: unknown,
            ...args: ConstructorParameters<typeof Intl.DateTimeFormat>
        ) {
            dtfCount += 1;
            return new OrigDateTimeFormat(...args);
        } as unknown as typeof Intl.DateTimeFormat);

        const N = 50;
        const viewContainers: HTMLElement[] = [];
        for (let i = 0; i < N; i++) {
            const view = render(PollSummary, {
                poll: {
                    question: `Q${i}`,
                    options: [{ id: "a", label: "A" }, { id: "b", label: "B" }],
                    pollType: "singlechoice",
                    endsAt: Math.floor(start / 1000) + 10 + i,
                },
                pollId: null,
            });
            viewContainers.push(view.container);
        }
        await tick();

        const activeTimersMounted = vi.getTimerCount();
        const setTimeoutCallsMount = setTimeoutSpy.mock.calls.length;
        const dtfCallsMount = dtfCount;

        expect(activeTimersMounted).toBe(1);
        expect(setTimeoutCallsMount).toBe(1);
        expect(dtfCallsMount).toBeLessThanOrEqual(1);

        // 先頭の 10 件（+10s〜+19s）だけ締め切りを迎える
        await vi.advanceTimersByTimeAsync(19_000);
        await tick();

        const endedAfter19s = viewContainers.filter((c) => c.textContent?.includes("に終了")).length;
        expect(endedAfter19s).toBe(10);
        expect(vi.getTimerCount()).toBe(1);

        // 残り 40 件の締め切り（最大 +59s）を過ぎたらタイマーは 0 本になる
        await vi.advanceTimersByTimeAsync(41_000);
        await tick();

        const endedAfter60s = viewContainers.filter((c) => c.textContent?.includes("に終了")).length;
        const dtfCallsAfterDeadline = dtfCount;
        const activeTimersAfterDeadline = vi.getTimerCount();

        expect(endedAfter60s).toBe(50);
        expect(activeTimersAfterDeadline).toBe(0);
        expect(dtfCallsAfterDeadline).toBe(dtfCallsMount);
    });

    it("handles >MAX_TIMEOUT_MS deadlines and unmounting the earliest listener cleanly", async () => {
        const start = new Date("2026-12-15T00:00:00Z").getTime();
        vi.useFakeTimers({ shouldAdvanceTime: true, toFake: ["setTimeout", "clearTimeout", "Date"] });
        vi.setSystemTime(start);

        const farReached = vi.fn();
        const stopFar = subscribePollDeadline(start + 30 * 86_400_000, farReached);
        expect(vi.getTimerCount()).toBe(1);

        await vi.advanceTimersByTimeAsync(2_147_483_647);
        expect(farReached).not.toHaveBeenCalled();
        expect(vi.getTimerCount()).toBe(1);

        await vi.advanceTimersByTimeAsync(30 * 86_400_000 - 2_147_483_647);
        expect(farReached).toHaveBeenCalledTimes(1);
        expect(vi.getTimerCount()).toBe(0);
        stopFar();

        const early = vi.fn();
        const late = vi.fn();
        const stopLate = subscribePollDeadline(Date.now() + 30_000, late);
        const stopEarly = subscribePollDeadline(Date.now() + 10_000, early);
        expect(vi.getTimerCount()).toBe(1);

        stopEarly();
        await vi.advanceTimersByTimeAsync(10_000);
        expect(early).not.toHaveBeenCalled();
        expect(late).not.toHaveBeenCalled();
        expect(vi.getTimerCount()).toBe(1);

        await vi.advanceTimersByTimeAsync(20_000);
        expect(late).toHaveBeenCalledTimes(1);
        expect(vi.getTimerCount()).toBe(0);
        stopLate();
    });

    it("merges ownVote in a single pass with zero array copy in loadPollResults", async () => {
        const pollId = "a1".repeat(32);
        const me = "b1".repeat(32);
        const events: NostrEvent[] = Array.from({ length: 500 }, (_, i) => ({
            id: (i + 1).toString(16).padStart(64, "0"),
            pubkey: (i + 1000).toString(16).padStart(64, "0"),
            kind: POLL_RESPONSE_KIND,
            created_at: 1_000,
            content: "",
            tags: [["e", pollId], ["response", i % 2 === 0 ? "x" : "y"]],
            sig: "f".repeat(128),
        }));

        let elementGets = 0;
        let iteratorCalls = 0;
        const proxiedEvents = new Proxy(events, {
            get(target, prop, receiver) {
                if (prop === Symbol.iterator) {
                    iteratorCalls += 1;
                } else if (typeof prop === "string" && /^\d+$/.test(prop)) {
                    elementGets += 1;
                }
                return Reflect.get(target, prop, receiver);
            },
        });

        setPollVotesFetcher(async () => proxiedEvents);
        setPollVoting({ pubkey: me, submit: vi.fn() });
        recordPollVote({
            id: "f".repeat(64),
            pubkey: me,
            kind: POLL_RESPONSE_KIND,
            created_at: 1_001,
            content: "",
            tags: [["e", pollId], ["response", "x"]],
            sig: "f".repeat(128),
        });

        const target: PollResultsTarget = {
            pollId,
            relays: [],
            endsAt: null,
            pollType: "singlechoice",
            optionIds: ["x", "y"],
        };

        elementGets = 0;
        iteratorCalls = 0;
        const results = await loadPollResults(target, { now: () => 0 });
        expect(results?.voters).toBe(501);
        const singleCallElementGets = elementGets;
        const singleCallIteratorCalls = iteratorCalls;

        // 以前: some(500) + [...events, own](500) = 1000 回アクセス。最適化後: 単一走査 500 回・コピーなし
        expect(singleCallElementGets).toBe(500);
        expect(singleCallIteratorCalls).toBe(1);

        // リレー結果が ownVote を上書きする場合も単一走査で完結し、保持していた ownVote は削除される
        const lastEvent = events[499]!;
        recordPollVote({
            ...lastEvent,
            id: "0".repeat(64),
            created_at: lastEvent.created_at - 1,
        });
        setPollVoting({ pubkey: lastEvent.pubkey, submit: vi.fn() });
        elementGets = 0;
        iteratorCalls = 0;
        const supersededResults = await loadPollResults(target, { now: () => 0 });
        // 票数は署名者に依存しない: me の保持した投票は残り、lastEvent の保持した投票だけがリレーの新しい回答で外れる
        expect(supersededResults?.voters).toBe(501);
        expect(elementGets).toBe(500);
        expect(iteratorCalls).toBe(1);

        // 外れた保持は空リレー再取得（TTL 後）でも戻らず、外れていない me の保持だけが残る
        setPollVotesFetcher(async () => []);
        const afterEvict = await loadPollResults(target, { now: () => 61_000 });
        expect(afterEvict?.voters).toBe(1);
        expect(afterEvict?.votersByOption.x).toEqual([me]);

        // 非プロキシ配列での 200 回連続集計も正常完了することを確認
        setPollVotesFetcher(async () => events);
        setPollVoting({ pubkey: me, submit: vi.fn() });
        recordPollVote({
            id: "f".repeat(64),
            pubkey: me,
            kind: POLL_RESPONSE_KIND,
            created_at: 1_001,
            content: "",
            tags: [["e", pollId], ["response", "x"]],
            sig: "f".repeat(128),
        });
        const plainResult = await loadPollResults(target, { now: () => 122_000 });
        expect(plainResult?.voters).toBe(501);
    });

    it("bounds ownVotes and PollPublishService.lastVoteCreatedAt under high poll volume (LRU)", async () => {
        const me = "c1".repeat(32);
        const fetcher = vi.fn(async () => []);
        setPollVotesFetcher(fetcher);
        setPollVoting({ pubkey: me, submit: vi.fn() });

        const pollIdAt = (index: number) => `c1${index.toString(16).padStart(62, "0")}`;

        for (let i = 0; i < 300; i++) {
            recordPollVote({
                id: (i + 1).toString(16).padStart(64, "0"),
                pubkey: me,
                kind: POLL_RESPONSE_KIND,
                created_at: 1_000,
                content: "",
                tags: [["e", pollIdAt(i)], ["response", "x"]],
                sig: "f".repeat(128),
            });
        }

        const oldestOwnVote = await loadPollResults({
            pollId: pollIdAt(0),
            relays: [],
            endsAt: null,
            pollType: "singlechoice",
            optionIds: ["x", "y"],
        });
        const newestOwnVote = await loadPollResults({
            pollId: pollIdAt(299),
            relays: [],
            endsAt: null,
            pollType: "singlechoice",
            optionIds: ["x", "y"],
        });
        expect(oldestOwnVote?.voters).toBe(0);
        expect(newestOwnVote?.voters).toBe(1);

        const key = generateSecretKey();
        const owner = getPublicKey(key);
        const auth: AuthState = {
            type: "nip07",
            isAuthenticated: true,
            pubkey: owner,
            npub: "",
            nprofile: "",
            isValid: true,
            isInitialized: true,
        };
        const signEvent = vi.fn(async (template: EventTemplate) => finalizeEvent(template, key));
        const publisher = {
            captureAuthorWriteRelays: vi.fn((): readonly string[] => ["wss://author.example/"]),
            publishSignedEvent: vi.fn(async () => ({ success: true, acceptedRelays: ["wss://author.example/"] })),
        };
        const service = new PollPublishService({
            authStateStore: { value: auth },
            getNip07Signer: () => ({ signEvent }),
            keyManager: new MockKeyManager("fixture", null, true),
            getClientTag: () => null,
            now: () => 2_000_000,
            saveEvent: vi.fn(),
        });

        for (let i = 0; i < 300; i++) {
            await service.vote({
                vote: { pollId: pollIdAt(i), pollType: "singlechoice", optionIds: ["x", "y"], responses: ["x"], endsAt: null },
                pollRelays: [],
                publisher,
                isCurrent: () => true,
            });
        }

        const revoteOldest = await service.vote({
            vote: { pollId: pollIdAt(0), pollType: "singlechoice", optionIds: ["x", "y"], responses: ["y"], endsAt: null },
            pollRelays: [],
            publisher,
            isCurrent: () => true,
        });
        const revoteNewest = await service.vote({
            vote: { pollId: pollIdAt(299), pollType: "singlechoice", optionIds: ["x", "y"], responses: ["y"], endsAt: null },
            pollRelays: [],
            publisher,
            isCurrent: () => true,
        });

        expect(revoteOldest.event?.created_at).toBe(2_000);
        expect(revoteNewest.event?.created_at).toBe(2_001);
    });
});
