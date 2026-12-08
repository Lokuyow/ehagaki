import { beforeEach, describe, expect, it, vi } from "vitest";
import {
    profileMetadataCache,
    profileMetadataCacheInternals,
} from "../../lib/profileMetadataCache.svelte";
import { BOOTSTRAP_RELAYS, FALLBACK_RELAYS } from "../../lib/relayLists";
import { profilesRepository } from "../../lib/storage/profilesRepository";
import type {
    ProfileEventCandidate,
    ProfileUpsertDecision,
    ProfileUpsertResult,
} from "../../lib/storage/profilesRepository";
import type { ProfileRecord } from "../../lib/storage/ehagakiDb";
import type { ProfileData } from "../../lib/types";
import { createProfileData } from "../profileTestUtils";
import { observeReactiveProfileEntry } from "../helpers/profileMetadataCacheReactivityHarness.svelte";

const repositoryMock = vi.hoisted(() => ({
    get: vi.fn(),
    bulkGetRecords: vi.fn(),
    put: vi.fn(),
    upsertCandidate: vi.fn(),
    delete: vi.fn(),
}));

vi.mock("../../lib/storage/profilesRepository", () => ({
    profilesRepository: repositoryMock,
    profileRecordToProfileData: (record: ProfileRecord): ProfileData => ({
        name: record.name,
        displayName: record.displayName,
        picture: record.pictureUrl,
        npub: record.npub,
        nprofile: record.nprofile,
        profileRelays: record.profileRelays,
        fetchedAt: record.fetchedAt,
        updatedAtFromEvent: record.updatedAtFromEvent,
    }),
}));

const pubkey = "a".repeat(64);
const otherPubkey = "b".repeat(64);
const eventId = "1".repeat(64);

function createProfile(overrides: Partial<ProfileData> = {}): ProfileData {
    return createProfileData({
        name: "Cached",
        displayName: "Cached User",
        picture: "https://example.com/cached.png?profile=true",
        npub: "npub1cached",
        nprofile: "nprofile1cached",
        ...overrides,
    });
}

function createProfileRecord(
    pubkeyHex: string,
    overrides: Partial<ProfileRecord> = {},
): ProfileRecord {
    return {
        pubkeyHex,
        name: "Stored",
        displayName: "Stored User",
        pictureUrl: "https://example.com/stored.png?profile=true",
        npub: `npub-${pubkeyHex.slice(0, 8)}`,
        nprofile: `nprofile-${pubkeyHex.slice(0, 8)}`,
        fetchedAt: Date.now(),
        updatedAt: Date.now(),
        schemaVersion: 2,
        ...overrides,
    };
}

function createRxNostrReturningProfile(input: {
    content: Record<string, unknown>;
    createdAt: number;
    eventId?: string;
    relay?: string;
}) {
    const subscribe = vi.fn((observer: {
        next?: (packet: unknown) => void;
        complete?: () => void;
    }) => {
        observer.next?.({
            event: {
                id: input.eventId ?? eventId,
                kind: 0,
                pubkey,
                content: JSON.stringify(input.content),
                created_at: input.createdAt,
            },
            from: input.relay ?? "wss://relay.example.com/",
        });
        observer.complete?.();
        return {
            unsubscribe: vi.fn(),
        };
    });
    const use = vi.fn(() => ({ subscribe }));

    return {
        use,
        subscribe,
    };
}

function createRxNostrFromPackets(packets: Array<{
    content: Record<string, unknown>;
    createdAt: number;
    eventId?: string;
    relay?: string;
}>) {
    const subscribe = vi.fn((observer: {
        next?: (packet: unknown) => void;
        complete?: () => void;
    }) => {
        for (const packet of packets) {
            observer.next?.({
                event: {
                    id: packet.eventId ?? eventId,
                    kind: 0,
                    pubkey,
                    content: JSON.stringify(packet.content),
                    created_at: packet.createdAt,
                },
                from: packet.relay ?? "wss://relay.example.com/",
            });
        }
        observer.complete?.();
        return { unsubscribe: vi.fn() };
    });
    const use = vi.fn(() => ({ subscribe }));
    return { use, subscribe };
}

function createRxNostrWithoutProfile() {
    const subscribe = vi.fn((observer: { complete?: () => void }) => {
        observer.complete?.();
        return { unsubscribe: vi.fn() };
    });
    const use = vi.fn(() => ({ subscribe }));
    return { use, subscribe };
}

interface TierTestPacket {
    pubkey?: string;
    content: Record<string, unknown>;
    createdAt: number;
    eventId?: string;
    relay?: string;
}

function createTieredRxNostr(
    respond: (relays: string[], callIndex: number) => TierTestPacket[],
) {
    const calls: Array<{ relays: string[]; authors: string[] }> = [];
    const use = vi.fn((rxReq: { emit: (filter: { authors?: string[] }) => void }, options: {
        on: { relays: string[] };
    }) => {
        const call = {
            relays: [...options.on.relays],
            authors: [] as string[],
        };
        const callIndex = calls.push(call) - 1;
        const originalEmit = rxReq.emit.bind(rxReq);
        rxReq.emit = (filter) => {
            call.authors = [...(filter.authors ?? [])];
            originalEmit(filter);
        };

        return {
            subscribe: (observer: {
                next?: (packet: unknown) => void;
                complete?: () => void;
            }) => {
                queueMicrotask(() => {
                    for (const packet of respond(call.relays, callIndex)) {
                        observer.next?.({
                            event: {
                                id: packet.eventId ?? eventId,
                                kind: 0,
                                pubkey: packet.pubkey ?? pubkey,
                                content: JSON.stringify(packet.content),
                                created_at: packet.createdAt,
                            },
                            from: packet.relay ?? call.relays[0],
                        });
                    }
                    observer.complete?.();
                });
                return { unsubscribe: vi.fn() };
            },
        };
    });

    return { use, calls };
}

function createNonCompletingRxNostr() {
    const calls: Array<{ relays: string[]; authors: string[] }> = [];
    const use = vi.fn((rxReq: { emit: (filter: { authors?: string[] }) => void }, options: {
        on: { relays: string[] };
    }) => {
        const call = {
            relays: [...options.on.relays],
            authors: [] as string[],
        };
        calls.push(call);
        const originalEmit = rxReq.emit.bind(rxReq);
        rxReq.emit = (filter) => {
            call.authors = [...(filter.authors ?? [])];
            originalEmit(filter);
        };
        return {
            subscribe: () => ({ unsubscribe: vi.fn() }),
        };
    });
    return { use, calls };
}

function createChunkFairnessRxNostr() {
    const calls: Array<{ relays: string[]; authors: string[] }> = [];
    let activeRequests = 0;
    let maxActiveRequests = 0;
    const use = vi.fn((rxReq: { emit: (filter: { authors?: string[] }) => void }, options: {
        on: { relays: string[] };
    }) => {
        const call = {
            relays: [...options.on.relays],
            authors: [] as string[],
        };
        const callIndex = calls.push(call) - 1;
        const originalEmit = rxReq.emit.bind(rxReq);
        rxReq.emit = (filter) => {
            call.authors = [...(filter.authors ?? [])];
            originalEmit(filter);
        };

        return {
            subscribe: (observer: {
                next?: (packet: unknown) => void;
                complete?: () => void;
            }) => {
                let active = true;
                activeRequests += 1;
                maxActiveRequests = Math.max(maxActiveRequests, activeRequests);

                if (callIndex >= 2) {
                    queueMicrotask(() => {
                        if (callIndex === 2) {
                            call.authors.forEach((author, index) => {
                                observer.next?.({
                                    event: {
                                        id: (101 + index).toString(16).padStart(64, "0"),
                                        kind: 0,
                                        pubkey: author,
                                        content: JSON.stringify({ name: `Later ${index}` }),
                                        created_at: 100,
                                    },
                                    from: call.relays[0],
                                });
                            });
                        }
                        observer.complete?.();
                    });
                }

                return {
                    unsubscribe: vi.fn(() => {
                        if (!active) {
                            return;
                        }
                        active = false;
                        activeRequests -= 1;
                    }),
                };
            },
        };
    });

    return {
        use,
        calls,
        getActiveRequests: () => activeRequests,
        getMaxActiveRequests: () => maxActiveRequests,
    };
}

function createErroringRxNostr() {
    const calls: Array<{ relays: string[]; authors: string[] }> = [];
    const use = vi.fn((rxReq: { emit: (filter: { authors?: string[] }) => void }, options: {
        on: { relays: string[] };
    }) => {
        const call = {
            relays: [...options.on.relays],
            authors: [] as string[],
        };
        calls.push(call);
        const originalEmit = rxReq.emit.bind(rxReq);
        rxReq.emit = (filter) => {
            call.authors = [...(filter.authors ?? [])];
            originalEmit(filter);
        };
        return {
            subscribe: (observer: { error?: (error: Error) => void }) => {
                queueMicrotask(() => observer.error?.(new Error("network failed")));
                return { unsubscribe: vi.fn() };
            },
        };
    });
    return { use, calls };
}

function createConnectionStateFailureRxNostr(state: "error" | "rejected") {
    const calls: Array<{ relays: string[]; authors: string[] }> = [];
    let emitted = false;
    const createConnectionStateObservable = vi.fn(() => ({
        subscribe: (observer: { next?: (packet: unknown) => void }) => {
            if (!emitted) {
                emitted = true;
                observer.next?.({ from: BOOTSTRAP_RELAYS[0], state });
            }
            return { unsubscribe: vi.fn() };
        },
    }));
    const use = vi.fn((rxReq: { emit: (filter: { authors?: string[] }) => void }, options: {
        on: { relays: string[] };
    }) => {
        const call = {
            relays: [...options.on.relays],
            authors: [] as string[],
        };
        calls.push(call);
        const originalEmit = rxReq.emit.bind(rxReq);
        rxReq.emit = (filter) => {
            call.authors = [...(filter.authors ?? [])];
            originalEmit(filter);
        };
        return {
            subscribe: (observer: { complete?: () => void }) => {
                observer.complete?.();
                return { unsubscribe: vi.fn() };
            },
        };
    });
    return { use, calls, createConnectionStateObservable };
}

function createUpsertResult(
    candidate: ProfileEventCandidate,
    decision: ProfileUpsertDecision = "replaced",
    profile: ProfileData = candidate.profile,
): ProfileUpsertResult {
    const currentEventConfirmed = decision === "inserted"
        || decision === "replaced"
        || decision === "kept-existing"
        || decision === "merged-same-event";
    const acceptedProfile = {
        ...profile,
        fetchedAt: profile.fetchedAt ?? candidate.fetchedAt,
        updatedAtFromEvent: profile.updatedAtFromEvent ?? candidate.updatedAtFromEvent,
    };
    return {
        decision,
        acceptedRecord: {
            pubkeyHex: candidate.pubkeyHex,
            name: acceptedProfile.name,
            displayName: acceptedProfile.displayName,
            pictureUrl: acceptedProfile.picture,
            npub: acceptedProfile.npub,
            nprofile: acceptedProfile.nprofile,
            profileRelays: acceptedProfile.profileRelays,
            fetchedAt: acceptedProfile.fetchedAt!,
            updatedAtFromEvent: acceptedProfile.updatedAtFromEvent,
            sourceEventId: currentEventConfirmed ? candidate.sourceEventId : "0".repeat(64),
            updatedAt: Date.now(),
            schemaVersion: 2,
        },
        acceptedProfile,
        currentEventConfirmed,
    };
}

function createDeferred<T>() {
    let resolve!: (value: T) => void;
    let reject!: (reason?: unknown) => void;
    const promise = new Promise<T>((resolvePromise, rejectPromise) => {
        resolve = resolvePromise;
        reject = rejectPromise;
    });
    return { promise, resolve, reject };
}

async function flushProfileBatch(): Promise<void> {
    await Promise.resolve();
    await vi.advanceTimersByTimeAsync(31);
    await Promise.resolve();
}

async function createTemporaryEntry(input: {
    name?: string;
    createdAt?: number;
    relay?: string;
} = {}): Promise<ProfileData> {
    repositoryMock.get.mockRejectedValue(new Error("read failed"));
    repositoryMock.upsertCandidate.mockRejectedValueOnce(new Error("write failed"));
    const rxNostr = createRxNostrReturningProfile({
        content: { name: input.name ?? "Temporary" },
        createdAt: input.createdAt ?? 100,
        relay: input.relay ?? "wss://temporary.example.com/",
    });

    const pending = profileMetadataCache.getProfile(pubkey, {
        rxNostr: rxNostr as never,
        forceRefresh: true,
    });
    await flushProfileBatch();
    const profile = await pending;
    if (!profile) {
        throw new Error("Temporary profile fixture was not created");
    }
    expect(profileMetadataCache.getReactiveEntry(pubkey)?.persistence).toBe("temporary");
    return profile;
}

describe("profileMetadataCache", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        vi.setSystemTime(1_000_000);
        profileMetadataCacheInternals.resetForTests();
        repositoryMock.get.mockReset();
        repositoryMock.bulkGetRecords.mockReset();
        repositoryMock.put.mockReset();
        repositoryMock.upsertCandidate.mockReset();
        repositoryMock.delete.mockReset();
        repositoryMock.get.mockResolvedValue(null);
        repositoryMock.bulkGetRecords.mockResolvedValue([]);
        repositoryMock.upsertCandidate.mockImplementation(
            async (_pubkey: string, candidate: ProfileEventCandidate) => createUpsertResult(candidate),
        );
    });


    it("cancels a queued history-only batch without negative caching", async () => {
        const abort = new AbortController(), rxNostr = createRxNostrReturningProfile({ content: { name: "Late" }, createdAt: 20 });
        const pending = profileMetadataCache.getProfile(pubkey, { rxNostr: rxNostr as never, forceRefresh: true, signal: abort.signal });
        await Promise.resolve(); await Promise.resolve();
        abort.abort();
        await flushProfileBatch();
        expect(await pending).toBeNull();
        expect(rxNostr.use).not.toHaveBeenCalled();
        expect(profileMetadataCache.getReactiveEntry(pubkey)).toBeNull();
    });
    it("releases only the aborted consumer while another consumer shares the relay request", async () => {
        const abort = new AbortController(), unsubscribe = vi.fn();
        let observer: { next?: (packet: unknown) => void; complete?: () => void } = {};
        const rxNostr = { use: vi.fn(() => ({ subscribe: (value: typeof observer) => { observer = value; return { unsubscribe }; } })) };
        const history = profileMetadataCache.getProfile(pubkey, { rxNostr: rxNostr as never, forceRefresh: true, signal: abort.signal });
        const other = profileMetadataCache.getProfile(pubkey, { rxNostr: rxNostr as never, forceRefresh: true });
        await flushProfileBatch();
        abort.abort();
        expect(await history).toBeNull();
        expect(unsubscribe).not.toHaveBeenCalled();
        observer.next?.({ event: { id: eventId, kind: 0, pubkey, content: JSON.stringify({ name: "Other" }), created_at: 20 }, from: BOOTSTRAP_RELAYS[0] });
        observer.complete?.();
        expect(await other).toMatchObject({ name: "Other" });
        expect(rxNostr.use).toHaveBeenCalledTimes(1);
    });
    it("stops the last consumer's relay and follow-up requests without storing a negative result", async () => {
        const abort = new AbortController(), unsubscribe = vi.fn();
        const rxNostr = { use: vi.fn(() => ({ subscribe: () => ({ unsubscribe }) })) };
        const pending = profileMetadataCache.getProfile(pubkey, { rxNostr: rxNostr as never, forceRefresh: true, signal: abort.signal, additionalRelays: ["wss://hint.example.com"] });
        await flushProfileBatch();
        abort.abort();
        expect(await pending).toBeNull();
        await flushProfileBatch();
        expect(unsubscribe).toHaveBeenCalledTimes(1);
        expect(rxNostr.use).toHaveBeenCalledTimes(1);
        expect(profileMetadataCache.getReactiveEntry(pubkey)).toBeNull();
    });
    it("revalidates stale Dexie profiles after reload using the persisted fetchedAt", async () => {
        const staleFetchedAt = Date.now() - profileMetadataCacheInternals.PROFILE_CACHE_STALE_MS - 1;
        repositoryMock.get.mockResolvedValue(createProfile({
            fetchedAt: staleFetchedAt,
            updatedAtFromEvent: 10,
            profileRelays: ["wss://profile-relay.example.com/"],
        }));
        repositoryMock.put.mockResolvedValue(undefined);
        const rxNostr = createRxNostrReturningProfile({
            content: {
                name: "Fresh",
                display_name: "Fresh User",
                picture: "https://example.com/fresh.png",
            },
            createdAt: 20,
            relay: "wss://profile-relay.example.com/",
        });

        const seen: Array<ProfileData | null> = [];
        const unsubscribe = profileMetadataCache.subscribe(pubkey, (profile) => {
            seen.push(profile);
        });

        const initial = await profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            allowBackgroundRefresh: true,
        });
        await flushProfileBatch();

        expect(initial?.name).toBe("Cached");
        expect(rxNostr.use).toHaveBeenCalledWith(expect.anything(), {
            on: { relays: BOOTSTRAP_RELAYS },
        });
        expect(profilesRepository.upsertCandidate).toHaveBeenCalledWith(
            pubkey,
            expect.objectContaining({
                pubkeyHex: pubkey,
                profile: expect.objectContaining({
                    name: "Fresh",
                    displayName: "Fresh User",
                }),
                sourceEventId: eventId,
                updatedAtFromEvent: 20,
                observedRelays: ["wss://profile-relay.example.com/"],
            }),
        );
        expect(seen.map((profile) => profile?.name)).toEqual(["Cached", "Cached", "Fresh"]);

        unsubscribe();
    });

    it("does not overwrite a newer cached profile with an older kind:0 event", async () => {
        repositoryMock.get.mockResolvedValue(createProfile({
            name: "Current",
            fetchedAt: Date.now() - profileMetadataCacheInternals.PROFILE_CACHE_STALE_MS - 1,
            updatedAtFromEvent: 30,
        }));
        repositoryMock.upsertCandidate.mockImplementation(
            async (_pubkey: string, candidate: ProfileEventCandidate) => createUpsertResult(
                candidate,
                "rejected-older",
                createProfile({
                    name: "Current",
                    fetchedAt: Date.now() - profileMetadataCacheInternals.PROFILE_CACHE_STALE_MS - 1,
                    updatedAtFromEvent: 30,
                }),
            ),
        );
        const rxNostr = createRxNostrReturningProfile({
            content: {
                name: "Older",
                picture: "https://example.com/older.png",
            },
            createdAt: 20,
        });

        const result = await profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            allowBackgroundRefresh: true,
        });
        await flushProfileBatch();

        expect(result?.name).toBe("Current");
        expect(profilesRepository.upsertCandidate).toHaveBeenCalledTimes(2);
        expect((await profileMetadataCache.getProfile(pubkey))?.name).toBe("Current");
    });

    it("does not publish a network candidate before the repository accepts it", async () => {
        const deferred = createDeferred<ProfileUpsertResult>();
        let receivedCandidate: ProfileEventCandidate | null = null;
        repositoryMock.upsertCandidate.mockImplementation(
            async (_pubkey: string, candidate: ProfileEventCandidate) => {
                receivedCandidate = candidate;
                return deferred.promise;
            },
        );
        const rxNostr = createRxNostrReturningProfile({
            content: { name: "Network" },
            createdAt: 20,
        });
        const seen: Array<ProfileData | null> = [];
        const unsubscribe = profileMetadataCache.subscribe(pubkey, (profile) => seen.push(profile));

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
        });
        await flushProfileBatch();

        expect(receivedCandidate).not.toBeNull();
        expect(seen).toEqual([]);
        deferred.resolve(createUpsertResult(receivedCandidate!));

        await expect(pending).resolves.toMatchObject({ name: "Network" });
        expect(seen.map((profile) => profile?.name)).toEqual(["Network"]);
        unsubscribe();
    });

    it("runs the legacy-compatible repository read before force-refresh network access", async () => {
        const deferredGet = createDeferred<ProfileData | null>();
        repositoryMock.get.mockReturnValue(deferredGet.promise);
        const rxNostr = createRxNostrReturningProfile({
            content: { name: "Network" },
            createdAt: 20,
        });

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
        });
        await Promise.resolve();
        expect(profilesRepository.get).toHaveBeenCalledWith(pubkey);
        expect(rxNostr.use).not.toHaveBeenCalled();

        deferredGet.resolve(createProfile({ name: "Legacy" }));
        await flushProfileBatch();
        await expect(pending).resolves.toMatchObject({ name: "Network" });
        expect(repositoryMock.get.mock.invocationCallOrder[0]).toBeLessThan(
            rxNostr.use.mock.invocationCallOrder[0],
        );
    });

    it("keeps a persisted snapshot when force-refresh finds no network event", async () => {
        const snapshot = createProfile({
            name: "Persisted",
            fetchedAt: Date.now() - profileMetadataCacheInternals.PROFILE_CACHE_STALE_MS - 1,
            updatedAtFromEvent: 30,
        });
        repositoryMock.get.mockResolvedValue(snapshot);
        const rxNostr = createRxNostrWithoutProfile();

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toMatchObject({ name: "Persisted" });
        expect(profileMetadataCache.getReactiveEntry(pubkey)).toMatchObject({
            status: "hit",
            persistence: "persisted",
            profile: expect.objectContaining({ name: "Persisted" }),
        });
        expect(profilesRepository.upsertCandidate).not.toHaveBeenCalled();
    });

    it("keeps an existing snapshot when repository commit fails", async () => {
        repositoryMock.get.mockResolvedValue(createProfile({
            name: "Existing",
            updatedAtFromEvent: 30,
        }));
        repositoryMock.upsertCandidate.mockRejectedValue(new Error("write failed"));
        const rxNostr = createRxNostrReturningProfile({
            content: { name: "Uncommitted" },
            createdAt: 40,
        });
        const seen: Array<ProfileData | null> = [];
        const unsubscribe = profileMetadataCache.subscribe(pubkey, (profile) => seen.push(profile));

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toMatchObject({ name: "Existing" });
        expect(seen.map((profile) => profile?.name)).toEqual(["Existing"]);
        expect(profileMetadataCache.getReactiveEntry(pubkey)?.persistence).toBe("persisted");
        unsubscribe();
    });

    it("shows a temporary profile after DB failure without a snapshot and retries on the next fetch", async () => {
        repositoryMock.get.mockRejectedValue(new Error("read failed"));
        repositoryMock.upsertCandidate.mockRejectedValueOnce(new Error("write failed"));
        const rxNostr = createRxNostrReturningProfile({
            content: { name: "Temporary" },
            createdAt: 40,
            relay: "wss://temporary.example.com/",
        });

        const firstPending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(firstPending).resolves.toMatchObject({ name: "Temporary" });
        expect(profileMetadataCache.getReactiveEntry(pubkey)).toMatchObject({
            status: "hit",
            persistence: "temporary",
            profile: expect.objectContaining({
                name: "Temporary",
                profileRelays: ["wss://temporary.example.com/"],
            }),
        });

        const seen: string[] = [];
        const unsubscribe = profileMetadataCache.subscribe(pubkey, (profile) => {
            if (profile) seen.push(profile.name);
        });
        const second = await profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
        });
        expect(second?.name).toBe("Temporary");
        expect(seen).toEqual(["Temporary"]);
        await flushProfileBatch();

        expect(profilesRepository.upsertCandidate).toHaveBeenCalledTimes(3);
        expect(profileMetadataCache.getReactiveEntry(pubkey)?.persistence).toBe("persisted");
        expect(seen).toEqual(["Temporary"]);
        unsubscribe();
    });

    it("persists a temporary profile into an empty DB before a network miss", async () => {
        const temporaryProfile = await createTemporaryEntry({
            name: "Temporary to persist",
            createdAt: 100,
        });
        let storedProfile: ProfileData | null = null;
        repositoryMock.get.mockResolvedValue(null);
        repositoryMock.upsertCandidate.mockImplementation(
            async (_pubkey: string, candidate: ProfileEventCandidate) => {
                storedProfile = candidate.profile;
                return createUpsertResult(candidate, "inserted");
            },
        );
        const rxNostr = createRxNostrWithoutProfile();

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toEqual(temporaryProfile);
        expect(storedProfile).toEqual(temporaryProfile);
        expect(profilesRepository.upsertCandidate).toHaveBeenLastCalledWith(
            pubkey,
            expect.objectContaining({
                pubkeyHex: pubkey,
                profile: temporaryProfile,
                sourceEventId: eventId,
                updatedAtFromEvent: 100,
                observedRelays: ["wss://temporary.example.com/"],
                fetchedAt: profileMetadataCache.getReactiveEntry(pubkey)?.fetchedAtMs,
            }),
        );
        expect(profileMetadataCache.getReactiveEntry(pubkey)).toMatchObject({
            status: "hit",
            persistence: "persisted",
            profile: expect.objectContaining({ name: "Temporary to persist" }),
        });
    });

    it("converges a temporary profile to a newer DB profile before a network miss", async () => {
        await createTemporaryEntry({ name: "Temporary 100", createdAt: 100 });
        const dbProfile = createProfile({
            name: "Database 200",
            fetchedAt: 900_000,
            updatedAtFromEvent: 200,
            profileRelays: ["wss://database.example.com/"],
        });
        repositoryMock.get.mockResolvedValue(dbProfile);
        repositoryMock.upsertCandidate.mockImplementation(
            async (_pubkey: string, candidate: ProfileEventCandidate) => createUpsertResult(
                candidate,
                "rejected-older",
                dbProfile,
            ),
        );
        const rxNostr = createRxNostrWithoutProfile();

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toEqual(dbProfile);
        expect(profileMetadataCache.getReactiveEntry(pubkey)).toMatchObject({
            status: "hit",
            persistence: "persisted",
            profile: expect.objectContaining({
                name: "Database 200",
                updatedAtFromEvent: 200,
            }),
        });
        await expect(profileMetadataCache.getProfile(pubkey)).resolves.toMatchObject({
            name: "Database 200",
        });
    });

    it("keeps a temporary profile when DB recovery still fails and network misses", async () => {
        const temporaryProfile = await createTemporaryEntry({
            name: "Still temporary",
            createdAt: 100,
        });
        repositoryMock.get.mockRejectedValue(new Error("read still failed"));
        repositoryMock.upsertCandidate.mockRejectedValue(new Error("write still failed"));
        const rxNostr = createRxNostrWithoutProfile();

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toEqual(temporaryProfile);
        expect(profileMetadataCache.getReactiveEntry(pubkey)).toMatchObject({
            status: "hit",
            persistence: "temporary",
            profile: expect.objectContaining({ name: "Still temporary" }),
        });
    });

    it("does not notify a newer DB profile before temporary re-upsert commits", async () => {
        await createTemporaryEntry({ name: "Temporary 100", createdAt: 100 });
        const dbProfile = createProfile({
            name: "Database 200",
            fetchedAt: 900_000,
            updatedAtFromEvent: 200,
        });
        const deferred = createDeferred<ProfileUpsertResult>();
        let receivedCandidate: ProfileEventCandidate | null = null;
        repositoryMock.get.mockResolvedValue(dbProfile);
        repositoryMock.upsertCandidate.mockImplementation(
            async (_pubkey: string, candidate: ProfileEventCandidate) => {
                receivedCandidate = candidate;
                return deferred.promise;
            },
        );
        const rxNostr = createRxNostrWithoutProfile();
        const seen: string[] = [];
        const unsubscribe = profileMetadataCache.subscribe(pubkey, (profile) => {
            if (profile) seen.push(profile.name);
        });

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
        });
        await Promise.resolve();
        await Promise.resolve();

        expect(receivedCandidate).not.toBeNull();
        expect(seen).toEqual(["Temporary 100"]);
        expect(rxNostr.use).not.toHaveBeenCalled();

        deferred.resolve(createUpsertResult(
            receivedCandidate!,
            "rejected-older",
            dbProfile,
        ));
        await flushProfileBatch();

        await expect(pending).resolves.toEqual(dbProfile);
        expect(seen).toEqual(["Temporary 100", "Database 200"]);
        unsubscribe();
    });

    it("stops after the bootstrap tier when the repository confirms the event", async () => {
        const contextRelay = "wss://context.example.com/";
        const rxNostr = createTieredRxNostr((relays) => (
            relays.includes(BOOTSTRAP_RELAYS[0])
                ? [{ content: { name: "Bootstrap" }, createdAt: 100 }]
                : []
        ));

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [contextRelay],
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toMatchObject({ name: "Bootstrap" });
        expect(rxNostr.calls).toEqual([{
            relays: BOOTSTRAP_RELAYS,
            authors: [pubkey],
        }]);
    });

    it("queries a known author Write relay in the bootstrap request even when bootstrap has a profile", async () => {
        const authorWriteRelay = "wss://author-write.example/";
        const rxNostr = createTieredRxNostr((relays) => {
            const packets: TierTestPacket[] = [];
            if (relays.includes(BOOTSTRAP_RELAYS[0])) {
                packets.push({ content: { name: "Bootstrap" }, createdAt: 100 });
            }
            if (relays.includes(authorWriteRelay)) {
                packets.push({ content: { name: "Author Write" }, createdAt: 200 });
            }
            return packets;
        });

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            writeRelays: [authorWriteRelay],
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toMatchObject({ name: "Author Write" });
        expect(rxNostr.calls).toEqual([{
            relays: expect.arrayContaining([...BOOTSTRAP_RELAYS, authorWriteRelay]),
            authors: [pubkey],
        }]);
    });

    it("moves from bootstrap to contextual relays and stops before fallback", async () => {
        const contextRelay = "wss://context.example.com/";
        const rxNostr = createTieredRxNostr((relays) => (
            relays.includes(contextRelay)
                ? [{ content: { name: "Context" }, createdAt: 100 }]
                : []
        ));

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [contextRelay],
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toMatchObject({ name: "Context" });
        expect(rxNostr.calls.map((call) => call.relays)).toEqual([
            BOOTSTRAP_RELAYS,
            [contextRelay],
        ]);
    });

    it("continues after an older bootstrap event and adopts a newer contextual event", async () => {
        const contextRelay = "wss://context.example.com/";
        const currentProfile = createProfile({
            name: "Database 200",
            fetchedAt: 900_000,
            updatedAtFromEvent: 200,
        });
        repositoryMock.get.mockResolvedValue(currentProfile);
        repositoryMock.upsertCandidate.mockImplementation(
            async (_pubkey: string, candidate: ProfileEventCandidate) => (
                candidate.updatedAtFromEvent < 200
                    ? createUpsertResult(candidate, "rejected-older", currentProfile)
                    : createUpsertResult(candidate, "replaced")
            ),
        );
        const rxNostr = createTieredRxNostr((relays) => {
            if (relays.includes(BOOTSTRAP_RELAYS[0])) {
                return [{
                    content: { name: "Bootstrap 100" },
                    createdAt: 100,
                    eventId: "2".repeat(64),
                }];
            }
            if (relays.includes(contextRelay)) {
                return [{
                    content: { name: "Context 300" },
                    createdAt: 300,
                    eventId: "3".repeat(64),
                }];
            }
            return [];
        });

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [contextRelay],
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toMatchObject({
            name: "Context 300",
            updatedAtFromEvent: 300,
        });
        expect(rxNostr.calls.map((call) => call.relays)).toEqual([
            BOOTSTRAP_RELAYS,
            [contextRelay],
        ]);
        expect(profilesRepository.upsertCandidate).toHaveBeenCalledTimes(2);
    });

    it("continues to fallback after a contextual event loses the tie-break", async () => {
        const contextRelay = "wss://context.example.com/";
        const currentProfile = createProfile({
            name: "Database 200",
            fetchedAt: 900_000,
            updatedAtFromEvent: 200,
        });
        repositoryMock.get.mockResolvedValue(currentProfile);
        repositoryMock.upsertCandidate.mockImplementation(
            async (_pubkey: string, candidate: ProfileEventCandidate) => (
                candidate.profile.name === "Context tie loser"
                    ? createUpsertResult(candidate, "rejected-tie-break", currentProfile)
                    : createUpsertResult(candidate, "replaced")
            ),
        );
        const rxNostr = createTieredRxNostr((relays) => {
            if (relays.includes(contextRelay)) {
                return [{
                    content: { name: "Context tie loser" },
                    createdAt: 200,
                    eventId: "f".repeat(64),
                }];
            }
            if (relays.includes(FALLBACK_RELAYS[0])) {
                return [{
                    content: { name: "Fallback 300" },
                    createdAt: 300,
                    eventId: "3".repeat(64),
                }];
            }
            return [];
        });

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [contextRelay],
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toMatchObject({
            name: "Fallback 300",
            updatedAtFromEvent: 300,
        });
        expect(rxNostr.calls.map((call) => call.relays)).toEqual([
            BOOTSTRAP_RELAYS,
            [contextRelay],
            FALLBACK_RELAYS,
        ]);
        expect(profilesRepository.upsertCandidate).toHaveBeenCalledTimes(2);
    });

    it("queries only unresolved pubkeys in the next tier", async () => {
        const contextRelay = "wss://context.example.com/";
        const rxNostr = createTieredRxNostr((relays) => {
            if (relays.includes(BOOTSTRAP_RELAYS[0])) {
                return [{
                    pubkey,
                    content: { name: "Bootstrap A" },
                    createdAt: 100,
                }];
            }
            if (relays.includes(contextRelay)) {
                return [
                    {
                        pubkey,
                        content: { name: "Ignored A" },
                        createdAt: 200,
                        eventId: "2".repeat(64),
                    },
                    {
                        pubkey: otherPubkey,
                        content: { name: "Context B" },
                        createdAt: 100,
                        eventId: "3".repeat(64),
                    },
                ];
            }
            return [];
        });

        const pending = profileMetadataCache.getProfiles([pubkey, otherPubkey], {
            rxNostr: rxNostr as never,
            additionalRelays: [contextRelay],
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toMatchObject({
            [pubkey]: { name: "Bootstrap A" },
            [otherPubkey]: { name: "Context B" },
        });
        expect(rxNostr.calls.map((call) => call.authors)).toEqual([
            [pubkey, otherPubkey],
            [otherPubkey],
        ]);
        expect(profilesRepository.upsertCandidate).toHaveBeenCalledTimes(2);
    });

    it("hydrates deduplicated profiles with one ordered IndexedDB bulk read", async () => {
        const recordA = createProfileRecord(pubkey, { name: "Stored A" });
        const recordB = createProfileRecord(otherPubkey, { name: "Stored B" });
        repositoryMock.bulkGetRecords.mockResolvedValue([recordA, recordB]);

        const result = await profileMetadataCache.getProfiles([
            pubkey,
            otherPubkey,
            pubkey,
            "",
        ], {
            allowBackgroundRefresh: false,
        });

        expect(repositoryMock.bulkGetRecords).toHaveBeenCalledOnce();
        expect(repositoryMock.bulkGetRecords).toHaveBeenCalledWith([pubkey, otherPubkey]);
        expect(repositoryMock.get).not.toHaveBeenCalled();
        expect(result).toMatchObject({
            [pubkey]: { name: "Stored A" },
            [otherPubkey]: { name: "Stored B" },
        });
    });

    it("returns stale bulk snapshots without a repository fallback or network refresh", async () => {
        const staleFetchedAt = Date.now() - profileMetadataCacheInternals.PROFILE_CACHE_STALE_MS - 1;
        repositoryMock.bulkGetRecords.mockResolvedValue([
            createProfileRecord(pubkey, { name: "Stale A", fetchedAt: staleFetchedAt }),
            createProfileRecord(otherPubkey, { name: "Stale B", fetchedAt: staleFetchedAt }),
        ]);

        await expect(profileMetadataCache.getProfiles([pubkey, otherPubkey], {
            allowBackgroundRefresh: false,
        })).resolves.toMatchObject({
            [pubkey]: { name: "Stale A" },
            [otherPubkey]: { name: "Stale B" },
        });

        expect(repositoryMock.bulkGetRecords).toHaveBeenCalledOnce();
        expect(repositoryMock.get).not.toHaveBeenCalled();
        expect(profileMetadataCacheInternals.getPendingProfileCountForTests()).toBe(0);
    });

    it("returns a stale single profile when background refresh is disabled", async () => {
        const staleFetchedAt = Date.now() - profileMetadataCacheInternals.PROFILE_CACHE_STALE_MS - 1;
        repositoryMock.get.mockResolvedValue(createProfile({
            name: "Stale single",
            fetchedAt: staleFetchedAt,
        }));
        const rxNostr = createTieredRxNostr(() => []);

        await expect(profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            allowBackgroundRefresh: false,
        })).resolves.toMatchObject({ name: "Stale single" });

        expect(repositoryMock.get).toHaveBeenCalledOnce();
        expect(rxNostr.use).not.toHaveBeenCalled();
        expect(profileMetadataCacheInternals.getPendingProfileCountForTests()).toBe(0);
    });

    it("queues a newly discovered Write relay behind an in-flight stale SWR refresh", async () => {
        const authorWriteRelay = "wss://author-write.example.com/";
        const staleProfile = createProfile({
            name: "Stale cached",
            fetchedAt: Date.now() - profileMetadataCacheInternals.PROFILE_CACHE_STALE_MS - 1,
        });
        repositoryMock.get.mockResolvedValue(staleProfile);
        await expect(profileMetadataCache.getProfile(pubkey)).resolves.toMatchObject({ name: "Stale cached" });

        const requests: Array<{
            relays: string[];
            observer: { next?: (packet: unknown) => void; complete?: () => void };
        }> = [];
        const rxNostr = {
            use: vi.fn((_request: unknown, options: { on: { relays: string[] } }) => ({
                subscribe: (observer: { next?: (packet: unknown) => void; complete?: () => void }) => {
                    requests.push({ relays: [...options.on.relays], observer });
                    return { unsubscribe: vi.fn() };
                },
            })),
        };

        const visibleProfile = await profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            allowBackgroundRefresh: true,
        });
        expect(visibleProfile?.name).toBe("Stale cached");
        await flushProfileBatch();
        expect(requests).toHaveLength(1);
        expect(requests[0].relays).toEqual(BOOTSTRAP_RELAYS);

        const joinedRequest = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            writeRelays: [authorWriteRelay],
            forceRefresh: true,
        });
        expect(profileMetadataCacheInternals.getPendingProfileCountForTests()).toBe(1);

        requests[0].observer.next?.({
            event: {
                id: eventId,
                kind: 0,
                pubkey,
                content: JSON.stringify({ name: "Base refresh" }),
                created_at: 20,
            },
            from: BOOTSTRAP_RELAYS[0],
        });
        requests[0].observer.complete?.();
        await joinedRequest;
        await flushProfileBatch();

        expect(requests).toHaveLength(2);
        expect(requests[1].relays).toContain(authorWriteRelay);
        requests[1].observer.next?.({
            event: {
                id: "2".repeat(64),
                kind: 0,
                pubkey,
                content: JSON.stringify({ name: "Author Write refresh" }),
                created_at: 21,
            },
            from: authorWriteRelay,
        });
        requests[1].observer.complete?.();
        await Promise.resolve();
        await Promise.resolve();
    });

    it("returns bulk snapshots immediately and revalidates only stale pubkeys", async () => {
        const staleFetchedAt = Date.now() - profileMetadataCacheInternals.PROFILE_CACHE_STALE_MS - 1;
        repositoryMock.bulkGetRecords.mockResolvedValue([
            createProfileRecord(pubkey, { name: "Fresh A", fetchedAt: Date.now() }),
            createProfileRecord(otherPubkey, { name: "Stale B", fetchedAt: staleFetchedAt }),
        ]);
        const rxNostr = createTieredRxNostr(() => [{
            pubkey: otherPubkey,
            content: { name: "Updated B" },
            createdAt: 100,
        }]);

        await expect(profileMetadataCache.getProfiles([pubkey, otherPubkey], {
            rxNostr: rxNostr as never,
        })).resolves.toMatchObject({
            [pubkey]: { name: "Fresh A" },
            [otherPubkey]: { name: "Stale B" },
        });
        await flushProfileBatch();

        expect(rxNostr.calls).toEqual([{
            relays: BOOTSTRAP_RELAYS,
            authors: [otherPubkey],
        }]);
    });

    it("uses pubkey-specific relay context without leaking it to other profiles", async () => {
        const relayA = "wss://notification-a.example.com/";
        const relayB = "wss://notification-b.example.com/";
        const rxNostr = createTieredRxNostr((relays) => {
            if (relays.includes(relayA)) {
                return [{ pubkey, content: { name: "A" }, createdAt: 100 }];
            }
            if (relays.includes(relayB)) {
                return [{ pubkey: otherPubkey, content: { name: "B" }, createdAt: 100 }];
            }
            return [];
        });
        repositoryMock.bulkGetRecords.mockResolvedValue([null, null]);

        const pending = profileMetadataCache.getProfiles([pubkey, otherPubkey], {
            rxNostr: rxNostr as never,
            relayOptionsByPubkey: {
                [pubkey]: { additionalRelays: [relayA] },
                [otherPubkey]: { additionalRelays: [relayB] },
            },
        });
        await flushProfileBatch();
        await pending;

        expect(rxNostr.calls).toEqual([
            { relays: BOOTSTRAP_RELAYS, authors: [pubkey, otherPubkey] },
            { relays: [relayA], authors: [pubkey] },
            { relays: [relayB], authors: [otherPubkey] },
        ]);
    });

    it("puts pubkey-specific relays before batch-wide relays and gives other pubkeys only the batch relays", async () => {
        const batchRelay = "wss://batch.example.com/";
        const ownRelay = "wss://own.example.com/";
        const rxNostr = createTieredRxNostr(() => []);
        repositoryMock.bulkGetRecords.mockResolvedValue([null, null]);

        const pending = profileMetadataCache.getProfiles([pubkey, otherPubkey], {
            rxNostr: rxNostr as never,
            additionalRelays: [batchRelay, batchRelay],
            relayOptionsByPubkey: {
                [pubkey]: { additionalRelays: [ownRelay, batchRelay] },
            },
        });
        await flushProfileBatch();
        await pending;

        expect(rxNostr.calls).toEqual(expect.arrayContaining([
            { relays: [ownRelay, batchRelay], authors: [pubkey] },
            { relays: [batchRelay], authors: [otherPubkey] },
        ]));
    });

    it("chunks hundreds of notification pubkeys and releases all pending entries", async () => {
        const pubkeys = Array.from(
            { length: 120 },
            (_, index) => index.toString(16).padStart(64, "0"),
        );
        repositoryMock.bulkGetRecords.mockResolvedValue(pubkeys.map(() => null));
        const rxNostr = createTieredRxNostr((_relays, callIndex) =>
            rxNostr.calls[callIndex].authors.map((author, index) => ({
                pubkey: author,
                content: { name: `User ${index}` },
                createdAt: 100,
                eventId: (callIndex + 1).toString(16).padStart(64, "0"),
            })),
        );

        const pending = profileMetadataCache.getProfiles([
            ...pubkeys,
            ...pubkeys.slice(0, 10),
        ], {
            rxNostr: rxNostr as never,
        });
        await flushProfileBatch();
        const result = await pending;

        expect(Object.keys(result)).toHaveLength(120);
        expect(rxNostr.calls).toHaveLength(3);
        expect(rxNostr.calls.map((call) => call.authors.length)).toEqual([50, 50, 20]);
        expect(rxNostr.calls.map((call) => call.relays)).toEqual([
            BOOTSTRAP_RELAYS,
            BOOTSTRAP_RELAYS,
            BOOTSTRAP_RELAYS,
        ]);
        expect(profileMetadataCacheInternals.getPendingProfileCountForTests()).toBe(0);
    });

    it("starts every chunk after earlier chunks time out without exceeding two concurrent REQs", async () => {
        const pubkeys = Array.from(
            { length: 120 },
            (_, index) => index.toString(16).padStart(64, "0"),
        );
        repositoryMock.bulkGetRecords.mockResolvedValue(pubkeys.map(() => null));
        const rxNostr = createChunkFairnessRxNostr();

        const pending = profileMetadataCache.getProfiles(pubkeys, {
            rxNostr: rxNostr as never,
        });
        await flushProfileBatch();

        expect(rxNostr.calls.slice(0, 2).map((call) => call.authors.length)).toEqual([50, 50]);
        expect(rxNostr.getMaxActiveRequests()).toBe(2);

        await vi.advanceTimersByTimeAsync(
            profileMetadataCacheInternals.PROFILE_CACHE_BATCH_TIMEOUT_MS,
        );
        const result = await pending;
        const bootstrapCalls = rxNostr.calls.filter((call) => call.relays.includes(BOOTSTRAP_RELAYS[0]));
        const queriedBootstrapPubkeys = new Set(bootstrapCalls.flatMap((call) => call.authors));

        expect(bootstrapCalls.map((call) => call.authors.length)).toEqual([50, 50, 20]);
        expect(queriedBootstrapPubkeys).toEqual(new Set(pubkeys));
        expect(rxNostr.getMaxActiveRequests()).toBe(2);
        expect(rxNostr.getActiveRequests()).toBe(0);
        expect(result[pubkeys[119]]).toMatchObject({ name: "Later 19" });
        expect(profileMetadataCache.getReactiveEntry(pubkeys[119])).not.toMatchObject({
            status: "negative",
        });
        expect(profileMetadataCacheInternals.getPendingProfileCountForTests()).toBe(0);
    });

    it("subscribes to duplicate pubkeys once and releases the whole list", async () => {
        repositoryMock.bulkGetRecords.mockResolvedValue([
            createProfileRecord(pubkey, { name: "Stored A" }),
            createProfileRecord(otherPubkey, { name: "Stored B" }),
        ]);
        await profileMetadataCache.getProfiles([pubkey, otherPubkey], {
            allowBackgroundRefresh: false,
        });
        const callback = vi.fn();

        const unsubscribe = profileMetadataCache.subscribeProfiles(
            [pubkey, pubkey, otherPubkey],
            callback,
        );

        expect(callback).toHaveBeenCalledTimes(2);
        expect(callback).toHaveBeenCalledWith(pubkey, expect.objectContaining({ name: "Stored A" }));
        expect(callback).toHaveBeenCalledWith(otherPubkey, expect.objectContaining({ name: "Stored B" }));
        expect(profileMetadataCacheInternals.getSubscriberCountForTests()).toBe(2);

        unsubscribe();
        expect(profileMetadataCacheInternals.getSubscriberCountForTests()).toBe(0);
    });

    it("queries different contextual relay sets without leaking authors between them", async () => {
        const relayA = "wss://a-context.example.com/";
        const relayB = "wss://b-context.example.com/";
        const rxNostr = createTieredRxNostr((relays) => {
            if (relays.includes(relayA)) {
                return [{ pubkey, content: { name: "A" }, createdAt: 100 }];
            }
            if (relays.includes(relayB)) {
                return [{ pubkey: otherPubkey, content: { name: "B" }, createdAt: 100 }];
            }
            return [];
        });

        const pendingA = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [relayA],
            forceRefresh: true,
        });
        const pendingB = profileMetadataCache.getProfile(otherPubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [relayB],
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(Promise.all([pendingA, pendingB])).resolves.toMatchObject([
            { name: "A" },
            { name: "B" },
        ]);
        expect(rxNostr.calls).toEqual([
            { relays: BOOTSTRAP_RELAYS, authors: [pubkey, otherPubkey] },
            { relays: [relayA], authors: [pubkey] },
            { relays: [relayB], authors: [otherPubkey] },
        ]);
    });

    it("batches pubkeys that have the same contextual relay set", async () => {
        const sharedRelay = "wss://shared-context.example.com/";
        const rxNostr = createTieredRxNostr((relays) => (
            relays.includes(sharedRelay)
                ? [
                    { pubkey, content: { name: "A" }, createdAt: 100 },
                    { pubkey: otherPubkey, content: { name: "B" }, createdAt: 100 },
                ]
                : []
        ));

        const pendingA = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [sharedRelay],
            forceRefresh: true,
        });
        const pendingB = profileMetadataCache.getProfile(otherPubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [sharedRelay],
            forceRefresh: true,
        });
        await flushProfileBatch();
        await Promise.all([pendingA, pendingB]);

        expect(rxNostr.calls).toEqual([
            { relays: BOOTSTRAP_RELAYS, authors: [pubkey, otherPubkey] },
            { relays: [sharedRelay], authors: [pubkey, otherPubkey] },
        ]);
    });

    it("applies the contextual relay limit per pubkey instead of across the batch", async () => {
        const relaysA = Array.from({ length: 12 }, (_, index) => `wss://a${index}.example.com/`);
        const relaysB = Array.from({ length: 12 }, (_, index) => `wss://b${index}.example.com/`);
        const rxNostr = createTieredRxNostr((relays) => {
            if (relays.includes(relaysA[0])) {
                return [{ pubkey, content: { name: "A" }, createdAt: 100 }];
            }
            if (relays.includes(relaysB[0])) {
                return [{ pubkey: otherPubkey, content: { name: "B" }, createdAt: 100 }];
            }
            return [];
        });

        const pendingA = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: relaysA,
            forceRefresh: true,
        });
        const pendingB = profileMetadataCache.getProfile(otherPubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: relaysB,
            forceRefresh: true,
        });
        await flushProfileBatch();
        await Promise.all([pendingA, pendingB]);

        expect(rxNostr.calls[1]).toMatchObject({ authors: [pubkey] });
        expect(rxNostr.calls[1].relays).toHaveLength(12);
        expect(rxNostr.calls[2]).toMatchObject({ authors: [otherPubkey] });
        expect(rxNostr.calls[2].relays).toHaveLength(12);
    });

    it("merges explicit relays before memory profileRelays during force refresh", async () => {
        const explicitRelay = "wss://explicit.example.com/";
        const observedRelay = "wss://observed.example.com/";
        const memoryProfile = createProfile({
            fetchedAt: 1_000_000,
            profileRelays: [observedRelay],
        });
        repositoryMock.get.mockResolvedValue(memoryProfile);
        await profileMetadataCache.getProfile(pubkey);
        repositoryMock.get.mockResolvedValue(null);
        const rxNostr = createTieredRxNostr((relays) => (
            relays.includes(explicitRelay)
                ? [{ content: { name: "Refreshed" }, createdAt: 100 }]
                : []
        ));

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [explicitRelay],
            forceRefresh: true,
        });
        await flushProfileBatch();
        await pending;

        expect(rxNostr.calls.map((call) => call.relays)).toEqual([
            BOOTSTRAP_RELAYS,
            [explicitRelay, observedRelay],
        ]);
    });

    it("uses memory profileRelays for stale background refresh", async () => {
        const observedRelay = "wss://memory-observed.example.com/";
        const staleProfile = createProfile({
            fetchedAt: 500_000,
            profileRelays: [observedRelay],
        });
        repositoryMock.get.mockResolvedValue(staleProfile);
        await profileMetadataCache.getProfile(pubkey);
        repositoryMock.get.mockResolvedValue(createProfile({
            fetchedAt: 500_000,
            profileRelays: ["wss://repository-only.example.com/"],
        }));
        const rxNostr = createTieredRxNostr((relays) => (
            relays.includes(observedRelay)
                ? [{ content: { name: "Refreshed" }, createdAt: 100 }]
                : []
        ));

        await profileMetadataCache.getProfile(pubkey, { rxNostr: rxNostr as never });
        await flushProfileBatch();

        expect(rxNostr.calls.map((call) => call.relays)).toEqual([
            BOOTSTRAP_RELAYS,
            [observedRelay],
        ]);
    });

    it("uses Repository snapshot profileRelays for cold-start background refresh", async () => {
        const observedRelay = "wss://repository-observed.example.com/";
        repositoryMock.get.mockResolvedValue(createProfile({
            fetchedAt: 500_000,
            profileRelays: [observedRelay],
        }));
        const rxNostr = createTieredRxNostr((relays) => (
            relays.includes(observedRelay)
                ? [{ content: { name: "Refreshed" }, createdAt: 100 }]
                : []
        ));

        await profileMetadataCache.getProfile(pubkey, { rxNostr: rxNostr as never });
        await flushProfileBatch();

        expect(rxNostr.calls.map((call) => call.relays)).toEqual([
            BOOTSTRAP_RELAYS,
            [observedRelay],
        ]);
    });

    it("uses temporary snapshot profileRelays on the next refresh", async () => {
        const observedRelay = "wss://temporary-observed.example.com/";
        await createTemporaryEntry({ relay: observedRelay });
        const rxNostr = createTieredRxNostr((relays) => (
            relays.includes(observedRelay)
                ? [{ content: { name: "Refreshed" }, createdAt: 200 }]
                : []
        ));

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
        });
        await flushProfileBatch();
        await pending;

        expect(rxNostr.calls.map((call) => call.relays)).toEqual([
            BOOTSTRAP_RELAYS,
            [observedRelay],
        ]);
    });

    it("deduplicates explicit relays and snapshot profileRelays", async () => {
        const sameRelay = "wss://same.example.com/";
        repositoryMock.get.mockResolvedValue(createProfile({
            fetchedAt: 1_000_000,
            profileRelays: [sameRelay],
        }));
        await profileMetadataCache.getProfile(pubkey);
        const rxNostr = createTieredRxNostr((relays) => (
            relays.includes(sameRelay)
                ? [{ content: { name: "Refreshed" }, createdAt: 100 }]
                : []
        ));

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [sameRelay],
            forceRefresh: true,
        });
        await flushProfileBatch();
        await pending;

        expect(rxNostr.calls[1]).toEqual({
            relays: [sameRelay],
            authors: [pubkey],
        });
    });

    it("applies tier priority to bootstrap and fallback URLs from profileRelays", async () => {
        repositoryMock.get.mockResolvedValue(createProfile({
            fetchedAt: 1_000_000,
            profileRelays: [BOOTSTRAP_RELAYS[0], FALLBACK_RELAYS[0]],
        }));
        await profileMetadataCache.getProfile(pubkey);
        const rxNostr = createTieredRxNostr(() => []);

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
        });
        await flushProfileBatch();
        await pending;

        expect(rxNostr.calls.map((call) => call.relays)).toEqual([
            BOOTSTRAP_RELAYS,
            [FALLBACK_RELAYS[0]],
            FALLBACK_RELAYS.slice(1),
        ]);
    });

    it("stops after a persistence failure and preserves an existing snapshot", async () => {
        const contextRelay = "wss://context.example.com/";
        const snapshot = createProfile({ name: "Snapshot", updatedAtFromEvent: 90 });
        repositoryMock.get.mockResolvedValue(snapshot);
        repositoryMock.upsertCandidate.mockRejectedValue(new Error("db unavailable"));
        const rxNostr = createTieredRxNostr((relays) => (
            relays.includes(BOOTSTRAP_RELAYS[0])
                ? [{ content: { name: "Network" }, createdAt: 100 }]
                : []
        ));

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [contextRelay],
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toMatchObject(snapshot);
        expect(rxNostr.calls).toHaveLength(1);
        expect(profileMetadataCache.getReactiveEntry(pubkey)?.persistence).toBe("persisted");
    });

    it("stops after a persistence failure and exposes a temporary profile without a snapshot", async () => {
        const contextRelay = "wss://context.example.com/";
        repositoryMock.upsertCandidate.mockRejectedValue(new Error("db unavailable"));
        const rxNostr = createTieredRxNostr((relays) => (
            relays.includes(BOOTSTRAP_RELAYS[0])
                ? [{ content: { name: "Temporary" }, createdAt: 100 }]
                : []
        ));

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [contextRelay],
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toMatchObject({ name: "Temporary" });
        expect(rxNostr.calls).toHaveLength(1);
        expect(profileMetadataCache.getReactiveEntry(pubkey)?.persistence).toBe("temporary");
    });

    it("returns persistence-unavailable as the explicit DB failure stop reason", async () => {
        repositoryMock.upsertCandidate.mockRejectedValue(new Error("db unavailable"));
        const profile = createProfile({ name: "Temporary" });

        const resolution = await profileMetadataCacheInternals.applyTierNetworkResult(pubkey, {
            profile,
            metadataRaw: JSON.stringify({ name: "Temporary" }),
            sourceEventCreatedAtSec: 100,
            sourceEventId: eventId,
            sourceRelay: BOOTSTRAP_RELAYS[0],
            observedRelays: [BOOTSTRAP_RELAYS[0]],
            rejectedFutureTimestamp: false,
            parseError: false,
            networkError: false,
            timedOut: false,
        }, []);

        expect(resolution.stopReason).toBe("persistence-unavailable");
    });

    it("shares one six-second deadline across relay tiers", async () => {
        const contextRelay = "wss://context.example.com/";
        const rxNostr = createNonCompletingRxNostr();
        const startedAt = Date.now();
        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [contextRelay],
            forceRefresh: true,
        });
        await flushProfileBatch();
        await vi.advanceTimersByTimeAsync(3_998);
        expect(rxNostr.calls).toHaveLength(1);
        await vi.advanceTimersByTimeAsync(1);
        expect(rxNostr.calls.map(call => call.relays)).toEqual([BOOTSTRAP_RELAYS, [contextRelay]]);
        let done = false;
        void pending.then(() => { done = true; });
        await vi.advanceTimersByTimeAsync(1_999);
        expect(done).toBe(false);
        await vi.advanceTimersByTimeAsync(1);
        await expect(pending).resolves.toBeNull();
        expect(Date.now() - startedAt).toBe(6_030);
        expect(rxNostr.calls).toHaveLength(2);
        expect(profileMetadataCache.getReactiveEntry(pubkey)).toBeNull();
    });

    it("fails soft after network errors in every tier", async () => {
        const contextRelay = "wss://context.example.com/";
        const rxNostr = createErroringRxNostr();
        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [contextRelay],
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toBeNull();
        expect(rxNostr.calls.map((call) => call.relays)).toEqual([
            BOOTSTRAP_RELAYS,
            [contextRelay],
            FALLBACK_RELAYS,
        ]);
        expect(profileMetadataCache.getReactiveEntry(pubkey)).toBeNull();

        const retry = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
        });
        await flushProfileBatch();
        await expect(retry).resolves.toBeNull();
        expect(rxNostr.calls.length).toBeGreaterThan(2);
    });

    it.each(["error", "rejected"] as const)(
        "does not negative-cache when a queried relay reaches %s while use completes",
        async (state) => {
            const rxNostr = createConnectionStateFailureRxNostr(state);
            const pending = profileMetadataCache.getProfile(pubkey, {
                rxNostr: rxNostr as never,
                forceRefresh: true,
            });
            await flushProfileBatch();

            await expect(pending).resolves.toBeNull();
            expect(profileMetadataCache.getReactiveEntry(pubkey)).toBeNull();

            const retry = profileMetadataCache.getProfile(pubkey, {
                rxNostr: rxNostr as never,
            });
            await flushProfileBatch();
            await expect(retry).resolves.toBeNull();
            expect(rxNostr.use).toHaveBeenCalledTimes(4);
            expect(rxNostr.createConnectionStateObservable).toHaveBeenCalled();
        },
    );

    it("keeps an old IndexedDB profile in memory after another request runs GC", async () => {
        const oldFetchedAt = Date.now() - profileMetadataCacheInternals.PROFILE_CACHE_GC_MS * 10;
        repositoryMock.bulkGetRecords.mockResolvedValue([
            createProfileRecord(pubkey, { name: "Old stored", fetchedAt: oldFetchedAt }),
        ]);
        await profileMetadataCache.getCachedProfiles([pubkey]);

        const rxNostr = { use: vi.fn(() => { throw new Error("REQ setup failed"); }) };
        const pending = profileMetadataCache.getProfile(otherPubkey, { rxNostr: rxNostr as never, forceRefresh: true });
        await flushProfileBatch();
        await pending;

        expect(profileMetadataCache.getReactiveEntry(pubkey)?.profile).toMatchObject({ name: "Old stored" });
    });

    it("does not negative-cache a pubkey when no REQ could be started", async () => {
        const rxNostr = {
            use: vi.fn(() => {
                throw new Error("REQ setup failed");
            }),
        };
        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toBeNull();
        expect(rxNostr.use).toHaveBeenCalledTimes(2);
        expect(profileMetadataCache.getReactiveEntry(pubkey)).toBeNull();
        expect(profileMetadataCacheInternals.getPendingProfileCountForTests()).toBe(0);
    });

    it("does not negative-cache stream completion without EOSE evidence", async () => {
        const contextRelay = "wss://context.example.com/";
        const rxNostr = createTieredRxNostr(() => []);

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            additionalRelays: [
                BOOTSTRAP_RELAYS[0],
                FALLBACK_RELAYS[0],
                contextRelay,
            ],
            forceRefresh: true,
        });
        await flushProfileBatch();

        await expect(pending).resolves.toBeNull();
        expect(rxNostr.calls.map((call) => call.relays)).toEqual([
            BOOTSTRAP_RELAYS,
            [FALLBACK_RELAYS[0], contextRelay],
            FALLBACK_RELAYS.slice(1),
        ]);
        expect(profileMetadataCache.getReactiveEntry(pubkey)).toBeNull();
    });

    it("passes all relays that observed the selected event to the repository", async () => {
        const rxNostr = createRxNostrFromPackets([
            {
                content: { name: "Observed" },
                createdAt: 20,
                relay: "wss://one.example.com/",
            },
            {
                content: { name: "Observed" },
                createdAt: 20,
                relay: "wss://two.example.com/",
            },
        ]);

        const pending = profileMetadataCache.getProfile(pubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
        });
        await flushProfileBatch();
        await pending;

        expect(profilesRepository.upsertCandidate).toHaveBeenCalledWith(
            pubkey,
            expect.objectContaining({
                sourceEventId: eventId,
                observedRelays: [
                    "wss://one.example.com/",
                    "wss://two.example.com/",
                ],
            }),
        );
    });

    describe("edge cases locked before the reactivity and batch-persistence refactor", () => {
        function pubkeyAt(index: number): string {
            return (index + 1).toString(16).padStart(64, "0");
        }

        it("re-runs an effect reading one pubkey with the latest entry and keeps it stable for unrelated updates", async () => {
            const observer = observeReactiveProfileEntry(pubkey, profileMetadataCache.getReactiveEntry);
            try {
                expect(observer.latest()).toBeNull();

                repositoryMock.bulkGetRecords.mockResolvedValueOnce([createProfileRecord(pubkey, { name: "Stored A" })]);
                await profileMetadataCache.getCachedProfiles([pubkey]);
                const storedEntry = observer.latest();
                expect(storedEntry).toMatchObject({ status: "hit", persistence: "persisted", profile: { name: "Stored A" } });

                repositoryMock.bulkGetRecords.mockResolvedValueOnce([createProfileRecord(otherPubkey, { name: "Stored B" })]);
                await profileMetadataCache.getCachedProfiles([otherPubkey]);
                expect(profileMetadataCache.getReactiveEntry(otherPubkey)?.profile).toMatchObject({ name: "Stored B" });
                expect(observer.latest()).toBe(storedEntry);

                const rxNostr = createRxNostrReturningProfile({ content: { name: "Fresh A" }, createdAt: 200 });
                const pending = profileMetadataCache.getProfile(pubkey, { rxNostr: rxNostr as never, forceRefresh: true });
                await flushProfileBatch();
                await pending;
                expect(observer.latest()).toMatchObject({ status: "hit", profile: { name: "Fresh A" } });

                profileMetadataCacheInternals.resetForTests();
                expect(observer.latest()).toBeNull();
            } finally {
                observer.dispose();
            }
        });

        it("returns an empty result without repository access for empty or blank pubkey lists", async () => {
            await expect(profileMetadataCache.getProfiles([])).resolves.toEqual({});
            await expect(profileMetadataCache.getProfiles(["", ""])).resolves.toEqual({});
            const abort = new AbortController();
            abort.abort();
            await expect(profileMetadataCache.getProfiles([pubkey], { signal: abort.signal })).resolves.toEqual({});

            expect(repositoryMock.bulkGetRecords).not.toHaveBeenCalled();
            expect(repositoryMock.get).not.toHaveBeenCalled();
        });

        it("does not publish bulk-read records when the request is aborted during the read", async () => {
            const read = createDeferred<Array<ProfileRecord | null>>();
            repositoryMock.bulkGetRecords.mockReturnValueOnce(read.promise);
            const listener = vi.fn();
            const unsubscribe = profileMetadataCache.subscribe(pubkey, listener);
            const abort = new AbortController();

            const pending = profileMetadataCache.getProfiles([pubkey], { signal: abort.signal });
            abort.abort();
            read.resolve([createProfileRecord(pubkey)]);

            await expect(pending).resolves.toEqual({});
            expect(profileMetadataCache.getReactiveEntry(pubkey)).toBeNull();
            expect(listener).not.toHaveBeenCalled();
            unsubscribe();
        });

        it("resolves every pubkey to null without single reads when the bulk read fails and no relay is available", async () => {
            repositoryMock.bulkGetRecords.mockRejectedValueOnce(new Error("bulk read failed"));

            await expect(profileMetadataCache.getProfiles([pubkey, otherPubkey], {
                allowBackgroundRefresh: false,
            })).resolves.toEqual({ [pubkey]: null, [otherPubkey]: null });
            expect(repositoryMock.get).not.toHaveBeenCalled();
            expect(profileMetadataCache.getReactiveEntry(pubkey)).toBeNull();
        });

        it("restores 500 bulk records in one read, notifying each restored subscriber once", async () => {
            const pubkeys = Array.from({ length: 500 }, (_, index) => pubkeyAt(index));
            repositoryMock.bulkGetRecords.mockResolvedValueOnce(pubkeys.map((pubkeyHex, index) => (
                index % 2 === 0 ? createProfileRecord(pubkeyHex, { name: `Stored ${index}` }) : null
            )));
            const listener = vi.fn();
            const unsubscribe = profileMetadataCache.subscribeProfiles(pubkeys, listener);

            const result = await profileMetadataCache.getProfiles(pubkeys, { allowBackgroundRefresh: false });

            expect(repositoryMock.bulkGetRecords).toHaveBeenCalledOnce();
            expect(repositoryMock.bulkGetRecords).toHaveBeenCalledWith(pubkeys);
            expect(repositoryMock.get).not.toHaveBeenCalled();
            pubkeys.forEach((pubkeyHex, index) => {
                if (index % 2 === 0) {
                    expect(result[pubkeyHex]).toMatchObject({ name: `Stored ${index}` });
                    expect(profileMetadataCache.getReactiveEntry(pubkeyHex)).toMatchObject({
                        status: "hit",
                        persistence: "persisted",
                    });
                } else {
                    expect(result[pubkeyHex]).toBeNull();
                    expect(profileMetadataCache.getReactiveEntry(pubkeyHex)).toBeNull();
                }
            });
            expect(listener).toHaveBeenCalledTimes(250);
            expect(new Set(listener.mock.calls.map(([pubkeyHex]) => pubkeyHex)).size).toBe(250);
            unsubscribe();
            expect(profileMetadataCacheInternals.getSubscriberCountForTests()).toBe(0);
        });

        it("persists a 50-pubkey network batch per pubkey and isolates one repository failure", async () => {
            const pubkeys = Array.from({ length: 50 }, (_, index) => pubkeyAt(index));
            const failingPubkey = pubkeys[17];
            repositoryMock.bulkGetRecords.mockResolvedValue(pubkeys.map(() => null));
            repositoryMock.upsertCandidate.mockImplementation(async (pubkeyHex: string, candidate: ProfileEventCandidate) => {
                if (pubkeyHex === failingPubkey) throw new Error("write failed");
                return createUpsertResult(candidate, "inserted");
            });
            const rxNostr = createTieredRxNostr((_relays, callIndex) =>
                rxNostr.calls[callIndex].authors.map((author) => ({
                    pubkey: author,
                    content: { name: `Network ${pubkeys.indexOf(author)}` },
                    createdAt: 100,
                    eventId: author,
                })),
            );
            const listener = vi.fn();
            const unsubscribe = profileMetadataCache.subscribeProfiles(pubkeys, listener);

            const pending = profileMetadataCache.getProfiles(pubkeys, { rxNostr: rxNostr as never });
            await flushProfileBatch();
            const result = await pending;

            expect(rxNostr.calls).toHaveLength(1);
            expect(rxNostr.calls[0].authors).toHaveLength(50);
            expect(repositoryMock.upsertCandidate).toHaveBeenCalledTimes(50);
            for (const [pubkeyHex, candidate] of repositoryMock.upsertCandidate.mock.calls as Array<[string, ProfileEventCandidate]>) {
                expect(candidate).toMatchObject({ pubkeyHex, sourceEventId: pubkeyHex, updatedAtFromEvent: 100 });
            }
            pubkeys.forEach((pubkeyHex, index) => {
                expect(result[pubkeyHex]).toMatchObject({ name: `Network ${index}` });
                expect(profileMetadataCache.getReactiveEntry(pubkeyHex)?.persistence)
                    .toBe(pubkeyHex === failingPubkey ? "temporary" : "persisted");
            });
            expect(listener).toHaveBeenCalledTimes(50);
            expect(profileMetadataCacheInternals.getPendingProfileCountForTests()).toBe(0);
            unsubscribe();
        });

        it("does not re-notify subscribers when a refresh accepts the same displayed profile", async () => {
            const listener = vi.fn();
            const unsubscribe = profileMetadataCache.subscribe(pubkey, listener);
            repositoryMock.upsertCandidate
                .mockImplementationOnce(async (_pubkeyHex: string, candidate: ProfileEventCandidate) => createUpsertResult(candidate, "inserted"))
                .mockImplementationOnce(async (_pubkeyHex: string, candidate: ProfileEventCandidate) => createUpsertResult(candidate, "kept-existing"));

            for (let attempt = 0; attempt < 2; attempt += 1) {
                const rxNostr = createRxNostrReturningProfile({ content: { name: "Same" }, createdAt: 100 });
                const pending = profileMetadataCache.getProfile(pubkey, { rxNostr: rxNostr as never, forceRefresh: true });
                await flushProfileBatch();
                await pending;
            }

            expect(repositoryMock.upsertCandidate).toHaveBeenCalledTimes(2);
            expect(listener).toHaveBeenCalledOnce();
            expect(listener).toHaveBeenCalledWith(expect.objectContaining({ name: "Same" }));
            unsubscribe();
        });

        it("drops expired entries on GC while other pubkeys stay readable", async () => {
            repositoryMock.bulkGetRecords.mockResolvedValueOnce([createProfileRecord(pubkey, { name: "Expiring" })]);
            await profileMetadataCache.getCachedProfiles([pubkey]);
            vi.setSystemTime(Date.now() + profileMetadataCacheInternals.PROFILE_CACHE_GC_MS + 1);
            repositoryMock.bulkGetRecords.mockResolvedValueOnce([createProfileRecord(otherPubkey, { name: "Fresh" })]);
            await profileMetadataCache.getCachedProfiles([otherPubkey]);

            const rxNostr = { use: vi.fn(() => { throw new Error("REQ setup failed"); }) };
            const pending = profileMetadataCache.getProfile("c".repeat(64), { rxNostr: rxNostr as never, forceRefresh: true });
            await flushProfileBatch();
            await pending;

            expect(profileMetadataCache.getReactiveEntry(pubkey)).toBeNull();
            expect(profileMetadataCache.getReactiveEntry(otherPubkey)?.profile).toMatchObject({ name: "Fresh" });
        });
    });
});
