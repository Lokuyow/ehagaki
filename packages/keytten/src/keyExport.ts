import { KeyStorage } from "keytten-core/keyStorage";
import type { LoginLogger } from "keytten-core/logger";
import { exportNcryptsec, type NcryptsecExportProof, type NcryptsecExportResult } from "keytten-core/ncryptsecExport";
import type { Nip49Codec } from "keytten-core/nip49";
import type { PasskeyUnlock } from "keytten-core/passkeyUnlock";
import { readSavedSecretKey, type SavedSecretKey } from "keytten-core/passkeyUnlockStorage";
import type { LoginStorageKeys } from "keytten-core/storageKeys";

/**
 * Writes the key of the account that is signed in out as an ncryptsec. Only
 * the account screen gets one: nothing that the page is given leads here.
 */
export interface KeyExport {
    /** How this device keeps the key now, which says what the user has to enter. */
    readonly mode: SavedSecretKey["mode"];
    /** `cancelled` when the account is no longer signed in. */
    run(proof: NcryptsecExportProof): Promise<NcryptsecExportResult>;
}

export interface KeyExportOptions {
    pubkey: string;
    storage: Storage;
    storageKeys: LoginStorageKeys;
    nip49Codec: Nip49Codec;
    passkeyUnlock: Pick<PasskeyUnlock, "unlock">;
    logger: Pick<LoginLogger, "error">;
    /** Whether the account is still signed in with its secret key. */
    isSignedIn: () => boolean;
}

export function createKeyExport(options: KeyExportOptions): KeyExport {
    const { pubkey, storage, storageKeys, nip49Codec, passkeyUnlock, logger, isSignedIn } = options;
    // Only reads what is saved, so it holds no key.
    const keyStorage = new KeyStorage(storage, storageKeys, logger, { value: null, set() {} });
    const read = () => readSavedSecretKey(storage, storageKeys, pubkey, keyStorage.readStoredKey(pubkey));
    const cancelled: NcryptsecExportResult = { ok: false, error: "cancelled" };
    return {
        get mode() { return read().mode; },
        async run(proof) {
            if (!isSignedIn()) return cancelled;
            const result = await exportNcryptsec({ pubkey, saved: read(), nip49Codec, passkeyUnlock }, proof);
            return isSignedIn() ? result : cancelled;
        },
    };
}
