/**
 * NIP-44 encryption through the current login: the shape every login method
 * is brought to, and the checks around what goes to a signer and what comes
 * back from it.
 *
 * Nothing here holds or logs a key, a plaintext or a payload, and no error
 * made here carries one.
 */

/**
 * Encrypts to and decrypts from another account (or the user's own), as the
 * `nip44` of a NIP-07 extension does. `pubkey` is the other side's key, 64
 * lowercase hex characters.
 */
export interface Nip44Cipher {
    encrypt(pubkey: string, plaintext: string): Promise<string>;
    decrypt(pubkey: string, payload: string): Promise<string>;
}

export type Nip44ErrorCode =
    /** The signer of this login cannot encrypt, as with an extension without `nip44`. */
    | "unsupported"
    /** The other side's key is not 64 lowercase hex characters. */
    | "invalid_pubkey"
    /** The text to encrypt is empty or not a string. */
    | "invalid_plaintext"
    /** The text to decrypt is not a NIP-44 version 2 payload. */
    | "invalid_payload"
    /** The signer answered with something that cannot be the result. */
    | "invalid_result";

/** Its `message` is `nip44_<code>`. */
export class Nip44Error extends Error {
    constructor(readonly code: Nip44ErrorCode) {
        super(`nip44_${code}`);
        this.name = "Nip44Error";
    }
}

/** The shortest payload: version, nonce, 32 padded bytes with their length, and the MAC, in base64. */
const MIN_PAYLOAD_LENGTH = 132;

/**
 * Whether the value has the form of a NIP-44 version 2 payload: base64 whose
 * first byte is 2. It does not tell whether the payload can be decrypted.
 */
export function isNip44Payload(value: unknown): value is string {
    return typeof value === "string"
        && value.length >= MIN_PAYLOAD_LENGTH
        && value.length % 4 === 0
        && /^A[g-v][A-Za-z0-9+/]+={0,2}$/.test(value);
}

/** The value's cipher bound to it, or null when it lacks either method. */
export function bindNip44Cipher(value: unknown): Nip44Cipher | null {
    if (typeof value !== "object" || value === null) return null;
    const { encrypt, decrypt } = value as Partial<Nip44Cipher>;
    if (typeof encrypt !== "function" || typeof decrypt !== "function") return null;
    return { encrypt: encrypt.bind(value), decrypt: decrypt.bind(value) };
}
