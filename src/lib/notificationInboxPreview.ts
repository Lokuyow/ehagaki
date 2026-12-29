import { liveQuery } from 'dexie';
import { groupNotifications, notificationGroupSources, notificationTargetReference, reuseNotificationRecords } from './notificationGrouping';
import { profileMetadataCache } from './profileMetadataCache.svelte';
import { verifyRelatedEvent } from './relatedEventVerification';
import { ehagakiDb } from './storage/ehagakiDb';
import { notificationRepository, type NotificationRecord } from './storage/notificationRepository';
import { postHistoryDeletionRequestsRepository } from './storage/postHistoryDeletionRequestsRepository';
import type { NostrEvent } from './types';
import { resolveEventDisplayAuthorPubkey } from './zap/zapReceipt';

export const NOTIFICATION_PAGE_SIZE = 100;
/** Cards mounted before the first scroll, which are the ones worth preparing. */
export const NOTIFICATION_INITIAL_CARDS = 10;

export interface NotificationPreviewTarget { event: NostrEvent; relayUrls: string[] }
export interface NotificationInboxPreview {
    ownerPubkeyHex: string;
    /** One more than a page when older notifications are saved, like the dialog's own read. */
    records: NotificationRecord[];
    targets: ReadonlyMap<string, NotificationPreviewTarget>;
    /** Kept apart from the records, which are reused across read-state writes. */
    unreadIds: string[];
    oldestReadAt: number | null;
}
interface PreviewRead { records: NotificationRecord[]; targets: NotificationPreviewTarget[]; oldestReadAt: number | null }

function firstCardGroups(records: NotificationRecord[], oldestReadAt: number | null) {
    return groupNotifications(records, () => null, record => !!record.unread && oldestReadAt !== null && record.createdAt >= oldestReadAt)
        .slice(0, NOTIFICATION_INITIAL_CARDS);
}

async function readPreview(owner: string): Promise<PreviewRead> {
    const [records, oldestReadAt] = await Promise.all([
        notificationRepository.list(owner, NOTIFICATION_PAGE_SIZE + 1), notificationRepository.oldestReadAt(owner)]);
    const ids = [...new Set(firstCardGroups(records, oldestReadAt).flatMap(group => {
        const reference = notificationTargetReference(group.record);
        return reference ? [reference.eventId] : [];
    }))];
    if (!ids.length) return { records, targets: [], oldestReadAt };
    const saved = (await ehagakiDb.events.bulkGet(ids)).flatMap(row => row && row.deletedAt === undefined ? [row] : []);
    const deleted = await postHistoryDeletionRequestsRepository.getDeletedTargets(saved.map(row => ({
        targetAuthorPubkey: row.rawEvent.pubkey, targetEventId: row.id })));
    return { records, oldestReadAt, targets: saved.filter(row => !deleted.get(row.rawEvent.pubkey)?.has(row.id))
        .map(row => ({ event: row.rawEvent, relayUrls: row.relayUrls })) };
}

/**
 * Keeps the first notification page in memory while the app is running. IndexedDB
 * reads wait behind every queued write to the shared events store, which post
 * history can keep busy for seconds, so the dialog must not need one to open.
 */
export function createNotificationInboxPreview(read: (owner: string) => Promise<PreviewRead> = readPreview) {
    let current: NotificationInboxPreview | null = null;

    async function publish(owner: string, value: PreviewRead, isActive: () => boolean) {
        const previous = current;
        const known = new Map<string, NotificationPreviewTarget>();
        const added: NotificationPreviewTarget[] = [];
        for (const target of value.targets) {
            const old = previous?.targets.get(target.event.id);
            if (old) known.set(target.event.id, { event: old.event, relayUrls: target.relayUrls });
            else added.push(target);
        }
        current = { ownerPubkeyHex: owner, targets: known, oldestReadAt: value.oldestReadAt,
            unreadIds: value.records.flatMap(record => record.unread ? [record.eventId] : []),
            records: reuseNotificationRecords(previous?.records ?? [], value.records) };
        const published = current;
        // Checking a signature takes milliseconds on a phone, so only one runs per task.
        for (const target of added) {
            await new Promise(resolve => setTimeout(resolve));
            if (!isActive() || current !== published) return;
            const verified = verifyRelatedEvent(target.event);
            if (verified) known.set(verified.event.id, { event: verified.event, relayUrls: target.relayUrls });
        }
        const authors = [...firstCardGroups(value.records, value.oldestReadAt).flatMap(group =>
            [group.record, ...notificationGroupSources(group)].map(record => record.event)),
        ...[...known.values()].map(target => target.event)].flatMap(event => resolveEventDisplayAuthorPubkey(event) ?? []);
        // Warms the in-memory profiles only; the dialog refreshes stale ones itself.
        await profileMetadataCache.getCachedProfiles(authors);
    }

    return {
        get(owner: string | null | undefined): NotificationInboxPreview | null {
            // An empty page is left to the dialog's own read, which alone may report an empty inbox.
            return owner && current?.ownerPubkeyHex === owner && current.records.length ? current : null;
        },
        watch(owner: string): () => void {
            let active = true, version = 0;
            const subscription = liveQuery(async () => {
                const value = await read(owner);
                // liveQuery drops results that a write overlapped, but each one is still newer
                // than the preview. The timer leaves Dexie's observation zone.
                const readVersion = ++version;
                setTimeout(() => {
                    if (active && readVersion === version) void publish(owner, value, () => active).catch(() => undefined);
                });
            }).subscribe({ error: () => { /* The dialog reads by itself and offers retry. */ } });
            return () => {
                active = false;
                subscription.unsubscribe();
                if (current?.ownerPubkeyHex === owner) current = null;
            };
        },
    };
}

export const notificationInboxPreview = createNotificationInboxPreview();
