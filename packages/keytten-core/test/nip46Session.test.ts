import { generateSecretKey, getPublicKey } from "nostr-tools";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi, type Mock } from "vitest";
import { Nip46Service } from "keytten-core/nip46Service";
import { NostrAuthService } from "keytten-core/nostrAuthService";
import type { Nip46Approval, Nip46SessionData } from "keytten-core/nip46/types";
import { createRemoteSigner, openPools, resetRelays, type Answer } from "./fakeSimplePool";
import { createDeferred, MockStorage, TEST_STORAGE_KEYS } from "./support";

vi.mock("nostr-tools/pool", () => import("./fakeSimplePool"));

const RELAY = "wss://relay.example.com/";
const FINAL_RELAY = "wss://final.example.com/";
const AUTH_URL = "https://signer.example/approve?token=secret-token";
const PEER = getPublicKey(generateSecretKey());

describe("NIP-46 sessions over relays", () => {
    let service: Nip46Service;
    let storage: MockStorage;
    let user: string;
    let logger: Record<"debug" | "warn" | "error", Mock<(message: string, ...details: unknown[]) => void>>;
    /** What the remote signer was asked, as `method@relay`. */
    let asked: string[];

    // Loading it takes real time, which the fake timers do not wait for.
    beforeAll(() => import("../src/nip46/nip46Runtime"));

    beforeEach(() => {
        vi.useFakeTimers();
        resetRelays();
        storage = new MockStorage();
        user = getPublicKey(generateSecretKey());
        asked = [];
        logger = { debug: vi.fn(), warn: vi.fn(), error: vi.fn() };
        service = new Nip46Service({
            clientMetadata: { name: "Test", url: "https://app.example/" },
            storageKeys: TEST_STORAGE_KEYS,
            logger,
        });
    });

    afterEach(async () => {
        await service.disconnect();
        vi.useRealTimers();
    });

    /** `answers` by method, or by `method@relay`. */
    function createSigner(answers: Record<string, Answer | (() => Answer)> = {}) {
        return createRemoteSigner(user, (method, [relay]) => {
            asked.push(`${method}@${new URL(relay!).hostname.split(".")[0]}`);
            const answer = `${method}@${relay}` in answers ? answers[`${method}@${relay}`] : answers[method];
            return typeof answer === "function" ? answer() : answer;
        });
    }

    /** Lets everything run that waits for no timer. */
    const flush = () => vi.advanceTimersByTimeAsync(10);
    const countOf = (request: string) => asked.filter((entry) => entry === request).length;
    const savedRelays = () => JSON.parse(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user))!).relays;

    async function login(signer: ReturnType<typeof createSigner>): Promise<void> {
        await service.connect(signer.bunkerUrl(RELAY));
        await service.saveSession(storage, user);
    }

    function save(signer: ReturnType<typeof createSigner>): Nip46SessionData {
        const session = {
            clientSecretKeyHex: "11".repeat(32), remoteSignerPubkey: signer.pubkey, relays: [RELAY], userPubkey: user,
        };
        storage.setItem(TEST_STORAGE_KEYS.nip46Session(user), JSON.stringify(session));
        return session;
    }

    describe("the public key after a bunker:// login", () => {
        it("asks again while the signer does not answer, without another connect", async () => {
            let count = 0;
            const signer = createSigner({ get_public_key: () => (++count < 3 ? null : user) });
            const login = service.connect(signer.bunkerUrl(RELAY));
            await vi.advanceTimersByTimeAsync(11_900);
            expect(countOf("get_public_key@relay")).toBe(2);
            await vi.advanceTimersByTimeAsync(200);
            await expect(login).resolves.toBe(user);
            expect(countOf("connect@relay")).toBe(1);
            await vi.advanceTimersByTimeAsync(60_000);
            expect(countOf("get_public_key@relay")).toBe(3);
        });

        it("takes the answer to an earlier request", async () => {
            const slow = () => new Promise<string>((resolve) => { setTimeout(() => resolve(user), 8_000); });
            const login = service.connect(createSigner({ get_public_key: slow }).bunkerUrl(RELAY));
            await vi.advanceTimersByTimeAsync(8_100);
            await expect(login).resolves.toBe(user);
        });

        it("ends with the refusal of a later request when nothing better comes", async () => {
            let count = 0;
            const signer = createSigner({ get_public_key: () => (++count === 1 ? null : { error: "no permission" }) });
            const ended = vi.fn();
            void service.connect(signer.bunkerUrl(RELAY)).catch(ended);
            await vi.advanceTimersByTimeAsync(39_900);
            expect(ended).not.toHaveBeenCalled();
            await vi.advanceTimersByTimeAsync(200);
            expect(String(ended.mock.calls[0][0])).toContain("no permission");
        });

        it("gives up after 40 seconds", async () => {
            const login = service.connect(createSigner({ get_public_key: null }).bunkerUrl(RELAY));
            const ended = vi.fn();
            void login.catch(ended);
            await vi.advanceTimersByTimeAsync(39_900);
            expect(ended).not.toHaveBeenCalled();
            await vi.advanceTimersByTimeAsync(200);
            expect(ended).toHaveBeenCalledWith(expect.objectContaining({ code: "timeout" }));
            const count = asked.length;
            await vi.advanceTimersByTimeAsync(20_000);
            expect(asked).toHaveLength(count);
            expect(openPools()).toHaveLength(0);
        });

        it("ends at once when the signer refuses", async () => {
            const signer = createSigner({ get_public_key: { error: "rejected by the user" } });
            await expect(service.connect(signer.bunkerUrl(RELAY))).rejects.toBeDefined();
            expect(countOf("get_public_key@relay")).toBe(1);
            expect(openPools()).toHaveLength(0);
        });
    });

    describe("an auth_url after the login", () => {
        it("ends its own request with auth_challenge after a while, and no other", async () => {
            const decrypted = createDeferred<string>();
            await login(createSigner({
                nip44_encrypt: { result: "auth_url", error: AUTH_URL },
                nip44_decrypt: decrypted.promise,
            }));
            const { nip44 } = service.getSigner()!;
            const waiting = vi.fn();
            const other = nip44.decrypt(PEER, "x");
            void nip44.encrypt(PEER, "x").catch(waiting);

            await vi.advanceTimersByTimeAsync(59_000);
            expect(waiting).not.toHaveBeenCalled();
            await vi.advanceTimersByTimeAsync(2_000);
            expect(waiting).toHaveBeenCalledWith(expect.objectContaining({ code: "auth_challenge" }));

            decrypted.resolve("plain");
            await flush();
            await expect(other).resolves.toBe("plain");
            expect(service.isConnected()).toBe(true);
            const logged = JSON.stringify([logger.debug, logger.warn, logger.error].map(({ mock }) => mock.calls));
            expect(logged).not.toContain("signer.example");
        });

        it.each([1, 3])("still takes the answer when the user approves in time, after %d auth_url", async (count) => {
            const approved = createDeferred<string>();
            const challenges = Array.from({ length: count }, () => ({ result: "auth_url", error: AUTH_URL }));
            await login(createSigner({ nip44_encrypt: [...challenges, approved.promise] }));
            const encrypted = service.getSigner()!.nip44.encrypt(PEER, "x");
            await vi.advanceTimersByTimeAsync(50_000);
            approved.resolve("sealed");
            await flush();
            await expect(encrypted).resolves.toBe("sealed");
        });
    });

    describe("an approval on a web page", () => {
        let approvals: Nip46Approval[];
        let onApprovalNeeded: Mock<(approval: Nip46Approval) => void>;
        const approve = (url: unknown = AUTH_URL): Answer => ({ result: "auth_url", error: url as string });
        const event = { kind: 1, content: "", tags: [] };

        beforeEach(() => {
            approvals = [];
            onApprovalNeeded = vi.fn((approval) => { approvals.push(approval); });
            service = new Nip46Service({
                clientMetadata: { name: "Test" }, storageKeys: TEST_STORAGE_KEYS, logger, onApprovalNeeded, permissions: ["sign_event:1"],
            });
        });

        afterEach(() => {
            // Whatever happened, the address is in no log.
            expect(JSON.stringify([logger.debug, logger.warn, logger.error].map((log) => log.mock.calls))).not.toContain("secret-token");
        });

        it("lets a bunker:// login go on, past its usual limit", async () => {
            const approved = createDeferred<string>();
            const signer = createSigner({ connect: () => [approve(), approved.promise] as Answer });
            const login = service.connect(signer.bunkerUrl(RELAY));
            await flush();
            expect(approvals.map(({ url }) => url)).toEqual([AUTH_URL]);

            await vi.advanceTimersByTimeAsync(4 * 60_000);
            expect(approvals[0]!.signal.aborted).toBe(false);
            approved.resolve("ack");
            await flush();
            await expect(login).resolves.toBe(user);
            expect(approvals[0]!.signal.aborted).toBe(true);
            // Too late to give up.
            approvals[0]!.cancel();
            expect(service.getUserPubkey()).toBe(user);
        });

        it("asks for the public key once while the user approves that", async () => {
            const approved = createDeferred<string>();
            const signer = createSigner({ get_public_key: () => [approve(), approve(`${AUTH_URL}&second`), approved.promise] as Answer });
            const login = service.connect(signer.bunkerUrl(RELAY));
            await vi.advanceTimersByTimeAsync(60_000);
            expect(countOf("get_public_key@relay")).toBe(1);
            // The first page stays.
            expect(approvals.map(({ url }) => url)).toEqual([AUTH_URL]);
            approved.resolve(user);
            await flush();
            await expect(login).resolves.toBe(user);
        });

        it("lets a nostrconnect login go on, and takes the page back when that is cancelled", async () => {
            const approved = createDeferred<string>();
            const start = async () => {
                const pending = await service.startNostrConnect([RELAY]);
                await flush();
                const uri = new URL(pending.connectionUri);
                createSigner({ get_public_key: () => [approve(), approved.promise] as Answer })
                    .send([RELAY], uri.hostname, JSON.stringify({ id: "1", result: uri.searchParams.get("secret") }));
                await flush();
                return pending;
            };
            const cancelled = await start();
            await cancelled.cancel();
            expect(approvals[0]!.signal.aborted).toBe(true);
            await expect(cancelled.completion).rejects.toMatchObject({ code: "cancelled" });

            const pending = await start();
            await vi.advanceTimersByTimeAsync(60_000);
            expect(approvals[1]!.signal.aborted).toBe(false);
            approved.resolve(user);
            await flush();
            await expect(pending.completion).resolves.toBe(user);
        });

        it.each<[string, () => void]>([
            ["the user gives up", () => approvals[0]!.cancel()],
            ["the time is up", () => { vi.advanceTimersByTime(5 * 60_000); }],
        ])("fails a login when %s, without another connect", async (_, end) => {
            const login = service.connect(createSigner({ connect: approve() }).bunkerUrl(RELAY));
            login.catch(() => {});
            await flush();
            end();
            await expect(login).rejects.toMatchObject({ code: "auth_challenge" });
            expect(countOf("connect@relay")).toBe(1);
            expect(approvals[0]!.signal.aborted).toBe(true);
            expect(openPools()).toHaveLength(0);
        });

        it("takes the page back when the login is not wanted any more", async () => {
            const attempt = new AbortController();
            const login = service.connect(createSigner({ connect: approve() }).bunkerUrl(RELAY), undefined, { signal: attempt.signal });
            login.catch(() => {});
            await flush();
            attempt.abort();
            expect(approvals[0]!.signal.aborted).toBe(true);
            await expect(login).rejects.toMatchObject({ code: "auth_challenge" });
        });

        it.each([
            "http://signer.example/", "http://localhost/", "javascript:alert(1)", "data:text/html,x", "/approve", "", "x", null, 1, {},
            "https://signer.example@evil.example/", "https://a:b@evil.example/", `https://signer.example/${"a".repeat(5_000)}`,
        ])("offers no page for %j", async (url) => {
            const login = service.connect(createSigner({ connect: approve(url) }).bunkerUrl(RELAY));
            await expect(Promise.all([expect(login).rejects.toMatchObject({ code: "auth_challenge" }), flush()])).resolves.toBeDefined();
            expect(onApprovalNeeded).not.toHaveBeenCalled();
        });

        it("fails the login when the page's own code does", async () => {
            onApprovalNeeded.mockImplementation(({ url }) => { throw new Error(url); });
            const login = service.connect(createSigner({ connect: approve() }).bunkerUrl(RELAY));
            await Promise.all([expect(login).rejects.toMatchObject({ code: "auth_challenge" }), flush()]);
        });

        it("offers it for a signature and an encryption, each on its own", async () => {
            const approved = createDeferred<string>();
            await login(createSigner({
                nip44_encrypt: () => [approve(), approved.promise] as Answer,
                sign_event: () => approve(`${AUTH_URL}&sign`),
            }));
            const session = (await service.getSignerForSession(user))!;
            const encrypted = session.nip44.encrypt(PEER, "x");
            const signed = session.signEvent(event);
            signed.catch(() => {});
            await vi.advanceTimersByTimeAsync(2 * 60_000);
            expect(approvals.map(({ url }) => url)).toEqual([AUTH_URL, `${AUTH_URL}&sign`]);

            approvals[1]!.cancel();
            await expect(signed).rejects.toMatchObject({ code: "auth_challenge" });
            expect(approvals.map(({ signal }) => signal.aborted)).toEqual([false, true]);
            approved.resolve("encrypted");
            await flush();
            await expect(encrypted).resolves.toBe("encrypted");
            expect(approvals[0]!.signal.aborted).toBe(true);
        });

        it("takes it back when the session ends", async () => {
            await login(createSigner({ nip44_encrypt: approve() }));
            const encrypted = (await service.getSignerForSession(user))!.nip44.encrypt(PEER, "x");
            encrypted.catch(() => {});
            await flush();
            await service.disconnect();
            await expect(encrypted).rejects.toMatchObject({ code: "signer_closed" });
            expect(approvals[0]!.signal.aborted).toBe(true);
        });

        describe("for a site that stops waiting", () => {
            const signerFor = (signal?: AbortSignal) => new NostrAuthService({
                authState: { value: { isAuthenticated: true, isInitialized: true, pubkey: user, type: "nip46" } as never },
                signerProviders: { nip46: (pubkey) => service.getSignerForSession(pubkey) },
            }, { signal }).getEventSigner();
            type SiteSigner = Awaited<ReturnType<typeof signerFor>>;
            const requests: [string, (signer: SiteSigner) => Promise<unknown>][] = [
                ["sign_event", (signer) => signer.signEvent({ ...event, created_at: 1 })],
                ["nip44_encrypt", (signer) => signer.nip44!.encrypt(PEER, "x")],
                ["nip44_decrypt", (signer) => signer.nip44!.decrypt(PEER, `Ag${"A".repeat(130)}`)],
                ["get_public_key", (signer) => signer.getPublicKey()],
            ];

            it.each(requests)("shows nothing for an auth_url to %s that comes later", async (method, request) => {
                const late = createDeferred<Answer>();
                let isLate = false;
                await login(createSigner({ [method]: () => (isLate ? late.promise as unknown as Answer : user) }));
                isLate = true;
                const stop = new AbortController();
                const asking = request(await signerFor(stop.signal));
                asking.catch(() => {});
                await flush();
                expect(service.getSigner()!.hasPendingRequests).toBe(true);
                stop.abort();
                await expect(asking).rejects.toMatchObject({ name: "AbortError" });
                await flush();
                expect(service.getSigner()!.hasPendingRequests).toBe(false);

                late.resolve(approve());
                await flush();
                expect(onApprovalNeeded).not.toHaveBeenCalled();
                expect(logger.error).not.toHaveBeenCalled();
            });

            it("takes back the page that is shown for it, and leaves the other requests alone", async () => {
                const approved = createDeferred<string>();
                await login(createSigner({
                    nip44_encrypt: () => [approve(), approved.promise] as Answer,
                    sign_event: () => approve(`${AUTH_URL}&sign`),
                }));
                const stop = new AbortController();
                const encrypted = (await service.getSignerForSession(user))!.nip44.encrypt(PEER, "x");
                const signed = (await signerFor(stop.signal)).signEvent({ ...event, created_at: 1 });
                signed.catch(() => {});
                await flush();
                expect(approvals).toHaveLength(2);

                stop.abort();
                await flush();
                await expect(signed).rejects.toMatchObject({ name: "AbortError" });
                expect(approvals.map(({ signal }) => signal.aborted)).toEqual([false, true]);
                approved.resolve("encrypted");
                await flush();
                await expect(encrypted).resolves.toBe("encrypted");
                // Nor is a later request of the same connection.
                const again = (await signerFor(new AbortController().signal)).signEvent({ ...event, created_at: 1 });
                again.catch(() => {});
                await flush();
                expect(approvals).toHaveLength(3);
                approvals[2]!.cancel();
                await expect(again).rejects.toMatchObject({ code: "auth_challenge" });
            });

            it("shows nothing for an auth_url that comes just as the site stops", async () => {
                const { Nip46SignerAdapter } = await import("../src/nip46/signerAdapter");
                let askForApproval!: (url: unknown) => void;
                const watch = {
                    track: (request: () => Promise<unknown>, onAuthUrl: (url: unknown) => void) => {
                        askForApproval = onAuthUrl;
                        return { answer: request(), stop: () => {} };
                    },
                };
                const signer = new Nip46SignerAdapter(
                    { signEvent: () => new Promise(() => {}) } as never, user, logger, watch as never, { onApprovalNeeded, logger },
                );
                const stop = new AbortController();
                const signed = signer.withSignal(stop.signal).signEvent({ ...event, created_at: 1 });
                stop.signal.addEventListener("abort", () => { askForApproval(AUTH_URL); });
                stop.abort();
                await expect(signed).rejects.toMatchObject({ name: "AbortError" });
                expect(onApprovalNeeded).not.toHaveBeenCalled();
            });

            it.each(["before", "after"])("also when the connection was replaced %s the request", async (when) => {
                await login(createSigner({ sign_event: approve() }));
                const old = service.getSigner()!;
                const stop = new AbortController();
                const signer = await signerFor(stop.signal);
                const { Nip46SignerAdapter } = await import("../src/nip46/signerAdapter");
                const sent = createDeferred<never>();
                const next = new Nip46SignerAdapter({ signEvent: () => sent.promise } as never, user, logger);
                if (when === "before") void old.handOver(next);
                const signed = signer.signEvent({ ...event, created_at: 1 });
                signed.catch(() => {});
                await flush();
                const drained = vi.fn();
                if (when === "after") void old.handOver(next).then(drained);
                const holder = when === "before" ? next : old;
                expect(holder.hasPendingRequests).toBe(true);
                stop.abort();
                await flush();
                expect(holder.hasPendingRequests).toBe(false);
                await expect(signed).rejects.toMatchObject({ name: "AbortError" });
                if (when === "after") {
                    // The old connection can close now.
                    expect(drained).toHaveBeenCalledOnce();
                    expect(approvals[0]!.signal.aborted).toBe(true);
                }
            });
        });

        it("offers nothing for what runs in the background", async () => {
            const signer = createSigner({ switch_relays: approve(), logout: approve() });
            await login(signer);
            await vi.advanceTimersByTimeAsync(10_000);
            service.logoutSavedSession(storage, user);
            await vi.advanceTimersByTimeAsync(10_000);
            await service.disconnect();

            // A check of a saved session has no user who waits for it.
            const checked = createSigner({ get_public_key: approve() });
            await service.restoreSessionInBackground(save(checked));
            await vi.advanceTimersByTimeAsync(10_000);
            expect(asked).toEqual(expect.arrayContaining(["switch_relays@relay", "logout@relay"]));
            expect(onApprovalNeeded).not.toHaveBeenCalled();
        });
    });

    it("hears no auth_url for a request that has ended", async () => {
        const late = createDeferred<{ result: string; error: string }>();
        await login(createSigner({ nip44_encrypt: late.promise }));
        const signer = service.getSigner()!;
        const ended = vi.fn();
        void signer.nip44.encrypt(PEER, "x").catch(ended);
        signer.limitPendingRequests(1_000);
        await vi.advanceTimersByTimeAsync(1_100);
        expect(ended).toHaveBeenCalledOnce();
        logger.debug.mockClear();

        late.resolve({ result: "auth_url", error: AUTH_URL });
        await flush();
        expect(logger.debug).not.toHaveBeenCalledWith("[NIP-46] request waits for an approval on a web page");
    });

    describe("a new login of an account that is saved already", () => {
        it("leaves what is saved alone until it is saved itself, also when its signer names other relays", async () => {
            const first = createSigner();
            await login(first);
            const before = storage.getItem(TEST_STORAGE_KEYS.nip46Session(user));

            const second = createSigner({ switch_relays: JSON.stringify([FINAL_RELAY]) });
            await service.connect(second.bunkerUrl(RELAY));
            await vi.waitFor(() => expect(countOf("get_public_key@final")).toBe(1));
            await flush();
            await service.ensureConnection();
            expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user))).toBe(before);

            await service.saveSession(storage, user);
            expect(JSON.parse(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user))!)).toMatchObject({
                remoteSignerPubkey: second.pubkey, relays: [FINAL_RELAY],
            });
        });
    });

    it("saves nothing under another account than the connected one, now or later", async () => {
        const relays = createDeferred<string>();
        const other = getPublicKey(generateSecretKey());
        await service.connect(createSigner({ switch_relays: relays.promise }).bunkerUrl(RELAY));
        await service.saveSession(storage, other);
        relays.resolve(JSON.stringify([FINAL_RELAY]));
        await vi.waitFor(() => expect(countOf("get_public_key@final")).toBe(1));
        await flush();
        expect(storage.length).toBe(0);
    });

    describe("reconnect", () => {
        it.each<[string, () => Promise<unknown>]>([
            ["disconnect", () => service.disconnect()],
            ["login", async () => {
                user = getPublicKey(generateSecretKey());
                await service.connect(createSigner().bunkerUrl(RELAY));
            }],
        ])("does not undo a %s made while it runs", async (_name, change) => {
            const live = createDeferred<string>();
            const session = save(createSigner({ get_public_key: live.promise }));
            const reconnecting = service.reconnect(session);
            void reconnecting.catch(() => {});
            await vi.waitFor(() => expect(countOf("get_public_key@relay")).toBe(1));
            await change();
            const [connected, pools] = [service.getUserPubkey(), openPools().length];

            live.resolve(session.userPubkey);
            await expect(reconnecting).rejects.toMatchObject({ code: "cancelled" });
            expect(service.getUserPubkey()).toBe(connected);
            expect(openPools()).toHaveLength(pools - 1);
        });

        it("goes on when what was started before it is done meanwhile", async () => {
            const live = createDeferred<string>();
            const first = service.reconnect(save(createSigner({ get_public_key: live.promise })));
            const firstUser = user;
            user = getPublicKey(generateSecretKey());
            const secondLive = createDeferred<string>();
            const second = service.reconnect(save(createSigner({ get_public_key: secondLive.promise })));
            live.resolve(firstUser);
            await expect(first).resolves.toBe(firstUser);
            secondLive.resolve(user);
            await expect(second).resolves.toBe(user);
            expect(service.getUserPubkey()).toBe(user);
            await vi.waitFor(() => expect(openPools()).toHaveLength(1));
        });
    });

    describe("the relays of the remote signer", () => {
        const move = { switch_relays: JSON.stringify([FINAL_RELAY]) };

        it("moves a bunker:// login there without holding it up", async () => {
            const relays = createDeferred<string>();
            await login(createSigner({ switch_relays: relays.promise }));
            const signer = service.getSigner()!;
            expect(savedRelays()).toEqual([RELAY]);

            relays.resolve(JSON.stringify([FINAL_RELAY]));
            await vi.waitFor(() => expect(savedRelays()).toEqual([FINAL_RELAY]));
            await vi.waitFor(() => expect(openPools()).toHaveLength(1));
            expect(service.getSigner()).not.toBe(signer);
            // Whoever took the signer before the move can go on with it.
            void signer.nip44.encrypt(PEER, "x").catch(() => {});
            await flush();
            expect(asked.at(-1)).toBe("nip44_encrypt@final");
        });

        it("lets an open request finish where it was made", async () => {
            const relays = createDeferred<string>();
            const approved = createDeferred<string>();
            await login(createSigner({ switch_relays: relays.promise, nip44_encrypt: approved.promise }));
            const encrypted = service.getSigner()!.nip44.encrypt(PEER, "x");
            relays.resolve(JSON.stringify([FINAL_RELAY]));
            await vi.waitFor(() => expect(savedRelays()).toEqual([FINAL_RELAY]));
            await vi.advanceTimersByTimeAsync(90_000);
            expect(openPools()).toHaveLength(2);
            approved.resolve("sealed");
            await flush();
            await expect(encrypted).resolves.toBe("sealed");
            await vi.waitFor(() => expect(openPools()).toHaveLength(1));
        });

        it("closes the old connection in the end, with a request that is never answered", async () => {
            const relays = createDeferred<string>();
            await login(createSigner({ switch_relays: relays.promise, nip44_encrypt: null }));
            const ended = vi.fn();
            void service.getSigner()!.nip44.encrypt(PEER, "x").catch(ended);
            relays.resolve(JSON.stringify([FINAL_RELAY]));
            await vi.waitFor(() => expect(savedRelays()).toEqual([FINAL_RELAY]));
            await vi.advanceTimersByTimeAsync(599_000);
            expect(ended).not.toHaveBeenCalled();
            await vi.advanceTimersByTimeAsync(2_000);
            expect(ended).toHaveBeenCalledWith(expect.objectContaining({ code: "signer_closed" }));
            expect(openPools()).toHaveLength(1);
        });

        it.each<[string, Record<string, Answer | (() => Answer)>]>([
            ["has none to propose", { switch_relays: "null" }],
            ["names the same", { switch_relays: JSON.stringify([RELAY]) }],
            ["does not know the method", { switch_relays: { error: "unknown method" } }],
            ["fails", { switch_relays: { error: "internal error" } }],
            ["does not answer", { switch_relays: null }],
            ["answers nonsense", { switch_relays: "[" }],
            ["names none that can be used", { switch_relays: '["https://a.example/"]' }],
            ["is not reached there", { ...move, [`get_public_key@${FINAL_RELAY}`]: null }],
            ["is another account there", { ...move, [`get_public_key@${FINAL_RELAY}`]: PEER }],
        ])("stays where it is when the signer %s", async (_name, answers) => {
            await login(createSigner(answers));
            const signer = service.getSigner();
            const [pool] = openPools();
            await vi.advanceTimersByTimeAsync(15_000);
            expect(countOf("switch_relays@relay")).toBe(1);
            expect(savedRelays()).toEqual([RELAY]);
            expect(service.getSigner()).toBe(signer);
            expect(openPools()).toEqual([pool]);
        });

        it("asks once after a restore, not on every reconnect", async () => {
            const session = save(createSigner(move));
            await service.restoreSessionInBackground(session, { storage, pubkeyHex: user });
            await expect(service.getSignerForSession(user)).resolves.not.toBeNull();
            await vi.waitFor(() => expect(savedRelays()).toEqual([FINAL_RELAY]));
            await service.ensureConnection();
            await vi.advanceTimersByTimeAsync(10_000);
            expect(asked.filter((entry) => entry.startsWith("switch_relays"))).toEqual(["switch_relays@relay"]);
            expect(openPools()).toHaveLength(1);
        });

        it("does not come back after a disconnect", async () => {
            const live = createDeferred<string>();
            await login(createSigner({ ...move, [`get_public_key@${FINAL_RELAY}`]: live.promise }));
            await vi.waitFor(() => expect(countOf("get_public_key@final")).toBe(1));
            service.clearSavedSession(storage, user);
            await service.disconnect();
            live.resolve(user);
            await vi.advanceTimersByTimeAsync(10_000);
            expect(service.isConnected()).toBe(false);
            expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user))).toBeNull();
            expect(openPools()).toHaveLength(0);
        });
    });

    describe("logout", () => {
        it("removes the saved session at once and then tells the signer", async () => {
            await login(createSigner({ logout: "ack" }));
            service.logoutSavedSession(storage, user);
            void service.disconnect();
            expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user))).toBeNull();
            expect(service.isConnected()).toBe(false);
            await vi.waitFor(() => expect(countOf("logout@relay")).toBe(1));
            await vi.waitFor(() => expect(openPools()).toHaveLength(0));
        });

        it("tells the signer of an account that is not connected, and leaves the one in use alone", async () => {
            save(createSigner({ logout: "ack" }));
            const other = user;
            user = getPublicKey(generateSecretKey());
            await login(createSigner());
            const [pool] = openPools();
            service.logoutSavedSession(storage, other);
            await vi.waitFor(() => expect(countOf("logout@relay")).toBe(1));
            await vi.waitFor(() => expect(openPools()).toEqual([pool]));
            expect(service.getUserPubkey()).toBe(user);
        });

        it("gives up when the signer does not answer", async () => {
            save(createSigner({ logout: null }));
            service.logoutSavedSession(storage, user);
            await vi.waitFor(() => expect(countOf("logout@relay")).toBe(1));
            await vi.advanceTimersByTimeAsync(5_100);
            expect(openPools()).toHaveLength(0);
            expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user))).toBeNull();
        });

        it("gives up quietly when the signer wants an approval for it", async () => {
            const unhandled = vi.fn();
            process.on("unhandledRejection", unhandled);
            save(createSigner({ logout: { result: "auth_url", error: AUTH_URL } }));
            service.logoutSavedSession(storage, user);
            await vi.waitFor(() => expect(countOf("logout@relay")).toBe(1));
            await vi.advanceTimersByTimeAsync(5_100);
            process.off("unhandledRejection", unhandled);
            expect(unhandled).not.toHaveBeenCalled();
            expect(openPools()).toHaveLength(0);
        });

        it("does not seal a client key that it removes", async () => {
            const seal = vi.fn();
            service = new Nip46Service({
                clientMetadata: { name: "Test" }, storageKeys: TEST_STORAGE_KEYS, logger,
                clientKeyProtection: { seal, unseal: vi.fn() },
            });
            save(createSigner({ logout: "ack" }));
            service.logoutSavedSession(storage, user);
            await vi.waitFor(() => expect(countOf("logout@relay")).toBe(1));
            expect(seal).not.toHaveBeenCalled();
            expect(storage.getItem(TEST_STORAGE_KEYS.nip46Session(user))).toBeNull();
        });

        it("does nothing without a saved session, nor for one that is cleared for another reason", async () => {
            createSigner();
            service.logoutSavedSession(storage, user);
            save(createSigner());
            service.clearSavedSession(storage, user);
            await vi.advanceTimersByTimeAsync(1_000);
            expect(asked).toEqual([]);
            expect(openPools()).toHaveLength(0);
        });
    });
});
