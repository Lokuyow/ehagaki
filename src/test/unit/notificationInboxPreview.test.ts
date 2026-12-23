import { afterEach, describe, expect, it, vi } from 'vitest';
import { finalizeEvent, generateSecretKey, getPublicKey } from 'nostr-tools';
import { createNotificationInboxPreview } from '../../lib/notificationInboxPreview';
import type { NotificationRecord } from '../../lib/storage/notificationRepository';

const key = generateSecretKey(), owner = getPublicKey(key), other = getPublicKey(generateSecretKey());
const target = finalizeEvent({ kind: 1, created_at: 1, content: 'target', tags: [] }, key);
function record(ownerPubkeyHex = owner): NotificationRecord {
    const event = finalizeEvent({ kind: 7, created_at: 2, content: '+', tags: [['e', target.id], ['p', ownerPubkeyHex]] }, generateSecretKey());
    return { id: `${ownerPubkeyHex}:${event.id}`, ownerPubkeyHex, eventId: event.id, createdAt: 2, event, relayUrls: [], receivedAt: 2, unread: 1 };
}

describe('notificationInboxPreview', () => {
    const stops: Array<() => void> = [];
    afterEach(() => { for (const stop of stops.splice(0)) stop(); });

    it('先頭ページと検証済みの対象投稿を保持する', async () => {
        const preview = createNotificationInboxPreview(async () => ({ records: [record()], targets: [{ event: target, relayUrls: ['wss://a.example/'] }] }));
        stops.push(preview.watch(owner));
        await vi.waitFor(() => expect(preview.get(owner)?.targets.get(target.id)?.event.content).toBe('target'));
        expect(preview.get(owner)?.records).toHaveLength(1);
    });

    it('署名が正しくない対象投稿は保持しない', async () => {
        const good = finalizeEvent({ kind: 1, created_at: 3, content: 'good', tags: [] }, key);
        const forged = { id: target.id, pubkey: target.pubkey, created_at: target.created_at, kind: 1, tags: [], content: 'forged', sig: target.sig };
        const preview = createNotificationInboxPreview(async () => ({ records: [record()],
            targets: [{ event: forged, relayUrls: [] }, { event: good, relayUrls: [] }] }));
        stops.push(preview.watch(owner));
        await vi.waitFor(() => expect(preview.get(owner)?.targets.has(good.id)).toBe(true));
        expect(preview.get(owner)?.targets.has(target.id)).toBe(false);
    });

    it('別のアカウントには返さず、監視を止めたら破棄する', async () => {
        const preview = createNotificationInboxPreview(async () => ({ records: [record()], targets: [] }));
        const stop = preview.watch(owner);
        await vi.waitFor(() => expect(preview.get(owner)).not.toBeNull());
        expect(preview.get(other)).toBeNull();
        expect(preview.get(null)).toBeNull();
        stop();
        expect(preview.get(owner)).toBeNull();
    });

    it('止めた後に終わった読み取りを反映しない', async () => {
        let release = (_: { records: NotificationRecord[]; targets: [] }) => {};
        const read = vi.fn(() => new Promise<{ records: NotificationRecord[]; targets: [] }>(resolve => { release = resolve; }));
        const preview = createNotificationInboxPreview(read);
        const stop = preview.watch(owner);
        await vi.waitFor(() => expect(read).toHaveBeenCalled());
        stop();
        release({ records: [record()], targets: [] });
        await new Promise(resolve => setTimeout(resolve, 20));
        expect(preview.get(owner)).toBeNull();
    });

    it('空のページは返さず、空かどうかの判断をダイアログの読み取りに任せる', async () => {
        const read = vi.fn(async () => ({ records: [], targets: [] }));
        const preview = createNotificationInboxPreview(read);
        stops.push(preview.watch(owner));
        await vi.waitFor(() => expect(read).toHaveBeenCalled());
        await new Promise(resolve => setTimeout(resolve, 20));
        expect(preview.get(owner)).toBeNull();
    });
});
