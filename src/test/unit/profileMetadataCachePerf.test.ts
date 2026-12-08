import "fake-indexeddb/auto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
    profileMetadataCache,
    profileMetadataCacheInternals,
} from "../../lib/profileMetadataCache.svelte";
import {
    ehagakiStartupDb,
    type ProfileRecord,
} from "../../lib/storage/ehagakiDb";
import { profilesRepository } from "../../lib/storage/profilesRepository";
import { observeReactiveProfileEntry } from "../helpers/profileMetadataCacheReactivityHarness.svelte";

function pubkeyAt(index: number): string {
    return (index + 1).toString(16).padStart(64, "0");
}

function createRecord(pubkeyHex: string, overrides: Partial<ProfileRecord> = {}): ProfileRecord {
    return {
        pubkeyHex,
        name: "Stored",
        displayName: "Stored User",
        pictureUrl: "https://example.com/stored.png?profile=true",
        npub: `npub-${pubkeyHex.slice(0, 8)}`,
        nprofile: `nprofile-${pubkeyHex.slice(0, 8)}`,
        fetchedAt: Date.now(),
        updatedAt: Date.now(),
        updatedAtFromEvent: 100,
        sourceEventId: pubkeyHex,
        schemaVersion: 2,
        ...overrides,
    };
}

function createRxNostrForPubkeys(pubkeys: string[], createdAt = 100, eventIdPrefix = "") {
    const indexByPubkey = new Map(pubkeys.map((pubkeyHex, index) => [pubkeyHex, index]));
    const use = vi.fn((rxReq: { emit: (filter: { authors?: string[] }) => void }, options: {
        on: { relays: string[] };
    }) => {
        let authors: string[] = [];
        const originalEmit = rxReq.emit.bind(rxReq);
        rxReq.emit = (filter) => {
            authors = [...(filter.authors ?? [])];
            originalEmit(filter);
        };

        return {
            subscribe: (observer: {
                next?: (packet: unknown) => void;
                complete?: () => void;
            }) => {
                queueMicrotask(() => {
                    for (const author of authors) {
                        const index = indexByPubkey.get(author) ?? 0;
                        const eventId = eventIdPrefix
                            ? `${eventIdPrefix}${author.slice(eventIdPrefix.length)}`
                            : author;
                        observer.next?.({
                            event: {
                                id: eventId,
                                kind: 0,
                                pubkey: author,
                                content: JSON.stringify({ name: `Network ${index}` }),
                                created_at: createdAt,
                            },
                            from: options.on.relays[0] ?? "wss://relay.example.com/",
                        });
                    }
                    observer.complete?.();
                });
                return { unsubscribe: vi.fn() };
            },
        };
    });

    return { use };
}

describe("profileMetadataCache key-level reactivity and batch persistence", () => {
    beforeEach(async () => {
        profileMetadataCacheInternals.resetForTests();
        await ehagakiStartupDb.open();
        await ehagakiStartupDb.profiles.clear();
        await ehagakiStartupDb.legacyImportState.clear();
    });

    afterEach(async () => {
        vi.restoreAllMocks();
        profileMetadataCacheInternals.resetForTests();
        await ehagakiStartupDb.profiles.clear().catch(() => undefined);
        await ehagakiStartupDb.legacyImportState.clear().catch(() => undefined);
    });

    it("causes zero $effect re-runs on cached pubkeys when unrelated pubkeys update or are garbage-collected", async () => {
        let fakeNow = Date.parse("2026-01-01T00:00:00.000Z");
        vi.spyOn(Date, "now").mockImplementation(() => fakeNow);

        const watchedPubkeys = Array.from({ length: 50 }, (_, index) => pubkeyAt(index));
        const unrelatedPubkeys = Array.from({ length: 50 }, (_, index) => pubkeyAt(100 + index));
        const expiringPubkey = pubkeyAt(200);

        await ehagakiStartupDb.profiles.bulkPut([
            ...watchedPubkeys.map((pubkeyHex, index) => createRecord(pubkeyHex, { name: `Watched ${index}` })),
            ...unrelatedPubkeys.map((pubkeyHex, index) => createRecord(pubkeyHex, { name: `Unrelated ${index}` })),
            createRecord(expiringPubkey, { name: "Expiring" }),
        ]);

        // Load an expiring entry first, then advance past GC window before loading watched entries.
        await profileMetadataCache.getCachedProfiles([expiringPubkey]);
        fakeNow += profileMetadataCacheInternals.PROFILE_CACHE_GC_MS + 1;
        await profileMetadataCache.getCachedProfiles(watchedPubkeys);

        const observers = watchedPubkeys.map((pubkeyHex) =>
            observeReactiveProfileEntry(pubkeyHex, profileMetadataCache.getReactiveEntry),
        );
        try {
            const baselineCounts = observers.map((observer) => observer.values.length);
            expect(baselineCounts.every((count) => count === 1)).toBe(true);

            // Unrelated bulk restore + sequential updates must not re-run any watched observer.
            await profileMetadataCache.getCachedProfiles([unrelatedPubkeys[0]]);
            for (let index = 1; index < 50; index += 1) {
                await profileMetadataCache.getCachedProfiles([unrelatedPubkeys[index]]);
            }
            observers.forEach((observer, index) => {
                observer.latest();
                expect(observer.values).toHaveLength(baselineCounts[index]);
            });

            // Trigger GC via a network request failure on another pubkey; watched observers remain untouched.
            const failingRxNostr = { use: vi.fn(() => { throw new Error("REQ setup failed"); }) };
            await profileMetadataCache.getProfile(pubkeyAt(201), {
                rxNostr: failingRxNostr as never,
                forceRefresh: true,
            });
            expect(profileMetadataCache.getReactiveEntry(expiringPubkey)).toBeNull();
            observers.forEach((observer, index) => {
                observer.latest();
                expect(observer.values).toHaveLength(baselineCounts[index]);
            });

            // Updating only watchedPubkeys[0] with a newer kind:0 event re-runs only observers[0].
            const rxNostr = createRxNostrForPubkeys([watchedPubkeys[0]], 200, "f");
            await profileMetadataCache.getProfile(watchedPubkeys[0], {
                rxNostr: rxNostr as never,
                forceRefresh: true,
            });

            observers.forEach((observer, index) => {
                const latest = observer.latest();
                if (index === 0) {
                    expect(observer.values).toHaveLength(baselineCounts[0] + 1);
                    expect(latest?.profile).toMatchObject({ name: "Network 0" });
                } else {
                    expect(observer.values).toHaveLength(baselineCounts[index]);
                }
            });
        } finally {
            observers.forEach((observer) => observer.dispose());
        }
    });

    it("persists a 50-pubkey network batch in a single IndexedDB rw transaction", async () => {
        const pubkeys = Array.from({ length: 50 }, (_, index) => pubkeyAt(index));
        let rwTransactions = 0;
        const originalTransaction = ehagakiStartupDb.transaction.bind(ehagakiStartupDb);
        vi.spyOn(ehagakiStartupDb, "transaction").mockImplementation(((mode: unknown, ...rest: unknown[]) => {
            if (mode === "rw") {
                rwTransactions += 1;
            }
            return (originalTransaction as (...args: unknown[]) => unknown)(mode, ...rest);
        }) as never);
        const putSpy = vi.spyOn(ehagakiStartupDb.profiles, "put");
        const bulkPutSpy = vi.spyOn(ehagakiStartupDb.profiles, "bulkPut");

        const rxNostr = createRxNostrForPubkeys(pubkeys);
        const result = await profileMetadataCache.getProfiles(pubkeys, { rxNostr: rxNostr as never });

        expect(rwTransactions).toBe(1);
        expect(bulkPutSpy).toHaveBeenCalledTimes(1);
        expect(putSpy).not.toHaveBeenCalled();
        pubkeys.forEach((pubkeyHex, index) => {
            expect(result[pubkeyHex]).toMatchObject({ name: `Network ${index}` });
            expect(profileMetadataCache.getReactiveEntry(pubkeyHex)?.persistence).toBe("persisted");
        });
    });

    it("falls back to per-pubkey upsertCandidate when batch upsertCandidates fails, isolating the failing pubkey", async () => {
        const pubkeys = Array.from({ length: 50 }, (_, index) => pubkeyAt(index));
        const failingPubkey = pubkeys[17];
        vi.spyOn(profilesRepository, "upsertCandidates").mockRejectedValueOnce(new Error("batch failed"));
        const originalUpsertCandidate = profilesRepository.upsertCandidate.bind(profilesRepository);
        const upsertCandidateSpy = vi.spyOn(profilesRepository, "upsertCandidate")
            .mockImplementation(async (pubkeyHex, candidate) => {
                if (pubkeyHex === failingPubkey) {
                    throw new Error("single pubkey write failed");
                }
                return originalUpsertCandidate(pubkeyHex, candidate);
            });

        const rxNostr = createRxNostrForPubkeys(pubkeys);
        const result = await profileMetadataCache.getProfiles(pubkeys, { rxNostr: rxNostr as never });

        expect(upsertCandidateSpy).toHaveBeenCalledTimes(50);
        pubkeys.forEach((pubkeyHex, index) => {
            expect(result[pubkeyHex]).toMatchObject({ name: `Network ${index}` });
            expect(profileMetadataCache.getReactiveEntry(pubkeyHex)?.persistence)
                .toBe(pubkeyHex === failingPubkey ? "temporary" : "persisted");
        });
    });

    it("falls back to per-pubkey upserts when the batch returns a mismatched result count", async () => {
        const pubkeys = Array.from({ length: 5 }, (_, index) => pubkeyAt(index));
        vi.spyOn(profilesRepository, "upsertCandidates").mockResolvedValueOnce([]);
        const upsertCandidateSpy = vi.spyOn(profilesRepository, "upsertCandidate");

        const rxNostr = createRxNostrForPubkeys(pubkeys);
        const result = await profileMetadataCache.getProfiles(pubkeys, { rxNostr: rxNostr as never });

        expect(upsertCandidateSpy).toHaveBeenCalledTimes(5);
        pubkeys.forEach((pubkeyHex, index) => {
            expect(result[pubkeyHex]).toMatchObject({ name: `Network ${index}` });
            expect(profileMetadataCache.getReactiveEntry(pubkeyHex)?.persistence).toBe("persisted");
        });
    });

    it("resolves an aborted consumer to null while the shared batch write is in flight, without affecting others", async () => {
        const [abortedPubkey, livePubkey] = [pubkeyAt(0), pubkeyAt(1)];
        const originalUpsertCandidates = profilesRepository.upsertCandidates.bind(profilesRepository);
        let releaseBatch!: () => void;
        const batchGate = new Promise<void>((resolve) => { releaseBatch = resolve; });
        let markBatchStarted!: () => void;
        const batchStarted = new Promise<void>((resolve) => { markBatchStarted = resolve; });
        vi.spyOn(profilesRepository, "upsertCandidates").mockImplementation(async (entries) => {
            markBatchStarted();
            await batchGate;
            return originalUpsertCandidates(entries);
        });
        const rxNostr = createRxNostrForPubkeys([abortedPubkey, livePubkey]);
        const abort = new AbortController();

        const aborted = profileMetadataCache.getProfile(abortedPubkey, {
            rxNostr: rxNostr as never,
            forceRefresh: true,
            signal: abort.signal,
        });
        const live = profileMetadataCache.getProfile(livePubkey, { rxNostr: rxNostr as never, forceRefresh: true });
        await batchStarted;
        abort.abort();
        releaseBatch();

        await expect(aborted).resolves.toBeNull();
        await expect(live).resolves.toMatchObject({ name: "Network 1" });
        expect(profileMetadataCache.getReactiveEntry(livePubkey)?.persistence).toBe("persisted");
        expect(profileMetadataCache.getReactiveEntry(abortedPubkey)).toBeNull();
        expect(profileMetadataCacheInternals.getPendingProfileCountForTests()).toBe(0);
    });

    it("restores 500 stored profiles in one bulk read with reactive entries and subscriber notifications", async () => {
        const pubkeys = Array.from({ length: 500 }, (_, index) => pubkeyAt(index));
        await ehagakiStartupDb.profiles.bulkPut(
            pubkeys.map((pubkeyHex, index) => createRecord(pubkeyHex, { name: `Bulk ${index}` })),
        );
        const bulkGetSpy = vi.spyOn(ehagakiStartupDb.profiles, "bulkGet");
        const listener = vi.fn();
        const unsubscribe = profileMetadataCache.subscribeProfiles(pubkeys, listener);

        const result = await profileMetadataCache.getProfiles(pubkeys, { allowBackgroundRefresh: false });

        expect(bulkGetSpy).toHaveBeenCalledTimes(1);
        expect(listener).toHaveBeenCalledTimes(500);
        pubkeys.forEach((pubkeyHex, index) => {
            expect(result[pubkeyHex]).toMatchObject({ name: `Bulk ${index}` });
            expect(profileMetadataCache.getReactiveEntry(pubkeyHex)).toMatchObject({
                status: "hit",
                persistence: "persisted",
            });
        });
        unsubscribe();
    });
});
