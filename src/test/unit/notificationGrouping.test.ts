import { describe, expect, it } from 'vitest';
import { groupNotifications, notificationCardParts, notificationGroupSourceIds, NOTIFICATION_RECENT_ROWS, notificationTargetReference, reuseNotificationRecords, shareNotificationGroups } from '../../lib/notificationGrouping';
import type { NotificationRecord } from '../../lib/storage/notificationRepository';
import type { NostrEvent } from '../../lib/types';

const targetId = 'a'.repeat(64), owner = 'b'.repeat(64), author = 'c'.repeat(64);
const target: NostrEvent = { id: targetId, pubkey: owner, kind: 1, content: 'target', tags: [], created_at: 1, sig: 'd'.repeat(128) };
function record(id: string, kind = 7, tags: string[][] = [['p', owner], ['e', targetId]]): NotificationRecord {
    return { id, ownerPubkeyHex: owner, eventId: id, createdAt: 1, receivedAt: 1, unread: 1, relayUrls: [],
        event: { id, pubkey: author, kind, content: '+', tags, created_at: 1, sig: 'd'.repeat(128) } };
}

describe('groupNotifications', () => {
    it('groups nonadjacent reactions by target and keeps the newest group position', () => {
        const newest = record('new'), mention = record('mention', 1), older = record('old', 7, [['p', owner], ['e', targetId], ['k', '1']]);
        const groups = groupNotifications([newest, mention, older], () => target);
        expect(groups.map(group => group.id)).toEqual(['new', 'mention']);
        expect(groups[0]!.reactions.map(item => item.id)).toEqual(['new', 'old']);
    });
    it('keeps mismatched and malformed references separate and preserves other targets', () => {
        const good = record('good'), badKind = record('bad', 7, [['p', owner], ['e', targetId], ['k', '42']]);
        const malformed = record('malformed', 7, [['p', owner], ['e', 'invalid']]);
        const other = record('other', 7, [['p', owner], ['e', 'e'.repeat(64)]]);
        const groups = groupNotifications([good, badKind, malformed, other], id => id === targetId ? target : null);
        expect(groups.map(group => group.reactions.map(item => item.id))).toEqual([['good'], ['bad'], ['malformed'], ['other']]);
    });
    it('coalesces missing and matching kind hints without weakening explicit incompatible hints', () => {
        const first = record('with-kind', 7, [['p', owner], ['e', targetId], ['k', '1']]);
        const unspecified = record('without-kind');
        const conflict = record('conflict', 7, [['p', owner], ['e', targetId], ['k', '42']]);
        const groups = groupNotifications([first, unspecified, conflict], () => null);
        expect(groups.map(group => group.reactions.map(item => item.id))).toEqual([['with-kind', 'without-kind'], ['conflict']]);
        expect(groups[0]!.record.id).toBe('without-kind');
    });
    it('combines multiple reposts and reactions across intervening notifications, even without a target', () => {
        const newest = record('repost-new', 6), older = record('repost-old', 6);
        const mention = record('mention', 1), reaction = record('reaction');
        const groups = groupNotifications([newest, mention, reaction, older], () => null);
        expect(groups.map(group => group.id)).toEqual(['repost-new', 'mention']);
        expect(groups[0]!.reposts.map(item => item.id)).toEqual(['repost-new', 'repost-old']);
        expect(groups[0]!.reactions.map(item => item.id)).toEqual(['reaction']);
        expect(groups[0]!.record).toBe(reaction);
        const appended = groupNotifications([newest, mention, reaction, older, record('older-page')], () => target);
        expect(appended[0]!.reactions.map(item => item.id)).toEqual(['reaction', 'older-page']);
    });
    it('groups repost-only targets and ignores repeated delivery of the same source event', () => {
        const first = record('first', 6), second = record('second', 6);
        const groups = groupNotifications([first, second, { ...first, id: 'relay-duplicate' }], () => target);
        expect(groups).toHaveLength(1);
        expect(groups[0]!.reposts).toEqual([first, second]);
        expect(groups[0]!.reactions).toEqual([]);
    });
    it('keeps different target IDs, conflicting authors and kind hints separate before resolution', () => {
        const repost = record('repost', 6);
        const otherTarget = record('other-target', 6, [['p', owner], ['e', 'e'.repeat(64)]]);
        const authorConflict = record('other-author', 7, [['p', author], ['e', targetId]]);
        const kindConflict = record('other-kind', 7, [['p', owner], ['e', targetId], ['k', '42']]);
        const malformed = record('bad-repost', 6, [['p', owner], ['e', 'invalid']]);
        expect(groupNotifications([repost, otherTarget, authorConflict, kindConflict, malformed], () => null)).toHaveLength(5);
    });
    it('groups generic reposts with matching reactions but never joins a kind 6 repost', () => {
        const generic = record('generic', 16, [['p', owner], ['e', targetId], ['k', '1111']]);
        const reaction = record('reaction', 7, [['p', owner], ['e', targetId], ['k', '1111']]);
        const standard = record('standard', 6);
        const groups = groupNotifications([generic, reaction, standard], () => null);
        expect(groups).toHaveLength(2);
        expect(groups[0]!.reposts).toEqual([generic]);
        expect(groups[0]!.reactions).toEqual([reaction]);
        const resolved = groupNotifications([generic, reaction, standard], () => ({ ...target, kind: 1111 }));
        expect(resolved).toHaveLength(2);
        expect(resolved[1]!.targetId).toBeUndefined();
    });
    it('preserves generic repost exclusion of kind 1 even without an explicit k tag', () => {
        const generic = record('generic', 16);
        const unspecified = record('unspecified');
        const standard = record('standard', 6);
        expect(groupNotifications([generic, unspecified, standard], () => null)).toHaveLength(2);
        const groups = groupNotifications([generic, unspecified, standard], () => target);
        expect(groups).toHaveLength(2);
        expect(groups[0]!.reposts).toEqual([generic]);
        expect(groups[1]!.reposts).toEqual([standard]);
        expect(groups[1]!.reactions).toEqual([unspecified]);
    });
    it('intersects multiple repost author hints and separates invalid hints when the target resolves', () => {
        const ambiguous = record('ambiguous', 6, [['p', owner], ['p', author], ['e', targetId]]);
        const valid = record('valid');
        const wrong = record('wrong', 7, [['p', author], ['e', targetId]]);
        const pending = groupNotifications([ambiguous, valid, wrong], () => null);
        expect(pending).toHaveLength(2);
        expect(pending[0]!.reposts).toEqual([ambiguous]);
        expect(pending[0]!.reactions).toEqual([valid]);
        const resolved = groupNotifications([ambiguous, wrong, valid], () => target);
        expect(resolved).toHaveLength(2);
        expect(resolved[0]!.reactions).toEqual([valid]);
        expect(resolved[1]!.reactions).toEqual([wrong]);
    });

});

describe('new notifications', () => {
    const ids = (items: NotificationRecord[]) => items.map(item => item.id);
    const isNew = (item: NotificationRecord) => item.id.startsWith('new');
    const otherTags = [['p', owner], ['e', 'e'.repeat(64)]];

    it('stay out of the group of the same post and keep their place in time', () => {
        const groups = groupNotifications([record('new-1'), record('new-mention', 1), record('new-2', 6), record('seen-1'), record('seen-2')], () => target, isNew);
        expect(groups.map(group => [group.id, ids(group.recent), ids(group.reactions)])).toEqual([
            ['new-1', ['new-1'], []], ['new-mention', [], []], ['new-2', ['new-2'], []], ['seen-1', [], ['seen-1', 'seen-2']]]);
        expect(groups.map(group => group.targetId)).toEqual([targetId, undefined, targetId, targetId]);
        expect(groups.map(group => group.isNew)).toEqual([true, true, true, false]);
    });
    it('of one post share a card only while nothing else came between them', () => {
        const groups = groupNotifications([record('new-1'), record('new-2', 6), record('new-other', 7, otherTags), record('new-3')], () => null, isNew);
        expect(groups.map(group => ids(group.recent))).toEqual([['new-1', 'new-2'], ['new-other'], ['new-3']]);
    });
    it('that cannot be about the same event do not share a card', () => {
        const conflict = record('new-kind', 7, [['p', owner], ['e', targetId], ['k', '42']]);
        const groups = groupNotifications([record('new-1', 6), conflict, record('new-malformed', 7, [['p', owner], ['e', 'invalid']])], () => null, isNew);
        expect(groups.map(group => ids(group.recent))).toEqual([['new-1'], ['new-kind'], ['new-malformed']]);
    });
    it('group the rest of a burst, but never a single leftover', () => {
        const burst = (count: number) => Array.from({ length: count }, (_, index) => record(`new-${index}`, index % 2 ? 6 : 7));
        const [almost] = groupNotifications(burst(NOTIFICATION_RECENT_ROWS + 1), () => target, isNew);
        expect(almost!.recent).toHaveLength(NOTIFICATION_RECENT_ROWS + 1);
        const groups = groupNotifications(burst(NOTIFICATION_RECENT_ROWS + 3), () => target, isNew);
        expect(groups).toHaveLength(1);
        expect(ids(groups[0]!.recent)).toEqual(['new-0', 'new-1', 'new-2', 'new-3', 'new-4']);
        expect(ids(groups[0]!.reactions)).toEqual(['new-6']);
        expect(ids(groups[0]!.reposts)).toEqual(['new-5', 'new-7']);
        expect(notificationGroupSourceIds(groups[0]!)).toHaveLength(NOTIFICATION_RECENT_ROWS + 3);
    });
    it('replace the kept card when a newer event joins it', () => {
        const first = record('new-1'), before = groupNotifications([first], () => target, isNew);
        const after = shareNotificationGroups(before, groupNotifications([record('new-2'), first], () => target, isNew));
        expect(ids(after[0]!.recent)).toEqual(['new-2', 'new-1']);
        expect(shareNotificationGroups(after, groupNotifications([after[0]!.recent[0]!, first], () => target, isNew))).toBe(after);
    });
    it('replace the kept card of a mention that turns out to be new', () => {
        const before = groupNotifications([record('new-mention', 1)], () => null);
        const after = shareNotificationGroups(before, groupNotifications([before[0]!.record], () => null, isNew));
        expect(after[0]!.isNew).toBe(true);
    });
    it('are drawn one by one, like a seen event on its own but unlike a seen group', () => {
        const [alone] = groupNotifications([record('seen')], () => target);
        expect(notificationCardParts(alone!)).toMatchObject({ recent: [{ id: 'seen' }], reactions: [] });
        const [grouped] = groupNotifications([record('seen-1'), record('seen-2')], () => target);
        expect(notificationCardParts(grouped!)).toBe(grouped);
    });
});

describe('notification identity across recomputation', () => {
    const copy = (value: NotificationRecord, changes: Partial<NotificationRecord> = {}): NotificationRecord =>
        ({ ...value, event: { ...value.event }, relayUrls: [...value.relayUrls], ...changes });

    it('reuses unchanged records from a fresh local read, including after a read-state write', () => {
        const first = record('first'), second = record('second', 1);
        const previous = [first, second];
        expect(reuseNotificationRecords(previous, [copy(first, { unread: 0 }), copy(second, { unread: 0 })])).toBe(previous);

        const moved = reuseNotificationRecords(previous, [copy(second), copy(first, { relayUrls: ['wss://relay.example/'] })]);
        expect(moved).not.toBe(previous);
        expect(moved[0]).toBe(second);
        expect(moved[1]).not.toBe(first);
        expect(moved[1]!.relayUrls).toEqual(['wss://relay.example/']);
    });

    it('keeps unchanged groups when another target resolves and replaces only regrouped ones', () => {
        const otherId = 'e'.repeat(64);
        const other: NostrEvent = { ...target, id: otherId };
        const reaction = record('reaction'), older = record('older'), mention = record('mention', 1),
            unrelated = record('unrelated', 7, [['p', owner], ['e', otherId]]);
        const records = [reaction, mention, unrelated, older];
        const before = groupNotifications(records, () => null);
        expect(shareNotificationGroups(before, groupNotifications(records, () => null))).toBe(before);

        const after = shareNotificationGroups(before, groupNotifications(records, id => id === otherId ? other : null));
        expect(after).toBe(before);

        const mismatched: NostrEvent = { ...target, pubkey: author };
        const regrouped = shareNotificationGroups(before, groupNotifications(records,
            id => id === targetId ? mismatched : id === otherId ? other : null));
        expect(regrouped).not.toBe(before);
        expect(regrouped.find(group => group.id === 'mention')).toBe(before.find(group => group.id === 'mention'));
        expect(regrouped.find(group => group.id === 'unrelated')).toBe(before.find(group => group.id === 'unrelated'));
        expect(regrouped.find(group => group.id === 'reaction')).not.toBe(before.find(group => group.id === 'reaction'));
    });

    it('computes source IDs and target references once per group and event', () => {
        const reaction = record('reaction'), older = record('older');
        const [group] = groupNotifications([reaction, older], () => target);
        expect(notificationGroupSourceIds(group!)).toEqual(['reaction', 'older']);
        expect(notificationGroupSourceIds(group!)).toBe(notificationGroupSourceIds(group!));
        expect(notificationTargetReference(reaction)).toBe(notificationTargetReference(copy(reaction, { event: reaction.event })));
    });
});
