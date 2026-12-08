import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
    createPostHistoryRelatedTargetResolver,
    type PostHistoryRelatedTargetResolver,
    type RelatedTargetDescriptor,
} from "../../lib/postHistoryRelatedTargetResolver.svelte";
import type { PostHistoryProfileSyncCoordinator } from "../../lib/postHistoryProfileSync";
import type { NostrEvent, ProfileData } from "../../lib/types";
import { createDeferred } from "../deferredTestUtils";
import { createMockRxNostr } from "../helpers";

/**
 * Edge cases that the snapshot store, profile fan-out and constraint projection
 * must keep while they are optimized (Issue #662).
 */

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

function createFixture(options: { requireFullVerification?: boolean; show?: () => boolean } = {}) {
    const rxNostr = createMockRxNostr();
    const events = new Map<string, NostrEvent>();
    const fetchEventById = vi.fn((_runtime: unknown, params: { eventId: string }) => ({
        promise: Promise.resolve<FetchResult>({ event: events.get(params.eventId) ?? null, relayUrl: null }),
        cancel: vi.fn(),
    }));
    const profiles = createControllableProfileSync();
    const getByEventId = vi.fn().mockResolvedValue(null);
    const resolver = createPostHistoryRelatedTargetResolver({
        getShow: options.show ?? (() => true),
        getRxNostr: () => rxNostr,
        getRelayConfig: () => null,
        requireFullVerification: options.requireFullVerification,
        postHistoryRepositoryImpl: { getByEventId },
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
    return { resolver, events, fetchEventById, profiles, getByEventId };
}

function signedEvent(content: string, kind = 1, key = generateSecretKey()): NostrEvent {
    return finalizeEvent({ kind, content, tags: [], created_at: 1 }, key);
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

let activeResolver: PostHistoryRelatedTargetResolver | null = null;
afterEach(() => {
    activeResolver?.reset();
    activeResolver = null;
});

function track<T extends { resolver: PostHistoryRelatedTargetResolver }>(fixture: T): T {
    activeResolver = fixture.resolver;
    return fixture;
}

describe("profile fan-out", () => {
    it("applies a profile to every target by that author and leaves other targets untouched", async () => {
        const { resolver, events, profiles } = track(createFixture());
        const authorKey = generateSecretKey();
        const author = getPublicKey(authorKey);
        const first = signedEvent("first", 1, authorKey);
        const second = signedEvent("second", 1, authorKey);
        const other = signedEvent("other");
        for (const event of [first, second, other]) events.set(event.id, event);

        await resolver.ensureTarget(descriptorFor(first));
        await resolver.ensureTarget(descriptorFor(second, { scopeKey: "scope-b" }));
        await resolver.ensureTarget(descriptorFor(other, { scopeKey: "scope-c" }));
        const otherBefore = resolver.getTargetSnapshot(other.id);
        const revisionC = resolver.getScopeRevision("scope-c");

        const profile = createProfile("author");
        profiles.emit(author, profile);

        expect(resolver.getTargetSnapshot(first.id)?.profile).toBe(profile);
        expect(resolver.getTargetSnapshot(second.id)?.profile).toBe(profile);
        expect(resolver.getTargetSnapshot(other.id)).toBe(otherBefore);
        expect(resolver.getTargetSnapshot(other.id)?.profile).toBeNull();
        expect(resolver.getScopeRevision("scope-c")).toBe(revisionC);
    });

    it("bumps only the scopes that watch a target whose profile changed", async () => {
        const { resolver, events, profiles } = track(createFixture());
        const target = signedEvent("shared target");
        const unrelated = signedEvent("unrelated");
        events.set(target.id, target);
        events.set(unrelated.id, unrelated);
        await resolver.ensureTarget(descriptorFor(target, { scopeKey: "scope-a" }));
        await resolver.ensureTarget(descriptorFor(target, { scopeKey: "scope-b" }));
        await resolver.ensureTarget(descriptorFor(unrelated, { scopeKey: "scope-c" }));
        const before = ["scope-a", "scope-b", "scope-c"].map(resolver.getScopeRevision);

        profiles.emit(target.pubkey, createProfile("target"));

        const after = ["scope-a", "scope-b", "scope-c"].map(resolver.getScopeRevision);
        expect(after[0]).toBeGreaterThan(before[0]);
        expect(after[1]).toBeGreaterThan(before[1]);
        expect(after[2]).toBe(before[2]);
    });

    it("does not bump any scope when the same profile arrives again", async () => {
        const { resolver, events, profiles } = track(createFixture());
        const target = signedEvent("target");
        events.set(target.id, target);
        await resolver.ensureTarget(descriptorFor(target));
        const profile = createProfile("same");
        profiles.emit(target.pubkey, profile);
        const snapshot = resolver.getTargetSnapshot(target.id);
        const revision = resolver.getScopeRevision("scope-a");

        profiles.emit(target.pubkey, profile);

        expect(resolver.getTargetSnapshot(target.id)).toBe(snapshot);
        expect(resolver.getScopeRevision("scope-a")).toBe(revision);
    });

    it("ignores a profile while hidden and after reset", async () => {
        let show = true;
        const { resolver, events, profiles } = track(createFixture({ show: () => show }));
        const target = signedEvent("target");
        events.set(target.id, target);
        await resolver.ensureTarget(descriptorFor(target));

        show = false;
        profiles.emit(target.pubkey, createProfile("hidden"));
        expect(resolver.getTargetSnapshot(target.id)?.profile).toBeNull();

        show = true;
        resolver.reset();
        profiles.emit(target.pubkey, createProfile("after-reset"));
        expect(resolver.getTargetSnapshot(target.id)).toBeNull();
        expect(resolver.getScopeRevision("scope-a")).toBe(0);
    });

    it("follows the verified author once a target resolves to another author than its hint", async () => {
        const { resolver, events, profiles } = track(createFixture());
        const target = signedEvent("hint differs from author");
        events.set(target.id, target);
        const hinted = getPublicKey(generateSecretKey());
        await resolver.ensureTarget(descriptorFor(target, { authorHint: hinted }));
        expect(resolver.getTargetSnapshot(target.id)?.authorPubkey).toBe(target.pubkey);

        profiles.emit(hinted, createProfile("hinted"));
        expect(resolver.getTargetSnapshot(target.id)?.profile).toBeNull();

        const actual = createProfile("actual");
        profiles.emit(target.pubkey, actual);
        expect(resolver.getTargetSnapshot(target.id)?.profile).toBe(actual);
    });

    it.each([false, true])("drops a hinted author's profile when the target resolves to another author (full=%s)", async (requireFullVerification) => {
        const { resolver, fetchEventById, profiles } = track(createFixture({ requireFullVerification }));
        const target = signedEvent("resolved by another author");
        const hinted = getPublicKey(generateSecretKey());
        const pending = createDeferred<FetchResult>();
        fetchEventById.mockReturnValue({ promise: pending.promise, cancel: vi.fn() });

        const task = resolver.ensureTarget(descriptorFor(target, { authorHint: hinted }));
        await vi.waitFor(() => expect(fetchEventById).toHaveBeenCalledOnce());
        expect(resolver.getTargetSnapshot(target.id)).toMatchObject({ status: "loading", authorPubkey: hinted });
        // Another card by the hinted author resolves its profile meanwhile.
        profiles.emit(hinted, createProfile("hinted"));
        expect(resolver.getTargetSnapshot(target.id)?.profile?.name).toBe("hinted");

        pending.resolve({ event: target, relayUrl: null });
        await task;

        expect(resolver.getTargetSnapshot(target.id)).toMatchObject({
            status: "resolved",
            authorPubkey: target.pubkey,
            profile: null,
        });
    });
});

describe("snapshot store isolation", () => {
    it("keeps unrelated snapshots and scope revisions stable while another target changes", async () => {
        const { resolver, events } = track(createFixture());
        const stable = signedEvent("stable");
        const changing = signedEvent("changing");
        events.set(stable.id, stable);
        await resolver.ensureTarget(descriptorFor(stable, { scopeKey: "stable-scope" }));
        const stableSnapshot = resolver.getTargetSnapshot(stable.id);
        const stableRevision = resolver.getScopeRevision("stable-scope");

        expect(await resolver.ensureTarget(descriptorFor(changing, { scopeKey: "changing-scope" })))
            .toMatchObject({ status: "not-found" });
        events.set(changing.id, changing);
        expect(await resolver.retryTarget(descriptorFor(changing, { scopeKey: "changing-scope" })))
            .toMatchObject({ status: "resolved", event: changing });

        expect(resolver.getTargetSnapshot(stable.id)).toBe(stableSnapshot);
        expect(resolver.getScopeRevision("stable-scope")).toBe(stableRevision);
        expect(resolver.getScopeRevision("changing-scope")).toBeGreaterThan(0);
    });

    it("bumps a scope on invalidation and keeps the resolved snapshot for other readers", async () => {
        const { resolver, events } = track(createFixture());
        const target = signedEvent("target");
        events.set(target.id, target);
        await resolver.ensureTarget(descriptorFor(target, { scopeKey: "scope-a" }));
        await resolver.ensureTarget(descriptorFor(target, { scopeKey: "scope-b" }));
        const revisionA = resolver.getScopeRevision("scope-a");
        const revisionB = resolver.getScopeRevision("scope-b");

        resolver.invalidateScope("scope-a");

        expect(resolver.getScopeRevision("scope-a")).toBeGreaterThan(revisionA);
        expect(resolver.getScopeRevision("scope-b")).toBe(revisionB);
        expect(resolver.getTargetSnapshot(target.id)).toMatchObject({ status: "resolved", event: target });
    });

    it("returns a null snapshot and zero revision for unknown targets and scopes", () => {
        const { resolver } = track(createFixture());
        expect(resolver.getTargetSnapshot("0".repeat(64))).toBeNull();
        expect(resolver.getTargetSnapshot("0".repeat(64), { authorHint: "a".repeat(64) })).toBeNull();
        expect(resolver.getScopeRevision("never-registered")).toBe(0);
    });
});

describe("constraint projection under full verification", () => {
    async function resolvedTarget() {
        const fixture = track(createFixture({ requireFullVerification: true }));
        const target = signedEvent("verified target", 1);
        fixture.events.set(target.id, target);
        expect(await fixture.resolver.ensureTarget(descriptorFor(target)))
            .toMatchObject({ status: "resolved", event: target });
        return { ...fixture, target };
    }

    it("separates every constraint and stays correct in any read order", async () => {
        const { resolver, target } = await resolvedTarget();
        const stranger = getPublicKey(generateSecretKey());
        const cases: Array<[string, Parameters<PostHistoryRelatedTargetResolver["getTargetSnapshot"]>[1], boolean]> = [
            ["matching author", { authorHint: target.pubkey }, true],
            ["wrong author", { authorHint: stranger }, false],
            ["null author", { authorHint: null }, true],
            ["author list containing the author", { authorHints: [stranger, target.pubkey] }, true],
            ["author list without the author", { authorHints: [stranger] }, false],
            ["empty author list", { authorHints: [] }, true],
            ["matching kind", { targetKindHint: 1 }, true],
            ["other kind", { targetKindHint: 6 }, false],
            ["null kind", { targetKindHint: null }, true],
            ["excluded own kind", { excludedKinds: [1] }, false],
            ["excluded other kind", { excludedKinds: [7] }, true],
            ["empty constraints", {}, true],
            ["valid author with excluded kind", { authorHint: target.pubkey, excludedKinds: [1] }, false],
            ["valid author with wrong kind", { authorHint: target.pubkey, targetKindHint: 7 }, false],
        ];

        for (const order of [cases, [...cases].reverse(), [...cases, ...cases]]) {
            for (const [name, constraints, valid] of order) {
                const projected = resolver.getTargetSnapshot(target.id, constraints);
                if (valid) {
                    expect(projected, name).toMatchObject({ status: "resolved", event: target });
                } else {
                    expect(projected, name).toMatchObject({ status: "error", event: null, errorCode: "invalid_event" });
                }
            }
        }
        // A rejected projection never poisons the shared snapshot.
        expect(resolver.getTargetSnapshot(target.id)).toMatchObject({ status: "resolved", event: target });
    });

    it("returns the shared snapshot itself for a satisfied constraint", async () => {
        const { resolver, target } = await resolvedTarget();
        const shared = resolver.getTargetSnapshot(target.id);
        expect(resolver.getTargetSnapshot(target.id, { authorHint: target.pubkey })).toBe(shared);
        expect(resolver.getTargetSnapshot(target.id, { authorHint: target.pubkey })).toBe(shared);
    });

    it("re-evaluates a reused constraints object whose values changed", async () => {
        const { resolver, target } = await resolvedTarget();
        const constraints: { authorHint: string | null; excludedKinds?: number[] } = { authorHint: target.pubkey };
        expect(resolver.getTargetSnapshot(target.id, constraints)?.status).toBe("resolved");
        constraints.authorHint = getPublicKey(generateSecretKey());
        expect(resolver.getTargetSnapshot(target.id, constraints)?.status).toBe("error");
        constraints.authorHint = target.pubkey;
        constraints.excludedKinds = [1];
        expect(resolver.getTargetSnapshot(target.id, constraints)?.status).toBe("error");
    });

    it.each([
        ["content", (event: NostrEvent) => { event.content = "tampered"; }],
        ["tags", (event: NostrEvent) => { event.tags.push(["t", "tampered"]); }],
        ["sig", (event: NostrEvent) => { event.sig = `${event.sig.slice(0, -1)}${event.sig.endsWith("0") ? "1" : "0"}`; }],
        ["pubkey", (event: NostrEvent) => { event.pubkey = getPublicKey(generateSecretKey()); }],
    ])("rejects a stored event mutated in place after it was projected (%s)", async (_field, mutate) => {
        const { resolver, target } = await resolvedTarget();
        const constraints = { authorHint: null };
        expect(resolver.getTargetSnapshot(target.id, constraints)?.status).toBe("resolved");

        mutate(resolver.getTargetSnapshot(target.id)!.event!);

        expect(resolver.getTargetSnapshot(target.id, constraints))
            .toMatchObject({ status: "error", event: null, errorCode: "invalid_event" });
    });

    it("rejects a locally stored target mutated in place after it was projected", async () => {
        const { resolver, getByEventId, fetchEventById } = track(createFixture({ requireFullVerification: true }));
        const target = signedEvent("stored target");
        getByEventId.mockResolvedValue({
            id: `post-history:${target.id}`, eventId: target.id, pubkeyHex: target.pubkey, kind: target.kind,
            content: target.content, tags: target.tags, createdAt: target.created_at, postedAt: 1000,
            relayHints: ["wss://relay.example.com/"], acceptedRelays: [], fetchedRelays: [], media: [],
            rawEvent: target, updatedAt: 1000, schemaVersion: 1,
        });
        expect(await resolver.ensureTarget(descriptorFor(target))).toMatchObject({ status: "resolved" });
        expect(fetchEventById).not.toHaveBeenCalled();
        const constraints = { authorHint: target.pubkey };
        expect(resolver.getTargetSnapshot(target.id, constraints)?.status).toBe("resolved");

        resolver.getTargetSnapshot(target.id)!.event!.content = "tampered";

        expect(resolver.getTargetSnapshot(target.id, constraints))
            .toMatchObject({ status: "error", event: null, errorCode: "invalid_event" });
        // The stored record itself is not the shared snapshot event.
        expect(target.content).toBe("stored target");
    });

    it("projects the new event after a retry replaces the stored snapshot", async () => {
        const { resolver, events, target } = await resolvedTarget();
        const constraints = { authorHint: target.pubkey };
        expect(resolver.getTargetSnapshot(target.id, constraints)?.status).toBe("resolved");

        events.delete(target.id);
        expect(await resolver.retryTarget(descriptorFor(target))).toMatchObject({ status: "not-found" });
        expect(resolver.getTargetSnapshot(target.id, constraints)).toMatchObject({ status: "not-found", event: null });

        events.set(target.id, target);
        expect(await resolver.retryTarget(descriptorFor(target))).toMatchObject({ status: "resolved" });
        expect(resolver.getTargetSnapshot(target.id, constraints)).toMatchObject({ status: "resolved", event: target });
    });

    it("passes non-resolved snapshots through unchanged", async () => {
        const { resolver } = track(createFixture({ requireFullVerification: true }));
        const missing = signedEvent("missing");
        await resolver.ensureTarget(descriptorFor(missing));
        const snapshot = resolver.getTargetSnapshot(missing.id);
        expect(snapshot).toMatchObject({ status: "not-found" });
        expect(resolver.getTargetSnapshot(missing.id, { authorHint: getPublicKey(generateSecretKey()) })).toBe(snapshot);
    });
});

describe("constraint projection without full verification", () => {
    it("does not re-verify a network-resolved snapshot that was not prepared locally", async () => {
        const { resolver, events } = track(createFixture());
        const target = signedEvent("trusted path");
        events.set(target.id, target);
        await resolver.ensureTarget(descriptorFor(target));
        const shared = resolver.getTargetSnapshot(target.id);

        expect(resolver.getTargetSnapshot(target.id, { authorHint: getPublicKey(generateSecretKey()) })).toBe(shared);
        expect(resolver.getTargetSnapshot(target.id, { excludedKinds: [1] })).toBe(shared);
    });
});
