/**
 * Protects a secret key with a passkey, through the WebAuthn PRF extension.
 * The PRF output of the passkey is stretched with HKDF into an AES-GCM key
 * that wraps the raw secret key. Next to an ncryptsec it is a second way to
 * unlock the key; without one it is the only protection, and the nsec itself
 * is the way back when the passkey is lost or its PRF output changes.
 */

export const PASSKEY_UNLOCK_RECORD_VERSION = 1;

/** What is saved next to the ncryptsec. None of it is secret on its own. */
export interface PasskeyUnlockRecord {
    version: typeof PASSKEY_UNLOCK_RECORD_VERSION;
    /** base64url of the credential's raw id. */
    credentialId: string;
    /** base64url of the 32-byte PRF input. */
    prfSalt: string;
    /** base64url of the 12-byte AES-GCM nonce. */
    iv: string;
    /** base64url of the wrapped 32-byte secret key and its tag. */
    ciphertext: string;
}

export type PasskeyUnlockErrorCode =
    | 'passkey_unsupported'
    | 'passkey_cancelled'
    | 'passkey_prf_unavailable'
    | 'passkey_failed';

/**
 * Where a passkey step failed and why, for telling passkey managers apart:
 * `<step>:<cause>`, such as `create:NotReadableError` or `get:prf-missing`.
 * It holds only a WebAuthn step, an error name or a fixed word: never keys,
 * ids or PRF values.
 */
export type PasskeyFailureDetail = string;

export type PasskeyUnlockOutcome<T> =
    | ({ ok: true } & T)
    | { ok: false; error: PasskeyUnlockErrorCode; detail?: PasskeyFailureDetail };

export interface PasskeyUnlockRegistration {
    pubkeyHex: string;
    /** Shown by the passkey manager; the npub. */
    userName: string;
    displayName: string;
    secretKey: Uint8Array;
}

export interface PasskeyUnlock {
    /** False when this browser clearly cannot use PRF; true when it may. */
    isSupported(): Promise<boolean>;
    /**
     * Creates a passkey and wraps the key with its PRF output, asking for it
     * with a get when create does not return it.
     */
    register(input: PasskeyUnlockRegistration): Promise<PasskeyUnlockOutcome<{ record: PasskeyUnlockRecord }>>;
    /** Asks for the passkey and unwraps the key. */
    unlock(record: PasskeyUnlockRecord, pubkeyHex: string): Promise<PasskeyUnlockOutcome<{ secretKey: Uint8Array }>>;
    /** Tells the passkey manager that this client no longer uses the credential, where supported. */
    forget(record: PasskeyUnlockRecord): void;
}

type PublicKeyCredentialStatics = {
    getClientCapabilities?: () => Promise<Record<string, boolean | undefined>>;
    signalUnknownCredential?: (options: { rpId: string; credentialId: string }) => Promise<void>;
};

export interface PasskeyUnlockEnvironment {
    credentials: Pick<CredentialsContainer, 'create' | 'get'> | undefined;
    crypto: Crypto;
    publicKeyCredential: PublicKeyCredentialStatics | undefined;
    isSecureContext: boolean;
    /** The relying party id: this page's host name. */
    rpId: string;
    rpName: string;
    /**
     * The HKDF info the wrapping key is derived with: the client's own, so
     * a record saved by another client on the same origin does not unlock
     * here. Changing it later leaves every saved record unreadable, so keep
     * it fixed once records are saved.
     */
    hkdfInfo: string;
}

const PRF_SALT_LENGTH = 32;
const PRF_OUTPUT_LENGTH = 32;
const IV_LENGTH = 12;
const SECRET_KEY_LENGTH = 32;
const WEBAUTHN_TIMEOUT_MS = 120_000;

function toBase64Url(bytes: Uint8Array): string {
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(value: string): Uint8Array<ArrayBuffer> | null {
    if (!/^[A-Za-z0-9_-]*$/.test(value)) return null;
    try {
        const binary = atob(value.replace(/-/g, '+').replace(/_/g, '/'));
        const bytes = new Uint8Array(binary.length);
        for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
        return bytes;
    } catch {
        return null;
    }
}

export function serializePasskeyUnlockRecord(record: PasskeyUnlockRecord): string {
    return JSON.stringify(record);
}

/** Reads a saved record; null when it is missing or malformed. */
export function parsePasskeyUnlockRecord(raw: string | null): PasskeyUnlockRecord | null {
    if (!raw) return null;
    try {
        const value = JSON.parse(raw) as Partial<PasskeyUnlockRecord>;
        if (value?.version !== PASSKEY_UNLOCK_RECORD_VERSION) return null;
        const fields = [value.credentialId, value.prfSalt, value.iv, value.ciphertext];
        if (!fields.every((field) => typeof field === 'string' && field.length > 0 && fromBase64Url(field))) {
            return null;
        }
        if (fromBase64Url(value.prfSalt!)!.length !== PRF_SALT_LENGTH) return null;
        if (fromBase64Url(value.iv!)!.length !== IV_LENGTH) return null;
        return {
            version: PASSKEY_UNLOCK_RECORD_VERSION,
            credentialId: value.credentialId!,
            prfSalt: value.prfSalt!,
            iv: value.iv!,
            ciphertext: value.ciphertext!,
        };
    } catch {
        return null;
    }
}

/** A copy of the PRF output, for the caller to wipe. */
function readPrfOutput(credential: Credential | null): Uint8Array<ArrayBuffer> | null | 'disabled' {
    const results = (credential as PublicKeyCredential | null)?.getClientExtensionResults?.() as
        | { prf?: { enabled?: boolean; results?: { first?: BufferSource } } }
        | undefined;
    const prf = results?.prf;
    const first = prf?.results?.first;
    if (first) {
        // A view or a bare ArrayBuffer; `instanceof` would miss buffers from another realm.
        return ArrayBuffer.isView(first)
            ? new Uint8Array(first.buffer.slice(first.byteOffset, first.byteOffset + first.byteLength) as ArrayBuffer)
            : new Uint8Array((first as ArrayBuffer).slice(0));
    }
    return prf?.enabled === false ? 'disabled' : null;
}

/** Whether a new key may be wrapped with it: WebAuthn's PRF gives 32 bytes, and less would protect less. */
function isWholePrfOutput(output: ReturnType<typeof readPrfOutput>): output is Uint8Array<ArrayBuffer> {
    return output instanceof Uint8Array && output.length === PRF_OUTPUT_LENGTH;
}

/** The DOMException name of a failed WebAuthn call, when it looks like one. */
function errorName(error: unknown): string {
    const name = (error as { name?: unknown } | null)?.name;
    return typeof name === 'string' && /^[A-Za-z]{1,40}$/.test(name) ? name : 'Error';
}

function toFailure(step: 'create' | 'get', error: unknown) {
    return { ok: false as const, error: toErrorCode(error), detail: `${step}:${errorName(error)}` };
}

function toErrorCode(error: unknown): PasskeyUnlockErrorCode {
    const name = (error as { name?: unknown } | null)?.name;
    if (name === 'NotAllowedError' || name === 'AbortError') return 'passkey_cancelled';
    if (name === 'NotSupportedError' || name === 'SecurityError') return 'passkey_unsupported';
    return 'passkey_failed';
}

export function createPasskeyUnlock(env: PasskeyUnlockEnvironment): PasskeyUnlock {
    if (typeof env.hkdfInfo !== 'string' || env.hkdfInfo.trim().length === 0) {
        throw new TypeError('Passkey unlock needs an hkdfInfo');
    }
    const hkdfInfo = new TextEncoder().encode(env.hkdfInfo);
    const available = () => env.isSecureContext && !!env.credentials && !!env.publicKeyCredential;

    async function deriveWrappingKey(prfOutput: Uint8Array<ArrayBuffer>): Promise<CryptoKey> {
        const material = await env.crypto.subtle.importKey('raw', prfOutput, 'HKDF', false, ['deriveKey']);
        return env.crypto.subtle.deriveKey(
            { name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(0), info: hkdfInfo },
            material,
            { name: 'AES-GCM', length: 256 },
            false,
            ['encrypt', 'decrypt'],
        );
    }

    async function evaluatePrf(credentialId: Uint8Array<ArrayBuffer>, prfSalt: Uint8Array<ArrayBuffer>) {
        const assertion = await env.credentials!.get({
            publicKey: {
                challenge: env.crypto.getRandomValues(new Uint8Array(32)),
                rpId: env.rpId,
                allowCredentials: [{ type: 'public-key', id: credentialId }],
                userVerification: 'required',
                timeout: WEBAUTHN_TIMEOUT_MS,
                extensions: { prf: { eval: { first: prfSalt } } } as AuthenticationExtensionsClientInputs,
            },
        });
        return readPrfOutput(assertion);
    }

    function forget(record: PasskeyUnlockRecord): void {
        try {
            void env.publicKeyCredential?.signalUnknownCredential?.({
                rpId: env.rpId,
                credentialId: record.credentialId,
            })?.catch(() => undefined);
        } catch {
            // Only a hint to the passkey manager; nothing depends on it.
        }
    }

    return {
        async isSupported() {
            if (!available()) return false;
            try {
                const capabilities = await env.publicKeyCredential?.getClientCapabilities?.();
                return capabilities?.['extension:prf'] !== false;
            } catch {
                return true;
            }
        },

        async register({ pubkeyHex, userName, displayName, secretKey }) {
            if (!available()) return { ok: false, error: 'passkey_unsupported' };
            if (secretKey.length !== SECRET_KEY_LENGTH) return { ok: false, error: 'passkey_failed' };

            const prfSalt = env.crypto.getRandomValues(new Uint8Array(PRF_SALT_LENGTH));
            let credentialId: Uint8Array<ArrayBuffer>;
            let createdPrfOutput: Uint8Array<ArrayBuffer> | null | 'disabled';
            try {
                const credential = await env.credentials!.create({
                    publicKey: {
                        rp: { id: env.rpId, name: env.rpName },
                        // A random handle: the passkey does not need to carry the pubkey.
                        user: { id: env.crypto.getRandomValues(new Uint8Array(16)), name: userName, displayName },
                        challenge: env.crypto.getRandomValues(new Uint8Array(32)),
                        pubKeyCredParams: [
                            { type: 'public-key', alg: -7 },
                            { type: 'public-key', alg: -257 },
                        ],
                        authenticatorSelection: { residentKey: 'preferred', userVerification: 'required' },
                        timeout: WEBAUTHN_TIMEOUT_MS,
                        extensions: { prf: { eval: { first: prfSalt } } } as AuthenticationExtensionsClientInputs,
                    },
                }) as PublicKeyCredential | null;
                if (!credential) return { ok: false, error: 'passkey_failed', detail: 'create:no-credential' };
                credentialId = new Uint8Array(credential.rawId);
                createdPrfOutput = readPrfOutput(credential);
            } catch (error) {
                return toFailure('create', error);
            }

            const record = {
                version: PASSKEY_UNLOCK_RECORD_VERSION,
                credentialId: toBase64Url(credentialId),
                prfSalt: toBase64Url(prfSalt),
            } as const;

            if (createdPrfOutput === 'disabled') {
                forget({ ...record, iv: '', ciphertext: '' });
                return { ok: false, error: 'passkey_prf_unavailable', detail: 'create:prf-disabled' };
            }
            // Many authenticators only answer PRF on get. A passkey that was
            // just created may not be found by get yet (seen with Google
            // Password Manager on Android), so get is asked only when create
            // gave no whole PRF output.
            let prfOutput: Uint8Array<ArrayBuffer> | null | 'disabled' = createdPrfOutput;
            if (!isWholePrfOutput(prfOutput)) {
                try {
                    prfOutput = await evaluatePrf(credentialId, prfSalt);
                } catch (error) {
                    forget({ ...record, iv: '', ciphertext: '' });
                    return toFailure('get', error);
                }
                if (!isWholePrfOutput(prfOutput)) {
                    forget({ ...record, iv: '', ciphertext: '' });
                    return {
                        ok: false,
                        error: 'passkey_prf_unavailable',
                        detail: `get:${prfOutput === 'disabled' ? 'prf-disabled' : 'prf-missing'}`,
                    };
                }
            }

            try {
                const key = await deriveWrappingKey(prfOutput);
                const iv = env.crypto.getRandomValues(new Uint8Array(IV_LENGTH));
                const ciphertext = await env.crypto.subtle.encrypt(
                    { name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(pubkeyHex) },
                    key,
                    secretKey as Uint8Array<ArrayBuffer>,
                );
                return {
                    ok: true,
                    record: { ...record, iv: toBase64Url(iv), ciphertext: toBase64Url(new Uint8Array(ciphertext)) },
                };
            } catch {
                forget({ ...record, iv: '', ciphertext: '' });
                return { ok: false, error: 'passkey_failed', detail: 'wrap:encrypt' };
            } finally {
                prfOutput.fill(0);
            }
        },

        async unlock(record, pubkeyHex) {
            if (!available()) return { ok: false, error: 'passkey_unsupported' };
            const credentialId = fromBase64Url(record.credentialId);
            const prfSalt = fromBase64Url(record.prfSalt);
            const iv = fromBase64Url(record.iv);
            const ciphertext = fromBase64Url(record.ciphertext);
            if (!credentialId || !prfSalt || !iv || !ciphertext) {
                return { ok: false, error: 'passkey_failed', detail: 'record:invalid' };
            }

            let prfOutput: Uint8Array<ArrayBuffer> | null | 'disabled';
            try {
                prfOutput = await evaluatePrf(credentialId, prfSalt);
            } catch (error) {
                return toFailure('get', error);
            }
            if (!prfOutput || prfOutput === 'disabled') {
                return {
                    ok: false,
                    error: 'passkey_prf_unavailable',
                    detail: `get:${prfOutput ? 'prf-disabled' : 'prf-missing'}`,
                };
            }

            try {
                const key = await deriveWrappingKey(prfOutput);
                const plain = await env.crypto.subtle.decrypt(
                    { name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(pubkeyHex) },
                    key,
                    ciphertext,
                );
                const secretKey = new Uint8Array(plain);
                if (secretKey.length === SECRET_KEY_LENGTH) return { ok: true, secretKey };
                secretKey.fill(0);
                return { ok: false, error: 'passkey_failed' };
            } catch {
                // `register` takes 32 bytes only, but earlier versions did not
                // look, so one of another length is still tried first.
                if (!isWholePrfOutput(prfOutput)) {
                    return { ok: false, error: 'passkey_prf_unavailable', detail: 'get:prf-length' };
                }
                // The tag did not match: another passkey, its PRF output changed,
                // or the record was wrapped by a client with another hkdfInfo.
                return { ok: false, error: 'passkey_failed', detail: 'unwrap:prf-changed' };
            } finally {
                prfOutput.fill(0);
            }
        },

        forget,
    };
}
