import { ehagakiDb, type EHagakiDB } from './ehagakiDb';
import type { NostrEvent } from '../types';
import { isNotificationEvent } from '../notification';
import { verifyRelatedEvent } from '../relatedEventVerification';
import { RelayConfigUtils } from '../relayConfigUtils';
import { eventRecords } from './eventRepository';

export interface NotificationRecord {
    id: string;
    ownerPubkeyHex: string;
    eventId: string;
    createdAt: number;
    event: NostrEvent;
    relayUrls: string[];
    receivedAt: number;
    unread: 0 | 1;
}
export interface NotificationSyncState {
    id: string;
    ownerPubkeyHex: string;
    recentSince: number;
    olderUntil: number;
    exhausted: boolean;
    updatedAt: number;
    pendingUntil?: number | null;
    pendingSince?: number;
    pendingThrough?: number;
}

export class NotificationRepository {
    constructor(private db: EHagakiDB = ehagakiDb, private now = Date.now) {}

    async upsert(owner: string, items: Array<{ event: NostrEvent; relayUrls?: string[] }>, isActive = () => true) {
        const verified = items.filter(item => isNotificationEvent(item.event, owner))
            .flatMap(item => {
                const result = verifyRelatedEvent(item.event);
                return result ? [{ ...item, event: result.event }] : [];
            });
        if (!verified.length || !isActive()) return;
        // A replayed event in the same batch merges its relays into one row.
        const unique = new Map<string, { event: NostrEvent; relayUrls: string[] }>();
        for (const item of verified) {
            const previous = unique.get(item.event.id);
            unique.set(item.event.id, { event: previous?.event ?? item.event,
                relayUrls: [...(previous?.relayUrls ?? []), ...(item.relayUrls ?? [])] });
        }
        const rows = [...unique.values()];
        await this.db.transaction('rw', this.db.events, this.db.notifications, async tx => {
            if (!isActive()) { tx.abort(); return; }
            const ids = rows.map(item => `${owner}:${item.event.id}`);
            const previous = await this.db.notifications.bulkGet(ids);
            if (!isActive()) { tx.abort(); return; }
            const now = this.now();
            await eventRecords(this.db, 'notifications').bulkPut(rows.map((item, index) => ({ id: ids[index],
                ownerPubkeyHex: owner, eventId: item.event.id, createdAt: item.event.created_at, event: item.event,
                relayUrls: RelayConfigUtils.sanitizeExternalRelayUrls(item.relayUrls),
                receivedAt: previous[index]?.receivedAt ?? now, unread: previous[index]?.unread ?? 1 })));
            if (!isActive()) tx.abort();
        });
    }

    list(owner: string, limit = 100): Promise<NotificationRecord[]> {
        return this.db.notifications.where('[ownerPubkeyHex+createdAt+eventId]')
            .between([owner, -Infinity, ''], [owner, Infinity, '\uffff']).reverse().limit(limit).toArray()
            .then(rows => eventRecords(this.db, 'notifications').hydrate(rows))
            .then(rows => rows.filter(row => row.event && isNotificationEvent(row.event, owner)));
    }
    async requiredLimitForEvent(owner: string, eventId: string): Promise<number | null> {
        const record = await this.db.notifications.get(`${owner}:${eventId}`);
        if (!record) return null;
        return this.db.notifications.where('[ownerPubkeyHex+createdAt+eventId]')
            .between([owner, record.createdAt, eventId], [owner, Infinity, '\uffff'], true, true).count();
    }
    async hasUnread(owner: string) {
        return !!await this.db.notifications.where('[ownerPubkeyHex+unread]').equals([owner, 1]).first();
    }
    async unreadEventIds(owner: string): Promise<string[]> {
        const keys = await this.db.notifications.where('[ownerPubkeyHex+unread]').equals([owner, 1]).primaryKeys();
        return keys.map(id => id.slice(owner.length + 1));
    }
    /** Notifications older than this were fetched as history, not received since the list was last opened. */
    async oldestReadAt(owner: string): Promise<number | null> {
        // Without this, an inbox never opened would be scanned to its end on every read.
        if (!await this.db.notifications.where('[ownerPubkeyHex+unread]').equals([owner, 0]).first()) return null;
        const record = await this.db.notifications.where('[ownerPubkeyHex+createdAt+eventId]')
            .between([owner, -Infinity, ''], [owner, Infinity, '\uffff']).filter(row => !row.unread).first();
        return record?.createdAt ?? null;
    }
    async markRead(owner: string, eventIds: string[], isActive = () => true) {
        await this.db.transaction('rw', this.db.notifications, async () => {
            if (!isActive()) return;
            await this.db.notifications.where('id').anyOf(eventIds.map(id => `${owner}:${id}`))
                .modify({ unread: 0 });
        });
    }
    getSyncState(id: string) { return this.db.notificationSyncState.get(id); }
    async updateSyncState(id: string, update: (previous: NotificationSyncState | undefined) => NotificationSyncState,
        isActive = () => true) {
        return this.db.transaction('rw', this.db.notificationSyncState, async () => {
            const previous = await this.db.notificationSyncState.get(id);
            if (!isActive()) return previous;
            const next = update(previous);
            await this.db.notificationSyncState.put(next);
            return next;
        });
    }
}
export const notificationRepository = new NotificationRepository();
