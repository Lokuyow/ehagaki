import { describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey, nip19, verifyEvent, type EventTemplate } from "nostr-tools";
import { createStorageLoginAccountRecord } from "keytten-core/loginAccounts";
import {
    createLoginSession,
    createStorageLoginSessionRecord,
    type LoginSessionOptions,
    type Nip07Port,
    type Nip46Port,
    type NosskeyPort,
} from "keytten-core/loginSession";
import type { Nip07AuthService } from "keytten-core/nip07AuthService";
import { Nip46Error } from "keytten-core/nip46ErrorMessages";
import type { NosskeyService } from "keytten-core/nosskey/nosskeyService";
import type { Nip46ClientKeyProtection } from "keytten-core/nip46/clientKeyProtection";
import { clearNip46Session, loadNip46Session, writeNip46Session } from "keytten-core/nip46/sessionStorage";
import { createInlineNip49Codec, Nip49Error, type Nip49Codec } from "keytten-core/nip49";
import type { PasskeyUnlock } from "keytten-core/passkeyUnlock";
import { createLoginStorageKeys, type LoginStorageKeys } from "keytten-core/storageKeys";
import { createDeferred, MockStorage, TEST_STORAGE_KEYS, withLogN } from "./support";
import { AuthenticationRequiredError } from "keytten-core/sessionLiveness";

const RECORD_KEY = "test:session";
const PASSWORD = "correct horse battery";

function account() {
    const key = generateSecretKey();
    return { key, nsec: nip19.nsecEncode(key), pubkey: getPublicKey(key) };
}

function create(storage: Storage, overrides: Partial<LoginSessionOptions> = {}) {
    return createLoginSession({
        storage,
        storageKeys: TEST_STORAGE_KEYS,
        record: createStorageLoginSessionRecord(storage, RECORD_KEY),
        logger: { error: vi.fn() },
        nsec: { nip49Codec: createInlineNip49Codec() },
        ...overrides,
    });
}

async function signNote(session: ReturnType<typeof create>) {
    const signer = await session.createAuthService().getEventSigner(session.session.value.pubkey);
    return signer.signEvent({ kind: 1, content: "hello", tags: [], created_at: 1 });
}

/** A NIP-07 extension whose key reads can be held back, and whose key can be switched. */
function fakeNip07(initialKey: Uint8Array) {
    let key = initialKey;
    let hold: Promise<void> | null = null;
    const port = {
        isAvailable: vi.fn(() => true),
        waitForExtension: vi.fn(async () => true),
        authenticate: vi.fn(async () => {
            await hold;
            return { success: true as const, pubkeyHex: getPublicKey(key), pubkeyData: { hex: getPublicKey(key), npub: "", nprofile: "" } };
        }),
        getPublicKey: vi.fn(async () => getPublicKey(key)),
        signEvent: vi.fn(async (template: EventTemplate) => finalizeEvent(template, key)),
    };
    return {
        port: port satisfies Nip07Port,
        /** The extension now holds another account, as after switching accounts in it. */
        switchTo(next: Uint8Array) { key = next; },
        calls: port,
        holdNext() {
            const deferred = createDeferred<void>();
            hold = deferred.promise;
            return () => { hold = null; deferred.resolve(); };
        },
    };
}

/** A NIP-46 service that keeps one session, saved in the clear. */
function fakeNip46(user: { key: Uint8Array; pubkey: string }, storageKeys: LoginStorageKeys = TEST_STORAGE_KEYS) {
    let live = false;
    const service = {
        storageKeys,
        connect: vi.fn(async () => { live = true; return user.pubkey; }),
        startNostrConnect: vi.fn(),
        saveSession: vi.fn((storage: Storage, pubkeyHex?: string) => {
            storage.setItem(storageKeys.nip46Session(pubkeyHex), JSON.stringify({ userPubkey: user.pubkey }));
        }),
        loadSavedSession: vi.fn(async (storage: Storage, pubkeyHex: string) => {
            const raw = storage.getItem(storageKeys.nip46Session(pubkeyHex));
            return raw ? JSON.parse(raw) : null;
        }),
        clearSavedSession: vi.fn((storage: Storage, pubkeyHex: string) => storage.removeItem(storageKeys.nip46Session(pubkeyHex))),
        restoreSessionInBackground: vi.fn(async (session: { userPubkey: string }) => { live = true; return session.userPubkey; }),
        bindSessionPersistence: vi.fn(),
        disconnect: vi.fn(async () => { live = false; }),
        getSignerForSession: vi.fn(async (pubkey: string) => (live && pubkey === user.pubkey
            ? { signEvent: async (template: EventTemplate) => finalizeEvent(template, user.key) }
            : null)),
        renewConnection: vi.fn(),
        setIdentityMismatchHandler: vi.fn(),
    };
    return { port: service as unknown as Nip46Port, calls: service };
}

const NIP46_CLIENT_KEY = "7e".repeat(32);

/** As `fakeNip46`, but its sessions are saved as the real service saves them, with a client key that waits to be sealed. */
function sealingNip46(user: { key: Uint8Array; pubkey: string }) {
    const nip46 = fakeNip46(user);
    const sealing = createDeferred<void>();
    const protection: Nip46ClientKeyProtection = {
        seal: async () => {
            await sealing.promise;
            return { version: 1, iv: "iv", ciphertext: "sealed" };
        },
        unseal: async () => NIP46_CLIENT_KEY,
    };
    nip46.calls.saveSession.mockImplementation((storage: Storage, pubkeyHex?: string) => writeNip46Session(
        storage,
        TEST_STORAGE_KEYS,
        pubkeyHex,
        {
            clientSecretKeyHex: NIP46_CLIENT_KEY,
            remoteSignerPubkey: "b".repeat(64),
            relays: ["wss://relay.example/"],
            userPubkey: user.pubkey,
        },
        protection,
    ));
    nip46.calls.loadSavedSession.mockImplementation((storage: Storage, pubkeyHex: string) =>
        loadNip46Session(storage, TEST_STORAGE_KEYS, pubkeyHex, protection));
    nip46.calls.clearSavedSession.mockImplementation((storage: Storage, pubkeyHex: string) =>
        clearNip46Session(storage, TEST_STORAGE_KEYS, pubkeyHex));
    return { ...nip46, seal: () => sealing.resolve() };
}

/** Everything in the storage, to look for a key that must not be there. */
function dump(storage: Storage): string {
    return Array.from({ length: storage.length }, (_, index) => {
        const key = storage.key(index)!;
        return `${key}=${storage.getItem(key)}`;
    }).join("\n");
}

// The ports name only the shape the layer uses; the package's services must
// keep fitting them (svelte-check fails here when they drift apart).
const nip07ServiceFitsPort: (service: Nip07AuthService) => Nip07Port = (service) => service;
const nosskeyServiceFitsPort: (service: NosskeyService) => NosskeyPort = (service) => service;
void nip07ServiceFitsPort;
void nosskeyServiceFitsPort;

describe("createLoginSession", () => {
    it("offers only the methods it was given parts for", async () => {
        const storage = new MockStorage();
        const session = createLoginSession({ storage, storageKeys: TEST_STORAGE_KEYS, record: createStorageLoginSessionRecord(storage, RECORD_KEY) });

        await expect(session.loginWithNsec(account().nsec, "plain")).resolves.toEqual({ ok: false, error: "nsec_unsupported" });
        await expect(session.loginWithNip07()).resolves.toEqual({ ok: false, error: "nip07_unsupported" });
        await expect(session.loginWithBunker("bunker://x")).resolves.toEqual({ ok: false, error: "nip46_unsupported" });
        await expect(session.loginWithNosskey()).resolves.toEqual({ ok: false, error: "nosskey_unsupported" });
        expect(Object.keys(session.authContext.signerProviders)).toEqual([]);
    });

    it("signs with the package's default nsec signer and restores the key", async () => {
        const storage = new MockStorage();
        const user = account();
        const session = create(storage);

        await expect(session.loginWithNsec(user.nsec, "plain")).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        const event = await signNote(session);
        expect(verifyEvent(event as never)).toBe(true);
        expect(session.readSaved()).toEqual({ method: "nsec", pubkey: user.pubkey });

        const reloaded = create(storage);
        await expect(reloaded.restore()).resolves.toEqual({ status: "restored", pubkey: user.pubkey });
    });

    it("keeps two clients' saved data apart on one storage", async () => {
        const storage = new MockStorage();
        const user = account();
        const other = createLoginStorageKeys("other:");
        const first = create(storage);
        const second = create(storage, {
            storageKeys: other,
            record: createStorageLoginSessionRecord(storage, "other:session"),
        });

        await expect(first.loginWithNsec(user.nsec, "plain")).resolves.toMatchObject({ ok: true });
        await expect(second.loginWithNsec(user.nsec, "encrypted", PASSWORD)).resolves.toMatchObject({ ok: true });

        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBe(user.nsec);
        expect(storage.getItem(other.secretKey(user.pubkey))).toMatch(/^ncryptsec1/);

        second.logout();
        expect(storage.getItem(other.secretKey(user.pubkey))).toBeNull();
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBe(user.nsec);
        await expect(create(storage).restore()).resolves.toEqual({ status: "restored", pubkey: user.pubkey });
    });

    it("keeps two clients' passkey records apart on one storage", async () => {
        const storage = new MockStorage();
        const user = account();
        const other = createLoginStorageKeys("other:");
        const passkeyFor = (credentialId: string) => ({
            isSupported: async () => true,
            register: vi.fn(async () => ({
                ok: true as const,
                record: { version: 1 as const, credentialId, prfSalt: "A".repeat(43), iv: "A".repeat(16), ciphertext: "A".repeat(64) },
            })),
            unlock: vi.fn(),
            forget: vi.fn(),
        });
        const firstPasskey = passkeyFor("Zmlyc3Q");
        const secondPasskey = passkeyFor("c2Vjb25k");
        const first = create(storage, { nsec: { passkeyUnlock: firstPasskey } });
        const second = create(storage, {
            storageKeys: other,
            record: createStorageLoginSessionRecord(storage, "other:session"),
            nsec: { passkeyUnlock: secondPasskey },
        });

        await expect(first.loginWithNsec(user.nsec, "passkey")).resolves.toMatchObject({ ok: true });
        await expect(second.loginWithNsec(user.nsec, "passkey")).resolves.toMatchObject({ ok: true });
        expect(storage.getItem(TEST_STORAGE_KEYS.passkeyUnlock(user.pubkey))).toContain("Zmlyc3Q");
        expect(storage.getItem(other.passkeyUnlock(user.pubkey))).toContain("c2Vjb25k");
        // Setting up the second passkey replaced no record of the first client's.
        expect(firstPasskey.forget).not.toHaveBeenCalled();
        expect(secondPasskey.forget).not.toHaveBeenCalled();

        second.logout();
        expect(storage.getItem(other.passkeyUnlock(user.pubkey))).toBeNull();
        expect(secondPasskey.forget).toHaveBeenCalledOnce();
        expect(secondPasskey.forget).toHaveBeenCalledWith(expect.objectContaining({ credentialId: "c2Vjb25k" }));
        expect(storage.getItem(TEST_STORAGE_KEYS.passkeyUnlock(user.pubkey))).toContain("Zmlyc3Q");
        expect(firstPasskey.forget).not.toHaveBeenCalled();
    });

    it("keeps two clients' NIP-46 sessions apart on one storage", async () => {
        const storage = new MockStorage();
        const user = account();
        const other = createLoginStorageKeys("other:");
        const firstNip46 = fakeNip46(user);
        const secondNip46 = fakeNip46(user, other);
        const first = create(storage, { nip46: firstNip46.port });
        const second = create(storage, {
            storageKeys: other,
            record: createStorageLoginSessionRecord(storage, "other:session"),
            nip46: secondNip46.port,
        });

        await expect(first.loginWithBunker("bunker://first")).resolves.toMatchObject({ ok: true });
        await expect(second.loginWithBunker("bunker://second")).resolves.toMatchObject({ ok: true });
        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user.pubkey))).not.toBeNull();
        expect(storage.getItem(other.nip46Session(user.pubkey))).not.toBeNull();

        second.logout();
        expect(storage.getItem(other.nip46Session(user.pubkey))).toBeNull();
        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user.pubkey))).not.toBeNull();
        await expect(create(storage, { nip46: fakeNip46(user).port }).restore())
            .resolves.toEqual({ status: "restored", pubkey: user.pubkey });
    });

    it("refuses password storage without a NIP-49 codec", async () => {
        const session = create(new MockStorage(), { nsec: {} });
        await expect(session.loginWithNsec(account().nsec, "encrypted", PASSWORD)).resolves.toEqual({ ok: false, error: "nip49_unsupported" });
    });

    it("refuses to sign when the extension now holds another account", async () => {
        const storage = new MockStorage();
        const user = account();
        const nip07 = fakeNip07(user.key);
        const session = create(storage, { nip07: { service: nip07.port } });
        await expect(session.loginWithNip07()).resolves.toMatchObject({ ok: true });
        const signer = await session.createAuthService().getEventSigner(user.pubkey);
        await expect(signer.getPublicKey()).resolves.toBe(user.pubkey);

        nip07.switchTo(account().key);
        await expect(signer.getPublicKey()).rejects.toThrow("Authentication required");
        await expect(signNote(session)).rejects.toThrow();
    });

    it("accepts a NIP-07 port without getPublicKey, whose signer answers with the session's key", async () => {
        const user = account();
        const { getPublicKey: _left, ...rest } = fakeNip07(user.key).port;
        const port: Nip07Port = rest;
        const session = create(new MockStorage(), { nip07: { service: port } });
        await expect(session.loginWithNip07()).resolves.toMatchObject({ ok: true });
        const signer = await session.createAuthService().getEventSigner(user.pubkey);
        await expect(signer.getPublicKey()).resolves.toBe(user.pubkey);
    });

    it("refuses a NIP-07 port that reports success without a valid key", async () => {
        for (const pubkeyHex of [undefined, "", "ab".repeat(31), "npub1abc"]) {
            const port = {
                ...fakeNip07(account().key).port,
                authenticate: async () => ({ success: true, pubkeyHex }) as never,
            } satisfies Nip07Port;
            const session = create(new MockStorage(), { nip07: { service: port } });
            await expect(session.loginWithNip07(), String(pubkeyHex)).resolves.toEqual({ ok: false, error: "nip07_invalid_pubkey" });
            expect(session.session.value.isAuthenticated).toBe(false);
            expect(session.readSaved()).toBeNull();
        }
    });

    it("takes an upper-case NIP-07 key from a port in lowercase, as Nip07AuthService does", async () => {
        const user = account();
        const port = {
            ...fakeNip07(user.key).port,
            authenticate: async () => ({ success: true, pubkeyHex: user.pubkey.toUpperCase() }) as never,
        } satisfies Nip07Port;
        const session = create(new MockStorage(), { nip07: { service: port } });
        await expect(session.loginWithNip07()).resolves.toEqual({ ok: true, pubkey: user.pubkey });
    });

    it("refuses a NIP-07 port without signEvent before anything is signed", async () => {
        const user = account();
        const { signEvent: _left, ...rest } = fakeNip07(user.key).port;
        const session = create(new MockStorage(), { nip07: { service: rest as unknown as Nip07Port } });
        await expect(session.loginWithNip07()).resolves.toMatchObject({ ok: true });
        await expect(session.createAuthService().getEventSigner(user.pubkey)).rejects.toThrow("Authentication required");
    });

    it("keeps the saved NIP-07 session when the port answers a restore with a malformed key", async () => {
        const storage = new MockStorage();
        const user = account();
        await create(storage, { nip07: { service: fakeNip07(user.key).port } }).loginWithNip07();
        for (const pubkeyHex of [undefined, "npub1abc"]) {
            const port = {
                ...fakeNip07(user.key).port,
                authenticate: async () => ({ success: true, pubkeyHex }) as never,
            } satisfies Nip07Port;
            const reloaded = create(storage, { nip07: { service: port } });
            await expect(reloaded.restore()).resolves.toEqual({ status: "failed", error: "nip07_invalid_pubkey" });
            expect(reloaded.readSaved()).toEqual({ method: "nip07", pubkey: user.pubkey });
        }
    });

    it("reports a failed NIP-07 key read as Authentication required, keeping the cause", async () => {
        const user = account();
        const nip07 = fakeNip07(user.key);
        const session = create(new MockStorage(), { nip07: { service: nip07.port } });
        await expect(session.loginWithNip07()).resolves.toMatchObject({ ok: true });
        const signer = await session.createAuthService().getEventSigner(user.pubkey);
        const cause = new Error("nip07_identity_read_timeout");
        nip07.calls.getPublicKey.mockRejectedValueOnce(cause);

        const failure = await signer.getPublicKey().catch((error: unknown) => error);
        expect(failure).toBeInstanceOf(AuthenticationRequiredError);
        expect((failure as Error).cause).toBe(cause);

        nip07.calls.getPublicKey.mockResolvedValueOnce("npub1abc");
        const malformed = await signer.getPublicKey().catch((error: unknown) => error);
        expect(malformed).toBeInstanceOf(AuthenticationRequiredError);
        expect(((malformed as Error).cause as Error).message).toBe("nip07_invalid_pubkey");

        nip07.calls.getPublicKey.mockResolvedValueOnce(account().pubkey);
        const mismatch = await signer.getPublicKey().catch((error: unknown) => error);
        expect(mismatch).toBeInstanceOf(AuthenticationRequiredError);
        expect(mismatch).toMatchObject({ code: "identity_mismatch" });
    });

    it("drops a restore that a login overtook while it waited for the extension", async () => {
        const storage = new MockStorage();
        const user = account();
        const other = account();
        const nip07 = fakeNip07(user.key);
        await create(storage, { nip07: { service: nip07.port } }).loginWithNip07();

        const reloaded = create(storage, { nip07: { service: nip07.port } });
        const release = nip07.holdNext();
        const restoring = reloaded.restore();
        await vi.waitFor(() => expect(nip07.calls.authenticate).toHaveBeenCalledTimes(2));
        await reloaded.loginWithNsec(other.nsec, "none");
        release();

        await expect(restoring).resolves.toEqual({ status: "cancelled" });
        expect(reloaded.session.value).toMatchObject({ type: "nsec", pubkey: other.pubkey });
    });

    it("does not unlock once a logout came during the password check", async () => {
        const storage = new MockStorage();
        const user = account();
        await create(storage).loginWithNsec(user.nsec, "encrypted", PASSWORD);

        const inline = createInlineNip49Codec();
        const decrypting = createDeferred<void>();
        const codec: Nip49Codec = {
            encrypt: inline.encrypt,
            decrypt: async (...args) => {
                await decrypting.promise;
                return inline.decrypt(...args);
            },
        };
        const reloaded = create(storage, { nsec: { nip49Codec: codec } });
        await expect(reloaded.restore()).resolves.toMatchObject({ status: "locked", unlock: "password" });
        const unlocking = reloaded.unlockWithPassword(PASSWORD);
        reloaded.logout();
        decrypting.resolve();

        await expect(unlocking).resolves.toEqual({ ok: false, error: "cancelled" });
        expect(reloaded.session.value.isAuthenticated).toBe(false);
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBeNull();
    }, 30_000);

    it("keeps a wrong password's lock for another try", async () => {
        const storage = new MockStorage();
        const user = account();
        await create(storage).loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const reloaded = create(storage);
        await reloaded.restore();

        await expect(reloaded.unlockWithPassword("wrong password")).resolves.toEqual({ ok: false, error: "wrong-password" });
        await expect(reloaded.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        await expect(reloaded.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: false, error: "nothing_to_unlock" });
    }, 30_000);

    it("keeps the previous account's saved data on a switch unless told to forget it", async () => {
        const storage = new MockStorage();
        const first = account();
        const second = account();
        const nip46 = fakeNip46(first);
        const keeping = create(storage, { nip46: nip46.port });
        await keeping.loginWithBunker("bunker://first");
        await keeping.loginWithNsec(second.nsec, "plain");

        // The connection ends; the saved session stays for a switch back.
        expect(nip46.calls.disconnect).toHaveBeenCalled();
        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(first.pubkey))).not.toBeNull();

        const third = account();
        const forgetting = create(storage, { nip46: nip46.port, forgetPreviousAccount: true });
        await forgetting.restore();
        await forgetting.loginWithNsec(third.nsec, "plain");
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(second.pubkey))).toBeNull();
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(third.pubkey))).toBe(third.nsec);
    });

    it("removes the old method's saved key when the same account changes method", async () => {
        const storage = new MockStorage();
        const user = account();
        const nip07 = fakeNip07(user.key);
        const session = create(storage, { nip07: { service: nip07.port } });
        await session.loginWithNsec(user.nsec, "plain");

        await session.loginWithNip07();
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBeNull();
        await signNote(session);
        expect(nip07.calls.signEvent).toHaveBeenCalledOnce();
    });

    it("closes a NIP-46 restore that a login overtook", async () => {
        const storage = new MockStorage();
        const user = account();
        const other = account();
        const nip46 = fakeNip46(user);
        await create(storage, { nip46: nip46.port }).loginWithBunker("bunker://user");

        const reloaded = create(storage, { nip46: nip46.port });
        const restored = createDeferred<string>();
        nip46.calls.restoreSessionInBackground.mockImplementationOnce(() => restored.promise);
        const restoring = reloaded.restore();
        await vi.waitFor(() => expect(nip46.calls.restoreSessionInBackground).toHaveBeenCalled());
        await reloaded.loginWithNsec(other.nsec, "none");
        nip46.calls.disconnect.mockClear();
        restored.resolve(user.pubkey);

        await expect(restoring).resolves.toEqual({ status: "cancelled" });
        expect(nip46.calls.disconnect).toHaveBeenCalledOnce();
        expect(nip46.calls.bindSessionPersistence).not.toHaveBeenCalled();
        expect(reloaded.session.value).toMatchObject({ type: "nsec", pubkey: other.pubkey });
    });

    it("keeps the session for the page when its record cannot be written", async () => {
        const storage = new MockStorage();
        const user = account();
        const error = vi.fn();
        const session = createLoginSession({
            storage,
            storageKeys: TEST_STORAGE_KEYS,
            record: { read: () => null, write: () => { throw new Error("full"); }, clear: () => {} },
            logger: { error },
            nsec: {},
        });

        await expect(session.loginWithNsec(user.nsec, "none")).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        expect(session.session.value).toMatchObject({ type: "nsec", pubkey: user.pubkey });
        expect(error).toHaveBeenCalled();
    });

    it("tells subscribers about each change with a new snapshot", async () => {
        const storage = new MockStorage();
        const user = account();
        const session = create(storage);
        const seen: unknown[] = [];
        const stop = session.session.subscribe((value) => seen.push(value));

        await session.loginWithNsec(user.nsec, "none");
        session.logout();
        stop();
        await session.loginWithNsec(user.nsec, "none");

        expect(seen).toHaveLength(3);
        expect(seen[1]).toMatchObject({ type: "nsec", isAuthenticated: true });
        expect(seen[2]).toMatchObject({ type: "none", isAuthenticated: false });
    });

    it("reads a malformed session record as none", async () => {
        const storage = new MockStorage();
        storage.setItem(RECORD_KEY, JSON.stringify({ version: 1, method: "npub", pubkey: "a".repeat(64) }));
        await expect(create(storage).restore()).resolves.toEqual({ status: "signed-out" });
        storage.setItem(RECORD_KEY, "{");
        await expect(create(storage).restore()).resolves.toEqual({ status: "signed-out" });
    });

    describe("a login with an ncryptsec", () => {
        const codec = createInlineNip49Codec();
        const encrypt = (key: Uint8Array, logN = 4) => codec.encrypt(key, PASSWORD, { logN, keySecurityByte: 0x01 });
        const keyIn = (storage: Storage, pubkey: string) => storage.getItem(TEST_STORAGE_KEYS.secretKey(pubkey));

        it("saves it as it is, and unlocks with the same password after a reload", async () => {
            const storage = new MockStorage();
            const user = account();
            const ncryptsec = await encrypt(user.key);
            const session = create(storage);
            await expect(session.loginWithNcryptsec(` ${ncryptsec}\n`, PASSWORD)).resolves.toEqual({ ok: true, pubkey: user.pubkey });
            expect(keyIn(storage, user.pubkey)).toBe(ncryptsec);
            expect((await signNote(session)).pubkey).toBe(user.pubkey);

            const reloaded = create(storage);
            await expect(reloaded.restore()).resolves.toMatchObject({ status: "locked", pubkey: user.pubkey });
            await expect(reloaded.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        });

        it("keeps it in memory only, or behind a passkey, when asked to", async () => {
            const user = account();
            const ncryptsec = await encrypt(user.key);
            const storage = new MockStorage();
            const session = create(storage);
            await expect(session.loginWithNcryptsec(ncryptsec, PASSWORD, "none")).resolves.toMatchObject({ ok: true });
            expect(keyIn(storage, user.pubkey)).toBeNull();
            expect((await signNote(session)).pubkey).toBe(user.pubkey);

            const given: Uint8Array[] = [];
            const register = vi.fn<PasskeyUnlock["register"]>(async ({ secretKey }) => {
                expect(getPublicKey(secretKey)).toBe(user.pubkey);
                given.push(secretKey);
                return { ok: false, error: "passkey_cancelled" };
            });
            const passkeyUnlock = { isSupported: async () => true, register, unlock: vi.fn(), forget: vi.fn() } as unknown as PasskeyUnlock;
            const other = create(new MockStorage(), { nsec: { nip49Codec: codec, passkeyUnlock } });
            await expect(other.loginWithNcryptsec(ncryptsec, PASSWORD, "passkey")).resolves.toEqual({ ok: false, error: "passkey_cancelled" });
            expect(other.session.value.isAuthenticated).toBe(false);
            // The key's bytes are wiped, also after a failure.
            expect(given[0]!.every((byte) => byte === 0)).toBe(true);
        });

        it("changes nothing for a wrong password, a broken ncryptsec or one that is too costly", async () => {
            const storage = new MockStorage();
            const inUse = account();
            const user = account();
            const ncryptsec = await encrypt(user.key);
            const decrypt = vi.fn(codec.decrypt);
            const session = create(storage, { nsec: { nip49Codec: { ...codec, decrypt } } });
            await session.loginWithNsec(inUse.nsec, "plain");
            const before = JSON.stringify({ ...storage });

            await expect(session.loginWithNcryptsec(ncryptsec, "wrong")).resolves.toEqual({ ok: false, error: "wrong-password" });
            decrypt.mockClear();
            for (const [input, error] of [
                ["", "invalid-ncryptsec"],
                [user.nsec, "invalid-ncryptsec"],
                [ncryptsec.slice(0, -1), "invalid-ncryptsec"],
                [`${ncryptsec.slice(0, -1)}${ncryptsec.endsWith("q") ? "p" : "q"}`, "invalid-ncryptsec"],
                [withLogN(ncryptsec, 30), "cost-too-high"],
            ] as const) {
                await expect(session.loginWithNcryptsec(input, PASSWORD), error).resolves.toEqual({ ok: false, error });
            }
            // Refused before anything is computed.
            expect(decrypt).not.toHaveBeenCalled();
            // What it holds is no key.
            await expect(session.loginWithNcryptsec(await encrypt(new Uint8Array(32)), PASSWORD)).resolves.toEqual({ ok: false, error: "invalid-ncryptsec" });
            expect(session.session.value).toMatchObject({ isAuthenticated: true, pubkey: inUse.pubkey });
            expect(JSON.stringify({ ...storage })).toBe(before);
            await expect(create(storage, { nsec: {} }).loginWithNcryptsec(ncryptsec, PASSWORD)).resolves.toEqual({ ok: false, error: "nip49_unsupported" });
        });

        it("adds an account beside the one in use, and is dropped when it is cancelled", async () => {
            const storage = new MockStorage();
            const [first, second] = [account(), account()];
            const session = create(storage, {
                record: createStorageLoginAccountRecord({ storage, sessionKey: RECORD_KEY, accountsKey: "test:accounts" }),
            });
            await session.loginWithNcryptsec(await encrypt(first.key), PASSWORD);

            const ncryptsec = await encrypt(second.key);
            const cancelled = session.loginWithNcryptsec(ncryptsec, PASSWORD);
            session.cancelLogin();
            await expect(cancelled).resolves.toEqual({ ok: false, error: "cancelled" });
            expect(keyIn(storage, second.pubkey)).toBeNull();
            expect(session.session.value.pubkey).toBe(first.pubkey);

            await expect(session.loginWithNcryptsec(ncryptsec, PASSWORD)).resolves.toMatchObject({ ok: true });
            expect(session.accounts.value.map(({ pubkey }) => pubkey).sort()).toEqual([first.pubkey, second.pubkey].sort());
            expect(keyIn(storage, first.pubkey)).toMatch(/^ncryptsec1/);
            expect(keyIn(storage, second.pubkey)).toBe(ncryptsec);
        });

        it("replaces a plain saved key of the account", async () => {
            const storage = new MockStorage();
            const user = account();
            const session = create(storage);
            await session.loginWithNsec(user.nsec, "plain");
            await session.loginWithNcryptsec(await encrypt(user.key), PASSWORD);
            expect(JSON.stringify({ ...storage })).not.toContain(user.nsec);
        });
    });

    it("lets an unlock overtake a login that is still running", async () => {
        const storage = new MockStorage();
        const user = account();
        const nip07 = fakeNip07(account().key);
        await create(storage).loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const reloaded = create(storage, { nip07: { service: nip07.port } });
        await reloaded.restore();

        const release = nip07.holdNext();
        const late = reloaded.loginWithNip07();
        await vi.waitFor(() => expect(nip07.calls.authenticate).toHaveBeenCalled());
        await expect(reloaded.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        release();

        await expect(late).resolves.toEqual({ ok: false, error: "cancelled" });
        expect(reloaded.session.value).toMatchObject({ type: "nsec", pubkey: user.pubkey });
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toMatch(/^ncryptsec1/);
    }, 30_000);

    it("reports what a remote signer login fails with as a code, never as text", async () => {
        const nip46 = fakeNip46(account());
        const session = create(new MockStorage(), { nip46: nip46.port });

        const known = new Nip46Error("relay_connection_failed", "Relay connection failed: wss://a.test: refused");
        nip46.calls.connect.mockRejectedValueOnce(known);
        const failed = await session.loginWithBunker("bunker://user");
        expect(failed).toEqual({ ok: false, error: "relay_connection_failed", cause: known });

        // nostr-tools throws a remote signer's refusal as its text, or as an Error with it.
        for (const refusal of ["no, <b>thanks</b>", new Error("no, <b>thanks</b>")]) {
            nip46.calls.connect.mockRejectedValueOnce(refusal);
            await expect(session.loginWithBunker("bunker://user"))
                .resolves.toEqual({ ok: false, error: "nip46_connection_failed", cause: refusal });
        }

        nip46.calls.startNostrConnect.mockRejectedValueOnce(new Nip46Error("nostrconnect_relay_required", "text"));
        await expect(session.startNostrConnect([])).resolves.toMatchObject({ ok: false, error: "nostrconnect_relay_required" });
        nip46.calls.startNostrConnect.mockResolvedValueOnce({
            connectionUri: "nostrconnect://x",
            ready: Promise.resolve(),
            completion: Promise.reject(new Nip46Error("nostrconnect_timeout", "text")),
            cancel: vi.fn(async () => {}),
        });
        const started = await session.startNostrConnect(["wss://relay.example/"]);
        if ("ok" in started) throw new Error("nostrconnect did not start");
        await expect(started.completion).resolves.toMatchObject({ ok: false, error: "nostrconnect_timeout" });
    });

    it("renews the connection of a remote signer, and does nothing without one", () => {
        const nip46 = fakeNip46(account());
        create(new MockStorage(), { nip46: nip46.port }).renewConnection();
        expect(nip46.calls.renewConnection).toHaveBeenCalledOnce();
        expect(() => create(new MockStorage()).renewConnection()).not.toThrow();
    });

    it("fails a NIP-46 restore whose storage cannot be read, and keeps the record", async () => {
        const storage = new MockStorage();
        const user = account();
        const nip46 = fakeNip46(user);
        await create(storage, { nip46: nip46.port }).loginWithBunker("bunker://user");
        nip46.calls.loadSavedSession.mockRejectedValueOnce(new Error("blocked"));

        const reloaded = create(storage, { nip46: nip46.port });
        await expect(reloaded.restore()).resolves.toEqual({ status: "failed", error: "storage", cause: new Error("blocked") });
        expect(reloaded.readSaved()).toEqual({ method: "nip46", pubkey: user.pubkey });
    });

    it("gives each Nosskey session its own generation, so a signer of an earlier session stays stopped", async () => {
        const user = account();
        const isCurrentChecks: Array<() => boolean> = [];
        const nosskey = {
            readPublicKey: vi.fn(async () => user.pubkey),
            signer: vi.fn((_pubkey: string, isCurrent: () => boolean) => {
                isCurrentChecks.push(isCurrent);
                return { getPublicKey: async () => user.pubkey, signEvent: vi.fn() };
            }),
            dismissApproval: vi.fn(),
        };
        const session = create(new MockStorage(), { nosskey });

        await expect(session.loginWithNosskey()).resolves.toMatchObject({ ok: true });
        const first = session.session.value.nosskeySessionGeneration;
        await session.createAuthService().getEventSigner(user.pubkey);
        session.logout();
        await expect(session.loginWithNosskey()).resolves.toMatchObject({ ok: true });
        const second = session.session.value.nosskeySessionGeneration;

        expect(first).toEqual(expect.any(Number));
        expect(second).not.toBe(first);
        expect(isCurrentChecks).toHaveLength(1);
        expect(isCurrentChecks[0]!()).toBe(false);
        await session.createAuthService().getEventSigner(user.pubkey);
        expect(isCurrentChecks[1]!()).toBe(true);
    });

    it("closes an open Nosskey approval when a logout comes first", async () => {
        const nosskey = {
            readPublicKey: vi.fn(() => new Promise<string>(() => {})),
            signer: vi.fn(),
            dismissApproval: vi.fn(),
        };
        const session = create(new MockStorage(), { nosskey });

        void session.loginWithNosskey();
        await vi.waitFor(() => expect(nosskey.readPublicKey).toHaveBeenCalled());
        session.logout();
        expect(nosskey.dismissApproval).toHaveBeenCalled();
    });

    it("closes a late NIP-46 connection for another account while a NIP-46 session is current", async () => {
        const storage = new MockStorage();
        const first = account();
        const second = account();
        const nip46 = fakeNip46(first);
        const nip07 = fakeNip07(account().key);
        const session = create(storage, { nip46: nip46.port, nip07: { service: nip07.port } });
        await session.loginWithBunker("bunker://first");

        const connected = createDeferred<string>();
        nip46.calls.connect.mockImplementationOnce(() => connected.promise);
        const late = session.loginWithBunker("bunker://second");
        const release = nip07.holdNext();
        void session.loginWithNip07();
        await vi.waitFor(() => expect(nip07.calls.authenticate).toHaveBeenCalled());
        nip46.calls.disconnect.mockClear();
        connected.resolve(second.pubkey);

        await expect(late).resolves.toEqual({ ok: false, error: "cancelled" });
        expect(nip46.calls.disconnect).toHaveBeenCalledOnce();
        release();
    });

    describe("while a NIP-46 login is being saved", () => {
        async function savingBunkerLogin(storage = new MockStorage(), overrides: Partial<LoginSessionOptions> = {}) {
            const user = account();
            const nip46 = sealingNip46(user);
            const session = create(storage, { nip46: nip46.port, ...overrides });
            const previous = account();
            await session.loginWithNsec(previous.nsec, "plain");
            const login = session.loginWithBunker("bunker://user");
            await vi.waitFor(() => expect(nip46.calls.saveSession).toHaveBeenCalledOnce());
            return { storage, user, nip46, session, previous, login, sessionKey: TEST_STORAGE_KEYS.nip46Session(user.pubkey) };
        }

        it("signs in only once the session is on record, so a reload right after the login brings it back", async () => {
            const { storage, user, nip46, session, previous, login, sessionKey } = await savingBunkerLogin();

            await new Promise((resolve) => setTimeout(resolve, 0));
            expect(session.session.value).toMatchObject({ type: "nsec", pubkey: previous.pubkey });
            expect(session.readSaved()).toEqual({ method: "nsec", pubkey: previous.pubkey });
            expect(storage.getItem(sessionKey)).toBeNull();
            expect(dump(storage)).not.toContain(NIP46_CLIENT_KEY);

            nip46.seal();
            await expect(login).resolves.toEqual({ ok: true, pubkey: user.pubkey });
            expect(storage.getItem(sessionKey)).toContain("sealed");
            expect(dump(storage)).not.toContain(NIP46_CLIENT_KEY);

            const reloaded = create(storage, { nip46: nip46.port });
            await expect(reloaded.restore()).resolves.toEqual({ status: "restored", pubkey: user.pubkey });
        });

        it("keeps the previous session when the login is cancelled, and saves nothing", async () => {
            const { storage, user, nip46, session, previous, login, sessionKey } = await savingBunkerLogin();

            session.cancelLogin();
            expect(nip46.calls.disconnect).toHaveBeenCalledOnce();
            nip46.seal();

            await expect(login).resolves.toEqual({ ok: false, error: "cancelled" });
            expect(session.session.value).toMatchObject({ type: "nsec", pubkey: previous.pubkey });
            expect(session.readSaved()).toEqual({ method: "nsec", pubkey: previous.pubkey });
            expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(previous.pubkey))).toBe(previous.nsec);
            expect(storage.getItem(sessionKey)).toBeNull();
            expect(dump(storage)).not.toContain(user.pubkey);
        });

        it("drops the login when a logout comes first", async () => {
            const { storage, nip46, session, login, sessionKey } = await savingBunkerLogin();

            session.logout();
            nip46.seal();

            await expect(login).resolves.toEqual({ ok: false, error: "cancelled" });
            expect(session.session.value.isAuthenticated).toBe(false);
            expect(session.readSaved()).toBeNull();
            expect(storage.getItem(sessionKey)).toBeNull();
        });

        it("drops the login when another one overtakes it", async () => {
            const { storage, nip46, session, login, sessionKey } = await savingBunkerLogin();
            const next = account();

            await expect(session.loginWithNsec(next.nsec, "plain")).resolves.toEqual({ ok: true, pubkey: next.pubkey });
            nip46.seal();

            await expect(login).resolves.toEqual({ ok: false, error: "cancelled" });
            expect(session.session.value).toMatchObject({ type: "nsec", pubkey: next.pubkey });
            expect(storage.getItem(sessionKey)).toBeNull();
        });

        it("leaves a newer login of the same account its connection and its save", async () => {
            const { storage, user, nip46, session, login, sessionKey } = await savingBunkerLogin();

            const next = session.loginWithBunker("bunker://user");
            expect(nip46.calls.disconnect).toHaveBeenCalledOnce();
            await vi.waitFor(() => expect(nip46.calls.saveSession).toHaveBeenCalledTimes(2));
            nip46.seal();

            await expect(login).resolves.toEqual({ ok: false, error: "cancelled" });
            await expect(next).resolves.toEqual({ ok: true, pubkey: user.pubkey });
            expect(nip46.calls.disconnect).toHaveBeenCalledOnce();
            expect(storage.getItem(sessionKey)).toContain("sealed");
        });

        it("keeps the saved session of the account in use when a new login of it is cancelled", async () => {
            const storage = new MockStorage();
            const user = account();
            const nip46 = sealingNip46(user);
            nip46.seal();
            const session = create(storage, { nip46: nip46.port });
            await session.loginWithBunker("bunker://user");
            const saved = createDeferred<void>();
            nip46.calls.saveSession.mockImplementationOnce(() => {
                storage.setItem(TEST_STORAGE_KEYS.nip46Session(user.pubkey), "the new login's");
                return saved.promise;
            });

            const before = storage.getItem(TEST_STORAGE_KEYS.nip46Session(user.pubkey));
            const again = session.loginWithBunker("bunker://user");
            await vi.waitFor(() => expect(nip46.calls.saveSession).toHaveBeenCalledTimes(2));
            session.cancelLogin();
            saved.resolve();

            await expect(again).resolves.toEqual({ ok: false, error: "cancelled" });
            // The new login's connection is closed, and the session gets its own back when it signs.
            expect(nip46.calls.disconnect).toHaveBeenCalledOnce();
            expect(before).toContain("sealed");
            expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user.pubkey))).toBe(before);
            expect(session.session.value).toMatchObject({ type: "nip46", pubkey: user.pubkey });
            await expect(session.createAuthService().getEventSigner(user.pubkey)).resolves.not.toBeNull();
            expect(nip46.calls.restoreSessionInBackground).toHaveBeenCalledOnce();
        });

        it("keeps the connection of a session that is not saved when a new login of the account is cancelled", async () => {
            const user = account();
            const nip46 = fakeNip46(user);
            nip46.calls.saveSession.mockImplementation(() => { throw new Error("quota"); });
            const session = create(new MockStorage(), { nip46: nip46.port });
            await session.loginWithBunker("bunker://user");
            const saved = createDeferred<void>();
            nip46.calls.saveSession.mockImplementationOnce(() => saved.promise);

            const again = session.loginWithBunker("bunker://user");
            await vi.waitFor(() => expect(nip46.calls.saveSession).toHaveBeenCalledTimes(2));
            session.cancelLogin();
            saved.resolve();

            await expect(again).resolves.toEqual({ ok: false, error: "cancelled" });
            expect(nip46.calls.disconnect).not.toHaveBeenCalled();
            await expect(session.createAuthService().getEventSigner(user.pubkey)).resolves.not.toBeNull();
        });

        it("leaves a newer login alone when an earlier one connects late", async () => {
            const user = account();
            const nip46 = sealingNip46(user);
            const session = create(new MockStorage(), { nip46: nip46.port });
            const connected = createDeferred<string>();
            nip46.calls.connect.mockImplementationOnce(() => connected.promise);

            const late = session.loginWithBunker("bunker://earlier");
            const next = session.loginWithBunker("bunker://user");
            await vi.waitFor(() => expect(nip46.calls.saveSession).toHaveBeenCalledOnce());
            connected.resolve(account().pubkey);

            await expect(late).resolves.toEqual({ ok: false, error: "cancelled" });
            expect(nip46.calls.disconnect).not.toHaveBeenCalled();
            nip46.seal();
            await expect(next).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        });

        it("lets only the login in progress take the connection, and closes it when that is cancelled", async () => {
            const user = account();
            const nip46 = fakeNip46(user);
            const session = create(new MockStorage(), { nip46: nip46.port });
            type Connect = (input: string, timeoutMs?: number, options?: { claim(pubkey: string): boolean }) => Promise<string>;
            const claims: Array<(pubkey: string) => boolean> = [];
            const connected = [createDeferred<string>(), createDeferred<string>()];
            nip46.calls.connect.mockImplementation(((_input, _timeoutMs, options) => {
                claims.push(options!.claim);
                return connected[claims.length - 1]!.promise;
            }) as Connect as () => Promise<string>);

            const first = session.loginWithBunker("bunker://first");
            const second = session.loginWithBunker("bunker://second");
            expect(claims[0]!(user.pubkey)).toBe(false);
            expect(claims[1]!(user.pubkey)).toBe(true);
            session.cancelLogin();
            expect(nip46.calls.disconnect).toHaveBeenCalledOnce();
            expect(claims[1]!(user.pubkey)).toBe(false);

            connected[0]!.reject(new Nip46Error("cancelled", "text"));
            connected[1]!.resolve(user.pubkey);
            await expect(first).resolves.toEqual({ ok: false, error: "cancelled" });
            await expect(second).resolves.toEqual({ ok: false, error: "cancelled" });
            expect(nip46.calls.disconnect).toHaveBeenCalledOnce();
            expect(nip46.calls.saveSession).not.toHaveBeenCalled();
        });

        it.each(["session", "handle"] as const)("lets a nostrconnect login be cancelled through the %s", async (through) => {
            const storage = new MockStorage();
            const user = account();
            const nip46 = sealingNip46(user);
            nip46.calls.startNostrConnect.mockResolvedValueOnce({
                connectionUri: "nostrconnect://x",
                ready: Promise.resolve(),
                completion: Promise.resolve(user.pubkey),
                cancel: vi.fn(async () => {}),
            });
            const session = create(storage, { nip46: nip46.port });
            const started = await session.startNostrConnect(["wss://relay.example/"]);
            if ("ok" in started) throw new Error("nostrconnect did not start");
            await vi.waitFor(() => expect(nip46.calls.saveSession).toHaveBeenCalledOnce());

            await (through === "session" ? session.cancelNostrConnect() : started.cancel());
            nip46.seal();

            await expect(started.completion).resolves.toEqual({ ok: false, error: "cancelled" });
            expect(session.session.value.isAuthenticated).toBe(false);
            expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user.pubkey))).toBeNull();
            expect(nip46.calls.disconnect).toHaveBeenCalledOnce();
        });

        it("signs in for this page when the session cannot be saved", async () => {
            const user = account();
            const nip46 = fakeNip46(user);
            nip46.calls.saveSession.mockImplementationOnce(() => { throw new Error("quota"); });
            const session = create(new MockStorage(), { nip46: nip46.port });

            await expect(session.loginWithBunker("bunker://user")).resolves.toEqual({ ok: true, pubkey: user.pubkey });
            expect(session.session.value).toMatchObject({ type: "nip46", pubkey: user.pubkey });
        });
    });

    it("does not carry a lock over to a later restore", async () => {
        const storage = new MockStorage();
        const user = account();
        await create(storage).loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const reloaded = create(storage);
        await expect(reloaded.restore()).resolves.toMatchObject({ status: "locked" });

        storage.removeItem(RECORD_KEY);
        await expect(reloaded.restore()).resolves.toEqual({ status: "signed-out" });
        await expect(reloaded.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: false, error: "nothing_to_unlock" });
        reloaded.logout();
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toMatch(/^ncryptsec1/);
    });

    it("gives up a running login without touching the session or what is saved", async () => {
        const storage = new MockStorage();
        const first = account();
        const nip07 = fakeNip07(account().key);
        const session = create(storage, { nip07: { service: nip07.port } });
        await session.loginWithNsec(first.nsec, "plain");

        const release = nip07.holdNext();
        const login = session.loginWithNip07();
        await vi.waitFor(() => expect(nip07.calls.authenticate).toHaveBeenCalled());
        session.cancelLogin();
        release();

        await expect(login).resolves.toEqual({ ok: false, error: "cancelled" });
        expect(session.session.value).toMatchObject({ type: "nsec", pubkey: first.pubkey });
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(first.pubkey))).toBe(first.nsec);
    });

    it("keeps a locked key waiting after a cancelled unlock", async () => {
        const storage = new MockStorage();
        const user = account();
        await create(storage).loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const reloaded = create(storage);
        await reloaded.restore();

        const unlock = reloaded.unlockWithPassword(PASSWORD);
        reloaded.cancelLogin();
        await expect(unlock).resolves.toEqual({ ok: false, error: "cancelled" });
        await expect(reloaded.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: true, pubkey: user.pubkey });
    });

    it("leaves other logins alone when no nostrconnect wait is running", async () => {
        const user = account();
        const nip07 = fakeNip07(user.key);
        const session = create(new MockStorage(), { nip07: { service: nip07.port } });

        const release = nip07.holdNext();
        const login = session.loginWithNip07();
        await vi.waitFor(() => expect(nip07.calls.authenticate).toHaveBeenCalled());
        await session.cancelNostrConnect();
        release();

        await expect(login).resolves.toEqual({ ok: true, pubkey: user.pubkey });
    });

    it("refuses passkey storage when the old saved key cannot be removed", async () => {
        const storage = new MockStorage();
        const user = account();
        const passkeyUnlock = {
            isSupported: async () => true,
            register: vi.fn(async () => ({
                ok: true as const,
                record: { version: 1 as const, credentialId: "AQ", prfSalt: "A".repeat(43), iv: "A".repeat(16), ciphertext: "A".repeat(64) },
            })),
            unlock: vi.fn(),
            forget: vi.fn(),
        };
        const session = create(storage, { nsec: { passkeyUnlock } });
        await session.loginWithNsec(user.nsec, "plain");
        const removeItem = storage.removeItem.bind(storage);
        storage.removeItem = (key: string) => {
            if (key !== TEST_STORAGE_KEYS.secretKey(user.pubkey)) removeItem(key);
        };

        await expect(session.loginWithNsec(user.nsec, "passkey")).resolves.toEqual({ ok: false, error: "storage" });
        expect(passkeyUnlock.forget).toHaveBeenCalledOnce();
        expect(storage.getItem(TEST_STORAGE_KEYS.passkeyUnlock(user.pubkey))).toBeNull();
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBe(user.nsec);
    });

    it.each(["key", "passkey record"] as const)("fails when the key should be in memory only and the saved %s cannot be removed", async (left) => {
        const storage = new MockStorage();
        const user = account();
        const keys = TEST_STORAGE_KEYS;
        const key = left === "key" ? keys.secretKey(user.pubkey) : keys.passkeyUnlock(user.pubkey);
        storage.setItem(key, left === "key" ? user.nsec : JSON.stringify({
            version: 1, credentialId: "AQ", prfSalt: "A".repeat(43), iv: "A".repeat(16), ciphertext: "A".repeat(64),
        }));
        storage.removeItem = () => {};
        const session = create(storage);

        await expect(session.loginWithNsec(user.nsec, "none")).resolves.toEqual({ ok: false, error: "storage" });
        expect(session.session.value.isAuthenticated).toBe(false);
    });

    it("signs in with a key in memory only where the storage is blocked", async () => {
        const storage = new MockStorage();
        const user = account();
        const blocked = () => { throw new DOMException("blocked", "SecurityError"); };
        Object.assign(storage, { getItem: blocked, setItem: blocked, removeItem: blocked });
        const session = create(storage);
        await expect(session.loginWithNsec(user.nsec, "none")).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        // Nothing was saved, whatever the storage would say.
        expect(session.accounts.value).toEqual([{ method: "nsec", pubkey: user.pubkey, kept: false }]);
    });

    it("fails when the key should be in memory only and the saved one can no longer be looked at", async () => {
        const storage = new MockStorage();
        const user = account();
        const key = TEST_STORAGE_KEYS.secretKey(user.pubkey);
        storage.setItem(key, user.nsec);
        const getItem = storage.getItem.bind(storage);
        const blocked = () => { throw new DOMException("blocked", "SecurityError"); };
        storage.removeItem = () => {
            storage.getItem = blocked;
            blocked();
        };
        const session = create(storage);

        await expect(session.loginWithNsec(user.nsec, "none")).resolves.toEqual({ ok: false, error: "storage" });
        expect(session.session.value.isAuthenticated).toBe(false);
        expect(getItem(key)).toBe(user.nsec);
    });

    it.each(["plain", "encrypted"] as const)("undoes a %s save when the passkey record cannot be removed", async (mode) => {
        const storage = new MockStorage();
        const user = account();
        const keys = TEST_STORAGE_KEYS;
        const saved = JSON.stringify({
            version: 1, credentialId: "AQ", prfSalt: "A".repeat(43), iv: "A".repeat(16), ciphertext: "A".repeat(64),
        });
        storage.setItem(keys.passkeyUnlock(user.pubkey), saved);
        const removeItem = storage.removeItem.bind(storage);
        storage.removeItem = (key: string) => { if (key !== keys.passkeyUnlock(user.pubkey)) removeItem(key); };
        const session = create(storage);
        const login = () => session.loginWithNsec(user.nsec, mode, PASSWORD);

        await expect(login()).resolves.toEqual({ ok: false, error: "storage" });
        expect(session.session.value.isAuthenticated).toBe(false);
        expect(storage.getItem(keys.secretKey(user.pubkey))).toBeNull();
        expect(storage.getItem(keys.passkeyUnlock(user.pubkey))).toBe(saved);

        // A key that was saved before is there again.
        storage.setItem(keys.secretKey(user.pubkey), user.nsec);
        await expect(login()).resolves.toEqual({ ok: false, error: "storage" });
        expect(storage.getItem(keys.secretKey(user.pubkey))).toBe(user.nsec);
    });

    it("keeps the new passkey when its record cannot be taken back", async () => {
        const storage = new MockStorage();
        const user = account();
        const passkeyUnlock = {
            isSupported: async () => true,
            register: vi.fn(async () => ({
                ok: true as const,
                record: { version: 1 as const, credentialId: "AQ", prfSalt: "A".repeat(43), iv: "A".repeat(16), ciphertext: "A".repeat(64) },
            })),
            unlock: vi.fn(),
            forget: vi.fn(),
        };
        const session = create(storage, { nsec: { passkeyUnlock } });
        await session.loginWithNsec(user.nsec, "plain");
        storage.removeItem = () => {};

        await expect(session.loginWithNsec(user.nsec, "passkey")).resolves.toEqual({ ok: false, error: "storage" });
        expect(storage.getItem(TEST_STORAGE_KEYS.passkeyUnlock(user.pubkey))).not.toBeNull();
        expect(passkeyUnlock.forget).not.toHaveBeenCalled();
    });

    it("keeps the record when the passkey record cannot be read", async () => {
        const storage = new MockStorage();
        const user = account();
        const saved = { method: "nsec" as const, pubkey: user.pubkey };
        createStorageLoginSessionRecord(storage, RECORD_KEY).write(saved);
        const getItem = storage.getItem.bind(storage);
        storage.getItem = (key: string) => {
            if (key === TEST_STORAGE_KEYS.passkeyUnlock(user.pubkey)) throw new DOMException("blocked", "SecurityError");
            return getItem(key);
        };
        const session = create(storage);
        await expect(session.restore()).resolves.toEqual({ status: "failed", error: "storage" });
        expect(session.readSaved()).toEqual(saved);
    });

    it("drops a signature asked for before the account signed in by another method", async () => {
        const user = account();
        const nip07 = fakeNip07(user.key);
        const session = create(new MockStorage(), { nip07: { service: nip07.port } });
        await session.loginWithNip07();
        const signed = createDeferred<ReturnType<typeof finalizeEvent>>();
        nip07.calls.signEvent.mockImplementationOnce(() => signed.promise);
        const signing = signNote(session);
        await vi.waitFor(() => expect(nip07.calls.signEvent).toHaveBeenCalled());

        await session.loginWithNsec(user.nsec, "none");
        signed.resolve(finalizeEvent({ kind: 1, content: "hello", tags: [], created_at: 1 }, user.key));
        await expect(signing).rejects.toBeInstanceOf(AuthenticationRequiredError);
        await expect(signNote(session)).resolves.toMatchObject({ pubkey: user.pubkey });
    });

    it("gives no signer from an auth service made while signed out", async () => {
        const user = account();
        const session = create(new MockStorage());
        const signedOut = session.createAuthService();
        await session.loginWithNsec(user.nsec, "none");
        await expect(signedOut.getEventSigner()).rejects.toBeInstanceOf(AuthenticationRequiredError);
        await expect(signedOut.getEventSigner(user.pubkey)).rejects.toBeInstanceOf(AuthenticationRequiredError);
    });

    describe("when a key is saved", () => {
        /** As the browser makes them: each registration gets a credential of its own. */
        function fakePasskeys() {
            let made = 0;
            const record = () => ({
                version: 1 as const,
                credentialId: ["AQ", "Ag", "Aw"][made++]!,
                prfSalt: "A".repeat(43),
                iv: "A".repeat(16),
                ciphertext: "A".repeat(64),
            });
            return {
                isSupported: async () => true,
                register: vi.fn<PasskeyUnlock["register"]>(async () => ({ ok: true, record: record() })),
                unlock: vi.fn<PasskeyUnlock["unlock"]>(),
                forget: vi.fn<PasskeyUnlock["forget"]>(),
                record,
            };
        }
        const savedPasskey = (storage: Storage, pubkey: string) =>
            JSON.parse(storage.getItem(TEST_STORAGE_KEYS.passkeyUnlock(pubkey)) ?? "null") as { credentialId: string } | null;

        it("refuses an nsec that is not one, and a password that is too short, and saves nothing", async () => {
            const storage = new MockStorage();
            const { nsec } = account();
            const session = create(storage);
            const badChecksum = nsec.slice(0, -1) + (nsec.endsWith("q") ? "p" : "q");

            await expect(session.loginWithNsec("npub1abc", "plain")).resolves.toEqual({ ok: false, error: "invalid_nsec" });
            await expect(session.loginWithNsec(badChecksum, "plain")).resolves.toEqual({ ok: false, error: "invalid_nsec" });
            // Well formed, but no key.
            for (const byte of [0, 0xff]) {
                await expect(session.loginWithNsec(nip19.nsecEncode(new Uint8Array(32).fill(byte)), "plain")).resolves.toEqual({ ok: false, error: "invalid_nsec" });
            }
            await expect(session.loginWithNsec(nsec, "encrypted", "short")).resolves.toEqual({ ok: false, error: "password_too_short" });
            await expect(session.loginWithNsec(nsec, "passkey")).resolves.toEqual({ ok: false, error: "passkey_unsupported" });
            expect(storage).toHaveLength(0);
            expect(session.session.value.isAuthenticated).toBe(false);
        });

        it.each([
            [new Nip49Error("cost-too-high"), "cost-too-high"],
            [new Error("text"), "codec-failed"],
        ])("reports a failed encryption as a code (%s), and keeps the key saved before", async (thrown, error) => {
            const storage = new MockStorage();
            const user = account();
            const codec: Nip49Codec = { ...createInlineNip49Codec(), encrypt: async () => { throw thrown; } };
            const session = create(storage, { nsec: { nip49Codec: codec } });
            await session.loginWithNsec(user.nsec, "plain");

            await expect(session.loginWithNsec(user.nsec, "encrypted", PASSWORD)).resolves.toEqual({ ok: false, error });
            expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBe(user.nsec);
        });

        it("saves nothing once a logout came during the encryption", async () => {
            const storage = new MockStorage();
            const user = account();
            const encrypted = createDeferred<string>();
            const codec: Nip49Codec = { ...createInlineNip49Codec(), encrypt: () => encrypted.promise };
            const session = create(storage, { nsec: { nip49Codec: codec } });

            const login = session.loginWithNsec(user.nsec, "encrypted", PASSWORD);
            session.logout();
            encrypted.resolve("ncryptsec1late");

            await expect(login).resolves.toEqual({ ok: false, error: "cancelled" });
            expect(storage).toHaveLength(0);
        });

        it("keeps the key saved before, and the session, when the storage is full", async () => {
            const storage = new MockStorage();
            const user = account();
            const session = create(storage);
            await session.loginWithNsec(user.nsec, "plain");
            storage.setItem = () => { throw new DOMException("full", "QuotaExceededError"); };

            await expect(session.loginWithNsec(user.nsec, "encrypted", PASSWORD)).resolves.toEqual({ ok: false, error: "storage" });
            await expect(session.loginWithNsec(account().nsec, "plain")).resolves.toEqual({ ok: false, error: "storage" });
            expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBe(user.nsec);
            await expect(signNote(session)).resolves.toMatchObject({ pubkey: user.pubkey });
        });

        it("reports a refused passkey with its code, and lets go of one that comes after a logout", async () => {
            const storage = new MockStorage();
            const user = account();
            const passkeyUnlock = fakePasskeys();
            const session = create(storage, { nsec: { passkeyUnlock } });
            passkeyUnlock.register.mockResolvedValueOnce({ ok: false, error: "passkey_cancelled" });
            await expect(session.loginWithNsec(user.nsec, "passkey")).resolves.toEqual({ ok: false, error: "passkey_cancelled" });

            const registered = createDeferred<Awaited<ReturnType<PasskeyUnlock["register"]>>>();
            passkeyUnlock.register.mockImplementationOnce(() => registered.promise);
            const login = session.loginWithNsec(user.nsec, "passkey");
            session.logout();
            const record = passkeyUnlock.record();
            registered.resolve({ ok: true, record });

            await expect(login).resolves.toEqual({ ok: false, error: "cancelled" });
            expect(passkeyUnlock.forget.mock.calls).toEqual([[record]]);
            expect(storage).toHaveLength(0);
        });

        it("lets go of a passkey whose record cannot be saved, and keeps the key saved before", async () => {
            const storage = new MockStorage();
            const user = account();
            const passkeyUnlock = fakePasskeys();
            const session = create(storage, { nsec: { passkeyUnlock } });
            await session.loginWithNsec(user.nsec, "plain");
            storage.setItem = () => { throw new DOMException("full", "QuotaExceededError"); };

            await expect(session.loginWithNsec(user.nsec, "passkey")).resolves.toEqual({ ok: false, error: "storage" });
            expect(passkeyUnlock.forget.mock.calls).toEqual([[expect.objectContaining({ credentialId: "AQ" })]]);
            expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBe(user.nsec);
        });

        it("lets go of the passkey that a new one replaces, and puts it back when the new one cannot be used", async () => {
            const storage = new MockStorage();
            const user = account();
            const passkeyUnlock = fakePasskeys();
            const session = create(storage, { nsec: { passkeyUnlock } });
            await session.loginWithNsec(user.nsec, "passkey");
            await expect(session.loginWithNsec(user.nsec, "passkey")).resolves.toEqual({ ok: true, pubkey: user.pubkey });
            expect(passkeyUnlock.forget.mock.calls).toEqual([[expect.objectContaining({ credentialId: "AQ" })]]);
            expect(savedPasskey(storage, user.pubkey)?.credentialId).toBe("Ag");

            // A key saved as plain text that does not go away would be read first.
            storage.setItem(TEST_STORAGE_KEYS.secretKey(user.pubkey), user.nsec);
            const removeItem = storage.removeItem.bind(storage);
            storage.removeItem = (key) => { if (key !== TEST_STORAGE_KEYS.secretKey(user.pubkey)) removeItem(key); };
            await expect(session.loginWithNsec(user.nsec, "passkey")).resolves.toEqual({ ok: false, error: "storage" });
            expect(passkeyUnlock.forget).toHaveBeenLastCalledWith(expect.objectContaining({ credentialId: "Aw" }));
            expect(savedPasskey(storage, user.pubkey)?.credentialId).toBe("Ag");
        });
    });

    describe("while a nostrconnect login waits", () => {
        function waiting() {
            const nip46 = fakeNip46(account());
            const [ready, completion] = [createDeferred<void>(), createDeferred<string>()];
            const cancel = vi.fn(async () => {});
            nip46.calls.startNostrConnect.mockImplementation(async () => ({
                connectionUri: "nostrconnect://x", ready: ready.promise, completion: completion.promise, cancel,
            }));
            return { nip46, ready, completion, cancel, session: create(new MockStorage(), { nip46: nip46.port }) };
        }
        const RELAYS = ["wss://relay.example/"];

        it("reports why it could not start", async () => {
            const { nip46, session } = waiting();
            nip46.calls.startNostrConnect.mockRejectedValueOnce(new Nip46Error("relay_connection_failed", "text"));
            await expect(session.startNostrConnect(RELAYS)).resolves.toMatchObject({ ok: false, error: "relay_connection_failed" });
        });

        it("cancels the wait when no relay answers", async () => {
            const { session, ready, completion, cancel } = waiting();
            const started = session.startNostrConnect(RELAYS);
            completion.promise.catch(() => {});
            ready.reject(new Nip46Error("relay_connection_failed", "text"));
            await expect(started).resolves.toMatchObject({ ok: false, error: "relay_connection_failed" });
            expect(cancel).toHaveBeenCalledOnce();
        });

        it.each(["as it starts", "before the relays answer", "after that"])("is cancelled by another login %s", async (when) => {
            const { nip46, session, ready, completion, cancel } = waiting();
            const other = account();
            const starting = session.startNostrConnect(RELAYS);
            if (when !== "as it starts") await new Promise((resolve) => setTimeout(resolve, 0));
            if (when === "after that") ready.resolve();
            const started = when === "after that" ? await starting : null;
            await session.loginWithNsec(other.nsec, "none");
            await vi.waitFor(() => expect(cancel).toHaveBeenCalledOnce());
            ready.resolve();
            // A service that does not ask the claim may still finish.
            completion.resolve(account().pubkey);

            if (started) await expect("ok" in started || started.completion).resolves.toEqual({ ok: false, error: "cancelled" });
            else await expect(starting).resolves.toEqual({ ok: false, error: "cancelled" });
            if (when !== "as it starts") await vi.waitFor(() => expect(nip46.calls.disconnect).toHaveBeenCalled());
            expect(session.session.value).toMatchObject({ type: "nsec", pubkey: other.pubkey });
        });

        it("reports why the signer's answer did not end in a login", async () => {
            const { session, ready, completion } = waiting();
            ready.resolve();
            const started = await session.startNostrConnect(RELAYS);
            if ("ok" in started) throw new Error("nostrconnect did not start");
            completion.reject(new Nip46Error("nostrconnect_timeout", "text"));
            await expect(started.completion).resolves.toMatchObject({ ok: false, error: "nostrconnect_timeout" });
        });
    });

    describe("when what was saved cannot be brought back", () => {
        it("ends a NIP-46 session that is gone or belongs to another account", async () => {
            for (const saved of [null, JSON.stringify({ userPubkey: account().pubkey })]) {
                const storage = new MockStorage();
                const user = account();
                const nip46 = fakeNip46(user);
                await create(storage, { nip46: nip46.port }).loginWithBunker("bunker://user");
                const key = TEST_STORAGE_KEYS.nip46Session(user.pubkey);
                if (saved) storage.setItem(key, saved);
                else storage.removeItem(key);

                const reloaded = create(storage, { nip46: nip46.port });
                await expect(reloaded.restore()).resolves.toEqual({ status: "failed", error: "nip46_session_missing" });
                expect(reloaded.readSaved()).toBeNull();
                expect(nip46.calls.restoreSessionInBackground).not.toHaveBeenCalled();
            }
        });

        it("keeps a NIP-46 session on record that fails to start, for a later reload", async () => {
            const storage = new MockStorage();
            const user = account();
            const nip46 = fakeNip46(user);
            await create(storage, { nip46: nip46.port }).loginWithBunker("bunker://user");
            const reloaded = create(storage, { nip46: nip46.port });
            nip46.calls.restoreSessionInBackground.mockRejectedValueOnce(new Error("text"));

            await expect(reloaded.restore()).resolves.toMatchObject({ status: "failed", error: "nip46_restore_failed" });
            expect(reloaded.session.value.isAuthenticated).toBe(false);
            await expect(reloaded.restore()).resolves.toEqual({ status: "restored", pubkey: user.pubkey });
        });

        it("ends a session whose saved key is another account's, or was in memory only", async () => {
            const storage = new MockStorage();
            const user = account();
            await create(storage).loginWithNsec(user.nsec, "plain");
            storage.setItem(TEST_STORAGE_KEYS.secretKey(user.pubkey), account().nsec);
            const other = create(storage);
            await expect(other.restore()).resolves.toEqual({ status: "failed", error: "identity_mismatch" });
            expect(other.readSaved()).toBeNull();

            await create(storage).loginWithNsec(user.nsec, "none");
            const memoryOnly = create(storage);
            await expect(memoryOnly.restore()).resolves.toEqual({ status: "signed-out" });
            expect(memoryOnly.readSaved()).toBeNull();
        });

        it("stops waiting for an extension once the login or the restore is given up", async () => {
            const storage = new MockStorage();
            const nip07 = fakeNip07(account().key);
            const session = create(storage, { nip07: { service: nip07.port } });
            await session.loginWithNip07();
            nip07.calls.isAvailable.mockReturnValue(false);
            nip07.calls.waitForExtension.mockImplementation(((_ms: number, { signal }: { signal: AbortSignal }) => (
                new Promise<boolean>((resolve) => { signal.addEventListener("abort", () => resolve(false)); })
            )) as never);

            const login = session.loginWithNip07();
            session.cancelLogin();
            await expect(login).resolves.toEqual({ ok: false, error: "cancelled" });
            const restored = session.restore();
            await Promise.resolve();
            session.cancelLogin();
            await expect(restored).resolves.toEqual({ status: "cancelled" });
        });

        it("keeps a NIP-07 session on record when the extension is missing or does not answer", async () => {
            const storage = new MockStorage();
            const user = account();
            const nip07 = fakeNip07(user.key);
            const session = create(storage, { nip07: { service: nip07.port } });
            await session.loginWithNip07();

            nip07.calls.isAvailable.mockReturnValue(false);
            nip07.calls.waitForExtension.mockResolvedValueOnce(false);
            await expect(session.restore()).resolves.toEqual({ status: "failed", error: "nip07_not_available" });
            nip07.calls.isAvailable.mockReturnValue(true);
            nip07.calls.authenticate.mockResolvedValueOnce({ success: false, error: "nip07_timeout" } as never);
            await expect(session.restore()).resolves.toEqual({ status: "failed", error: "nip07_timeout" });
            expect(session.readSaved()).toEqual({ method: "nip07", pubkey: user.pubkey });
        });
    });

    it("removes the passkey record at a logout also when nsec logins are no longer offered", async () => {
        const storage = new MockStorage();
        const user = account();
        createStorageLoginSessionRecord(storage, RECORD_KEY).write({ method: "nsec", pubkey: user.pubkey });
        storage.setItem(TEST_STORAGE_KEYS.passkeyUnlock(user.pubkey), "{}");
        const session = create(storage, { nsec: undefined });
        await expect(session.restore()).resolves.toEqual({ status: "failed", error: "nsec_unsupported" });
        session.logout();
        expect(storage).toHaveLength(0);
    });

    it("gets the connection of a remote signer back at a later request when the first try fails", async () => {
        const storage = new MockStorage();
        const user = account();
        const nip46 = fakeNip46(user);
        const logger = { error: vi.fn() };
        const session = create(storage, { nip46: nip46.port, logger });
        await session.loginWithBunker("bunker://user");
        // A login that connected and was then given up took the connection.
        const saving = createDeferred<void>();
        nip46.calls.saveSession.mockImplementationOnce((() => saving.promise) as () => void);
        const again = session.loginWithBunker("bunker://user");
        await vi.waitFor(() => expect(nip46.calls.saveSession).toHaveBeenCalledTimes(2));
        session.cancelLogin();
        saving.resolve();
        await again;

        nip46.calls.restoreSessionInBackground.mockRejectedValueOnce(new Error("offline"));
        await expect(signNote(session)).rejects.toThrow();
        expect(logger.error).toHaveBeenCalledWith("nip46 connection could not be brought back", expect.any(Error));
        await expect(signNote(session)).resolves.toMatchObject({ pubkey: user.pubkey });
        await signNote(session);
        expect(nip46.calls.restoreSessionInBackground).toHaveBeenCalledTimes(2);
    });

    it("ends only the session whose remote signer answers for another account, and does not tell that signer", async () => {
        const storage = new MockStorage();
        const user = account();
        const nip46 = fakeNip46(user);
        const logoutSavedSession = vi.fn();
        const session = create(storage, { nip46: { ...nip46.port, logoutSavedSession } });
        const mismatch = nip46.calls.setIdentityMismatchHandler.mock.calls[0]![0] as (pubkey: string) => void;
        await session.loginWithBunker("bunker://user");

        mismatch(account().pubkey);
        expect(session.session.value).toMatchObject({ type: "nip46", pubkey: user.pubkey });
        mismatch(user.pubkey);
        expect(session.session.value.isAuthenticated).toBe(false);
        expect(session.readSaved()).toBeNull();
        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user.pubkey))).toBeNull();
        expect(logoutSavedSession).not.toHaveBeenCalled();
    });
});
