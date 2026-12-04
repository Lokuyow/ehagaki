import { STORAGE_KEYS } from './constants';

export interface CrossTabAccountSyncDeps {
    window: Pick<Window, 'addEventListener' | 'removeEventListener'>;
    /** The storage holding the saved account list (localStorage in standalone). */
    storage: Storage;
    /** Called after another tab changed the saved account list. */
    onAccountsChanged: () => void;
}

/**
 * Watches for another tab of the same origin changing the saved account
 * list. The `storage` event never fires in the tab that made the change, so
 * this only reports changes made elsewhere. Changes to the shared active
 * pointer are ignored on purpose: each tab keeps its own active account.
 */
export function registerCrossTabAccountSync(deps: CrossTabAccountSyncDeps): () => void {
    const handleStorage = (event: StorageEvent) => {
        if (event.storageArea !== deps.storage) return;
        // key is null when another tab called storage.clear().
        if (event.key !== null && event.key !== STORAGE_KEYS.NOSTR_ACCOUNTS) return;
        deps.onAccountsChanged();
    };
    deps.window.addEventListener('storage', handleStorage);
    return () => deps.window.removeEventListener('storage', handleStorage);
}
