import { KeyStorage } from "keytten-core/keyStorage";
import type { LoginLogger } from "keytten-core/logger";
import { readSecretKeyStorageMode } from "keytten-core/passkeyUnlockStorage";
import type { LoginStorageKeys } from "keytten-core/storageKeys";

/** How this device keeps an account's secret key. "none" is a key in memory only. */
export type SavedKeyMode = ReturnType<typeof readSecretKeyStorageMode>;

/** What tells how each account's key is kept now. It gives only the kind, never the key or what it is saved as. */
export function createSavedKeyModes(
    storage: Storage,
    storageKeys: LoginStorageKeys,
    logger: Pick<LoginLogger, "error">,
): (pubkey: string) => SavedKeyMode {
    // Only reads what is saved, so it holds no key.
    const keyStorage = new KeyStorage(storage, storageKeys, logger, { value: null, set() {} });
    return (pubkey) => readSecretKeyStorageMode(storage, storageKeys, pubkey, keyStorage.readStoredKey(pubkey));
}
