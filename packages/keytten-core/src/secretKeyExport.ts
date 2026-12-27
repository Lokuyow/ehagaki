import { nsecEncode } from "nostr-tools/nip19";
import { NIP49_ENCRYPT_LOG_N, isNip49PasswordLongEnough } from "./nip49";
import {
    keySecurityByteOf,
    withOpenedSecretKey,
    type OpenSecretKeyFailure,
    type SavedSecretKeyProof,
    type SavedSecretKeySource,
} from "./openSecretKey";

/** What the user gives to have the key written out. What is needed depends on how the key is saved. */
export interface NcryptsecExportProof extends SavedSecretKeyProof {
    /** The password to encrypt with; for an encrypted key, only to use another one. */
    password?: string;
}

export type SecretKeyExportSource = SavedSecretKeySource;
export type NcryptsecExportResult = { ok: true; ncryptsec: string } | OpenSecretKeyFailure;
export type NsecExportResult = { ok: true; nsec: string } | OpenSecretKeyFailure;

/**
 * Writes the account's key out as an ncryptsec (NIP-49), for a backup or
 * another client. Nothing is saved or changed. A backup is never a way around
 * what protects the key: an encrypted key needs its password (and comes back
 * as saved, unless another password is given), one wrapped by a passkey needs
 * the passkey, and one that is not saved needs the nsec typed again. All but
 * the first are encrypted with `password`. Only a plain saved key, which
 * anyone here can read, needs no more.
 */
export async function exportNcryptsec(source: SecretKeyExportSource, proof: NcryptsecExportProof): Promise<NcryptsecExportResult> {
    const { saved, nip49Codec } = source;
    const { password = "" } = proof;
    if (saved.mode === "unavailable") return { ok: false, error: "storage" };
    if (!nip49Codec) return { ok: false, error: "nip49_unsupported" };
    const keepsPassword = saved.mode === "encrypted" && !password;
    if (!keepsPassword && !isNip49PasswordLongEnough(password)) return { ok: false, error: "password_too_short" };
    return withOpenedSecretKey(source, proof, async (secretKey) => {
        if (saved.mode === "encrypted" && !password) return { ok: true, ncryptsec: saved.ncryptsec };
        const ncryptsec = await nip49Codec.encrypt(secretKey, password, {
            logN: NIP49_ENCRYPT_LOG_N,
            keySecurityByte: keySecurityByteOf(saved),
        });
        return { ok: true, ncryptsec };
    });
}

/**
 * Gives the account's key itself, as an nsec, for the user to keep. It asks
 * for the same as {@link exportNcryptsec}: the password or the passkey that
 * protects the saved key. A key that is not saved is refused
 * (`nsec_not_saved`), since the user would have to type it to get it.
 *
 * Whoever sees the nsec has the account for good. Show it to the user only,
 * and keep it nowhere.
 */
export async function exportNsec(
    source: SecretKeyExportSource,
    { currentPassword }: Pick<NcryptsecExportProof, "currentPassword">,
): Promise<NsecExportResult> {
    if (source.saved.mode === "none") return { ok: false, error: "nsec_not_saved" };
    return withOpenedSecretKey(source, { currentPassword }, async (secretKey) => ({ ok: true, nsec: nsecEncode(secretKey) }));
}
