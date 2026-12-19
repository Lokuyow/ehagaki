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

/** localStorage keys for saved NIP-46 sessions and the Nostr Connect relays. */
export const NIP46_STORAGE_KEYS = {
    /** The session of one account: the prefix plus its hex public key. */
    sessionPrefix: "nostr-nip46-session-",
    /** The single session saved before sessions were kept per account. */
    sessionLegacy: "nostr-nip46-session",
    /** The relays last used for a Nostr Connect login. */
    connectRelays: "nostr-nip46-connect-relays",
} as const;

/** The key a NIP-46 session is saved under: per account, or the legacy one. */
export function getNip46SessionStorageKey(pubkeyHex?: string): string {
    return pubkeyHex
        ? NIP46_STORAGE_KEYS.sessionPrefix + pubkeyHex
        : NIP46_STORAGE_KEYS.sessionLegacy;
}

/** The key the Nostr Connect relays are saved under. */
export function getNip46ConnectRelaysStorageKey(): string {
    return NIP46_STORAGE_KEYS.connectRelays;
}
