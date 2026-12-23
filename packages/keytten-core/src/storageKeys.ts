/**
 * localStorage keys that the package saves login data under: secret keys,
 * passkey unlock records and NIP-46 sessions. Every key starts with a prefix
 * that the client chooses, so two clients on the same origin keep their data
 * apart. There is no default prefix: a client that forgets to pass one fails
 * at once instead of sharing another client's keys.
 */
export interface LoginStorageKeys {
    /** The prefix every key below starts with. */
    readonly prefix: string;
    /**
     * The start of every per-account secret key. Passkey records start with
     * it too, so removing every key with it removes both.
     */
    readonly secretKeyPrefix: string;
    /** The single secret key saved before keys were kept per account. */
    readonly secretKeyLegacy: string;
    /** The start of every passkey unlock record. */
    readonly passkeyUnlockPrefix: string;
    /** The start of every per-account NIP-46 session. */
    readonly nip46SessionPrefix: string;
    /** The single NIP-46 session saved before sessions were kept per account. */
    readonly nip46SessionLegacy: string;
    /** The relays last used for a Nostr Connect login. */
    readonly nip46ConnectRelays: string;
    /** The key a secret key is saved under: per account, or the legacy one. */
    secretKey(pubkeyHex?: string): string;
    /** The key an account's passkey unlock record is saved under. */
    passkeyUnlock(pubkeyHex: string): string;
    /** The key a NIP-46 session is saved under: per account, or the legacy one. */
    nip46Session(pubkeyHex?: string): string;
}

/**
 * The words every key family starts with after the prefix. A prefix holding
 * one of them could make one client's keys start with another client's family
 * prefix (`nostr-secret-key-mine:` under `nostr-secret-key-`), so a cleanup
 * that removes one client's keys by their family prefix would remove the
 * other's too. Prefixes holding them are refused.
 */
const RESERVED_PREFIX_WORDS = ["secret-key", "nip46-"] as const;

/** Why `prefix` cannot be used, or null when it can. */
function prefixProblem(prefix: unknown): string | null {
    if (typeof prefix !== "string" || prefix.trim() === "") return "needs a non-empty prefix";
    const word = RESERVED_PREFIX_WORDS.find((reserved) => prefix.includes(reserved));
    return word ? `cannot take a prefix that holds "${word}"` : null;
}

/**
 * Throws a `TypeError` unless `keys` came from {@link createLoginStorageKeys}
 * (an object with a non-empty `prefix` and the key functions). Parts that
 * take keys call it when they are created, so a client that forgets them
 * fails at once instead of at the first save.
 */
export function assertLoginStorageKeys(keys: unknown, where: string): asserts keys is LoginStorageKeys {
    const candidate = keys as Partial<LoginStorageKeys> | null | undefined;
    if (
        !candidate
        || prefixProblem(candidate.prefix) !== null
        || typeof candidate.secretKey !== "function"
        || typeof candidate.passkeyUnlock !== "function"
        || typeof candidate.nip46Session !== "function"
    ) {
        throw new TypeError(`${where} needs storageKeys from createLoginStorageKeys`);
    }
}

/** Whether two sets of keys name the same storage keys (the same prefix). */
export function isSameLoginStorageKeys(first: LoginStorageKeys, second: LoginStorageKeys): boolean {
    return first.prefix === second.prefix;
}

/**
 * The keys under `prefix`. eHagaki passes `"nostr-"`, which gives the keys it
 * has always used (`nostr-secret-key-<pubkey>` and so on). Throws a
 * `TypeError` when the prefix is missing, empty or only spaces, or holds
 * `secret-key` or `nip46-` (see {@link RESERVED_PREFIX_WORDS}).
 */
export function createLoginStorageKeys(prefix: string): LoginStorageKeys {
    const problem = prefixProblem(prefix);
    if (problem) throw new TypeError(`createLoginStorageKeys ${problem}`);
    const secretKeyPrefix = `${prefix}secret-key-`;
    const secretKeyLegacy = `${prefix}secret-key`;
    const passkeyUnlockPrefix = `${prefix}secret-key-passkey-`;
    const nip46SessionPrefix = `${prefix}nip46-session-`;
    const nip46SessionLegacy = `${prefix}nip46-session`;
    return Object.freeze({
        prefix,
        secretKeyPrefix,
        secretKeyLegacy,
        passkeyUnlockPrefix,
        nip46SessionPrefix,
        nip46SessionLegacy,
        nip46ConnectRelays: `${prefix}nip46-connect-relays`,
        secretKey: (pubkeyHex?: string) => (pubkeyHex ? secretKeyPrefix + pubkeyHex : secretKeyLegacy),
        passkeyUnlock: (pubkeyHex: string) => passkeyUnlockPrefix + pubkeyHex,
        nip46Session: (pubkeyHex?: string) => (pubkeyHex ? nip46SessionPrefix + pubkeyHex : nip46SessionLegacy),
    });
}
