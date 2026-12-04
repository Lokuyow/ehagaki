import { describe, expect, it, vi } from 'vitest';
import { registerCrossTabAccountSync } from '../../lib/crossTabAccountSync';
import { STORAGE_KEYS } from '../../lib/constants';
import { MockStorage } from '../helpers';

function dispatchStorage(target: EventTarget, init: { key: string | null; storageArea: Storage | null }) {
    const event = new Event('storage') as StorageEvent;
    Object.defineProperty(event, 'key', { value: init.key });
    Object.defineProperty(event, 'storageArea', { value: init.storageArea });
    target.dispatchEvent(event);
}

describe('registerCrossTabAccountSync', () => {
    it('別タブがアカウント一覧を変えたときだけ通知する', () => {
        const target = new EventTarget();
        const storage = new MockStorage();
        const onAccountsChanged = vi.fn();
        registerCrossTabAccountSync({ window: target as never, storage, onAccountsChanged });

        dispatchStorage(target, { key: STORAGE_KEYS.NOSTR_ACCOUNTS, storageArea: storage });
        dispatchStorage(target, { key: null, storageArea: storage });
        expect(onAccountsChanged).toHaveBeenCalledTimes(2);

        // 使用中アカウントの共有ポインタはタブごとに独立させるので無視する
        dispatchStorage(target, { key: STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT, storageArea: storage });
        dispatchStorage(target, { key: STORAGE_KEYS.NOSTR_ACCOUNTS, storageArea: new MockStorage() });
        expect(onAccountsChanged).toHaveBeenCalledTimes(2);
    });

    it('解除後は通知しない', () => {
        const target = new EventTarget();
        const storage = new MockStorage();
        const onAccountsChanged = vi.fn();
        const cleanup = registerCrossTabAccountSync({ window: target as never, storage, onAccountsChanged });

        cleanup();
        dispatchStorage(target, { key: STORAGE_KEYS.NOSTR_ACCOUNTS, storageArea: storage });
        expect(onAccountsChanged).not.toHaveBeenCalled();
    });
});
