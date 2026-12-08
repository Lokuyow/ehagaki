import "fake-indexeddb/auto";
import Dexie from "dexie";
import { afterEach, describe, expect, it, vi } from "vitest";
import { STORAGE_KEYS } from "../../lib/constants";
import {
    EHAGAKI_DB_NAME,
    EHagakiDB,
    type ProfileRecord,
} from "../../lib/storage/ehagakiDb";
import {
    DexieProfilesRepository,
    type ProfileEventCandidate,
} from "../../lib/storage/profilesRepository";
import { legacyProfileImportId } from "../../lib/storage/legacyImportMarkers";
import type { ProfileData } from "../../lib/types";

const PUBKEY = "1".repeat(64);
const OTHER_PUBKEY = "2".repeat(64);
const LOWER_EVENT_ID = "a".repeat(64);
const HIGHER_EVENT_ID = "b".repeat(64);
const testDbNames = new Set<string>();

function createTestDb(): EHagakiDB {
    const name = `${EHAGAKI_DB_NAME}-profiles-test-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    testDbNames.add(name);
    return new EHagakiDB(name);
}

function createProfile(overrides: Partial<ProfileData> = {}): ProfileData {
    return {
        name: "alice",
        displayName: "Alice",
        picture: "https://example.com/alice.png",
        npub: "npub1alice",
        nprofile: "nprofile1alice",
        ...overrides,
    };
}

function createCandidate(
    overrides: Partial<Omit<ProfileEventCandidate, "profile">> & {
        profile?: Partial<ProfileData>;
    } = {},
): ProfileEventCandidate {
    return {
        pubkeyHex: overrides.pubkeyHex ?? PUBKEY,
        profile: createProfile(overrides.profile),
        sourceEventId: overrides.sourceEventId ?? LOWER_EVENT_ID,
        updatedAtFromEvent: overrides.updatedAtFromEvent ?? 100,
        observedRelays: overrides.observedRelays ?? [],
        fetchedAt: overrides.fetchedAt ?? 1_000,
    };
}

function createRecord(overrides: Partial<ProfileRecord> = {}): ProfileRecord {
    return {
        pubkeyHex: PUBKEY,
        name: "existing",
        displayName: "Existing",
        pictureUrl: "https://example.com/existing.png",
        npub: "npub1existing",
        nprofile: "nprofile1existing",
        fetchedAt: 900,
        updatedAt: 900,
        schemaVersion: 1,
        ...overrides,
    };
}

afterEach(async () => {
    vi.restoreAllMocks();
    for (const name of testDbNames) {
        await Dexie.delete(name);
    }
    testDbNames.clear();
});

describe("DexieProfilesRepository.upsertCandidate", () => {
    it("backfills a NIP-05 claim from the same event and clears it when a newer profile removes it", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db);
        await db.profiles.put(createRecord({
            sourceEventId: LOWER_EVENT_ID, updatedAtFromEvent: 100, fetchedAt: 1_000,
        }));

        const backfill = await repository.upsertCandidate(PUBKEY, createCandidate({
            profile: { nip05: "alice@example.com" },
        }));
        expect(backfill.decision).toBe("merged-same-event");
        await expect(repository.get(PUBKEY)).resolves.toMatchObject({ nip05: "alice@example.com" });

        await repository.upsertCandidate(PUBKEY, createCandidate({
            sourceEventId: HIGHER_EVENT_ID, updatedAtFromEvent: 101, profile: { nip05: null },
        }));
        await expect(repository.get(PUBKEY)).resolves.toMatchObject({ nip05: null });
    });

    it("inserts a first candidate and merges normalized profile and observed relays", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db, () => 2_000);

        const result = await repository.upsertCandidate(PUBKEY, createCandidate({
            profile: {
                profileRelays: [
                    "wss://Relay-One.example.com////",
                    "https://invalid.example.com/",
                ],
            },
            observedRelays: [
                "wss://relay-one.example.com/",
                "ws://relay-two.example.com/path",
                "bad relay",
            ],
        }));

        expect(result.decision).toBe("inserted");
        expect(result.currentEventConfirmed).toBe(true);
        expect(result.acceptedRecord).toMatchObject({
            pubkeyHex: PUBKEY,
            sourceEventId: LOWER_EVENT_ID,
            updatedAtFromEvent: 100,
            fetchedAt: 1_000,
            profileRelays: [
                "wss://relay-one.example.com/",
                "ws://relay-two.example.com/path",
            ],
            schemaVersion: 2,
        });
        expect(result.acceptedProfile?.profileRelays).toEqual(result.acceptedRecord?.profileRelays);
        await expect(repository.getRecord(PUBKEY)).resolves.toEqual(result.acceptedRecord);
    });

    it("replaces an older event and saves only the new candidate relay context", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db, () => 2_000);
        await db.profiles.put(createRecord({
            sourceEventId: LOWER_EVENT_ID,
            updatedAtFromEvent: 100,
            profileRelays: ["wss://old.example.com/"],
        }));

        const result = await repository.upsertCandidate(PUBKEY, createCandidate({
            sourceEventId: HIGHER_EVENT_ID,
            updatedAtFromEvent: 101,
            profile: {
                name: "new",
                nprofile: "nprofile1new",
                profileRelays: ["wss://profile.example.com"],
            },
            observedRelays: ["wss://observed.example.com"],
        }));

        expect(result.decision).toBe("replaced");
        expect(result.currentEventConfirmed).toBe(true);
        expect(result.acceptedRecord).toMatchObject({
            name: "new",
            nprofile: "nprofile1new",
            sourceEventId: HIGHER_EVENT_ID,
            profileRelays: [
                "wss://profile.example.com/",
                "wss://observed.example.com/",
            ],
        });
    });

    it("rejects an older event and returns the accepted existing profile", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db);
        const existing = createRecord({
            sourceEventId: LOWER_EVENT_ID,
            updatedAtFromEvent: 200,
        });
        await db.profiles.put(existing);

        const result = await repository.upsertCandidate(PUBKEY, createCandidate({
            sourceEventId: HIGHER_EVENT_ID,
            updatedAtFromEvent: 100,
        }));

        expect(result.decision).toBe("rejected-older");
        expect(result.currentEventConfirmed).toBe(false);
        expect(result.acceptedRecord).toEqual(existing);
        expect(result.acceptedProfile?.name).toBe("existing");
    });

    it("uses the lower event id as the NIP-01 tie-break winner", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db, () => 2_000);
        await db.profiles.put(createRecord({
            sourceEventId: HIGHER_EVENT_ID,
            updatedAtFromEvent: 100,
        }));

        const result = await repository.upsertCandidate(PUBKEY, createCandidate({
            sourceEventId: LOWER_EVENT_ID,
            updatedAtFromEvent: 100,
        }));

        expect(result.decision).toBe("replaced");
        expect(result.currentEventConfirmed).toBe(true);
        expect(result.acceptedRecord?.sourceEventId).toBe(LOWER_EVENT_ID);
    });

    it("rejects the higher event id when timestamps are equal", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db);
        const existing = createRecord({
            sourceEventId: LOWER_EVENT_ID,
            updatedAtFromEvent: 100,
        });
        await db.profiles.put(existing);

        const result = await repository.upsertCandidate(PUBKEY, createCandidate({
            sourceEventId: HIGHER_EVENT_ID,
            updatedAtFromEvent: 100,
        }));

        expect(result.decision).toBe("rejected-tie-break");
        expect(result.currentEventConfirmed).toBe(false);
        expect(result.acceptedRecord).toEqual(existing);
    });

    it("keeps an unchanged copy of the same event", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db);
        const existing = createRecord({
            sourceEventId: LOWER_EVENT_ID,
            updatedAtFromEvent: 100,
            fetchedAt: 1_000,
            profileRelays: ["wss://existing.example.com/"],
        });
        await db.profiles.put(existing);

        const result = await repository.upsertCandidate(PUBKEY, createCandidate({
            fetchedAt: 1_000,
            observedRelays: ["wss://existing.example.com"],
        }));

        expect(result.decision).toBe("kept-existing");
        expect(result.currentEventConfirmed).toBe(true);
        expect(result.acceptedRecord).toEqual(existing);
    });

    it("merges relay information and a later fetchedAt for the same event", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db, () => 2_000);
        await db.profiles.put(createRecord({
            sourceEventId: LOWER_EVENT_ID,
            updatedAtFromEvent: 100,
            fetchedAt: 1_000,
            profileRelays: ["wss://existing.example.com/"],
            nprofile: "nprofile1preserved",
        }));

        const result = await repository.upsertCandidate(PUBKEY, createCandidate({
            fetchedAt: 1_100,
            profile: {
                nprofile: "nprofile1must-not-replace",
                profileRelays: ["wss://profile.example.com"],
            },
            observedRelays: ["wss://observed.example.com"],
        }));

        expect(result.decision).toBe("merged-same-event");
        expect(result.currentEventConfirmed).toBe(true);
        expect(result.acceptedRecord).toMatchObject({
            nprofile: "nprofile1preserved",
            fetchedAt: 1_100,
            updatedAt: 2_000,
            schemaVersion: 2,
            profileRelays: [
                "wss://existing.example.com/",
                "wss://profile.example.com/",
                "wss://observed.example.com/",
            ],
        });
        expect(result.acceptedProfile?.profileRelays).toEqual(result.acceptedRecord?.profileRelays);
    });

    it("rejects pubkey mismatches and malformed candidates", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db);

        const mismatch = await repository.upsertCandidate(PUBKEY, createCandidate({
            pubkeyHex: OTHER_PUBKEY,
        }));
        const invalidId = await repository.upsertCandidate(PUBKEY, createCandidate({
            sourceEventId: "invalid",
        }));
        const invalidTime = await repository.upsertCandidate(PUBKEY, createCandidate({
            updatedAtFromEvent: -1,
        }));

        for (const result of [mismatch, invalidId, invalidTime]) {
            expect(result.decision).toBe("rejected-invalid");
            expect(result.currentEventConfirmed).toBe(false);
            expect(result.acceptedRecord).toBeNull();
            expect(result.acceptedProfile).toBeNull();
        }
        await expect(repository.getRecord(PUBKEY)).resolves.toBeNull();
    });

    it.each([1, 2])("replaces a schemaVersion %s record without complete event identity", async (schemaVersion) => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db, () => 2_000);
        await db.profiles.put(createRecord({
            schemaVersion,
            updatedAtFromEvent: 500,
            sourceEventId: undefined,
        }));

        const result = await repository.upsertCandidate(PUBKEY, createCandidate({
            updatedAtFromEvent: 100,
        }));

        expect(result.decision).toBe("replaced");
        expect(result.currentEventConfirmed).toBe(true);
        expect(result.acceptedRecord).toMatchObject({
            sourceEventId: LOWER_EVENT_ID,
            updatedAtFromEvent: 100,
            schemaVersion: 2,
        });
    });

    it("does not roll back when candidates for one pubkey are upserted concurrently", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db, () => 2_000);

        await Promise.all([
            repository.upsertCandidate(PUBKEY, createCandidate({
                sourceEventId: LOWER_EVENT_ID,
                updatedAtFromEvent: 100,
                profile: { name: "older" },
            })),
            repository.upsertCandidate(PUBKEY, createCandidate({
                sourceEventId: HIGHER_EVENT_ID,
                updatedAtFromEvent: 200,
                profile: { name: "newer" },
            })),
        ]);

        await expect(repository.getRecord(PUBKEY)).resolves.toMatchObject({
            name: "newer",
            sourceEventId: HIGHER_EVENT_ID,
            updatedAtFromEvent: 200,
        });
    });
});

describe("DexieProfilesRepository compatibility APIs", () => {
    it("keeps put, get, and delete compatible while writing schemaVersion 2 without event identity", async () => {
        const db = createTestDb();
        const removeItem = vi.fn();
        const repository = new DexieProfilesRepository(db, () => 1_234, () => ({
            getItem: () => null,
            removeItem,
        }));
        const profile = createProfile({
            profileRelays: ["wss://relay.example.com/"],
            fetchedAt: 1_000,
            updatedAtFromEvent: 900,
        });

        await repository.put(PUBKEY, profile);

        await expect(repository.get(PUBKEY)).resolves.toEqual(profile);
        const storedRecord = await repository.getRecord(PUBKEY);
        expect(storedRecord).toMatchObject({
            schemaVersion: 2,
            updatedAtFromEvent: 900,
        });
        expect(storedRecord?.sourceEventId).toBeUndefined();

        await repository.delete(PUBKEY);
        await expect(repository.getRecord(PUBKEY)).resolves.toBeNull();
        expect(removeItem).toHaveBeenCalledWith(STORAGE_KEYS.NOSTR_PROFILE + PUBKEY);
    });

    it("keeps legacy localStorage fallback and promotion inside get", async () => {
        const db = createTestDb();
        const legacyProfile = createProfile({ fetchedAt: 1_000 });
        const getItem = vi.fn((key: string) => (
            key === STORAGE_KEYS.NOSTR_PROFILE + PUBKEY
                ? JSON.stringify(legacyProfile)
                : null
        ));
        const repository = new DexieProfilesRepository(db, () => 1_234, () => ({
            getItem,
            removeItem: vi.fn(),
        }));

        await expect(repository.get(PUBKEY)).resolves.toEqual(legacyProfile);
        expect(getItem).toHaveBeenCalledWith(STORAGE_KEYS.NOSTR_PROFILE + PUBKEY);
        const promotedRecord = await repository.getRecord(PUBKEY);
        expect(promotedRecord).toMatchObject({
            name: "alice",
            schemaVersion: 2,
        });
        expect(promotedRecord?.sourceEventId).toBeUndefined();
    });

    it("returns null from getRecord only when the IndexedDB record is absent", async () => {
        const db = createTestDb();
        const getItem = vi.fn(() => JSON.stringify(createProfile()));
        const repository = new DexieProfilesRepository(db, Date.now, () => ({
            getItem,
            removeItem: vi.fn(),
        }));

        await expect(repository.getRecord(PUBKEY)).resolves.toBeNull();
        expect(getItem).not.toHaveBeenCalled();
    });

    it("bulkGetRecords preserves input order, duplicates, and missing entries", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db);
        const first = createRecord({ pubkeyHex: PUBKEY, name: "first" });
        const second = createRecord({ pubkeyHex: OTHER_PUBKEY, name: "second" });
        await db.profiles.bulkPut([first, second]);

        await expect(repository.bulkGetRecords([
            OTHER_PUBKEY,
            "3".repeat(64),
            PUBKEY,
            OTHER_PUBKEY,
        ])).resolves.toEqual([
            second,
            null,
            first,
            second,
        ]);
    });

    it("bulkGetRecords propagates IndexedDB failures without reading legacy storage", async () => {
        const db = createTestDb();
        const getItem = vi.fn(() => JSON.stringify(createProfile()));
        const repository = new DexieProfilesRepository(db, Date.now, () => ({
            getItem,
            removeItem: vi.fn(),
        }));
        const failure = new Error("bulk read failed");
        vi.spyOn(db.profiles, "bulkGet").mockRejectedValueOnce(failure);

        await expect(repository.bulkGetRecords([PUBKEY])).rejects.toBe(failure);
        expect(getItem).not.toHaveBeenCalled();
    });

    it("bulkGetRecords returns an empty list without touching IndexedDB", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db);
        const bulkGet = vi.spyOn(db.profiles, "bulkGet");

        await expect(repository.bulkGetRecords([])).resolves.toEqual([]);
        expect(bulkGet).not.toHaveBeenCalled();
    });

    it("propagates IndexedDB access failures from getRecord without reading legacy storage", async () => {
        const db = createTestDb();
        const getItem = vi.fn(() => JSON.stringify(createProfile()));
        const repository = new DexieProfilesRepository(db, Date.now, () => ({
            getItem,
            removeItem: vi.fn(),
        }));
        const failure = new Error("IndexedDB unavailable");
        vi.spyOn(db.profiles, "get").mockRejectedValueOnce(failure);

        await expect(repository.getRecord(PUBKEY)).rejects.toBe(failure);
        expect(getItem).not.toHaveBeenCalled();
    });
});

describe("DexieProfilesRepository.get legacy import edge cases", () => {
    const legacyKey = STORAGE_KEYS.NOSTR_PROFILE + PUBKEY;
    const markerId = legacyProfileImportId(PUBKEY);

    function createStorage(values: Record<string, string> = {}) {
        const store = new Map(Object.entries(values));
        return {
            getItem: vi.fn((key: string) => store.get(key) ?? null),
            removeItem: vi.fn((key: string) => { store.delete(key); }),
            has: (key: string) => store.has(key),
        };
    }

    it("returns null for an empty pubkey without touching IndexedDB or legacy storage", async () => {
        const db = createTestDb();
        const storage = createStorage();
        const repository = new DexieProfilesRepository(db, Date.now, () => storage);
        const get = vi.spyOn(db.profiles, "get");

        await expect(repository.get("")).resolves.toBeNull();
        expect(get).not.toHaveBeenCalled();
        expect(storage.getItem).not.toHaveBeenCalled();
    });

    it("returns the IndexedDB record and marks the legacy import as done", async () => {
        const db = createTestDb();
        const storage = createStorage({ [legacyKey]: JSON.stringify(createProfile({ name: "legacy" })) });
        const repository = new DexieProfilesRepository(db, () => 5_000, () => storage);
        await db.profiles.put(createRecord({ name: "stored" }));

        await expect(repository.get(PUBKEY)).resolves.toMatchObject({ name: "stored" });
        await expect(db.legacyImportState.get(markerId)).resolves.toMatchObject({ done: true });
        expect(storage.getItem).not.toHaveBeenCalled();
    });

    it("still returns the IndexedDB record when the legacy marker cannot be written", async () => {
        const db = createTestDb();
        const storage = createStorage();
        const repository = new DexieProfilesRepository(db, Date.now, () => storage);
        await db.profiles.put(createRecord({ name: "stored" }));
        vi.spyOn(db.legacyImportState, "put").mockRejectedValue(new Error("marker write failed"));

        await expect(repository.get(PUBKEY)).resolves.toMatchObject({ name: "stored" });
    });

    it("falls back to legacy storage instead of rejecting when the marker cannot be read", async () => {
        const db = createTestDb();
        const legacyProfile = createProfile({ name: "legacy", fetchedAt: 1_000 });
        const storage = createStorage({ [legacyKey]: JSON.stringify(legacyProfile) });
        const repository = new DexieProfilesRepository(db, Date.now, () => storage);
        vi.spyOn(db.legacyImportState, "get").mockRejectedValue(new Error("marker read failed"));

        await expect(repository.get(PUBKEY)).resolves.toEqual(legacyProfile);
        expect(storage.has(legacyKey)).toBe(true);
    });

    it("returns null for an unknown pubkey even when the miss marker cannot be written", async () => {
        const db = createTestDb();
        const storage = createStorage();
        const repository = new DexieProfilesRepository(db, Date.now, () => storage);
        vi.spyOn(db.legacyImportState, "put").mockRejectedValue(new Error("marker write failed"));

        await expect(repository.get(PUBKEY)).resolves.toBeNull();
    });

    it("does not resurrect a legacy profile once the import marker is done", async () => {
        const db = createTestDb();
        const storage = createStorage({ [legacyKey]: JSON.stringify(createProfile({ name: "legacy" })) });
        const repository = new DexieProfilesRepository(db, Date.now, () => storage);
        await db.legacyImportState.put({ id: markerId, done: true, updatedAt: 1 });

        await expect(repository.get(PUBKEY)).resolves.toBeNull();
        expect(storage.getItem).not.toHaveBeenCalled();
        await expect(repository.getRecord(PUBKEY)).resolves.toBeNull();
    });

    it("migrates a legacy profile once and serves later reads from IndexedDB", async () => {
        const db = createTestDb();
        const legacyProfile = createProfile({ name: "legacy", fetchedAt: 1_000 });
        const storage = createStorage({ [legacyKey]: JSON.stringify(legacyProfile) });
        const repository = new DexieProfilesRepository(db, () => 2_000, () => storage);

        await expect(repository.get(PUBKEY)).resolves.toEqual(legacyProfile);
        expect(storage.has(legacyKey)).toBe(false);
        await expect(db.legacyImportState.get(markerId)).resolves.toMatchObject({ done: true });

        storage.getItem.mockClear();
        await expect(repository.get(PUBKEY)).resolves.toMatchObject({ name: "legacy", fetchedAt: 1_000 });
        expect(storage.getItem).not.toHaveBeenCalled();
    });

    it("does not overwrite a record that appears while the legacy profile is being imported", async () => {
        const db = createTestDb();
        const storage = createStorage({ [legacyKey]: JSON.stringify(createProfile({ name: "legacy" })) });
        const repository = new DexieProfilesRepository(db, Date.now, () => storage);
        const originalGet = db.profiles.get.bind(db.profiles);
        let calls = 0;
        vi.spyOn(db.profiles, "get").mockImplementation(((key: string) => {
            calls += 1;
            // The first read (outside the transaction) misses; a concurrent writer then stores a record.
            if (calls === 1) {
                return db.profiles.put(createRecord({ name: "concurrent" })).then(() => undefined);
            }
            return originalGet(key);
        }) as never);

        await repository.get(PUBKEY);
        await expect(repository.getRecord(PUBKEY)).resolves.toMatchObject({ name: "concurrent" });
    });

    it("keeps malformed legacy JSON in place and does not write a record or marker", async () => {
        const db = createTestDb();
        const storage = createStorage({ [legacyKey]: "{not json" });
        const repository = new DexieProfilesRepository(db, Date.now, () => storage);

        await expect(repository.get(PUBKEY)).resolves.toBeNull();
        expect(storage.has(legacyKey)).toBe(true);
        await expect(repository.getRecord(PUBKEY)).resolves.toBeNull();
        await expect(db.legacyImportState.get(markerId)).resolves.toBeUndefined();
    });

    it("returns the legacy profile and keeps the source when the import transaction fails", async () => {
        const db = createTestDb();
        const legacyProfile = createProfile({ name: "legacy", fetchedAt: 1_000 });
        const storage = createStorage({ [legacyKey]: JSON.stringify(legacyProfile) });
        const repository = new DexieProfilesRepository(db, Date.now, () => storage);
        vi.spyOn(db, "transaction").mockRejectedValue(new Error("transaction failed") as never);

        await expect(repository.get(PUBKEY)).resolves.toEqual(legacyProfile);
        expect(storage.has(legacyKey)).toBe(true);
    });
});

describe("DexieProfilesRepository.upsertCandidate across many pubkeys", () => {
    function pubkeyAt(index: number): string {
        return index.toString(16).padStart(64, "0");
    }

    it("keeps per-pubkey decisions independent when 50 candidates are upserted together", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db, () => 3_000);
        const pubkeys = Array.from({ length: 50 }, (_, index) => pubkeyAt(index + 1));
        // Every fifth pubkey already has a newer event, so its candidate must be rejected.
        await db.profiles.bulkPut(pubkeys.filter((_, index) => index % 5 === 0).map((pubkeyHex) => createRecord({
            pubkeyHex,
            name: "newer",
            sourceEventId: HIGHER_EVENT_ID,
            updatedAtFromEvent: 500,
        })));

        const results = await Promise.all(pubkeys.map((pubkeyHex, index) => repository.upsertCandidate(
            pubkeyHex,
            createCandidate({
                pubkeyHex: index === 7 ? PUBKEY : pubkeyHex,
                profile: { name: `candidate-${index}` },
            }),
        )));

        results.forEach((result, index) => {
            if (index === 7) {
                expect(result.decision).toBe("rejected-invalid");
                expect(result.acceptedRecord).toBeNull();
            } else if (index % 5 === 0) {
                expect(result.decision).toBe("rejected-older");
                expect(result.acceptedProfile).toMatchObject({ name: "newer" });
            } else {
                expect(result.decision).toBe("inserted");
                expect(result.acceptedProfile).toMatchObject({ name: `candidate-${index}` });
            }
        });
        const stored = await repository.bulkGetRecords(pubkeys);
        expect(stored[7]).toBeNull();
        expect(stored.filter((record) => record?.name === "newer")).toHaveLength(10);
        expect(stored.filter((record) => record?.name.startsWith("candidate-"))).toHaveLength(39);
    });

    it("merges relay URLs from duplicate candidates for the same event", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db, () => 3_000);

        await repository.upsertCandidate(PUBKEY, createCandidate({ observedRelays: ["wss://one.example.com/"] }));
        const second = await repository.upsertCandidate(PUBKEY, createCandidate({
            observedRelays: ["wss://two.example.com/", "wss://one.example.com/"],
            fetchedAt: 2_000,
        }));

        expect(second.decision).toBe("merged-same-event");
        await expect(repository.getRecord(PUBKEY)).resolves.toMatchObject({
            profileRelays: ["wss://one.example.com/", "wss://two.example.com/"],
            fetchedAt: 2_000,
        });
    });
});

describe("DexieProfilesRepository.upsertCandidates batch persistence", () => {
    function pubkeyAt(index: number): string {
        return index.toString(16).padStart(64, "0");
    }

    it("returns an empty array without opening an IndexedDB transaction", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db);
        const transactionSpy = vi.spyOn(db, "transaction");

        await expect(repository.upsertCandidates([])).resolves.toEqual([]);
        expect(transactionSpy).not.toHaveBeenCalled();
    });

    it("processes 50 mixed candidates in a single rw transaction with one bulkGet and one bulkPut", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db, () => 3_000);
        const pubkeys = Array.from({ length: 50 }, (_, index) => pubkeyAt(index + 1));
        await db.profiles.bulkPut(pubkeys.filter((_, index) => index % 5 === 0).map((pubkeyHex) => createRecord({
            pubkeyHex,
            name: "newer",
            sourceEventId: HIGHER_EVENT_ID,
            updatedAtFromEvent: 500,
        })));

        const transactionSpy = vi.spyOn(db, "transaction");
        const bulkGetSpy = vi.spyOn(db.profiles, "bulkGet");
        const bulkPutSpy = vi.spyOn(db.profiles, "bulkPut");
        const getSpy = vi.spyOn(db.profiles, "get");
        const putSpy = vi.spyOn(db.profiles, "put");

        const results = await repository.upsertCandidates(
            pubkeys.map((pubkeyHex, index) => ({
                pubkeyHex,
                candidate: createCandidate({
                    pubkeyHex: index === 7 ? PUBKEY : pubkeyHex,
                    profile: { name: `batch-${index}` },
                }),
            })),
        );

        expect(transactionSpy).toHaveBeenCalledTimes(1);
        expect(bulkGetSpy).toHaveBeenCalledTimes(1);
        expect(bulkPutSpy).toHaveBeenCalledTimes(1);
        expect(getSpy).not.toHaveBeenCalled();
        expect(putSpy).not.toHaveBeenCalled();

        results.forEach((result, index) => {
            if (index === 7) {
                expect(result.decision).toBe("rejected-invalid");
                expect(result.acceptedRecord).toBeNull();
            } else if (index % 5 === 0) {
                expect(result.decision).toBe("rejected-older");
                expect(result.acceptedProfile).toMatchObject({ name: "newer" });
            } else {
                expect(result.decision).toBe("inserted");
                expect(result.acceptedProfile).toMatchObject({ name: `batch-${index}` });
            }
        });

        const stored = await repository.bulkGetRecords(pubkeys);
        expect(stored[7]).toBeNull();
        expect(stored.filter((record) => record?.name === "newer")).toHaveLength(10);
        expect(stored.filter((record) => record?.name.startsWith("batch-"))).toHaveLength(39);
    });

    it("skips bulkPut when every candidate in the batch is kept or rejected", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db, () => 3_000);
        await repository.upsertCandidate(PUBKEY, createCandidate({
            observedRelays: ["wss://one.example.com/"],
            fetchedAt: 2_000,
        }));
        const bulkPutSpy = vi.spyOn(db.profiles, "bulkPut");

        const results = await repository.upsertCandidates([
            {
                pubkeyHex: PUBKEY,
                candidate: createCandidate({
                    observedRelays: ["wss://one.example.com/"],
                    fetchedAt: 1_500,
                }),
            },
            {
                pubkeyHex: OTHER_PUBKEY,
                candidate: createCandidate({ pubkeyHex: PUBKEY }),
            },
        ]);

        expect(results.map((r) => r.decision)).toEqual(["kept-existing", "rejected-invalid"]);
        expect(bulkPutSpy).not.toHaveBeenCalled();
    });

    it("merges sequential duplicates for the same pubkey within a single batch", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db, () => 3_000);

        const results = await repository.upsertCandidates([
            {
                pubkeyHex: PUBKEY,
                candidate: createCandidate({
                    observedRelays: ["wss://one.example.com/"],
                    fetchedAt: 1_000,
                }),
            },
            {
                pubkeyHex: PUBKEY,
                candidate: createCandidate({
                    observedRelays: ["wss://two.example.com/"],
                    fetchedAt: 2_000,
                }),
            },
        ]);

        expect(results.map((r) => r.decision)).toEqual(["inserted", "merged-same-event"]);
        await expect(repository.getRecord(PUBKEY)).resolves.toMatchObject({
            profileRelays: ["wss://one.example.com/", "wss://two.example.com/"],
            fetchedAt: 2_000,
        });
    });

    it("propagates transaction failures from upsertCandidates", async () => {
        const db = createTestDb();
        const repository = new DexieProfilesRepository(db, () => 3_000);
        const failure = new Error("batch write failed");
        vi.spyOn(db, "transaction").mockRejectedValueOnce(failure as never);

        await expect(repository.upsertCandidates([
            { pubkeyHex: PUBKEY, candidate: createCandidate() },
        ])).rejects.toBe(failure);
    });
});

describe("DexieProfilesRepository.get legacy import memoization", () => {
    function createStorage(values: Record<string, string> = {}) {
        const store = new Map(Object.entries(values));
        return {
            getItem: vi.fn((key: string) => store.get(key) ?? null),
            removeItem: vi.fn((key: string) => { store.delete(key); }),
        };
    }

    it("memoizes legacyImportState for repeated get calls on a saved pubkey", async () => {
        const db = createTestDb();
        const storage = createStorage();
        const repository = new DexieProfilesRepository(db, () => 1_000, () => storage);
        await db.profiles.put(createRecord({ name: "stored" }));
        const markerGetSpy = vi.spyOn(db.legacyImportState, "get");
        const markerPutSpy = vi.spyOn(db.legacyImportState, "put");

        for (let i = 0; i < 10; i += 1) {
            await expect(repository.get(PUBKEY)).resolves.toMatchObject({ name: "stored" });
        }

        expect(markerGetSpy).toHaveBeenCalledTimes(1);
        expect(markerPutSpy).toHaveBeenCalledTimes(1);
    });

    it("memoizes existing done markers on repeated get calls", async () => {
        const db = createTestDb();
        const storage = createStorage();
        const repository = new DexieProfilesRepository(db, () => 1_000, () => storage);
        await db.legacyImportState.put({ id: legacyProfileImportId(PUBKEY), done: true, updatedAt: 1 });
        const markerGetSpy = vi.spyOn(db.legacyImportState, "get");

        for (let i = 0; i < 10; i += 1) {
            await expect(repository.get(PUBKEY)).resolves.toBeNull();
        }

        expect(markerGetSpy).toHaveBeenCalledTimes(1);
        expect(storage.getItem).not.toHaveBeenCalled();
    });

    it("does not write legacyImportState on unknown pubkey misses and memoizes the miss in memory", async () => {
        const db = createTestDb();
        const storage = createStorage();
        const repository = new DexieProfilesRepository(db, () => 1_000, () => storage);
        const markerGetSpy = vi.spyOn(db.legacyImportState, "get");
        const markerPutSpy = vi.spyOn(db.legacyImportState, "put");

        await expect(repository.get(PUBKEY)).resolves.toBeNull();
        await expect(repository.get(PUBKEY)).resolves.toBeNull();

        expect(markerPutSpy).not.toHaveBeenCalled();
        expect(markerGetSpy).toHaveBeenCalledTimes(1);
        expect(storage.getItem).toHaveBeenCalledTimes(1);
        await expect(db.legacyImportState.get(legacyProfileImportId(PUBKEY))).resolves.toBeUndefined();
    });
});
