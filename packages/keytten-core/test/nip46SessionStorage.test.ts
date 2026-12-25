import { afterEach, describe, expect, it, vi } from "vitest";
import {
    createBrowserClientKeyProtection,
    createDeviceBoundClientKeyProtection,
    type ClientKeyProtectionNames,
    type Nip46ClientKeyProtection,
} from "keytten-core/nip46/clientKeyProtection";
import {
    cancelPendingNip46SessionWrites,
    clearNip46Session,
    loadNip46Session,
    writeNip46Session,
} from "keytten-core/nip46/sessionStorage";
import type { Nip46SessionData } from "keytten-core/nip46/types";
import { Nip46Service } from "keytten-core/nip46Service";
import { MockStorage, TEST_STORAGE_KEYS } from "./support";

const PUBKEY = "ab".repeat(32);
const OTHER = "ef".repeat(32);
const CLIENT_KEY = "01".repeat(32);

// Test-only values; no real keys.
const session: Nip46SessionData = {
    clientSecretKeyHex: CLIENT_KEY,
    remoteSignerPubkey: "cd".repeat(32),
    relays: ["wss://relay.example.com/"],
    userPubkey: PUBKEY,
    relayResolution: "signer-negotiated",
};

const ADDITIONAL_DATA = "test:nip46-client-key:v1";

let databaseCount = 0;
function createProtection(
    databaseName = `nip46-device-keys-test-${++databaseCount}`,
    additionalData = ADDITIONAL_DATA,
): Nip46ClientKeyProtection {
    return createDeviceBoundClientKeyProtection({ indexedDB, crypto: globalThis.crypto, databaseName, additionalData });
}

function stored(storage: Storage, pubkey = PUBKEY): Record<string, unknown> {
    return JSON.parse(storage.getItem(TEST_STORAGE_KEYS.nip46Session(pubkey)) ?? "null");
}

afterEach(() => {
    vi.restoreAllMocks();
});

describe("nip46 session storage without protection", () => {
    it("reads back a written session for the account", async () => {
        const storage = new MockStorage();

        await writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session);

        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY)).toEqual(session);
        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, OTHER)).toBeNull();
    });

    it("drops unusable relays and an unknown relay resolution when reading", async () => {
        const storage = new MockStorage();
        storage.setItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY), JSON.stringify({
            ...session,
            relays: ["wss://relay.example.com/", "http://not-a-relay.example.com", 42],
            relayResolution: "something-else",
        }));

        const { relayResolution, ...expected } = session;
        void relayResolution;
        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY)).toEqual(expected);
    });

    it.each([
        ["not JSON", "{"],
        ["missing fields", JSON.stringify({ userPubkey: PUBKEY })],
        ["null", "null"],
        ["a malformed sealed key", JSON.stringify({ ...session, clientSecretKeyHex: undefined, sealedClientSecretKey: { version: 2 } })],
    ])("reads %s as no session", async (_label, value) => {
        const storage = new MockStorage();
        storage.setItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY), value);

        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY)).toBeNull();
    });

    it("clears only the account's session", async () => {
        const storage = new MockStorage();
        await writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session);
        await writeNip46Session(storage, TEST_STORAGE_KEYS, OTHER, { ...session, userPubkey: OTHER });

        clearNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY);

        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY)).toBeNull();
        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, OTHER)).not.toBeNull();
    });

    it("reads a sealed session as none", async () => {
        const storage = new MockStorage();
        await writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, createProtection());

        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY)).toBeNull();
    });
});

describe("nip46 session storage with protection", () => {
    it("saves the client key sealed, never in the clear", async () => {
        const storage = new MockStorage();
        const protection = createProtection();

        await writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, protection);

        const raw = storage.getItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY)) ?? "";
        expect(raw).not.toContain(CLIENT_KEY);
        expect(stored(storage)).toMatchObject({
            remoteSignerPubkey: session.remoteSignerPubkey,
            relays: session.relays,
            userPubkey: PUBKEY,
            sealedClientSecretKey: { version: 1 },
        });
        expect(stored(storage)).not.toHaveProperty("clientSecretKeyHex");
        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, protection)).toEqual(session);
    });

    it("writes at once once the key is sealed, and keeps the newest write", async () => {
        const storage = new MockStorage();
        const protection = createProtection();
        await writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, protection);

        const relays = ["wss://other.example.com/"];
        void writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, { ...session, relays }, protection);

        expect(stored(storage).relays).toEqual(relays);
    });

    it("drops a pending write when the session is cleared first", async () => {
        const storage = new MockStorage();
        const pending = writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, createProtection());

        clearNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY);
        await pending;

        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY))).toBeNull();
    });

    it("drops a pending write when another wrapper of the same storage clears it", async () => {
        const backing = new MockStorage();
        const wrap = (): Storage => ({
            get length() { return backing.length; },
            clear: () => backing.clear(),
            getItem: (key) => backing.getItem(key),
            key: (index) => backing.key(index),
            removeItem: (key) => backing.removeItem(key),
            setItem: (key, value) => backing.setItem(key, value),
        });
        const pending = writeNip46Session(wrap(), TEST_STORAGE_KEYS, PUBKEY, session, createProtection());

        clearNip46Session(wrap(), TEST_STORAGE_KEYS, PUBKEY);
        await pending;

        expect(backing.getItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY))).toBeNull();
    });

    it("drops every pending write when they are cancelled", async () => {
        const storage = new MockStorage();
        const pending = writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, createProtection());

        cancelPendingNip46SessionWrites();
        storage.removeItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY));
        await pending;

        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY))).toBeNull();
    });

    it("forgets the sealed key when the session is cleared", async () => {
        const storage = new MockStorage();
        const protection = createProtection();
        await writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, protection);

        clearNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY);
        const pending = writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, protection);

        // Without a remembered sealed key the write waits for sealing again.
        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY))).toBeNull();
        await pending;
        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, protection)).toEqual(session);
    });

    it("does not reject when storage refuses the sealed write", async () => {
        const storage = new MockStorage();
        vi.spyOn(console, "warn").mockImplementation(() => {});
        vi.spyOn(storage, "setItem").mockImplementation(() => {
            throw new DOMException("full", "QuotaExceededError");
        });

        await expect(writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, createProtection())).resolves.toBeUndefined();
        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY))).toBeNull();
    });

    it("does not throw when storage refuses a write with the key already sealed", async () => {
        const storage = new MockStorage();
        const protection = createProtection();
        await writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, protection);
        vi.spyOn(storage, "setItem").mockImplementation(() => {
            throw new DOMException("full", "QuotaExceededError");
        });
        const warn = vi.fn();

        const relays = ["wss://other.example.com/"];
        await expect(writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, { ...session, relays }, protection, { warn }))
            .resolves.toBeUndefined();
        expect(warn).toHaveBeenCalledWith("nip46_session_write_failed", { stage: "write", reason: "storage" });
        expect(stored(storage).relays).toEqual(session.relays);
    });

    it("drops a pending write when a newer write lands first", async () => {
        const storage = new MockStorage();
        const protection = createProtection();
        const first = writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, protection);
        const second = writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, { ...session, relays: ["wss://newer.example.com/"] }, protection);

        await Promise.all([first, second]);

        expect(stored(storage).relays).toEqual(["wss://newer.example.com/"]);
    });

    it("seals a session saved in the clear by an older version", async () => {
        const storage = new MockStorage();
        const protection = createProtection();
        storage.setItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY), JSON.stringify(session));

        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, protection)).toEqual(session);

        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY))).not.toContain(CLIENT_KEY);
        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, protection)).toEqual(session);
    });

    it("leaves an older session in the clear when sealing fails", async () => {
        const storage = new MockStorage();
        const raw = JSON.stringify(session);
        storage.setItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY), raw);
        const protection: Nip46ClientKeyProtection = {
            seal: () => Promise.reject(new Error("no IndexedDB")),
            unseal: () => Promise.reject(new Error("no IndexedDB")),
        };

        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, protection)).toEqual(session);
        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY))).toBe(raw);
    });

    it("saves in the clear when sealing fails, so the login survives a reload", async () => {
        const storage = new MockStorage();
        vi.spyOn(console, "warn").mockImplementation(() => {});
        const protection: Nip46ClientKeyProtection = {
            seal: () => Promise.reject(new Error("no IndexedDB")),
            unseal: () => Promise.reject(new Error("no IndexedDB")),
        };

        await writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, protection);

        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY)).toEqual(session);
    });

    it("reads as no session when this browser no longer has the sealing key", async () => {
        const storage = new MockStorage();
        vi.spyOn(console, "warn").mockImplementation(() => {});
        await writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, createProtection());

        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, createProtection())).toBeNull();
        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY))).not.toBeNull();
    });

    it("shares one sealing key between protections on the same database", async () => {
        const storage = new MockStorage();
        const databaseName = `nip46-device-keys-shared-${++databaseCount}`;
        await writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, createProtection(databaseName));

        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, createProtection(databaseName))).toEqual(session);
    });
});

describe("device-bound client key protection", () => {
    it("keeps the sealing key in the database it is given", async () => {
        const databaseName = `nip46-device-keys-named-${++databaseCount}`;
        await createProtection(databaseName).seal(CLIENT_KEY);

        const names = (await indexedDB.databases()).map((database) => database.name);
        expect(names).toContain(databaseName);
    });

    it("does not open a key sealed with other additional data, even with the same sealing key", async () => {
        const databaseName = `nip46-device-keys-aad-${++databaseCount}`;
        const sealed = await createProtection(databaseName, "one:nip46-client-key:v1").seal(CLIENT_KEY);

        await expect(createProtection(databaseName, "other:nip46-client-key:v1").unseal(sealed)).rejects.toThrow();
        await expect(createProtection(databaseName, "one:nip46-client-key:v1").unseal(sealed)).resolves.toBe(CLIENT_KEY);
    });

    it("fails with client_key_protection_unavailable when this browser has no sealing key yet", async () => {
        const sealed = await createProtection().seal(CLIENT_KEY);

        await expect(createProtection().unseal(sealed)).rejects.toMatchObject({
            code: "client_key_protection_unavailable",
            message: "NIP-46 client key protection is not set up in this browser",
        });
    });

    it("refuses to seal a client key that is not 32 bytes, with client_key_invalid", async () => {
        await expect(createProtection().seal("ab".repeat(31))).rejects.toMatchObject({ code: "client_key_invalid" });
    });

    it("does not open a key sealed under another database name, which has its own sealing key", async () => {
        const sealed = await createProtection().seal(CLIENT_KEY);
        const other = createProtection();
        // Give the other database a sealing key, so the failure is the wrong key, not a missing one.
        await expect(other.unseal(await other.seal(CLIENT_KEY))).resolves.toBe(CLIENT_KEY);

        await expect(other.unseal(sealed)).rejects.toThrow();
        await expect(other.unseal(sealed)).rejects.not.toThrow("not set up in this browser");
    });

    it.each([
        ["no database name", { additionalData: ADDITIONAL_DATA }],
        ["an empty database name", { databaseName: "", additionalData: ADDITIONAL_DATA }],
        ["no additional data", { databaseName: "nip46-device-keys-missing" }],
        ["empty additional data", { databaseName: "nip46-device-keys-missing", additionalData: "" }],
        ["a blank database name", { databaseName: "  ", additionalData: ADDITIONAL_DATA }],
        ["blank additional data", { databaseName: "nip46-device-keys-missing", additionalData: " " }],
    ])("refuses %s, so no client falls back to another client's names", (_label, names) => {
        const env = { indexedDB, crypto: globalThis.crypto, ...names } as Parameters<typeof createDeviceBoundClientKeyProtection>[0];
        expect(() => createDeviceBoundClientKeyProtection(env)).toThrow(TypeError);
        expect(() => createBrowserClientKeyProtection(names as ClientKeyProtectionNames)).toThrow(TypeError);
    });

    it("the browser's protection uses the names it is given", async () => {
        const names = { databaseName: `nip46-device-keys-browser-${++databaseCount}`, additionalData: ADDITIONAL_DATA };
        const sealed = await createBrowserClientKeyProtection(names)!.seal(CLIENT_KEY);

        await expect(createProtection(names.databaseName).unseal(sealed)).resolves.toBe(CLIENT_KEY);
    });

    it("finds a key that another tab created after it first looked", async () => {
        const databaseName = `nip46-device-keys-late-${++databaseCount}`;
        const reader = createProtection(databaseName);
        const writer = createProtection(databaseName);
        const storage = new MockStorage();
        storage.setItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY), JSON.stringify({
            ...session,
            clientSecretKeyHex: undefined,
            sealedClientSecretKey: { version: 1, iv: "AAAAAAAAAAAAAAAA", ciphertext: "AAAA" },
        }));
        vi.spyOn(console, "warn").mockImplementation(() => {});
        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, reader)).toBeNull();

        await writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, writer);

        expect(await loadNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, reader)).toEqual(session);
    });
});

describe("Nip46Service saved sessions", () => {
    it("opens a sealed session with the service's own protection, and clears it", async () => {
        const storage = new MockStorage();
        const protection = createProtection();
        const service = new Nip46Service({ storageKeys: TEST_STORAGE_KEYS, clientMetadata: { name: "test" }, clientKeyProtection: protection });
        await writeNip46Session(storage, TEST_STORAGE_KEYS, PUBKEY, session, protection);

        expect(await Nip46Service.loadSession(storage, TEST_STORAGE_KEYS, PUBKEY)).toBeNull();
        expect(await service.loadSavedSession(storage, PUBKEY)).toEqual(session);

        service.clearSavedSession(storage, PUBKEY);
        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(PUBKEY))).toBeNull();
        expect(await service.loadSavedSession(storage, PUBKEY)).toBeNull();
    });
});
