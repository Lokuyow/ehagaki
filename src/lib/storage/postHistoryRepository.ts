import { eventRecords } from "./eventRepository";
import Dexie, { cmp } from "dexie";
import { isPostHistoryAuthoredKind, POST_HISTORY_AUTHORED_KINDS } from "../postHistoryKinds";
import { createRepostTargetSnapshot, getRepostReference, isRepostOuterKind } from "../postRepostUtils";
import {
    cloneNostrEvent,
    extractPostHistoryChannelReference,
    isSameSignedNostrEvent,
    isPostHistoryRawEventConsistent,
} from "../postHistoryEventUtils";
import {
    comparePostHistoryDeletionRequests,
    isPostHistoryDeletionTargetVerified,
    isSupportedPostHistoryDeletionTargetKind,
    POST_HISTORY_DELETION_REQUEST_SCHEMA_VERSION,
    toPostHistoryDeletionState,
} from "../postHistoryDeletionUtils";
import { markPostHistoryShouldReturnToLatestAfterLocalPost } from "../postHistoryLatestRequest";
import { bumpPostHistorySearchRevision } from "../postHistoryLocalSearchRevision";
import { extractPostHistoryMedia } from "../postHistoryMediaUtils";
import { getSensitivePayloadReference } from "../sensitiveContentPayload";
import { RelayConfigUtils } from "../relayConfigUtils";
import {
    attestFullyVerifiedPostHistoryRawEvent,
    isCurrentPostHistoryRawEventAttestation,
    RAW_EVENT_VERIFICATION_RULE_VERSION,
    type PostHistoryRawEventAttestation,
    type RawEventVerificationState,
} from "../postHistoryRawEventVerification";
import type { NostrEvent } from "../types";
import { areStringArraysEqual } from "../utils/arrayEqualityUtils";
import type {
    PostHistoryDeletionRequestRecord,
    PostHistoryRecord,
    PostHistoryMediaRecord,
    PostHistoryRepostTarget,
    EHagakiDB,
} from "./ehagakiDb";
import type { EventProjection } from "./eventStorageModel";
import { ehagakiDb } from "./ehagakiDb";
import { EVENT_STORE_MIGRATION_ID, POST_HISTORY_TIMELINE_INDEX } from "./ehagakiDbConstants";
import { DexiePostHistoryRelayCoverageRepository, PostHistoryCoverageStaleError, type PostHistoryCoverageWrite } from "./postHistoryRelayCoverageRepository";
import { reconcileSensitivePayloadDeletionForStructure } from "./sensitivePayloadDeletionReconciler";
import { assertPostHistoryLocalWriteCurrent, PostHistoryLocalWriteStaleError, type PostHistoryLocalWriteScope } from "./postHistoryLocalWriteScope";
import { clearPostHistoryDisplayForPubkey, postHistoryEvidenceTables } from "./postHistoryPersistenceCoordinator";
import { DexiePostHistoryLocalBrowsingRangesRepository, type PostHistoryLocalBrowsingWrite } from "./postHistoryLocalBrowsingRangesRepository";

export const POST_HISTORY_SCHEMA_VERSION = 2;

export type PostHistorySaveInput = {
    event: NostrEvent;
    attestation?: PostHistoryRawEventAttestation;
    acceptedRelays?: string[];
    relayHints?: string[];
    postedAt?: number;
    repostTarget?: { event: NostrEvent; relayHints?: string[] };
    localWriteScope?: PostHistoryLocalWriteScope;
};

export type PostHistoryPageOptions = PostHistoryRepositoryOptions & {
    page: number;
    pageSize: number;
};

export type PostHistoryVisibleQueryOptions = PostHistoryRepositoryOptions & {
    visibleUntil?: number | null;
};

export type PostHistoryTimelineCursor = Pick<
    PostHistoryRecord,
    "eventId" | "postedAt" | "createdAt"
>;

export type PostHistoryVisibleChunkOptions = PostHistoryVisibleQueryOptions & {
    limit: number;
};

export type PostHistoryVisibleChunkCursorOptions =
    PostHistoryVisibleChunkOptions & {
        cursor: PostHistoryTimelineCursor;
    };

export type PostHistoryOlderVisiblePostsOptions = PostHistoryVisibleQueryOptions & {
    cursor: PostHistoryTimelineCursor;
};

export type PostHistoryVisibleChunkFromCreatedAtOptions =
    PostHistoryVisibleChunkOptions & {
        createdAt: number;
        query?: PostHistoryDateChunkQuery;
    };

export type PostHistoryOldestVisibleChunkOptions =
    PostHistoryVisibleChunkOptions & {
        query?: PostHistoryDateChunkQuery;
    };

export type PostHistoryDateChunkQuery = {
    contiguous?: boolean;
};

export type PostHistoryVisibleChunkAroundEventIdOptions =
    PostHistoryVisibleChunkOptions & {
        eventId: string;
        keepAbove?: number;
    };

export type PostHistorySparseChunkDirection = "latest" | "older" | "newer";

export type PostHistorySparseChunkOptions = PostHistoryRepositoryOptions & {
    visibleUntil: number;
    limit: number;
    direction: PostHistorySparseChunkDirection;
    cursor?: PostHistoryTimelineCursor;
};

export type PostHistoryFetchedEventItem = {
    event: NostrEvent;
    attestation?: PostHistoryRawEventAttestation;
    relayUrls?: string[];
};

export type PostHistoryUpsertFetchedEventsInput = {
    events: PostHistoryFetchedEventItem[];
    fetchedAt?: number;
    relayFetchCoverage?: PostHistoryCoverageWrite;
    localWriteScope?: PostHistoryLocalWriteScope;
    localBrowsingWrite?: PostHistoryLocalBrowsingWrite;
};

export type PostHistoryUpsertFetchedEventsResult = {
    insertedCount: number;
    updatedCount: number;
    unchangedCount: number;
    appliedDeletionCount: number;
    /** False when a scoped authored fetch was invalidated before commit. */
    applied?: boolean;
};

export type PostHistoryRepositoryOptions = {
    pubkeyHex?: string | null;
};

export type PostHistorySearchScanChunkOptions = PostHistoryRepositoryOptions & {
    cursor?: PostHistoryTimelineCursor;
    limit: number;
};

export interface PostHistorySearchScanChunk {
    items: PostHistoryRecord[];
    nextCursor: PostHistoryTimelineCursor | null;
    hasMore: boolean;
}

export interface PostHistoryRepository {
    getByEventId(eventId: string): Promise<PostHistoryRecord | null>;
    findRepostTargetSnapshot(pubkeyHex: string, targetEventId: string): Promise<PostHistoryRepostTarget | null>;
    getByEventIdsForPubkey(input: { pubkeyHex: string; eventIds: string[] }): Promise<PostHistoryRecord[]>;
    getExistingEventIdsForPubkey(input: {
        pubkeyHex: string | null | undefined;
        eventIds: string[];
    }): Promise<string[]>;
    getAll(options: PostHistoryRepositoryOptions): Promise<PostHistoryRecord[]>;
    getSearchScanChunk(options: PostHistorySearchScanChunkOptions): Promise<PostHistorySearchScanChunk>;
    getPage(options: PostHistoryPageOptions): Promise<PostHistoryRecord[]>;
    getLatestVisibleChunk(options: PostHistoryVisibleChunkOptions): Promise<PostHistoryRecord[]>;
    getOlderVisibleChunk(options: PostHistoryVisibleChunkCursorOptions): Promise<PostHistoryRecord[]>;
    hasOlderVisiblePosts(options: PostHistoryOlderVisiblePostsOptions): Promise<boolean>;
    getNewerVisibleChunk(options: PostHistoryVisibleChunkCursorOptions): Promise<PostHistoryRecord[]>;
    getOldestVisibleChunk(options: PostHistoryOldestVisibleChunkOptions): Promise<PostHistoryRecord[]>;
    getVisibleChunkFromCreatedAt(options: PostHistoryVisibleChunkFromCreatedAtOptions): Promise<PostHistoryRecord[]>;
    getVisibleChunkAroundEventId(options: PostHistoryVisibleChunkAroundEventIdOptions): Promise<PostHistoryRecord[]>;
    hasPostsBeforeCreatedAt(pubkeyHex: string | null | undefined, createdAt: number): Promise<boolean>;
    getSparseChunk(options: PostHistorySparseChunkOptions): Promise<PostHistoryRecord[]>;
    countForPubkey(pubkeyHex: string | null | undefined): Promise<number>;
    countVisibleForPubkey(pubkeyHex: string | null | undefined, visibleUntil?: number | null): Promise<number>;
    putPostedEvent(input: PostHistorySaveInput): Promise<void>;
    attachRepostTarget(input: { outerEventId: string; target: NostrEvent; relayHints?: string[]; localWriteScope: PostHistoryLocalWriteScope }): Promise<boolean>;
    upsertFetchedEvents(input: PostHistoryUpsertFetchedEventsInput): Promise<PostHistoryUpsertFetchedEventsResult>;
    getOldestCreatedAt(pubkeyHex: string | null | undefined): Promise<number | null>;
    markDeleted(eventId: string, deletionEventId: string, deletedAt?: number): Promise<void>;
    deleteForPubkey(pubkeyHex: string | null | undefined): Promise<void>;
    deleteLocalHistoryForPubkey(pubkeyHex: string | null | undefined): Promise<void>;
}

type NormalizedFetchedEventItem = {
    event: NostrEvent;
    attestation?: PostHistoryRawEventAttestation;
    relayUrls: string[];
};

const VALID_RAW_EVENT_VERIFICATION: RawEventVerificationState = {
    status: "valid",
    ruleVersion: RAW_EVENT_VERIFICATION_RULE_VERSION,
};

function isCurrentValidRawEventVerification(
    verification: PostHistoryRecord["rawEventVerification"],
): boolean {
    return verification?.status === "valid"
        && verification.ruleVersion === RAW_EVENT_VERIFICATION_RULE_VERSION;
}

function ensureAttestedEvent(
    event: NostrEvent,
    attestation: PostHistoryRawEventAttestation | undefined,
): { event: NostrEvent; attestation: PostHistoryRawEventAttestation } | null {
    if (isCurrentPostHistoryRawEventAttestation(event, attestation)) {
        return { event, attestation: attestation! };
    }

    return attestFullyVerifiedPostHistoryRawEvent(event);
}

function cloneMedia(media: PostHistoryMediaRecord[]): PostHistoryMediaRecord[] {
    return media.map((item) => ({ ...item }));
}

function normalizePageNumber(page: number): number {
    return Number.isFinite(page) ? Math.max(1, Math.trunc(page)) : 1;
}

function normalizePageSize(pageSize: number): number {
    return Number.isFinite(pageSize) ? Math.max(1, Math.trunc(pageSize)) : 50;
}

function normalizeVisibleUntil(visibleUntil: number | null | undefined): number | null {
    return Number.isFinite(visibleUntil)
        ? Math.trunc(visibleUntil ?? 0)
        : null;
}

function normalizeChunkLimit(limit: number): number {
    return Number.isFinite(limit) ? Math.max(1, Math.trunc(limit)) : 50;
}

function normalizeCreatedAtValue(createdAt: number): number {
    return Number.isFinite(createdAt) ? Math.trunc(createdAt) : 0;
}

function normalizePostHistoryDateChunkQuery(
    query: PostHistoryDateChunkQuery | undefined,
): { contiguous: boolean } {
    return {
        contiguous: query?.contiguous !== false,
    };
}

export function comparePostHistoryTimelineOrder(
    left: Pick<PostHistoryRecord, "eventId" | "postedAt" | "createdAt">,
    right: Pick<PostHistoryRecord, "eventId" | "postedAt" | "createdAt">,
): number {
    if (left.postedAt !== right.postedAt) {
        return right.postedAt - left.postedAt;
    }

    if (left.createdAt !== right.createdAt) {
        return right.createdAt - left.createdAt;
    }

    return cmp(right.eventId, left.eventId);
}

function isOlderThanTimelineCursor(
    record: PostHistoryTimelineCursor,
    cursor: PostHistoryTimelineCursor,
): boolean {
    return comparePostHistoryTimelineOrder(record, cursor) > 0;
}

function isNewerThanTimelineCursor(
    record: PostHistoryTimelineCursor,
    cursor: PostHistoryTimelineCursor,
): boolean {
    return comparePostHistoryTimelineOrder(record, cursor) < 0;
}

function sortPostHistoryRecords(records: PostHistoryRecord[]): PostHistoryRecord[] {
    return records.sort(comparePostHistoryTimelineOrder);
}

type PostHistoryTimelineKey = [string, number, number, string];

const ADAPTIVE_TIMELINE_REJECT_BUDGET = 16;

type BudgetedTimelineCollection<T> = {
    until?: (filter: (value: T) => boolean, includeStopEntry?: boolean) => BudgetedTimelineCollection<T>;
    filter: (predicate: (value: T) => boolean) => BudgetedTimelineCollection<T>;
    limit: (n: number) => BudgetedTimelineCollection<T>;
    toArray: () => Promise<T[]>;
};

async function scanTimelineWithBudget<T>(
    collection: BudgetedTimelineCollection<T>,
    predicate: (record: T) => boolean,
    limit: number,
    budget = ADAPTIVE_TIMELINE_REJECT_BUDGET,
): Promise<{ rows: T[]; budgetExceeded: boolean; lastVisited: T | undefined }> {
    if (typeof collection.until !== "function") {
        const rows = await collection.filter(predicate).limit(limit).toArray();
        return { rows, budgetExceeded: false, lastVisited: undefined };
    }

    let rejected = 0;
    let budgetExceeded = false;
    let lastVisited: T | undefined;
    const rows = await collection
        .until((record) => {
            lastVisited = record;
            if (!predicate(record)) {
                rejected += 1;
                if (rejected >= budget) {
                    budgetExceeded = true;
                    return true;
                }
            }
            return false;
        })
        .filter(predicate)
        .limit(limit)
        .toArray();
    return { rows, budgetExceeded, lastVisited };
}

function toTimelineKey(
    pubkeyHex: string,
    cursor: PostHistoryTimelineCursor,
): PostHistoryTimelineKey {
    return [pubkeyHex, cursor.postedAt, cursor.createdAt, cursor.eventId];
}

function getTimelineBounds(pubkeyHex: string): {
    lower: [string];
    upper: [string, typeof Dexie.maxKey];
} {
    return {
        lower: [pubkeyHex],
        upper: [pubkeyHex, Dexie.maxKey],
    };
}

function isSupportedPost(record: Pick<PostHistoryRecord, "kind">): boolean {
    return isPostHistoryAuthoredKind(record.kind);
}

function matchesVisibleUntil(
    record: Pick<PostHistoryRecord, "kind" | "createdAt">,
    visibleUntil: number | null,
): boolean {
    return isSupportedPost(record) && (visibleUntil === null || record.createdAt >= visibleUntil);
}

function toPostedAtFromCreatedAt(createdAt: number): number {
    return Math.max(0, createdAt * 1000);
}

function toRecord(input: PostHistorySaveInput, now: () => number): PostHistoryRecord {
    const updatedAt = now();
    const event = input.event;
    const acceptedRelays = RelayConfigUtils.sanitizeExternalRelayUrls(input.acceptedRelays);
    const relayHints = RelayConfigUtils.sanitizeExternalRelayUrls([
        ...(input.relayHints ?? []),
        ...acceptedRelays,
    ], { limit: 3 });
    const channelReference = extractPostHistoryChannelReference(event);

    return {
        id: event.id,
        eventId: event.id,
        pubkeyHex: event.pubkey,
        kind: event.kind,
        content: event.content,
        tags: event.tags.map((tag) => [...tag]),
        createdAt: event.created_at,
        postedAt: input.postedAt ?? updatedAt,
        relayHints,
        acceptedRelays,
        media: isRepostOuterKind(event.kind) ? [] : extractPostHistoryMedia(event),
        rawEvent: cloneNostrEvent(event),
        rawEventVerification: { ...VALID_RAW_EVENT_VERIFICATION },
        ...(channelReference.channelEventId
            ? { channelEventId: channelReference.channelEventId }
            : {}),
        ...(channelReference.channelRelayHints
            ? { channelRelayHints: channelReference.channelRelayHints }
            : {}),
        updatedAt,
        schemaVersion: POST_HISTORY_SCHEMA_VERSION,
    };
}

function normalizeFetchedEventItems(
    items: PostHistoryFetchedEventItem[],
    console: Console,
): NormalizedFetchedEventItem[] {
    const normalized = new Map<string, NormalizedFetchedEventItem>();

    for (const item of items) {
        if (!item?.event?.id || !item.event.pubkey) {
            continue;
        }

        const relayUrls = RelayConfigUtils.sanitizeExternalRelayUrls(item.relayUrls);
        const existing = normalized.get(item.event.id);

        if (!existing) {
            normalized.set(item.event.id, {
                event: item.event,
                ...(item.attestation ? { attestation: item.attestation } : {}),
                relayUrls,
            });
            continue;
        }

        if (!isSameSignedNostrEvent(existing.event, item.event)) {
            console.warn("post_history_fetched_event_conflict", item.event.id);
            continue;
        }

        existing.relayUrls = RelayConfigUtils.sanitizeExternalRelayUrls([
            ...existing.relayUrls,
            ...relayUrls,
        ]);
        if (!existing.attestation && item.attestation) {
            existing.attestation = item.attestation;
        }
    }

    return Array.from(normalized.values());
}

async function getDeletionRequestsByTargetEventIds(
    db: EHagakiDB,
    targetEventIds: string[],
): Promise<Map<string, PostHistoryDeletionRequestRecord[]>> {
    if (targetEventIds.length === 0) {
        return new Map();
    }

    const records = await db.postHistoryDeletionRequests
        .where("targetEventId")
        .anyOf(targetEventIds)
        .toArray().then(rows => eventRecords(db, "postHistoryDeletionRequests").hydrate(rows));
    const grouped = new Map<string, PostHistoryDeletionRequestRecord[]>();

    for (const record of records) {
        const existing = grouped.get(record.targetEventId);
        if (existing) {
            existing.push(record);
            continue;
        }

        grouped.set(record.targetEventId, [record]);
    }

    return grouped;
}

function areMediaArraysEqual(left: PostHistoryMediaRecord[], right: PostHistoryMediaRecord[]): boolean {
    if (left.length !== right.length) {
        return false;
    }

    return left.every((item, index) => {
        const target = right[index];
        return item.url === target.url
            && item.mimeType === target.mimeType
            && item.alt === target.alt
            && item.blurhash === target.blurhash
            && item.dim === target.dim
            && item.size === target.size
            && item.uploadProtocol === target.uploadProtocol;
    });
}

function hasMaterialPostHistoryChanges(
    existingRecord: PostHistoryRecord,
    nextRecord: PostHistoryRecord,
): boolean {
    return existingRecord.kind !== nextRecord.kind
        || existingRecord.content !== nextRecord.content
        || existingRecord.createdAt !== nextRecord.createdAt
        || existingRecord.postedAt !== nextRecord.postedAt
        || existingRecord.deletedAt !== nextRecord.deletedAt
        || existingRecord.deletionEventId !== nextRecord.deletionEventId
        || existingRecord.channelEventId !== nextRecord.channelEventId
        || !isSameSignedNostrEvent(existingRecord.rawEvent, nextRecord.rawEvent as NostrEvent)
        || existingRecord.rawEventVerification?.status
            !== nextRecord.rawEventVerification?.status
        || existingRecord.rawEventVerification?.ruleVersion
            !== nextRecord.rawEventVerification?.ruleVersion
        || !areStringArraysEqual(existingRecord.relayHints, nextRecord.relayHints)
        || !areStringArraysEqual(existingRecord.acceptedRelays, nextRecord.acceptedRelays)
        || !areStringArraysEqual(existingRecord.fetchedRelays, nextRecord.fetchedRelays)
        || !areStringArraysEqual(existingRecord.channelRelayHints, nextRecord.channelRelayHints)
        || !areMediaArraysEqual(existingRecord.media, nextRecord.media)
        || existingRecord.tags.length !== nextRecord.tags.length
        || existingRecord.tags.some((tag, index) => !areStringArraysEqual(tag, nextRecord.tags[index]));
}

export class DexiePostHistoryRepository implements PostHistoryRepository {
    constructor(
        private db: EHagakiDB = ehagakiDb,
        private now: () => number = Date.now,
        private console: Console = typeof globalThis.console !== "undefined"
            ? globalThis.console
            : { log: () => undefined, warn: () => undefined, error: () => undefined } as Console,
    ) { }

    private hydratePostHistoryRows(
        rows: Array<PostHistoryRecord | EventProjection<PostHistoryRecord>>,
    ): Promise<PostHistoryRecord[]> {
        if (rows.length === 0) {
            return Promise.resolve([]);
        }
        return eventRecords(this.db, "postHistory").hydrate(rows);
    }

    private visibleCreatedAtRange(pubkeyHex: string, visibleUntil: number) {
        return this.db.postHistory
            .where("[pubkeyHex+createdAt]")
            .between([pubkeyHex, visibleUntil], [pubkeyHex, Dexie.maxKey]);
    }

    private async readLatestVisibleRows(
        pubkeyHex: string,
        visibleUntil: number | null,
        limit: number,
    ): Promise<Array<PostHistoryRecord | EventProjection<PostHistoryRecord>>> {
        const bounds = getTimelineBounds(pubkeyHex);
        const { rows, budgetExceeded, lastVisited } = await scanTimelineWithBudget(
            this.db.postHistory
                .where(POST_HISTORY_TIMELINE_INDEX)
                .between(bounds.lower, bounds.upper)
                .reverse(),
            (record) => matchesVisibleUntil(record, visibleUntil),
            limit,
        );
        if (!budgetExceeded || !lastVisited) {
            return rows;
        }

        const remainingRange = this.db.postHistory
            .where(POST_HISTORY_TIMELINE_INDEX)
            .between(bounds.lower, toTimelineKey(pubkeyHex, lastVisited), true, false);
        if (visibleUntil !== null) {
            const visibleRange = this.visibleCreatedAtRange(pubkeyHex, visibleUntil);
            const [remainingCount, visibleCount] = await Promise.all([
                remainingRange.count(),
                visibleRange.count(),
            ]);
            if (remainingCount === 0 || visibleCount === 0) {
                return rows;
            }
            if (visibleCount <= remainingCount) {
                return (await visibleRange.toArray())
                    .filter(isSupportedPost)
                    .sort(comparePostHistoryTimelineOrder)
                    .slice(0, limit);
            }
        }

        const remaining = limit - rows.length;
        if (remaining <= 0) {
            return rows;
        }
        const extra = await remainingRange
            .reverse()
            .filter((record) => matchesVisibleUntil(record, visibleUntil))
            .limit(remaining)
            .toArray();
        return [...rows, ...extra];
    }

    private async readOlderVisibleRows(
        pubkeyHex: string,
        visibleUntil: number | null,
        cursor: PostHistoryTimelineCursor,
        limit: number,
    ): Promise<Array<PostHistoryRecord | EventProjection<PostHistoryRecord>>> {
        const bounds = getTimelineBounds(pubkeyHex);
        const cursorKey = toTimelineKey(pubkeyHex, cursor);
        const { rows, budgetExceeded, lastVisited } = await scanTimelineWithBudget(
            this.db.postHistory
                .where(POST_HISTORY_TIMELINE_INDEX)
                .between(bounds.lower, cursorKey, true, false)
                .reverse(),
            (record) => matchesVisibleUntil(record, visibleUntil),
            limit,
        );
        if (!budgetExceeded || !lastVisited) {
            return rows;
        }

        const remainingRange = this.db.postHistory
            .where(POST_HISTORY_TIMELINE_INDEX)
            .between(bounds.lower, toTimelineKey(pubkeyHex, lastVisited), true, false);
        if (visibleUntil !== null) {
            const visibleRange = this.visibleCreatedAtRange(pubkeyHex, visibleUntil);
            const [remainingCount, visibleCount] = await Promise.all([
                remainingRange.count(),
                visibleRange.count(),
            ]);
            if (remainingCount === 0 || visibleCount === 0) {
                return rows;
            }
            if (visibleCount <= remainingCount) {
                return (await visibleRange.toArray())
                    .filter((record) =>
                        isSupportedPost(record) && isOlderThanTimelineCursor(record, cursor),
                    )
                    .sort(comparePostHistoryTimelineOrder)
                    .slice(0, limit);
            }
        }

        const remaining = limit - rows.length;
        if (remaining <= 0) {
            return rows;
        }
        const extra = await remainingRange
            .reverse()
            .filter((record) => matchesVisibleUntil(record, visibleUntil))
            .limit(remaining)
            .toArray();
        return [...rows, ...extra];
    }

    private async readNewerVisibleRows(
        pubkeyHex: string,
        visibleUntil: number | null,
        cursor: PostHistoryTimelineCursor,
        limit: number,
    ): Promise<Array<PostHistoryRecord | EventProjection<PostHistoryRecord>>> {
        const bounds = getTimelineBounds(pubkeyHex);
        const cursorKey = toTimelineKey(pubkeyHex, cursor);
        const { rows, budgetExceeded, lastVisited } = await scanTimelineWithBudget(
            this.db.postHistory
                .where(POST_HISTORY_TIMELINE_INDEX)
                .between(cursorKey, bounds.upper, false, true),
            (record) => matchesVisibleUntil(record, visibleUntil),
            limit,
        );
        if (!budgetExceeded || !lastVisited) {
            return rows.reverse();
        }

        const remainingRange = this.db.postHistory
            .where(POST_HISTORY_TIMELINE_INDEX)
            .between(toTimelineKey(pubkeyHex, lastVisited), bounds.upper, false, true);
        if (visibleUntil !== null) {
            const visibleRange = this.visibleCreatedAtRange(pubkeyHex, visibleUntil);
            const [remainingCount, visibleCount] = await Promise.all([
                remainingRange.count(),
                visibleRange.count(),
            ]);
            if (remainingCount === 0 || visibleCount === 0) {
                return rows.reverse();
            }
            if (visibleCount <= remainingCount) {
                return (await visibleRange.toArray())
                    .filter((record) =>
                        isSupportedPost(record) && isNewerThanTimelineCursor(record, cursor),
                    )
                    .sort(comparePostHistoryTimelineOrder)
                    .slice(-limit);
            }
        }

        const remaining = limit - rows.length;
        if (remaining <= 0) {
            return rows.reverse();
        }
        const extra = await remainingRange
            .filter((record) => matchesVisibleUntil(record, visibleUntil))
            .limit(remaining)
            .toArray();
        return [...rows, ...extra].reverse();
    }

    private async readOldestVisibleRows(
        pubkeyHex: string,
        visibleUntil: number | null,
        limit: number,
    ): Promise<Array<PostHistoryRecord | EventProjection<PostHistoryRecord>>> {
        const bounds = getTimelineBounds(pubkeyHex);
        const { rows, budgetExceeded, lastVisited } = await scanTimelineWithBudget(
            this.db.postHistory
                .where(POST_HISTORY_TIMELINE_INDEX)
                .between(bounds.lower, bounds.upper),
            (record) => matchesVisibleUntil(record, visibleUntil),
            limit,
        );
        if (!budgetExceeded || !lastVisited) {
            return rows.reverse();
        }

        const remainingRange = this.db.postHistory
            .where(POST_HISTORY_TIMELINE_INDEX)
            .between(toTimelineKey(pubkeyHex, lastVisited), bounds.upper, false, true);
        if (visibleUntil !== null) {
            const visibleRange = this.visibleCreatedAtRange(pubkeyHex, visibleUntil);
            const [remainingCount, visibleCount] = await Promise.all([
                remainingRange.count(),
                visibleRange.count(),
            ]);
            if (remainingCount === 0 || visibleCount === 0) {
                return rows.reverse();
            }
            if (visibleCount <= remainingCount) {
                return (await visibleRange.toArray())
                    .filter(isSupportedPost)
                    .sort(comparePostHistoryTimelineOrder)
                    .slice(-limit);
            }
        }

        const remaining = limit - rows.length;
        if (remaining <= 0) {
            return rows.reverse();
        }
        const extra = await remainingRange
            .filter((record) => matchesVisibleUntil(record, visibleUntil))
            .limit(remaining)
            .toArray();
        return [...rows, ...extra].reverse();
    }

    async getByEventId(eventId: string): Promise<PostHistoryRecord | null> {
        if (!eventId) return null;

        return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
            const record = await eventRecords(this.db, "postHistory").get(eventId);
            return record && isSupportedPost(record) ? record : null;
        });
    }

    async findRepostTargetSnapshot(pubkeyHex: string, targetEventId: string): Promise<PostHistoryRepostTarget | null> {
        if (!pubkeyHex || !targetEventId) return null;

        const { events, eventStoreMigration, postHistory } = this.db;
        const [migration, storedTarget] = await this.db.transaction("r", [events, eventStoreMigration], () =>
            Promise.all([
                eventStoreMigration.get(EVENT_STORE_MIGRATION_ID),
                events.get(targetEventId),
            ]),
        );
        // Migration copies verified inline targets into the shared store.
        // Later snapshot writes store the target and projection atomically.
        if (migration?.done === true && !storedTarget) return null;

        const row = await postHistory.where("pubkeyHex").equals(pubkeyHex).filter((record) => {
            const target = record.repostTarget as { eventId?: string; rawEvent?: NostrEvent } | undefined;
            return isRepostOuterKind(record.kind) && (target?.eventId ?? target?.rawEvent?.id) === targetEventId;
        }).first();
        if (!row) return null;
        const [record] = await eventRecords(this.db, "postHistory").hydrate([row]);
        return record.repostTarget ?? null;
    }

    async getByEventIdsForPubkey(input: { pubkeyHex: string; eventIds: string[] }): Promise<PostHistoryRecord[]> {
        if (!input.pubkeyHex || input.eventIds.length === 0) return [];
        const eventIds = Array.from(new Set(input.eventIds.filter((eventId) => !!eventId)));
        return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
            const records = await eventRecords(this.db, "postHistory").bulkGet(eventIds);
            return records.filter((record): record is PostHistoryRecord =>
                !!record && isSupportedPost(record) && record.pubkeyHex === input.pubkeyHex);
        });
    }

    async getExistingEventIdsForPubkey(input: {
        pubkeyHex: string | null | undefined;
        eventIds: string[];
    }): Promise<string[]> {
        if (!input.pubkeyHex || input.eventIds.length === 0) {
            return [];
        }

        const eventIds = Array.from(new Set(input.eventIds.filter((eventId) => !!eventId)));
        const rows = await this.db.postHistory.bulkGet(eventIds);

        return rows
            .filter((row): row is NonNullable<typeof row> =>
                !!row && isSupportedPost(row) && row.pubkeyHex === input.pubkeyHex
            )
            .map((row) => row.eventId);
    }

    async getAll(options: PostHistoryRepositoryOptions): Promise<PostHistoryRecord[]> {
        if (!options.pubkeyHex) return [];

        const records = await this.db.postHistory
            .where("[pubkeyHex+postedAt]")
            .between([options.pubkeyHex, Dexie.minKey], [options.pubkeyHex, Dexie.maxKey])
            .reverse()
            .toArray().then(rows => eventRecords(this.db, "postHistory").hydrate(rows));

        return sortPostHistoryRecords(records.filter(isSupportedPost));
    }

    async getSearchScanChunk(
        options: PostHistorySearchScanChunkOptions,
    ): Promise<PostHistorySearchScanChunk> {
        if (!options.pubkeyHex) return { items: [], nextCursor: null, hasMore: false };

        const limit = normalizeChunkLimit(options.limit);
        const bounds = getTimelineBounds(options.pubkeyHex);
        const upper = options.cursor
            ? toTimelineKey(options.pubkeyHex, options.cursor)
            : bounds.upper;
        // Apply kind filtering after the bounded read so Dexie can use getAll,
        // and hydrate only supported posts within the same read transaction.
        // The continuation belongs to the raw batch, including unsupported kinds.
        const { items, last, rowCount } = await this.db.transaction(
            "r",
            [this.db.postHistory, this.db.events],
            async () => {
                const rows = await this.db.postHistory
                    .where(POST_HISTORY_TIMELINE_INDEX)
                    .between(bounds.lower, upper, true, !options.cursor)
                    .reverse()
                    .limit(limit)
                    .toArray();
                const supportedRows = rows.filter(isSupportedPost);
                const hydrated = supportedRows.length > 0
                    ? await eventRecords(this.db, "postHistory").hydrate(supportedRows)
                    : [];
                return {
                    items: hydrated,
                    last: rows.at(-1),
                    rowCount: rows.length,
                };
            },
        );

        return {
            items,
            nextCursor: last
                ? { postedAt: last.postedAt, createdAt: last.createdAt, eventId: last.eventId }
                : null,
            hasMore: rowCount === limit,
        };
    }

    async getPage(options: PostHistoryPageOptions): Promise<PostHistoryRecord[]> {
        if (!options.pubkeyHex) return [];

        const page = normalizePageNumber(options.page);
        const pageSize = normalizePageSize(options.pageSize);
        const bounds = getTimelineBounds(options.pubkeyHex);

        return this.db.postHistory
            .where(POST_HISTORY_TIMELINE_INDEX)
            .between(bounds.lower, bounds.upper)
            .reverse()
            .filter(isSupportedPost)
            .offset((page - 1) * pageSize)
            .limit(pageSize)
            .toArray().then(rows => eventRecords(this.db, "postHistory").hydrate(rows));
    }

    async getLatestVisibleChunk(
        options: PostHistoryVisibleChunkOptions,
    ): Promise<PostHistoryRecord[]> {
        if (!options.pubkeyHex) return [];

        const limit = normalizeChunkLimit(options.limit);
        const visibleUntil = normalizeVisibleUntil(options.visibleUntil);

        return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
            const rows = await this.readLatestVisibleRows(options.pubkeyHex!, visibleUntil, limit);
            return this.hydratePostHistoryRows(rows);
        });
    }

    async getOlderVisibleChunk(
        options: PostHistoryVisibleChunkCursorOptions,
    ): Promise<PostHistoryRecord[]> {
        if (!options.pubkeyHex) return [];

        const limit = normalizeChunkLimit(options.limit);
        const visibleUntil = normalizeVisibleUntil(options.visibleUntil);

        return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
            const rows = await this.readOlderVisibleRows(
                options.pubkeyHex!,
                visibleUntil,
                options.cursor,
                limit,
            );
            return this.hydratePostHistoryRows(rows);
        });
    }

    async hasOlderVisiblePosts(options: PostHistoryOlderVisiblePostsOptions): Promise<boolean> {
        if (!options.pubkeyHex) return false;

        const visibleUntil = normalizeVisibleUntil(options.visibleUntil);
        const older = this.db.postHistory
            .where(POST_HISTORY_TIMELINE_INDEX)
            .between(getTimelineBounds(options.pubkeyHex).lower,
                toTimelineKey(options.pubkeyHex, options.cursor), true, false);
        let collection = older;
        if (visibleUntil !== null) {
            const visible = this.db.postHistory
                .where("[pubkeyHex+createdAt]")
                .between([options.pubkeyHex, visibleUntil], [options.pubkeyHex, Dexie.maxKey]);
            // Unfiltered counts use IndexedDB's index keys, without loading post
            // bodies. Check the smaller side of the intersection: avoid scanning
            // either a large saved tail or a large already-visible history.
            const [olderCount, visibleCount] = await Promise.all([older.count(), visible.count()]);
            if (olderCount === 0 || visibleCount === 0) return false;
            collection = visibleCount <= olderCount ? visible : older;
        }

        return (await collection
            .filter((record) => matchesVisibleUntil(record, visibleUntil) && isOlderThanTimelineCursor(record, options.cursor))
            .first()) !== undefined;
    }

    async getNewerVisibleChunk(
        options: PostHistoryVisibleChunkCursorOptions,
    ): Promise<PostHistoryRecord[]> {
        if (!options.pubkeyHex) return [];

        const limit = normalizeChunkLimit(options.limit);
        const visibleUntil = normalizeVisibleUntil(options.visibleUntil);

        return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
            const rows = await this.readNewerVisibleRows(
                options.pubkeyHex!,
                visibleUntil,
                options.cursor,
                limit,
            );
            return this.hydratePostHistoryRows(rows);
        });
    }

    async getOldestVisibleChunk(
        options: PostHistoryOldestVisibleChunkOptions,
    ): Promise<PostHistoryRecord[]> {
        if (!options.pubkeyHex) return [];

        const limit = normalizeChunkLimit(options.limit);
        const query = normalizePostHistoryDateChunkQuery(options.query);
        const visibleUntil = query.contiguous
            ? normalizeVisibleUntil(options.visibleUntil)
            : null;
        const pubkeyHex = options.pubkeyHex;

        return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
            if (visibleUntil !== null) {
                const visibleRange = this.visibleCreatedAtRange(pubkeyHex, visibleUntil);
                const [totalCount, visibleCount] = await Promise.all([
                    this.db.postHistory.where("pubkeyHex").equals(pubkeyHex).count(),
                    visibleRange.count(),
                ]);
                if (visibleCount === 0) {
                    return [];
                }

                const belowCount = Math.max(0, totalCount - visibleCount);
                if (belowCount < visibleCount) {
                    const rows = await this.readOldestVisibleRows(pubkeyHex, visibleUntil, limit);
                    return this.hydratePostHistoryRows(rows);
                }

                const selected = (await visibleRange.toArray())
                    .filter(isSupportedPost)
                    .sort(comparePostHistoryTimelineOrder)
                    .slice(-limit);
                return this.hydratePostHistoryRows(selected);
            }

            const rows = await this.readOldestVisibleRows(pubkeyHex, null, limit);
            return this.hydratePostHistoryRows(rows);
        });
    }

    async getVisibleChunkFromCreatedAt(
        options: PostHistoryVisibleChunkFromCreatedAtOptions,
    ): Promise<PostHistoryRecord[]> {
        if (!options.pubkeyHex) return [];

        const limit = normalizeChunkLimit(options.limit);
        const targetCreatedAt = normalizeCreatedAtValue(options.createdAt);
        const query = normalizePostHistoryDateChunkQuery(options.query);
        const visibleUntil = query.contiguous
            ? normalizeVisibleUntil(options.visibleUntil)
            : null;
        const pubkeyHex = options.pubkeyHex;
        const bounds = getTimelineBounds(pubkeyHex);

        return this.db.transaction("r", [this.db.events, this.db.postHistory], async () => {
            // matchesVisibleUntil requires createdAt >= visibleUntil, so no row
            // can also satisfy createdAt <= targetCreatedAt; skip the reverse scan.
            let anchor: EventProjection<PostHistoryRecord> | PostHistoryRecord | undefined;
            if (visibleUntil === null || targetCreatedAt >= visibleUntil) {
                const { rows: anchorRows, budgetExceeded, lastVisited } = await scanTimelineWithBudget(
                    this.db.postHistory
                        .where(POST_HISTORY_TIMELINE_INDEX)
                        .between(bounds.lower, bounds.upper)
                        .reverse(),
                    (record) =>
                        matchesVisibleUntil(record, visibleUntil)
                        && record.createdAt <= targetCreatedAt,
                    1,
                );
                if (!budgetExceeded) {
                    anchor = anchorRows[0];
                } else if (lastVisited) {
                    const candidateRange = this.db.postHistory
                        .where("[pubkeyHex+createdAt]")
                        .between(
                            [pubkeyHex, visibleUntil ?? Dexie.minKey],
                            [pubkeyHex, targetCreatedAt],
                            true,
                            true,
                        );
                    const remainingRange = this.db.postHistory
                        .where(POST_HISTORY_TIMELINE_INDEX)
                        .between(bounds.lower, toTimelineKey(pubkeyHex, lastVisited), true, false);
                    const [remainingCount, candidateCount] = await Promise.all([
                        remainingRange.count(),
                        candidateRange.count(),
                    ]);
                    if (candidateCount === 0) {
                        anchor = undefined;
                    } else if (candidateCount <= remainingCount) {
                        const candidates = await candidateRange.toArray();
                        let best: EventProjection<PostHistoryRecord> | PostHistoryRecord | undefined;
                        for (const candidate of candidates) {
                            if (!isSupportedPost(candidate)) continue;
                            if (!best || comparePostHistoryTimelineOrder(candidate, best) < 0) {
                                best = candidate;
                            }
                        }
                        anchor = best;
                    } else {
                        anchor = await remainingRange
                            .reverse()
                            .filter((record) =>
                                matchesVisibleUntil(record, visibleUntil)
                                && record.createdAt <= targetCreatedAt,
                            )
                            .first();
                    }
                }
            }

            if (!anchor) {
                const oldestRows = await this.readOldestVisibleRows(pubkeyHex, visibleUntil, limit);
                return this.hydratePostHistoryRows(oldestRows);
            }

            if (limit === 1) {
                return this.hydratePostHistoryRows([anchor]);
            }

            const olderRows = await this.readOlderVisibleRows(
                pubkeyHex,
                visibleUntil,
                anchor,
                limit - 1,
            );
            return this.hydratePostHistoryRows([anchor, ...olderRows]);
        });
    }

    async getVisibleChunkAroundEventId(
        options: PostHistoryVisibleChunkAroundEventIdOptions,
    ): Promise<PostHistoryRecord[]> {
        if (!options.pubkeyHex) return [];

        const limit = normalizeChunkLimit(options.limit);
        const keepAbove = Number.isFinite(options.keepAbove)
            ? Math.min(limit - 1, Math.max(0, Math.trunc(options.keepAbove ?? 0)))
            : 0;
        const visibleUntil = normalizeVisibleUntil(options.visibleUntil);
        const bounds = getTimelineBounds(options.pubkeyHex);

        return this.db.transaction("r", [this.db.events, this.db.postHistory], async () => {
            const anchor = await this.db.postHistory.get(options.eventId);
            if (
                !anchor
                || anchor.pubkeyHex !== options.pubkeyHex
                || !matchesVisibleUntil(anchor, visibleUntil)
            ) {
                return [];
            }

            const anchorKey = toTimelineKey(options.pubkeyHex!, anchor);
            const newerAscending = keepAbove === 0
                ? []
                : await this.db.postHistory
                    .where(POST_HISTORY_TIMELINE_INDEX)
                    .between(anchorKey, bounds.upper, false, true)
                    .filter((record) => matchesVisibleUntil(record, visibleUntil))
                    .limit(keepAbove)
                    .toArray();
            const olderLimit = limit - 1 - newerAscending.length;
            const olderRows = olderLimit === 0
                ? []
                : await this.db.postHistory
                    .where(POST_HISTORY_TIMELINE_INDEX)
                    .between(bounds.lower, anchorKey, true, false)
                    .reverse()
                    .filter((record) => matchesVisibleUntil(record, visibleUntil))
                    .limit(olderLimit)
                    .toArray();
            const missingCount = limit - 1 - newerAscending.length - olderRows.length;

            if (missingCount > 0) {
                const newerBoundary = newerAscending[newerAscending.length - 1] ?? anchor;
                const additionalNewer = await this.db.postHistory
                    .where(POST_HISTORY_TIMELINE_INDEX)
                    .between(
                        toTimelineKey(options.pubkeyHex!, newerBoundary),
                        bounds.upper,
                        false,
                        true,
                    )
                    .filter((record) => matchesVisibleUntil(record, visibleUntil))
                    .limit(missingCount)
                    .toArray();
                newerAscending.push(...additionalNewer);
            }

            return this.hydratePostHistoryRows([
                ...newerAscending.reverse(),
                anchor,
                ...olderRows,
            ]);
        });
    }

    async hasPostsBeforeCreatedAt(
        pubkeyHex: string | null | undefined,
        createdAt: number,
    ): Promise<boolean> {
        if (!pubkeyHex || !Number.isFinite(createdAt)) return false;

        return await this.db.postHistory
            .where("[pubkeyHex+createdAt]")
            .between(
                [pubkeyHex, Dexie.minKey],
                [pubkeyHex, Math.trunc(createdAt)],
                true,
                false,
            )
            .filter(isSupportedPost)
            .limit(1)
            .count() > 0;
    }

    async getSparseChunk(
        options: PostHistorySparseChunkOptions,
    ): Promise<PostHistoryRecord[]> {
        if (!options.pubkeyHex || !Number.isFinite(options.visibleUntil)) {
            return [];
        }

        const limit = normalizeChunkLimit(options.limit);
        const visibleUntil = Math.trunc(options.visibleUntil);
        if (options.direction !== "latest" && !options.cursor) {
            return [];
        }

        const pubkeyHex = options.pubkeyHex;
        const cursor = options.cursor;
        const matchesSparseRange = (record: Pick<PostHistoryRecord, "kind" | "createdAt" | "eventId" | "postedAt">): boolean =>
            isSupportedPost(record) && record.createdAt < visibleUntil
            && (
                options.direction === "latest"
                || (
                    options.direction === "older"
                    && !!cursor
                    && isOlderThanTimelineCursor(record, cursor)
                )
                || (
                    options.direction === "newer"
                    && !!cursor
                    && isNewerThanTimelineCursor(record, cursor)
                )
            );

        const bounds = getTimelineBounds(pubkeyHex);
        const cursorKey = cursor
            ? toTimelineKey(pubkeyHex, cursor)
            : null;
        const range = options.direction === "latest"
            ? this.db.postHistory
                .where(POST_HISTORY_TIMELINE_INDEX)
                .between(bounds.lower, bounds.upper)
            : options.direction === "older"
                ? this.db.postHistory
                    .where(POST_HISTORY_TIMELINE_INDEX)
                    .between(bounds.lower, cursorKey!, true, false)
                : this.db.postHistory
                    .where(POST_HISTORY_TIMELINE_INDEX)
                    .between(cursorKey!, bounds.upper, false, true);

        return this.db.transaction("r", [this.db.postHistory, this.db.events], async () => {
            const directed = options.direction === "newer" ? range : range.reverse();
            const { rows, budgetExceeded, lastVisited } = await scanTimelineWithBudget(
                directed,
                matchesSparseRange,
                limit,
            );
            if (!budgetExceeded || !lastVisited) {
                return this.hydratePostHistoryRows(
                    options.direction === "newer" ? rows.reverse() : rows,
                );
            }

            const remainingRange = options.direction === "newer"
                ? this.db.postHistory
                    .where(POST_HISTORY_TIMELINE_INDEX)
                    .between(toTimelineKey(pubkeyHex, lastVisited), bounds.upper, false, true)
                : this.db.postHistory
                    .where(POST_HISTORY_TIMELINE_INDEX)
                    .between(bounds.lower, toTimelineKey(pubkeyHex, lastVisited), true, false);
            const sparseRange = this.db.postHistory
                .where("[pubkeyHex+createdAt]")
                .between([pubkeyHex, Dexie.minKey], [pubkeyHex, visibleUntil], true, false);
            const [remainingCount, sparseCount] = await Promise.all([
                remainingRange.count(),
                sparseRange.count(),
            ]);
            if (remainingCount === 0 || sparseCount === 0) {
                return this.hydratePostHistoryRows(
                    options.direction === "newer" ? rows.reverse() : rows,
                );
            }

            if (sparseCount <= remainingCount) {
                const sorted = (await sparseRange.toArray())
                    .filter(matchesSparseRange)
                    .sort(comparePostHistoryTimelineOrder);
                const selected = options.direction === "newer"
                    ? sorted.slice(-limit)
                    : sorted.slice(0, limit);
                return this.hydratePostHistoryRows(selected);
            }

            const remaining = limit - rows.length;
            if (remaining <= 0) {
                return this.hydratePostHistoryRows(
                    options.direction === "newer" ? rows.reverse() : rows,
                );
            }
            const extra = await (
                options.direction === "newer" ? remainingRange : remainingRange.reverse()
            )
                .filter(matchesSparseRange)
                .limit(remaining)
                .toArray();
            const combined = [...rows, ...extra];
            return this.hydratePostHistoryRows(
                options.direction === "newer" ? combined.reverse() : combined,
            );
        });
    }

    async countForPubkey(pubkeyHex: string | null | undefined): Promise<number> {
        if (!pubkeyHex) return 0;

        return this.countAuthoredPosts(pubkeyHex, null);
    }

    async countVisibleForPubkey(pubkeyHex: string | null | undefined, visibleUntil?: number | null): Promise<number> {
        if (!pubkeyHex) return 0;

        return this.countAuthoredPosts(pubkeyHex, normalizeVisibleUntil(visibleUntil));
    }

    private async countAuthoredPosts(pubkeyHex: string, visibleUntil: number | null): Promise<number> {
        const posts = this.db.postHistory;
        return this.db.transaction("r", posts, async () => {
            const candidates = visibleUntil === null
                ? posts.where("pubkeyHex").equals(pubkeyHex)
                : this.visibleCreatedAtRange(pubkeyHex, visibleUntil);
            const [candidatesCount, total, ...authoredCounts] = await Promise.all([
                candidates.count(),
                posts.count(),
                ...POST_HISTORY_AUTHORED_KINDS.map((kind) => posts.where("kind").equals(kind).count()),
            ]);
            if (candidatesCount === 0) {
                return 0;
            }

            // The kind index omits rows without an indexable kind. Compare with
            // the store count in the same snapshot before skipping the filter.
            return authoredCounts.reduce((sum, count) => sum + count, 0) === total
                ? candidatesCount
                : candidates.filter(isSupportedPost).count();
        });
    }

    async putPostedEvent(input: PostHistorySaveInput): Promise<void> {
        const verified = ensureAttestedEvent(input.event, input.attestation);
        if (!verified) {
            throw new Error("invalid_post_history_raw_event");
        }

        const reference = getRepostReference(verified.event);
        const target = input.repostTarget
            ? reference && createRepostTargetSnapshot(input.repostTarget.event, input.repostTarget.relayHints, reference)
            : null;
        if (input.repostTarget && !target) throw new Error("invalid_repost_target");
        if (input.localWriteScope && input.localWriteScope.ownerPubkeyHex !== verified.event.pubkey) {
            throw new Error("invalid_post_history_owner");
        }
        await this.db.transaction("rw", this.db.events, this.db.postHistory, this.db.postHistoryWriteGeneration, async () => {
            await assertPostHistoryLocalWriteCurrent(this.db, input.localWriteScope);
            const existing = await eventRecords(this.db, "postHistory").get(verified.event.id);
            await eventRecords(this.db, "postHistory").put({ ...toRecord({ ...input, event: verified.event }, this.now),
                ...(isRepostOuterKind(verified.event.kind) && existing ? {
                    postedAt: existing.postedAt, fetchedRelays: existing.fetchedRelays,
                    deletedAt: existing.deletedAt, deletionEventId: existing.deletionEventId,
                } : {}),
                ...(target ? { repostTarget: target } : existing?.repostTarget && reference
                    && createRepostTargetSnapshot(existing.repostTarget.rawEvent, existing.repostTarget.relayHints, reference)
                    ? { repostTarget: existing.repostTarget } : {}) });
            await assertPostHistoryLocalWriteCurrent(this.db, input.localWriteScope);
        });
        bumpPostHistorySearchRevision(verified.event.pubkey);
        markPostHistoryShouldReturnToLatestAfterLocalPost({
            pubkeyHex: verified.event.pubkey,
            eventId: verified.event.id,
        });
    }

    async attachRepostTarget(input: { outerEventId: string; target: NostrEvent; relayHints?: string[]; localWriteScope: PostHistoryLocalWriteScope }): Promise<boolean> {
        let changed = false;
        await this.db.transaction("rw", this.db.events, this.db.postHistory, this.db.postHistoryWriteGeneration, async () => {
            await assertPostHistoryLocalWriteCurrent(this.db, input.localWriteScope);
            const outer = await eventRecords(this.db, "postHistory").get(input.outerEventId);
            if (!outer || outer.pubkeyHex !== input.localWriteScope.ownerPubkeyHex || outer.deletedAt !== undefined) return;
            if (!isPostHistoryRawEventConsistent(outer.rawEvent, outer) || !attestFullyVerifiedPostHistoryRawEvent(outer.rawEvent)) return;
            const reference = getRepostReference(outer);
            if (!reference) return;
            const target = createRepostTargetSnapshot(input.target, input.relayHints, reference);
            if (!target) throw new Error("invalid_repost_target");
            if (outer.repostTarget && isSameSignedNostrEvent(outer.repostTarget.rawEvent, target.rawEvent)
                && areStringArraysEqual(outer.repostTarget.relayHints, target.relayHints)) return;
            await eventRecords(this.db, "postHistory").update(outer.id, { repostTarget: target, updatedAt: this.now() });
            await assertPostHistoryLocalWriteCurrent(this.db, input.localWriteScope);
            changed = true;
        });
        if (changed) bumpPostHistorySearchRevision(input.localWriteScope.ownerPubkeyHex);
        return changed;
    }

    async upsertFetchedEvents(input: PostHistoryUpsertFetchedEventsInput): Promise<PostHistoryUpsertFetchedEventsResult> {
        const normalizedItems = normalizeFetchedEventItems(input.events, this.console)
            .flatMap((item) => {
                const verified = ensureAttestedEvent(item.event, item.attestation);
                if (!verified) {
                    this.console.warn("post_history_invalid_fetched_event", item.event.id);
                    return [];
                }

                return [{ ...item, event: verified.event, attestation: verified.attestation }];
            });
        if (normalizedItems.length === 0 && !input.relayFetchCoverage && !input.localWriteScope && !input.localBrowsingWrite) {
            return {
                insertedCount: 0,
                updatedCount: 0,
                unchangedCount: 0,
                appliedDeletionCount: 0,
            };
        }

        const fetchedAt = input.fetchedAt ?? this.now();
        const eventIds = normalizedItems.map((item) => item.event.id);
        let insertedCount = 0;
        let updatedCount = 0;
        let unchangedCount = 0;
        let appliedDeletionCount = 0;
        const changedPubkeys = new Set<string>();

        const coverageRepository = new DexiePostHistoryRelayCoverageRepository(this.db, this.now);
        try {
            await this.db.transaction(
                "rw", [this.db.events, this.db.postHistory, this.db.postHistoryDeletionRequests, this.db.sensitivePayloads,
                    ...(input.relayFetchCoverage || input.localWriteScope || input.localBrowsingWrite
                        ? postHistoryEvidenceTables(this.db) : [])],
                async () => {
                    await assertPostHistoryLocalWriteCurrent(this.db, input.localWriteScope);
                    await assertPostHistoryLocalWriteCurrent(this.db, input.localBrowsingWrite);
                    if (input.relayFetchCoverage && !await coverageRepository.isCurrent(input.relayFetchCoverage)) {
                        throw new PostHistoryCoverageStaleError();
                    }
                    const existingRecords = await eventRecords(this.db, "postHistory").bulkGet(eventIds);
                    const existingMap = new Map<string, PostHistoryRecord>();
                    const deletionRequestsByTargetEventId = await getDeletionRequestsByTargetEventIds(
                        this.db,
                        eventIds,
                    );

                    existingRecords.forEach((record) => {
                        if (record) {
                            existingMap.set(record.eventId, record);
                        }
                    });

                    const verifiedRequestUpdates: PostHistoryDeletionRequestRecord[] = [];
                    const nextRecords = normalizedItems.map((item) => {
                        const existingRecord = existingMap.get(item.event.id);
                        const fetchedRelays = RelayConfigUtils.sanitizeExternalRelayUrls([
                            ...(existingRecord?.fetchedRelays ?? []),
                            ...item.relayUrls,
                        ]);
                        const rawEventChanged = !!existingRecord
                            && !isSameSignedNostrEvent(existingRecord.rawEvent, item.event);
                        const replaceRawEvent = !existingRecord
                            || !rawEventChanged
                            || !isCurrentValidRawEventVerification(
                                existingRecord.rawEventVerification,
                            );

                        if (rawEventChanged) {
                            this.console.warn("post_history_raw_event_conflict", item.event.id);
                        }

                        const channelReference = !replaceRawEvent && existingRecord
                            ? {
                                channelEventId: existingRecord.channelEventId,
                                channelRelayHints: existingRecord.channelRelayHints,
                            }
                            : extractPostHistoryChannelReference(item.event);
                        const relayHints = RelayConfigUtils.sanitizeExternalRelayUrls([
                            ...(existingRecord?.relayHints ?? []),
                            ...item.relayUrls,
                            ...(existingRecord?.acceptedRelays ?? []),
                        ], { limit: RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT });

                        const baseRecord = {
                            id: item.event.id,
                            eventId: item.event.id,
                            pubkeyHex: existingRecord?.pubkeyHex ?? item.event.pubkey,
                            kind: !replaceRawEvent && existingRecord ? existingRecord.kind : item.event.kind,
                            content: !replaceRawEvent && existingRecord ? existingRecord.content : item.event.content,
                            tags: !replaceRawEvent && existingRecord
                                ? existingRecord.tags.map((tag) => [...tag])
                                : item.event.tags.map((tag) => [...tag]),
                            createdAt: !replaceRawEvent && existingRecord ? existingRecord.createdAt : item.event.created_at,
                            postedAt: existingRecord?.postedAt ?? toPostedAtFromCreatedAt(item.event.created_at),
                            relayHints,
                            acceptedRelays: existingRecord?.acceptedRelays ?? [],
                            ...(fetchedRelays.length > 0 ? { fetchedRelays } : {}),
                            media: isRepostOuterKind(item.event.kind) ? [] : !replaceRawEvent && existingRecord
                                ? cloneMedia(existingRecord.media)
                                : extractPostHistoryMedia(item.event),
                            rawEvent: !replaceRawEvent && existingRecord
                                ? existingRecord.rawEvent
                                : cloneNostrEvent(item.event),
                            rawEventVerification: !replaceRawEvent && existingRecord
                                ? existingRecord.rawEventVerification
                                : { ...VALID_RAW_EVENT_VERIFICATION },
                            fetchedAt,
                            lastSeenAt: fetchedAt,
                            ...(channelReference.channelEventId
                                ? { channelEventId: channelReference.channelEventId }
                                : existingRecord?.channelEventId
                                    ? { channelEventId: existingRecord.channelEventId }
                                    : {}),
                            ...(channelReference.channelRelayHints
                                ? { channelRelayHints: channelReference.channelRelayHints }
                                : existingRecord?.channelRelayHints
                                    ? { channelRelayHints: [...existingRecord.channelRelayHints] }
                                    : {}),
                            ...(existingRecord?.deletedAt !== undefined ? { deletedAt: existingRecord.deletedAt } : {}),
                            ...(existingRecord?.deletionEventId
                                ? { deletionEventId: existingRecord.deletionEventId }
                                : {}),
                            updatedAt: this.now(),
                            ...(existingRecord?.repostTarget && getRepostReference(item.event)
                                && createRepostTargetSnapshot(existingRecord.repostTarget.rawEvent, existingRecord.repostTarget.relayHints, getRepostReference(item.event))
                                ? { repostTarget: existingRecord.repostTarget } : {}),
                            schemaVersion: POST_HISTORY_SCHEMA_VERSION,
                        } satisfies PostHistoryRecord;

                        let didMateriallyChange = false;
                        if (!existingRecord) {
                            insertedCount += 1;
                            didMateriallyChange = true;
                        } else if (hasMaterialPostHistoryChanges(existingRecord, baseRecord)) {
                            updatedCount += 1;
                            didMateriallyChange = true;
                        } else {
                            unchangedCount += 1;
                        }

                        const applicableRequests = (deletionRequestsByTargetEventId.get(item.event.id) ?? [])
                            .flatMap((request) => {
                                const targetMatches = isSupportedPostHistoryDeletionTargetKind(
                                    baseRecord.kind,
                                )
                                    && baseRecord.pubkeyHex === request.targetAuthorPubkey
                                    && baseRecord.pubkeyHex === request.deletionEventPubkey;
                                if (!targetMatches) {
                                    return [];
                                }

                                if (!isPostHistoryDeletionTargetVerified(request)) {
                                    const verifiedRequest = {
                                        ...request,
                                        targetVerified: true,
                                        updatedAt: this.now(),
                                        schemaVersion: POST_HISTORY_DELETION_REQUEST_SCHEMA_VERSION,
                                    } satisfies PostHistoryDeletionRequestRecord;
                                    verifiedRequestUpdates.push(verifiedRequest);
                                    return [verifiedRequest];
                                }

                                return [request];
                            })
                            .sort(comparePostHistoryDeletionRequests);
                        if (baseRecord.deletedAt !== undefined || applicableRequests.length === 0) {
                            if (didMateriallyChange) {
                                changedPubkeys.add(baseRecord.pubkeyHex);
                            }
                            return baseRecord;
                        }

                        appliedDeletionCount += 1;
                        changedPubkeys.add(baseRecord.pubkeyHex);
                        return {
                            ...baseRecord,
                            ...toPostHistoryDeletionState(applicableRequests[0]),
                            updatedAt: this.now(),
                        } satisfies PostHistoryRecord;
                    });

                    if (verifiedRequestUpdates.length > 0) {
                        await eventRecords(this.db, "postHistoryDeletionRequests").bulkPut(verifiedRequestUpdates);
                    }
                    await eventRecords(this.db, "postHistory").bulkPut(nextRecords);
                    if (input.relayFetchCoverage) {
                        await coverageRepository.record(input.relayFetchCoverage);
                        if (!await coverageRepository.isCurrent(input.relayFetchCoverage)) throw new PostHistoryCoverageStaleError();
                    }
                    if (input.localBrowsingWrite) await new DexiePostHistoryLocalBrowsingRangesRepository(this.db, this.now).record(input.localBrowsingWrite);
                    await assertPostHistoryLocalWriteCurrent(this.db, input.localWriteScope);
                },
            );

        } catch (error) {
            if (error instanceof PostHistoryLocalWriteStaleError) return {
                insertedCount: 0, updatedCount: 0, unchangedCount: 0, appliedDeletionCount: 0, applied: false,
            };
            throw error;
        }

        // Committed rows are already observable. Notify before asynchronous
        // reconciliation lets a listing cache them with the previous revision.
        changedPubkeys.forEach(bumpPostHistorySearchRevision);

        for (const item of normalizedItems) {
            // These incoming events are already fully verified. Only candidate
            // Structures need the reconciler's persisted-pair consistency checks.
            if (!getSensitivePayloadReference(item.event)) continue;
            void reconcileSensitivePayloadDeletionForStructure(
                item.event.id,
                this.db,
                this.now,
            ).catch(() => {
                this.console.warn(
                    "post_history_sensitive_payload_deletion_reconcile_failed",
                    item.event.id,
                );
            });
        }

        return {
            insertedCount,
            updatedCount,
            unchangedCount,
            appliedDeletionCount,
        };
    }

    async getOldestCreatedAt(pubkeyHex: string | null | undefined): Promise<number | null> {
        if (!pubkeyHex) return null;

        const oldestRecord = await this.db.postHistory
            .where("[pubkeyHex+createdAt]")
            .between([pubkeyHex, Dexie.minKey], [pubkeyHex, Dexie.maxKey])
            .filter(isSupportedPost)
            .first();

        return oldestRecord?.createdAt ?? null;
    }

    async markDeleted(eventId: string, deletionEventId: string, deletedAt: number = this.now()): Promise<void> {
        let changedPubkeyHex: string | null = null;
        await this.db.transaction("rw", this.db.events, this.db.postHistory, async () => {
            const record = await eventRecords(this.db, "postHistory").get(eventId);
            if (
                !record
                || (
                    record.deletedAt === deletedAt
                    && record.deletionEventId === deletionEventId
                )
            ) {
                return;
            }

            await eventRecords(this.db, "postHistory").put({
                ...record,
                deletedAt,
                deletionEventId,
                updatedAt: this.now(),
            });
            changedPubkeyHex = record.pubkeyHex;
        });

        if (changedPubkeyHex) {
            bumpPostHistorySearchRevision(changedPubkeyHex);
        }
    }

    async deleteForPubkey(pubkeyHex: string | null | undefined): Promise<void> {
        if (!pubkeyHex) return;

        const deletedCount = await this.db.transaction("rw", [this.db.events, this.db.postHistory, ...postHistoryEvidenceTables(this.db)], async () => {
            await new DexiePostHistoryRelayCoverageRepository(this.db, this.now).clearForPubkey(pubkeyHex);
            return this.db.postHistory.where("pubkeyHex").equals(pubkeyHex).delete();
        });
        if (deletedCount > 0) {
            bumpPostHistorySearchRevision(pubkeyHex);
        }
    }

    async deleteLocalHistoryForPubkey(
        pubkeyHex: string | null | undefined,
    ): Promise<void> {
        if (!pubkeyHex) return;

        const { deletedPostHistoryCount, deletedPayloadCount } = await clearPostHistoryDisplayForPubkey(
            this.db,
            pubkeyHex,
            this.now,
        );

        // Keep the search revision outside the transaction so it only advances
        // after IndexedDB has committed successfully.
        if (deletedPostHistoryCount > 0 || deletedPayloadCount > 0) {
            bumpPostHistorySearchRevision(pubkeyHex);
        }
    }
}

export const postHistoryRepository = new DexiePostHistoryRepository();
