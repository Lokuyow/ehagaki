import { KeyStorage } from "keytten-core/keyStorage";
import type { LoginLogger } from "keytten-core/logger";
import {
    exportNcryptsec,
    exportNsec,
    type NcryptsecExportProof,
    type NcryptsecExportResult,
    type NsecExportResult,
} from "keytten-core/secretKeyExport";
import type { Nip49Codec } from "keytten-core/nip49";
import type { PasskeyUnlock } from "keytten-core/passkeyUnlock";
import { readSavedSecretKey, type SavedSecretKey } from "keytten-core/passkeyUnlockStorage";
import type { LoginStorageKeys } from "keytten-core/storageKeys";

/** Only what is saved is written out here, so the key is never typed. */
type SavedKeyProof = Omit<NcryptsecExportProof, "nsec">;

/**
 * Writes out the saved key of the account that is signed in. Only the account screen
 * gets one: nothing that the page is given leads here.
 */
export interface KeyExport {
    /**
     * How this device keeps the key now, which says what the user has to enter.
     * With "none" there is nothing to write out: the user would have to type the key first.
     */
    readonly mode: SavedSecretKey["mode"];
    /** As an ncryptsec. `cancelled` when the account is no longer signed in, also below. */
    run(proof: SavedKeyProof): Promise<NcryptsecExportResult>;
    /** As the nsec itself. */
    runNsec(proof: Pick<SavedKeyProof, "currentPassword">): Promise<NsecExportResult>;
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
    const source = () => ({ pubkey, saved: read(), nip49Codec, passkeyUnlock });
    const cancelled = { ok: false as const, error: "cancelled" };
    /** Drops the answer when the account was left meanwhile. */
    async function whileSignedIn<T>(write: () => Promise<T>): Promise<T | typeof cancelled> {
        if (!isSignedIn()) return cancelled;
        const result = await write();
        return isSignedIn() ? result : cancelled;
    }
    return {
        get mode() { return read().mode; },
        run: (proof) => whileSignedIn(async () => {
            const from = source();
            return from.saved.mode === "none"
                ? { ok: false as const, error: "nsec_not_saved" }
                : exportNcryptsec(from, proof);
        }),
        runNsec: (proof) => whileSignedIn(() => exportNsec(source(), proof)),
    };
}
