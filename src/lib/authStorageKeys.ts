import { STORAGE_KEYS } from "./constants";

export function getNip46SessionStorageKey(pubkeyHex?: string): string {
    return pubkeyHex
        ? STORAGE_KEYS.NOSTR_NIP46_SESSION_PREFIX + pubkeyHex
        : STORAGE_KEYS.NOSTR_NIP46_SESSION_LEGACY;
}

export function getParentClientSessionStorageKey(pubkeyHex: string): string {
    return STORAGE_KEYS.NOSTR_PARENT_CLIENT_SESSION_PREFIX + pubkeyHex;
}

export function getNip46ConnectRelaysStorageKey(): string {
    return STORAGE_KEYS.NOSTR_NIP46_CONNECT_RELAYS;
}
