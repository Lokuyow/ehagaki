import { STORAGE_KEYS } from "../constants";
import {
    compareProfileEventIdentity,
    isValidProfileEventIdentity,
    type ProfileEventIdentity,
} from "../profileEventComparison";
import { RelayConfigUtils } from "../relayConfigUtils";
import type { ProfileData } from "../types";
import { areStringArraysEqual } from "../utils/arrayEqualityUtils";
import { ehagakiStartupDb, type EHagakiDB, type ProfileRecord } from "./ehagakiDb";
import { getAppStorage } from "../appStorage";
import { legacyProfileImportId } from "./legacyImportMarkers";

const PROFILE_SCHEMA_VERSION = 2;

export interface ProfileEventCandidate {
    pubkeyHex: string;
    profile: ProfileData;
    sourceEventId: string;
    updatedAtFromEvent: number;
    observedRelays: string[];
    fetchedAt: number;
}

export type ProfileUpsertDecision =
    | "inserted"
    | "replaced"
    | "kept-existing"
    | "merged-same-event"
    | "rejected-older"
    | "rejected-tie-break"
    | "rejected-invalid";

export interface ProfileUpsertResult {
    decision: ProfileUpsertDecision;
    acceptedRecord: ProfileRecord | null;
    acceptedProfile: ProfileData | null;
    currentEventConfirmed: boolean;
}

export interface ProfileCandidateEntry {
    pubkeyHex: string;
    candidate: ProfileEventCandidate;
}

export interface ProfilesRepository {
    get(pubkeyHex: string): Promise<ProfileData | null>;
    getRecord(pubkeyHex: string): Promise<ProfileRecord | null>;
    bulkGetRecords(pubkeys: string[]): Promise<Array<ProfileRecord | null>>;
    put(pubkeyHex: string, profile: ProfileData): Promise<void>;
    upsertCandidate(
        pubkeyHex: string,
        candidate: ProfileEventCandidate,
    ): Promise<ProfileUpsertResult>;
    /**
     * Applies the same decisions as `upsertCandidate` to many candidates in one transaction.
     * Results are in input order, and the batch is all-or-nothing: on rejection nothing was written.
     * Optional so that lightweight repositories can omit it; callers then upsert one by one.
     */
    upsertCandidates?(
        entries: ReadonlyArray<ProfileCandidateEntry>,
    ): Promise<ProfileUpsertResult[]>;
    delete(pubkeyHex: string): Promise<void>;
}

export function profileRecordToProfileData(record: ProfileRecord): ProfileData {
    return {
        name: record.name,
        displayName: record.displayName,
        ...(record.nip05 !== undefined && { nip05: record.nip05 }),
        picture: record.pictureUrl,
        npub: record.npub,
        nprofile: record.nprofile,
        profileRelays: record.profileRelays?.length ? record.profileRelays : undefined,
        fetchedAt: record.fetchedAt,
        updatedAtFromEvent: record.updatedAtFromEvent,
    };
}

function toRecord(pubkeyHex: string, profile: ProfileData, now: () => number): ProfileRecord {
    const updatedAt = now();

    return {
        pubkeyHex,
        name: profile.name || "",
        displayName: profile.displayName || "",
        ...(profile.nip05 !== undefined && { nip05: profile.nip05 }),
        pictureUrl: profile.picture || "",
        npub: profile.npub || "",
        nprofile: profile.nprofile || "",
        profileRelays: profile.profileRelays?.length ? profile.profileRelays : undefined,
        fetchedAt: profile.fetchedAt || updatedAt,
        updatedAtFromEvent: profile.updatedAtFromEvent,
        updatedAt,
        schemaVersion: PROFILE_SCHEMA_VERSION,
    };
}

function normalizeProfileRelays(...relayLists: Array<string[] | undefined>): string[] | undefined {
    const normalized = RelayConfigUtils.sanitizeExternalRelayUrls(relayLists.flatMap((relays) => relays ?? []));
    return normalized.length > 0 ? normalized : undefined;
}

function hasValidEventIdentity(record: ProfileRecord): record is ProfileRecord & ProfileEventIdentity {
    return record.sourceEventId !== undefined
        && record.updatedAtFromEvent !== undefined
        && isValidProfileEventIdentity({
            sourceEventId: record.sourceEventId,
            updatedAtFromEvent: record.updatedAtFromEvent,
        });
}

function isValidCandidate(pubkeyHex: string, candidate: ProfileEventCandidate): boolean {
    return pubkeyHex.length > 0
        && candidate.pubkeyHex === pubkeyHex
        && isValidProfileEventIdentity(candidate)
        && Number.isFinite(candidate.fetchedAt)
        && candidate.fetchedAt >= 0;
}

function toCandidateRecord(
    pubkeyHex: string,
    candidate: ProfileEventCandidate,
    updatedAt: number,
): ProfileRecord {
    const profileRelays = normalizeProfileRelays(
        candidate.profile.profileRelays,
        candidate.observedRelays,
    );

    return {
        pubkeyHex,
        name: candidate.profile.name || "",
        displayName: candidate.profile.displayName || "",
        ...(candidate.profile.nip05 !== undefined && { nip05: candidate.profile.nip05 }),
        pictureUrl: candidate.profile.picture || "",
        npub: candidate.profile.npub || "",
        nprofile: candidate.profile.nprofile || "",
        profileRelays,
        fetchedAt: candidate.fetchedAt,
        updatedAtFromEvent: candidate.updatedAtFromEvent,
        sourceEventId: candidate.sourceEventId,
        updatedAt,
        schemaVersion: PROFILE_SCHEMA_VERSION,
    };
}

function toUpsertResult(
    decision: ProfileUpsertDecision,
    acceptedRecord: ProfileRecord | null,
): ProfileUpsertResult {
    return {
        decision,
        acceptedRecord,
        acceptedProfile: acceptedRecord ? profileRecordToProfileData(acceptedRecord) : null,
        currentEventConfirmed: decision === "inserted"
            || decision === "replaced"
            || decision === "kept-existing"
            || decision === "merged-same-event",
    };
}

/** Decides how a candidate changes the stored record without touching IndexedDB; the caller writes `recordToWrite`. */
function evaluateCandidateUpsert(
    pubkeyHex: string,
    candidate: ProfileEventCandidate,
    existing: ProfileRecord | null,
    now: () => number,
): { result: ProfileUpsertResult; recordToWrite: ProfileRecord | null } {
    if (!isValidCandidate(pubkeyHex, candidate)) {
        return { result: toUpsertResult("rejected-invalid", existing), recordToWrite: null };
    }

    if (!existing || !hasValidEventIdentity(existing)) {
        const record = toCandidateRecord(pubkeyHex, candidate, now());
        return {
            result: toUpsertResult(existing ? "replaced" : "inserted", record),
            recordToWrite: record,
        };
    }

    const comparison = compareProfileEventIdentity(existing, candidate);

    if (comparison === "candidate-older") {
        return { result: toUpsertResult("rejected-older", existing), recordToWrite: null };
    }

    if (comparison === "candidate-loses-tie-break") {
        return { result: toUpsertResult("rejected-tie-break", existing), recordToWrite: null };
    }

    if (comparison === "candidate-newer" || comparison === "candidate-wins-tie-break") {
        const record = toCandidateRecord(pubkeyHex, candidate, now());
        return { result: toUpsertResult("replaced", record), recordToWrite: record };
    }

    const profileRelays = normalizeProfileRelays(
        existing.profileRelays,
        candidate.profile.profileRelays,
        candidate.observedRelays,
    );
    const fetchedAt = Math.max(existing.fetchedAt, candidate.fetchedAt);
    const nip05 = existing.nip05 === undefined ? candidate.profile.nip05 : existing.nip05;
    const changed = fetchedAt !== existing.fetchedAt
        || nip05 !== existing.nip05
        || !areStringArraysEqual(existing.profileRelays, profileRelays);

    if (!changed) {
        return { result: toUpsertResult("kept-existing", existing), recordToWrite: null };
    }

    const mergedRecord: ProfileRecord = {
        ...existing,
        ...(nip05 !== undefined && { nip05 }),
        profileRelays,
        fetchedAt,
        updatedAt: now(),
        schemaVersion: PROFILE_SCHEMA_VERSION,
    };
    return { result: toUpsertResult("merged-same-event", mergedRecord), recordToWrite: mergedRecord };
}

function readLegacyProfile(
    pubkeyHex: string,
    storage: Pick<Storage, "getItem">,
): ProfileData | null {
    const profileString = storage.getItem(STORAGE_KEYS.NOSTR_PROFILE + pubkeyHex);
    if (!profileString) return null;

    try {
        const parsed = JSON.parse(profileString);
        if (!parsed || typeof parsed !== "object") return null;

        return {
            name: typeof parsed.name === "string" ? parsed.name : "",
            displayName: typeof parsed.displayName === "string" ? parsed.displayName : "",
            picture: typeof parsed.picture === "string" ? parsed.picture : "",
            npub: typeof parsed.npub === "string" ? parsed.npub : "",
            nprofile: typeof parsed.nprofile === "string" ? parsed.nprofile : "",
            profileRelays: Array.isArray(parsed.profileRelays)
                ? parsed.profileRelays.filter((relay: unknown): relay is string => typeof relay === "string")
                : undefined,
            fetchedAt: typeof parsed.fetchedAt === "number" ? parsed.fetchedAt : undefined,
            updatedAtFromEvent: typeof parsed.updatedAtFromEvent === "number"
                ? parsed.updatedAtFromEvent
                : undefined,
        };
    } catch {
        return null;
    }
}

export class DexieProfilesRepository implements ProfilesRepository {
    /**
     * Legacy import marker ids already known to need no localStorage lookup in this session:
     * a done marker was read or written, the import succeeded, or localStorage had no entry.
     * Failed reads and writes are never memoized, so they are retried on the next get.
     */
    private readonly legacyImportDoneIds = new Set<string>();

    constructor(
        private db: Pick<EHagakiDB, "profiles" | "legacyImportState" | "transaction"> = ehagakiStartupDb,
        private now: () => number = Date.now,
        private getStorage: () => Pick<Storage, "getItem" | "removeItem"> = () => getAppStorage(),
    ) { }

    async get(pubkeyHex: string): Promise<ProfileData | null> {
        if (!pubkeyHex) return null;
        const markerId = legacyProfileImportId(pubkeyHex);

        let record: ProfileRecord | undefined;
        try {
            record = await this.db.profiles.get(pubkeyHex);
        } catch {
            return readLegacyProfile(pubkeyHex, this.getStorage());
        }
        if (record) {
            // A marker write failure must not hide the profile that IndexedDB already returned.
            if (!this.legacyImportDoneIds.has(markerId)) {
                await this.markLegacyProfileImported(markerId).catch(() => undefined);
            }
            return profileRecordToProfileData(record);
        }

        if (this.legacyImportDoneIds.has(markerId)) return null;

        let legacyImportDone = false;
        try {
            legacyImportDone = (await this.db.legacyImportState.get(markerId))?.done === true;
        } catch {
            // Without a readable marker, the localStorage source is still the only safe answer.
            return readLegacyProfile(pubkeyHex, this.getStorage());
        }
        if (legacyImportDone) {
            this.legacyImportDoneIds.add(markerId);
            return null;
        }
        const storage = this.getStorage();
        const raw = storage.getItem(STORAGE_KEYS.NOSTR_PROFILE + pubkeyHex);
        if (raw === null) {
            // Avoid persisting legacyImportState records for unknown pubkeys; memoize for this session.
            this.legacyImportDoneIds.add(markerId);
            return null;
        }
        const legacyProfile = readLegacyProfile(pubkeyHex, storage);
        if (!legacyProfile) return null;

        try {
            await this.db.transaction("rw", this.db.profiles, this.db.legacyImportState, async () => {
                if ((await this.db.legacyImportState.get(markerId))?.done === true) return;
                if (!await this.db.profiles.get(pubkeyHex)) {
                    await this.db.profiles.put(toRecord(pubkeyHex, legacyProfile, this.now));
                }
                await this.db.legacyImportState.put({ id: markerId, done: true, updatedAt: this.now() });
            });
            this.legacyImportDoneIds.add(markerId);
            try { storage.removeItem(STORAGE_KEYS.NOSTR_PROFILE + pubkeyHex); } catch { /* keep the source until a later success */ }
        } catch {
            return legacyProfile;
        }

        return legacyProfile;
    }

    private async markLegacyProfileImported(markerId: string): Promise<void> {
        if (this.legacyImportDoneIds.has(markerId)) return;
        if ((await this.db.legacyImportState.get(markerId))?.done === true) {
            this.legacyImportDoneIds.add(markerId);
            return;
        }
        await this.db.legacyImportState.put({ id: markerId, done: true, updatedAt: this.now() });
        this.legacyImportDoneIds.add(markerId);
    }

    async getRecord(pubkeyHex: string): Promise<ProfileRecord | null> {
        return (await this.db.profiles.get(pubkeyHex)) ?? null;
    }

    async bulkGetRecords(pubkeys: string[]): Promise<Array<ProfileRecord | null>> {
        if (pubkeys.length === 0) {
            return [];
        }
        const records = await this.db.profiles.bulkGet(pubkeys);
        return records.map((record) => record ?? null);
    }

    async put(pubkeyHex: string, profile: ProfileData): Promise<void> {
        if (!pubkeyHex) return;
        await this.db.profiles.put(toRecord(pubkeyHex, profile, this.now));
    }

    async upsertCandidate(
        pubkeyHex: string,
        candidate: ProfileEventCandidate,
    ): Promise<ProfileUpsertResult> {
        return this.db.transaction("rw", this.db.profiles, async () => {
            const existing = (await this.db.profiles.get(pubkeyHex)) ?? null;
            const { result, recordToWrite } = evaluateCandidateUpsert(
                pubkeyHex,
                candidate,
                existing,
                this.now,
            );
            if (recordToWrite) {
                await this.db.profiles.put(recordToWrite);
            }
            return result;
        });
    }

    async upsertCandidates(
        entries: ReadonlyArray<ProfileCandidateEntry>,
    ): Promise<ProfileUpsertResult[]> {
        if (entries.length === 0) {
            return [];
        }

        const uniquePubkeys = Array.from(
            new Set(entries.map((entry) => entry.pubkeyHex).filter((pubkeyHex) => pubkeyHex.length > 0)),
        );

        return this.db.transaction("rw", this.db.profiles, async () => {
            const currentByPubkey = new Map<string, ProfileRecord | null>();
            if (uniquePubkeys.length > 0) {
                const existingRecords = await this.db.profiles.bulkGet(uniquePubkeys);
                uniquePubkeys.forEach((pubkeyHex, index) => {
                    currentByPubkey.set(pubkeyHex, existingRecords[index] ?? null);
                });
            }

            const pendingWrites = new Map<string, ProfileRecord>();
            const results = entries.map(({ pubkeyHex, candidate }) => {
                const existing = pubkeyHex ? (currentByPubkey.get(pubkeyHex) ?? null) : null;
                const { result, recordToWrite } = evaluateCandidateUpsert(
                    pubkeyHex,
                    candidate,
                    existing,
                    this.now,
                );
                if (recordToWrite) {
                    currentByPubkey.set(pubkeyHex, recordToWrite);
                    pendingWrites.set(pubkeyHex, recordToWrite);
                }
                return result;
            });

            if (pendingWrites.size > 0) {
                await this.db.profiles.bulkPut(Array.from(pendingWrites.values()));
            }

            return results;
        });
    }

    async delete(pubkeyHex: string): Promise<void> {
        if (!pubkeyHex) return;
        await this.db.profiles.delete(pubkeyHex);
        try {
            this.getStorage().removeItem(STORAGE_KEYS.NOSTR_PROFILE + pubkeyHex);
        } catch {
            // IndexedDB deletion already succeeded.
        }
    }
}

export const profilesRepository = new DexieProfilesRepository();
