/**
 * The example's own key for the session record (`createStorageLoginSessionRecord`),
 * next to the package's `nostr-secret-key-*` keys. It holds the method and
 * the public key, never a key.
 */
export const SESSION_STORAGE_KEY = "minimal-login-client:session";

/**
 * The example's own names for the NIP-46 client key's sealing key, apart from
 * eHagaki's, so the two do not share a sealing key on the same origin.
 */
export const NIP46_CLIENT_KEY_PROTECTION_NAMES = {
    databaseName: "minimal-login-client-device-keys",
    additionalData: "minimal-login-client:nip46-client-key:v1",
} as const;

/** The example's own HKDF info for passkey unlock, apart from eHagaki's. */
export const PASSKEY_UNLOCK_HKDF_INFO = "minimal-login-client passkey unlock v1";
