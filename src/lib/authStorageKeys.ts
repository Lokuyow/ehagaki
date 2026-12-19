import { STORAGE_KEYS } from "./constants";

export function getParentClientSessionStorageKey(pubkeyHex: string): string {
    return STORAGE_KEYS.NOSTR_PARENT_CLIENT_SESSION_PREFIX + pubkeyHex;
}
