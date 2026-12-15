import type { RxNostr } from "rx-nostr";
import { untrack } from "svelte";
import { buildPostHistoryZapReadModels, type PostHistoryZapReadModel } from "../postHistoryZapReadModel";
import type { PostHistoryChildInteractionRecord } from "../storage/ehagakiDb";
import { postHistoryChildInteractionsRepository } from "../storage/postHistoryChildInteractionsRepository";
import { subscribeZapInteractionMutations, type ZapInteractionMutation } from "../storage/zapInteractionMutations";
import { isZapTargetKind } from "../zap/zapCapability";
import { isDisplayableZapReceipt, zapSignerDirectory } from "../zap/zapSignerDirectory.svelte";

export interface PostHistoryZapReadModelTarget {
    eventId: string;
    pubkeyHex: string;
    kind: number;
}

interface PendingRead {
    /** Set when a zap write may have landed after the read started. */
    stale: boolean;
}

function groupByParent(records: PostHistoryChildInteractionRecord[]): Map<string, PostHistoryChildInteractionRecord[]> {
    const grouped = new Map<string, PostHistoryChildInteractionRecord[]>();
    for (const record of records) {
        const list = grouped.get(record.parentEventId);
        if (list) list.push(record);
        else grouped.set(record.parentEventId, [record]);
    }
    return grouped;
}

/**
 * Received-zap totals for the owner's own posts, read from the saved kind 9735
 * child interactions. Each post is read when it first appears in the targets
 * and again only when a kind 9735 write touches it (see
 * `zapInteractionMutations`), so reply and reaction writes cost nothing.
 * Models of unchanged posts keep their object identity. Fetching is done by
 * the related-event checks, the visible-range repair and the inbound
 * sync/realtime services.
 */
export function usePostHistoryZapReadModels(params: {
    getShow: () => boolean;
    getOwnerPubkey: () => string | null | undefined;
    getTargets: () => PostHistoryZapReadModelTarget[];
    getRxNostr?: () => RxNostr | undefined;
    repository?: Pick<typeof postHistoryChildInteractionsRepository, "getZapInteractionsForParents">;
}) {
    const repository = params.repository ?? postHistoryChildInteractionsRepository;

    // Plain (non-reactive) cache of the loaded receipts. `recordsVersion`
    // tells `models` that it changed.
    /** Bumped on owner change, hide and destroy; drops reads still in flight. */
    let generation = 0;
    let trackedOwner = "";
    const trackedParentIds = new Set<string>();
    /** Latest read per parent; an older read's result for it is dropped. */
    const readSeqByParent = new Map<string, number>();
    let lastReadSeq = 0;
    const pendingReads = new Set<PendingRead>();
    const recordsByParent = new Map<string, PostHistoryChildInteractionRecord[]>();
    const parentByZapEventId = new Map<string, string>();
    let previousModels = new Map<string, PostHistoryZapReadModel>();
    let recordsOwner = $state("");
    let recordsVersion = $state(0);

    const owner = $derived(params.getShow() ? params.getOwnerPubkey() ?? "" : "");
    const parentKey = $derived.by(() => {
        if (!owner) return "";
        return Array.from(new Set(params.getTargets()
            .filter((target) => target.pubkeyHex === owner && isZapTargetKind(target.kind) && !!target.eventId)
            .map((target) => target.eventId)))
            .sort()
            .join(",");
    });
    const hasTargets = $derived(parentKey !== "");

    /** Returns whether the cache changed. */
    function setParentRecords(parentId: string, next: PostHistoryChildInteractionRecord[]): boolean {
        const previous = recordsByParent.get(parentId);
        for (const record of previous ?? []) parentByZapEventId.delete(record.eventId);
        if (next.length === 0) {
            recordsByParent.delete(parentId);
            return !!previous;
        }
        recordsByParent.set(parentId, next);
        for (const record of next) parentByZapEventId.set(record.eventId, parentId);
        return true;
    }

    function resetCache(nextOwner: string): void {
        generation += 1;
        trackedOwner = nextOwner;
        trackedParentIds.clear();
        readSeqByParent.clear();
        const hadRecords = recordsByParent.size > 0;
        recordsByParent.clear();
        parentByZapEventId.clear();
        if (hadRecords || recordsOwner !== nextOwner) {
            recordsOwner = nextOwner;
            recordsVersion += 1;
        }
    }

    async function readParents(parentIds: string[]): Promise<void> {
        const readGeneration = generation;
        const seq = ++lastReadSeq;
        for (const parentId of parentIds) readSeqByParent.set(parentId, seq);
        const pending: PendingRead = { stale: false };
        pendingReads.add(pending);
        let fetched: PostHistoryChildInteractionRecord[] | null;
        try {
            fetched = await repository.getZapInteractionsForParents(parentIds);
        } catch {
            fetched = null;
        } finally {
            pendingReads.delete(pending);
        }
        if (readGeneration !== generation) return;

        const current = parentIds.filter((parentId) => trackedParentIds.has(parentId) && readSeqByParent.get(parentId) === seq);
        if (current.length === 0) return;
        // A failed read shows no totals for its posts, as the liveQuery did.
        const grouped = groupByParent(fetched ?? []);
        let changed = false;
        for (const parentId of current) {
            if (setParentRecords(parentId, grouped.get(parentId) ?? [])) changed = true;
        }
        if (changed) recordsVersion += 1;
        if (pending.stale && fetched) void readParents(current);
    }

    function onZapMutation(mutation: ZapInteractionMutation): void {
        // A deleted row or body, or a cleared table, cannot be matched to a
        // post whose receipts are still being read, so such reads run again.
        if (mutation.cleared || mutation.eventIds.size > 0) {
            for (const pending of pendingReads) pending.stale = true;
        }
        const affected = new Set<string>();
        if (mutation.cleared) {
            for (const parentId of recordsByParent.keys()) affected.add(parentId);
        }
        for (const parentId of mutation.parentEventIds) {
            if (trackedParentIds.has(parentId)) affected.add(parentId);
        }
        for (const eventId of mutation.eventIds) {
            const parentId = parentByZapEventId.get(eventId);
            if (parentId) affected.add(parentId);
        }
        if (affected.size > 0) void readParents(Array.from(affected));
    }

    $effect(() => {
        const currentOwner = owner;
        if (!currentOwner) return;
        zapSignerDirectory.ensure(currentOwner, { rxNostr: untrack(() => params.getRxNostr?.()) });
    });

    // Reads the posts that appeared and forgets the ones that went away.
    $effect(() => {
        const currentOwner = owner;
        const key = parentKey;
        untrack(() => {
            if (!key) {
                resetCache("");
                return;
            }
            if (currentOwner !== trackedOwner) resetCache(currentOwner);

            const nextIds = new Set(key.split(","));
            let removed = false;
            for (const parentId of Array.from(trackedParentIds)) {
                if (nextIds.has(parentId)) continue;
                trackedParentIds.delete(parentId);
                readSeqByParent.delete(parentId);
                if (setParentRecords(parentId, [])) removed = true;
            }
            if (removed) recordsVersion += 1;

            const addedIds = Array.from(nextIds).filter((parentId) => !trackedParentIds.has(parentId));
            for (const parentId of addedIds) trackedParentIds.add(parentId);
            if (addedIds.length > 0) void readParents(addedIds);
        });
    });

    $effect(() => {
        if (!hasTargets) return;
        return subscribeZapInteractionMutations(onZapMutation);
    });

    $effect(() => () => {
        generation += 1;
    });

    const models = $derived.by(() => {
        const currentOwner = owner;
        void recordsVersion;
        if (!currentOwner || recordsOwner !== currentOwner || recordsByParent.size === 0) {
            if (previousModels.size > 0) previousModels = new Map();
            return previousModels;
        }
        // Remembering the last result lets unchanged posts keep their model object.
        previousModels = buildPostHistoryZapReadModels(Array.from(recordsByParent.values()).flat(), {
            recipientPubkey: currentOwner,
            isDisplayable: (event) => isDisplayableZapReceipt(event),
            previousModels,
        });
        return previousModels;
    });

    return {
        getReadModel(eventId: string): PostHistoryZapReadModel | null {
            return models.get(eventId) ?? null;
        },
    };
}
