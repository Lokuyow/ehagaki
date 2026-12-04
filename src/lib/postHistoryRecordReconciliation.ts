import type {
    PostHistoryMediaRecord,
    PostHistoryRecord,
    PostHistoryRepostTarget,
} from "./storage/ehagakiDb";
import { isSameSignedNostrEvent, isSignedNostrEvent } from "./postHistoryEventUtils";
import { areStringArraysEqual } from "./utils/arrayEqualityUtils";

// Reloading the listing from IndexedDB returns fresh objects even when nothing
// changed. Reusing the previous objects keeps Svelte from re-rendering every
// post. The comparator tables are keyed by every property of the record types,
// so adding a property fails type checking until its comparison is defined
// here; a missed property would otherwise keep showing stale data.

type FieldComparators<T> = {
    [K in keyof Required<T>]: (left: T[K], right: T[K]) => boolean;
};

const same = <T>(left: T, right: T): boolean => left === right;

function isSameRawEvent(left: unknown, right: unknown): boolean {
    if (isSignedNostrEvent(left) && isSignedNostrEvent(right)) {
        return isSameSignedNostrEvent(left, right);
    }
    if (!left || !right || typeof left !== "object" || typeof right !== "object") {
        return left === right;
    }
    // Unsigned objects are not compared deeply; only two empty ones are equal.
    return Object.keys(left).length === 0 && Object.keys(right).length === 0;
}

const MEDIA_COMPARATORS: FieldComparators<PostHistoryMediaRecord> = {
    url: same,
    mimeType: same,
    alt: same,
    blurhash: same,
    dim: same,
    size: same,
    uploadProtocol: same,
};

function isSameMediaList(left: PostHistoryMediaRecord[], right: PostHistoryMediaRecord[]): boolean {
    return left.length === right.length
        && left.every((item, index) => haveSameFields(MEDIA_COMPARATORS, item, right[index]));
}

function isSameTagMatrix(left: string[][], right: string[][]): boolean {
    return left.length === right.length
        && left.every((tag, index) => areStringArraysEqual(tag, right[index]));
}

function isSameVerification(
    left: { status: string; ruleVersion: number } | undefined,
    right: { status: string; ruleVersion: number } | undefined,
): boolean {
    return left?.status === right?.status && left?.ruleVersion === right?.ruleVersion;
}

const REPOST_TARGET_COMPARATORS: FieldComparators<PostHistoryRepostTarget> = {
    rawEvent: (left, right) => isSameSignedNostrEvent(left, right),
    rawEventVerification: isSameVerification,
    relayHints: areStringArraysEqual,
};

const RECORD_COMPARATORS: FieldComparators<PostHistoryRecord> = {
    id: same,
    eventId: same,
    pubkeyHex: same,
    kind: same,
    content: same,
    tags: isSameTagMatrix,
    createdAt: same,
    postedAt: same,
    relayHints: areStringArraysEqual,
    acceptedRelays: areStringArraysEqual,
    fetchedRelays: areStringArraysEqual,
    media: isSameMediaList,
    rawEvent: isSameRawEvent,
    repostTarget: (left, right) => !left || !right
        ? left === right
        : haveSameFields(REPOST_TARGET_COMPARATORS, left, right),
    rawEventVerification: isSameVerification,
    fetchedAt: same,
    lastSeenAt: same,
    channelEventId: same,
    channelRelayHints: areStringArraysEqual,
    deletedAt: same,
    deletionEventId: same,
    updatedAt: same,
    schemaVersion: same,
};

function haveSameFields<T extends object>(
    comparators: FieldComparators<T>,
    left: T,
    right: T,
): boolean {
    for (const key of Object.keys(comparators) as Array<keyof T>) {
        const compare = comparators[key] as (left: T[keyof T], right: T[keyof T]) => boolean;
        if (!compare(left[key], right[key])) {
            return false;
        }
    }
    return true;
}

export function isSamePostHistoryRecord(left: PostHistoryRecord, right: PostHistoryRecord): boolean {
    return left === right || haveSameFields(RECORD_COMPARATORS, left, right);
}

/**
 * Returns `nextPosts`, reusing each record from `previousPosts` whose content
 * is unchanged. Returns `previousPosts` itself when the list is identical in
 * content and order, so callers can skip assigning reactive state.
 */
export function reconcilePostHistoryRecords(
    previousPosts: PostHistoryRecord[],
    nextPosts: PostHistoryRecord[],
): PostHistoryRecord[] {
    if (previousPosts.length === 0) {
        return nextPosts;
    }
    const previousByEventId = new Map<string, { index: number; record: PostHistoryRecord }>();
    previousPosts.forEach((record, index) => previousByEventId.set(record.eventId, { index, record }));

    let isUnchanged = nextPosts.length === previousPosts.length;
    const reconciled = nextPosts.map((nextPost, index) => {
        const previous = previousByEventId.get(nextPost.eventId);
        if (!previous || !isSamePostHistoryRecord(previous.record, nextPost)) {
            isUnchanged = false;
            return nextPost;
        }
        if (previous.index !== index) {
            isUnchanged = false;
        }
        return previous.record;
    });
    return isUnchanged ? previousPosts : reconciled;
}
