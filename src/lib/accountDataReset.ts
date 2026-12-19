import Dexie from "dexie";
import { STORAGE_KEYS } from "./constants";
import { EHAGAKI_DB_NAME, ehagakiDb, ehagakiStartupDb } from "./storage/ehagakiDb";
import { getAppStorage } from "./appStorage";
import { cancelPendingNip46SessionWrites } from "@ehagaki/nostr-login-core/nip46/sessionStorage";
import { UPLOAD_MEDIA_IMAGE_CACHE_NAMES, UPLOAD_MEDIA_IMAGE_LEGACY_CACHE_NAMES } from "./uploadMediaImageCachePolicy";
import { CUSTOM_EMOJI_IMAGE_CACHE_POLICY, PROFILE_IMAGE_CACHE_POLICY } from "./swImageCachePolicy";

const PROFILE_CACHE_NAMES = [
    PROFILE_IMAGE_CACHE_POLICY.bodyName,
    PROFILE_IMAGE_CACHE_POLICY.metadataName,
    "ehagaki-profile-images",
] as const;

const CUSTOM_EMOJI_CACHE_NAMES = [
    CUSTOM_EMOJI_IMAGE_CACHE_POLICY.bodyName,
    CUSTOM_EMOJI_IMAGE_CACHE_POLICY.metadataName,
    "ehagaki-custom-emoji-images-v2",
    "ehagaki-custom-emoji-images",
] as const;

const CHANNEL_IMAGE_CACHE_NAMES = ["ehagaki-channel-images-v1"] as const;

const LOCAL_STORAGE_PREFIX_KEYS = [
    STORAGE_KEYS.NOSTR_RELAYS,
    STORAGE_KEYS.NOSTR_SECRET_KEY_PREFIX,
    STORAGE_KEYS.NOSTR_SECRET_KEY_PASSKEY_PREFIX,
    STORAGE_KEYS.NOSTR_NIP46_SESSION_PREFIX,
    STORAGE_KEYS.NOSTR_PARENT_CLIENT_SESSION_PREFIX,
    STORAGE_KEYS.NOSTR_PROFILE,
    STORAGE_KEYS.OWN_REPLACEABLE_CHECK_PREFIX,
] as const;

const LOCAL_STORAGE_FIXED_KEYS = Object.values(STORAGE_KEYS).filter(
    (key) => !LOCAL_STORAGE_PREFIX_KEYS.includes(key as typeof LOCAL_STORAGE_PREFIX_KEYS[number]),
);

export interface AccountDataResetDependencies {
    localStorage?: Storage;
    indexedDB?: IDBFactory;
    caches?: CacheStorage;
    console?: Pick<Console, "error">;
}

function removeManagedLocalStorageKeys(localStorage: Storage): void {
    // A NIP-46 session write still waiting to seal its client key must not
    // put the session back after this.
    cancelPendingNip46SessionWrites();
    for (const key of LOCAL_STORAGE_FIXED_KEYS) {
        localStorage.removeItem(key);
    }

    const keysToRemove: string[] = [];
    for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        if (key && LOCAL_STORAGE_PREFIX_KEYS.some((prefix) => key.startsWith(prefix))) {
            keysToRemove.push(key);
        }
    }

    for (const key of keysToRemove) {
        localStorage.removeItem(key);
    }
}

export async function resetManagedAccountData(
    deps: AccountDataResetDependencies = {},
): Promise<void> {
    const localStorage = deps.localStorage ?? getAppStorage();
    const cacheStorage = deps.caches ?? globalThis.caches;

    removeManagedLocalStorageKeys(localStorage);

    ehagakiDb.close();
    ehagakiStartupDb.close();
    await Dexie.delete(EHAGAKI_DB_NAME);

    await Promise.all(
        [
            ...PROFILE_CACHE_NAMES,
            ...CUSTOM_EMOJI_CACHE_NAMES,
            ...CHANNEL_IMAGE_CACHE_NAMES,
            ...UPLOAD_MEDIA_IMAGE_CACHE_NAMES,
            ...UPLOAD_MEDIA_IMAGE_LEGACY_CACHE_NAMES,
        ].map((cacheName) =>
            cacheStorage.delete(cacheName),
        ),
    );
}
