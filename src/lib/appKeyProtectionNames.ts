import type { ClientKeyProtectionNames } from '@ehagaki/nostr-login-core/nip46/clientKeyProtection';

/**
 * The names eHagaki's saved keys are protected under. Saved NIP-46 sessions
 * and passkey records can only be opened with the same names they were saved
 * with, so these never change.
 */

/** Where the NIP-46 client key's sealing key is kept, and what the sealed key is bound to. */
export const EHAGAKI_NIP46_CLIENT_KEY_PROTECTION_NAMES: Readonly<ClientKeyProtectionNames> = Object.freeze({
    databaseName: 'ehagaki-device-keys',
    additionalData: 'ehagaki:nip46-client-key:v1',
});

/** The HKDF info the passkey unlock's wrapping key is derived with. */
export const EHAGAKI_PASSKEY_UNLOCK_HKDF_INFO = 'ehagaki passkey unlock v1';
