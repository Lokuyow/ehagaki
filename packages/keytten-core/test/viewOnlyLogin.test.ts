import { describe, expect, it, vi } from "vitest";
import { generateSecretKey, getPublicKey, nip19 } from "nostr-tools";
import { createStorageLoginAccountRecord } from "keytten-core/loginAccounts";
import { createLoginSession, createStorageLoginSessionRecord, type LoginSessionOptions } from "keytten-core/loginSession";
import { createInlineNip49Codec } from "keytten-core/nip49";
import { AuthenticationRequiredError, ReadOnlySessionError } from "keytten-core/sessionLiveness";
import { MockStorage, TEST_STORAGE_KEYS } from "./support";

function account() {
    const key = generateSecretKey();
    const pubkey = getPublicKey(key);
    return { key, nsec: nip19.nsecEncode(key), pubkey, npub: nip19.npubEncode(pubkey) };
}

const listRecord = (storage: Storage) => createStorageLoginAccountRecord({ storage, sessionKey: "test:session", accountsKey: "test:accounts" });

function create(storage: Storage, options: Partial<LoginSessionOptions> = {}) {
    const logger = { error: vi.fn() };
    const session = createLoginSession({
        storage,
        storageKeys: TEST_STORAGE_KEYS,
        record: listRecord(storage),
        logger,
        nsec: { nip49Codec: createInlineNip49Codec() },
        npub: true,
        ...options,
    });
    return Object.assign(session, { logger });
}

function dump(storage: Storage): string {
    return Array.from({ length: storage.length }, (_, index) => `${storage.key(index)}=${storage.getItem(storage.key(index)!)}`).join("\n");
}

describe("a view-only login", () => {
    it("is refused unless the client asked for it", async () => {
        const storage = new MockStorage();
        const session = create(storage, { npub: undefined });
        await expect(session.loginWithNpub(account().npub)).resolves.toEqual({ ok: false, error: "npub_unsupported" });
        expect(storage).toHaveLength(0);
    });

    it("signs in with an npub, tells that it is view-only, and comes back after a reload", async () => {
        const storage = new MockStorage();
        const { npub, pubkey } = account();
        const session = create(storage);
        await expect(session.loginWithNpub(` ${npub}\n`)).resolves.toEqual({ ok: true, pubkey });
        expect(session.session.value).toEqual({ type: "npub", isAuthenticated: true, pubkey });
        expect(session.accounts.value).toEqual([{ method: "npub", pubkey, kept: true }]);

        const reloaded = create(storage);
        await expect(reloaded.restore()).resolves.toEqual({ status: "restored", pubkey });
        expect(reloaded.session.value).toMatchObject({ type: "npub", pubkey });
        reloaded.logout();
        expect(storage).toHaveLength(0);

        // A client that stopped offering it.
        await session.loginWithNpub(npub);
        const without = create(storage, { npub: false });
        await expect(without.restore()).resolves.toEqual({ status: "signed-out" });
        expect(without.accounts.value).toEqual([]);
    });

    it("takes an nprofile and a nostr: URI, and nothing else", async () => {
        const session = create(new MockStorage());
        const { pubkey, npub, nsec, key } = account();
        const nprofile = nip19.nprofileEncode({ pubkey, relays: ["wss://relay.example/"] });
        for (const input of [nprofile, `nostr:${npub}`, `NOSTR:${nprofile}`]) {
            await expect(session.loginWithNpub(input)).resolves.toEqual({ ok: true, pubkey });
            session.logout();
        }
        const typo = npub.slice(0, -1) + (npub.endsWith("q") ? "p" : "q");
        const note = nip19.noteEncode(pubkey);
        const hexSecret = Buffer.from(key).toString("hex");
        for (const input of ["", "someone@example.com", typo, note, pubkey, hexSecret]) {
            await expect(session.loginWithNpub(input)).resolves.toEqual({ ok: false, error: "invalid_npub" });
        }
        for (const input of [nsec, nsec.toUpperCase(), nsec.slice(0, 20), `nostr:${nsec}`, `${npub} ${nsec}`, "ncryptsec1abc"]) {
            await expect(session.loginWithNpub(input)).resolves.toEqual({ ok: false, error: "npub_is_secret_key" });
        }
        expect(session.session.value.isAuthenticated).toBe(false);
    });

    it("leaves no trace of a secret key that is entered", async () => {
        const storage = new MockStorage();
        const { nsec, key } = account();
        const session = create(storage);
        const consoles = (["log", "debug", "info", "warn", "error"] as const).map((level) => vi.spyOn(console, level).mockImplementation(() => {}));
        const results = [await session.loginWithNpub(nsec), await session.loginWithNpub(Buffer.from(key).toString("hex"))];
        expect(JSON.stringify(results)).not.toMatch(/nsec1|[0-9a-f]{64}/);
        expect(storage).toHaveLength(0);
        expect(session.logger.error).not.toHaveBeenCalled();
        for (const spy of consoles) {
            expect(spy).not.toHaveBeenCalled();
            spy.mockRestore();
        }
    });

    it("fails every signature and encryption in the same way", async () => {
        const session = create(new MockStorage());
        const { npub, pubkey } = account();
        await session.loginWithNpub(npub);
        const auth = session.createAuthService();
        for (const failed of [auth.getEventSigner(), auth.getEventSigner(pubkey), auth.buildAuthHeader("https://example.com/")]) {
            const error = await failed.then(() => null, (thrown: unknown) => thrown);
            expect(error).toBeInstanceOf(ReadOnlySessionError);
            // As before for code that only knows this one.
            expect(error).toBeInstanceOf(AuthenticationRequiredError);
            expect(error).toMatchObject({ code: "read_only", message: "Authentication required" });
        }
    });

    it.each(["plain", "encrypted", "none"] as const)("never takes the place of the account's own key (%s)", async (mode) => {
        const storage = new MockStorage();
        const { npub, nsec, pubkey } = account();
        const session = create(storage);
        await session.loginWithNsec(nsec, mode, "correct horse battery");
        const before = dump(storage);
        await expect(session.loginWithNpub(npub)).resolves.toEqual({ ok: false, error: "account_can_sign" });
        expect(session.session.value).toMatchObject({ type: "nsec", pubkey });
        expect(dump(storage)).toBe(before);
        if (mode === "none") return;

        // Also while it is locked, signed out, or not offered by this page.
        const reloaded = create(storage);
        await reloaded.restore();
        await expect(reloaded.loginWithNpub(npub)).resolves.toEqual({ ok: false, error: "account_can_sign" });
        await expect(create(storage, { nsec: undefined }).loginWithNpub(npub)).resolves.toEqual({ ok: false, error: "account_can_sign" });
        expect(dump(storage)).toBe(before);
    });

    it("keeps the other accounts and their keys, and is given up for a login that can sign", async () => {
        const storage = new MockStorage();
        const [own, other] = [account(), account()];
        const session = create(storage);
        await session.loginWithNsec(own.nsec, "plain");
        await session.loginWithNpub(other.npub);
        expect(session.accounts.value.map(({ method }) => method)).toEqual(["nsec", "npub"]);
        await expect(session.switchAccount(own.pubkey)).resolves.toEqual({ status: "restored", pubkey: own.pubkey });
        await expect(session.switchAccount(other.pubkey)).resolves.toEqual({ status: "restored", pubkey: other.pubkey });

        await expect(session.loginWithNsec(other.nsec, "plain")).resolves.toEqual({ ok: true, pubkey: other.pubkey });
        expect(session.accounts.value.map(({ method }) => method)).toEqual(["nsec", "nsec"]);
        session.removeAccount(own.pubkey);
        await session.loginWithNpub(own.npub);
        session.logout();
        expect(session.accounts.value).toEqual([{ method: "nsec", pubkey: other.pubkey, kept: true }]);
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(other.pubkey))).toBe(other.nsec);
    });

    it("removes no saved key with one account at a time", async () => {
        const storage = new MockStorage();
        const [own, other] = [account(), account()];
        const single = { record: createStorageLoginSessionRecord(storage, "test:session"), forgetPreviousAccount: true };
        const session = create(storage, single);
        await session.loginWithNsec(own.nsec, "plain");
        await expect(session.loginWithNpub(other.npub)).resolves.toEqual({ ok: false, error: "saved_key_exists" });
        expect(session.session.value).toMatchObject({ type: "nsec", pubkey: own.pubkey });
        await expect(create(storage, single).loginWithNpub(other.npub)).resolves.toEqual({ ok: false, error: "saved_key_exists" });
        expect(storage.getItem(TEST_STORAGE_KEYS.secretKey(own.pubkey))).toBe(own.nsec);

        session.logout();
        await expect(session.loginWithNpub(other.npub)).resolves.toEqual({ ok: true, pubkey: other.pubkey });
        // One view-only login gives way to another, and to a key.
        await expect(session.loginWithNpub(own.npub)).resolves.toEqual({ ok: true, pubkey: own.pubkey });
        await expect(session.loginWithNsec(other.nsec, "none")).resolves.toEqual({ ok: true, pubkey: other.pubkey });
    });

    it("takes over from a login that cannot come back any more", async () => {
        const storage = new MockStorage();
        const { npub, pubkey } = account();
        listRecord(storage).write({ method: "nip46", pubkey });
        const session = create(storage);
        await expect(session.loginWithNpub(npub)).resolves.toEqual({ ok: true, pubkey });
        expect(session.accounts.value).toEqual([{ method: "npub", pubkey, kept: true }]);
    });
});
