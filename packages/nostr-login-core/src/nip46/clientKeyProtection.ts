/**
 * Keeps the NIP-46 client secret key out of storage in the clear. The saved
 * session holds the key sealed with AES-GCM under a key that never leaves
 * this browser: it is created non-extractable and kept in IndexedDB, so a
 * copy of the storage (a profile backup, a file read off the disk, a pasted
 * localStorage dump) does not carry a usable client key. Script running on
 * the same origin can still use it, as it could use the live session.
 */

import { Nip46Error, NIP46_ERROR_MESSAGES } from '../nip46ErrorMessages';

export const SEALED_NIP46_CLIENT_KEY_VERSION = 1;

/** The sealed client key in a saved session. None of it is secret on its own. */
export interface SealedNip46ClientKey {
    version: typeof SEALED_NIP46_CLIENT_KEY_VERSION;
    /** base64url of the 12-byte AES-GCM nonce. */
    iv: string;
    /** base64url of the sealed 32-byte client key and its tag. */
    ciphertext: string;
}

export interface Nip46ClientKeyProtection {
    seal(clientSecretKeyHex: string): Promise<SealedNip46ClientKey>;
    /** Rejects when this browser no longer has the key the value was sealed with. */
    unseal(sealed: SealedNip46ClientKey): Promise<string>;
}

/**
 * The names a client keeps its sealing key and sealed values under. Each
 * client passes its own, so two clients on the same origin do not share a
 * sealing key. Changing either one later leaves every saved session sealed
 * with the old one unreadable, so keep them fixed once data is saved.
 */
export interface ClientKeyProtectionNames {
    /** The IndexedDB database the sealing key is kept in. */
    databaseName: string;
    /**
     * Bound to every sealed value as AES-GCM additional data, so a value
     * sealed for this use cannot be opened as anything else.
     */
    additionalData: string;
}

const DEVICE_KEY_DATABASE_VERSION = 1;
const DEVICE_KEY_STORE = 'keys';
const NIP46_CLIENT_KEY_WRAP_ID = 'nip46-client-key-wrap';
const CLIENT_SECRET_KEY_HEX = /^[0-9a-f]{64}$/;

export function isSealedNip46ClientKey(value: unknown): value is SealedNip46ClientKey {
    if (!value || typeof value !== 'object') return false;
    const sealed = value as Partial<SealedNip46ClientKey>;
    return sealed.version === SEALED_NIP46_CLIENT_KEY_VERSION
        && typeof sealed.iv === 'string'
        && typeof sealed.ciphertext === 'string';
}

function toBase64Url(bytes: Uint8Array): string {
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(value: string): Uint8Array<ArrayBuffer> {
    const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, '='));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return bytes;
}

function hexToBytes(hex: string): Uint8Array<ArrayBuffer> {
    const bytes = new Uint8Array(hex.length / 2);
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    return bytes;
}

function bytesToHex(bytes: Uint8Array): string {
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function requestResult<T>(request: IDBRequest<T>): Promise<T> {
    return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error ?? new Error('IndexedDB request failed'));
    });
}

function transactionDone(transaction: IDBTransaction): Promise<void> {
    return new Promise((resolve, reject) => {
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error ?? new Error('IndexedDB transaction failed'));
        transaction.onabort = () => reject(transaction.error ?? new Error('IndexedDB transaction aborted'));
    });
}

export interface DeviceBoundClientKeyProtectionEnv extends ClientKeyProtectionNames {
    indexedDB: IDBFactory;
    crypto: Crypto;
}

function requireName(value: unknown, name: keyof ClientKeyProtectionNames): string {
    if (typeof value !== 'string' || value.trim().length === 0) {
        throw new TypeError(`NIP-46 client key protection needs a ${name}`);
    }
    return value;
}

/**
 * Seals with an AES-GCM key created in this browser and kept, non-extractable,
 * in its own small IndexedDB database. Keep the database apart from the
 * client's own, so its version never has to move with the app schema.
 */
export function createDeviceBoundClientKeyProtection(
    env: DeviceBoundClientKeyProtectionEnv,
): Nip46ClientKeyProtection {
    const databaseName = requireName(env.databaseName, 'databaseName');
    const additionalData = new TextEncoder().encode(requireName(env.additionalData, 'additionalData'));
    let existingKey: Promise<CryptoKey | null> | null = null;
    let sealingKey: Promise<CryptoKey> | null = null;

    const openDatabase = async (): Promise<IDBDatabase> => {
        const request = env.indexedDB.open(databaseName, DEVICE_KEY_DATABASE_VERSION);
        request.onupgradeneeded = () => {
            if (!request.result.objectStoreNames.contains(DEVICE_KEY_STORE)) {
                request.result.createObjectStore(DEVICE_KEY_STORE);
            }
        };
        const database = await requestResult(request);
        // Another tab may need a newer version; never hold it up.
        database.onversionchange = () => database.close();
        return database;
    };

    const readKey = async (): Promise<CryptoKey | null> => {
        const database = await openDatabase();
        try {
            const transaction = database.transaction(DEVICE_KEY_STORE, 'readonly');
            const stored = await requestResult(transaction.objectStore(DEVICE_KEY_STORE).get(NIP46_CLIENT_KEY_WRAP_ID));
            return stored instanceof CryptoKey ? stored : null;
        } finally {
            database.close();
        }
    };

    const createKey = async (): Promise<CryptoKey> => {
        const created = await env.crypto.subtle.generateKey(
            { name: 'AES-GCM', length: 256 },
            false,
            ['encrypt', 'decrypt'],
        );
        const database = await openDatabase();
        try {
            // Another tab may have stored its key since we looked: keep the
            // first one, so every tab seals with the same key.
            const transaction = database.transaction(DEVICE_KEY_STORE, 'readwrite');
            const store = transaction.objectStore(DEVICE_KEY_STORE);
            const done = transactionDone(transaction);
            let key = created;
            // Put from the request callback, so the transaction is still active.
            const lookup = store.get(NIP46_CLIENT_KEY_WRAP_ID);
            lookup.onsuccess = () => {
                if (lookup.result instanceof CryptoKey) key = lookup.result;
                else store.put(created, NIP46_CLIENT_KEY_WRAP_ID);
            };
            await done;
            return key;
        } finally {
            database.close();
        }
    };

    const getExistingKey = (): Promise<CryptoKey | null> => {
        // Only a found key is kept: another tab may create one later.
        existingKey ??= readKey().then(
            (key) => {
                if (!key) existingKey = null;
                return key;
            },
            (error) => {
                existingKey = null;
                throw error;
            },
        );
        return existingKey;
    };

    const getSealingKey = (): Promise<CryptoKey> => {
        sealingKey ??= getExistingKey()
            .then((key) => key ?? createKey())
            .then((key) => {
                existingKey = Promise.resolve(key);
                return key;
            })
            .catch((error) => {
                sealingKey = null;
                throw error;
            });
        return sealingKey;
    };

    return {
        async seal(clientSecretKeyHex) {
            if (!CLIENT_SECRET_KEY_HEX.test(clientSecretKeyHex)) {
                throw new Nip46Error('client_key_invalid', NIP46_ERROR_MESSAGES.clientKeyInvalid);
            }
            const key = await getSealingKey();
            const iv = env.crypto.getRandomValues(new Uint8Array(12));
            const plain = hexToBytes(clientSecretKeyHex);
            try {
                const ciphertext = await env.crypto.subtle.encrypt(
                    { name: 'AES-GCM', iv, additionalData },
                    key,
                    plain,
                );
                return {
                    version: SEALED_NIP46_CLIENT_KEY_VERSION,
                    iv: toBase64Url(iv),
                    ciphertext: toBase64Url(new Uint8Array(ciphertext)),
                };
            } finally {
                plain.fill(0);
            }
        },
        async unseal(sealed) {
            const key = await getExistingKey();
            if (!key) throw new Nip46Error('client_key_protection_unavailable', NIP46_ERROR_MESSAGES.clientKeyProtectionUnavailable);
            const plain = new Uint8Array(await env.crypto.subtle.decrypt(
                { name: 'AES-GCM', iv: fromBase64Url(sealed.iv), additionalData },
                key,
                fromBase64Url(sealed.ciphertext),
            ));
            try {
                if (plain.length !== 32) throw new Nip46Error('client_key_invalid', NIP46_ERROR_MESSAGES.clientKeyInvalid);
                return bytesToHex(plain);
            } finally {
                plain.fill(0);
            }
        },
    };
}

/**
 * The browser's protection under the client's own names, or none where
 * IndexedDB or WebCrypto is missing.
 */
export function createBrowserClientKeyProtection(
    names: ClientKeyProtectionNames,
): Nip46ClientKeyProtection | undefined {
    const databaseName = requireName(names?.databaseName, 'databaseName');
    const additionalData = requireName(names?.additionalData, 'additionalData');
    const indexedDB = globalThis.indexedDB;
    const crypto = globalThis.crypto;
    if (!indexedDB || !crypto?.subtle) return undefined;
    return createDeviceBoundClientKeyProtection({ indexedDB, crypto, databaseName, additionalData });
}
