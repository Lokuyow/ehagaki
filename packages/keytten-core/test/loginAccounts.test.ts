import { describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey, nip19, type EventTemplate } from "nostr-tools";
import { createStorageLoginAccountRecord } from "keytten-core/loginAccounts";
import {
    createLoginSession,
    createStorageLoginSessionRecord,
    type LoginAccount,
    type LoginSessionOptions,
    type Nip46Port,
} from "keytten-core/loginSession";
import { createInlineNip49Codec } from "keytten-core/nip49";
import type { PasskeyUnlock } from "keytten-core/passkeyUnlock";
import { createDeferred, MockStorage, TEST_STORAGE_KEYS } from "./support";

const SESSION_KEY = "test:session";
const ACCOUNTS_KEY = "test:accounts";
const TAB_KEY = "test:tab-account";
const PASSWORD = "correct horse battery";
const A = "a".repeat(64);
const B = "b".repeat(64);

function account() {
    const key = generateSecretKey();
    return { key, nsec: nip19.nsecEncode(key), pubkey: getPublicKey(key) };
}

/** Tabs of one browser: they share `storage`, and each hears what the others write, as from the `storage` event. */
function browser() {
    const storage = new MockStorage();
    const windows = new Set<EventTarget>();
    function tab(ownStorage: Storage = new MockStorage()) {
        const events = new EventTarget();
        windows.add(events);
        const tell = (key: string | null) => {
            for (const other of windows) {
                if (other !== events) other.dispatchEvent(Object.assign(new Event("storage"), { storageArea: shared, key }));
            }
        };
        // The same storage for every tab, but each write tells the others.
        const shared: Storage = Object.assign(Object.create(storage) as Storage, {
            setItem: (key: string, value: string) => { storage.setItem(key, value); tell(key); },
            removeItem: (key: string) => { storage.removeItem(key); tell(key); },
        });
        return { storage: shared, tabStorage: ownStorage, events };
    }
    return { storage, tab };
}

type Tab = { storage: Storage; tabStorage?: Storage; events?: EventTarget };

function createRecord({ storage, tabStorage, events }: Tab) {
    return createStorageLoginAccountRecord({
        storage,
        sessionKey: SESSION_KEY,
        accountsKey: ACCOUNTS_KEY,
        ...(tabStorage ? { tab: { storage: tabStorage, key: TAB_KEY } } : {}),
        // Whichever tab wrote: the test's storages differ in identity only.
        ...(events ? {
            events: {
                addEventListener: (_type: string, listener: (event: Event) => void) => {
                    events.addEventListener("storage", (event) => {
                        listener(Object.assign(new Event("storage"), { storageArea: storage, key: (event as StorageEvent).key }));
                    });
                },
                removeEventListener: vi.fn(),
            } as unknown as Window,
        } : {}),
    });
}

function create(tab: Tab, overrides: Partial<LoginSessionOptions> = {}) {
    return createLoginSession({
        storage: tab.storage,
        storageKeys: TEST_STORAGE_KEYS,
        record: createRecord(tab),
        logger: { error: vi.fn() },
        nsec: { nip49Codec: createInlineNip49Codec() },
        ...overrides,
    });
}

const kept = (method: LoginAccount["method"], pubkey: string): LoginAccount => ({ method, pubkey, kept: true });

/** An extension with one account chosen at a time. */
function fakeNip07(initialKey: Uint8Array) {
    let key = initialKey;
    return {
        choose(next: Uint8Array) { key = next; },
        port: {
            isAvailable: () => true,
            waitForExtension: async () => true,
            authenticate: vi.fn(async () => ({
                success: true as const,
                pubkeyHex: getPublicKey(key),
                pubkeyData: { hex: getPublicKey(key), npub: "", nprofile: "" },
            })),
            getPublicKey: async () => getPublicKey(key),
            signEvent: async (template: EventTemplate) => finalizeEvent(template, key),
        },
    };
}

type User = ReturnType<typeof account>;

/** A NIP-46 service with one connection at a time, for several accounts: `bunker://<pubkey>`. */
function fakeNip46(users: User[]) {
    let live: User | null = null;
    const find = (pubkey: string) => users.find((user) => user.pubkey === pubkey)!;
    const calls = {
        storageKeys: TEST_STORAGE_KEYS,
        connect: vi.fn(async (url: string) => {
            live = find(url.slice("bunker://".length));
            return live.pubkey;
        }),
        startNostrConnect: vi.fn(),
        saveSession: vi.fn(async (storage: Storage, pubkey: string) => {
            storage.setItem(TEST_STORAGE_KEYS.nip46Session(pubkey), JSON.stringify({ userPubkey: pubkey }));
        }),
        loadSavedSession: vi.fn(async (storage: Storage, pubkey: string) =>
            JSON.parse(storage.getItem(TEST_STORAGE_KEYS.nip46Session(pubkey)) ?? "null") as { userPubkey: string } | null),
        clearSavedSession: vi.fn((storage: Storage, pubkey: string) => storage.removeItem(TEST_STORAGE_KEYS.nip46Session(pubkey))),
        logoutSavedSession: vi.fn((storage: Storage, pubkey: string) => storage.removeItem(TEST_STORAGE_KEYS.nip46Session(pubkey))),
        restoreSessionInBackground: vi.fn(async (session: { userPubkey: string }) => {
            live = find(session.userPubkey);
            return session.userPubkey;
        }),
        bindSessionPersistence: vi.fn(),
        disconnect: vi.fn(async () => { live = null; }),
        getSignerForSession: vi.fn(async (pubkey: string) => {
            const user = live;
            return user?.pubkey === pubkey
                ? { signEvent: async (template: EventTemplate) => finalizeEvent(template, user.key) }
                : null;
        }),
        renewConnection: vi.fn(),
        setIdentityMismatchHandler: vi.fn(),
    };
    return { calls, port: calls as unknown as Nip46Port, connected: () => live?.pubkey ?? null };
}

async function signedBy(session: ReturnType<typeof create>): Promise<string> {
    const signer = await session.createAuthService().getEventSigner();
    return (await signer.signEvent({ kind: 1, content: "hello", tags: [], created_at: 1 })).pubkey;
}

describe("createStorageLoginAccountRecord", () => {
    it("lists the accounts in the order they were added, each with one method", () => {
        const storage = new MockStorage();
        const record = createRecord({ storage });
        record.write({ method: "nsec", pubkey: A });
        record.write({ method: "nip07", pubkey: B });
        record.write({ method: "nosskey", pubkey: A });

        expect(record.list()).toEqual([{ method: "nosskey", pubkey: A }, { method: "nip07", pubkey: B }]);
        expect(record.read()).toEqual({ method: "nosskey", pubkey: A });
        expect(JSON.parse(storage.getItem(ACCOUNTS_KEY)!)).toEqual({
            version: 1,
            accounts: [{ method: "nosskey", pubkey: A }, { method: "nip07", pubkey: B }],
        });
    });

    it("takes over the account that a client with one account saved", () => {
        const storage = new MockStorage();
        createStorageLoginSessionRecord(storage, SESSION_KEY).write({ method: "nip46", pubkey: A });
        const record = createRecord({ storage, tabStorage: new MockStorage() });

        expect(record.read()).toEqual({ method: "nip46", pubkey: A });
        expect(record.list()).toEqual([{ method: "nip46", pubkey: A }]);
        record.write({ method: "nip07", pubkey: B });
        expect(record.list()).toEqual([{ method: "nip46", pubkey: A }, { method: "nip07", pubkey: B }]);
    });

    it.each([
        ["an unlisted account", (record: ReturnType<typeof createRecord>) => record.write({ method: "nsec", pubkey: B }, { listed: false })],
        ["the removal of another account", (record: ReturnType<typeof createRecord>) => record.remove(B)],
        ["no account in use", (record: ReturnType<typeof createRecord>) => record.clear()],
    ])("keeps the account of an earlier version listed after %s", (_name, change) => {
        for (const tabStorage of [undefined, new MockStorage()]) {
            const storage = new MockStorage();
            createStorageLoginSessionRecord(storage, SESSION_KEY).write({ method: "nsec", pubkey: A });
            const record = createRecord({ storage, ...(tabStorage ? { tabStorage } : {}) });
            change(record);
            expect(record.list()).toEqual([{ method: "nsec", pubkey: A }]);
        }
    });

    it("leaves nothing in the storage when the last account goes", () => {
        const storage = new MockStorage();
        const record = createRecord({ storage, tabStorage: new MockStorage() });
        record.write({ method: "nsec", pubkey: A });
        record.remove(A);
        expect(storage).toHaveLength(0);
        record.write({ method: "nsec", pubkey: B }, { listed: false });
        expect(storage).toHaveLength(0);
    });

    it("lets a version without a list go on with the account in use", () => {
        const storage = new MockStorage();
        const record = createRecord({ storage, tabStorage: new MockStorage() });
        record.write({ method: "nsec", pubkey: A });
        record.write({ method: "nip07", pubkey: B });
        expect(createStorageLoginSessionRecord(storage, SESSION_KEY).read()).toEqual({ method: "nip07", pubkey: B });
    });

    it("reads a malformed list as empty and skips malformed entries", () => {
        const storage = new MockStorage();
        const record = createRecord({ storage });
        for (const raw of ["{", "null", "[]", JSON.stringify({ version: 2, accounts: [{ method: "nsec", pubkey: A }] })]) {
            storage.setItem(ACCOUNTS_KEY, raw);
            expect(record.list(), raw).toEqual([]);
        }
        storage.setItem(ACCOUNTS_KEY, JSON.stringify({
            version: 1,
            accounts: [null, { method: "nsec", pubkey: "A".repeat(64) }, { method: "email", pubkey: B }, { method: "nsec", pubkey: A }, { method: "nip07", pubkey: A }],
        }));
        expect(record.list()).toEqual([{ method: "nsec", pubkey: A }]);
    });

    it("keeps each tab's own account over a reload, and starts a new tab with the last one", () => {
        const storage = new MockStorage();
        const [first, second] = [new MockStorage(), new MockStorage()];
        createRecord({ storage, tabStorage: first }).write({ method: "nip07", pubkey: A });
        // The second tab only read it, and still keeps it.
        expect(createRecord({ storage, tabStorage: second }).read()).toEqual({ method: "nip07", pubkey: A });
        createRecord({ storage, tabStorage: first }).write({ method: "nosskey", pubkey: B });

        expect(createRecord({ storage, tabStorage: first }).read()).toEqual({ method: "nosskey", pubkey: B });
        expect(createRecord({ storage, tabStorage: second }).read()).toEqual({ method: "nip07", pubkey: A });
        expect(createRecord({ storage, tabStorage: new MockStorage() }).read()).toEqual({ method: "nosskey", pubkey: B });
    });

    it("never puts another account in the place of one that is gone", () => {
        const storage = new MockStorage();
        const [first, second] = [new MockStorage(), new MockStorage()];
        createRecord({ storage, tabStorage: first }).write({ method: "nip07", pubkey: A });
        createRecord({ storage, tabStorage: second }).write({ method: "nosskey", pubkey: B });

        createRecord({ storage, tabStorage: second }).remove(A);
        expect(createRecord({ storage, tabStorage: first }).read()).toBeNull();
        createRecord({ storage, tabStorage: second }).clear();
        expect(createRecord({ storage, tabStorage: second }).read()).toBeNull();
        expect(createRecord({ storage, tabStorage: second }).list()).toEqual([{ method: "nosskey", pubkey: B }]);
    });

    it("works without the tab's storage when the browser blocks it", () => {
        const blocked = new MockStorage();
        blocked.getItem = () => { throw new Error("blocked"); };
        blocked.setItem = () => { throw new Error("blocked"); };
        const record = createRecord({ storage: new MockStorage(), tabStorage: blocked });
        record.write({ method: "nip07", pubkey: A });
        expect(record.read()).toEqual({ method: "nip07", pubkey: A });
        record.write({ method: "nsec", pubkey: B }, { listed: false });
        expect(record.read()).toBeNull();
        expect(record.list()).toEqual([{ method: "nip07", pubkey: A }]);
    });
});

describe("createLoginSession with several accounts", () => {
    it("keeps the key of each account when another one is added, and tells who is there", async () => {
        const storage = new MockStorage();
        const [first, second] = [account(), account()];
        const session = create({ storage, tabStorage: new MockStorage() });
        const seen: string[][] = [];
        const stop = session.accounts.subscribe((accounts) => { seen.push(accounts.map(({ pubkey }) => pubkey)); });

        await session.loginWithNsec(first.nsec, "encrypted", PASSWORD);
        await session.loginWithNsec(second.nsec, "plain");
        expect(session.accounts.value).toEqual([kept("nsec", first.pubkey), kept("nsec", second.pubkey)]);
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(first.pubkey))).toMatch(/^ncryptsec1/);
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(second.pubkey))).toBe(second.nsec);
        expect(storage.getItem(ACCOUNTS_KEY)).not.toContain("sec1");
        stop();
        session.logout();
        expect(seen).toEqual([[], [first.pubkey], [first.pubkey, second.pubkey]]);
    });

    it("brings back a login saved by 0.1.0 or 0.2.0, and keeps it when another account is added", async () => {
        const storage = new MockStorage();
        const [old, next] = [account(), account()];
        // What those versions leave: the session record and the account's key.
        const before = create({ storage }, { record: createStorageLoginSessionRecord(storage, SESSION_KEY), forgetPreviousAccount: true });
        await before.loginWithNsec(old.nsec, "encrypted", PASSWORD);

        const session = create({ storage, tabStorage: new MockStorage() });
        expect(session.accounts.value).toEqual([kept("nsec", old.pubkey)]);
        await expect(session.restore()).resolves.toEqual({ status: "locked", pubkey: old.pubkey, unlock: "password" });
        await expect(session.loginWithNsec(next.nsec, "plain")).resolves.toMatchObject({ ok: true });
        expect(session.accounts.value).toEqual([kept("nsec", old.pubkey), kept("nsec", next.pubkey)]);
        await expect(session.switchAccount(old.pubkey)).resolves.toMatchObject({ status: "locked" });
        await expect(session.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: true, pubkey: old.pubkey });
        await expect(signedBy(session)).resolves.toBe(old.pubkey);
    });

    it("stays with the current account until the other one is unlocked, and locks what it leaves", async () => {
        const [first, second] = [account(), account()];
        const session = create({ storage: new MockStorage(), tabStorage: new MockStorage() });
        await session.loginWithNsec(first.nsec, "encrypted", PASSWORD);
        await session.loginWithNsec(second.nsec, "encrypted", PASSWORD);

        await expect(session.switchAccount(first.pubkey)).resolves.toEqual({ status: "locked", pubkey: first.pubkey, unlock: "password" });
        await expect(session.unlockWithPassword("wrong password")).resolves.toMatchObject({ ok: false });
        expect(session.session.value.pubkey).toBe(second.pubkey);
        await expect(signedBy(session)).resolves.toBe(second.pubkey);
        await expect(session.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: true, pubkey: first.pubkey });
        await expect(signedBy(session)).resolves.toBe(first.pubkey);
        // The key that was left is not kept open.
        await expect(session.switchAccount(second.pubkey)).resolves.toMatchObject({ status: "locked", pubkey: second.pubkey });
    });

    it("keeps every key when a switch is given up, and a logout ends only the current account", async () => {
        const storage = new MockStorage();
        const [first, second] = [account(), account()];
        const session = create({ storage, tabStorage: new MockStorage() });
        await session.loginWithNsec(first.nsec, "encrypted", PASSWORD);
        await session.loginWithNsec(second.nsec, "encrypted", PASSWORD);

        await session.switchAccount(first.pubkey);
        session.cancelLogin();
        await expect(session.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: false, error: "nothing_to_unlock" });

        await session.switchAccount(first.pubkey);
        session.logout();
        expect(session.session.value.isAuthenticated).toBe(false);
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(second.pubkey))).toBeNull();
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(first.pubkey))).toMatch(/^ncryptsec1/);
        expect(session.accounts.value).toEqual([kept("nsec", first.pubkey)]);
        // Signed out, with a switch waiting: a logout must not reach the account of the switch.
        await session.switchAccount(first.pubkey);
        session.logout();
        expect(session.accounts.value).toEqual([kept("nsec", first.pubkey)]);
        // Nothing takes the place of the account that was logged out.
        await expect(session.restore()).resolves.toEqual({ status: "signed-out" });
    });

    it("goes back to the key the reload left locked when a switch is given up", async () => {
        const storage = new MockStorage();
        const tabStorage = new MockStorage();
        const [first, second] = [account(), account()];
        const before = create({ storage, tabStorage });
        await before.loginWithNsec(first.nsec, "encrypted", PASSWORD);
        await before.loginWithNsec(second.nsec, "encrypted", PASSWORD);

        const session = create({ storage, tabStorage });
        await expect(session.restore()).resolves.toMatchObject({ status: "locked", pubkey: second.pubkey });
        await expect(session.switchAccount(first.pubkey)).resolves.toMatchObject({ status: "locked", pubkey: first.pubkey });
        session.cancelLogin();
        await expect(session.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: true, pubkey: second.pubkey });
    });

    it("removes one account's key and leaves the others and the session alone", async () => {
        const storage = new MockStorage();
        const [first, second] = [account(), account()];
        const session = create({ storage, tabStorage: new MockStorage() });
        await session.loginWithNsec(first.nsec, "encrypted", PASSWORD);
        await session.loginWithNsec(second.nsec, "plain");
        // Of an account this client does not list.
        storage.setItem(TEST_STORAGE_KEYS.secretKey(A), "other");

        session.removeAccount(A);
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(A))).toBe("other");
        await session.switchAccount(first.pubkey);
        session.removeAccount(first.pubkey);
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(first.pubkey))).toBeNull();
        expect(session.accounts.value).toEqual([kept("nsec", second.pubkey)]);
        expect(session.session.value.pubkey).toBe(second.pubkey);
        await expect(session.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: false, error: "nothing_to_unlock" });

        session.removeAccount(second.pubkey);
        expect(session.session.value.isAuthenticated).toBe(false);
        expect(session.accounts.value).toEqual([]);
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(second.pubkey))).toBeNull();
    });

    it("lists a key in memory only as the current account, and never after it was left", async () => {
        const storage = new MockStorage();
        const tabStorage = new MockStorage();
        const [saved, unsaved] = [account(), account()];
        const session = create({ storage, tabStorage });
        await session.loginWithNsec(saved.nsec, "plain");
        await session.loginWithNsec(unsaved.nsec, "none");
        expect(session.accounts.value).toEqual([kept("nsec", saved.pubkey), { method: "nsec", pubkey: unsaved.pubkey, kept: false }]);

        // After a reload the key is gone. The saved account does not take its place unasked.
        const reloaded = create({ storage, tabStorage });
        await expect(reloaded.restore()).resolves.toEqual({ status: "signed-out" });
        expect(reloaded.accounts.value).toEqual([kept("nsec", saved.pubkey)]);

        await expect(session.switchAccount(saved.pubkey)).resolves.toEqual({ status: "restored", pubkey: saved.pubkey });
        expect(session.accounts.value).toEqual([kept("nsec", saved.pubkey)]);
        await expect(session.switchAccount(unsaved.pubkey)).resolves.toEqual({ status: "failed", error: "account_not_found" });
    });

    it("stays with the current account when the extension holds another one", async () => {
        const storage = new MockStorage();
        const tabStorage = new MockStorage();
        const [first, second] = [account(), account()];
        const nip07 = fakeNip07(first.key);
        const session = create({ storage, tabStorage }, { nip07: { service: nip07.port } });
        await session.loginWithNip07();
        nip07.choose(second.key);
        await session.loginWithNip07();

        await expect(session.switchAccount(first.pubkey)).resolves.toEqual({ status: "failed", error: "identity_mismatch" });
        expect(session.session.value.pubkey).toBe(second.pubkey);
        expect(session.readSaved()).toEqual({ method: "nip07", pubkey: second.pubkey });
        nip07.choose(first.key);
        await expect(session.switchAccount(first.pubkey)).resolves.toEqual({ status: "restored", pubkey: first.pubkey });

        // On a reload the account in use cannot come back, but stays listed.
        nip07.choose(second.key);
        const reloaded = create({ storage, tabStorage }, { nip07: { service: nip07.port } });
        await expect(reloaded.restore()).resolves.toEqual({ status: "failed", error: "identity_mismatch" });
        expect(reloaded.accounts.value).toEqual([kept("nip07", first.pubkey), kept("nip07", second.pubkey)]);
    });

    it("asks Nosskey for the account before it switches", async () => {
        const [first, second] = [account(), account()];
        let chosen = first.pubkey;
        const nosskey = {
            readPublicKey: vi.fn(async (_isCurrent: () => boolean, _expected?: string) => chosen),
            signer: vi.fn(),
            dismissApproval: vi.fn(),
        };
        const session = create({ storage: new MockStorage(), tabStorage: new MockStorage() }, { nosskey });
        await session.loginWithNosskey();
        await session.loginWithNsec(second.nsec, "plain");

        chosen = second.pubkey;
        await expect(session.switchAccount(first.pubkey)).resolves.toEqual({ status: "failed", error: "identity_mismatch" });
        expect(nosskey.readPublicKey).toHaveBeenLastCalledWith(expect.any(Function), first.pubkey);
        expect(session.session.value).toMatchObject({ type: "nsec", pubkey: second.pubkey });
        chosen = first.pubkey;
        await expect(session.switchAccount(first.pubkey)).resolves.toEqual({ status: "restored", pubkey: first.pubkey });

        await session.switchAccount(second.pubkey);
        nosskey.readPublicKey.mockImplementationOnce(() => new Promise(() => {}));
        void session.switchAccount(first.pubkey);
        await vi.waitFor(() => expect(nosskey.readPublicKey).toHaveBeenCalledTimes(4));
        nosskey.dismissApproval.mockClear();
        session.cancelLogin();
        expect(nosskey.dismissApproval).toHaveBeenCalledOnce();
        expect(session.session.value.pubkey).toBe(second.pubkey);
    });

    it("connects to the remote signer of the account it switches to, and keeps both sessions", async () => {
        const storage = new MockStorage();
        const [first, second] = [account(), account()];
        const nip46 = fakeNip46([first, second]);
        const session = create({ storage, tabStorage: new MockStorage() }, { nip46: nip46.port });
        await session.loginWithBunker(`bunker://${first.pubkey}`);
        await session.loginWithBunker(`bunker://${second.pubkey}`);

        await expect(session.switchAccount(first.pubkey)).resolves.toEqual({ status: "restored", pubkey: first.pubkey });
        expect(nip46.connected()).toBe(first.pubkey);
        await expect(signedBy(session)).resolves.toBe(first.pubkey);

        // The other account's session goes; the live connection is not its own.
        nip46.calls.disconnect.mockClear();
        session.removeAccount(second.pubkey);
        expect(nip46.calls.disconnect).not.toHaveBeenCalled();
        expect(session.accounts.value).toEqual([kept("nip46", first.pubkey)]);
        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(first.pubkey))).not.toBeNull();
        await expect(signedBy(session)).resolves.toBe(first.pubkey);
    });

    describe("when a new NIP-46 login of a saved account is given up while it is saved", () => {
        /** `first` is saved; a second login of the account waits for its key to be sealed. */
        async function savingAgain(beforeSecond: (storage: Storage, key: string) => void = () => {}) {
            const { tab } = browser();
            // This tab does not hear of the other one.
            const { events: _events, ...own } = tab();
            const { storage } = own;
            const user = account();
            const key = TEST_STORAGE_KEYS.nip46Session(user.pubkey);
            const nip46 = fakeNip46([user]);
            const sealed = createDeferred<void>();
            let saves = 0;
            nip46.calls.saveSession.mockImplementation(async () => {
                const save = ++saves;
                if (save === 1) return storage.setItem(key, "first");
                await sealed.promise;
                if (save === saves) storage.setItem(key, "second");
            });
            nip46.calls.clearSavedSession.mockImplementation(() => {
                saves++;
                storage.removeItem(key);
            });
            const session = create(own, { nip46: nip46.port });
            await session.loginWithBunker(`bunker://${user.pubkey}`);
            beforeSecond(storage, key);
            const login = session.loginWithBunker(`bunker://${user.pubkey}`);
            await vi.waitFor(() => expect(saves).toBe(2));
            const giveUp = async () => {
                session.cancelLogin();
                sealed.resolve();
                await expect(login).resolves.toEqual({ ok: false, error: "cancelled" });
                await new Promise((resolve) => setTimeout(resolve));
                expect(nip46.connected()).toBeNull();
            };
            return { tab, user, storage, key, giveUp };
        }

        it("keeps what another tab saved for the account meanwhile", async () => {
            const { storage, key, giveUp } = await savingAgain();
            storage.setItem(key, "another tab's");
            await giveUp();
            expect(storage.getItem(key)).toBe("another tab's");
        });

        it("does not bring back an account that another tab removed meanwhile", async () => {
            const { tab, user, storage, key, giveUp } = await savingAgain();
            create(tab(), { nip46: fakeNip46([user]).port }).removeAccount(user.pubkey);
            expect(storage.getItem(key)).toBeNull();
            await giveUp();
            expect(storage.getItem(key)).toBeNull();
        });

        it("keeps the saved session when it could not be read as the save started", async () => {
            const { storage, key, giveUp } = await savingAgain((target, saved) => {
                const read = target.getItem.bind(target);
                let isBlocked = true;
                target.getItem = (name) => {
                    if (name !== saved || !isBlocked) return read(name);
                    isBlocked = false;
                    throw new DOMException("blocked", "SecurityError");
                };
            });
            await giveUp();
            expect(storage.getItem(key)).toBe("first");
        });
    });

    it("leaves the connection to the account that the user switched to last", async () => {
        const [first, second, third] = [account(), account(), account()];
        const nip46 = fakeNip46([first, second, third]);
        const session = create({ storage: new MockStorage(), tabStorage: new MockStorage() }, { nip46: nip46.port });
        for (const { pubkey } of [second, third, first]) await session.loginWithBunker(`bunker://${pubkey}`);

        // The service has taken the second account's session, and still closes the connection before.
        const closed = createDeferred<void>();
        nip46.calls.restoreSessionInBackground.mockImplementationOnce(async ({ userPubkey }) => {
            await closed.promise;
            return userPubkey;
        });
        const slow = session.switchAccount(second.pubkey);
        await vi.waitFor(() => expect(nip46.calls.restoreSessionInBackground).toHaveBeenCalledOnce());
        await expect(session.switchAccount(third.pubkey)).resolves.toEqual({ status: "restored", pubkey: third.pubkey });
        closed.resolve();
        await expect(slow).resolves.toEqual({ status: "cancelled" });
        expect(nip46.connected()).toBe(third.pubkey);
        await expect(signedBy(session)).resolves.toBe(third.pubkey);
    });

    it("does not take the connection back for the current account while the user switches to another one", async () => {
        const [first, second] = [account(), account()];
        const nip46 = fakeNip46([first, second]);
        const claims: { claim: (pubkey: string) => boolean }[] = [];
        const closed = createDeferred<void>();
        const restore = nip46.calls.restoreSessionInBackground.getMockImplementation()!;
        (nip46.calls.restoreSessionInBackground as unknown as ReturnType<typeof vi.fn>).mockImplementation(async (saved, _persistence, options) => {
            if (!options.claim(saved.userPubkey)) throw new Error("cancelled");
            claims.push(options);
            await restore(saved);
            if (saved.userPubkey === second.pubkey) await closed.promise;
            return saved.userPubkey;
        });
        const session = create({ storage: new MockStorage(), tabStorage: new MockStorage() }, { nip46: nip46.port });
        for (const { pubkey } of [second, first]) await session.loginWithBunker(`bunker://${pubkey}`);
        // A login that was given up took the connection, so the next signature asks for it back.
        nip46.calls.saveSession.mockImplementationOnce(() => new Promise(() => {}));
        void session.loginWithBunker(`bunker://${first.pubkey}`);
        await vi.waitFor(() => expect(nip46.calls.saveSession).toHaveBeenCalledTimes(3));
        session.cancelLogin();
        const saved = createDeferred<{ userPubkey: string }>();
        nip46.calls.loadSavedSession.mockImplementationOnce(() => saved.promise);
        const signing = signedBy(session).catch(() => "refused");

        await vi.waitFor(() => expect(nip46.calls.loadSavedSession).toHaveBeenCalledOnce());
        const switching = session.switchAccount(second.pubkey);
        await vi.waitFor(() => expect(claims).toHaveLength(1));
        saved.resolve({ userPubkey: first.pubkey });
        await expect(signing).resolves.toBe("refused");
        closed.resolve();
        await expect(switching).resolves.toEqual({ status: "restored", pubkey: second.pubkey });
        expect(nip46.connected()).toBe(second.pubkey);
        await expect(signedBy(session)).resolves.toBe(second.pubkey);
    });

    it("tells the remote signer of a logout by the user, and of nothing else", async () => {
        const { tab } = browser();
        const [first, second, third] = [account(), account(), account()];
        const nip46 = fakeNip46([first, second, third]);
        const { logoutSavedSession } = nip46.calls;
        const session = create(tab(), { nip46: nip46.port });
        for (const { pubkey } of [first, second, third]) await session.loginWithBunker(`bunker://${pubkey}`);
        await session.switchAccount(first.pubkey);
        await create(tab(), { nip46: nip46.port }).restore();
        // Another method takes the account over, here and in another tab.
        await session.loginWithNsec(first.nsec, "plain");
        await session.loginWithBunker(`bunker://${first.pubkey}`);
        await create(tab()).loginWithNsec(first.nsec, "plain");
        expect(session.session.value.isAuthenticated).toBe(false);
        // The remote signer has another account now.
        await session.switchAccount(third.pubkey);
        const [onMismatch] = nip46.calls.setIdentityMismatchHandler.mock.calls[0] as [(pubkey: string) => void];
        onMismatch(third.pubkey);
        expect(session.session.value.isAuthenticated).toBe(false);
        expect(logoutSavedSession).not.toHaveBeenCalled();

        await session.loginWithBunker(`bunker://${third.pubkey}`);
        session.removeAccount(second.pubkey);
        expect(logoutSavedSession.mock.calls.map(([, pubkey]) => pubkey)).toEqual([second.pubkey]);
        session.logout();
        expect(logoutSavedSession.mock.calls.map(([, pubkey]) => pubkey)).toEqual([second.pubkey, third.pubkey]);
        expect(session.accounts.value).toEqual([kept("nsec", first.pubkey)]);
    });

    it("keeps a listed account's saved session, and the current one's connection, when a new login of it is given up", async () => {
        const storage = new MockStorage();
        const [first, second] = [account(), account()];
        const nip46 = fakeNip46([first, second]);
        const session = create({ storage, tabStorage: new MockStorage() }, { nip46: nip46.port });
        await session.loginWithBunker(`bunker://${first.pubkey}`);
        await session.loginWithBunker(`bunker://${second.pubkey}`);

        const saving = createDeferred<void>();
        nip46.calls.saveSession.mockImplementationOnce(() => saving.promise);
        const again = session.loginWithBunker(`bunker://${first.pubkey}`);
        await vi.waitFor(() => expect(nip46.calls.saveSession).toHaveBeenCalledTimes(3));
        session.cancelLogin();
        saving.resolve();
        await expect(again).resolves.toEqual({ ok: false, error: "cancelled" });

        expect(session.accounts.value).toEqual([kept("nip46", first.pubkey), kept("nip46", second.pubkey)]);
        expect(nip46.connected()).toBeNull();
        await expect(Promise.all([signedBy(session), signedBy(session)])).resolves.toEqual([second.pubkey, second.pubkey]);
        expect(nip46.calls.restoreSessionInBackground).toHaveBeenCalledOnce();
    });

    it("asks before another method replaces an account's saved key, and keeps it on a no", async () => {
        const storage = new MockStorage();
        const [user, other] = [account(), account()];
        const nip07 = fakeNip07(user.key);
        const nip46 = fakeNip46([user]);
        const confirmKeyRemoval = vi.fn(async (_pubkey: string) => false);
        const session = create({ storage, tabStorage: new MockStorage() }, { nip07: { service: nip07.port }, nip46: nip46.port, confirmKeyRemoval });
        await session.loginWithNsec(user.nsec, "encrypted", PASSWORD);
        await session.loginWithNsec(other.nsec, "plain");
        const key = storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey));

        await expect(session.loginWithNip07()).resolves.toEqual({ ok: false, error: "cancelled" });
        await expect(session.loginWithBunker(`bunker://${user.pubkey}`)).resolves.toEqual({ ok: false, error: "cancelled" });
        expect(confirmKeyRemoval.mock.calls).toEqual([[user.pubkey], [user.pubkey]]);
        expect(nip46.calls.saveSession).not.toHaveBeenCalled();
        expect(nip46.connected()).toBeNull();
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBe(key);
        expect(session.session.value.pubkey).toBe(other.pubkey);

        confirmKeyRemoval.mockResolvedValueOnce(true);
        await expect(session.loginWithNip07()).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBeNull();
        expect(session.accounts.value).toEqual([kept("nip07", user.pubkey), kept("nsec", other.pubkey)]);
        // An account with no key here is not asked about.
        nip07.choose(account().key);
        await session.loginWithNip07();
        expect(confirmKeyRemoval).toHaveBeenCalledTimes(3);
    });

    it("tells the passkey manager only about the account that was removed", async () => {
        const [first, second] = [account(), account()];
        let count = 0;
        const base64url = (length: number) => Buffer.alloc(length, ++count).toString("base64url");
        const keys = new Map<string, Uint8Array>();
        const passkeyUnlock: PasskeyUnlock = {
            isSupported: async () => true,
            register: vi.fn(async ({ secretKey }) => {
                const record = { version: 1 as const, credentialId: base64url(16), prfSalt: base64url(32), iv: base64url(12), ciphertext: base64url(48) };
                keys.set(record.credentialId, secretKey.slice());
                return { ok: true as const, record };
            }),
            unlock: vi.fn(async (record) => ({ ok: true as const, secretKey: keys.get(record.credentialId)!.slice() })),
            forget: vi.fn(),
        };
        const session = create({ storage: new MockStorage(), tabStorage: new MockStorage() }, { nsec: { passkeyUnlock } });
        await session.loginWithNsec(first.nsec, "passkey");
        await session.loginWithNsec(second.nsec, "passkey");

        await expect(session.switchAccount(first.pubkey)).resolves.toEqual({ status: "locked", pubkey: first.pubkey, unlock: "passkey" });
        await expect(session.unlockWithPasskey()).resolves.toEqual({ ok: true, pubkey: first.pubkey });
        expect(passkeyUnlock.forget).not.toHaveBeenCalled();
        session.removeAccount(second.pubkey);
        expect(passkeyUnlock.forget).toHaveBeenCalledOnce();
        expect(session.accounts.value).toEqual([kept("nsec", first.pubkey)]);
    });

    it("signs out when another tab logs its account out, and leaves other tabs' accounts alone", async () => {
        const { tab } = browser();
        const [first, second] = [account(), account()];
        const one = create(tab());
        await one.loginWithNsec(first.nsec, "plain");
        const two = create(tab());
        await expect(two.restore()).resolves.toMatchObject({ status: "restored", pubkey: first.pubkey });
        const seen: string[][] = [];
        two.accounts.subscribe((accounts) => { seen.push(accounts.map(({ pubkey }) => pubkey)); });

        // A switch in one tab changes nothing in the other but the list.
        await one.loginWithNsec(second.nsec, "plain");
        expect(two.session.value.pubkey).toBe(first.pubkey);
        expect(seen.at(-1)).toEqual([first.pubkey, second.pubkey]);

        one.removeAccount(first.pubkey);
        expect(two.session.value.isAuthenticated).toBe(false);
        expect(two.accounts.value).toEqual([kept("nsec", second.pubkey)]);
        expect(one.session.value.pubkey).toBe(second.pubkey);
        await expect(two.restore()).resolves.toEqual({ status: "signed-out" });
    });

    it("keeps a key in memory only when other tabs change the list", async () => {
        const { tab } = browser();
        const [first, second] = [account(), account()];
        const one = create(tab());
        const two = create(tab());
        await two.loginWithNsec(first.nsec, "none");
        await one.loginWithNsec(second.nsec, "plain");
        one.logout();
        expect(two.session.value.pubkey).toBe(first.pubkey);
        await expect(signedBy(two)).resolves.toBe(first.pubkey);
    });

    it("gives up an unlock when another tab logs that account out", async () => {
        const { tab } = browser();
        const [first, second] = [account(), account()];
        const one = create(tab());
        await one.loginWithNsec(first.nsec, "encrypted", PASSWORD);
        await one.loginWithNsec(second.nsec, "plain");
        const two = create(tab());
        await two.restore();
        await two.switchAccount(first.pubkey);

        one.removeAccount(first.pubkey);
        await expect(two.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: false, error: "nothing_to_unlock" });
        expect(two.session.value.pubkey).toBe(second.pubkey);
    });

    describe("when another tab signs in to the same account", () => {
        it("ends the login here when the method is another one, and leaves what was saved there", async () => {
            const { storage, tab } = browser();
            const user = account();
            const nip46 = fakeNip46([user]);
            const ownTab = tab();
            const one = create(ownTab, { nip46: nip46.port });
            await one.loginWithBunker(`bunker://${user.pubkey}`);
            const two = create(tab());
            await two.loginWithNsec(user.nsec, "plain");

            expect(one.session.value.isAuthenticated).toBe(false);
            expect(nip46.calls.disconnect).toHaveBeenCalled();
            expect(one.accounts.value).toEqual([kept("nsec", user.pubkey)]);
            expect(two.session.value).toMatchObject({ type: "nsec", pubkey: user.pubkey });
            expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBe(user.nsec);

            // This tab stays signed out; new ones start with the account.
            await expect(create(ownTab).restore()).resolves.toEqual({ status: "signed-out" });
            await expect(create(tab()).restore()).resolves.toEqual({ status: "restored", pubkey: user.pubkey });
        });

        it("logs out in this tab only when it has not heard of the other login yet", async () => {
            const storage = new MockStorage();
            const user = account();
            const one = create({ storage, tabStorage: new MockStorage() }, { nip46: fakeNip46([user]).port });
            await one.loginWithBunker(`bunker://${user.pubkey}`);
            const two = create({ storage, tabStorage: new MockStorage() });
            await two.loginWithNsec(user.nsec, "plain");

            one.logout();
            expect(one.session.value.isAuthenticated).toBe(false);
            expect(two.accounts.value).toEqual([kept("nsec", user.pubkey)]);
            expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBe(user.nsec);
        });

        it("logs out of a key in memory only without the key saved there", async () => {
            const { storage, tab } = browser();
            const user = account();
            const one = create(tab());
            await one.loginWithNsec(user.nsec, "none");
            const two = create(tab());
            await two.loginWithNsec(user.nsec, "encrypted", PASSWORD);
            await expect(signedBy(one)).resolves.toBe(user.pubkey);

            one.logout();
            expect(one.session.value.isAuthenticated).toBe(false);
            expect(two.session.value.pubkey).toBe(user.pubkey);
            expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toMatch(/^ncryptsec1/);
            expect(one.accounts.value).toEqual([kept("nsec", user.pubkey)]);
            await expect(create(tab()).restore()).resolves.toMatchObject({ status: "locked", pubkey: user.pubkey });

            // Once more, for the account itself.
            one.removeAccount(user.pubkey);
            expect(two.session.value.isAuthenticated).toBe(false);
            expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBeNull();
        });

        it.each([true, false])("has nothing left to unlock here, with (%s) or without a word from that tab", async (hears) => {
            const { storage, tab } = browser();
            const user = account();
            const nip46 = fakeNip46([user]);
            await create(tab()).loginWithNsec(user.nsec, "encrypted", PASSWORD);
            const { events, ...silent } = tab();
            const one = create(hears ? { ...silent, events } : silent);
            await expect(one.restore()).resolves.toMatchObject({ status: "locked", pubkey: user.pubkey });
            const two = create(tab(), { nip46: nip46.port });
            await two.loginWithBunker(`bunker://${user.pubkey}`);

            await expect(one.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: false, error: "nothing_to_unlock" });
            expect(one.session.value.isAuthenticated).toBe(false);
            expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user.pubkey))).not.toBeNull();
            expect(two.accounts.value).toEqual([kept("nip46", user.pubkey)]);
        });
    });

    it("gives up a switch waiting for an unlock when another tab logs the current account out", async () => {
        const { tab } = browser();
        const [first, second] = [account(), account()];
        const one = create(tab());
        await one.loginWithNsec(first.nsec, "encrypted", PASSWORD);
        await one.loginWithNsec(second.nsec, "plain");
        const two = create(tab());
        await two.restore();
        await two.switchAccount(first.pubkey);

        one.removeAccount(second.pubkey);
        expect(two.session.value.isAuthenticated).toBe(false);
        await expect(two.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: false, error: "nothing_to_unlock" });
    });

    it("forgets the key at a logout also when the list could not be written", async () => {
        const storage = new MockStorage();
        const user = account();
        const setItem = storage.setItem.bind(storage);
        storage.setItem = (key: string, value: string) => {
            if (key === ACCOUNTS_KEY || key === SESSION_KEY) throw new Error("quota");
            setItem(key, value);
        };
        const session = create({ storage, tabStorage: new MockStorage() });
        await session.loginWithNsec(user.nsec, "plain");
        session.logout();
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(user.pubkey))).toBeNull();
    });

    it("refuses to forget the previous account with a list", () => {
        expect(() => create({ storage: new MockStorage() }, { forgetPreviousAccount: true })).toThrow(TypeError);
    });
});
