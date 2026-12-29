import { afterEach, describe, expect, it, vi } from "vitest";
import { getEventHash } from "nostr-tools";
import { createRxNostr, type RxNostr } from "rx-nostr";
import {
    buildPostHistoryOlderReactionsKey,
    POST_HISTORY_RELATED_REACTION_OLDER_PAGE_LIMIT,
    PostHistoryVisibleRangeChildInteractionRepairService,
} from "../../lib/postHistoryVisibleRangeChildInteractionRepairService";
import type { NostrEvent } from "../../lib/types";

type Filter = { kinds: number[]; "#e": string[]; limit: number; until?: number };
type Relay = {
    events: NostrEvent[];
    /** Result limit below the requested one. */
    cap?: number;
    ignoresUntil?: boolean;
    /** Applies the limit to each requested kind instead of to the whole answer. */
    limitsEachKind?: boolean;
    /** Sends CLOSED instead of an answer to requests for older pages. */
    refusesOlderPages?: boolean;
    /** Sends this many requests CLOSED before it answers. */
    closesFirst?: number;
    /** Sends EOSE in a later task so event verification settles first, like a real socket. */
    deferEose?: boolean;
};

const TARGET = "a".repeat(64);
const RELAY_A = "wss://a.example/";
const RELAY_B = "wss://b.example/";
const AUTHOR = "b".repeat(64);
const relays = new Map<string, Relay>();
const requests: Array<{ relayUrl: string; filter: Filter }> = [];
const runtimes = new Set<RxNostr>();
let onRequest: ((requestCount: number) => void) | undefined;

/** Answers REQs like a relay: newest first, `until` inclusive, cut at the limit. */
class RelaySocket {
    readyState = 0;
    private listeners = new Map<string, Set<(event?: unknown) => void>>();
    private readonly relayUrl: string;
    private readonly timers = new Set<ReturnType<typeof setTimeout>>();
    constructor(url: string) {
        this.relayUrl = new URL(url).href;
        queueMicrotask(() => { this.readyState = 1; this.dispatch("open"); });
    }
    addEventListener(type: string, callback: (event?: unknown) => void) {
        const callbacks = this.listeners.get(type) ?? new Set();
        callbacks.add(callback);
        this.listeners.set(type, callbacks);
    }
    removeEventListener(type: string, callback: (event?: unknown) => void) { this.listeners.get(type)?.delete(callback); }
    send(data: string) {
        const [type, subId, filter] = JSON.parse(data) as [string, string, Filter];
        if (type !== "REQ") return;
        requests.push({ relayUrl: this.relayUrl, filter });
        onRequest?.(requests.length);
        queueMicrotask(() => {
            const relay = relays.get(this.relayUrl) ?? { events: [] };
            if ((relay.refusesOlderPages && filter.until !== undefined) || (relay.closesFirst ?? 0) > 0) {
                if (relay.closesFirst) relay.closesFirst -= 1;
                this.receive(["CLOSED", subId, "rate-limited: fixture"]);
                return;
            }
            relay.events
                .filter((event) => filter.kinds.includes(event.kind)
                    && event.tags.some((tag) => tag[0] === "e" && filter["#e"].includes(tag[1]))
                    && (relay.ignoresUntil || filter.until === undefined || event.created_at <= filter.until))
                .sort((left, right) => right.created_at - left.created_at || left.id.localeCompare(right.id))
                .filter((event, index, events) => (relay.limitsEachKind
                    ? events.slice(0, index).filter(({ kind }) => kind === event.kind).length
                    : index) < Math.min(filter.limit, relay.cap ?? Infinity))
                .forEach((event) => this.receive(["EVENT", subId, event]));
            if (relay.deferEose) {
                const timer = setTimeout(() => {
                    this.timers.delete(timer);
                    if (this.readyState === 1) this.receive(["EOSE", subId]);
                }, 0);
                this.timers.add(timer);
            } else {
                this.receive(["EOSE", subId]);
            }
        });
    }
    close() {
        this.timers.forEach((timer) => clearTimeout(timer));
        this.timers.clear();
        this.readyState = 3;
        this.dispatch("close", { type: "close", code: 1000, reason: "" });
    }
    private receive(message: unknown[]) { this.dispatch("message", { type: "message", data: JSON.stringify(message) }); }
    private dispatch(type: string, event?: unknown) { this.listeners.get(type)?.forEach((callback) => callback(event)); }
}

function createReactions(count: number, createdAt: (index: number) => number = (index) => 1_000_000 + index): NostrEvent[] {
    return Array.from({ length: count }, (_, index) => {
        const event = {
            pubkey: (index + 1).toString(16).padStart(64, "0"),
            kind: 7,
            content: "+",
            tags: [["e", TARGET]],
            created_at: createdAt(index),
        };
        return { ...event, id: getEventHash(event), sig: "f".repeat(128) };
    });
}

function createHarness(options: { olderPages?: boolean; hints?: string[]; getKnownRelayMaxLimit?: (url: string) => number | undefined } = {}) {
    const rxNostr = createRxNostr({
        verifier: async () => true, skipFetchNip11: true, retry: { strategy: "off" }, websocketCtor: RelaySocket as never,
    });
    runtimes.add(rxNostr);
    const saved = new Map<string, Set<string>>();
    const upsertChildInteractions = vi.fn(async ({ events }: { events: Array<{ event: NostrEvent; relayUrls?: string[] }> }) => {
        let insertedCount = 0;
        for (const { event, relayUrls } of events) {
            if (!saved.has(event.id)) { saved.set(event.id, new Set()); insertedCount += 1; }
            relayUrls?.forEach((url) => saved.get(event.id)!.add(url));
        }
        return { insertedCount, updatedCount: 0, unchangedCount: events.length - insertedCount, ignoredCount: 0 };
    });
    const service = new PostHistoryVisibleRangeChildInteractionRepairService({
        childInteractionsRepository: { upsertChildInteractions } as never,
        getKnownRelayMaxLimit: options.getKnownRelayMaxLimit ?? (() => undefined),
        // Only the pause before a retry is shortened.
        setTimeoutFn: (fn, ms) => setTimeout(fn, ms === 500 ? 0 : ms),
    });
    const completedKeys = new Set<string>();
    const onSaved = vi.fn();
    const start = () => service.repairRelatedCardReactions(rxNostr, {
        targets: [{ eventId: TARGET, targetAuthorPubkey: AUTHOR, relayHints: options.hints ?? [] }],
        relayConfig: { [RELAY_A]: { read: true, write: true } },
        ...(options.olderPages === false ? {} : { olderPages: { completedKeys, onSaved } }),
    });
    return { start, saved, completedKeys, onSaved, upsertChildInteractions };
}

afterEach(() => {
    runtimes.forEach((runtime) => runtime.dispose());
    runtimes.clear();
    relays.clear();
    requests.length = 0;
    onRequest = undefined;
});

describe("related reactions cut at a relay's result limit", () => {
    it("sends an ordinary post the same single request with and without older pages", async () => {
        relays.set(RELAY_A, { events: createReactions(249) });
        const plain = createHarness({ olderPages: false });
        await expect(plain.start().promise).resolves.toMatchObject({ status: "success" });
        const plainRequests = requests.splice(0);

        const paged = createHarness();
        await expect(paged.start().promise).resolves.toMatchObject({ status: "success" });

        expect(plainRequests).toEqual([{ relayUrl: RELAY_A, filter: { kinds: [7, 9735], "#e": [TARGET], limit: 250 } }]);
        expect(requests).toEqual(plainRequests);
        expect(paged.saved.size).toBe(249);
        expect(paged.onSaved).not.toHaveBeenCalled();
    });

    it("counts every reaction across relays that hold different ones", async () => {
        const reactions = createReactions(1327);
        relays.set(RELAY_A, { events: reactions.slice(0, 1100) });
        relays.set(RELAY_B, { events: reactions.slice(300) });
        const harness = createHarness({ hints: [RELAY_B] });

        await expect(harness.start().promise).resolves.toMatchObject({ status: "success" });

        expect(harness.saved.size).toBe(1327);
        expect(harness.saved.get(reactions[500].id)).toEqual(new Set([RELAY_A, RELAY_B]));
        // The first answer is shown before the older pages arrive.
        expect(harness.onSaved.mock.calls.length).toBeGreaterThan(1);
        // One write for the first answer and one per relay, not one per page.
        expect(harness.upsertChildInteractions).toHaveBeenCalledTimes(3);
        expect(harness.completedKeys).toEqual(new Set([RELAY_A, RELAY_B].map((url) =>
            buildPostHistoryOlderReactionsKey(TARGET, url))));
    });

    it.each([true, false])("loses no reactions between the first page and an old zap receipt (limit for each kind: %s)", async (limitsEachKind) => {
        const [zap] = createReactions(1, () => 1_000_200);
        relays.set(RELAY_A, { events: [...createReactions(1327), { ...zap, id: "9".repeat(64), kind: 9735 }], limitsEachKind });
        const harness = createHarness();

        await expect(harness.start().promise).resolves.toMatchObject({ status: "success" });

        expect(harness.saved.size).toBe(1327);
        expect(requests.slice(1).every(({ filter }) => filter.kinds.join() === "7")).toBe(true);
    });

    it("reads the reactions behind a first page of zap receipts", async () => {
        const zaps = createReactions(250, (index) => 2_000_000 + index)
            .map((event) => ({ ...event, id: event.id.replace(/^./, "g"), kind: 9735 }));
        relays.set(RELAY_A, { events: [...createReactions(600), ...zaps] });
        const harness = createHarness();

        await expect(harness.start().promise).resolves.toMatchObject({ status: "success" });

        expect(harness.saved.size).toBe(600);
    });

    it("asks a relay again that failed its first request", async () => {
        const reactions = createReactions(900);
        relays.set(RELAY_A, { events: reactions.slice(0, 500) });
        relays.set(RELAY_B, { events: reactions.slice(400), closesFirst: 1 });
        const harness = createHarness({ hints: [RELAY_B] });

        await harness.start().promise;

        expect(harness.saved.size).toBe(900);
    });

    it("continues where it was when a relay fails between pages", async () => {
        const relay: Relay = { events: createReactions(1000) };
        relays.set(RELAY_A, relay);
        const harness = createHarness();
        onRequest = (requestCount) => { if (requestCount === 3) relay.closesFirst = 2; };

        await expect(harness.start().promise).resolves.toMatchObject({ status: "success" });

        expect(harness.saved.size).toBe(1000);
    });

    it("keeps the existing behavior for callers that do not ask for older pages", async () => {
        relays.set(RELAY_A, { events: createReactions(600) });
        const harness = createHarness({ olderPages: false });

        await expect(harness.start().promise).resolves.toMatchObject({ status: "partial" });

        expect(requests.map(({ filter }) => filter.until)).toEqual([undefined, undefined]);
        expect(harness.saved.size).toBe(250);
    });

    it("continues a relay with a smaller limit of its own once another relay was cut", async () => {
        const reactions = createReactions(700);
        relays.set(RELAY_A, { events: reactions.slice(0, 260) });
        relays.set(RELAY_B, { events: reactions, cap: 100 });
        const harness = createHarness({ hints: [RELAY_B] });

        await harness.start().promise;

        expect(harness.saved.size).toBe(700);
    });

    it("recognizes an advertised smaller limit without another relay's help", async () => {
        relays.set(RELAY_A, { events: createReactions(320), cap: 100 });
        const harness = createHarness({ getKnownRelayMaxLimit: () => 100 });

        await expect(harness.start().promise).resolves.toMatchObject({ status: "success" });

        expect(harness.saved.size).toBe(320);
    });

    it("does not ask a relay with only a few reactions again", async () => {
        const reactions = createReactions(300);
        relays.set(RELAY_A, { events: reactions });
        relays.set(RELAY_B, { events: reactions.slice(0, 20) });

        await createHarness({ hints: [RELAY_B] }).start().promise;

        expect(requests.filter(({ relayUrl }) => relayUrl === RELAY_B)).toHaveLength(1);
    });

    it("loses nothing when a page ends in the middle of one second", async () => {
        relays.set(RELAY_A, { events: createReactions(900, (index) => 1_000_000 + Math.floor(index / 120)) });
        const harness = createHarness();

        await harness.start().promise;

        expect(harness.saved.size).toBe(900);
    });

    it("steps over a second that holds more than a whole page", async () => {
        // 400 reactions share the newest second; a relay can only ever return 250 of them.
        relays.set(RELAY_A, { events: createReactions(500, (index) => index < 100 ? 1_000 + index : 2_000) });
        const harness = createHarness();

        await expect(harness.start().promise).resolves.toMatchObject({ status: "success" });

        expect(harness.saved.size).toBe(350);
    });

    it("stops after one page at a relay that ignores until", async () => {
        relays.set(RELAY_A, { events: createReactions(600), ignoresUntil: true });
        const harness = createHarness();

        await expect(harness.start().promise).resolves.toMatchObject({ status: "success" });

        expect(requests).toHaveLength(2);
        expect(harness.saved.size).toBe(250);
    });

    it("is bounded for a post with endless reactions and does not repeat on a retry", async () => {
        relays.set(RELAY_A, { events: createReactions(3000), cap: 100 });
        const harness = createHarness({ getKnownRelayMaxLimit: () => 100 });

        await expect(harness.start().promise).resolves.toMatchObject({ status: "success" });
        expect(requests).toHaveLength(1 + POST_HISTORY_RELATED_REACTION_OLDER_PAGE_LIMIT);

        requests.length = 0;
        await harness.start().promise;
        expect(requests).toHaveLength(1);
    });

    it("reports a coverage relay that refuses older pages as partial and asks it again", async () => {
        relays.set(RELAY_A, { events: createReactions(600), refusesOlderPages: true });
        const harness = createHarness();

        await expect(harness.start().promise).resolves.toMatchObject({ status: "partial" });
        expect(harness.saved.size).toBe(250);
        expect(harness.completedKeys.size).toBe(0);

        relays.get(RELAY_A)!.refusesOlderPages = false;
        await expect(harness.start().promise).resolves.toMatchObject({ status: "success" });
        expect(harness.saved.size).toBe(600);
    });

    it("does not make the count partial when only a hinted relay refuses older pages", async () => {
        const reactions = createReactions(600);
        relays.set(RELAY_A, { events: reactions });
        relays.set(RELAY_B, { events: reactions, refusesOlderPages: true });
        const harness = createHarness({ hints: [RELAY_B] });

        await expect(harness.start().promise).resolves.toMatchObject({ status: "success" });
        expect(harness.saved.size).toBe(600);
    });

    it("stops asking and saving when cancelled between pages", async () => {
        relays.set(RELAY_A, { events: createReactions(2000) });
        const harness = createHarness();
        const task = harness.start();
        onRequest = (requestCount) => { if (requestCount === 3) task.cancel(); };

        await expect(task.promise).resolves.toMatchObject({ status: "cancelled" });
        await new Promise((resolve) => setTimeout(resolve, 20));

        expect(requests).toHaveLength(3);
        expect(harness.saved.size).toBe(250);
        expect(harness.completedKeys.size).toBe(0);
    });

    it("counts every reaction when EOSE arrives after event verification settles", async () => {
        relays.set(RELAY_A, { events: createReactions(1327), deferEose: true });
        const harness = createHarness();

        await expect(harness.start().promise).resolves.toMatchObject({ status: "success" });

        expect(harness.saved.size).toBe(1327);
        // 1 first page + 5 older pages (249 new each -> 1245 + 82) + 1 final 1-event page.
        expect(requests).toHaveLength(7);
        expect(harness.completedKeys).toEqual(new Set([buildPostHistoryOlderReactionsKey(TARGET, RELAY_A)]));
    });

    it("records EOSE for an exact-limit post when EOSE arrives after event verification settles", async () => {
        relays.set(RELAY_A, { events: createReactions(250), deferEose: true });
        const harness = createHarness();

        await expect(harness.start().promise).resolves.toMatchObject({ status: "success" });

        expect(harness.saved.size).toBe(250);
        expect(requests).toHaveLength(2);
        expect(harness.completedKeys).toEqual(new Set([buildPostHistoryOlderReactionsKey(TARGET, RELAY_A)]));
    });
});
