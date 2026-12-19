/**
 * localStorage keys for saved secret keys. eHagaki's `STORAGE_KEYS` reads its
 * entries from here, so both name the same keys and saved data stays readable.
 */
export const SECRET_KEY_STORAGE_KEYS = {
    /** The key of one account: the prefix plus its hex public key. */
    prefix: "nostr-secret-key-",
    /**
     * The passkey-wrapped key of an account. It shares the secret-key prefix,
     * so removing every saved key also removes these.
     */
    passkeyPrefix: "nostr-secret-key-passkey-",
    /** The single key saved before keys were kept per account. */
    legacy: "nostr-secret-key",
} as const;

/** The key a secret key is saved under: per account, or the legacy one. */
export function getNsecStorageKey(pubkeyHex?: string): string {
    return pubkeyHex
        ? SECRET_KEY_STORAGE_KEYS.prefix + pubkeyHex
        : SECRET_KEY_STORAGE_KEYS.legacy;
}

/** The key an account's passkey unlock record is saved under. */
export function getPasskeyUnlockStorageKey(pubkeyHex: string): string {
    return SECRET_KEY_STORAGE_KEYS.passkeyPrefix + pubkeyHex;
}
