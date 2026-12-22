import { createLoginStorageKeys } from '@ehagaki/nostr-login-core/storageKeys';

/**
 * The localStorage keys eHagaki saves secret keys, passkey records and NIP-46
 * sessions under (`nostr-secret-key-<pubkey>` and so on). Saved data is read
 * back under the same keys, so the prefix never changes.
 */
export const EHAGAKI_LOGIN_STORAGE_KEYS = createLoginStorageKeys('nostr-');
