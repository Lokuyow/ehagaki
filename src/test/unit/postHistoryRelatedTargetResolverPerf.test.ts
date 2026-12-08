import { flushSync } from "svelte";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createDeferred } from "../deferredTestUtils";
import { createMockRxNostr } from "../helpers";
import {
    mountQuotePreviewsTestScope,
    observeReactiveValue,
} from "../helpers/relatedTargetReactivityHarness.svelte";

const perfSpies = vi.hoisted(() => ({
    verifyRelatedEventSpy: null as ReturnType<typeof vi.fn> | null,
    getEventHashSpy: null as ReturnType<typeof vi.fn> | null,
}));

vi.mock("svelte", async (importOriginal) => {
    const original = await importOriginal<typeof import("svelte")>();
    return {
        ...original,
        onDestroy: vi.fn(),
    };
});

vi.mock("../../lib/relatedEventVerification", async (importOriginal) => {
    const original = await importOriginal<typeof import("../../lib/relatedEventVerification")>();
    const spy = vi.fn(original.verifyRelatedEvent);
    perfSpies.verifyRelatedEventSpy = spy;
    return {
        ...original,
        verifyRelatedEvent: spy,
    };
});

vi.mock("@rx-nostr/crypto", async (importOriginal) => {
    const original = await importOriginal<typeof import("@rx-nostr/crypto")>();
    const spy = vi.fn(original.getEventHash);
    perfSpies.getEventHashSpy = spy;
    return {
        ...original,
        getEventHash: spy,
    };
});

import {
    createPostHistoryRelatedTargetResolver,
    type PostHistoryRelatedTargetResolver,
    type RelatedTargetDescriptor,
} from "../../lib/postHistoryRelatedTargetResolver.svelte";
import type { PostHistoryProfileSyncCoordinator } from "../../lib/postHistoryProfileSync";
import { repostTargetToPost } from "../../lib/postRepostUtils";
import type { NostrEvent, ProfileData } from "../../lib/types";

type FetchResult = { event: NostrEvent | null; relayUrl: string | null };

function createProfile(name: string): ProfileData {
    return { name, displayName: name, picture: "", npub: `npub1${name}`, nprofile: `nprofile1${name}` };
}

function createControllableProfileSync() {
    const listeners = new Set<(pubkey: string, profile: ProfileData) => void>();
    const known = new Map<string, ProfileData>();
    const coordinator: PostHistoryProfileSyncCoordinator = {
        ensureProfile: vi.fn((pubkey: string) => known.get(pubkey) ?? null),
        subscribe: (listener) => {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },
        reset: vi.fn(),
        dispose: vi.fn(),
    };
    return {
        coordinator,
        emit(pubkey: string, profile: ProfileData) {
            known.set(pubkey, profile);
            for (const listener of listeners) listener(pubkey, profile);
        },
    };
}

function signedEvent(content: string, tags: string[][] = [], key = generateSecretKey()): NostrEvent {
    return finalizeEvent({ kind: 1, content, tags, created_at: 1 }, key);
}

function descriptorFor(event: NostrEvent, overrides: Partial<RelatedTargetDescriptor> = {}): RelatedTargetDescriptor {
    return {
        targetEventId: event.id,
        relationKind: "quote",
        scopeKey: "scope-a",
        sourceEventId: "f".repeat(64),
        relayHints: [],
        authorHint: event.pubkey,
        ...overrides,
    };
}

function createFixture(options: {
    requireFullVerification?: boolean;
    eventRepositoryImpl?: Parameters<typeof createPostHistoryRelatedTargetResolver>[0]["eventRepositoryImpl"];
} = {}) {
    const rxNostr = createMockRxNostr();
    const events = new Map<string, NostrEvent>();
    const deferreds = new Map<string, ReturnType<typeof createDeferred<FetchResult>>>();
    const profiles = createControllableProfileSync();
    const fetchEventById = vi.fn((_runtime: unknown, params: { eventId: string }) => {
        const deferred = deferreds.get(params.eventId);
        if (deferred) {
            return { promise: deferred.promise, cancel: vi.fn() };
        }
        return {
            promise: Promise.resolve<FetchResult>({ event: events.get(params.eventId) ?? null, relayUrl: null }),
            cancel: vi.fn(),
        };
    });

    const resolver = createPostHistoryRelatedTargetResolver({
        getShow: () => true,
        getRxNostr: () => rxNostr,
        getRelayConfig: () => null,
        requireFullVerification: options.requireFullVerification,
        eventRepositoryImpl: options.eventRepositoryImpl,
        postHistoryRepositoryImpl: { getByEventId: vi.fn().mockResolvedValue(null) },
        contextFetchService: { fetchEventById } as never,
        deletionRequestsRepositoryImpl: {
            getDeletedTargets: vi.fn().mockResolvedValue(new Map()),
            upsertValidDeletionRequests: vi.fn(),
        },
        deletionFetchService: {
            fetchDeletionRequests: vi.fn(() => ({
                promise: Promise.resolve({ events: [], fetchedAt: 0, relayUrls: [] }),
                cancel: vi.fn(),
            })),
        } as never,
        profileSyncCoordinator: profiles.coordinator,
    });

    return { rxNostr, resolver, events, deferreds, profiles, fetchEventById };
}

const cleanups: Array<() => void> = [];
afterEach(() => {
    for (const cleanup of cleanups.splice(0)) cleanup();
    perfSpies.verifyRelatedEventSpy?.mockClear();
    perfSpies.getEventHashSpy?.mockClear();
});

function trackResolver(resolver: PostHistoryRelatedTargetResolver) {
    cleanups.push(() => resolver.reset());
    return resolver;
}

describe("postHistoryRelatedTargetResolver Step 2 performance", () => {
    it("causes zero $effect re-runs on unrelated targets when one target resolves or updates its profile", async () => {
        const { resolver, events, deferreds, profiles } = createFixture({ requireFullVerification: true });
        trackResolver(resolver);

        const resolvedTargets = Array.from({ length: 50 }, (_, i) => signedEvent(`resolved-${i}`));
        for (let i = 0; i < resolvedTargets.length; i++) {
            const ev = resolvedTargets[i];
            events.set(ev.id, ev);
            await resolver.ensureTarget(descriptorFor(ev, { scopeKey: `scope-${i}` }));
        }

        const observers = resolvedTargets.map((ev) =>
            observeReactiveValue(() => resolver.getTargetSnapshot(ev.id)),
        );
        cleanups.push(() => observers.forEach((observer) => observer.dispose()));
        expect(observers.every((observer) => observer.values.length === 1)).toBe(true);

        const profile = createProfile("target-0");
        profiles.emit(resolvedTargets[0].pubkey, profile);
        flushSync();

        expect(observers[0].values.length).toBe(2);
        expect(observers[0].values.at(-1)?.profile).toBe(profile);
        for (let i = 1; i < observers.length; i++) {
            expect(observers[i].values.length).toBe(1);
        }

        // Sequential resolution of 50 pending targets re-runs each observer exactly once (50 total, not O(N^2)).
        const pendingTargets = Array.from({ length: 50 }, (_, i) => signedEvent(`pending-${i}`));
        const pendingTasks = pendingTargets.map((ev, i) => {
            const deferred = createDeferred<FetchResult>();
            deferreds.set(ev.id, deferred);
            return resolver.ensureTarget(descriptorFor(ev, { scopeKey: `pending-${i}` }));
        });
        await Promise.resolve();

        const pendingObservers = pendingTargets.map((ev) =>
            observeReactiveValue(() => resolver.getTargetSnapshot(ev.id)),
        );
        cleanups.push(() => pendingObservers.forEach((observer) => observer.dispose()));
        const baselineCounts = pendingObservers.map((observer) => observer.values.length);

        for (const ev of pendingTargets) {
            deferreds.get(ev.id)!.resolve({ event: ev, relayUrl: null });
            await Promise.resolve();
            await Promise.resolve();
            flushSync();
        }
        await Promise.all(pendingTasks);
        flushSync();

        const deltaSum = pendingObservers.reduce(
            (sum, observer, idx) => sum + (observer.values.length - baselineCounts[idx]),
            0,
        );
        expect(deltaSum).toBe(50);
    });

    it("isolates getScopeRevision reactivity per scope key", async () => {
        const { resolver, events } = createFixture();
        trackResolver(resolver);

        const targetA = signedEvent("scope-a-target");
        const targetB = signedEvent("scope-b-target");
        events.set(targetA.id, targetA);
        events.set(targetB.id, targetB);
        await resolver.ensureTarget(descriptorFor(targetA, { scopeKey: "scope-a" }));
        await resolver.ensureTarget(descriptorFor(targetB, { scopeKey: "scope-b" }));

        const observerA = observeReactiveValue(() => resolver.getScopeRevision("scope-a"));
        const observerB = observeReactiveValue(() => resolver.getScopeRevision("scope-b"));
        cleanups.push(() => {
            observerA.dispose();
            observerB.dispose();
        });

        resolver.invalidateScope("scope-a");
        flushSync();

        expect(observerA.values.length).toBe(2);
        expect(observerB.values.length).toBe(1);
    });

    it("indexes targets by authorPubkey and updates the index when actual author differs from authorHint", async () => {
        const { resolver, deferreds, profiles } = createFixture({ requireFullVerification: true });
        trackResolver(resolver);

        const hintedPubkey = getPublicKey(generateSecretKey());
        const actualKey = generateSecretKey();
        const actualEvent1 = signedEvent("actual-1", [], actualKey);
        const actualEvent2 = signedEvent("actual-2", [], actualKey);
        const d1 = createDeferred<FetchResult>();
        deferreds.set(actualEvent1.id, d1);
        deferreds.set(actualEvent2.id, createDeferred<FetchResult>());
        deferreds.get(actualEvent2.id)!.resolve({ event: actualEvent2, relayUrl: null });

        const task1 = resolver.ensureTarget(descriptorFor(actualEvent1, { authorHint: hintedPubkey, scopeKey: "s1" }));
        await resolver.ensureTarget(descriptorFor(actualEvent2, { authorHint: actualEvent2.pubkey, scopeKey: "s2" }));
        await Promise.resolve();

        const hintedProfile = createProfile("hinted");
        profiles.emit(hintedPubkey, hintedProfile);
        expect(resolver.getTargetSnapshot(actualEvent1.id)?.profile).toBe(hintedProfile);

        d1.resolve({ event: actualEvent1, relayUrl: null });
        await task1;
        expect(resolver.getTargetSnapshot(actualEvent1.id)?.profile).toBeNull();

        // Emitting hinted profile again must not touch actualEvent1 now that its author index moved.
        profiles.emit(hintedPubkey, createProfile("hinted-2"));
        expect(resolver.getTargetSnapshot(actualEvent1.id)?.profile).toBeNull();

        // Emitting actual author's profile updates both actualEvent1 and actualEvent2.
        const actualProfile = createProfile("actual");
        profiles.emit(actualEvent1.pubkey, actualProfile);
        expect(resolver.getTargetSnapshot(actualEvent1.id)?.profile).toBe(actualProfile);
        expect(resolver.getTargetSnapshot(actualEvent2.id)?.profile).toBe(actualProfile);
    });

    it("memoizes SHA-256 verification across repeated getTargetSnapshot calls while still detecting in-place mutation", async () => {
        const tags = Array.from({ length: 10 }, (_, i) => ["t", `tag-${i}`]);
        const localEvent = signedEvent("local-verified", tags);
        const netEvent = signedEvent("network-verified", tags);

        const { resolver, events } = createFixture({
            requireFullVerification: true,
            eventRepositoryImpl: {
                get: vi.fn().mockResolvedValue(null),
                getMany: vi.fn().mockResolvedValue([
                    { id: localEvent.id, rawEvent: localEvent, relayUrls: [] },
                ]),
                save: vi.fn().mockResolvedValue(undefined),
                link: vi.fn().mockResolvedValue(undefined),
            },
        });
        trackResolver(resolver);

        // Path A: prepareLocalTargets + 100 constrained reads -> total 1 verification & 1 hash.
        perfSpies.verifyRelatedEventSpy!.mockClear();
        perfSpies.getEventHashSpy!.mockClear();
        const commit = await resolver.prepareLocalTargets(
            [descriptorFor(localEvent, { scopeKey: "local" })],
            () => true,
        );
        commit?.();

        const constraintsList = [
            { authorHint: localEvent.pubkey },
            { authorHints: [localEvent.pubkey] },
            { targetKindHint: 1 },
            { excludedKinds: [7] },
        ];
        for (let i = 0; i < 100; i++) {
            const snap = resolver.getTargetSnapshot(localEvent.id, constraintsList[i % constraintsList.length]);
            expect(snap?.status).toBe("resolved");
        }
        expect(perfSpies.verifyRelatedEventSpy).toHaveBeenCalledTimes(1);
        expect(perfSpies.getEventHashSpy).toHaveBeenCalledTimes(1);

        // Path B: ensureTarget (network) + 100 constrained reads -> total 1 verification & 1 hash.
        events.set(netEvent.id, netEvent);
        perfSpies.verifyRelatedEventSpy!.mockClear();
        perfSpies.getEventHashSpy!.mockClear();
        await resolver.ensureTarget(descriptorFor(netEvent, { scopeKey: "net" }));

        for (let i = 0; i < 100; i++) {
            const snap = resolver.getTargetSnapshot(netEvent.id, { authorHint: netEvent.pubkey });
            expect(snap?.status).toBe("resolved");
        }
        expect(perfSpies.verifyRelatedEventSpy).toHaveBeenCalledTimes(1);
        expect(perfSpies.getEventHashSpy).toHaveBeenCalledTimes(1);

        // Rejected projection object is also stable across repeated calls.
        const rejected1 = resolver.getTargetSnapshot(netEvent.id, { excludedKinds: [1] });
        const rejected2 = resolver.getTargetSnapshot(netEvent.id, { excludedKinds: [1] });
        expect(rejected1).toMatchObject({ status: "error", event: null, errorCode: "invalid_event" });
        expect(rejected2).toBe(rejected1);

        // In-place mutation of the stored event invalidates the baseline and fails verification.
        resolver.getTargetSnapshot(netEvent.id)!.event!.content = "tampered";
        expect(resolver.getTargetSnapshot(netEvent.id, { authorHint: netEvent.pubkey }))
            .toMatchObject({ status: "error", event: null, errorCode: "invalid_event" });
    });

    it("avoids fan-out to quote-zero and unrelated quoting cards in usePostHistoryQuotePreviews and keeps array references stable", async () => {
        const quoteTargets = Array.from({ length: 10 }, (_, i) => signedEvent(`qt-${i}`));
        const { rxNostr, resolver, deferreds, profiles } = createFixture({ requireFullVerification: true });
        trackResolver(resolver);
        for (const t of quoteTargets) {
            deferreds.set(t.id, createDeferred<FetchResult>());
        }

        const plainPosts = Array.from({ length: 50 }, (_, i) =>
            repostTargetToPost(signedEvent(`plain-${i}`)),
        );
        const quotingPosts = quoteTargets.map((t, i) =>
            repostTargetToPost(signedEvent(`quoting-${i}`, [["q", t.id, "", t.pubkey]])),
        );
        const allPosts = [...plainPosts, ...quotingPosts];

        const scope = mountQuotePreviewsTestScope({
            getShow: () => true,
            getPosts: () => allPosts,
            getRxNostr: () => rxNostr,
            getRelayConfig: () => null,
            relatedTargetResolver: resolver,
        });
        cleanups.push(() => scope.dispose());
        await Promise.resolve();
        await Promise.resolve();
        flushSync();

        const plainObservers = plainPosts.map((post) =>
            observeReactiveValue(() => scope.hook.getQuotePreviews(post)),
        );
        const quotingObservers = quotingPosts.map((post) =>
            observeReactiveValue(() => scope.hook.getQuotePreviews(post)),
        );
        cleanups.push(() => {
            plainObservers.forEach((observer) => observer.dispose());
            quotingObservers.forEach((observer) => observer.dispose());
        });

        const plainBaseline = plainObservers.map((observer) => observer.values.length);
        const quotingBaseline = quotingObservers.map((observer) => observer.values.length);

        // Resolve only quote target 0: only quoting post 0 re-runs; quoting posts 1..9 and all 50 plain posts do not.
        deferreds.get(quoteTargets[0].id)!.resolve({ event: quoteTargets[0], relayUrl: null });
        await vi.waitFor(() => expect(resolver.getTargetSnapshot(quoteTargets[0].id)?.status).toBe("resolved"));
        flushSync();

        expect(quotingObservers[0].values.length).toBe(quotingBaseline[0] + 1);
        for (let i = 1; i < quotingObservers.length; i++) {
            expect(quotingObservers[i].values.length).toBe(quotingBaseline[i]);
        }

        // Resolve remaining 9 targets and emit 10 profile updates: quote-zero posts still have 0 re-runs.
        for (let i = 1; i < quoteTargets.length; i++) {
            deferreds.get(quoteTargets[i].id)!.resolve({ event: quoteTargets[i], relayUrl: null });
            await vi.waitFor(() => expect(resolver.getTargetSnapshot(quoteTargets[i].id)?.status).toBe("resolved"));
            flushSync();
        }
        for (let i = 0; i < quoteTargets.length; i++) {
            profiles.emit(quoteTargets[i].pubkey, createProfile(`qp-${i}`));
            flushSync();
        }

        for (let i = 0; i < plainObservers.length; i++) {
            expect(plainObservers[i].values.length).toBe(plainBaseline[i]);
        }

        // Unchanged snapshots preserve the exact array reference.
        const firstRead = scope.hook.getQuotePreviews(quotingPosts[0]);
        const secondRead = scope.hook.getQuotePreviews(quotingPosts[0]);
        expect(secondRead).toBe(firstRead);
        expect(scope.hook.getQuotePreviews(plainPosts[0])).toBe(scope.hook.getQuotePreviews(plainPosts[1]));
    });
});
