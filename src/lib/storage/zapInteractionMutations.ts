import Dexie, { type DBCore, type DBCoreMutateRequest, type Transaction } from "dexie";
import type { EHagakiDB } from "./ehagakiDb";

const ZAP_RECEIPT_KIND = 9735;
const CHILD_INTERACTIONS_TABLE = "postHistoryChildInteractions";
const EVENTS_TABLE = "events";

/**
 * Zap-related writes of one committed transaction.
 *
 * - `parentEventIds`: parents that received a saved kind 9735 row.
 * - `eventIds`: ids whose stored zap data may have changed (a saved kind 9735
 *   body, or any deleted child row / event body). Subscribers resolve them
 *   against the receipts they have loaded.
 * - `cleared`: a range delete on either table; every loaded receipt may be gone.
 */
export interface ZapInteractionMutation {
    parentEventIds: ReadonlySet<string>;
    eventIds: ReadonlySet<string>;
    cleared: boolean;
}

interface PendingZapMutation {
    parentEventIds: Set<string>;
    eventIds: Set<string>;
    cleared: boolean;
}

type ZapMutationListener = (mutation: ZapInteractionMutation) => void;

const listeners = new Set<ZapMutationListener>();
const pendingByRootTransaction = new WeakMap<Transaction, PendingZapMutation>();

function emptyMutation(): PendingZapMutation {
    return { parentEventIds: new Set(), eventIds: new Set(), cleared: false };
}

function isEmpty(mutation: PendingZapMutation): boolean {
    return mutation.parentEventIds.size === 0 && mutation.eventIds.size === 0 && !mutation.cleared;
}

function emit(mutation: ZapInteractionMutation): void {
    for (const listener of Array.from(listeners)) {
        listener(mutation);
    }
}

function rootTransaction(transaction: Transaction | null | undefined): Transaction | null {
    let root = transaction ?? null;
    while (root?.parent) root = root.parent;
    return root;
}

/**
 * Collects the writes of the current transaction and emits them once it
 * commits, so aborted writes are never announced. Writes outside a Dexie
 * transaction are emitted once the write itself succeeds.
 */
function pendingMutationForCurrentTransaction(): { mutation: PendingZapMutation; flush?: () => void } {
    const root = rootTransaction(Dexie.currentTransaction);
    if (!root) {
        const mutation = emptyMutation();
        return { mutation, flush: () => { if (!isEmpty(mutation)) emit(mutation); } };
    }
    let mutation = pendingByRootTransaction.get(root);
    if (!mutation) {
        const created = emptyMutation();
        mutation = created;
        pendingByRootTransaction.set(root, created);
        root.on("complete", () => {
            pendingByRootTransaction.delete(root);
            if (!isEmpty(created)) emit(created);
        });
    }
    return { mutation };
}

function recordMutation(tableName: string, request: DBCoreMutateRequest): (() => void) | undefined {
    const { mutation, flush } = pendingMutationForCurrentTransaction();
    if (request.type === "add" || request.type === "put") {
        for (const value of request.values) {
            if (tableName === CHILD_INTERACTIONS_TABLE) {
                if (value?.kind !== ZAP_RECEIPT_KIND) continue;
                if (value.parentEventId) mutation.parentEventIds.add(value.parentEventId);
                if (value.eventId) mutation.eventIds.add(value.eventId);
            } else if (value?.rawEvent?.kind === ZAP_RECEIPT_KIND && value.id) {
                mutation.eventIds.add(value.id);
            }
        }
    } else if (request.type === "delete") {
        // The deleted rows are not read back (that would cost every reply and
        // reaction delete a read); subscribers match the ids they know.
        for (const key of request.keys) {
            if (key != null) mutation.eventIds.add(String(key));
        }
    } else if (request.type === "deleteRange") {
        mutation.cleared = true;
    }
    return flush;
}

/**
 * Announces kind 9735 writes to `postHistoryChildInteractions` and `events`
 * without a schema change and without waking subscribers on reply or
 * reaction writes, which a `liveQuery` over the `parentEventId` index does.
 *
 * Only writes made through this JavaScript context are seen: unlike
 * `liveQuery`, writes from another tab are not announced.
 */
export function attachZapInteractionMutationHooks(db: EHagakiDB): void {
    db.use({
        stack: "dbcore",
        name: "ZapInteractionMutationObserver",
        level: 1,
        create: (downCore: DBCore) => ({
            ...downCore,
            table: (tableName: string) => {
                const downTable = downCore.table(tableName);
                if (tableName !== CHILD_INTERACTIONS_TABLE && tableName !== EVENTS_TABLE) {
                    return downTable;
                }
                return {
                    ...downTable,
                    mutate: (request: DBCoreMutateRequest) => {
                        const flush = recordMutation(tableName, request);
                        const result = downTable.mutate(request);
                        return flush ? result.then((response) => { flush(); return response; }) : result;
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
