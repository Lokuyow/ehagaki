import type { PostHistoryChildInteractionRecord } from "./storage/ehagakiDb";
import type { NostrEvent } from "./types";
import { parseZapReceipt } from "./zap/zapReceipt";

export interface PostHistoryZapItem {
    event: NostrEvent;
    senderPubkey: string;
    amountMsat: number;
    comment: string;
    createdAt: number;
}

export interface PostHistoryZapReadModel {
    totalMsat: number;
    count: number;
    /** Newest first. */
    items: PostHistoryZapItem[];
}

function recordEvent(record: PostHistoryChildInteractionRecord): NostrEvent | null {
    const raw = record.rawEvent as Partial<NostrEvent> | null | undefined;
    if (!raw || typeof raw !== "object" || raw.id !== record.eventId) return null;
    return raw as NostrEvent;
}

/**
 * Received zaps per parent post. A receipt counts once (by event id), only when
 * its embedded zap request is valid, it pays the parent post's author and it was
 * not sent by that author. `isDisplayable` drops receipts known to be signed by
 * someone other than the recipient's LNURL service.
 */
export function buildPostHistoryZapReadModels(
    records: PostHistoryChildInteractionRecord[],
    options: {
        recipientPubkey: string;
        isDisplayable?: (event: NostrEvent) => boolean;
    },
): Map<string, PostHistoryZapReadModel> {
    const seen = new Set<string>();
    const models = new Map<string, PostHistoryZapReadModel>();
    for (const record of records) {
        if (seen.has(record.eventId)) continue;
        const event = recordEvent(record);
        const parsed = event ? parseZapReceipt(event) : null;
        if (!event || !parsed) continue;
        if (parsed.targetEventId !== record.parentEventId) continue;
        if (parsed.recipientPubkey !== options.recipientPubkey) continue;
        if (parsed.senderPubkey === options.recipientPubkey) continue;
        if (options.isDisplayable && !options.isDisplayable(event)) continue;
        seen.add(record.eventId);
        const model = models.get(record.parentEventId) ?? { totalMsat: 0, count: 0, items: [] };
        model.totalMsat += parsed.amountMsat;
        model.count += 1;
        model.items.push({
            event,
            senderPubkey: parsed.senderPubkey,
            amountMsat: parsed.amountMsat,
            comment: parsed.comment,
            createdAt: event.created_at,
        });
        models.set(record.parentEventId, model);
    }
    for (const model of models.values()) {
        model.items.sort((left, right) => right.createdAt - left.createdAt || left.event.id.localeCompare(right.event.id));
    }
    return models;
}
