import { afterEach, describe, expect, it, vi } from "vitest";
import { generateSecretKey, getPublicKey } from "nostr-tools";
import { createDeviceBoundClientKeyProtection } from "@ehagaki/nostr-login-core/nip46/clientKeyProtection";
import { createPasskeyUnlock, type PasskeyUnlockRecord } from "@ehagaki/nostr-login-core/passkeyUnlock";
import {
    EHAGAKI_NIP46_CLIENT_KEY_PROTECTION_NAMES,
    EHAGAKI_PASSKEY_UNLOCK_HKDF_INFO,
} from "../../lib/appKeyProtectionNames";

// The values eHagaki has saved data under since before the names became
// arguments. Changing them leaves saved NIP-46 sessions and passkey records
// unreadable, so they are written out here rather than imported.
const SAVED_DATABASE_NAME = "ehagaki-device-keys";
const SAVED_ADDITIONAL_DATA = "ehagaki:nip46-client-key:v1";
const SAVED_HKDF_INFO = "ehagaki passkey unlock v1";

function toBase64Url(bytes: Uint8Array): string {
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function requestResult<T>(request: IDBRequest<T>): Promise<T> {
    return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

function transactionDone(transaction: IDBTransaction): Promise<void> {
    return new Promise((resolve, reject) => {
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error);
    });
}

describe("eHagaki's key protection names", () => {
    afterEach(async () => {
        await requestResult(indexedDB.deleteDatabase(SAVED_DATABASE_NAME));
    });

    it("stay the values eHagaki's saved data uses", () => {
        expect(EHAGAKI_NIP46_CLIENT_KEY_PROTECTION_NAMES).toEqual({
            databaseName: SAVED_DATABASE_NAME,
            additionalData: SAVED_ADDITIONAL_DATA,
        });
        expect(EHAGAKI_PASSKEY_UNLOCK_HKDF_INFO).toBe(SAVED_HKDF_INFO);
    });

    it("open a NIP-46 client key sealed the way eHagaki saved it before", async () => {
        // As the earlier code did: a sealing key in its own database, and the
        // client key sealed with the fixed additional data.
        const open = indexedDB.open(SAVED_DATABASE_NAME, 1);
        open.onupgradeneeded = () => open.result.createObjectStore("keys");
        const database = await requestResult(open);
        const sealingKey = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
        try {
            const transaction = database.transaction("keys", "readwrite");
            const done = transactionDone(transaction);
            transaction.objectStore("keys").put(sealingKey, "nip46-client-key-wrap");
            await done;
        } finally {
            database.close();
        }

        // Test-only value; no real key.
        const clientKey = "02".repeat(32);
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const ciphertext = await crypto.subtle.encrypt(
            { name: "AES-GCM", iv, additionalData: new TextEncoder().encode(SAVED_ADDITIONAL_DATA) },
            sealingKey,
            new Uint8Array(clientKey.match(/../g)!.map((byte) => parseInt(byte, 16))),
        );

        const protection = createDeviceBoundClientKeyProtection({
            indexedDB,
            crypto,
            ...EHAGAKI_NIP46_CLIENT_KEY_PROTECTION_NAMES,
        });
        await expect(protection.unseal({
            version: 1,
            iv: toBase64Url(iv),
            ciphertext: toBase64Url(new Uint8Array(ciphertext)),
        })).resolves.toBe(clientKey);
    });

    it("unlock a passkey record wrapped the way eHagaki saved it before", async () => {
        const secretKey = generateSecretKey();
        const pubkeyHex = getPublicKey(secretKey);
        const prfOutput = crypto.getRandomValues(new Uint8Array(32));

        // As the earlier code did: HKDF of the PRF output with the fixed info,
        // and the key wrapped for the account's public key.
        const material = await crypto.subtle.importKey("raw", prfOutput, "HKDF", false, ["deriveKey"]);
        const wrappingKey = await crypto.subtle.deriveKey(
            { name: "HKDF", hash: "SHA-256", salt: new Uint8Array(0), info: new TextEncoder().encode(SAVED_HKDF_INFO) },
            material,
            { name: "AES-GCM", length: 256 },
            false,
            ["encrypt"],
        );
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const ciphertext = await crypto.subtle.encrypt(
            { name: "AES-GCM", iv, additionalData: new TextEncoder().encode(pubkeyHex) },
            wrappingKey,
            secretKey as Uint8Array<ArrayBuffer>,
        );
        const record: PasskeyUnlockRecord = {
            version: 1,
            credentialId: toBase64Url(crypto.getRandomValues(new Uint8Array(16))),
            prfSalt: toBase64Url(crypto.getRandomValues(new Uint8Array(32))),
            iv: toBase64Url(iv),
            ciphertext: toBase64Url(new Uint8Array(ciphertext)),
        };

        const passkey = createPasskeyUnlock({
            credentials: {
                create: vi.fn(),
                get: vi.fn(async () => ({
                    getClientExtensionResults: () => ({ prf: { results: { first: prfOutput } } }),
                }) as unknown as Credential),
            },
            crypto,
            publicKeyCredential: {},
            isSecureContext: true,
            rpId: "lokuyow.github.io",
            rpName: "eHagaki",
            hkdfInfo: EHAGAKI_PASSKEY_UNLOCK_HKDF_INFO,
        });
        const unlocked = await passkey.unlock(record, pubkeyHex);
        expect(unlocked.ok && Array.from(unlocked.secretKey)).toEqual(Array.from(secretKey));
    });
});
