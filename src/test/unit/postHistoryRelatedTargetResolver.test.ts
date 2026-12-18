import "fake-indexeddb/auto";
import Dexie from "dexie";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { signedZapReceipt, ZAP_SERVICE_PUBKEY, zapServiceKey } from "./fixtures/zapReceiptFixture";
import { EHAGAKI_DB_NAME, EHagakiDB, type PostHistoryRecord } from "../../lib/storage/ehagakiDb";
import {
    DexiePostHistoryDeletionRequestsRepository,
    type PostHistoryDeletionRequestsRepository,
} from "../../lib/storage/postHistoryDeletionRequestsRepository";
import {
    createPostHistoryRelatedTargetResolver,
    type RelatedTargetDescriptor,
} from "../../lib/postHistoryRelatedTargetResolver.svelte";
import {
    createPostHistoryProfileSyncCoordinator,
    type PostHistoryProfileSyncCoordinator,
} from "../../lib/postHistoryProfileSync";
import type { NostrEvent, ProfileData } from "../../lib/types";
import { postHistoryLocalRelayService } from "../../lib/postHistoryLocalRelayService";
import { createMockRxNostr } from "../helpers";

const getProfileMock = vi.hoisted(() => vi.fn());

vi.mock("../../lib/profileMetadataCache.svelte", () => ({
    profileMetadataCache: {
        getProfile: getProfileMock,
        subscribe: vi.fn(() => vi.fn()),
    },
}));

function createEvent(overrides: Partial<NostrEvent> = {}): NostrEvent {
    return {
        id: "1".repeat(64),
        pubkey: "a".repeat(64),
        kind: 1,
        content: "related target",
        tags: [],
        created_at: 100,
        sig: "sig",
        ...overrides,
    };
}

function createRecord(event: NostrEvent): PostHistoryRecord {
    return {
        id: `post-history:${event.id}`,
        eventId: event.id,
        pubkeyHex: event.pubkey,
        kind: event.kind,
        content: event.content,
        tags: event.tags,
        createdAt: event.created_at,
        postedAt: event.created_at * 1000,
        relayHints: ["wss://relay.example.com/"],
        acceptedRelays: [],
        fetchedRelays: [],
        media: [],
        rawEvent: event,
        updatedAt: event.created_at * 1000,
        schemaVersion: 1,
    };
}

function createDeferred<T>() {
    let resolve!: (value: T) => void;
    let reject!: (error?: unknown) => void;
    const promise = new Promise<T>((nextResolve, nextReject) => {
        resolve = nextResolve;
        reject = nextReject;
    });

    return {
        promise,
        resolve,
        reject,
    };
}

async function flushMicrotasks(): Promise<void> {
    await Promise.resolve();
    await new Promise<void>((resolve) => setTimeout(resolve, 0));
}

function createDescriptor(
    overrides: Partial<RelatedTargetDescriptor> = {},
): RelatedTargetDescriptor {
    return {
        targetEventId: overrides.targetEventId ?? "1".repeat(64),
        relationKind: overrides.relationKind ?? "quote",
        scopeKey: overrides.scopeKey ?? "scope-a",
        sourceEventId: overrides.sourceEventId ?? "f".repeat(64),
        relayHints: overrides.relayHints ?? ["wss://relay.example.com/"],
        authorHint: overrides.authorHint ?? "a".repeat(64),
    };
}

function createResolver(options: {
    requireFullVerification?: boolean;
    notificationPreviews?: boolean;
    profileSyncCoordinator?: PostHistoryProfileSyncCoordinator;
    deletionRequestsRepositoryImpl?: Pick<
        PostHistoryDeletionRequestsRepository,
        "getDeletedTargets" | "upsertValidDeletionRequests"
    >;
} = {}) {
    const rxNostr = createMockRxNostr();
    const postHistoryRepositoryImpl = {
        getByEventId: vi.fn().mockResolvedValue(null as PostHistoryRecord | null),
    };
    const contextFetchService = {
        fetchEventById: vi.fn().mockReturnValue({
            promise: Promise.resolve({
                event: null,
                relayUrl: null,
            }),
            cancel: vi.fn(),
        }),
    };
    const defaultDeletionRequestsRepositoryImpl = {
        getDeletedTargets: vi.fn().mockResolvedValue(new Map()),
        upsertValidDeletionRequests: vi.fn().mockResolvedValue({
            insertedCount: 0,
            updatedCount: 0,
            unchangedCount: 0,
            ignoredCount: 0,
        }),
    };
    const deletionRequestsRepositoryImpl = options.deletionRequestsRepositoryImpl
        ?? defaultDeletionRequestsRepositoryImpl;
    const deletionFetchService = {
        fetchDeletionRequests: vi.fn().mockReturnValue({
            promise: Promise.resolve({
                events: [],
                fetchedAt: 0,
                relayUrls: [],
            }),
            cancel: vi.fn(),
        }),
    };
    const resolver = createPostHistoryRelatedTargetResolver({
        getShow: () => true,
        getRxNostr: () => rxNostr,
        getRelayConfig: () => null,
        postHistoryRepositoryImpl,
        contextFetchService,
        deletionRequestsRepositoryImpl,
        deletionFetchService,
        profileSyncCoordinator: options.profileSyncCoordinator,
        requireFullVerification: options.requireFullVerification,
        notificationPreviews: options.notificationPreviews,
    });

    return {
        resolver,
        postHistoryRepositoryImpl,
        contextFetchService,
        deletionRequestsRepositoryImpl,
        deletionFetchService,
    };
}

function createKnownProfileCoordinator(
    pubkey: string,
    profile: ProfileData,
    relayHints: string[] = ["wss://relay.example.com/"],
) {
    const getProfile = vi.fn((requestedPubkey: string) =>
        Promise.resolve(requestedPubkey === pubkey ? profile : null),
    );
    const coordinator = createPostHistoryProfileSyncCoordinator({
        getShow: () => true,
        getRxNostr: () => undefined,
        profileCache: {
            getProfile,
            subscribe: vi.fn((subscribedPubkey, callback) => {
                if (subscribedPubkey === pubkey) {
                    callback(profile);
                }
                return vi.fn();
            }),
        },
    });
    coordinator.ensureProfile(pubkey, relayHints);

    return { coordinator, getProfile };
}

describe("createPostHistoryRelatedTargetResolver", () => {
    it.each([false, true])("isolates a wrong quote author from the shared verified target (wrong first=%s)", async wrongFirst => {
        const target = finalizeEvent({ kind: 1, content: "shared quote target", tags: [], created_at: 1 }, generateSecretKey());
        const { resolver, contextFetchService } = createResolver({ requireFullVerification: true });
        contextFetchService.fetchEventById.mockReturnValue({ promise: Promise.resolve({ event: target, relayUrl: null }), cancel: vi.fn() });
        const valid = createDescriptor({ targetEventId: target.id, relationKind: "quote", authorHint: target.pubkey });
        const invalid = { ...valid, sourceEventId: 'e'.repeat(64), authorHint: 'c'.repeat(64) };
        try {
            const first = await resolver.ensureTarget(wrongFirst ? invalid : valid);
            expect(first).toMatchObject({ status: wrongFirst ? "error" : "resolved", event: wrongFirst ? null : target });
            const second = await resolver.ensureTarget(wrongFirst ? valid : invalid);
            expect(second).toMatchObject({ status: wrongFirst ? "resolved" : "error", event: wrongFirst ? target : null });
            expect(resolver.getTargetSnapshot(target.id)).toMatchObject({ status: "resolved", event: target });
            expect(resolver.getTargetSnapshot(target.id, valid)).toMatchObject({ status: "resolved", event: target });
            expect(resolver.getTargetSnapshot(target.id, invalid)).toMatchObject({ status: "error", event: null, errorCode: "invalid_event" });
            expect(await resolver.retryTarget(invalid)).toMatchObject({ status: "error", event: null, errorCode: "invalid_event" });
            expect(resolver.getTargetSnapshot(target.id)).toMatchObject({ status: "resolved", event: target });
            expect(contextFetchService.fetchEventById).toHaveBeenCalledOnce();
        } finally { resolver.reset(); }
    });

    it("classifies an excluded kind as invalid and lets a compatible notification retry the same target", async () => {
        const target = finalizeEvent({ kind: 1, content: "valid repost target", tags: [], created_at: 1 }, generateSecretKey());
        const { resolver, contextFetchService } = createResolver({ requireFullVerification: true });
        contextFetchService.fetchEventById.mockReturnValue({ promise: Promise.resolve({ event: target, relayUrl: null }), cancel: vi.fn() });
        const descriptor = createDescriptor({ targetEventId: target.id, relationKind: "notification", authorHint: target.pubkey });
        try {
            expect(await resolver.ensureTarget({ ...descriptor, excludedKinds: [1] })).toMatchObject({
                status: "error", event: null, errorCode: "invalid_event",
            });
            expect(await resolver.retryTarget({ ...descriptor, targetKindHint: 1 })).toMatchObject({
                status: "resolved", event: target,
            });
        } finally { resolver.reset(); }
    });

    it("full verification checks a Reaction target's verified author for known deletions, including cached hits", async () => {
        const target = finalizeEvent({ kind: 7, content: "+", tags: [], created_at: 1 }, generateSecretKey());
        const { resolver, contextFetchService, deletionRequestsRepositoryImpl } = createResolver({ requireFullVerification: true });
        contextFetchService.fetchEventById.mockReturnValue({ promise: Promise.resolve({ event: target, relayUrl: null }), cancel: vi.fn() });
        const desc = createDescriptor({ targetEventId: target.id, relationKind: "reaction", authorHint: target.pubkey });
        expect(await resolver.ensureTarget(desc)).toMatchObject({ status: "resolved" });
        deletionRequestsRepositoryImpl.getDeletedTargets = vi.fn(async () => new Map([[target.pubkey, new Set([target.id])]]));
        expect(await resolver.ensureTarget(desc)).toMatchObject({ status: "deleted", event: null, authorPubkey: target.pubkey });
        expect(deletionRequestsRepositoryImpl.getDeletedTargets).toHaveBeenCalledWith([{ targetEventId: target.id, targetAuthorPubkey: target.pubkey }]);
    });

    it("full verification does not declare a missing target deleted from its author hint", async () => {
        const { resolver, deletionFetchService, deletionRequestsRepositoryImpl } = createResolver({ requireFullVerification: true });
        expect(await resolver.ensureTarget(createDescriptor({ relationKind: "reaction" }))).toMatchObject({ status: "not-found", event: null });
        expect(deletionFetchService.fetchDeletionRequests).not.toHaveBeenCalled();
        expect(deletionRequestsRepositoryImpl.getDeletedTargets).not.toHaveBeenCalled();
    });
    it("full verification refetches unsigned cached records and never checks a synthetic author", async () => {
        const target = finalizeEvent({ kind: 7, content: "👍", tags: [], created_at: 1 }, generateSecretKey());
        const { resolver, postHistoryRepositoryImpl, contextFetchService, deletionFetchService } = createResolver({ requireFullVerification: true });
        postHistoryRepositoryImpl.getByEventId.mockResolvedValue(createRecord({ ...target, sig: "" }));
        contextFetchService.fetchEventById.mockReturnValue({ promise: Promise.resolve({ event: target, relayUrl: null }), cancel: vi.fn() });
        const result = await resolver.ensureTarget(createDescriptor({ targetEventId: target.id, relationKind: "reaction", authorHint: target.pubkey }));
        expect(result).toMatchObject({ status: "resolved", event: target });
        expect(contextFetchService.fetchEventById).toHaveBeenCalledOnce();
        expect(deletionFetchService.fetchDeletionRequests).toHaveBeenCalledOnce();
        expect(deletionFetchService.fetchDeletionRequests).toHaveBeenCalledWith(expect.anything(),
            expect.objectContaining({ targets: [{ event: target, relayUrls: expect.any(Array) }] }));
    });

    it("full verification rejects a mutated cached snapshot and a wrong-ID network event", async () => {
        const target = finalizeEvent({ kind: 7, content: "👍", tags: [], created_at: 1 }, generateSecretKey());
        const { resolver, contextFetchService } = createResolver({ requireFullVerification: true });
        contextFetchService.fetchEventById.mockReturnValue({ promise: Promise.resolve({ event: target, relayUrl: null }), cancel: vi.fn() });
        const desc = createDescriptor({ targetEventId: target.id, relationKind: "reaction", authorHint: target.pubkey });
        const first = await resolver.ensureTarget(desc);
        first!.event!.content = "tampered";
        await resolver.ensureTarget(desc);
        expect(contextFetchService.fetchEventById).toHaveBeenCalledTimes(2);
        const wrong = finalizeEvent({ kind: 7, content: "other", tags: [], created_at: 1 }, generateSecretKey());
        contextFetchService.fetchEventById.mockReturnValue({ promise: Promise.resolve({ event: wrong, relayUrl: null }), cancel: vi.fn() });
        expect(await resolver.retryTarget(desc)).toMatchObject({ status: "error", event: null, errorCode: "invalid_event" });
    });

    it.each([false, true])("drops archival and follow-up after tab scope invalidation during deletion persistence (%s)", async (requireFullVerification) => {
        const key = generateSecretKey();
        const target = finalizeEvent({ kind: 7, content: "+", tags: [], created_at: 1 }, key);
        const deletion = finalizeEvent({ kind: 5, content: "", tags: [["e", target.id]], created_at: 2 }, key);
        const stored = createDeferred<{ insertedCount: number; updatedCount: number; unchangedCount: number; ignoredCount: number }>();
        const getDeletedTargets = vi.fn().mockResolvedValue(new Map());
        const upsertValidDeletionRequests = vi.fn(() => stored.promise);
        const { resolver, contextFetchService, deletionFetchService } = createResolver({ requireFullVerification,
            deletionRequestsRepositoryImpl: { getDeletedTargets, upsertValidDeletionRequests } });
        const archive = vi.spyOn(postHistoryLocalRelayService, "archiveAdoptedAuthored").mockResolvedValue(undefined);
        try {
            contextFetchService.fetchEventById.mockReturnValue({ promise: Promise.resolve({ event: target, relayUrl: null }), cancel: vi.fn() });
            deletionFetchService.fetchDeletionRequests.mockReturnValue({ promise: Promise.resolve({ events: [deletion], fetchedAt: 0, relayUrls: [] }), cancel: vi.fn() });
            const task = resolver.ensureTarget(createDescriptor({ targetEventId: target.id, relationKind: "reaction", authorHint: target.pubkey }));
            await flushMicrotasks(); expect(upsertValidDeletionRequests).toHaveBeenCalledOnce();
            resolver.invalidateScope("scope-a");
            const lookups = getDeletedTargets.mock.calls.length;
            stored.resolve({ insertedCount: 1, updatedCount: 0, unchangedCount: 0, ignoredCount: 0 });
            await task;
            expect(archive).not.toHaveBeenCalled();
            expect(getDeletedTargets).toHaveBeenCalledTimes(lookups);
        } finally { resolver.reset(); archive.mockRestore(); }
    });

    it.each([false, true])("full verification ignores deletion completion after reset (notification=%s)", async notificationPreviews => {
        const key = generateSecretKey();
        const target = finalizeEvent({ kind: 7, content: "+", tags: [], created_at: 1 }, key);
        const deletion = finalizeEvent({ kind: 5, content: "", tags: [["e", target.id]], created_at: 2 }, key);
        const { resolver, contextFetchService, deletionFetchService, deletionRequestsRepositoryImpl } = createResolver({ requireFullVerification: true, notificationPreviews });
        contextFetchService.fetchEventById.mockReturnValue({ promise: Promise.resolve({ event: target, relayUrl: null }), cancel: vi.fn() });
        const deferred = createDeferred<{ events: Array<{ event: NostrEvent; relayUrls: string[] }>; fetchedAt: number; relayUrls: string[] }>();
        const cancel = vi.fn();
        deletionFetchService.fetchDeletionRequests.mockReturnValue({ promise: deferred.promise, cancel });
        const task = resolver.ensureTarget(createDescriptor({ targetEventId: target.id, relationKind: "reaction", authorHint: target.pubkey }));
        await vi.waitFor(() => expect(deletionFetchService.fetchDeletionRequests).toHaveBeenCalledOnce());
        if (notificationPreviews) await expect(task).resolves.toMatchObject({ status: "resolved" });
        resolver.reset();
        deferred.resolve({ events: [{ event: deletion, relayUrls: [] }], fetchedAt: 0, relayUrls: [] });
        await task;
        await flushMicrotasks();
        expect(cancel).toHaveBeenCalledOnce();
        expect(resolver.getTargetSnapshot(target.id)).toBeNull();
        expect(deletionRequestsRepositoryImpl.upsertValidDeletionRequests).not.toHaveBeenCalled();
    });

    it.each([false, true])("does not publish a notification target with a known local deletion (cached=%s)", async cached => {
        const target = finalizeEvent({ kind: 1, content: "deleted post", tags: [], created_at: 1 }, generateSecretKey());
        const f = createResolver({ notificationPreviews: true });
        if (cached) f.postHistoryRepositoryImpl.getByEventId.mockResolvedValue(createRecord(target));
        f.contextFetchService.fetchEventById.mockReturnValue({
            promise: Promise.resolve({ event: target, relayUrl: null }),
            cancel: vi.fn(),
        });
        vi.mocked(f.deletionRequestsRepositoryImpl.getDeletedTargets).mockResolvedValue(new Map([[target.pubkey, new Set([target.id])]]));
        const descriptor = createDescriptor({ targetEventId: target.id, authorHint: target.pubkey, relationKind: "notification" });
        await expect(f.resolver.ensureTarget(descriptor)).resolves.toMatchObject({ status: "deleted", event: null });
        expect(f.contextFetchService.fetchEventById).toHaveBeenCalledTimes(cached ? 0 : 1);
        expect(f.deletionFetchService.fetchDeletionRequests).not.toHaveBeenCalled();
        f.resolver.reset();
    });

    it("keeps a notification preview when a different author requests deletion", async () => {
        const db = new EHagakiDB(`${EHAGAKI_DB_NAME}-notification-wrong-deletion-author`);
        const repository = new DexiePostHistoryDeletionRequestsRepository(db);
        const getDeletedTargets = vi.spyOn(repository, "getDeletedTargets");
        const f = createResolver({ notificationPreviews: true, deletionRequestsRepositoryImpl: repository });
        const target = finalizeEvent({ kind: 1, content: "visible post", tags: [], created_at: 1 }, generateSecretKey());
        const deletion = finalizeEvent({ kind: 5, content: "", tags: [["e", target.id]], created_at: 2 }, generateSecretKey());
        const response = Promise.withResolvers<{ events: Array<{ event: NostrEvent; relayUrls: string[] }>; fetchedAt: number; relayUrls: string[] }>();
        f.contextFetchService.fetchEventById.mockReturnValue({
            promise: Promise.resolve({ event: target, relayUrl: null }),
            cancel: vi.fn(),
        });
        f.deletionFetchService.fetchDeletionRequests.mockReturnValue({ promise: response.promise, cancel: vi.fn() });
        const descriptor = createDescriptor({ targetEventId: target.id, authorHint: target.pubkey, relationKind: "notification" });
        try {
            await expect(f.resolver.ensureTarget(descriptor)).resolves.toMatchObject({ status: "resolved", event: target });
            await vi.waitFor(() => expect(f.deletionFetchService.fetchDeletionRequests).toHaveBeenCalledOnce());
            response.resolve({ events: [{ event: deletion, relayUrls: [] }], fetchedAt: 0, relayUrls: [] });
            await vi.waitFor(() => expect(getDeletedTargets).toHaveBeenCalledTimes(3));
            expect(await getDeletedTargets.mock.results[2].value).toEqual(new Map());
            expect(f.resolver.getTargetSnapshot(target.id)).toMatchObject({ status: "resolved", event: target });
        } finally {
            f.resolver.reset();
            await db.delete();
        }
    });

    it("rechecks relay deletions when a notification target gets a new watching scope", async () => {
        const target = finalizeEvent({ kind: 1, content: "quote target", tags: [], created_at: 1 }, generateSecretKey());
        const f = createResolver({ notificationPreviews: true });
        f.postHistoryRepositoryImpl.getByEventId.mockResolvedValue(createRecord(target));
        f.deletionFetchService.fetchDeletionRequests.mockReturnValue({
            promise: Promise.resolve({ status: "timeout", events: [], fetchedAt: 0, relayUrls: [] }),
            cancel: vi.fn(),
        });
        const quote = createDescriptor({ targetEventId: target.id, authorHint: target.pubkey, scopeKey: "old-quotes" });
        const notification = { ...quote, relationKind: "notification", scopeKey: "notifications" };
        try {
            await f.resolver.ensureTarget(quote);
            await flushMicrotasks();
            expect(f.deletionFetchService.fetchDeletionRequests).toHaveBeenCalledOnce();

            await f.resolver.ensureTarget(notification);
            f.resolver.invalidateScope(quote.scopeKey);
            await f.resolver.ensureTarget(notification);
            await flushMicrotasks();
            expect(f.deletionFetchService.fetchDeletionRequests).toHaveBeenCalledOnce();

            f.resolver.invalidateScope(notification.scopeKey);
            await f.resolver.ensureTarget({ ...quote, scopeKey: "new-quotes" });
            await flushMicrotasks();
            expect(f.deletionFetchService.fetchDeletionRequests).toHaveBeenCalledTimes(2);
        } finally {
            f.resolver.reset();
        }
    });

    it("rechecks completed relay deletions on retry and shares a pending check", async () => {
        const target = finalizeEvent({ kind: 1, content: "original post", tags: [], created_at: 1 }, generateSecretKey());
        const f = createResolver({ notificationPreviews: true });
        f.postHistoryRepositoryImpl.getByEventId.mockResolvedValue(createRecord(target));
        const response = Promise.withResolvers<{ status: "timeout"; events: []; fetchedAt: number; relayUrls: string[] }>();
        f.deletionFetchService.fetchDeletionRequests.mockReturnValueOnce({ promise: response.promise, cancel: vi.fn() });
        const descriptor = createDescriptor({ targetEventId: target.id, authorHint: target.pubkey, relationKind: "notification" });
        try {
            await f.resolver.ensureTarget(descriptor);
            await f.resolver.retryTarget(descriptor);
            await flushMicrotasks();
            expect(f.deletionFetchService.fetchDeletionRequests).toHaveBeenCalledOnce();

            response.resolve({ status: "timeout", events: [], fetchedAt: 0, relayUrls: [] });
            await flushMicrotasks();
            await f.resolver.retryTarget(descriptor);
            await flushMicrotasks();
            expect(f.deletionFetchService.fetchDeletionRequests).toHaveBeenCalledTimes(2);
        } finally {
            f.resolver.reset();
        }
    });
    beforeEach(() => {
        getProfileMock.mockReset();
        getProfileMock.mockResolvedValue(null);
    });

    it("exposes a normalized loading snapshot shape while a target is pending", async () => {
        const event = createEvent();
        const deferred = createDeferred<{ event: NostrEvent | null; relayUrl: string | null }>();
        const { resolver, contextFetchService } = createResolver();
        contextFetchService.fetchEventById.mockReturnValue({
            promise: deferred.promise,
            cancel: vi.fn(),
        });

        const descriptor = createDescriptor({
            targetEventId: event.id,
            authorHint: event.pubkey,
            relayHints: ["wss://relay.example.com/", "wss://relay.example.com/", ""],
        });
        const promise = resolver.ensureTarget(descriptor);
        await flushMicrotasks();

        expect(resolver.getTargetSnapshot(event.id)).toEqual({
            targetEventId: event.id,
            status: "loading",
            event: null,
            profile: null,
            authorPubkey: event.pubkey,
            relayHints: ["wss://relay.example.com/"],
            errorCode: null,
            updatedAt: null,
        });

        deferred.resolve({
            event,
            relayUrl: "wss://relay.example.com/",
        });
        await promise;
    });

    it("stores a normalized resolved snapshot shape after a network fetch", async () => {
        const event = createEvent();
        const { resolver, contextFetchService } = createResolver();
        contextFetchService.fetchEventById.mockReturnValue({
            promise: Promise.resolve({
                event,
                relayUrl: "wss://fetched.example.com/",
            }),
            cancel: vi.fn(),
        });

        const snapshot = await resolver.ensureTarget(
            createDescriptor({
                targetEventId: event.id,
                authorHint: event.pubkey,
                relayHints: ["wss://relay.example.com/"],
            }),
        );

        expect(snapshot).toMatchObject({
            targetEventId: event.id,
            status: "resolved",
            event,
            profile: null,
            authorPubkey: event.pubkey,
            relayHints: ["wss://fetched.example.com/", "wss://relay.example.com/"],
            errorCode: null,
        });
        expect(typeof snapshot?.updatedAt).toBe("number");
    });

    it("resolves a cached record before hitting the network", async () => {
        const event = createEvent();
        const { resolver, postHistoryRepositoryImpl, contextFetchService } = createResolver();
        postHistoryRepositoryImpl.getByEventId.mockResolvedValue(createRecord(event));

        const snapshot = await resolver.ensureTarget(
            createDescriptor({
                targetEventId: event.id,
                authorHint: event.pubkey,
            }),
        );

        expect(snapshot?.status).toBe("resolved");
        expect(snapshot?.event?.id).toBe(event.id);
        expect(contextFetchService.fetchEventById).not.toHaveBeenCalled();
        expect(resolver.getTargetSnapshot(event.id)?.status).toBe("resolved");
    });

    it("applies a profile held before a cached target snapshot is created", async () => {
        const event = createEvent();
        const profile: ProfileData = {
            name: "known",
            displayName: "Known profile",
            picture: "https://example.com/known.png",
            npub: "npub1known",
            nprofile: "nprofile1known",
        };
        const { coordinator, getProfile } = createKnownProfileCoordinator(
            event.pubkey,
            profile,
        );
        const { resolver, postHistoryRepositoryImpl, contextFetchService } = createResolver({
            profileSyncCoordinator: coordinator,
        });
        postHistoryRepositoryImpl.getByEventId.mockResolvedValue(createRecord(event));

        const snapshot = await resolver.ensureTarget(createDescriptor({
            targetEventId: event.id,
            authorHint: event.pubkey,
        }));

        expect(snapshot?.profile).toBe(profile);
        expect(resolver.getTargetSnapshot(event.id)?.profile).toBe(profile);
        expect(getProfile).toHaveBeenCalledOnce();
        expect(contextFetchService.fetchEventById).not.toHaveBeenCalled();
    });

    it("applies a previously held profile after resolving a target from the network", async () => {
        const event = createEvent();
        const profile: ProfileData = {
            name: "network-known",
            displayName: "Network known profile",
            picture: "https://example.com/network-known.png",
            npub: "npub1networkknown",
            nprofile: "nprofile1networkknown",
        };
        const { coordinator, getProfile } = createKnownProfileCoordinator(
            event.pubkey,
            profile,
            [
                "wss://relay.example.com/",
                "wss://fetched.example.com/",
            ],
        );
        const { resolver, contextFetchService } = createResolver({
            profileSyncCoordinator: coordinator,
        });
        contextFetchService.fetchEventById.mockReturnValue({
            promise: Promise.resolve({
                event,
                relayUrl: "wss://fetched.example.com/",
            }),
            cancel: vi.fn(),
        });

        const snapshot = await resolver.ensureTarget(createDescriptor({
            targetEventId: event.id,
            authorHint: event.pubkey,
        }));

        expect(snapshot?.profile).toBe(profile);
        expect(resolver.getTargetSnapshot(event.id)?.profile).toBe(profile);
        expect(getProfile).toHaveBeenCalledOnce();
    });

    it("keeps a known profile while added relay hints trigger a refresh", async () => {
        const event = createEvent();
        const profile: ProfileData = {
            name: "known-before-refresh",
            displayName: "Known before refresh",
            picture: "https://example.com/known-before-refresh.png",
            npub: "npub1knownbeforerefresh",
            nprofile: "nprofile1knownbeforerefresh",
        };
        const { coordinator, getProfile } = createKnownProfileCoordinator(
            event.pubkey,
            profile,
        );
        const { resolver, contextFetchService } = createResolver({
            profileSyncCoordinator: coordinator,
        });
        contextFetchService.fetchEventById.mockReturnValue({
            promise: Promise.resolve({
                event,
                relayUrl: "wss://additional.example.com/",
            }),
            cancel: vi.fn(),
        });

        const snapshot = await resolver.ensureTarget(createDescriptor({
            targetEventId: event.id,
            authorHint: event.pubkey,
        }));

        expect(snapshot?.profile).toBe(profile);
        expect(getProfile).toHaveBeenCalledTimes(2);
        expect(getProfile).toHaveBeenLastCalledWith(event.pubkey, expect.objectContaining({
            forceRefresh: true,
            additionalRelays: [
                "wss://relay.example.com/",
                "wss://additional.example.com/",
            ],
        }));
    });

    it("does not apply a known profile to a resolved target with another author", async () => {
        const knownProfile: ProfileData = {
            name: "known-a",
            displayName: "Known A",
            picture: "https://example.com/a.png",
            npub: "npub1a",
            nprofile: "nprofile1a",
        };
        const { coordinator } = createKnownProfileCoordinator("a".repeat(64), knownProfile);
        const event = createEvent({
            id: "2".repeat(64),
            pubkey: "b".repeat(64),
        });
        const { resolver, postHistoryRepositoryImpl } = createResolver({
            profileSyncCoordinator: coordinator,
        });
        postHistoryRepositoryImpl.getByEventId.mockResolvedValue(createRecord(event));

        const snapshot = await resolver.ensureTarget(createDescriptor({
            targetEventId: event.id,
            authorHint: event.pubkey,
        }));

        expect(snapshot?.profile).toBeNull();
        expect(resolver.getTargetSnapshot(event.id)?.profile).toBeNull();
    });

    it("dedupes in-flight fetches for the same target across scopes", async () => {
        const event = createEvent();
        const deferred = createDeferred<{ event: NostrEvent | null; relayUrl: string | null }>();
        const cancel = vi.fn(() => {
            deferred.resolve({ event: null, relayUrl: null });
        });
        const { resolver, contextFetchService } = createResolver();
        contextFetchService.fetchEventById.mockReturnValue({
            promise: deferred.promise,
            cancel,
        });

        const firstPromise = resolver.ensureTarget(
            createDescriptor({
                targetEventId: event.id,
                authorHint: null,
                scopeKey: "scope-a",
            }),
        );
        const secondPromise = resolver.ensureTarget(
            createDescriptor({
                targetEventId: event.id,
                authorHint: null,
                scopeKey: "scope-b",
            }),
        );

        deferred.resolve({
            event,
            relayUrl: "wss://relay.example.com/",
        });

        const [firstSnapshot, secondSnapshot] = await Promise.all([
            firstPromise,
            secondPromise,
        ]);

        expect(firstSnapshot?.status).toBe("resolved");
        expect(secondSnapshot?.status).toBe("resolved");
        expect(contextFetchService.fetchEventById).toHaveBeenCalledTimes(1);
    });

    it("keeps a deduped fetch alive while another scope still watches the target", async () => {
        const event = createEvent();
        const deferred = createDeferred<{ event: NostrEvent | null; relayUrl: string | null }>();
        const cancel = vi.fn(() => {
            deferred.resolve({ event: null, relayUrl: null });
        });
        const { resolver, contextFetchService } = createResolver();
        contextFetchService.fetchEventById.mockReturnValue({
            promise: deferred.promise,
            cancel,
        });

        const firstPromise = resolver.ensureTarget(
            createDescriptor({
                targetEventId: event.id,
                authorHint: null,
                scopeKey: "scope-a",
            }),
        );
        const secondPromise = resolver.ensureTarget(
            createDescriptor({
                targetEventId: event.id,
                authorHint: null,
                scopeKey: "scope-b",
            }),
        );
        await flushMicrotasks();

        const scopeRevisionBeforeInvalidate = resolver.getScopeRevision("scope-a");
        resolver.invalidateScope("scope-a");
        expect(cancel).not.toHaveBeenCalled();
        expect(resolver.getScopeRevision("scope-a")).toBe(scopeRevisionBeforeInvalidate + 1);

        deferred.resolve({
            event,
            relayUrl: "wss://relay.example.com/",
        });

        const [firstSnapshot, secondSnapshot] = await Promise.all([
            firstPromise,
            secondPromise,
        ]);
        expect(firstSnapshot?.status).toBe("resolved");
        expect(secondSnapshot?.status).toBe("resolved");
        expect(contextFetchService.fetchEventById).toHaveBeenCalledTimes(1);
    });

    it("cancels the in-flight fetch when the last scope is invalidated", async () => {
        const deferred = createDeferred<{ event: NostrEvent | null; relayUrl: string | null }>();
        const cancel = vi.fn(() => {
            deferred.resolve({ event: null, relayUrl: null });
        });
        const { resolver, contextFetchService } = createResolver();
        contextFetchService.fetchEventById.mockReturnValue({
            promise: deferred.promise,
            cancel,
        });

        const promise = resolver.ensureTarget(createDescriptor({ authorHint: null }));
        await flushMicrotasks();

        resolver.invalidateScope("scope-a");
        await promise;

        expect(cancel).toHaveBeenCalledTimes(1);
    });

    it("retryTarget refetches a not-found snapshot and replaces it with the retried result", async () => {
        const event = createEvent();
        const { resolver, contextFetchService } = createResolver();
        contextFetchService.fetchEventById
            .mockReturnValueOnce({
                promise: Promise.resolve({
                    event: null,
                    relayUrl: null,
                }),
                cancel: vi.fn(),
            })
            .mockReturnValueOnce({
                promise: Promise.resolve({
                    event,
                    relayUrl: "wss://retried.example.com/",
                }),
                cancel: vi.fn(),
            });

        const descriptor = createDescriptor({
            targetEventId: event.id,
            authorHint: null,
        });

        const firstSnapshot = await resolver.ensureTarget(descriptor);
        const retriedSnapshot = await resolver.retryTarget(descriptor);

        expect(firstSnapshot?.status).toBe("not-found");
        expect(retriedSnapshot?.status).toBe("resolved");
        expect(retriedSnapshot?.event?.id).toBe(event.id);
        expect(contextFetchService.fetchEventById).toHaveBeenCalledTimes(2);
        expect(resolver.getTargetSnapshot(event.id)?.status).toBe("resolved");
    });

    it("preserves a resolved snapshot during background refresh misses", async () => {
        const event = createEvent();
        const { resolver, contextFetchService } = createResolver();
        contextFetchService.fetchEventById
            .mockReturnValueOnce({
                promise: Promise.resolve({
                    event,
                    relayUrl: "wss://relay.example.com/",
                }),
                cancel: vi.fn(),
            })
            .mockReturnValueOnce({
                promise: Promise.resolve({
                    event: null,
                    relayUrl: null,
                }),
                cancel: vi.fn(),
            });

        const descriptor = createDescriptor({
            targetEventId: event.id,
            authorHint: event.pubkey,
        });
        const firstSnapshot = await resolver.ensureTarget(descriptor);
        const secondSnapshot = await resolver.ensureTarget(descriptor, {
            force: true,
            background: true,
        });

        expect(firstSnapshot?.status).toBe("resolved");
        expect(secondSnapshot?.status).toBe("resolved");
        expect(resolver.getTargetSnapshot(event.id)?.status).toBe("resolved");
    });

    it("keeps a Sensitive kind 1 Structure as the related target without following its payload reference", async () => {
        const secretKey = generateSecretKey();
        const payload = finalizeEvent({
            kind: 36,
            created_at: 200,
            content: "sensitive body",
            tags: [["k", "1"]],
        }, secretKey) as NostrEvent;
        const structure = finalizeEvent({
            kind: 1,
            created_at: payload.created_at,
            content: "",
            tags: [["content-warning", "Spoiler"], ["c", payload.id]],
        }, secretKey) as NostrEvent;
        const { resolver, contextFetchService } = createResolver();
        contextFetchService.fetchEventById.mockImplementation((_rxNostr, { eventId }) => ({
            promise: Promise.resolve({
                event: eventId === structure.id ? structure : payload,
                relayUrl: "wss://relay.example.com/",
            }),
            cancel: vi.fn(),
        }));

        const snapshot = await resolver.ensureTarget(createDescriptor({
            targetEventId: structure.id,
            authorHint: structure.pubkey,
        }));

        expect(snapshot?.status).toBe("resolved");
        expect(snapshot?.event).toEqual(structure);
        expect(snapshot?.event?.kind).toBe(1);
        expect(contextFetchService.fetchEventById).toHaveBeenCalledTimes(1);
    });

    it("does not use payload source relay as Structure relay evidence", async () => {
        const secretKey = generateSecretKey();
        const payload = finalizeEvent({
            kind: 36,
            created_at: 200,
            content: "sensitive body without CW metadata",
            tags: [["k", "1"]],
        }, secretKey) as NostrEvent;
        const structure = finalizeEvent({
            kind: 1,
            created_at: 250,
            content: "",
            tags: [
                ["content-warning", "Sensitive fixture"],
                ["c", payload.id, "wss://payload-hint.example/"],
            ],
        }, secretKey) as NostrEvent;
        const { resolver, contextFetchService } = createResolver();
        contextFetchService.fetchEventById.mockImplementation((_rxNostr, { eventId }) => ({
            promise: Promise.resolve({
                event: eventId === structure.id ? structure : payload,
                relayUrl: eventId === structure.id
                    ? "wss://structure-source.example/"
                    : "wss://payload-source.example/",
            }),
            cancel: vi.fn(),
        }));

        const descriptorHints = Array.from(
            { length: 12 },
            (_, index) => `wss://pointer-${index}.example/`,
        );
        const snapshot = await resolver.ensureTarget(createDescriptor({
            targetEventId: structure.id,
            authorHint: structure.pubkey,
            relayHints: descriptorHints,
        }));

        expect(snapshot?.event).toEqual(structure);
        expect(snapshot?.relayHints?.[0]).toBe("wss://structure-source.example/");
        expect(snapshot?.relayHints).not.toContain("wss://payload-hint.example/");
        expect(contextFetchService.fetchEventById).toHaveBeenCalledTimes(1);
    });

    it("uses the Sensitive Structure's own local relay evidence", async () => {
        const secretKey = generateSecretKey();
        const payload = finalizeEvent({
            kind: 36,
            created_at: 200,
            content: "sensitive body",
            tags: [["k", "1"]],
        }, secretKey) as NostrEvent;
        const structure = finalizeEvent({
            kind: 1,
            created_at: 250,
            content: "",
            tags: [
                ["content-warning", "Sensitive fixture"],
                ["c", payload.id, "wss://payload-hint.example/"],
            ],
        }, secretKey) as NostrEvent;
        const { resolver, postHistoryRepositoryImpl, contextFetchService } = createResolver();
        postHistoryRepositoryImpl.getByEventId.mockImplementation(async (eventId) => {
            const event = eventId === structure.id ? structure
                : eventId === payload.id ? payload
                    : null;
            if (!event) return null;
            const record = createRecord(event);
            record.relayHints = [eventId === structure.id
                ? "wss://structure-record.example/"
                : "wss://payload-record.example/"];
            return record;
        });

        const snapshot = await resolver.ensureTarget(createDescriptor({
            targetEventId: structure.id,
            authorHint: structure.pubkey,
            relayHints: ["wss://pointer-only.example/"],
        }));

        expect(snapshot?.event).toEqual(structure);
        expect(snapshot?.relayHints).toContain("wss://structure-record.example/");
        expect(snapshot?.relayHints).not.toContain("wss://payload-hint.example/");
        expect(snapshot?.relayHints).toContain("wss://pointer-only.example/");
        expect(contextFetchService.fetchEventById).not.toHaveBeenCalled();
    });

    it("does not treat a payload-only deletion as a deleted Structure target", async () => {
        const secretKey = generateSecretKey();
        const payload = finalizeEvent({
            kind: 36,
            created_at: 200,
            content: "sensitive body",
            tags: [["k", "1"]],
        }, secretKey) as NostrEvent;
        const structure = finalizeEvent({
            kind: 1,
            created_at: payload.created_at,
            content: "",
            tags: [["content-warning"], ["c", payload.id]],
        }, secretKey) as NostrEvent;
        const deletionRepository = {
            getDeletedTargets: vi.fn().mockResolvedValue(new Map([
                [payload.pubkey, new Set([payload.id])],
            ])),
            upsertValidDeletionRequests: vi.fn().mockResolvedValue({
                insertedCount: 0,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            }),
        };
        const { resolver, contextFetchService } = createResolver({
            deletionRequestsRepositoryImpl: deletionRepository,
        });
        contextFetchService.fetchEventById.mockImplementation((_rxNostr, { eventId }) => ({
            promise: Promise.resolve({
                event: eventId === structure.id ? structure : payload,
                relayUrl: "wss://relay.example.com/",
            }),
            cancel: vi.fn(),
        }));

        const snapshot = await resolver.ensureTarget(createDescriptor({
            targetEventId: structure.id,
            authorHint: structure.pubkey,
        }));

        expect(snapshot?.status).toBe("resolved");
        expect(snapshot?.event).toEqual(structure);
        expect(resolver.getTargetSnapshot(structure.id)?.event).toEqual(structure);
    });

    it("未検証pendingがauthorHintに一致しても取得前に削除済みと判定しない", async () => {
        const dbName = `${EHAGAKI_DB_NAME}-related-target-pending-${Date.now()}`;
        const db = new EHagakiDB(dbName);
        const deletionRepository = new DexiePostHistoryDeletionRequestsRepository(db, () => 1000);
        const event = createEvent();
        await deletionRepository.upsertImportedDeletionEvents({
            ownerPubkeyHex: event.pubkey,
            deletionEvents: [{ event: {
                id: "5".repeat(64),
                pubkey: event.pubkey,
                kind: 5,
                content: "",
                tags: [["e", event.id]],
                created_at: 200,
                sig: "c".repeat(128),
            } }],
        });
        const { resolver, contextFetchService } = createResolver({
            deletionRequestsRepositoryImpl: deletionRepository,
        });
        contextFetchService.fetchEventById.mockReturnValue({
            promise: Promise.resolve({
                event,
                relayUrl: "wss://relay.example.com/",
            }),
            cancel: vi.fn(),
        });

        try {
            const snapshot = await resolver.ensureTarget(createDescriptor({
                targetEventId: event.id,
                authorHint: event.pubkey,
            }));

            expect(contextFetchService.fetchEventById).toHaveBeenCalledTimes(1);
            expect(snapshot?.status).toBe("resolved");
            expect(snapshot?.event?.id).toBe(event.id);
        } finally {
            db.close();
            await Dexie.delete(dbName);
        }
    });

    it("resolves kind 9735 targets by fetching zap sender, warming recipient, evicting authorHint profile, and keeping wire authorPubkey for deletions", async () => {
        const senderKey = generateSecretKey();
        const senderPubkey = getPublicKey(senderKey);
        const recipientPubkey = "b".repeat(64);
        const request = finalizeEvent({
            kind: 9734,
            created_at: 1_700_000_000,
            content: "Nice!",
            tags: [["relays", "wss://zap-relay.example"], ["p", recipientPubkey], ["amount", "21000"]],
        }, senderKey);
        const receiptEvent = finalizeEvent({
            kind: 9735,
            created_at: 1_700_000_010,
            content: "",
            tags: [
                ["p", recipientPubkey],
                ["P", senderPubkey],
                ["bolt11", `lnbc210n1${"p".repeat(60)}`],
                ["description", JSON.stringify(request)],
            ],
        }, zapServiceKey) as NostrEvent;

        const signerProfile: ProfileData = {
            name: "Alby",
            displayName: "Alby Zapper",
            picture: "https://example.com/alby.png",
            npub: "npub1alby",
            nprofile: "nprofile1alby",
        };
        const senderProfile: ProfileData = {
            name: "sender",
            displayName: "Zap Sender",
            picture: "https://example.com/sender.png",
            npub: "npub1sender",
            nprofile: "nprofile1sender",
        };
        const recipientProfile: ProfileData = {
            name: "recipient",
            displayName: "Zap Recipient",
            picture: "",
            npub: "npub1recipient",
            nprofile: "nprofile1recipient",
        };

        const ensuredCalls: Array<{ pubkey: string; relayHints?: string[] }> = [];
        const listeners = new Set<(pubkey: string, profile: ProfileData) => void>();
        const subscribe = vi.fn((_pubkey: string, callback: (profile: ProfileData | null) => void) => {
            return () => undefined;
        });
        const deferred = createDeferred<{ event: NostrEvent | null; relayUrl: string | null }>();
        const innerCoordinator = createPostHistoryProfileSyncCoordinator({
            getShow: () => true,
            getRxNostr: () => undefined,
            profileCache: {
                getProfile: vi.fn(async (pubkey: string) => {
                    if (pubkey === ZAP_SERVICE_PUBKEY) return signerProfile;
                    if (pubkey === senderPubkey) return senderProfile;
                    if (pubkey === recipientPubkey) return recipientProfile;
                    return null;
                }),
                subscribe,
            },
        });
        const profileSyncCoordinator: PostHistoryProfileSyncCoordinator = {
            ensureProfile(pubkey, relayHints) {
                ensuredCalls.push({ pubkey, relayHints });
                return innerCoordinator.ensureProfile(pubkey, relayHints);
            },
            subscribe(listener) {
                listeners.add(listener);
                const unsub = innerCoordinator.subscribe((pubkey, profile) => {
                    listener(pubkey, profile);
                });
                return () => {
                    listeners.delete(listener);
                    unsub();
                };
            },
            reset: () => innerCoordinator.reset(),
            dispose: () => innerCoordinator.dispose(),
        };

        const deletionRepository = {
            getDeletedTargets: vi.fn().mockResolvedValue(new Map()),
            upsertValidDeletionRequests: vi.fn().mockResolvedValue({
                insertedCount: 0,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: 0,
            }),
        };
        const { resolver, contextFetchService } = createResolver({
            profileSyncCoordinator,
            deletionRequestsRepositoryImpl: deletionRepository,
        });
        contextFetchService.fetchEventById.mockReturnValue({
            promise: deferred.promise,
            cancel: vi.fn(),
        });

        try {
            const pending = resolver.ensureTarget(createDescriptor({
                targetEventId: receiptEvent.id,
                authorHint: ZAP_SERVICE_PUBKEY,
                relayHints: ["wss://relay.example.com/"],
            }));
            await flushMicrotasks();

            // Simulate a pre-resolution profile emission for the authorHint (LNURL signer).
            for (const listener of listeners) {
                listener(ZAP_SERVICE_PUBKEY, signerProfile);
            }
            expect(resolver.getTargetSnapshot(receiptEvent.id)?.profile).toEqual(signerProfile);

            deferred.resolve({ event: receiptEvent, relayUrl: "wss://relay.example.com/" });
            const snapshot = await pending;
            // Immediately after resolution, the stale authorHint profile is evicted before sender profile arrives.
            expect(snapshot?.profile).toBeNull();
            await flushMicrotasks();

            const resolvedWithProfile = resolver.getTargetSnapshot(receiptEvent.id);
            expect(resolvedWithProfile?.status).toBe("resolved");
            expect(resolvedWithProfile?.authorPubkey).toBe(ZAP_SERVICE_PUBKEY);
            expect(resolvedWithProfile?.profile).toEqual(senderProfile);
            expect(ensuredCalls).toEqual(expect.arrayContaining([
                expect.objectContaining({
                    pubkey: senderPubkey,
                    relayHints: ["wss://relay.example.com/", "wss://zap-relay.example/"],
                }),
                expect.objectContaining({
                    pubkey: recipientPubkey,
                    relayHints: ["wss://relay.example.com/", "wss://zap-relay.example/"],
                }),
            ]));
            expect(ensuredCalls.some((call) => call.pubkey === ZAP_SERVICE_PUBKEY)).toBe(false);
            expect(deletionRepository.getDeletedTargets).toHaveBeenCalledWith([
                { targetAuthorPubkey: ZAP_SERVICE_PUBKEY, targetEventId: receiptEvent.id },
            ]);
        } finally {
            resolver.reset();
        }
    });

    it("evicts any pre-resolution authorHint profile and skips profile fetch for invalid kind 9735 receipts", async () => {
        const base = signedZapReceipt({ recipient: "b".repeat(64) });
        expect(base.pubkey).toBe(ZAP_SERVICE_PUBKEY);
        const invalidReceipt = finalizeEvent({
            kind: 9735,
            created_at: 1_700_000_010,
            content: "",
            tags: [["p", "b".repeat(64)], ["description", "{broken"]],
        }, zapServiceKey) as NostrEvent;

        const signerProfile: ProfileData = {
            name: "Alby",
            displayName: "Alby Zapper",
            picture: "https://example.com/alby.png",
            npub: "npub1alby",
            nprofile: "nprofile1alby",
        };
        const ensuredPubkeys: string[] = [];
        const listeners = new Set<(pubkey: string, profile: ProfileData) => void>();
        const deferred = createDeferred<{ event: NostrEvent | null; relayUrl: string | null }>();
        const profileSyncCoordinator: PostHistoryProfileSyncCoordinator = {
            ensureProfile(pubkey) {
                ensuredPubkeys.push(pubkey);
                return null;
            },
            subscribe(listener) {
                listeners.add(listener);
                return () => listeners.delete(listener);
            },
            reset: vi.fn(),
            dispose: vi.fn(),
        };
        const { resolver, contextFetchService } = createResolver({ profileSyncCoordinator });
        contextFetchService.fetchEventById.mockReturnValue({
            promise: deferred.promise,
            cancel: vi.fn(),
        });

        try {
            const pending = resolver.ensureTarget(createDescriptor({
                targetEventId: invalidReceipt.id,
                authorHint: ZAP_SERVICE_PUBKEY,
            }));
            await flushMicrotasks();

            for (const listener of listeners) {
                listener(ZAP_SERVICE_PUBKEY, signerProfile);
            }
            expect(resolver.getTargetSnapshot(invalidReceipt.id)?.profile).toEqual(signerProfile);

            deferred.resolve({ event: invalidReceipt, relayUrl: "wss://relay.example.com/" });
            const snapshot = await pending;
            await flushMicrotasks();

            expect(snapshot?.status).toBe("resolved");
            expect(snapshot?.profile).toBeNull();
            expect(ensuredPubkeys).toEqual([]);
        } finally {
            resolver.reset();
        }
    });
});
