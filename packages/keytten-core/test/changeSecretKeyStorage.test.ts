import { describe, expect, it, vi } from "vitest";
import { generateSecretKey, getPublicKey, nip19, verifyEvent } from "nostr-tools";
import { KeyStorage } from "keytten-core/keyStorage";
import { createStorageLoginAccountRecord } from "keytten-core/loginAccounts";
import { createLoginSession, createStorageLoginSessionRecord, type SecretKeyStorageChange } from "keytten-core/loginSession";
import { createInlineNip49Codec, readNcryptsecParams, type Nip49Codec } from "keytten-core/nip49";
import type { PasskeyUnlock } from "keytten-core/passkeyUnlock";
import type { SecretKeyStorageMode } from "keytten-core/storedSecretKey";
import { createDeferred, expectConsoleCallsNotToContain, MockStorage, TEST_STORAGE_KEYS } from "./support";

const PASSWORD = "correct horse battery";
const NEW_PASSWORD = "another long password";
const MODES = ["plain", "encrypted", "passkey", "none"] as const;

const inline = createInlineNip49Codec();
/** The real format, at the lowest cost. */
const codec: Nip49Codec = {
    encrypt: (secretKey, password, options) => inline.encrypt(secretKey, password, { ...options, logN: 1 }),
    decrypt: (ncryptsec, password) => inline.decrypt(ncryptsec, password),
};

function account() {
    const key = generateSecretKey();
    return { nsec: nip19.nsecEncode(key), pubkey: getPublicKey(key) };
}

/** Passkeys that open what they were made for. The key is never in the record. */
function fakePasskeys() {
    const keys = new Map<string, Uint8Array>();
    return {
        isSupported: async () => true,
        register: vi.fn<PasskeyUnlock["register"]>(async ({ secretKey }) => {
            const credentialId = `A${"QgwABCDEFGHI"[keys.size]}`;
            keys.set(credentialId, secretKey.slice());
            return {
                ok: true,
                record: { version: 1, credentialId, prfSalt: "A".repeat(43), iv: "A".repeat(16), ciphertext: `${credentialId}AA`.repeat(16) },
            };
        }),
        unlock: vi.fn<PasskeyUnlock["unlock"]>(async ({ credentialId }) => ({ ok: true, secretKey: keys.get(credentialId)!.slice() })),
        forget: vi.fn<PasskeyUnlock["forget"]>(),
    };
}

function setUp(storage = new MockStorage(), passkeyUnlock = fakePasskeys(), withList = true) {
    const logger = { error: vi.fn() };
    const open = (from: Storage = storage) => createLoginSession({
        storage: from,
        storageKeys: TEST_STORAGE_KEYS,
        record: withList
            ? createStorageLoginAccountRecord({ storage: from, sessionKey: "test:session", accountsKey: "test:accounts" })
            : createStorageLoginSessionRecord(from, "test:session"),
        logger,
        nsec: { nip49Codec: codec, passkeyUnlock },
    });
    return { storage, passkeyUnlock, logger, open, session: open() };
}

/** What the user gives to open a key saved as `mode`. */
function proof(mode: SecretKeyStorageMode, nsec: string): SecretKeyStorageChange {
    if (mode === "encrypted") return { currentPassword: PASSWORD };
    return mode === "none" ? { nsec } : {};
}

const savedKey = (storage: Storage, pubkey: string) => storage.getItem(TEST_STORAGE_KEYS.secretKey(pubkey));
const savedRecord = (storage: Storage, pubkey: string) => storage.getItem(TEST_STORAGE_KEYS.passkeyUnlock(pubkey));

function modeOf(storage: Storage, pubkey: string): SecretKeyStorageMode {
    const key = savedKey(storage, pubkey);
    if (key) return key.startsWith("ncryptsec1") ? "encrypted" : "plain";
    return savedRecord(storage, pubkey) ? "passkey" : "none";
}

/** Everything in the storage. */
function copyOf(storage: Storage): Record<string, string> {
    return Object.fromEntries(Array.from({ length: storage.length }, (_, index) => storage.key(index)!).map((key) => [key, storage.getItem(key)!]));
}

function storageWith(entries: Record<string, string>): MockStorage {
    const storage = new MockStorage();
    for (const [key, value] of Object.entries(entries)) storage.setItem(key, value);
    return storage;
}

async function signs(session: ReturnType<ReturnType<typeof setUp>["open"]>): Promise<boolean> {
    const { pubkey } = session.session.value;
    const signer = await session.createAuthService().getEventSigner(pubkey);
    const event = await signer.signEvent({ kind: 1, content: "", tags: [], created_at: 1 });
    return event.pubkey === pubkey && verifyEvent(event);
}

/** Reloads the page, unlocks the key with any of the passwords or the passkey, and signs. */
async function comesBack(open: ReturnType<typeof setUp>["open"], storage: Storage, passwords = [PASSWORD, NEW_PASSWORD]): Promise<boolean> {
    const session = open(storage);
    const restored = await session.restore();
    if (restored.status === "restored") return signs(session);
    if (restored.status !== "locked") return false;
    if (restored.unlock === "passkey") return (await session.unlockWithPasskey()).ok && signs(session);
    for (const password of passwords) {
        if ((await session.unlockWithPassword(password)).ok) return signs(session);
    }
    return false;
}

const changes = MODES.flatMap((from) => MODES.map((to) => [from, to] as const)).filter(([from, to]) => from !== to || from === "encrypted");

describe("changeSecretKeyStorage", () => {
    it.each(changes)("keeps a key saved as %s as %s, and the session goes on", async (from, to) => {
        const { storage, session, open, passkeyUnlock } = setUp();
        const user = account();
        await session.loginWithNsec(user.nsec, from, PASSWORD);
        const before = session.session.value;
        const seen: unknown[] = [];
        session.session.subscribe((value) => seen.push(value));
        const signer = await session.createAuthService().getEventSigner(user.pubkey);

        await expect(session.changeSecretKeyStorage(to, { ...proof(from, user.nsec), password: NEW_PASSWORD })).resolves.toEqual({ ok: true });

        expect(modeOf(storage, user.pubkey)).toBe(to);
        // Nobody hears of a new login, and a signature that was asked for before still comes.
        expect(session.session.value).toBe(before);
        expect(seen).toEqual([before]);
        await expect(signer.signEvent({ kind: 1, content: "", tags: [], created_at: 1 })).resolves.toMatchObject({ pubkey: user.pubkey });
        expect(session.accounts.value).toEqual([{ method: "nsec", pubkey: user.pubkey, kept: to !== "none" }]);
        // The new way opens it after a reload, and the old password does not.
        await expect(comesBack(open, storage, [NEW_PASSWORD])).resolves.toBe(to !== "none");
        // Only what is left protects the key, and only the plain one is readable.
        if (to !== "plain") expect(JSON.stringify(copyOf(storage))).not.toContain(user.nsec);
        if (to !== "passkey") expect(savedRecord(storage, user.pubkey)).toBeNull();
        expect(passkeyUnlock.forget).toHaveBeenCalledTimes(from === "passkey" ? 1 : 0);
    });

    it.each(["plain", "encrypted", "passkey", "none"] as const)("needs what protects the key to change it to %s", async (to) => {
        const { storage, session, passkeyUnlock } = setUp();
        const user = account();
        const change = (given: SecretKeyStorageChange) => session.changeSecretKeyStorage(to, { password: NEW_PASSWORD, ...given });

        await session.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        let saved = copyOf(storage);
        for (const currentPassword of [undefined, "", "not the password", NEW_PASSWORD]) {
            await expect(change({ currentPassword, nsec: user.nsec })).resolves.toEqual({ ok: false, error: "wrong-password" });
        }
        expect(copyOf(storage)).toEqual(saved);

        if (to !== "passkey") {
            await session.loginWithNsec(user.nsec, "passkey");
            saved = copyOf(storage);
            passkeyUnlock.unlock.mockResolvedValueOnce({ ok: false, error: "passkey_cancelled", detail: "get:NotAllowedError" });
            await expect(change({ currentPassword: PASSWORD, nsec: user.nsec })).resolves.toEqual({ ok: false, error: "passkey_cancelled" });
            // Another account's key behind the passkey.
            passkeyUnlock.unlock.mockResolvedValueOnce({ ok: true, secretKey: generateSecretKey() });
            await expect(change({})).resolves.toEqual({ ok: false, error: "identity_mismatch" });
            expect(copyOf(storage)).toEqual(saved);
        }

        if (to !== "none") {
            await session.loginWithNsec(user.nsec, "none");
            saved = copyOf(storage);
            await expect(change({})).resolves.toEqual({ ok: false, error: "nsec_required" });
            await expect(change({ nsec: "nsec1abc" })).resolves.toEqual({ ok: false, error: "invalid_nsec" });
            await expect(change({ nsec: account().nsec })).resolves.toEqual({ ok: false, error: "identity_mismatch" });
            expect(copyOf(storage)).toEqual(saved);
        }
        await expect(signs(session)).resolves.toBe(true);
    });

    /** The storage after each write of a change, as a tab that is closed right then leaves it. */
    it.each(changes)("never leaves the key lost or less safe midway from %s to %s", async (from, to) => {
        const { storage, session, open } = setUp();
        const user = account();
        await session.loginWithNsec(user.nsec, from, PASSWORD);
        const steps: Record<string, string>[] = [];
        for (const method of ["setItem", "removeItem"] as const) {
            const write = storage[method].bind(storage) as (...args: string[]) => void;
            storage[method] = (...args: string[]) => {
                write(...args);
                steps.push(copyOf(storage));
            };
        }

        await expect(session.changeSecretKeyStorage(to, { ...proof(from, user.nsec), password: NEW_PASSWORD })).resolves.toEqual({ ok: true });

        expect(steps.length).toBeGreaterThan(0);
        for (const step of steps) {
            const left = storageWith(step);
            expect([from, to]).toContain(modeOf(left, user.pubkey));
            // Not on its way to or from "none", where a reload is the end of it by choice.
            if (from !== "none" && to !== "none") await expect(comesBack(open, left)).resolves.toBe(true);
        }
    });

    it.each(changes.flatMap(([from, to]) => [1, 2].map((fails) => [from, to, fails] as const)))("keeps what was saved when the change from %s to %s fails at write %i", async (from, to, fails) => {
        const { storage, session, open, logger } = setUp();
        const user = account();
        await session.loginWithNsec(user.nsec, from, PASSWORD);
        const keys: string[] = [TEST_STORAGE_KEYS.secretKey(user.pubkey), TEST_STORAGE_KEYS.passkeyUnlock(user.pubkey)];
        const saved = keys.map((key) => storage.getItem(key));
        let count = 0;
        // One write that throws. What puts the old state back may write again.
        const failing = (key: string) => {
            if (keys.includes(key) && ++count === fails) throw new DOMException(`full: ${user.nsec}`, "QuotaExceededError");
        };
        const { setItem, removeItem } = storage;
        storage.setItem = (key, value) => { failing(key); setItem.call(storage, key, value); };
        storage.removeItem = (key) => { failing(key); removeItem.call(storage, key); };

        const result = await session.changeSecretKeyStorage(to, { ...proof(from, user.nsec), password: NEW_PASSWORD });

        await expect(signs(session)).resolves.toBe(true);
        if (result.ok) {
            // The failed write was not needed, as the removal of a record that was not there.
            expect(modeOf(storage, user.pubkey)).toBe(to);
            if (to !== "passkey") expect(savedRecord(storage, user.pubkey)).toBeNull();
        } else {
            expect(result).toEqual({ ok: false, error: "storage" });
            expect(keys.map((key) => storage.getItem(key))).toEqual(saved);
            expect(session.accounts.value).toEqual([{ method: "nsec", pubkey: user.pubkey, kept: from !== "none" }]);
        }
        if (modeOf(storage, user.pubkey) !== "none") await expect(comesBack(open, storage)).resolves.toBe(true);
        expect(JSON.stringify(result)).not.toContain(user.nsec);
        for (const [message] of logger.error.mock.calls) expect(message).not.toContain(user.nsec);
    });

    const ways = ["throws", "throws afterwards", "does nothing", "only reads throw"] as const;

    /** Reads and writes of what is saved for the account that go wrong, from the `from`th on. Counts those that did. */
    function breakStorage(storage: Storage, pubkey: string, { from, times, how }: { from: number; times: number; how: (typeof ways)[number] }) {
        const names: string[] = [TEST_STORAGE_KEYS.secretKey(pubkey), TEST_STORAGE_KEYS.passkeyUnlock(pubkey)];
        const { getItem, setItem, removeItem } = storage;
        const state = { failed: 0, isOn: true };
        let count = 0;
        const run = <T>(name: string, isRead: boolean, call: () => T): T => {
            if (!state.isOn || !names.includes(name) || (!isRead && how === "only reads throw") || ++count < from || state.failed === times) return call();
            state.failed++;
            if (how === "throws afterwards" && !isRead) call();
            if (how === "does nothing" && !isRead) return undefined as T;
            throw new DOMException("blocked", "SecurityError");
        };
        storage.getItem = (name) => run(name, true, () => getItem.call(storage, name));
        storage.setItem = (name, value) => run(name, false, () => setItem.call(storage, name, value));
        storage.removeItem = (name) => run(name, false, () => removeItem.call(storage, name));
        return state;
    }

    const actions = ["change", "login"] as const;
    const breakages = actions.flatMap((action) => MODES.flatMap((from) => MODES.map((to) => [action, from, to] as const)))
        .filter(([action, from, to]) => !(action === "change" && from === "none" && to === "none"));

    /** One step at a time goes wrong: once, twice in a row, or from then on. */
    it.each(breakages)("never loses the key or leaves it less safe when the storage fails: %s from %s to %s", async (action, from, to) => {
        for (const how of ways) {
            for (const times of [1, 2, Infinity]) {
                for (let step = 1; ; step++) {
                    const { storage, session, passkeyUnlock } = setUp();
                    const user = account();
                    await session.loginWithNsec(user.nsec, from, PASSWORD);
                    const before = [savedKey(storage, user.pubkey), savedRecord(storage, user.pubkey)];
                    passkeyUnlock.forget.mockClear();
                    const broken = breakStorage(storage, user.pubkey, { from: step, times, how });

                    const result = action === "change"
                        ? await session.changeSecretKeyStorage(to, { ...proof(from, user.nsec), password: NEW_PASSWORD })
                        : await session.loginWithNsec(user.nsec, to, NEW_PASSWORD);
                    broken.isOn = false;

                    const where = `${how} ${times}x at ${step}`;
                    const after = [savedKey(storage, user.pubkey) || null, savedRecord(storage, user.pubkey)];
                    const passkey = after[1] && (JSON.parse(after[1]) as { credentialId: string }).credentialId;
                    // The passkey that a saved record needs is never let go.
                    expect(passkeyUnlock.forget.mock.calls.map(([record]) => record.credentialId), where).not.toContain(passkey);
                    if (result.ok) {
                        // Unless the storage could not be read at all, which keeps nobody from a login without it.
                        if (action === "change" || to !== "none" || times === 1) {
                            expect(modeOf(storage, user.pubkey), where).toBe(to);
                            if (to !== "passkey") expect(passkey, where).toBeNull();
                        }
                    } else {
                        expect(result, where).toEqual({ ok: false, error: "storage" });
                        // Once the storage takes nothing at all, what went as the user asked cannot come back, nor what was added go.
                        const isStuck = times === Infinity && how !== "only reads throw";
                        if (from !== "none" && !(isStuck && to === "none")) expect(modeOf(storage, user.pubkey), where).not.toBe("none");
                        // With no read to show that the passkey's record is back, the plain key may be the only copy.
                        const isUnseen = times === Infinity && from === "passkey";
                        if (from !== "plain" && !isStuck && !isUnseen) expect(modeOf(storage, user.pubkey), where).not.toBe("plain");
                        if (times === 1) expect(after, where).toEqual(before);
                    }
                    await expect(signs(session), where).resolves.toBe(true);
                    if (broken.failed === 0) break;
                }
            }
        }
    });

    it("keeps the passkey when the storage drops the plain key without a word", async () => {
        const { storage, session } = setUp();
        const user = account();
        await session.loginWithNsec(user.nsec, "passkey");
        const record = savedRecord(storage, user.pubkey);
        const { setItem } = storage;
        storage.setItem = (key, value) => { if (key !== TEST_STORAGE_KEYS.secretKey(user.pubkey)) setItem.call(storage, key, value); };

        await expect(session.changeSecretKeyStorage("plain")).resolves.toEqual({ ok: false, error: "storage" });
        expect(savedRecord(storage, user.pubkey)).toBe(record);
        await expect(signs(session)).resolves.toBe(true);
    });

    it("puts an encrypted key back when a passkey record beside it cannot be removed", async () => {
        const { storage, session, open } = setUp();
        const user = account();
        await session.loginWithNsec(user.nsec, "passkey");
        const record = savedRecord(storage, user.pubkey)!;
        await session.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        // As a tab that was closed in the middle of a change leaves it.
        storage.setItem(TEST_STORAGE_KEYS.passkeyUnlock(user.pubkey), record);
        const saved = copyOf(storage);
        const { removeItem } = storage;
        storage.removeItem = (key) => { if (key !== TEST_STORAGE_KEYS.passkeyUnlock(user.pubkey)) removeItem.call(storage, key); };

        for (const mode of ["none", "plain", "encrypted"] as const) {
            await expect(session.changeSecretKeyStorage(mode, { currentPassword: PASSWORD, password: NEW_PASSWORD }))
                .resolves.toEqual({ ok: false, error: "storage" });
            expect(copyOf(storage)).toEqual(saved);
        }
        await expect(signs(session)).resolves.toBe(true);
        await expect(comesBack(open, storage, [PASSWORD])).resolves.toBe(true);
    });

    it("does not write over what another tab saves while the key is being encrypted", async () => {
        const storage = new MockStorage();
        const encrypting = createDeferred<void>();
        const encrypt = vi.fn<Nip49Codec["encrypt"]>(async (secretKey, password, options) => {
            await encrypting.promise;
            return codec.encrypt(secretKey, password, options);
        });
        const session = createLoginSession({
            storage,
            storageKeys: TEST_STORAGE_KEYS,
            record: createStorageLoginSessionRecord(storage, "test:session"),
            logger: { error: vi.fn() },
            nsec: { nip49Codec: { ...codec, encrypt } },
        });
        const user = account();
        await session.loginWithNsec(user.nsec, "plain");
        const change = session.changeSecretKeyStorage("encrypted", { password: NEW_PASSWORD });
        await vi.waitFor(() => expect(encrypt).toHaveBeenCalledOnce());
        storage.removeItem(TEST_STORAGE_KEYS.secretKey(user.pubkey));
        const saved = copyOf(storage);
        encrypting.resolve();

        await expect(change).resolves.toEqual({ ok: false, error: "changed_elsewhere" });
        expect(copyOf(storage)).toEqual(saved);
    });

    it("changes nothing when the new passkey is refused, and asks for nothing when the new password is too short", async () => {
        const { storage, session, passkeyUnlock } = setUp();
        const user = account();
        await session.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const saved = copyOf(storage);
        passkeyUnlock.register.mockResolvedValueOnce({ ok: false, error: "passkey_prf_unavailable", detail: "get:prf-missing" });
        await expect(session.changeSecretKeyStorage("passkey", { currentPassword: PASSWORD }))
            .resolves.toEqual({ ok: false, error: "passkey_prf_unavailable" });
        expect(copyOf(storage)).toEqual(saved);

        await session.loginWithNsec(user.nsec, "passkey");
        await expect(session.changeSecretKeyStorage("encrypted", { password: "short" })).resolves.toEqual({ ok: false, error: "password_too_short" });
        expect(passkeyUnlock.unlock).not.toHaveBeenCalled();
    });

    it("gives up a change that the user leaves, and lets go of a passkey that comes after it", async () => {
        const { storage, session, passkeyUnlock } = setUp();
        const user = account();
        await session.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const saved = copyOf(storage);
        const registered = createDeferred<Awaited<ReturnType<PasskeyUnlock["register"]>>>();
        passkeyUnlock.register.mockImplementationOnce(() => registered.promise);

        const change = session.changeSecretKeyStorage("passkey", { currentPassword: PASSWORD });
        await vi.waitFor(() => expect(passkeyUnlock.register).toHaveBeenCalledOnce());
        session.cancelLogin();
        const record = { version: 1 as const, credentialId: "AQ", prfSalt: "A".repeat(43), iv: "A".repeat(16), ciphertext: "A".repeat(64) };
        registered.resolve({ ok: true, record });

        await expect(change).resolves.toEqual({ ok: false, error: "cancelled" });
        expect(passkeyUnlock.forget.mock.calls).toEqual([[record]]);
        expect(copyOf(storage)).toEqual(saved);
        await expect(signs(session)).resolves.toBe(true);
    });

    it("saves nothing once the user has logged out, or another tab has saved the key anew", async () => {
        for (const meanwhile of ["logout", "other tab"] as const) {
            const { storage, session, passkeyUnlock } = setUp();
            const user = account();
            await session.loginWithNsec(user.nsec, "passkey");
            const unlock = createDeferred<Awaited<ReturnType<PasskeyUnlock["unlock"]>>>();
            passkeyUnlock.unlock.mockImplementationOnce(() => unlock.promise);
            const change = session.changeSecretKeyStorage("plain");

            if (meanwhile === "logout") session.logout();
            else storage.setItem(TEST_STORAGE_KEYS.secretKey(user.pubkey), await codec.encrypt(nip19.decode(user.nsec).data as Uint8Array, NEW_PASSWORD, { logN: 1, keySecurityByte: 0 }));
            const saved = copyOf(storage);
            unlock.resolve({ ok: true, secretKey: (nip19.decode(user.nsec).data as Uint8Array).slice() });

            await expect(change).resolves.toEqual({ ok: false, error: meanwhile === "logout" ? "cancelled" : "changed_elsewhere" });
            expect(copyOf(storage)).toEqual(saved);
            expect(session.session.value.isAuthenticated).toBe(meanwhile !== "logout");
        }
    });

    it("leaves the key out of memory when the user logs out just as it was saved", async () => {
        const { storage, passkeyUnlock } = setUp();
        const memory = { value: null as string | null, set(value: string | null) { this.value = value; } };
        const session = createLoginSession({
            storage,
            storageKeys: TEST_STORAGE_KEYS,
            record: createStorageLoginAccountRecord({ storage, sessionKey: "test:session", accountsKey: "test:accounts" }),
            logger: { error: vi.fn() },
            nsec: { keyStorage: new KeyStorage(storage, TEST_STORAGE_KEYS, { error: vi.fn() }, memory), nip49Codec: codec, passkeyUnlock },
        });
        const user = account();
        await session.loginWithNsec(user.nsec, "passkey");
        // The last thing that a change from a passkey does.
        passkeyUnlock.forget.mockImplementationOnce(() => { session.logout(); });

        await expect(session.changeSecretKeyStorage("plain")).resolves.toEqual({ ok: false, error: "cancelled" });
        expect(session.session.value.isAuthenticated).toBe(false);
        expect(memory.value).toBeNull();
        expect(modeOf(storage, user.pubkey)).toBe("none");
    });

    it.each([
        ["none", "nip07", "changed_elsewhere"],
        ["plain", "unreadable", "storage"],
    ] as const)("saves nothing over a key saved as %s once it is %s meanwhile", async (from, meanwhile, error) => {
        const storage = new MockStorage();
        const encrypting = createDeferred<void>();
        const session = createLoginSession({
            storage,
            storageKeys: TEST_STORAGE_KEYS,
            record: createStorageLoginAccountRecord({ storage, sessionKey: "test:session", accountsKey: "test:accounts" }),
            logger: { error: vi.fn() },
            nsec: { nip49Codec: { ...codec, encrypt: async (...given) => { await encrypting.promise; return codec.encrypt(...given); } } },
        });
        const user = account();
        await session.loginWithNsec(user.nsec, from);
        const change = session.changeSecretKeyStorage("encrypted", { ...proof(from, user.nsec), password: NEW_PASSWORD });
        await Promise.resolve();
        const { getItem } = storage;
        if (meanwhile === "nip07") {
            // Another tab signs the account in with an extension.
            const login = { method: "nip07", pubkey: user.pubkey };
            storage.setItem("test:accounts", JSON.stringify({ version: 1, accounts: [login] }));
            storage.setItem("test:session", JSON.stringify({ version: 1, ...login }));
        }
        const saved = copyOf(storage);
        if (meanwhile === "unreadable") {
            storage.getItem = (name) => {
                if (name === TEST_STORAGE_KEYS.secretKey(user.pubkey)) throw new DOMException("blocked", "SecurityError");
                return getItem.call(storage, name);
            };
        }
        encrypting.resolve();

        await expect(change).resolves.toEqual({ ok: false, error });
        storage.getItem = getItem;
        expect(copyOf(storage)).toEqual(saved);
    });

    it("refuses an nsec that is well formed but no key", async () => {
        const { session } = setUp();
        await session.loginWithNsec(account().nsec, "none");
        const zeros = nip19.nsecEncode(new Uint8Array(32));
        await expect(session.changeSecretKeyStorage("plain", { nsec: zeros })).resolves.toEqual({ ok: false, error: "invalid_nsec" });
    });

    it("takes the account off the list at the logout when that failed as the key went", async () => {
        const { storage, session } = setUp();
        const user = account();
        await session.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const { setItem, removeItem } = storage;
        const refuse = (name: string) => { if (name === "test:accounts") throw new DOMException("full", "QuotaExceededError"); };
        storage.setItem = (name, value) => { refuse(name); setItem.call(storage, name, value); };
        storage.removeItem = (name) => { refuse(name); removeItem.call(storage, name); };
        await expect(session.changeSecretKeyStorage("none", { currentPassword: PASSWORD })).resolves.toEqual({ ok: true });
        expect(session.accounts.value).toEqual([{ method: "nsec", pubkey: user.pubkey, kept: false }]);

        Object.assign(storage, { setItem, removeItem });
        session.logout();
        expect(copyOf(storage)).toEqual({});
    });

    it("keeps what is known of how an encrypted key was handled when its password changes", async () => {
        const { storage, session } = setUp();
        const user = account();
        const ncryptsec = await codec.encrypt(nip19.decode(user.nsec).data as Uint8Array, PASSWORD, { logN: 1, keySecurityByte: 1 });
        await session.loginWithNcryptsec(ncryptsec, PASSWORD);

        await expect(session.changeSecretKeyStorage("encrypted", { currentPassword: PASSWORD, password: NEW_PASSWORD })).resolves.toEqual({ ok: true });
        expect(savedKey(storage, user.pubkey)).not.toBe(ncryptsec);
        expect(readNcryptsecParams(savedKey(storage, user.pubkey)!)?.keySecurityByte).toBe(1);
    });

    it("takes an account off the list and puts it back, and leaves the others alone", async () => {
        const { storage, session } = setUp();
        const other = account();
        const user = account();
        await session.loginWithNsec(other.nsec, "encrypted", PASSWORD);
        await session.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        const others = savedKey(storage, other.pubkey);

        await session.changeSecretKeyStorage("none", { currentPassword: PASSWORD });
        expect(session.accounts.value).toEqual([
            { method: "nsec", pubkey: other.pubkey, kept: true },
            { method: "nsec", pubkey: user.pubkey, kept: false },
        ]);
        await session.changeSecretKeyStorage("passkey", { nsec: user.nsec });
        expect(session.accounts.value).toEqual([
            { method: "nsec", pubkey: other.pubkey, kept: true },
            { method: "nsec", pubkey: user.pubkey, kept: true },
        ]);
        expect(savedKey(storage, other.pubkey)).toBe(others);
    });

    it("works with one account at a time, where a key that is not saved ends with the page", async () => {
        const { storage, session, open } = setUp(undefined, undefined, false);
        const user = account();
        await session.loginWithNsec(user.nsec, "plain");
        await expect(session.changeSecretKeyStorage("encrypted", { password: PASSWORD })).resolves.toEqual({ ok: true });
        await expect(open().restore()).resolves.toEqual({ status: "locked", pubkey: user.pubkey, unlock: "password" });
        await expect(session.changeSecretKeyStorage("none", { currentPassword: PASSWORD })).resolves.toEqual({ ok: true });
        await expect(signs(session)).resolves.toBe(true);
        await expect(open(storage).restore()).resolves.toEqual({ status: "signed-out" });
    });

    it("refuses a session without a secret key, a locked one, and a storage that cannot be read", async () => {
        const { storage, session, open } = setUp();
        const user = account();
        await expect(session.changeSecretKeyStorage("none")).resolves.toEqual({ ok: false, error: "no_secret_key" });
        await session.loginWithNsec(user.nsec, "encrypted", PASSWORD);

        const reloaded = open();
        await reloaded.restore();
        await expect(reloaded.changeSecretKeyStorage("plain", { currentPassword: PASSWORD })).resolves.toEqual({ ok: false, error: "no_secret_key" });

        const { getItem } = storage;
        storage.getItem = (key) => {
            if (key === TEST_STORAGE_KEYS.secretKey(user.pubkey)) throw new DOMException("blocked", "SecurityError");
            return getItem.call(storage, key);
        };
        await expect(session.changeSecretKeyStorage("plain", { currentPassword: PASSWORD })).resolves.toEqual({ ok: false, error: "storage" });
    });

    it("says nothing of the key or the passwords in its results and logs", async () => {
        const { session, passkeyUnlock, logger } = setUp();
        const user = account();
        const results: unknown[] = [];
        await session.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        results.push(await session.changeSecretKeyStorage("passkey", { currentPassword: "not the password" }));
        passkeyUnlock.register.mockRejectedValueOnce(new Error(`${user.nsec} ${PASSWORD}`));
        results.push(await session.changeSecretKeyStorage("passkey", { currentPassword: PASSWORD }));
        results.push(await session.changeSecretKeyStorage("none", { currentPassword: PASSWORD }));

        expect(results).toEqual([{ ok: false, error: "wrong-password" }, { ok: false, error: "codec-failed" }, { ok: true }]);
        expectConsoleCallsNotToContain([logger.error], [user.nsec, PASSWORD]);
    });
});
