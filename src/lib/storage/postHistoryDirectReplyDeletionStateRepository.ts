import type { EHagakiDB, EhagakiScopedRecord } from "./ehagakiDb";
import { ehagakiDb } from "./ehagakiDb";
import {
    POST_HISTORY_DIRECT_REPLY_LIFECYCLE_KIND,
    parsePostHistoryDirectReplyLifecycleRequestKey,
    type PostHistoryDirectReplyLifecycleKind,
    type PostHistoryDirectReplyLifecycleSource,
    type PostHistoryDirectReplyLifecycleStateRecord,
    type PostHistoryDirectReplyLifecycleStateStatus,
} from "../postHistoryDirectReplyLifecycleTypes";

const POST_HISTORY_DIRECT_REPLY_DELETION_STATE_KEY_PREFIX =
    "postHistoryDirectReplyDeletionState:";

export const POST_HISTORY_DIRECT_REPLY_DELETION_STATE_SCHEMA_VERSION = 1;

type PostHistoryDirectReplyLifecycleStateValue = Omit<
    PostHistoryDirectReplyLifecycleStateRecord,
    "updatedAt"
>;

export interface SavePostHistoryDirectReplyLifecycleStateInput {
    requestKey: string;
    parentEventId: string;
    replyEventId: string;
    replyAuthorPubkey?: string;
    source?: PostHistoryDirectReplyLifecycleSource;
    status?: PostHistoryDirectReplyLifecycleStateStatus;
    attemptCount?: number;
    kind?: PostHistoryDirectReplyLifecycleKind;
}

export interface PostHistoryDirectReplyDeletionStateRepository {
    getMany(requestKeys: string[]): Promise<PostHistoryDirectReplyLifecycleStateRecord[]>;
    getForParentEventIds(parentEventIds: string[]): Promise<PostHistoryDirectReplyLifecycleStateRecord[]>;
    deleteMany(requestKeys: string[]): Promise<void>;
    saveMany(
        inputs: SavePostHistoryDirectReplyLifecycleStateInput[],
    ): Promise<PostHistoryDirectReplyLifecycleStateRecord[]>;
}

function buildStateMetaKey(requestKey: string): string {
    return `${POST_HISTORY_DIRECT_REPLY_DELETION_STATE_KEY_PREFIX}${requestKey}`;
}

function buildParentPrefix(parentEventId: string): string {
    return `${POST_HISTORY_DIRECT_REPLY_DELETION_STATE_KEY_PREFIX}${parentEventId}:`;
}

function isDirectReplyLifecycleSource(
    source: unknown,
): source is PostHistoryDirectReplyLifecycleSource {
    return source === "dialog-inbound-save"
        || source === "dialog-inbound-sync"
        || source === "inbound-realtime"
        || source === "listing-current-view"
        || source === "listing-older-reveal";
}

function isDirectReplyLifecycleStatus(
    status: unknown,
): status is PostHistoryDirectReplyLifecycleStateStatus {
    return status === "pending"
        || status === "processing"
        || status === "success"
        || status === "failed";
}

function isValidStateValue(value: unknown): value is PostHistoryDirectReplyLifecycleStateValue {
    if (!value || typeof value !== "object") {
        return false;
    }

    const state = value as Partial<PostHistoryDirectReplyLifecycleStateValue>;
    return typeof state.requestKey === "string"
        && typeof state.parentEventId === "string"
        && typeof state.replyEventId === "string"
        && typeof state.replyAuthorPubkey === "string"
        && (state.kind === 1 || state.kind === 42 || state.kind === 1111)
        && isDirectReplyLifecycleSource(state.source)
        && isDirectReplyLifecycleStatus(state.status)
        && typeof state.attemptCount === "number"
        && typeof state.schemaVersion === "number";
}

function buildDefaultStateValue(
    input: Pick<
        SavePostHistoryDirectReplyLifecycleStateInput,
        "requestKey" | "parentEventId" | "replyEventId" | "kind"
    >,
): PostHistoryDirectReplyLifecycleStateValue {
    return {
        requestKey: input.requestKey,
        parentEventId: input.parentEventId,
        replyEventId: input.replyEventId,
        replyAuthorPubkey: "",
        kind: input.kind ?? POST_HISTORY_DIRECT_REPLY_LIFECYCLE_KIND,
        source: "listing-current-view",
        status: "pending",
        attemptCount: 0,
        schemaVersion: POST_HISTORY_DIRECT_REPLY_DELETION_STATE_SCHEMA_VERSION,
    };
}

function toStateRecord(record: EhagakiScopedRecord | null | undefined): PostHistoryDirectReplyLifecycleStateRecord | null {
    if (!record || !isValidStateValue(record.value)) {
        return null;
    }

    return {
        ...record.value,
        updatedAt: record.updatedAt,
    };
}

function dedupeStateRecords(
    records: PostHistoryDirectReplyLifecycleStateRecord[],
): PostHistoryDirectReplyLifecycleStateRecord[] {
    const recordsByRequestKey = new Map<string, PostHistoryDirectReplyLifecycleStateRecord>();
    for (const record of records) {
        const existing = recordsByRequestKey.get(record.requestKey);
        if (!existing || existing.updatedAt < record.updatedAt) {
            recordsByRequestKey.set(record.requestKey, record);
        }
    }

    return Array.from(recordsByRequestKey.values()).sort((left, right) => {
        if (left.updatedAt !== right.updatedAt) {
            return left.updatedAt - right.updatedAt;
        }

        return left.requestKey.localeCompare(right.requestKey);
    });
}

export class DexiePostHistoryDirectReplyDeletionStateRepository
implements PostHistoryDirectReplyDeletionStateRepository {
    constructor(
        private db: EHagakiDB = ehagakiDb,
        private now: () => number = Date.now,
    ) {}

    async getMany(requestKeys: string[]): Promise<PostHistoryDirectReplyLifecycleStateRecord[]> {
        const uniqueRequestKeys = Array.from(new Set(requestKeys.filter((requestKey) => !!requestKey)));
        if (uniqueRequestKeys.length === 0) {
            return [];
        }

        const records = await this.db.postHistoryReplyDeletionAttempts.bulkGet(uniqueRequestKeys);

        return dedupeStateRecords(
            records
                .map((record) => toStateRecord(record))
                .filter((record): record is PostHistoryDirectReplyLifecycleStateRecord => !!record),
        );
    }

    async getForParentEventIds(parentEventIds: string[]): Promise<PostHistoryDirectReplyLifecycleStateRecord[]> {
        const uniqueParentEventIds = Array.from(new Set(parentEventIds.filter((eventId) => !!eventId)));
        if (uniqueParentEventIds.length === 0) {
            return [];
        }

        const records = await this.db.postHistoryReplyDeletionAttempts
            .where("parentEventId")
            .anyOf(uniqueParentEventIds)
            .toArray();

        return dedupeStateRecords(
            records
                .map((record) => toStateRecord(record))
                .filter((record): record is PostHistoryDirectReplyLifecycleStateRecord => !!record),
        );
    }

    async deleteMany(requestKeys: string[]): Promise<void> {
        const uniqueRequestKeys = Array.from(new Set(requestKeys.filter((requestKey) => !!requestKey)));
        if (uniqueRequestKeys.length === 0) {
            return;
        }

        await this.db.postHistoryReplyDeletionAttempts.bulkDelete(uniqueRequestKeys);
    }

    async saveMany(
        inputs: SavePostHistoryDirectReplyLifecycleStateInput[],
    ): Promise<PostHistoryDirectReplyLifecycleStateRecord[]> {
        const uniqueInputs = Array.from(new Map(
            inputs
                .flatMap((input) => {
                    const parsed = parsePostHistoryDirectReplyLifecycleRequestKey(input.requestKey);
                    if (
                        !parsed
                        || parsed.parentEventId !== input.parentEventId
                        || parsed.replyEventId !== input.replyEventId
                        || (input.kind !== undefined && input.kind !== parsed.kind)
                    ) {
                        return [];
                    }

                    return [[input.requestKey, {
                        ...input,
                        kind: parsed.kind,
                    }] as const];
                }),
        ).values());
        if (uniqueInputs.length === 0) {
            return [];
        }

        const now = this.now();
        let savedValues: PostHistoryDirectReplyLifecycleStateValue[] = [];
        await this.db.transaction("rw", this.db.postHistoryReplyDeletionAttempts, async () => {
            const existingRecords = await this.db.postHistoryReplyDeletionAttempts.bulkGet(
                uniqueInputs.map((input) => input.requestKey),
            );
            const existingByRequestKey = new Map<string, PostHistoryDirectReplyLifecycleStateRecord>();
            for (const rawRecord of existingRecords) {
                const stateRecord = toStateRecord(rawRecord);
                if (stateRecord) {
                    const existing = existingByRequestKey.get(stateRecord.requestKey);
                    if (!existing || existing.updatedAt < stateRecord.updatedAt) {
                        existingByRequestKey.set(stateRecord.requestKey, stateRecord);
                    }
                }
            }

            savedValues = uniqueInputs.map((input) => {
                const existing = existingByRequestKey.get(input.requestKey);
                if (existing && existing.kind !== input.kind) {
                    return null;
                }
                const base = existing ?? buildDefaultStateValue(input);
                return {
                    ...base,
                    ...(input.replyAuthorPubkey !== undefined ? { replyAuthorPubkey: input.replyAuthorPubkey } : {}),
                    ...(input.source !== undefined ? { source: input.source } : {}),
                    ...(input.status !== undefined ? { status: input.status } : {}),
                    ...(input.attemptCount !== undefined ? { attemptCount: input.attemptCount } : {}),
                    ...(input.kind !== undefined ? { kind: input.kind } : {}),
                    schemaVersion: POST_HISTORY_DIRECT_REPLY_DELETION_STATE_SCHEMA_VERSION,
                };
            }).filter((value): value is PostHistoryDirectReplyLifecycleStateValue => value !== null);

            if (savedValues.length === 0) {
                return;
            }

            await this.db.postHistoryReplyDeletionAttempts.bulkPut(
                savedValues.map((value) => ({
                    id: value.requestKey,
                    parentEventId: value.parentEventId,
                    value,
                    updatedAt: now,
                })),
            );
        });

        if (savedValues.length === 0) {
            return [];
        }

        return dedupeStateRecords(
            savedValues.map((value) => ({
                ...value,
                updatedAt: now,
            })),
        );
    }
}

export const postHistoryDirectReplyDeletionStateRepository =
    new DexiePostHistoryDirectReplyDeletionStateRepository();
