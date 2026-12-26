import { generateSecretKey, getPublicKey } from "nostr-tools";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Nip46Service } from "keytten-core/nip46Service";
import type { Nip46Approval } from "keytten-core/nip46/types";
import { createRemoteSigner, openPools, pools, resetRelays } from "./fakeSimplePool";
import { createDeferred, MockStorage, TEST_STORAGE_KEYS } from "./support";

vi.mock("nostr-tools/pool", () => import("./fakeSimplePool"));

const RELAY = "wss://relay.example.com/";
const FINAL_RELAY = "wss://final.example.com/";

function newPubkey(): string {
    return getPublicKey(generateSecretKey());
}

/** Long enough for everything that waits for no timer. */
function settle(): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 20));
}

describe("NIP-46 login over relays", () => {
    let service: Nip46Service;

    beforeEach(() => {
        resetRelays();
        service = new Nip46Service({
            clientMetadata: { name: "Test", url: "https://app.example/" },
            storageKeys: TEST_STORAGE_KEYS,
            logger: { debug: vi.fn(), warn: vi.fn(), error: vi.fn() },
        });
    });

    afterEach(async () => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
        await service.disconnect();
    });

    async function startNostrConnect(...args: [timeoutMs?: number, options?: Parameters<Nip46Service["startNostrConnect"]>[2]]) {
        const pending = await service.startNostrConnect([RELAY], ...args);
        await pending.ready;
        const uri = new URL(pending.connectionUri);
        return { pending, clientPubkey: uri.hostname, secret: uri.searchParams.get("secret")! };
    }

    describe("nostrconnect", () => {
        it("waits for the answer that brings the secret of its URI", async () => {
            const { pending, clientPubkey, secret } = await startNostrConnect();
            const other = createRemoteSigner(newPubkey());
            const started = vi.fn();
            void pending.handshakeStarted.then(started);
            const ended = vi.fn();
            void pending.completion.then(ended, ended);

            other.send([RELAY], clientPubkey, "not encrypted", false);
            other.send([RELAY], clientPubkey, "not JSON");
            other.send([RELAY], clientPubkey, "null");
            for (const result of ["ack", "", `${secret}0`, [secret], undefined]) {
                other.send([RELAY], clientPubkey, JSON.stringify({ id: "1", result }));
            }
            await settle();
            expect(started).not.toHaveBeenCalled();
            expect(ended).not.toHaveBeenCalled();

            const user = newPubkey();
            createRemoteSigner(user).send([RELAY], clientPubkey, JSON.stringify({ id: "1", result: secret }));
            await expect(pending.completion).resolves.toBe(user);
            expect(service.getUserPubkey()).toBe(user);
            expect(openPools()).toHaveLength(1);
        });

        it("ends the wait when no remote signer answers in time", async () => {
            vi.useFakeTimers();
            const { pending } = await startNostrConnect(60_000);
            const ended = vi.fn();
            void pending.completion.catch(ended);

            await vi.advanceTimersByTimeAsync(59_000);
            expect(ended).not.toHaveBeenCalled();
            await vi.advanceTimersByTimeAsync(1_000);
            expect(ended).toHaveBeenCalledOnce();
            expect(ended.mock.calls[0]![0]).toMatchObject({ code: "nostrconnect_timeout" });
            expect(openPools()).toHaveLength(0);
        });

        it("goes on past the time to answer once a remote signer has", async () => {
            vi.useFakeTimers();
            const user = newPubkey();
            const approved = createDeferred<string>();
            const { pending, clientPubkey, secret } = await startNostrConnect(1_000);
            createRemoteSigner(user, (method) => (method === "get_public_key" ? approved.promise : undefined))
                .send([RELAY], clientPubkey, JSON.stringify({ id: "1", result: secret }));

            await vi.advanceTimersByTimeAsync(2_000);
            approved.resolve(user);
            await vi.advanceTimersByTimeAsync(100);
            await expect(pending.completion).resolves.toBe(user);
        });

        it("closes every connection when it is cancelled while the signer's own relays are checked", async () => {
            const { pending, clientPubkey, secret } = await startNostrConnect();
            const asked = vi.fn();
            createRemoteSigner(newPubkey(), (method, relays) => {
                if (method === "switch_relays") return JSON.stringify([FINAL_RELAY]);
                if (method !== "get_public_key" || !relays.includes(FINAL_RELAY)) return undefined;
                asked();
                return null;
            }).send([RELAY], clientPubkey, JSON.stringify({ id: "1", result: secret }));
            await vi.waitFor(() => expect(asked).toHaveBeenCalled());

            await pending.cancel();
            await expect(pending.completion).rejects.toMatchObject({ code: "cancelled" });
            await vi.waitFor(() => expect(openPools()).toHaveLength(0));
        });

        it.each<[string, string[]]>([
            ["the public key is asked for", ["get_public_key"]],
            ["the signer is asked for its relays", ["get_public_key", "switch_relays"]],
            ["the first relays are checked again", ["get_public_key", "switch_relays", "get_public_key"]],
        ])("closes every connection when it is cancelled while %s", async (_, steps) => {
            vi.useFakeTimers();
            const { pending, clientPubkey, secret } = await startNostrConnect();
            const user = newPubkey();
            const asked: string[] = [];
            // The last step is never answered, and neither is what comes before a check of the first relays.
            createRemoteSigner(user, (method) => {
                asked.push(method);
                return asked.length === steps.length || method === "switch_relays" ? null : undefined;
            }).send([RELAY], clientPubkey, JSON.stringify({ id: "1", result: secret }));
            await vi.advanceTimersByTimeAsync(steps.length === 3 ? 6_000 : 100);
            expect(asked).toEqual(steps);

            await pending.cancel();
            await expect(pending.completion).rejects.toMatchObject({ code: "cancelled" });
            expect(openPools()).toHaveLength(0);
            await vi.advanceTimersByTimeAsync(60_000);
            expect(asked).toEqual(steps);
            expect(service.getUserPubkey()).toBeNull();
        });

        it("says that an approval is missing when the signer wants one on its own relays", async () => {
            const onApprovalNeeded = vi.fn((approval: Nip46Approval) => approval.cancel());
            service = new Nip46Service({
                clientMetadata: { name: "Test", url: "https://app.example/" },
                storageKeys: TEST_STORAGE_KEYS,
                logger: { debug: vi.fn(), warn: vi.fn(), error: vi.fn() },
                onApprovalNeeded,
            });
            const { pending, clientPubkey, secret } = await startNostrConnect();
            createRemoteSigner(newPubkey(), (method, relays) => {
                if (method === "switch_relays") return JSON.stringify([FINAL_RELAY]);
                return method === "get_public_key" && relays.includes(FINAL_RELAY)
                    ? { result: "auth_url", error: "https://signer.example/approve" }
                    : undefined;
            }).send([RELAY], clientPubkey, JSON.stringify({ id: "1", result: secret }));

            await expect(pending.completion).rejects.toMatchObject({ code: "auth_challenge" });
            expect(onApprovalNeeded).toHaveBeenCalledOnce();
            await vi.waitFor(() => expect(openPools()).toHaveLength(0));
            expect(service.getUserPubkey()).toBeNull();
        });

        it("fails when the signer has another account on its own relays", async () => {
            const { pending, clientPubkey, secret } = await startNostrConnect();
            createRemoteSigner(newPubkey(), (method, relays) => {
                if (method === "switch_relays") return JSON.stringify([FINAL_RELAY]);
                return method === "get_public_key" && relays.includes(FINAL_RELAY) ? newPubkey() : undefined;
            }).send([RELAY], clientPubkey, JSON.stringify({ id: "1", result: secret }));
            await expect(pending.completion).rejects.toMatchObject({ code: "final_relay_verification_failed" });
            await vi.waitFor(() => expect(openPools()).toHaveLength(0));
        });

        it("fails when the first relays, checked again, have another account", async () => {
            vi.useFakeTimers();
            const { pending, clientPubkey, secret } = await startNostrConnect();
            let count = 0;
            createRemoteSigner(newPubkey(), (method) => {
                if (method === "switch_relays") return null;
                return method === "get_public_key" && ++count === 2 ? newPubkey() : undefined;
            }).send([RELAY], clientPubkey, JSON.stringify({ id: "1", result: secret }));
            await vi.advanceTimersByTimeAsync(6_000);
            await expect(pending.completion).rejects.toMatchObject({ code: "final_relay_verification_failed" });
            expect(openPools()).toHaveLength(0);
            expect(service.getUserPubkey()).toBeNull();
        });

        it("goes on with the first signer that answers, and hears no other", async () => {
            const [first, second] = [newPubkey(), newPubkey()];
            const approved = createDeferred<string>();
            const { pending, clientPubkey, secret } = await startNostrConnect();
            const answer = JSON.stringify({ id: "1", result: secret });
            createRemoteSigner(first, (method) => (method === "get_public_key" ? approved.promise : undefined))
                .send([RELAY], clientPubkey, answer);
            await pending.handshakeStarted;
            const asked = vi.fn();
            createRemoteSigner(second, asked).send([RELAY], clientPubkey, answer);
            await settle();
            approved.resolve(first);
            await expect(pending.completion).resolves.toBe(first);
            expect(asked).not.toHaveBeenCalled();
        });

        it("ends quietly when it is cancelled before its relays answer, and after it is done", async () => {
            const early = await service.startNostrConnect([RELAY]);
            await early.cancel();
            await early.cancel();
            for (const promise of [early.ready, early.handshakeStarted, early.completion]) {
                await expect(promise).rejects.toMatchObject({ code: "cancelled" });
            }
            await vi.waitFor(() => expect(openPools()).toHaveLength(0));

            const { pending, clientPubkey, secret } = await startNostrConnect();
            const user = newPubkey();
            createRemoteSigner(user).send([RELAY], clientPubkey, JSON.stringify({ id: "1", result: secret }));
            await expect(pending.completion).resolves.toBe(user);
            await pending.cancel();
            expect(service.getUserPubkey()).toBe(user);
            expect(openPools()).toHaveLength(1);
        });

        it("leaves the connection in use alone when the login is not wanted any more", async () => {
            const inUse = newPubkey();
            await service.connect(createRemoteSigner(inUse).bunkerUrl(RELAY));
            const [connection] = openPools();
            const claim = vi.fn(() => false);
            const { pending, clientPubkey, secret } = await startNostrConnect(undefined, { claim });
            const user = newPubkey();
            createRemoteSigner(user).send([RELAY], clientPubkey, JSON.stringify({ id: "1", result: secret }));

            await expect(pending.completion).rejects.toMatchObject({ code: "cancelled" });
            expect(claim).toHaveBeenCalledWith(user);
            expect(service.getUserPubkey()).toBe(inUse);
            expect(openPools()).toEqual([connection]);
        });
    });

    describe("bunker", () => {
        it("leaves the connection in use alone when the login is not wanted any more", async () => {
            const inUse = newPubkey();
            await service.connect(createRemoteSigner(inUse).bunkerUrl(RELAY));
            const [connection] = openPools();

            const user = newPubkey();
            const claim = vi.fn(() => false);
            await expect(service.connect(createRemoteSigner(user).bunkerUrl(RELAY), undefined, { claim }))
                .rejects.toMatchObject({ code: "cancelled" });
            expect(claim).toHaveBeenCalledWith(user);
            expect(service.getUserPubkey()).toBe(inUse);
            expect(openPools()).toEqual([connection]);
        });

        it("keeps one connection when two logins finish together", async () => {
            await service.connect(createRemoteSigner(newPubkey()).bunkerUrl(RELAY));
            const [first, second] = [newPubkey(), newPubkey()];
            const approved = createDeferred<void>();
            const signerOf = (user: string) => createRemoteSigner(user, (method) =>
                (method === "get_public_key" ? approved.promise.then(() => user) : undefined)).bunkerUrl(RELAY);

            const logins = Promise.all([service.connect(signerOf(first)), service.connect(signerOf(second))]);
            await settle();
            approved.resolve();

            await expect(logins).resolves.toEqual([first, second]);
            expect(pools.size).toBe(3);
            expect(openPools()).toHaveLength(1);
            expect(service.getUserPubkey()).toBe(second);
        });

        it("takes a bunker:// URL only, and looks nothing else up", async () => {
            const fetchMock = vi.fn(async () => new Response("{}"));
            vi.stubGlobal("fetch", fetchMock);
            for (const input of ["name@example.com", "example.com", ""]) {
                await expect(service.connect(input)).rejects.toMatchObject({ code: "invalid_bunker_url" });
            }
            expect(fetchMock).not.toHaveBeenCalled();
        });
    });

    it("saves the session only for the account it is of", async () => {
        const storage = new MockStorage();
        const [user, other] = [newPubkey(), newPubkey()];
        await service.connect(createRemoteSigner(user).bunkerUrl(RELAY));

        await service.saveSession(storage, other);
        expect(storage.length).toBe(0);
        await service.saveSession(storage, user);
        expect(storage.key(0)).toBe(TEST_STORAGE_KEYS.nip46Session(user));
        expect(storage.length).toBe(1);

        // What another account's connection learns later is not written there either.
        await service.connect(createRemoteSigner(other).bunkerUrl(RELAY));
        const saved = storage.getItem(TEST_STORAGE_KEYS.nip46Session(user));
        await service.ensureConnection();
        expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user))).toBe(saved);
        expect(storage.length).toBe(1);
    });
});
