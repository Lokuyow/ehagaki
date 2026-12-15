import Dexie, { type DBCore, type DBCoreMutateRequest, type Transaction } from "dexie";
import type { EHagakiDB, PostHistoryChildInteractionRecord } from "./ehagakiDb";
import type { StoredEvent } from "./eventStorageModel";

const ZAP_RECEIPT_KIND = 9735;
const MAX_RECENT_MUTATIONS = 256;

export interface ZapInteractionMutationEvent {
    parentEventIds: ReadonlySet<string>;
    zapEventIds: ReadonlySet<string>;
    deletedEventIds: ReadonlySet<string>;
    eventsCleared: boolean;
}

interface PendingZapMutation {
    parentEventIds: Set<string>;
    zapEventIds: Set<string>;
    deletedEventIds: Set<string>;
    eventsCleared: boolean;
}

type ZapMutationListener = (event: ZapInteractionMutationEvent) => void;

const listeners = new Set<ZapMutationListener>();
const pendingByRootTx = new WeakMap<Transaction, PendingZapMutation>();
let mutationSeq = 0;
const recentMutations: Array<{ seq: number; event: ZapInteractionMutationEvent }> = [];

function resolveRootTransaction(tx: Transaction | null | undefined): Transaction | null {
    if (!tx) return null;
    let root = tx;
    while (root.parent) {
        root = root.parent;
    }
    return root;
}

function emitZapMutation(event: ZapInteractionMutationEvent): void {
    mutationSeq += 1;
    recentMutations.push({ seq: mutationSeq, event });
    if (recentMutations.length > MAX_RECENT_MUTATIONS) {
        recentMutations.splice(0, recentMutations.length - MAX_RECENT_MUTATIONS);
    }
    for (const listener of Array.from(listeners)) {
        listener(event);
    }
}

function queueZapMutation(
    tx: Transaction | null | undefined,
    update: {
        parentEventId?: string;
        zapEventId?: string;
        deletedEventId?: string;
        eventsCleared?: boolean;
    },
): void {
    const rootTx = resolveRootTransaction(tx);
    if (!rootTx) {
        emitZapMutation({
            parentEventIds: update.parentEventId ? new Set([update.parentEventId]) : new Set(),
            zapEventIds: update.zapEventId ? new Set([update.zapEventId]) : new Set(),
            deletedEventIds: update.deletedEventId ? new Set([update.deletedEventId]) : new Set(),
            eventsCleared: !!update.eventsCleared,
        });
        return;
    }

    let pending = pendingByRootTx.get(rootTx);
    if (!pending) {
        pending = {
            parentEventIds: new Set(),
            zapEventIds: new Set(),
            deletedEventIds: new Set(),
            eventsCleared: false,
        };
        pendingByRootTx.set(rootTx, pending);
        rootTx.on("complete", () => {
            pendingByRootTx.delete(rootTx);
            if (
                pending!.parentEventIds.size > 0
                || pending!.zapEventIds.size > 0
                || pending!.deletedEventIds.size > 0
                || pending!.eventsCleared
            ) {
                emitZapMutation(pending!);
            }
        });
    }

    if (update.parentEventId) pending.parentEventIds.add(update.parentEventId);
    if (update.zapEventId) pending.zapEventIds.add(update.zapEventId);
    if (update.deletedEventId) pending.deletedEventIds.add(update.deletedEventId);
    if (update.eventsCleared) pending.eventsCleared = true;
}

function handleEventsStoreMutate(req: DBCoreMutateRequest): void {
    const tx = Dexie.currentTransaction;
    if (req.type === "add" || req.type === "put") {
        for (const value of req.values as Array<StoredEvent | undefined>) {
            if (value?.rawEvent?.kind === ZAP_RECEIPT_KIND && value.id) {
                queueZapMutation(tx, { zapEventId: value.id });
            }
        }
    } else if (req.type === "delete") {
        for (const key of req.keys) {
            if (key != null) {
                queueZapMutation(tx, { deletedEventId: String(key) });
            }
        }
    } else if (req.type === "deleteRange") {
        queueZapMutation(tx, { eventsCleared: true });
    }
}

/**
 * Observes kind-9735 mutations across `postHistoryChildInteractions` and
 * `events` without bumping `EHAGAKI_DB_VERSION` or waking subscribers on
 * non-zap (reply / reaction) writes.
 */
export function attachZapInteractionMutationHooks(db: EHagakiDB): void {
    db.postHistoryChildInteractions.hook("creating", (_primKey, obj, transaction) => {
        if (obj?.kind === ZAP_RECEIPT_KIND) {
            queueZapMutation(transaction, {
                parentEventId: obj.parentEventId,
                zapEventId: obj.eventId,
            });
        }
    });

    db.postHistoryChildInteractions.hook("updating", (modifications, _primKey, obj, transaction) => {
        const mod = modifications as Partial<PostHistoryChildInteractionRecord> | undefined;
        if (obj?.kind !== ZAP_RECEIPT_KIND && mod?.kind !== ZAP_RECEIPT_KIND) {
            return;
        }
        queueZapMutation(transaction, {
            parentEventId: obj?.parentEventId,
            zapEventId: obj?.eventId,
        });
        if (mod?.parentEventId && mod.parentEventId !== obj?.parentEventId) {
            queueZapMutation(transaction, { parentEventId: mod.parentEventId });
        }
        if (mod?.eventId && mod.eventId !== obj?.eventId) {
            queueZapMutation(transaction, { zapEventId: mod.eventId });
        }
    });

    db.postHistoryChildInteractions.hook("deleting", (_primKey, obj, transaction) => {
        if (obj?.kind === ZAP_RECEIPT_KIND) {
            queueZapMutation(transaction, {
                parentEventId: obj.parentEventId,
                zapEventId: obj.eventId,
            });
        }
    });

    db.use({
        stack: "dbcore",
        name: "ZapInteractionEventsObserver",
        level: 1,
        create: (downCore: DBCore) => ({
            ...downCore,
            table: (tableName: string) => {
                const downTable = downCore.table(tableName);
                if (tableName !== "events") {
                    return downTable;
                }
                return {
                    ...downTable,
                    mutate: (req: DBCoreMutateRequest) => {
                        handleEventsStoreMutate(req);
                        return downTable.mutate(req);
                    },
                };
            },
        }),
    });
}

export function subscribeZapInteractionMutations(listener: ZapMutationListener): () => void {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

export function getZapMutationSeq(): number {
    return mutationSeq;
}

export function getZapMutationsSince(sinceSeq: number): {
    overflow: boolean;
    mutations: ZapInteractionMutationEvent[];
} {
    if (sinceSeq >= mutationSeq) {
        return { overflow: false, mutations: [] };
    }
    const oldestRetainedSeq = recentMutations[0]?.seq ?? mutationSeq + 1;
    const overflow = recentMutations.length >= MAX_RECENT_MUTATIONS && sinceSeq < oldestRetainedSeq - 1;
    const mutations = recentMutations
        .filter((entry) => entry.seq > sinceSeq)
        .map((entry) => entry.event);
    return { overflow, mutations };
}
