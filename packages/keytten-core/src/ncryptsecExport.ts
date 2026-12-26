import { decodeNsec } from "./decodeNsec";
import { derivePublicKeyHex } from "./keys";
import {
    NIP49_ENCRYPT_LOG_N,
    NIP49_KEY_SECURITY_BYTE_INSECURE,
    Nip49Error,
    decryptNcryptsec,
    isNip49PasswordLongEnough,
    readNcryptsecParams,
    type Nip49Codec,
    type Nip49KeySecurityByte,
} from "./nip49";
import type { PasskeyUnlock } from "./passkeyUnlock";
import type { SavedSecretKey } from "./passkeyUnlockStorage";

/** What the user gives to write the key out. What is needed depends on how the key is saved. */
export interface NcryptsecExportProof {
    /** The password to encrypt with; for an encrypted key, only to use another one. */
    password?: string;
    /** The password of the saved ncryptsec. */
    currentPassword?: string;
    /** The nsec typed again, for a key that is not saved. */
    nsec?: string;
}

export interface NcryptsecExportSource {
    /** Whose key it is, in hex. */
    pubkey: string;
    /** How this device keeps the key, as `readSavedSecretKey` read it just now. */
    saved: SavedSecretKey;
    nip49Codec?: Nip49Codec;
    passkeyUnlock?: Pick<PasskeyUnlock, "unlock">;
}

/** `error` is a code for the client to word. `detail` says where a passkey failed. */
export type NcryptsecExportResult =
    | { ok: true; ncryptsec: string }
    | { ok: false; error: string; detail?: string };

type OpenedKey = { ok: true; secretKey: Uint8Array } | { ok: false; error: string; detail?: string };

/**
 * Writes the account's key out as an ncryptsec (NIP-49), for a backup or
 * another client. Nothing is saved or changed, and the nsec is never given
 * back. A backup is never a way around what protects the key: an encrypted
 * key needs its password (and comes back as saved, unless another password is
 * given), one wrapped by a passkey needs the passkey, and one that is not
 * saved needs the nsec typed again. All but the first are encrypted with
 * `password`. Only a plain saved key, which anyone here can read, needs no more.
 */
export async function exportNcryptsec(source: NcryptsecExportSource, proof: NcryptsecExportProof): Promise<NcryptsecExportResult> {
    const { pubkey, saved, nip49Codec } = source;
    const { password = "" } = proof;
    if (saved.mode === "unavailable") return { ok: false, error: "storage" };
    if (!nip49Codec) return { ok: false, error: "nip49_unsupported" };
    const keepsPassword = saved.mode === "encrypted" && !password;
    if (!keepsPassword && !isNip49PasswordLongEnough(password)) return { ok: false, error: "password_too_short" };

    let secretKey: Uint8Array | null = null;
    try {
        const opened = await openKey(source, nip49Codec, proof);
        if (!opened.ok) return opened;
        secretKey = opened.secretKey;
        if (derivePublicKeyHex(secretKey) !== pubkey) return { ok: false, error: "identity_mismatch" };
        if (saved.mode === "encrypted" && !password) return { ok: true, ncryptsec: saved.ncryptsec };
        const ncryptsec = await nip49Codec.encrypt(secretKey, password, {
            logN: NIP49_ENCRYPT_LOG_N,
            keySecurityByte: keySecurityByte(saved),
        });
        return { ok: true, ncryptsec };
    } catch (error) {
        // Never the message: what threw may have had the key or the password.
        return { ok: false, error: error instanceof Nip49Error ? error.code : "codec-failed" };
    } finally {
        secretKey?.fill(0);
    }
}

/** The key's bytes, once the user has shown to be allowed to have it. */
async function openKey(
    { pubkey, saved, passkeyUnlock }: NcryptsecExportSource,
    nip49Codec: Nip49Codec,
    { currentPassword = "", nsec = "" }: NcryptsecExportProof,
): Promise<OpenedKey> {
    switch (saved.mode) {
        case "encrypted":
            return { ok: true, secretKey: await decryptNcryptsec(nip49Codec, saved.ncryptsec, currentPassword) };
        case "passkey":
            return passkeyUnlock ? passkeyUnlock.unlock(saved.record, pubkey) : { ok: false, error: "passkey_unsupported" };
        case "plain":
            return fromNsec(saved.secretKey);
        case "none":
            return nsec.trim() ? fromNsec(nsec.trim()) : { ok: false, error: "nsec_required" };
        case "unavailable":
            return { ok: false, error: "storage" };
    }
}

function fromNsec(nsec: string): OpenedKey {
    const secretKey = decodeNsec(nsec);
    return secretKey ? { ok: true, secretKey } : { ok: false, error: "invalid_nsec" };
}

/** What is known of how the key was handled stays with an encrypted key. Any other was typed or shown. */
function keySecurityByte(saved: SavedSecretKey): Nip49KeySecurityByte {
    const before = saved.mode === "encrypted" ? readNcryptsecParams(saved.ncryptsec)?.keySecurityByte : undefined;
    return before === 0x00 || before === 0x01 || before === 0x02 ? before : NIP49_KEY_SECURITY_BYTE_INSECURE;
}
