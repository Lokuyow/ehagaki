import { describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey, nip19, verifyEvent, type EventTemplate } from "nostr-tools";
import {
    createLoginSession,
    createStorageLoginSessionRecord,
    type LoginSessionOptions,
    type Nip07Port,
    type Nip46Port,
} from "@ehagaki/nostr-login-core/loginSession";
import { createInlineNip49Codec, type Nip49Codec } from "@ehagaki/nostr-login-core/nip49";
import { getNip46SessionStorageKey, getNsecStorageKey } from "@ehagaki/nostr-login-core/storageKeys";
import { createDeferred, MockStorage } from "./support";

const RECORD_KEY = "test:session";
const PASSWORD = "correct horse battery";

function account() {
    const key = generateSecretKey();
    return { key, nsec: nip19.nsecEncode(key), pubkey: getPublicKey(key) };
}

function create(storage: Storage, overrides: Partial<LoginSessionOptions> = {}) {
    return createLoginSession({
        storage,
        record: createStorageLoginSessionRecord(storage, RECORD_KEY),
        console: { error: vi.fn() },
        nsec: { nip49Codec: createInlineNip49Codec() },
        ...overrides,
    });
}

async function signNote(session: ReturnType<typeof create>) {
    const signer = await session.createAuthService().getEventSigner(session.session.value.pubkey);
    return signer.signEvent({ kind: 1, content: "hello", tags: [], created_at: 1 });
}

/** A NIP-07 extension whose key reads can be held back. */
function fakeNip07(key: Uint8Array) {
    let hold: Promise<void> | null = null;
    const port = {
        isAvailable: vi.fn(() => true),
        waitForExtension: vi.fn(async () => true),
        authenticate: vi.fn(async () => {
            await hold;
            return { success: true, pubkeyHex: getPublicKey(key) };
        }),
        signEvent: vi.fn(async (template: EventTemplate) => finalizeEvent(template, key)),
    };
    return {
        port: port as unknown as Nip07Port,
        calls: port,
        holdNext() {
            const deferred = createDeferred<void>();
            hold = deferred.promise;
            return () => { hold = null; deferred.resolve(); };
        },
    };
}

/** A NIP-46 service that keeps one session, saved in the clear. */
function fakeNip46(user: { key: Uint8Array; pubkey: string }) {
    let live = false;
    const service = {
        connect: vi.fn(async () => { live = true; return user.pubkey; }),
        startNostrConnect: vi.fn(),
        saveSession: vi.fn((storage: Storage, pubkeyHex?: string) => {
            storage.setItem(getNip46SessionStorageKey(pubkeyHex), JSON.stringify({ userPubkey: user.pubkey }));
        }),
        loadSavedSession: vi.fn(async (storage: Storage, pubkeyHex: string) => {
            const raw = storage.getItem(getNip46SessionStorageKey(pubkeyHex));
            return raw ? JSON.parse(raw) : null;
        }),
        clearSavedSession: vi.fn((storage: Storage, pubkeyHex: string) => storage.removeItem(getNip46SessionStorageKey(pubkeyHex))),
        restoreSessionInBackground: vi.fn(async (session: { userPubkey: string }) => { live = true; return session.userPubkey; }),
        bindSessionPersistence: vi.fn(),
        disconnect: vi.fn(async () => { live = false; }),
        getSignerForSession: vi.fn(async (pubkey: string) => (live && pubkey === user.pubkey
            ? { signEvent: async (template: EventTemplate) => finalizeEvent(template, user.key) }
            : null)),
        setIdentityMismatchHandler: vi.fn(),
    };
    return { port: service as unknown as Nip46Port, calls: service };
}

describe("createLoginSession", () => {
    it("offers only the methods it was given parts for", async () => {
        const storage = new MockStorage();
        const session = createLoginSession({ storage, record: createStorageLoginSessionRecord(storage, RECORD_KEY) });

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

    it("refuses password storage without a NIP-49 codec", async () => {
        const session = create(new MockStorage(), { nsec: {} });
        await expect(session.loginWithNsec(account().nsec, "encrypted", PASSWORD)).resolves.toEqual({ ok: false, error: "nip49_unsupported" });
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
        expect(storage.getItem(getNsecStorageKey(user.pubkey))).toBeNull();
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
        expect(storage.getItem(getNip46SessionStorageKey(first.pubkey))).not.toBeNull();

        const third = account();
        const forgetting = create(storage, { nip46: nip46.port, forgetPreviousAccount: true });
        await forgetting.restore();
        await forgetting.loginWithNsec(third.nsec, "plain");
        expect(storage.getItem(getNsecStorageKey(second.pubkey))).toBeNull();
        expect(storage.getItem(getNsecStorageKey(third.pubkey))).toBe(third.nsec);
    });

    it("removes the old method's saved key when the same account changes method", async () => {
        const storage = new MockStorage();
        const user = account();
        const nip07 = fakeNip07(user.key);
        const session = create(storage, { nip07: { service: nip07.port } });
        await session.loginWithNsec(user.nsec, "plain");

        await session.loginWithNip07();
        expect(storage.getItem(getNsecStorageKey(user.pubkey))).toBeNull();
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
            record: { read: () => null, write: () => { throw new Error("full"); }, clear: () => {} },
            console: { error },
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
});
