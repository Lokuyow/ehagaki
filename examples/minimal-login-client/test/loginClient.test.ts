import { describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey, nip19, verifyEvent, type EventTemplate } from "nostr-tools";
import { createInlineNip49Codec } from "@ehagaki/nostr-login-core/nip49";
import type { PasskeyUnlock, PasskeyUnlockRecord } from "@ehagaki/nostr-login-core/passkeyUnlock";
import { getNsecStorageKey, getPasskeyUnlockStorageKey } from "@ehagaki/nostr-login-core/storageKeys";
import { publishNote } from "../src/composer";
import { readRelays } from "../src/config";
import { createLoginClient, type LoginClientOptions } from "../src/loginClient";
import { SESSION_STORAGE_KEY } from "../src/session";

class MemoryStorage implements Storage {
    private items = new Map<string, string>();
    get length() { return this.items.size; }
    clear() { this.items.clear(); }
    getItem(key: string) { return this.items.get(key) ?? null; }
    key(index: number) { return [...this.items.keys()][index] ?? null; }
    removeItem(key: string) { this.items.delete(key); }
    setItem(key: string, value: string) { this.items.set(key, value); }
}

/** A storage whose writes fail once `blocked` is set, as a full quota would. */
class BlockedStorage extends MemoryStorage {
    blocked = false;
    override setItem(key: string, value: string) {
        if (this.blocked) throw new DOMException("The quota has been exceeded.", "QuotaExceededError");
        super.setItem(key, value);
    }
}

const PASSWORD = "correct horse battery";

function account() {
    const key = generateSecretKey();
    return { key, nsec: nip19.nsecEncode(key), pubkey: getPublicKey(key) };
}

function fakeNip07(key: Uint8Array) {
    return {
        nostr: {
            getPublicKey: vi.fn(async () => getPublicKey(key)),
            signEvent: vi.fn(async (template: EventTemplate) => finalizeEvent(template, key)),
        },
    };
}

function base64Url(bytes: Uint8Array): string {
    return btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

/** A passkey that keeps the wrapped key in memory, as the authenticator would. */
function fakePasskey() {
    const wrapped = new Map<string, Uint8Array>();
    return {
        isSupported: async () => true,
        register: vi.fn(async ({ secretKey }) => {
            const credentialId = base64Url(new Uint8Array([wrapped.size + 1]));
            wrapped.set(credentialId, new Uint8Array(secretKey));
            const record: PasskeyUnlockRecord = {
                version: 1,
                credentialId,
                prfSalt: base64Url(new Uint8Array(32)),
                iv: base64Url(new Uint8Array(12)),
                ciphertext: base64Url(new Uint8Array(48)),
            };
            return { ok: true as const, record };
        }),
        unlock: vi.fn(async (record: PasskeyUnlockRecord) => {
            const key = wrapped.get(record.credentialId);
            return key ? { ok: true as const, secretKey: new Uint8Array(key) } : { ok: false as const, error: "passkey_failed" as const };
        }),
        forget: vi.fn<(record: PasskeyUnlockRecord) => void>(),
    } satisfies PasskeyUnlock;
}

function createClient(storage: Storage, overrides: Partial<LoginClientOptions> = {}) {
    return createLoginClient({
        storage,
        console: { ...console, error: vi.fn() },
        nip49Codec: createInlineNip49Codec(),
        nip07Host: {},
        nip07WaitMs: 10,
        ...overrides,
    });
}

/** Signs a note through the package's session signer. */
async function signNote(client: ReturnType<typeof createClient>) {
    const signer = await client.createAuthService().getEventSigner(client.session.value.pubkey);
    return signer.signEvent({ kind: 1, content: "hello", tags: [], created_at: 1 });
}

describe("minimal login client", () => {
    it("signs with a plain nsec and restores it after a reload", async () => {
        const storage = new MemoryStorage();
        const user = account();
        const client = createClient(storage);

        await expect(client.loginWithNsec(user.nsec, "plain")).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        expect(storage.getItem(getNsecStorageKey(user.pubkey))).toBe(user.nsec);
        const event = await signNote(client);
        expect(verifyEvent(event)).toBe(true);
        expect(event.pubkey).toBe(user.pubkey);

        const reloaded = createClient(storage);
        await expect(reloaded.restore()).resolves.toEqual({ status: "restored", pubkey: user.pubkey });
        expect((await signNote(reloaded)).pubkey).toBe(user.pubkey);
    });

    it("keeps an NIP-49 key encrypted and asks for the password after a reload", async () => {
        const storage = new MemoryStorage();
        const user = account();
        const client = createClient(storage);

        await expect(client.loginWithNsec(user.nsec, "encrypted", "short")).resolves.toEqual({ ok: false, error: "password_too_short" });
        await expect(client.loginWithNsec(user.nsec, "encrypted", PASSWORD)).resolves.toMatchObject({ ok: true });
        expect(storage.getItem(getNsecStorageKey(user.pubkey))).toMatch(/^ncryptsec1/);
        expect((await signNote(client)).pubkey).toBe(user.pubkey);

        const reloaded = createClient(storage);
        await expect(reloaded.restore()).resolves.toEqual({ status: "locked", pubkey: user.pubkey, unlock: "password" });
        expect(reloaded.session.value.isAuthenticated).toBe(false);
        await expect(reloaded.unlockWithPassword("wrong password")).resolves.toEqual({ ok: false, error: "wrong-password" });
        await expect(reloaded.unlockWithPassword(PASSWORD)).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        expect((await signNote(reloaded)).pubkey).toBe(user.pubkey);
    }, 30_000);

    it("keeps a passkey-protected key only as the passkey record", async () => {
        const storage = new MemoryStorage();
        const user = account();
        const passkeyUnlock = fakePasskey();
        const client = createClient(storage, { passkeyUnlock });

        await expect(client.loginWithNsec(user.nsec, "passkey")).resolves.toMatchObject({ ok: true });
        expect(storage.getItem(getNsecStorageKey(user.pubkey))).toBeNull();
        const record = storage.getItem(getPasskeyUnlockStorageKey(user.pubkey));
        expect(record).toBeTruthy();
        expect(record).not.toContain(user.nsec);

        const reloaded = createClient(storage, { passkeyUnlock });
        await expect(reloaded.restore()).resolves.toEqual({ status: "locked", pubkey: user.pubkey, unlock: "passkey" });
        await expect(reloaded.unlockWithPasskey()).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        expect((await signNote(reloaded)).pubkey).toBe(user.pubkey);

        reloaded.logout();
        expect(passkeyUnlock.forget).toHaveBeenCalledOnce();
        expect(storage.getItem(getPasskeyUnlockStorageKey(user.pubkey))).toBeNull();
        expect(storage.getItem(SESSION_STORAGE_KEY)).toBeNull();
    });

    it("refuses an nsec whose checksum is wrong instead of throwing", async () => {
        const { nsec } = account();
        const broken = nsec.slice(0, -1) + (nsec.endsWith("q") ? "p" : "q");
        const client = createClient(new MemoryStorage());

        await expect(client.loginWithNsec(broken, "plain")).resolves.toEqual({ ok: false, error: "invalid_nsec" });
        expect(client.session.value.isAuthenticated).toBe(false);
    });

    it("keeps the saved nsec when the NIP-49 write fails", async () => {
        const storage = new BlockedStorage();
        const user = account();
        await createClient(storage).loginWithNsec(user.nsec, "plain");
        storage.blocked = true;

        const client = createClient(storage);
        await expect(client.loginWithNsec(user.nsec, "encrypted", PASSWORD)).resolves.toEqual({ ok: false, error: "storage" });
        expect(storage.getItem(getNsecStorageKey(user.pubkey))).toBe(user.nsec);
        expect(client.session.value.isAuthenticated).toBe(false);
    });

    it("lets go of a new passkey whose record could not be saved", async () => {
        const storage = new BlockedStorage();
        const user = account();
        const passkeyUnlock = fakePasskey();
        await createClient(storage).loginWithNsec(user.nsec, "plain");
        storage.blocked = true;

        const client = createClient(storage, { passkeyUnlock });
        await expect(client.loginWithNsec(user.nsec, "passkey")).resolves.toEqual({ ok: false, error: "storage" });
        const registered = await passkeyUnlock.register.mock.results[0]!.value;
        expect(passkeyUnlock.forget).toHaveBeenCalledWith(registered.record);
        expect(storage.getItem(getNsecStorageKey(user.pubkey))).toBe(user.nsec);
        expect(storage.getItem(getPasskeyUnlockStorageKey(user.pubkey))).toBeNull();
    });

    it("signs with the extension after switching from an nsec to NIP-07", async () => {
        const storage = new MemoryStorage();
        const user = account();
        const host = fakeNip07(user.key);
        const client = createClient(storage, { nip07Host: host });
        await client.loginWithNsec(user.nsec, "none");

        await client.loginWithNip07();
        expect(client.session.value).toMatchObject({ type: "nip07", pubkey: user.pubkey });
        await signNote(client);
        expect(host.nostr.signEvent).toHaveBeenCalledOnce();
    });

    it("refuses passkey storage without passkey support", async () => {
        const client = createClient(new MemoryStorage());
        await expect(client.loginWithNsec(account().nsec, "passkey")).resolves.toEqual({ ok: false, error: "passkey_unsupported" });
        expect(client.session.value.isAuthenticated).toBe(false);
    });

    it("ends a session whose key was kept in memory only", async () => {
        const storage = new MemoryStorage();
        const user = account();
        const client = createClient(storage);
        await client.loginWithNsec(user.nsec, "none");
        expect(storage.getItem(getNsecStorageKey(user.pubkey))).toBeNull();
        expect((await signNote(client)).pubkey).toBe(user.pubkey);

        const reloaded = createClient(storage);
        await expect(reloaded.restore()).resolves.toEqual({ status: "signed-out" });
        expect(storage.getItem(SESSION_STORAGE_KEY)).toBeNull();
    });

    it("signs with NIP-07 and restores only the same extension account", async () => {
        const storage = new MemoryStorage();
        const user = account();
        const host = fakeNip07(user.key);
        const client = createClient(storage, { nip07Host: host });

        await expect(client.loginWithNip07()).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        const event = await signNote(client);
        expect(verifyEvent(event)).toBe(true);
        expect(host.nostr.signEvent).toHaveBeenCalledOnce();

        await expect(createClient(storage, { nip07Host: host }).restore()).resolves.toEqual({ status: "restored", pubkey: user.pubkey });
        const other = createClient(storage, { nip07Host: fakeNip07(account().key) });
        await expect(other.restore()).resolves.toEqual({ status: "failed", error: "identity_mismatch" });
        expect(storage.getItem(SESSION_STORAGE_KEY)).toBeNull();
    });

    it("keeps the NIP-07 session saved while the extension is missing", async () => {
        const storage = new MemoryStorage();
        const user = account();
        await createClient(storage, { nip07Host: fakeNip07(user.key) }).loginWithNip07();

        const reloaded = createClient(storage, { nip07Host: {} });
        await expect(reloaded.restore()).resolves.toEqual({ status: "failed", error: "nip07_not_available" });
        expect(storage.getItem(SESSION_STORAGE_KEY)).not.toBeNull();
    });

    it("refuses to sign for the old account after logging out", async () => {
        const storage = new MemoryStorage();
        const user = account();
        const client = createClient(storage);
        await client.loginWithNsec(user.nsec, "plain");
        const auth = client.createAuthService();

        client.logout();
        expect(storage.getItem(getNsecStorageKey(user.pubkey))).toBeNull();
        await expect(auth.getEventSigner(user.pubkey)).rejects.toThrow();
        await expect(createClient(storage).restore()).resolves.toEqual({ status: "signed-out" });
    });

    it("publishes a signed kind 1 note with the composer's tags", async () => {
        const user = account();
        const client = createClient(new MemoryStorage());
        await client.loginWithNsec(user.nsec, "none");
        const publish = vi.fn(() => [Promise.reject(new Error("down")), Promise.resolve("ok")]);

        const event = await publishNote(client, { publish } as never, ["wss://relay.example/"], {
            content: "hello #nostr", tags: [["t", "nostr"]], context: {},
        });

        expect(verifyEvent(event)).toBe(true);
        expect(event).toMatchObject({ kind: 1, content: "hello #nostr", tags: [["t", "nostr"]], pubkey: user.pubkey });
        expect(publish).toHaveBeenCalledWith(["wss://relay.example/"], event, { abort: undefined });
    });

    it("returns once one relay accepts, without waiting for the slow ones", async () => {
        const user = account();
        const client = createClient(new MemoryStorage());
        await client.loginWithNsec(user.nsec, "none");
        const pool = { publish: vi.fn(() => [new Promise(() => {}), Promise.resolve("ok")]) } as never;

        await expect(publishNote(client, pool, ["wss://a.example/", "wss://b.example/"], {
            content: "hello", tags: [], context: {},
        })).resolves.toMatchObject({ kind: 1 });
    });

    it("passes the composer's abort signal on, and sends nothing once it has fired", async () => {
        const user = account();
        const client = createClient(new MemoryStorage());
        await client.loginWithNsec(user.nsec, "none");
        const publish = vi.fn(() => [Promise.resolve("ok")]);
        const output = { content: "hello", tags: [], context: {} };
        const controller = new AbortController();

        await publishNote(client, { publish } as never, ["wss://relay.example/"], output, controller.signal);
        expect(publish).toHaveBeenLastCalledWith(["wss://relay.example/"], expect.anything(), { abort: controller.signal });

        controller.abort();
        publish.mockClear();
        await expect(publishNote(client, { publish } as never, ["wss://relay.example/"], output, controller.signal))
            .rejects.toMatchObject({ name: "AbortError" });
        expect(publish).not.toHaveBeenCalled();
    });

    it("fails a note no relay accepted, and one without a session", async () => {
        const user = account();
        const client = createClient(new MemoryStorage());
        const pool = { publish: vi.fn(() => [Promise.reject(new Error("down"))]) } as never;
        const output = { content: "hello", tags: [], context: {} };

        await expect(publishNote(client, pool, ["wss://relay.example/"], output)).rejects.toThrow("not_signed_in");
        await client.loginWithNsec(user.nsec, "none");
        await expect(publishNote(client, pool, ["wss://relay.example/"], output)).rejects.toThrow("publish_failed");
    });

    it("reads relays from the page URL through the package's relay check", () => {
        expect(readRelays("?relay=wss://a.example&relay=https://b.example&relay=wss://a.example/")).toEqual(["wss://a.example/"]);
        expect(readRelays("")).toEqual(["wss://nos.lol/", "wss://yabu.me/"]);
    });
});
