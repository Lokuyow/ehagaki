/** Cost (scrypt N = 2^LOG_N) used when eHagaki encrypts a key: 64 MiB of memory. */
export const NIP49_ENCRYPT_LOG_N = 16;

/**
 * Highest cost accepted when decrypting. Each step doubles the memory scrypt
 * needs (18: 256 MiB); a larger value from another client could crash a phone tab.
 */
export const NIP49_MAX_LOG_N = 18;

/*
 * NIP-49 key security byte: what the encrypting client knows about how the key
 * was handled before. Pick by what the client did with the key:
 * - INSECURE (0x00): the key was ever shown, pasted, saved or sent as a plain
 *   nsec. Choose this for a key a user typed or pasted in, or one stored in
 *   the clear before (eHagaki: every key it encrypts).
 * - SECURE (0x01): the key never existed unencrypted outside this client's
 *   memory, for example one generated here and encrypted at once.
 * - UNKNOWN (0x02): the client cannot tell.
 * When re-encrypting an ncryptsec, keep its byte (`readNcryptsecParams`).
 */
/** The key was handled insecurely: shown, pasted or stored as a plain nsec. */
export const NIP49_KEY_SECURITY_BYTE_INSECURE = 0x00;
/** The key never existed unencrypted outside this client's memory. */
export const NIP49_KEY_SECURITY_BYTE_SECURE = 0x01;
/** The client does not know how the key was handled. */
export const NIP49_KEY_SECURITY_BYTE_UNKNOWN = 0x02;

export const NIP49_MIN_PASSWORD_LENGTH = 8;

/**
 * Whether a new password is long enough. Characters are counted after NFKC,
 * the normalization NIP-49 applies before scrypt.
 */
export function isNip49PasswordLongEnough(password: string): boolean {
    return [...password.normalize('NFKC')].length >= NIP49_MIN_PASSWORD_LENGTH;
}

export type Nip49KeySecurityByte = 0x00 | 0x01 | 0x02;

/** Options for {@link Nip49Codec.decrypt}. */
export interface Nip49DecryptOptions {
    /**
     * Highest cost to accept, as `decryptNcryptsec` checked it. A codec that
     * checks the cost itself uses this limit. Default: `NIP49_MAX_LOG_N`.
     */
    maxLogN?: number;
}

/**
 * The cost limit to use: `NIP49_MAX_LOG_N` when none is given. A limit that is
 * not a whole number from 0 to 255 (the range of the cost byte) is a mistake
 * that would turn the check off, so it throws a `TypeError`. A codec that
 * hands `decrypt` to a worker can call this first, so a bad limit fails the
 * same way on either thread.
 */
export function resolveNip49MaxLogN(maxLogN: number | undefined): number {
    if (maxLogN === undefined) return NIP49_MAX_LOG_N;
    if (!Number.isInteger(maxLogN) || maxLogN < 0 || maxLogN > 255) {
        throw new TypeError("maxLogN must be a whole number from 0 to 255");
    }
    return maxLogN;
}

export interface Nip49EncryptOptions {
    logN: number;
    keySecurityByte: Nip49KeySecurityByte;
}

/**
 * Encrypts and decrypts NIP-49 `ncryptsec` keys. scrypt is slow on purpose, so
 * implementations should run it off the UI thread. Failures reject with a
 * {@link Nip49Error}.
 *
 * This is what a codec implements (`createInlineNip49Codec`, or a worker
 * around it). To unlock a saved or pasted ncryptsec, call
 * {@link decryptNcryptsec} with the codec rather than `decrypt`: it checks
 * the format and refuses a cost that could exhaust memory before scrypt runs.
 */
export interface Nip49Codec {
    encrypt(secretKey: Uint8Array, password: string, options: Nip49EncryptOptions): Promise<string>;
    /**
     * For implementations and {@link decryptNcryptsec}; callers use
     * {@link decryptNcryptsec}, which passes its cost limit in `options`.
     */
    decrypt(ncryptsec: string, password: string, options?: Nip49DecryptOptions): Promise<Uint8Array>;
}

export type Nip49ErrorCode =
    | 'wrong-password'
    | 'invalid-ncryptsec'
    | 'cost-too-high'
    | 'codec-failed';

export class Nip49Error extends Error {
    constructor(readonly code: Nip49ErrorCode) {
        super(code);
        this.name = 'Nip49Error';
    }
}

export function isNip49ErrorCode(value: unknown): value is Nip49ErrorCode {
    return value === 'wrong-password'
        || value === 'invalid-ncryptsec'
        || value === 'cost-too-high'
        || value === 'codec-failed';
}

const NCRYPTSEC_PREFIX = 'ncryptsec1';
const BECH32_CHARSET = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
// version, LOG_N, salt (16), nonce (24), key security byte, ciphertext (32 + 16 tag)
const NCRYPTSEC_BYTE_LENGTH = 1 + 1 + 16 + 24 + 1 + 48;
const NCRYPTSEC_DATA_WORDS = Math.ceil((NCRYPTSEC_BYTE_LENGTH * 8) / 5);
const BECH32_CHECKSUM_WORDS = 6;
const NCRYPTSEC_LENGTH = NCRYPTSEC_PREFIX.length + NCRYPTSEC_DATA_WORDS + BECH32_CHECKSUM_WORDS;
const KEY_SECURITY_BYTE_OFFSET = 1 + 1 + 16 + 24;
const BECH32_GENERATORS = [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3];

function bech32Polymod(values: number[]): number {
    let checksum = 1;
    for (const value of values) {
        const top = checksum >> 25;
        checksum = ((checksum & 0x1ffffff) << 5) ^ value;
        BECH32_GENERATORS.forEach((generator, index) => {
            if ((top >> index) & 1) checksum ^= generator;
        });
    }
    return checksum;
}

function hasValidBech32Checksum(prefix: string, words: number[]): boolean {
    const expandedPrefix = [
        ...[...prefix].map((char) => char.charCodeAt(0) >> 5),
        0,
        ...[...prefix].map((char) => char.charCodeAt(0) & 31),
    ];
    return bech32Polymod([...expandedPrefix, ...words]) === 1;
}

/** Whether `value` is meant to be an ncryptsec (it may still be malformed). */
export function isNcryptsec(value: string | null | undefined): boolean {
    return typeof value === 'string' && value.trim().toLowerCase().startsWith(NCRYPTSEC_PREFIX);
}

/**
 * Reads the cost and key security byte of an ncryptsec without running scrypt,
 * so an oversized cost can be refused before any memory is allocated. Returns
 * null when the value is not a well-formed version 2 ncryptsec (wrong length,
 * characters, bech32 checksum or version, or no cost).
 */
export function readNcryptsecParams(
    ncryptsec: string,
): { logN: number; keySecurityByte: number } | null {
    const value = ncryptsec.trim();
    const lower = value.toLowerCase();
    // Beyond ASCII there are letters that become an ASCII one in lower case.
    if (/[^!-~]/.test(value) || (value !== lower && value !== value.toUpperCase())) return null;
    if (lower.length !== NCRYPTSEC_LENGTH || !lower.startsWith(NCRYPTSEC_PREFIX)) return null;

    const words: number[] = [];
    for (const char of lower.slice(NCRYPTSEC_PREFIX.length)) {
        const word = BECH32_CHARSET.indexOf(char);
        if (word < 0) return null;
        words.push(word);
    }
    if (!hasValidBech32Checksum(NCRYPTSEC_PREFIX.slice(0, -1), words)) return null;

    const bytes: number[] = [];
    let accumulator = 0;
    let bits = 0;
    for (const word of words.slice(0, NCRYPTSEC_DATA_WORDS)) {
        accumulator = (accumulator << 5) | word;
        bits += 5;
        if (bits >= 8) {
            bits -= 8;
            bytes.push((accumulator >> bits) & 0xff);
        }
        accumulator &= (1 << bits) - 1;
    }
    // What is left after the last byte only fills up the last character.
    if (bytes.length !== NCRYPTSEC_BYTE_LENGTH || bytes[0] !== 0x02 || accumulator !== 0) return null;
    // scrypt needs a cost of at least 2^1.
    if (bytes[1] < 1) return null;

    return { logN: bytes[1], keySecurityByte: bytes[KEY_SECURITY_BYTE_OFFSET] };
}

/**
 * Decrypts an ncryptsec after checking its format and refusing a cost above
 * `maxLogN` (default `NIP49_MAX_LOG_N`), so a hostile or oversized value
 * never reaches scrypt. This is the way to unlock an ncryptsec. The limit is
 * passed on to the codec, so a codec that checks the cost too uses the same
 * one. A `maxLogN` that is not a whole number from 0 to 255 throws a
 * `TypeError`.
 */
export async function decryptNcryptsec(
    codec: Nip49Codec,
    ncryptsec: string,
    password: string,
    maxLogN?: number,
): Promise<Uint8Array> {
    const limit = resolveNip49MaxLogN(maxLogN);
    const params = readNcryptsecParams(ncryptsec);
    if (!params) throw new Nip49Error('invalid-ncryptsec');
    if (params.logN > limit) throw new Nip49Error('cost-too-high');
    try {
        return await codec.decrypt(ncryptsec.trim(), password, { maxLogN: limit });
    } catch (error) {
        throw error instanceof Nip49Error ? error : new Nip49Error('codec-failed');
    }
}

/**
 * A codec that runs nostr-tools' NIP-49 on the calling thread. scrypt blocks
 * that thread for about a second at the default cost, so the app runs this
 * inside a worker and uses it directly only where workers are unavailable.
 *
 * Its `decrypt` refuses a malformed value and a cost above the limit itself
 * (`options.maxLogN`, default `NIP49_MAX_LOG_N`), so a direct call is as
 * safe as {@link decryptNcryptsec}, and a higher limit given to
 * {@link decryptNcryptsec} reaches it.
 */
export function createInlineNip49Codec(): Nip49Codec {
    // scrypt is large, so it loads only when a key is encrypted or decrypted.
    const loadNip49 = () => import('nostr-tools/nip49').catch(() => {
        throw new Nip49Error('codec-failed');
    });
    return {
        async encrypt(secretKey, password, options) {
            const { encrypt } = await loadNip49();
            try {
                return encrypt(secretKey, password, options.logN, options.keySecurityByte);
            } catch {
                throw new Nip49Error('codec-failed');
            }
        },
        async decrypt(ncryptsec, password, options = {}) {
            const maxLogN = resolveNip49MaxLogN(options.maxLogN);
            const params = readNcryptsecParams(ncryptsec);
            if (!params) throw new Nip49Error('invalid-ncryptsec');
            if (params.logN > maxLogN) throw new Nip49Error('cost-too-high');
            // A failed load is not a wrong password, so it is outside the try.
            const { decrypt } = await loadNip49();
            try {
                return decrypt(ncryptsec.trim(), password);
            } catch (error) {
                // A RangeError is scrypt failing to allocate its memory, not a
                // wrong password: saying so would only make the user retry.
                if (error instanceof RangeError) throw new Nip49Error('codec-failed');
                // The format and checksum were checked above, so another failure
                // here is the XChaCha20-Poly1305 tag: the password is wrong.
                throw new Nip49Error('wrong-password');
            }
        },
    };
}
