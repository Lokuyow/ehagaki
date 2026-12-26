import type { ClientKeyProtectionNames } from "keytten-core/nip46/clientKeyProtection";
import { createLoginStorageKeys, type LoginStorageKeys } from "keytten-core/storageKeys";

export const DEFAULT_STORAGE_PREFIX = "keytten:";

export interface KeyttenNames {
    storageKeys: LoginStorageKeys;
    /** The `localStorage` key of the session record (method and public key, no key). */
    session: string;
    /** The `localStorage` key of the list of accounts (method and public key each, no key). */
    accounts: string;
    /** The `localStorage` key of the names and pictures found on relays for the accounts of the list. */
    profiles: string;
    /** The `sessionStorage` key of the account this tab uses (public key). */
    tabAccount: string;
    /** The HKDF info that a passkey's wrapping key is derived with. */
    passkeyHkdfInfo: string;
    /** Where the key that seals a saved NIP-46 client key is kept, and what it is bound to. */
    nip46ClientKeyProtection: ClientKeyProtectionNames;
}

/**
 * Every name that saved data depends on, made from the client's prefix.
 *
 * Do not change these once published: saved sessions would be lost, and keys
 * wrapped by a passkey could no longer be unwrapped. `names.test.ts` pins them.
 */
export function createKeyttenNames(prefix: string = DEFAULT_STORAGE_PREFIX): KeyttenNames {
    return {
        storageKeys: createLoginStorageKeys(prefix),
        session: `${prefix}session`,
        accounts: `${prefix}accounts`,
        profiles: `${prefix}profiles`,
        tabAccount: `${prefix}tab-account`,
        passkeyHkdfInfo: `${prefix}passkey-unlock:v1`,
        nip46ClientKeyProtection: {
            databaseName: `${prefix}device-keys`,
            additionalData: `${prefix}nip46-client-key:v1`,
        },
    };
}
