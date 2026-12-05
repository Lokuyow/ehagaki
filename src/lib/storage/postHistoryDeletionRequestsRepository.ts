import { isLowerHex64 } from "../utils/nostrHexUtils";
import { eventRecords } from "./eventRepository";
import {
    buildPostHistoryDeletionRequestRecordId,
    comparePostHistoryDeletionRequests,
    isPostHistoryDeletionTargetVerified,
    isSupportedPostHistoryDeletionTargetKind,
    POST_HISTORY_DELETION_REQUEST_SCHEMA_VERSION,
    isValidDeletionRequestForTarget,
    toPostHistoryDeletionRequestReferenceRecord,
    toPostHistoryDeletionRequestRecord,
    toPostHistoryDeletionState,
} from "../postHistoryDeletionUtils";
import { isPostHistoryRawEventConsistent, isSameSignedNostrEvent, isSignedNostrEvent } from "../postHistoryEventUtils";
import { RelayConfigUtils } from "../relayConfigUtils";
import {
    attestFullyVerifiedPostHistoryRawEvent,
    isCurrentPostHistoryRawEventAttestation,
    RAW_EVENT_VERIFICATION_RULE_VERSION,
    type PostHistoryRawEventAttestation,
    type RawEventVerificationState,
} from "../postHistoryRawEventVerification";
import type { NostrEvent } from "../types";
import { getSensitivePayloadReference, verifySensitivePayloadLink } from "../sensitiveContentPayload";
import { isFullyVerifiedEvent } from "../sensitiveEventUtils";
import { areStringArraysEqual } from "../utils/arrayEqualityUtils";
import { bumpPostHistorySearchRevision } from "../postHistoryLocalSearchRevision";
import { assertPostHistoryLocalWriteCurrent, type PostHistoryLocalWriteScope } from "./postHistoryLocalWriteScope";
import { reconcileSensitivePayloadDeletionForStructure, reconcileSensitivePayloadDeletionForCandidate } from "./sensitivePayloadDeletionReconciler";
import {
    ehagakiDb,
    type EHagakiDB,
    type PostHistoryDeletionRequestRecord,
    type PostHistoryRecord,
} from "./ehagakiDb";

export interface PostHistoryDeletionTarget {
    targetAuthorPubkey: string;
    targetEventId: string;
}

export interface PostHistoryDeletionRequestItem {
    event: NostrEvent;
    attestation?: PostHistoryRawEventAttestation;
    relayUrls?: string[];
}

export interface UpsertPostHistoryDeletionRequestsInput {
    targetEvents: NostrEvent[];
    deletionEvents: PostHistoryDeletionRequestItem[];
    fetchedAt?: number;
}

export interface UpsertPostHistoryDeletionRequestsResult {
    insertedCount: number;
    updatedCount: number;
    unchangedCount: number;
    ignoredCount: number;
}

export interface UpsertImportedPostHistoryDeletionEventsInput {
    ownerPubkeyHex: string;
    deletionEvents: Pick<PostHistoryDeletionRequestItem, "event" | "attestation">[];
    fetchedAt?: number;
    localWriteScope?: PostHistoryLocalWriteScope;
}

export interface UpsertImportedPostHistoryDeletionEventsResult {
    insertedCount: number;
    updatedCount: number;
    unchangedCount: number;
    ignoredCount: number;
    appliedDeletionCount: number;
}

export interface SaveLocalPostHistoryDeletionInput {
    targetEvent?: NostrEvent;
    targetEventId?: string;
    targetEventIds?: string[];
    deletionEvent: NostrEvent;
    attestation?: PostHistoryRawEventAttestation;
    deletedAt: number;
    relayUrls?: string[];
    fetchedAt?: number;
}

export interface PostHistoryDeletionRequestsRepository {
    getDeletedTargets(targets: PostHistoryDeletionTarget[]): Promise<Map<string, Set<string>>>;
    getAllForTargetAuthorPubkey(pubkeyHex: string | null | undefined): Promise<PostHistoryDeletionRequestRecord[]>;
    upsertValidDeletionRequests(input: UpsertPostHistoryDeletionRequestsInput): Promise<UpsertPostHistoryDeletionRequestsResult>;
    upsertImportedDeletionEvents(input: UpsertImportedPostHistoryDeletionEventsInput): Promise<UpsertImportedPostHistoryDeletionEventsResult>;
    saveLocalDeletion(input: SaveLocalPostHistoryDeletionInput): Promise<void>;
}

const NOSTR_KIND_TAG_PATTERN = /^(0|[1-9]\d{0,4})$/;

const VALID_RAW_EVENT_VERIFICATION: RawEventVerificationState = {
    status: "valid",
    ruleVersion: RAW_EVENT_VERIFICATION_RULE_VERSION,
};

function isCurrentValidRawEventVerification(
    verification: PostHistoryDeletionRequestRecord["rawEventVerification"],
): boolean {
    return verification?.status === "valid"
        && verification.ruleVersion === RAW_EVENT_VERIFICATION_RULE_VERSION;
}

function ensureAttestedDeletionEvent(
    event: NostrEvent,
    attestation: PostHistoryRawEventAttestation | undefined,
): { event: NostrEvent; attestation: PostHistoryRawEventAttestation } | null {
    if (isCurrentPostHistoryRawEventAttestation(event, attestation)) {
        return { event, attestation: attestation! };
    }

    return attestFullyVerifiedPostHistoryRawEvent(event);
}

interface ImportedDeletionRequestCandidate {
    record: PostHistoryDeletionRequestRecord;
    shouldStoreWithoutTarget: boolean;
}

function parseNostrKindTagValue(value: unknown): number | null {
    if (typeof value !== "string" || !NOSTR_KIND_TAG_PATTERN.test(value)) {
        return null;
    }

    const kind = Number(value);
    return Number.isInteger(kind) && kind >= 0 && kind <= 65_535
        ? kind
        : null;
}

function shouldStoreImportedDeletionWithoutTarget(deletionEvent: NostrEvent): boolean {
    const kindTags = deletionEvent.tags.filter((tag) => tag[0] === "k");
    if (kindTags.length === 0) {
        return true;
    }

    const targetKinds = kindTags.map((tag) => parseNostrKindTagValue(tag[1]));
    if (targetKinds.some((kind) => kind === null)) {
        return true;
    }

    return targetKinds.some((kind) =>
        kind !== null && isSupportedPostHistoryDeletionTargetKind(kind));
}

function makeTargetMap(targetEvents: NostrEvent[]): Map<string, NostrEvent> {
    const targetsByEventId = new Map<string, NostrEvent>();
    for (const event of targetEvents) {
        if (event?.id && event.pubkey) {
            targetsByEventId.set(event.id, event);
        }
    }

    return targetsByEventId;
}

function addDeletedTarget(
    map: Map<string, Set<string>>,
    record: Pick<PostHistoryDeletionRequestRecord, "targetAuthorPubkey" | "targetEventId">,
): void {
    const eventIds = map.get(record.targetAuthorPubkey) ?? new Set<string>();
    eventIds.add(record.targetEventId);
    map.set(record.targetAuthorPubkey, eventIds);
}

function hasMaterialDeletionRequestChanges(
    existingRecord: PostHistoryDeletionRequestRecord,
    nextRecord: PostHistoryDeletionRequestRecord,
): boolean {
    return existingRecord.targetAuthorPubkey !== nextRecord.targetAuthorPubkey
        || existingRecord.targetEventId !== nextRecord.targetEventId
        || existingRecord.schemaVersion !== nextRecord.schemaVersion
        || existingRecord.deletionEventId !== nextRecord.deletionEventId
        || existingRecord.deletionEventPubkey !== nextRecord.deletionEventPubkey
        || isPostHistoryDeletionTargetVerified(existingRecord)
            !== isPostHistoryDeletionTargetVerified(nextRecord)
        || existingRecord.deletedAt !== nextRecord.deletedAt
        || existingRecord.reason !== nextRecord.reason
        || !isSameSignedNostrEvent(existingRecord.rawEvent, nextRecord.rawEvent as NostrEvent)
        || existingRecord.rawEventVerification?.status !== nextRecord.rawEventVerification?.status
        || existingRecord.rawEventVerification?.ruleVersion !== nextRecord.rawEventVerification?.ruleVersion
        || !areStringArraysEqual(existingRecord.relayUrls, nextRecord.relayUrls);
}

function mergeDeletionRequestRecord(
    existingRecord: PostHistoryDeletionRequestRecord,
    nextRecord: PostHistoryDeletionRequestRecord,
    now: () => number,
): PostHistoryDeletionRequestRecord {
    const keepExistingRaw = isCurrentValidRawEventVerification(
        existingRecord.rawEventVerification,
    ) && !isSameSignedNostrEvent(existingRecord.rawEvent, nextRecord.rawEvent as NostrEvent);
    return {
        ...nextRecord,
        ...(keepExistingRaw
            ? {
                rawEvent: existingRecord.rawEvent,
                rawEventVerification: existingRecord.rawEventVerification,
            }
            : {}),
        targetVerified: isPostHistoryDeletionTargetVerified(existingRecord)
            || isPostHistoryDeletionTargetVerified(nextRecord),
        relayUrls: RelayConfigUtils.sanitizeExternalRelayUrls([
            ...existingRecord.relayUrls,
            ...nextRecord.relayUrls,
        ]),
        fetchedAt: Math.max(existingRecord.fetchedAt, nextRecord.fetchedAt),
        updatedAt: now(),
        schemaVersion: POST_HISTORY_DELETION_REQUEST_SCHEMA_VERSION,
    };
}

export class DexiePostHistoryDeletionRequestsRepository implements PostHistoryDeletionRequestsRepository {
    constructor(
        private db: EHagakiDB = ehagakiDb,
        private now: () => number = Date.now,
    ) {}

    async getDeletedTargets(targets: PostHistoryDeletionTarget[]): Promise<Map<string, Set<string>>> {
        const deletedTargets = new Map<string, Set<string>>();
        const seen = new Set<string>();
        const keys: Array<[string, string]> = [];
        for (const target of targets) {
            if (!target.targetAuthorPubkey || !target.targetEventId) continue;
            const dedupeKey = `${target.targetAuthorPubkey}\n${target.targetEventId}`;
            if (seen.has(dedupeKey)) continue;
            seen.add(dedupeKey);
            keys.push([target.targetAuthorPubkey, target.targetEventId]);
        }
        if (keys.length === 0) return deletedTargets;

        // targetVerified / targetAuthorPubkey / targetEventId live on the projection row;
        // skipping db.events hydration avoids unnecessary reads and liveQuery subscriptions on db.events.
        const rows = await this.db.postHistoryDeletionRequests
            .where("[targetAuthorPubkey+targetEventId]").anyOf(keys).toArray();
        for (const row of rows) {
            if (isPostHistoryDeletionTargetVerified(row)) {
                addDeletedTarget(deletedTargets, row);
            }
        }

        return deletedTargets;
    }

    async getAllForTargetAuthorPubkey(
        pubkeyHex: string | null | undefined,
    ): Promise<PostHistoryDeletionRequestRecord[]> {
        if (!pubkeyHex) {
            return [];
        }

        return this.db.postHistoryDeletionRequests
            .where("targetAuthorPubkey")
            .equals(pubkeyHex)
            .toArray().then(rows => eventRecords(this.db, "postHistoryDeletionRequests").hydrate(rows));
    }

    async saveLocalDeletion(input: SaveLocalPostHistoryDeletionInput): Promise<void> {
        const verified = ensureAttestedDeletionEvent(
            input.deletionEvent,
            input.attestation,
        );
        if (!verified) {
            throw new Error("invalid_local_deletion_event");
        }
        const deletionEvent = verified.event;
        const targetEventIds = Array.from(new Set([
            ...(input.targetEventId ? [input.targetEventId] : []),
            ...(input.targetEventIds ?? []),
        ]));
        if (
            targetEventIds.length === 0
            || deletionEvent.kind !== 5
            || !isLowerHex64(deletionEvent.id)
        ) {
            throw new Error("invalid_local_deletion_event");
        }

        const fetchedAt = input.fetchedAt ?? this.now();
        let changedPubkeyHex: string | null = null;

        await this.db.transaction(
            "rw", this.db.events,
            this.db.postHistoryDeletionRequests,
            this.db.postHistory,
            this.db.sensitivePayloads,
            async () => {
                const storedTargetRecord = await eventRecords(this.db, "postHistory").get(targetEventIds[0]!);
                const suppliedTarget = !storedTargetRecord && input.targetEvent
                    ? attestFullyVerifiedPostHistoryRawEvent(input.targetEvent)?.event
                    : null;
                const targetRecord = storedTargetRecord
                    ?? (suppliedTarget && suppliedTarget.id === targetEventIds[0] ? {
                        eventId: suppliedTarget.id, pubkeyHex: suppliedTarget.pubkey,
                        kind: suppliedTarget.kind, rawEvent: suppliedTarget,
                    } : undefined);
                if (
                    !targetRecord
                    || !isSupportedPostHistoryDeletionTargetKind(targetRecord.kind)
                    || !isValidDeletionRequestForTarget(deletionEvent, {
                        id: targetRecord.eventId,
                        pubkey: targetRecord.pubkeyHex,
                    })
                ) {
                    throw new Error("local_deletion_target_not_found");
                }

                const structure = targetRecord.rawEvent as NostrEvent;
                const rawReference = isSignedNostrEvent(structure)
                    ? getSensitivePayloadReference(structure)
                    : null;
                const reference = rawReference && isFullyVerifiedEvent(structure)
                    ? rawReference
                    : null;
                const associatedPayloadId = reference?.eventId;
                let payloadRecordToMarkDeleted: Awaited<
                    ReturnType<ReturnType<typeof eventRecords<"sensitivePayloads">>["get"]>
                > | undefined;
                const candidateRecords: PostHistoryDeletionRequestRecord[] = [];
                for (const targetEventId of targetEventIds) {
                    let targetVerified = false;
                    if (targetEventId === targetRecord.eventId) {
                        targetVerified = isValidDeletionRequestForTarget(deletionEvent, {
                            id: targetRecord.eventId,
                            pubkey: targetRecord.pubkeyHex,
                        });
                    } else if (targetEventId === associatedPayloadId) {
                        const payloadRecord = await eventRecords(this.db, "sensitivePayloads").get(targetEventId);
                        targetVerified = !!payloadRecord
                            && payloadRecord.deletedAt === undefined
                            && payloadRecord.pubkeyHex === targetRecord.pubkeyHex
                            && verifySensitivePayloadLink(
                                structure,
                                payloadRecord.rawEvent as NostrEvent,
                                targetEventId,
                            )
                            && isValidDeletionRequestForTarget(deletionEvent, {
                                id: targetEventId,
                                pubkey: targetRecord.pubkeyHex,
                            });
                        if (targetVerified) {
                            payloadRecordToMarkDeleted = payloadRecord;
                        }
                    }
                    if (!targetVerified) continue;

                    const nextRecord = toPostHistoryDeletionRequestReferenceRecord({
                        deletionEvent,
                        targetEventId,
                        targetVerified: true,
                        relayUrls: input.relayUrls,
                        fetchedAt,
                    }, this.now);
                    nextRecord.rawEventVerification = { ...VALID_RAW_EVENT_VERIFICATION };
                    candidateRecords.push(nextRecord);
                }

                if (candidateRecords.length > 0) {
                    const existingRecords = await eventRecords(this.db, "postHistoryDeletionRequests").bulkGet(
                        candidateRecords.map((record) => record.id),
                    );
                    const recordsToPut = candidateRecords.map((nextRecord, index) => {
                        const existingRecord = existingRecords[index];
                        return existingRecord
                            ? mergeDeletionRequestRecord(existingRecord, nextRecord, this.now)
                            : nextRecord;
                    });
                    await eventRecords(this.db, "postHistoryDeletionRequests").bulkPut(recordsToPut);
                }

                if (payloadRecordToMarkDeleted) {
                    await eventRecords(this.db, "sensitivePayloads").put({
                        ...payloadRecordToMarkDeleted,
                        deletedAt: input.deletedAt,
                        deletionEventId: deletionEvent.id,
                        updatedAt: this.now(),
                    });
                }

                if (
                    storedTargetRecord && (storedTargetRecord.deletedAt !== input.deletedAt
                    || storedTargetRecord.deletionEventId !== deletionEvent.id)
                ) {
                    await eventRecords(this.db, "postHistory").put({
                        ...storedTargetRecord,
                        deletedAt: input.deletedAt,
                        deletionEventId: deletionEvent.id,
                        updatedAt: this.now(),
                    });
                    changedPubkeyHex = targetRecord.pubkeyHex;
                }
            },
        );

        if (changedPubkeyHex) {
            bumpPostHistorySearchRevision(changedPubkeyHex);
        }
    }

    async upsertValidDeletionRequests(
        input: UpsertPostHistoryDeletionRequestsInput,
    ): Promise<UpsertPostHistoryDeletionRequestsResult> {
        if (input.targetEvents.length === 0 || input.deletionEvents.length === 0) {
            return {
                insertedCount: 0,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount: input.deletionEvents.length,
            };
        }

        const verifiedDeletionEvents = input.deletionEvents.flatMap((item) => {
            const verified = ensureAttestedDeletionEvent(item.event, item.attestation);
            return verified
                ? [{ ...item, event: verified.event, attestation: verified.attestation }]
                : [];
        });
        const targetsByEventId = makeTargetMap(input.targetEvents);
        const fetchedAt = input.fetchedAt ?? this.now();
        const nextRecordsById = new Map<string, PostHistoryDeletionRequestRecord>();
        let ignoredCount = input.deletionEvents.length - verifiedDeletionEvents.length;

        for (const item of verifiedDeletionEvents) {
            const targetEventIds = item.event.tags
                .filter((tag) => tag[0] === "e" && typeof tag[1] === "string")
                .map((tag) => tag[1]);
            let matched = false;
            for (const targetEventId of targetEventIds) {
                const targetEvent = targetsByEventId.get(targetEventId);
                if (!targetEvent) {
                    continue;
                }

                const existing = nextRecordsById.get(buildPostHistoryDeletionRequestRecordId(
                    targetEvent.pubkey,
                    targetEvent.id,
                    item.event.id,
                ));
                const record = toPostHistoryDeletionRequestRecord({
                    deletionEvent: item.event,
                    targetEvent,
                    relayUrls: RelayConfigUtils.sanitizeExternalRelayUrls([
                        ...(existing?.relayUrls ?? []),
                        ...(item.relayUrls ?? []),
                    ]),
                    fetchedAt,
                }, this.now);
                if (!record) {
                    continue;
                }
                record.rawEventVerification = { ...VALID_RAW_EVENT_VERIFICATION };

                nextRecordsById.set(record.id, record);
                matched = true;
            }

            if (!matched) {
                ignoredCount += 1;
            }
        }

        const nextRecords = Array.from(nextRecordsById.values());
        if (nextRecords.length === 0) {
            return {
                insertedCount: 0,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount,
            };
        }

        let insertedCount = 0;
        let updatedCount = 0;
        let unchangedCount = 0;
        await this.db.transaction("rw", this.db.events, this.db.postHistoryDeletionRequests, async () => {
            const existingRecords = await eventRecords(this.db, "postHistoryDeletionRequests").bulkGet(
                nextRecords.map((record) => record.id),
            );
            const existingRecordsById = new Map<string, PostHistoryDeletionRequestRecord>();
            existingRecords.forEach((record) => {
                if (record) {
                    existingRecordsById.set(record.id, record);
                }
            });

            const recordsToWrite: PostHistoryDeletionRequestRecord[] = [];
            for (const record of nextRecords) {
                const existingRecord = existingRecordsById.get(record.id);
                if (!existingRecord) {
                    insertedCount += 1;
                    recordsToWrite.push(record);
                    continue;
                }

                const mergedRecord = mergeDeletionRequestRecord(
                    existingRecord,
                    record,
                    this.now,
                );
                if (hasMaterialDeletionRequestChanges(existingRecord, mergedRecord)) {
                    updatedCount += 1;
                    recordsToWrite.push(mergedRecord);
                } else {
                    unchangedCount += 1;
                }
            }

            if (recordsToWrite.length > 0) {
                await eventRecords(this.db, "postHistoryDeletionRequests").bulkPut(recordsToWrite);
            }
        });

        return {
            insertedCount,
            updatedCount,
            unchangedCount,
            ignoredCount,
        };
    }

    async upsertImportedDeletionEvents(
        input: UpsertImportedPostHistoryDeletionEventsInput,
    ): Promise<UpsertImportedPostHistoryDeletionEventsResult> {
        const fetchedAt = input.fetchedAt ?? this.now();
        const candidatesById = new Map<string, ImportedDeletionRequestCandidate>();
        const candidateDeletionEventIds = new Set<string>();
        let ignoredCount = 0;

        for (const item of input.deletionEvents) {
            const verified = ensureAttestedDeletionEvent(item.event, item.attestation);
            if (!verified) {
                ignoredCount += 1;
                continue;
            }
            const verifiedDeletionEvent = verified.event;
            if (
                verifiedDeletionEvent.kind !== 5
                || verifiedDeletionEvent.pubkey !== input.ownerPubkeyHex
                || !isLowerHex64(verifiedDeletionEvent.id)
            ) {
                ignoredCount += 1;
                continue;
            }

            const targetEventIds = verifiedDeletionEvent.tags
                .filter((tag) => tag[0] === "e"
                    && typeof tag[1] === "string"
                    && isLowerHex64(tag[1]))
                .map((tag) => tag[1]);
            const uniqueTargetEventIds = Array.from(new Set(targetEventIds));
            if (uniqueTargetEventIds.length === 0) {
                ignoredCount += 1;
                continue;
            }

            const shouldStoreWithoutTarget = shouldStoreImportedDeletionWithoutTarget(
                verifiedDeletionEvent,
            );
            candidateDeletionEventIds.add(verifiedDeletionEvent.id);
            for (const targetEventId of uniqueTargetEventIds) {
                const record = toPostHistoryDeletionRequestReferenceRecord({
                    deletionEvent: verifiedDeletionEvent,
                    targetEventId,
                    targetVerified: false,
                    relayUrls: [],
                    fetchedAt,
                }, this.now);
                record.rawEventVerification = { ...VALID_RAW_EVENT_VERIFICATION };
                candidatesById.set(record.id, {
                    record,
                    shouldStoreWithoutTarget,
                });
            }
        }

        const candidates = Array.from(candidatesById.values());
        if (candidates.length === 0) {
            return {
                insertedCount: 0,
                updatedCount: 0,
                unchangedCount: 0,
                ignoredCount,
                appliedDeletionCount: 0,
            };
        }

        let insertedCount = 0;
        let updatedCount = 0;
        let unchangedCount = 0;
        let appliedDeletionCount = 0;
        const acceptedTargetIds = new Set<string>();
        const changedTargetIds = new Set<string>();
        const settledOrdinaryDeletionTargetIds = new Set<string>();

        await this.db.transaction(
            "rw", [this.db.events, this.db.postHistoryDeletionRequests, this.db.postHistory,
                ...(input.localWriteScope ? [this.db.postHistoryWriteGeneration] : [])],
            async () => {
                await assertPostHistoryLocalWriteCurrent(this.db, input.localWriteScope);
                const existingRecords = await eventRecords(this.db, "postHistoryDeletionRequests").bulkGet(
                    candidates.map((candidate) => candidate.record.id),
                );
                const targetEventIds = Array.from(new Set(
                    candidates.map((candidate) => candidate.record.targetEventId),
                ));
                const targetRecords = await eventRecords(this.db, "postHistory").bulkGet(targetEventIds);
                const targetRecordsById = new Map(
                    targetRecords
                        .filter((record) => !!record)
                        .map((record) => [record!.eventId, record!] as const),
                );
                const mergedRecords: PostHistoryDeletionRequestRecord[] = [];
                const storedDeletionEventIds = new Set<string>();

                candidates.forEach((candidate, index) => {
                    const { record } = candidate;
                    const targetRecord = targetRecordsById.get(record.targetEventId);
                    if (
                        (targetRecord
                            && !isSupportedPostHistoryDeletionTargetKind(targetRecord.kind))
                        || (!targetRecord && !candidate.shouldStoreWithoutTarget)
                    ) {
                        return;
                    }
                    if (
                        targetRecord
                        && targetRecord.deletedAt !== undefined
                        && targetRecord.rawEventVerification?.status === "valid"
                        && targetRecord.rawEventVerification.ruleVersion === RAW_EVENT_VERIFICATION_RULE_VERSION
                        && isPostHistoryRawEventConsistent(targetRecord.rawEvent, targetRecord)
                        && !getSensitivePayloadReference(targetRecord.rawEvent as NostrEvent)
                    ) {
                        settledOrdinaryDeletionTargetIds.add(record.targetEventId);
                    }

                    const targetMatches = !!targetRecord
                        && isSupportedPostHistoryDeletionTargetKind(targetRecord.kind)
                        && targetRecord.pubkeyHex === record.targetAuthorPubkey
                        && targetRecord.pubkeyHex === record.deletionEventPubkey;
                    const nextRecord = {
                        ...record,
                        targetVerified: targetMatches,
                    };
                    acceptedTargetIds.add(record.targetEventId);
                    storedDeletionEventIds.add(record.deletionEventId);
                    const existingRecord = existingRecords[index];
                    if (!existingRecord) {
                        insertedCount += 1;
                        changedTargetIds.add(record.targetEventId);
                        mergedRecords.push(nextRecord);
                        return;
                    }

                    const mergedRecord = mergeDeletionRequestRecord(
                        existingRecord,
                        nextRecord,
                        this.now,
                    );
                    if (hasMaterialDeletionRequestChanges(existingRecord, mergedRecord)) {
                        updatedCount += 1;
                        changedTargetIds.add(record.targetEventId);
                        mergedRecords.push(mergedRecord);
                    } else {
                        unchangedCount += 1;
                    }
                });

                for (const deletionEventId of candidateDeletionEventIds) {
                    if (!storedDeletionEventIds.has(deletionEventId)) {
                        ignoredCount += 1;
                    }
                }

                if (mergedRecords.length > 0) {
                    await eventRecords(this.db, "postHistoryDeletionRequests").bulkPut(mergedRecords);
                }

                const eligibleTargetIds = targetEventIds.filter((targetEventId) => {
                    const targetRecord = targetRecordsById.get(targetEventId);
                    return !!targetRecord
                        && isSupportedPostHistoryDeletionTargetKind(targetRecord.kind)
                        && targetRecord.deletedAt === undefined;
                });

                if (eligibleTargetIds.length > 0) {
                    const deletionRequestRows = await this.db.postHistoryDeletionRequests
                        .where("targetEventId")
                        .anyOf(eligibleTargetIds)
                        .toArray();
                    const requestsByTargetId = new Map<string, typeof deletionRequestRows>();
                    for (const row of deletionRequestRows) {
                        const list = requestsByTargetId.get(row.targetEventId);
                        if (list) {
                            list.push(row);
                        } else {
                            requestsByTargetId.set(row.targetEventId, [row]);
                        }
                    }

                    const updatedTargetRecords: PostHistoryRecord[] = [];
                    for (const targetEventId of eligibleTargetIds) {
                        const targetRecord = targetRecordsById.get(targetEventId)!;
                        const deletionRequests = requestsByTargetId.get(targetEventId) ?? [];
                        const applicableRequest = deletionRequests
                            .filter((record) => isPostHistoryDeletionTargetVerified(record)
                                && record.targetAuthorPubkey === targetRecord.pubkeyHex
                                && record.deletionEventPubkey === targetRecord.pubkeyHex)
                            .sort(comparePostHistoryDeletionRequests)[0];
                        if (!applicableRequest) {
                            continue;
                        }

                        updatedTargetRecords.push({
                            ...targetRecord,
                            ...toPostHistoryDeletionState(applicableRequest),
                            updatedAt: this.now(),
                        });
                    }

                    if (updatedTargetRecords.length > 0) {
                        await eventRecords(this.db, "postHistory").bulkPut(updatedTargetRecords);
                        appliedDeletionCount += updatedTargetRecords.length;
                    }
                }
                await assertPostHistoryLocalWriteCurrent(this.db, input.localWriteScope);
            },
        );

        const importedTargetIds = Array.from(new Set(
            candidates.map((candidate) => candidate.record.targetEventId),
        ));
        for (const targetEventId of importedTargetIds) {
            if (
                acceptedTargetIds.has(targetEventId)
                && !changedTargetIds.has(targetEventId)
                && settledOrdinaryDeletionTargetIds.has(targetEventId)
            ) {
                continue;
            }
            await reconcileSensitivePayloadDeletionForCandidate(targetEventId, this.db, this.now);
            await reconcileSensitivePayloadDeletionForStructure(
                targetEventId,
                this.db,
                this.now,
            );
        }

        return {
            insertedCount,
            updatedCount,
            unchangedCount,
            ignoredCount,
            appliedDeletionCount,
        };
    }
}

export const postHistoryDeletionRequestsRepository =
    new DexiePostHistoryDeletionRequestsRepository();
