import type { PostHistoryChildInteractionRecord } from "./storage/ehagakiDb";
import type { PostHistoryChildInteractionsRepository } from "./storage/postHistoryChildInteractionsRepository";

/**
 * Child-interaction cache access shared by the deletion lifecycle, repair save
 * and thread graph. The bulk methods are optional so existing test doubles
 * that only provide the per-item methods keep working.
 */
export type ChildInteractionCachePurger = Pick<
    PostHistoryChildInteractionsRepository,
    "deleteChildInteractionByEventId"
> & Partial<Pick<
    PostHistoryChildInteractionsRepository,
    "deleteChildInteractionsByEventIds"
>>;

export interface ChildInteractionRecordsLoader {
    getRecords: (parentEventId: string) => Promise<PostHistoryChildInteractionRecord[]>;
    getRecordsForParents?: (parentEventIds: string[]) => Promise<PostHistoryChildInteractionRecord[]>;
}

/** Remove cached child interactions by event id, in one bulk delete when available. */
export async function purgeChildInteractionCache(
    repository: ChildInteractionCachePurger,
    eventIds: Iterable<string>,
): Promise<void> {
    const uniqueIds = Array.from(new Set(Array.from(eventIds).filter((eventId) => !!eventId)));
    if (uniqueIds.length === 0) {
        return;
    }

    if (repository.deleteChildInteractionsByEventIds) {
        await repository.deleteChildInteractionsByEventIds(uniqueIds);
        return;
    }

    for (const eventId of uniqueIds) {
        await repository.deleteChildInteractionByEventId(eventId);
    }
}

/**
 * Load cached child interactions grouped by parent, in one query when the
 * loader supports it. Every requested parent gets an entry (possibly empty).
 */
export async function loadChildInteractionRecordsByParent(
    loader: ChildInteractionRecordsLoader,
    parentEventIds: string[],
): Promise<Map<string, PostHistoryChildInteractionRecord[]>> {
    const recordsByParentEventId = new Map<string, PostHistoryChildInteractionRecord[]>(
        parentEventIds.map((parentEventId) => [parentEventId, []]),
    );

    if (loader.getRecordsForParents) {
        for (const record of await loader.getRecordsForParents(parentEventIds)) {
            recordsByParentEventId.get(record.parentEventId)?.push(record);
        }
        return recordsByParentEventId;
    }

    for (const parentEventId of parentEventIds) {
        recordsByParentEventId.set(parentEventId, await loader.getRecords(parentEventId));
    }
    return recordsByParentEventId;
}
