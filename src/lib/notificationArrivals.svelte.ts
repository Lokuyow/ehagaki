import type { NotificationRecord } from './storage/notificationRepository';

/**
 * Remembers which notifications are new while the list is open. Opening the list
 * marks everything read at once, so the stored read state cannot tell them apart.
 */
export function createNotificationArrivals(now = Date.now) {
    let owner: string | null = null;
    // Older unread rows are history loaded by "more", or everything saved before a first opening.
    let since = Infinity;
    let unreadIds = $state.raw<ReadonlySet<string>>(new Set());

    function reset() {
        owner = null;
        since = Infinity;
        unreadIds = new Set();
    }

    return {
        isStarted: (value: string) => owner === value,
        /** Fixes the starting point once per opening and account. */
        start(value: string, oldestReadAt: number | null) {
            if (owner === value) return;
            reset();
            owner = value;
            since = oldestReadAt ?? Math.floor(now() / 1000);
        },
        add(eventIds: readonly string[]) {
            if (eventIds.some(id => !unreadIds.has(id))) unreadIds = new Set([...unreadIds, ...eventIds]);
        },
        isNew: (record: Pick<NotificationRecord, 'eventId' | 'createdAt'>) => unreadIds.has(record.eventId) && record.createdAt >= since,
        reset,
    };
}

export type NotificationArrivals = ReturnType<typeof createNotificationArrivals>;
