import { decodeNsec } from "./decodeNsec";
import { derivePublicKeyHex } from "./keys";
import {
    NIP49_KEY_SECURITY_BYTE_INSECURE,
    Nip49Error,
    decryptNcryptsec,
    readNcryptsecParams,
    type Nip49Codec,
    type Nip49KeySecurityByte,
} from "./nip49";
import type { PasskeyUnlock } from "./passkeyUnlock";
import type { SavedSecretKey } from "./passkeyUnlockStorage";

/** What the user gives to show that the saved key is theirs. What is needed depends on how it is saved. */
export interface SavedSecretKeyProof {
    /** The password of the saved ncryptsec. */
    currentPassword?: string;
    /** The nsec typed again, for a key that is not saved. */
    nsec?: string;
}

export interface SavedSecretKeySource {
    /** Whose key it is, in hex. */
    pubkey: string;
    /** How this device keeps the key, as `readSavedSecretKey` read it just now. */
    saved: SavedSecretKey;
    nip49Codec?: Nip49Codec;
    passkeyUnlock?: Pick<PasskeyUnlock, "unlock">;
}

/** `error` is a code for the client to word. `detail` says where a passkey failed. */
export type OpenSecretKeyFailure = { ok: false; error: string; detail?: string };

/**
 * Runs `use` with the key's bytes once the user has shown to be allowed to
 * have them, and wipes them. An encrypted key needs its password, one wrapped
 * by a passkey needs the passkey, and one that is not saved needs the nsec
 * typed again. Only a plain saved key, which anyone here can read, needs no
 * more.
 */
export async function withOpenedSecretKey<T>(
    source: SavedSecretKeySource,
    proof: SavedSecretKeyProof,
    use: (secretKey: Uint8Array) => Promise<T>,
): Promise<T | OpenSecretKeyFailure> {
    let secretKey: Uint8Array | null = null;
    try {
        const opened = await openKey(source, proof);
        if (!opened.ok) return opened;
        secretKey = opened.secretKey;
        let pubkey: string;
        try {
            pubkey = derivePublicKeyHex(secretKey);
        } catch {
            // Well formed, but no key, as 32 zeros.
            return { ok: false, error: "invalid_nsec" };
        }
        if (pubkey !== source.pubkey) return { ok: false, error: "identity_mismatch" };
        return await use(secretKey);
    } catch (error) {
        // Never the message: what threw may have had the key or the password.
        return { ok: false, error: error instanceof Nip49Error ? error.code : "codec-failed" };
    } finally {
        secretKey?.fill(0);
    }
}

type OpenedKey = { ok: true; secretKey: Uint8Array } | OpenSecretKeyFailure;

async function openKey(
    { pubkey, saved, nip49Codec, passkeyUnlock }: SavedSecretKeySource,
    { currentPassword = "", nsec = "" }: SavedSecretKeyProof,
): Promise<OpenedKey> {
    switch (saved.mode) {
        case "encrypted":
            if (!nip49Codec) return { ok: false, error: "nip49_unsupported" };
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
export function keySecurityByteOf(saved: SavedSecretKey): Nip49KeySecurityByte {
    const before = saved.mode === "encrypted" ? readNcryptsecParams(saved.ncryptsec)?.keySecurityByte : undefined;
    return before === 0x00 || before === 0x01 || before === 0x02 ? before : NIP49_KEY_SECURITY_BYTE_INSECURE;
}
