import { finalizeEvent, generateSecretKey, getPublicKey, verifyEvent } from "nostr-tools";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { createLoginSession, createStorageLoginSessionRecord, type LoginSession } from "keytten-core/loginSession";
import { Nip46Service } from "keytten-core/nip46Service";
import { createRemoteSigner, openPools, resetRelays, type Answer } from "./fakeSimplePool";
import { MockStorage, TEST_STORAGE_KEYS } from "./support";

vi.mock("nostr-tools/pool", () => import("./fakeSimplePool"));

const RELAY = "wss://relay.example.com/";

/** The whole way from the login session to a remote signer, with only the relays made up. */
describe("a bunker:// login while the same remote signer is in use", () => {
    const userKey = generateSecretKey();
    const user = getPublicKey(userKey);
    let service: Nip46Service;
    let session: LoginSession;
    let storage: MockStorage;
    let bunkerUrl: string;
    /** How the signer answers `connect`. Null for no answer. */
    let connectAnswer: Answer;
    let asked: string[];

    // Loading it takes real time, which the fake timers do not wait for.
    beforeAll(() => import("../src/nip46/nip46Runtime"));

    beforeEach(async () => {
        vi.useFakeTimers();
        resetRelays();
        asked = [];
        connectAnswer = "ack";
        const signer = createRemoteSigner(user, (method, _relays, [event]) => {
            asked.push(method);
            if (method === "connect") return connectAnswer;
            if (method === "sign_event") return JSON.stringify(finalizeEvent(JSON.parse(event!), userKey));
        });
        bunkerUrl = signer.bunkerUrl(RELAY);

        const logger = { debug: vi.fn(), warn: vi.fn(), error: vi.fn() };
        storage = new MockStorage();
        service = new Nip46Service({
            clientMetadata: { name: "Test", url: "https://app.example/" },
            storageKeys: TEST_STORAGE_KEYS,
            logger,
        });
        session = createLoginSession({
            storage,
            storageKeys: TEST_STORAGE_KEYS,
            record: createStorageLoginSessionRecord(storage, "test:session"),
            logger,
            nip46: service,
        });
        await expect(settled(session.loginWithBunker(bunkerUrl))).resolves.toMatchObject({ ok: true });
    });

    afterEach(async () => {
        await service.disconnect();
        vi.useRealTimers();
    });

    /** Lets the timers run that a request to the signer waits for, up to `ms`. */
    async function settled<T>(promise: Promise<T>, ms = 1_000): Promise<T> {
        // A rejection meanwhile is for the caller, who awaits `promise` itself.
        promise.catch(() => undefined);
        await vi.advanceTimersByTimeAsync(ms);
        return promise;
    }

    const saved = () => storage.getItem(TEST_STORAGE_KEYS.nip46Session(user));

    async function expectStillSigns(): Promise<void> {
        expect(session.session.value).toMatchObject({ isAuthenticated: true, type: "nip46", pubkey: user });
        const signer = await settled(session.createAuthService().getEventSigner(user));
        const event = await settled(signer.signEvent({ kind: 1, content: "still here", tags: [], created_at: 1 }));
        expect(event.pubkey).toBe(user);
        expect(verifyEvent(event)).toBe(true);
    }

    it("keeps the first login when the new one is given up before the signer answers", async () => {
        const before = saved();
        connectAnswer = null;

        const again = session.loginWithBunker(bunkerUrl);
        await vi.advanceTimersByTimeAsync(1_000);
        expect(asked.filter((method) => method === "connect")).toHaveLength(2);
        expect(openPools()).toHaveLength(2);

        session.cancelLogin();
        await expectStillSigns();

        // The connection given up closes when the signer has not answered in time.
        await expect(settled(again, 60_000)).resolves.toMatchObject({ ok: false, error: "cancelled" });
        expect(openPools()).toHaveLength(1);
        expect(saved()).toBe(before);
        await expectStillSigns();
    });

    it("keeps the first login when the signer answers after the new one was given up", async () => {
        const before = saved();
        let answer!: (value: string) => void;
        connectAnswer = new Promise<string>((resolve) => { answer = resolve; });

        const again = session.loginWithBunker(bunkerUrl);
        await vi.advanceTimersByTimeAsync(1_000);
        session.cancelLogin();
        answer("ack");
        await expect(settled(again)).resolves.toMatchObject({ ok: false, error: "cancelled" });

        expect(openPools()).toHaveLength(1);
        expect(saved()).toBe(before);
        await expectStillSigns();
    });

    it.each([
        ["refuses it", { error: "invalid secret" } as Answer],
        ["never answers", null],
    ])("keeps the first login when the signer %s", async (_name, answer) => {
        const before = saved();
        connectAnswer = answer;

        const again = await settled(session.loginWithBunker(bunkerUrl), 60_000);
        expect(again).toMatchObject({ ok: false });
        expect(again).not.toMatchObject({ error: "cancelled" });

        expect(openPools()).toHaveLength(1);
        expect(saved()).toBe(before);
        await expectStillSigns();
    });
});
