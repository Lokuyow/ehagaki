import { createLoginStorageKeys } from "@ehagaki/nostr-login-core/storageKeys";

/**
 * The example's own key for the session record (`createStorageLoginSessionRecord`).
 * It holds the method and the public key, never a key.
 */
export const SESSION_STORAGE_KEY = "minimal-login-client:session";

/**
 * The example's own prefix for the package's storage keys (saved keys,
 * passkey records and NIP-46 sessions), apart from eHagaki's `nostr-`, so the
 * two do not overwrite each other's data on the same origin.
 */
export const LOGIN_STORAGE_KEYS = createLoginStorageKeys("minimal-login-client:");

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
