import type { RxNostr } from "rx-nostr";
import { untrack } from "svelte";
import { buildPostHistoryZapReadModels, type PostHistoryZapReadModel } from "../postHistoryZapReadModel";
import type { PostHistoryChildInteractionRecord } from "../storage/ehagakiDb";
import { postHistoryChildInteractionsRepository } from "../storage/postHistoryChildInteractionsRepository";
import {
    getZapMutationsSince,
    getZapMutationSeq,
    subscribeZapInteractionMutations,
    type ZapInteractionMutationEvent,
} from "../storage/zapInteractionMutations";
import { isZapTargetKind } from "../zap/zapCapability";
import { isDisplayableZapReceipt, zapSignerDirectory } from "../zap/zapSignerDirectory.svelte";

export interface PostHistoryZapReadModelTarget {
    eventId: string;
    pubkeyHex: string;
    kind: number;
}

/**
 * Received-zap totals for the owner's own posts, read incrementally from the
 * saved kind 9735 child interactions and refreshed only when kind 9735 data
 * changes. Fetching is done by the related-event checks, the visible-range
 * repair and the inbound sync/realtime services.
 */
export function usePostHistoryZapReadModels(params: {
    getShow: () => boolean;
    getOwnerPubkey: () => string | null | undefined;
    getTargets: () => PostHistoryZapReadModelTarget[];
    getRxNostr?: () => RxNostr | undefined;
    repository?: Pick<typeof postHistoryChildInteractionsRepository, "getZapInteractionsForParents">;
}) {
    const repository = params.repository ?? postHistoryChildInteractionsRepository;

    let sessionGeneration = 0;
    let activeOwner = "";
    const activeParentIds = new Set<string>();
    const requestedParentIds = new Set<string>();
    const latestSeqByParent = new Map<string, number>();
    let nextSeq = 0;
    const recordsByParent = new Map<string, PostHistoryChildInteractionRecord[]>();
    const zapEventToParentId = new Map<string, string>();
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
    const hasActiveTargets = $derived(Boolean(owner && parentKey));

    function resetSession(nextOwner: string): void {
        sessionGeneration += 1;
        activeOwner = nextOwner;
        activeParentIds.clear();
        requestedParentIds.clear();
        latestSeqByParent.clear();
        const hadRecords = recordsByParent.size > 0;
        recordsByParent.clear();
        zapEventToParentId.clear();
        if (hadRecords || recordsOwner !== nextOwner) {
            recordsOwner = nextOwner;
            recordsVersion += 1;
        }
    }

    function collectAffectedParents(
        mutations: readonly ZapInteractionMutationEvent[],
        candidateParentIds: ReadonlySet<string>,
    ): string[] {
        const affected = new Set<string>();
        for (const mutation of mutations) {
            if (mutation.eventsCleared) {
                for (const parentId of recordsByParent.keys()) {
                    if (candidateParentIds.has(parentId)) {
                        affected.add(parentId);
                    }
                }
                continue;
            }
            for (const parentId of mutation.parentEventIds) {
                if (candidateParentIds.has(parentId)) {
                    affected.add(parentId);
                }
            }
            for (const eventId of mutation.zapEventIds) {
                const parentId = zapEventToParentId.get(eventId);
                if (parentId && candidateParentIds.has(parentId)) {
                    affected.add(parentId);
                }
            }
            for (const eventId of mutation.deletedEventIds) {
                const parentId = zapEventToParentId.get(eventId);
                if (parentId && candidateParentIds.has(parentId)) {
                    affected.add(parentId);
                }
            }
        }
        return Array.from(affected);
    }

    async function fetchParents(parentIds: string[], sessionGen: number): Promise<void> {
        if (parentIds.length === 0 || sessionGen !== sessionGeneration) return;
        const seq = ++nextSeq;
        for (const parentId of parentIds) {
            latestSeqByParent.set(parentId, seq);
        }
        const startMutationSeq = getZapMutationSeq();
        let fetched: PostHistoryChildInteractionRecord[];
        try {
            fetched = await repository.getZapInteractionsForParents(parentIds);
        } catch {
            if (sessionGen !== sessionGeneration) return;
            const hadAny = recordsByParent.size > 0;
            recordsByParent.clear();
            zapEventToParentId.clear();
            if (hadAny) {
                recordsVersion += 1;
            }
            return;
        }
        if (sessionGen !== sessionGeneration) return;

        const requestedSet = new Set(parentIds);
        const grouped = new Map<string, PostHistoryChildInteractionRecord[]>();
        for (const record of fetched) {
            if (!requestedSet.has(record.parentEventId)) continue;
            let list = grouped.get(record.parentEventId);
            if (!list) {
                list = [];
                grouped.set(record.parentEventId, list);
            }
            list.push(record);
        }

        let changed = false;
        const appliedParentIds: string[] = [];
        for (const parentId of parentIds) {
            if (!activeParentIds.has(parentId) || latestSeqByParent.get(parentId) !== seq) {
                continue;
            }
            appliedParentIds.push(parentId);
            const prevList = recordsByParent.get(parentId);
            const nextList = grouped.get(parentId) ?? [];
            if (prevList) {
                for (const prev of prevList) {
                    zapEventToParentId.delete(prev.eventId);
                }
            }
            if (nextList.length > 0) {
                recordsByParent.set(parentId, nextList);
                for (const next of nextList) {
                    zapEventToParentId.set(next.eventId, parentId);
                }
                changed = true;
            } else if (prevList) {
                recordsByParent.delete(parentId);
                changed = true;
            }
        }

        if (changed) {
            recordsVersion += 1;
        }

        if (appliedParentIds.length > 0) {
            const { overflow, mutations } = getZapMutationsSince(startMutationSeq);
            if (overflow) {
                void fetchParents(appliedParentIds, sessionGen);
            } else if (mutations.length > 0) {
                const appliedSet = new Set(appliedParentIds);
                const dirtyIds = collectAffectedParents(mutations, appliedSet);
                if (dirtyIds.length > 0) {
                    void fetchParents(dirtyIds, sessionGen);
                }
            }
        }
    }

    $effect(() => {
        const currentOwner = owner;
        if (!currentOwner) return;
        zapSignerDirectory.ensure(currentOwner, { rxNostr: untrack(() => params.getRxNostr?.()) });
    });

    $effect(() => {
        const currentOwner = owner;
        const key = parentKey;
        if (!currentOwner || !key) {
            resetSession("");
            return;
        }
        if (currentOwner !== activeOwner) {
            resetSession(currentOwner);
        }

        const nextIds = key.split(",");
        const nextSet = new Set(nextIds);
        let pruned = false;
        for (const parentId of Array.from(activeParentIds)) {
            if (!nextSet.has(parentId)) {
                activeParentIds.delete(parentId);
                requestedParentIds.delete(parentId);
                latestSeqByParent.delete(parentId);
                const prevList = recordsByParent.get(parentId);
                if (prevList) {
                    for (const prev of prevList) {
                        zapEventToParentId.delete(prev.eventId);
                    }
                    recordsByParent.delete(parentId);
                    pruned = true;
                }
            }
        }
        if (pruned) {
            recordsVersion += 1;
        }

        const addedIds: string[] = [];
        for (const parentId of nextIds) {
            activeParentIds.add(parentId);
            if (!requestedParentIds.has(parentId)) {
                requestedParentIds.add(parentId);
                addedIds.push(parentId);
            }
        }
        if (addedIds.length > 0) {
            void fetchParents(addedIds, sessionGeneration);
        }
    });

    $effect(() => {
        if (!hasActiveTargets) return;
        return subscribeZapInteractionMutations((mutation) => {
            const affectedIds = collectAffectedParents([mutation], activeParentIds);
            if (affectedIds.length > 0) {
                void fetchParents(affectedIds, sessionGeneration);
            }
        });
    });

    $effect(() => () => {
        sessionGeneration += 1;
    });

    const models = $derived.by(() => {
        const currentOwner = owner;
        const version = recordsVersion;
        void version;
        if (!currentOwner || recordsOwner !== currentOwner) {
            previousModels = new Map();
            return previousModels;
        }
        if (recordsByParent.size === 0) {
            if (previousModels.size > 0) {
                previousModels = new Map();
            }
            return previousModels;
        }
        const flatRecords: PostHistoryChildInteractionRecord[] = [];
        for (const parentRecords of recordsByParent.values()) {
            for (const record of parentRecords) {
                flatRecords.push(record);
            }
        }
        const nextModels = buildPostHistoryZapReadModels(flatRecords, {
            recipientPubkey: currentOwner,
            isDisplayable: (event) => isDisplayableZapReceipt(event),
            previousModels,
        });
        previousModels = nextModels;
        return nextModels;
    });

    return {
        getReadModel(eventId: string): PostHistoryZapReadModel | null {
            return models.get(eventId) ?? null;
        },
    };
}
