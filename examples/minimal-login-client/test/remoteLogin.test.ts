import { describe, expect, it } from "vitest";
import { verifyEvent } from "nostr-tools";
import { NosskeyError } from "keytten-core/nosskey/nosskeyErrors";
import { LOGIN_STORAGE_KEYS, SESSION_STORAGE_KEY } from "../src/session";
import { MemoryStorage, account, createClient, fakeNip46, fakeNosskey, signNote } from "./support";

const BUNKER = `bunker://${"ab".repeat(32)}?relay=wss://relay.example`;

describe("NIP-46 login", () => {
    it("connects to a bunker, signs through it and restores the session after a reload", async () => {
        const storage = new MemoryStorage();
        const user = account();
        const nip46 = fakeNip46(user);
        const client = createClient(storage, { nip46: nip46.service });

        await expect(client.loginWithBunker(`  ${BUNKER}  `)).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        expect(nip46.calls.connect).toHaveBeenCalledWith(BUNKER, undefined, { claim: expect.any(Function), signal: expect.any(AbortSignal) });
        expect(client.session.value).toMatchObject({ type: "nip46", pubkey: user.pubkey });
        expect(verifyEvent(await signNote(client))).toBe(true);
        expect(nip46.signer.signEvent).toHaveBeenCalledOnce();

        const reloaded = createClient(storage, { nip46: nip46.service });
        await expect(reloaded.restore()).resolves.toEqual({ status: "restored", pubkey: user.pubkey });
        expect(nip46.calls.restoreSessionInBackground).toHaveBeenCalledWith(
            expect.objectContaining({ userPubkey: user.pubkey }),
            { storage, pubkeyHex: user.pubkey },
            { claim: expect.any(Function) },
        );
        expect(nip46.calls.bindSessionPersistence).toHaveBeenCalledWith(storage, user.pubkey);
    });

    it("reports a bunker URL the service refuses", async () => {
        const user = account();
        const client = createClient(new MemoryStorage(), { nip46: fakeNip46(user).service });
        await expect(client.loginWithBunker("nsec1notabunker")).resolves.toMatchObject({ ok: false, error: "invalid_bunker_url" });
        expect(client.session.value.isAuthenticated).toBe(false);
    });

    it("signs in when the signer answers the nostrconnect URI, and not after a cancel", async () => {
        const user = account();
        const nip46 = fakeNip46(user);
        const client = createClient(new MemoryStorage(), { nip46: nip46.service });

        const started = await client.startNostrConnect(["wss://relay.example/"]);
        if ("ok" in started) throw new Error("nostrconnect did not start");
        // The URI is read after `ready`, narrowed to the relays that answered.
        expect(started.uri).toMatch(/^nostrconnect:\/\//);
        expect(started.uri).not.toContain("down.example");
        nip46.answerNostrConnect();
        await expect(started.completion).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        expect(client.session.value).toMatchObject({ type: "nip46", pubkey: user.pubkey });

        client.logout();
        const again = await client.startNostrConnect(["wss://relay.example/"]);
        if ("ok" in again) throw new Error("nostrconnect did not start");
        await again.cancel();
        await expect(again.completion).resolves.toEqual({ ok: false, error: "cancelled" });
        expect(nip46.lastNostrConnect()?.cancel).toHaveBeenCalled();
        expect(client.session.value.isAuthenticated).toBe(false);
    });

    it("drops a nostrconnect answer that comes after another login", async () => {
        const user = account();
        const other = account();
        const nip46 = fakeNip46(user);
        const client = createClient(new MemoryStorage(), { nip46: nip46.service });

        const started = await client.startNostrConnect(["wss://relay.example/"]);
        if ("ok" in started) throw new Error("nostrconnect did not start");
        await client.loginWithNsec(other.nsec, "none");
        // The new login cancelled the wait.
        expect(nip46.lastNostrConnect()?.cancel).toHaveBeenCalled();
        nip46.answerNostrConnect();

        await expect(started.completion).resolves.toEqual({ ok: false, error: "cancelled" });
        expect(client.session.value).toMatchObject({ type: "nsec", pubkey: other.pubkey });
    });

    it("cancels nothing through the handle of a wait another one replaced", async () => {
        const user = account();
        const nip46 = fakeNip46(user);
        const client = createClient(new MemoryStorage(), { nip46: nip46.service });

        const first = await client.startNostrConnect(["wss://relay.example/"]);
        const second = await client.startNostrConnect(["wss://relay.example/"]);
        if ("ok" in first || "ok" in second) throw new Error("nostrconnect did not start");
        await first.cancel();
        nip46.answerNostrConnect();

        await expect(second.completion).resolves.toEqual({ ok: true, pubkey: user.pubkey });
    });

    it("closes a bunker connection that finishes after another login", async () => {
        const user = account();
        const other = account();
        const nip46 = fakeNip46(user);
        const client = createClient(new MemoryStorage(), { nip46: nip46.service });

        nip46.holdBunker();
        const late = client.loginWithBunker(BUNKER);
        await client.loginWithNsec(other.nsec, "none");
        nip46.releaseBunker();

        await expect(late).resolves.toEqual({ ok: false, error: "cancelled" });
        expect(nip46.calls.disconnect).toHaveBeenCalled();
        expect(client.session.value).toMatchObject({ type: "nsec", pubkey: other.pubkey });
    });

    it("ignores an identity mismatch for a session that is no longer current", async () => {
        const storage = new MemoryStorage();
        const user = account();
        const other = account();
        const nip46 = fakeNip46(user);
        const client = createClient(storage, { nip46: nip46.service });
        await client.loginWithBunker(BUNKER);
        await client.loginWithNsec(other.nsec, "plain");

        await nip46.reportIdentityMismatch(user.pubkey);
        expect(client.session.value).toMatchObject({ type: "nsec", pubkey: other.pubkey });
        expect(storage.getItem(LOGIN_STORAGE_KEYS.secretKey(other.pubkey))).toBe(other.nsec);
    });

    it("signs out when the saved session is gone", async () => {
        const storage = new MemoryStorage();
        const user = account();
        const nip46 = fakeNip46(user);
        await createClient(storage, { nip46: nip46.service }).loginWithBunker(BUNKER);
        storage.removeItem(LOGIN_STORAGE_KEYS.nip46Session(user.pubkey));

        const reloaded = createClient(storage, { nip46: nip46.service });
        await expect(reloaded.restore()).resolves.toEqual({ status: "failed", error: "nip46_session_missing" });
        expect(storage.getItem(SESSION_STORAGE_KEY)).toBeNull();
    });

    it("disconnects and forgets the session on logout, on a switch to an nsec and on a signer for another account", async () => {
        const storage = new MemoryStorage();
        const user = account();
        const nip46 = fakeNip46(user);
        const client = createClient(storage, { nip46: nip46.service });

        await client.loginWithBunker(BUNKER);
        client.logout();
        expect(nip46.calls.disconnect).toHaveBeenCalledTimes(1);
        expect(storage.getItem(LOGIN_STORAGE_KEYS.nip46Session(user.pubkey))).toBeNull();

        await client.loginWithBunker(BUNKER);
        await client.loginWithNsec(account().nsec, "none");
        expect(nip46.calls.disconnect).toHaveBeenCalledTimes(2);
        expect(storage.getItem(LOGIN_STORAGE_KEYS.nip46Session(user.pubkey))).toBeNull();

        await client.loginWithBunker(BUNKER);
        await nip46.reportIdentityMismatch();
        expect(client.session.value.isAuthenticated).toBe(false);
        expect(storage.getItem(LOGIN_STORAGE_KEYS.nip46Session(user.pubkey))).toBeNull();
    });

    it("refuses NIP-46 without a service", async () => {
        const client = createClient(new MemoryStorage());
        await expect(client.loginWithBunker(BUNKER)).resolves.toEqual({ ok: false, error: "nip46_unsupported" });
        await expect(client.startNostrConnect([])).resolves.toEqual({ ok: false, error: "nip46_unsupported" });
    });
});

describe("Nosskey login", () => {
    it("reads the account from Nosskey, signs there and comes back after a reload without asking", async () => {
        const storage = new MemoryStorage();
        const user = account();
        const nosskey = fakeNosskey(user);
        const client = createClient(storage, { nosskey });

        await expect(client.loginWithNosskey()).resolves.toEqual({ ok: true, pubkey: user.pubkey });
        expect(verifyEvent(await signNote(client))).toBe(true);
        expect(nosskey.signer).toHaveBeenCalledWith(user.pubkey, expect.any(Function));

        const reloaded = createClient(storage, { nosskey });
        await expect(reloaded.restore()).resolves.toEqual({ status: "restored", pubkey: user.pubkey });
        expect(nosskey.readPublicKey).toHaveBeenCalledOnce();
    });

    it("stops a signer of the old session and closes the approval on logout", async () => {
        const storage = new MemoryStorage();
        const user = account();
        const nosskey = fakeNosskey(user);
        const client = createClient(storage, { nosskey });
        await client.loginWithNosskey();
        const signer = await client.createAuthService().getEventSigner(user.pubkey);

        client.logout();
        expect(nosskey.dismissApproval).toHaveBeenCalled();
        await expect(signer.signEvent({ kind: 1, content: "late", tags: [], created_at: 1 })).rejects.toThrow();
        expect(storage.getItem(SESSION_STORAGE_KEY)).toBeNull();
        expect(storage.getItem(LOGIN_STORAGE_KEYS.secretKey(user.pubkey))).toBeNull();
    });

    it("reports what Nosskey refused", async () => {
        const user = account();
        const nosskey = fakeNosskey(user);
        nosskey.readPublicKey.mockRejectedValueOnce(new NosskeyError("declined"));
        const client = createClient(new MemoryStorage(), { nosskey });

        await expect(client.loginWithNosskey()).resolves.toMatchObject({ ok: false, error: "declined" });
        expect(client.session.value.isAuthenticated).toBe(false);
    });
});
