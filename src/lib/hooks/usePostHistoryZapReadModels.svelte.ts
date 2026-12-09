import { liveQuery } from "dexie";
import type { RxNostr } from "rx-nostr";
import { untrack } from "svelte";
import { buildPostHistoryZapReadModels, type PostHistoryZapReadModel } from "../postHistoryZapReadModel";
import type { PostHistoryChildInteractionRecord } from "../storage/ehagakiDb";
import { postHistoryChildInteractionsRepository } from "../storage/postHistoryChildInteractionsRepository";
import { isZapTargetKind } from "../zap/zapCapability";
import { isDisplayableZapReceipt, zapSignerDirectory } from "../zap/zapSignerDirectory.svelte";

export interface PostHistoryZapReadModelTarget {
    eventId: string;
    pubkeyHex: string;
    kind: number;
}

/**
 * Received-zap totals for the owner's own posts, read live from the saved
 * kind 9735 child interactions. Fetching is done by the related-event checks,
 * the visible-range repair and the inbound sync/realtime services.
 */
export function usePostHistoryZapReadModels(params: {
    getShow: () => boolean;
    getOwnerPubkey: () => string | null | undefined;
    getTargets: () => PostHistoryZapReadModelTarget[];
    getRxNostr?: () => RxNostr | undefined;
    repository?: Pick<typeof postHistoryChildInteractionsRepository, "getZapInteractionsForParents">;
}) {
    const repository = params.repository ?? postHistoryChildInteractionsRepository;
    let records = $state.raw<PostHistoryChildInteractionRecord[]>([]);

    const owner = $derived(params.getShow() ? params.getOwnerPubkey() ?? "" : "");
    const parentKey = $derived.by(() => {
        if (!owner) return "";
        return Array.from(new Set(params.getTargets()
            .filter((target) => target.pubkeyHex === owner && isZapTargetKind(target.kind))
            .map((target) => target.eventId)))
            .sort()
            .join(",");
    });

    $effect(() => {
        const currentOwner = owner;
        if (!currentOwner) return;
        zapSignerDirectory.ensure(currentOwner, { rxNostr: untrack(() => params.getRxNostr?.()) });
    });

    $effect(() => {
        const key = parentKey;
        if (!key) {
            records = [];
            return;
        }
        const parentEventIds = key.split(",");
        let current = true;
        const subscription = liveQuery(() => repository.getZapInteractionsForParents(parentEventIds)).subscribe({
            next: (next) => { if (current) records = next; },
            error: () => { if (current) records = []; },
        });
        return () => {
            current = false;
            subscription.unsubscribe();
        };
    });

    const models = $derived(owner
        ? buildPostHistoryZapReadModels(records, { recipientPubkey: owner, isDisplayable: (event) => isDisplayableZapReceipt(event) })
        : new Map<string, PostHistoryZapReadModel>());

    return {
        getReadModel(eventId: string): PostHistoryZapReadModel | null {
            return models.get(eventId) ?? null;
        },
    };
}
