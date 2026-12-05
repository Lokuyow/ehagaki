import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import type { EventPacket, LazyFilter, RxNostr, RxReq } from "rx-nostr";
import { Observable } from "rxjs";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
    createOwnReplaceableEventsWatcher,
    getOwnReplaceableCheckStorageKey,
    OWN_REPLACEABLE_CHECK_INTERVAL_MS,
    OWN_REPLACEABLE_CHECK_OVERLAP_SECONDS,
    OWN_REPLACEABLE_MAX_REFRESH_ATTEMPTS,
    OWN_REPLACEABLE_RETRY_INTERVAL_MS,
    type OwnReplaceableTarget,
} from "../../lib/ownReplaceableEventsWatcher";
import type { RelayQueryPolicy } from "../../lib/relay/query";
import type { NostrEvent } from "../../lib/types";

const { transport } = vi.hoisted(() => ({ transport: vi.fn() }));
vi.mock("../../lib/relay/query", () => ({ useRelayQuery: transport }));

const key = generateSecretKey();
const owner = getPublicKey(key);
const runtime = {} as RxNostr;
const relays = ["wss://relay.example/"];
const HOUR = 60 * 60 * 1_000;

function event(kind: number, createdAt: number, signer = key): NostrEvent {
    return finalizeEvent({ kind, created_at: createdAt, tags: [], content: "" }, signer) as NostrEvent;
}

/** Serves `events` for every REQ and records the filters it was sent. */
function serve(events: NostrEvent[], eoseRelays = relays) {
    const requests: LazyFilter[][] = [];
    transport.mockImplementation((_runtime: unknown, request: RxReq, _options: unknown, policy: RelayQueryPolicy<EventPacket>) =>
        new Observable<EventPacket>(subscriber => request.getReqPacketObservable().subscribe(packet => {
            requests.push([packet.filters].flat() as LazyFilter[]);
            for (const item of events) subscriber.next({ event: item } as EventPacket);
            policy.onEnd?.({ reason: "complete", complete: eoseRelays.length > 0, eoseRelays });
            subscriber.complete();
        })));
    return requests;
}

function memoryStorage() {
    const values = new Map<string, string>();
    return {
        values,
        getItem: (name: string) => values.get(name) ?? null,
        setItem: (name: string, value: string) => { values.set(name, value); },
    };
}

function setup(targets: OwnReplaceableTarget[], startAt = 1_000 * HOUR) {
    const storage = memoryStorage();
    const clock = { now: startAt };
    const abort = new AbortController();
    const session = { active: true };
    const watcher = createOwnReplaceableEventsWatcher({
        rxNostr: runtime,
        pubkeyHex: owner,
        signal: abort.signal,
        targets,
        getRelays: () => relays,
        isActive: () => session.active,
        storage,
        now: () => clock.now,
    });
    const state = () => JSON.parse(storage.values.get(getOwnReplaceableCheckStorageKey(owner)) ?? "null");
    return { watcher, storage, clock, abort, session, state };
}

afterEach(() => vi.clearAllMocks());

describe("own replaceable events watcher", () => {
    it("asks only for events newer than the stored ones and hands the newest to its owner", async () => {
        const sec = 3_600_000;
        const refresh = vi.fn().mockResolvedValue(true);
        const follows: OwnReplaceableTarget = { id: "followList", kinds: [3], getKnownCreatedAt: async () => sec, refresh };
        const requests = serve([
            event(3, sec + 10),
            event(3, sec + 20),
            event(3, sec + 30, generateSecretKey()),
            { ...event(3, sec + 40), sig: "0".repeat(128) },
            event(0, sec + 50),
        ]);
        const { watcher, state } = setup([follows]);

        await expect(watcher.check()).resolves.toBe("checked");

        expect(requests).toEqual([[{ authors: [owner], kinds: [3], since: sec + 1 }]]);
        expect(refresh).toHaveBeenCalledTimes(1);
        expect(refresh.mock.calls[0]![0]).toMatchObject({ kind: 3, created_at: sec + 20 });
        expect(state().seen).toEqual({ followList: sec + 20 });
    });

    it("does not download a list without a baseline, then uses the last check with an overlap", async () => {
        const refresh = vi.fn().mockResolvedValue(true);
        const emoji: OwnReplaceableTarget = { id: "customEmoji", kinds: [10030, 30030], refresh };
        const requests = serve([]);
        const { watcher, clock, state } = setup([emoji]);
        const firstCheckAt = clock.now;

        await expect(watcher.check()).resolves.toBe("checked");
        expect(requests).toEqual([]);
        expect(state().checkedAt).toBe(firstCheckAt);

        clock.now += OWN_REPLACEABLE_CHECK_INTERVAL_MS;
        await expect(watcher.check()).resolves.toBe("checked");
        expect(requests).toEqual([[{
            authors: [owner],
            kinds: [10030, 30030],
            since: firstCheckAt / 1_000 - OWN_REPLACEABLE_CHECK_OVERLAP_SECONDS,
        }]]);
        expect(refresh).not.toHaveBeenCalled();
    });

    it("checks at most once per interval", async () => {
        const profile: OwnReplaceableTarget = { id: "profile", kinds: [0], getKnownCreatedAt: async () => 100, refresh: vi.fn() };
        const requests = serve([]);
        const { watcher, clock } = setup([profile]);

        await expect(watcher.check()).resolves.toBe("checked");
        clock.now += OWN_REPLACEABLE_CHECK_INTERVAL_MS - 1;
        await expect(watcher.check()).resolves.toBe("skipped");
        clock.now += 1;
        await expect(watcher.check()).resolves.toBe("checked");
        expect(requests).toHaveLength(2);
    });

    it("retries a failed update after the retry delay, even without a stored created_at", async () => {
        const refresh = vi.fn().mockResolvedValueOnce(false).mockResolvedValue(true);
        const emojiRefresh = vi.fn().mockResolvedValue(true);
        const profile: OwnReplaceableTarget = { id: "profile", kinds: [0], refresh };
        const emoji: OwnReplaceableTarget = { id: "customEmoji", kinds: [10030], refresh: emojiRefresh };
        const { watcher, clock, storage, state } = setup([profile, emoji]);
        const previousCheck = clock.now - OWN_REPLACEABLE_CHECK_INTERVAL_MS;
        storage.setItem(getOwnReplaceableCheckStorageKey(owner), JSON.stringify({ checkedAt: previousCheck, seen: {} }));
        const createdAt = previousCheck / 1_000 + 60;
        const requests = serve([event(0, createdAt), event(10030, createdAt)]);

        await expect(watcher.check()).resolves.toBe("failed");
        expect(state()).toEqual({
            checkedAt: previousCheck,
            seen: { customEmoji: createdAt },
            failures: { profile: { createdAt, count: 1 } },
        });

        clock.now += OWN_REPLACEABLE_RETRY_INTERVAL_MS;
        await expect(watcher.check()).resolves.toBe("checked");
        const since = previousCheck / 1_000 - OWN_REPLACEABLE_CHECK_OVERLAP_SECONDS;
        expect(requests[1]).toEqual([
            { authors: [owner], kinds: [0], since },
            { authors: [owner], kinds: [10030], since: createdAt + 1 },
        ]);
        expect(refresh).toHaveBeenCalledTimes(2);
        expect(emojiRefresh).toHaveBeenCalledTimes(1);
        expect(state()).toEqual({ checkedAt: clock.now, seen: { profile: createdAt, customEmoji: createdAt }, failures: {} });
    });

    it("stops retrying an event its owner can never apply", async () => {
        const refresh = vi.fn().mockResolvedValue(false);
        const profile: OwnReplaceableTarget = { id: "profile", kinds: [0], getKnownCreatedAt: async () => 100, refresh };
        const { watcher, clock, state } = setup([profile]);
        const requests = serve([event(0, 200)]);

        for (let attempt = 1; attempt < OWN_REPLACEABLE_MAX_REFRESH_ATTEMPTS; attempt += 1) {
            await expect(watcher.check()).resolves.toBe("failed");
            clock.now += OWN_REPLACEABLE_RETRY_INTERVAL_MS;
        }
        await expect(watcher.check()).resolves.toBe("checked");
        expect(state()).toMatchObject({ seen: { profile: 200 }, failures: {} });
        expect(refresh).toHaveBeenCalledTimes(OWN_REPLACEABLE_MAX_REFRESH_ATTEMPTS);

        clock.now += OWN_REPLACEABLE_CHECK_INTERVAL_MS;
        await watcher.check();
        expect(requests.at(-1)).toEqual([{ authors: [owner], kinds: [0], since: 201 }]);
    });

    it("waits for each relay separately and stops once the session was replaced", async () => {
        const target: OwnReplaceableTarget = { id: "profile", kinds: [0], getKnownCreatedAt: async () => 100, refresh: vi.fn() };
        serve([]);
        const { watcher, session, clock } = setup([target]);

        await watcher.check();
        expect(transport.mock.calls[0]![3]).not.toHaveProperty("quorum");

        clock.now += OWN_REPLACEABLE_CHECK_INTERVAL_MS;
        session.active = false;
        await expect(watcher.check()).resolves.toBe("skipped");
        expect(transport).toHaveBeenCalledTimes(1);
    });

    it("asks for the current small event when nothing is known yet", async () => {
        const refresh = vi.fn().mockResolvedValue(true);
        const relaysTarget: OwnReplaceableTarget = { id: "relays", kinds: [10002], fetchWithoutBaseline: true, refresh };
        const requests = serve([event(10002, 50)]);
        const { watcher, state } = setup([relaysTarget]);

        await expect(watcher.check()).resolves.toBe("checked");

        expect(requests).toEqual([[{ authors: [owner], kinds: [10002] }]]);
        expect(refresh.mock.calls[0]![0]).toMatchObject({ kind: 10002, created_at: 50 });
        expect(state().seen).toEqual({ relays: 50 });
    });

    it("keeps the previous baseline when no relay answered and waits before retrying", async () => {
        const refresh = vi.fn().mockResolvedValue(true);
        const relaysTarget: OwnReplaceableTarget = { id: "relays", kinds: [10002], getKnownCreatedAt: async () => 100, refresh };
        const requests = serve([event(10002, 200)], []);
        const { watcher, clock, storage } = setup([relaysTarget]);

        await expect(watcher.check()).resolves.toBe("failed");
        expect(refresh).not.toHaveBeenCalled();
        expect(storage.values.size).toBe(0);

        clock.now += OWN_REPLACEABLE_RETRY_INTERVAL_MS - 1;
        await expect(watcher.check()).resolves.toBe("skipped");
        clock.now += 1;
        const retryRequests = serve([event(10002, 200)]);
        await expect(watcher.check()).resolves.toBe("checked");
        expect(requests).toHaveLength(1);
        expect(retryRequests).toEqual([[{ authors: [owner], kinds: [10002], since: 101 }]]);
        expect(refresh).toHaveBeenCalledTimes(1);
    });

    it("ignores events dated far in the future", async () => {
        const refresh = vi.fn().mockResolvedValue(true);
        const target: OwnReplaceableTarget = { id: "profile", kinds: [0], getKnownCreatedAt: async () => 100, refresh };
        const { watcher, clock } = setup([target]);
        serve([event(0, clock.now / 1_000 + 3_600)]);

        await watcher.check();

        expect(refresh).not.toHaveBeenCalled();
    });

    it("checks on start and when the page becomes visible, until the session ends", async () => {
        serve([]);
        const target: OwnReplaceableTarget = { id: "profile", kinds: [0], getKnownCreatedAt: async () => 100, refresh: vi.fn() };
        const { watcher, clock, abort } = setup([target]);
        const listeners = new Set<() => void>();
        const doc = {
            visibilityState: "hidden" as DocumentVisibilityState,
            addEventListener: (_type: string, listener: () => void) => { listeners.add(listener); },
            removeEventListener: (_type: string, listener: () => void) => { listeners.delete(listener); },
        };

        watcher.start(doc as unknown as Document);
        expect(transport).not.toHaveBeenCalled();

        doc.visibilityState = "visible";
        for (const listener of listeners) listener();
        await vi.waitFor(() => expect(transport).toHaveBeenCalledTimes(1));

        abort.abort();
        expect(listeners.size).toBe(0);
        clock.now += OWN_REPLACEABLE_CHECK_INTERVAL_MS;
        await expect(watcher.check()).resolves.toBe("skipped");
        expect(transport).toHaveBeenCalledTimes(1);
    });
});
