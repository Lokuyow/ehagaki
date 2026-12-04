/**
 * The key saved for an nsec account: `found` is a plain nsec, `encrypted` a
 * NIP-49 ncryptsec that needs a password before it can sign.
 */
export type StoredSecretKeyReadResult =
    | { status: 'found'; secretKey: string }
    | { status: 'encrypted'; ncryptsec: string }
    | { status: 'missing' }
    | { status: 'error' };

/**
 * How an nsec login keeps its key on this device: as plain nsec, encrypted
 * with a password (NIP-49), wrapped by a passkey alone, or in this tab's
 * memory only.
 */
export type SecretKeyStorageMode = 'plain' | 'encrypted' | 'passkey' | 'none';
