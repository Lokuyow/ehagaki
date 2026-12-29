import { describe, expect, it } from 'vitest';
import { createNotificationArrivals } from '../../lib/notificationArrivals.svelte';

const item = (eventId: string, createdAt: number) => ({ eventId, createdAt });

describe('notificationArrivals', () => {
    it('counts what was unread as new, except history older than anything read', () => {
        const arrivals = createNotificationArrivals();
        arrivals.start('owner', 100);
        arrivals.add(['received', 'history']);
        expect(arrivals.isNew(item('received', 100))).toBe(true);
        expect(arrivals.isNew(item('history', 99))).toBe(false);
        expect(arrivals.isNew(item('seen', 200))).toBe(false);
    });
    it('treats everything saved before a first opening as seen', () => {
        const arrivals = createNotificationArrivals(() => 500_900);
        arrivals.start('owner', null);
        arrivals.add(['before', 'after']);
        expect(arrivals.isNew(item('before', 499))).toBe(false);
        expect(arrivals.isNew(item('after', 500))).toBe(true);
    });
    it('keeps the starting point while open and forgets it for another account or opening', () => {
        const arrivals = createNotificationArrivals();
        arrivals.start('owner', 100);
        arrivals.add(['received']);
        // Marked read by now, so a second start for the same opening must change nothing.
        arrivals.start('owner', 300);
        expect(arrivals.isNew(item('received', 200))).toBe(true);
        arrivals.start('other', 100);
        expect(arrivals.isNew(item('received', 200))).toBe(false);
        arrivals.add(['received']);
        arrivals.reset();
        expect(arrivals.isStarted('other')).toBe(false);
        expect(arrivals.isNew(item('received', 200))).toBe(false);
    });
});
