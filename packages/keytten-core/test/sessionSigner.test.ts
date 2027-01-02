import { describe, expect, it, vi } from "vitest";
import {
    resolveSessionSigner as resolveSessionSignerNow,
    type ResolveSessionSignerParams,
    type SessionSignerProviders,
} from "keytten-core/sessionSigner";
import type { SessionAuthSnapshot } from "keytten-core/session";

/** Wraps the sync-or-async result (and sync throws) in a promise for assertions. */
const resolveSessionSigner = async (input: ResolveSessionSignerParams) => resolveSessionSignerNow(input);

const PUBKEY = "a".repeat(64);

function authOf(type: SessionAuthSnapshot["type"], pubkey = PUBKEY): SessionAuthSnapshot {
    return {
        type,
        isAuthenticated: type !== "none",
        pubkey,
    };
}

function providers(overrides: Partial<SessionSignerProviders> = {}): SessionSignerProviders {
    return {
        nip07: () => null,
        nip46: async () => null,
        parentClient: () => null,
        nosskey: () => null,
        getSecretKey: () => null,
        createSecretKeySigner: () => ({}),
        ...overrides,
    };
}

function params(
    type: SessionAuthSnapshot["type"],
    overrides: Partial<SessionSignerProviders> = {},
    extra: Partial<ResolveSessionSignerParams> = {},
): ResolveSessionSignerParams {
    const auth = authOf(type);
    return {
        auth,
        pubkey: PUBKEY,
        getCurrentAuth: () => auth,
        providers: providers(overrides),
        ...extra,
    };
}

describe("resolveSessionSigner", () => {
    it.each([
        ["nip07", "nostr_sign_event_not_supported"],
        ["nip46", "nip46_signer_not_available"],
        ["parentClient", "parent_client_signer_not_available"],
        ["nosskey", "nosskey_signer_not_available"],
        ["nsec", "key_not_found"],
    ] as const)("asks no %s signer for a snapshot that is signed out or another account's", async (type, error) => {
        const signer = { signEvent: vi.fn() };
        const all = {
            nip07: vi.fn(() => signer),
            nip46: vi.fn(async () => signer),
            parentClient: vi.fn(() => signer),
            nosskey: vi.fn(() => signer),
            getSecretKey: vi.fn(() => "nsec1example"),
            createSecretKeySigner: vi.fn(() => signer),
        } as unknown as SessionSignerProviders;
        const signedOut = { ...authOf(type), isAuthenticated: false };
        await expect(resolveSessionSigner(params(type, all, { auth: signedOut }))).resolves.toEqual({ ok: false, error });
        await expect(resolveSessionSigner(params(type, all, { pubkey: "b".repeat(64) }))).resolves.toEqual({ ok: false, error });
        for (const provider of Object.values(all)) expect(provider).not.toHaveBeenCalled();
    });

    it("signs NIP-07 logins with the extension, bound to it", async () => {
        const nostr = {
            marker: "extension",
            signEvent: vi.fn(async function (this: { marker: string }) { return this.marker; }),
            getPublicKey: vi.fn(async function (this: { marker: string }) { return `${this.marker}-pubkey`; }),
        };
        const resolution = await resolveSessionSigner(params("nip07", { nip07: () => nostr }));

        expect(resolution).toMatchObject({ ok: true, source: "nip07" });
        if (!resolution.ok) return;
        await expect(resolution.signer.signEvent({} as never)).resolves.toBe("extension");
        await expect(resolution.signer.getPublicKey()).resolves.toBe("extension-pubkey");
    });

    it("falls back to the session pubkey when the extension has no getPublicKey", async () => {
        const resolution = await resolveSessionSigner(params("nip07", { nip07: () => ({ signEvent: vi.fn() }) }));

        expect(resolution.ok).toBe(true);
        if (!resolution.ok) return;
        await expect(resolution.signer.getPublicKey()).resolves.toBe(PUBKEY);
    });

    it("does not fall back to a stored key when the NIP-07 extension is missing", async () => {
        const getSecretKey = vi.fn(() => "secret");
        const resolution = await resolveSessionSigner(params("nip07", { getSecretKey }));

        expect(resolution).toEqual({ ok: false, error: "nostr_sign_event_not_supported" });
        expect(getSecretKey).not.toHaveBeenCalled();
    });

    it("uses the NIP-46 signer for the session pubkey", async () => {
        const nip46 = vi.fn(async () => ({ signEvent: vi.fn() }));
        await expect(resolveSessionSigner(params("nip46", { nip46 })))
            .resolves.toMatchObject({ ok: true, source: "nip46" });
        expect(nip46).toHaveBeenCalledWith(PUBKEY);

        await expect(resolveSessionSigner(params("nip46", { nip46: async () => null })))
            .resolves.toEqual({ ok: false, error: "nip46_signer_not_available" });
    });

    it("rejects the NIP-46 signer when the session changed while it was fetched", async () => {
        const signer = { signEvent: vi.fn() };
        const changedSessions: Array<Pick<SessionAuthSnapshot, "isAuthenticated" | "type" | "pubkey">> = [
            { isAuthenticated: false, type: "none", pubkey: "" },
            { isAuthenticated: true, type: "nsec", pubkey: PUBKEY },
            { isAuthenticated: true, type: "nip46", pubkey: "b".repeat(64) },
        ];

        for (const current of changedSessions) {
            await expect(resolveSessionSigner(params(
                "nip46",
                { nip46: async () => signer },
                { getCurrentAuth: () => current },
            ))).resolves.toEqual({ ok: false, error: "nip46_signer_not_available" });
        }
    });

    it("resolves synchronously unless the NIP-46 lookup returns a promise", () => {
        const signer = { signEvent: vi.fn() };
        const local = resolveSessionSignerNow(params("nip07", { nip07: () => signer }));
        expect(local).not.toBeInstanceOf(Promise);
        expect(local).toMatchObject({ ok: true, source: "nip07" });

        expect(resolveSessionSignerNow(params("nip46", { nip46: async () => signer }))).toBeInstanceOf(Promise);
        expect(resolveSessionSignerNow(params("nip46", { nip46: () => signer })))
            .toMatchObject({ ok: true, source: "nip46" });
    });

    it("rethrows provider errors for the caller to handle", async () => {
        const failure = new Error("signer lookup failed");
        await expect(resolveSessionSigner(params("nip46", { nip46: async () => { throw failure; } })))
            .rejects.toBe(failure);
        await expect(resolveSessionSigner(params("parentClient", { parentClient: () => { throw failure; } })))
            .rejects.toBe(failure);
    });

    it("reports a missing parent-client signer", async () => {
        await expect(resolveSessionSigner(params("parentClient")))
            .resolves.toEqual({ ok: false, error: "parent_client_signer_not_available" });
    });

    it("uses a Nosskey signer that can end its request, where the operation may be given up", async () => {
        const { signal } = new AbortController();
        const [plain, ending] = [vi.fn(), vi.fn()];
        const withSignal = vi.fn(() => ({ signEvent: ending }));
        const resolved = async (nosskey: object, options: object) => {
            const resolution = await resolveSessionSigner(params("nosskey", { nosskey: () => nosskey }, options));
            if (!resolution.ok) throw new Error(resolution.error);
            return resolution.signer.signEvent({ kind: 1, content: "", tags: [], created_at: 1 });
        };
        await resolved({ signEvent: plain, withSignal }, { signal });
        expect(withSignal).toHaveBeenCalledExactlyOnceWith(signal);
        expect([plain.mock.calls.length, ending.mock.calls.length]).toEqual([0, 1]);
        // Nobody can give it up, or the signer cannot end it.
        await resolved({ signEvent: plain, withSignal }, {});
        await resolved({ signEvent: plain }, { signal });
        expect([plain.mock.calls.length, ending.mock.calls.length]).toEqual([2, 1]);
    });

    it("passes the auth snapshot and a liveness check to the Nosskey provider", async () => {
        let active = true;
        const nosskey = vi.fn((_auth: SessionAuthSnapshot, _isActive: () => boolean) => ({ signEvent: vi.fn() }));
        const input = params("nosskey", { nosskey }, { isActive: () => active });

        await expect(resolveSessionSigner(input)).resolves.toMatchObject({ ok: true, source: "nosskey" });
        expect(nosskey).toHaveBeenCalledWith(input.auth, expect.any(Function));
        const isActive = nosskey.mock.calls[0]![1];
        expect(isActive()).toBe(true);
        active = false;
        expect(isActive()).toBe(false);
        await expect(resolveSessionSigner(params("nosskey")))
            .resolves.toEqual({ ok: false, error: "nosskey_signer_not_available" });
    });

    it("stops the Nosskey signer once the live session is another one", async () => {
        const auth: SessionAuthSnapshot = { ...authOf("nosskey"), nosskeySessionGeneration: 1 };
        let current: SessionAuthSnapshot = { ...auth };
        const nosskey = vi.fn((_auth: SessionAuthSnapshot, _isActive: () => boolean) => ({ signEvent: vi.fn() }));
        await resolveSessionSigner({
            auth, pubkey: PUBKEY, getCurrentAuth: () => current, providers: providers({ nosskey }),
        });
        const isActive = nosskey.mock.calls[0]![1];

        // A copy of the same session (metadata updates make new objects) is still it.
        expect(isActive()).toBe(true);
        for (const next of [
            { ...auth, isAuthenticated: false },
            { ...auth, type: "nsec" as const },
            { ...auth, pubkey: "b".repeat(64) },
            { ...auth, nosskeySessionGeneration: 2 },
        ]) {
            current = next;
            expect(isActive(), JSON.stringify(next)).toBe(false);
        }

        // A generation where the session started without one is another session.
        current = { ...auth, nosskeySessionGeneration: undefined };
        expect(isActive()).toBe(false);

        // Without a generation, the fields are compared, so a store that hands
        // out a copy on each read still signs.
        const plain = authOf("nosskey");
        current = { ...plain };
        nosskey.mockClear();
        await resolveSessionSigner({ auth: plain, pubkey: PUBKEY, getCurrentAuth: () => ({ ...current }), providers: providers({ nosskey }) });
        const plainIsActive = nosskey.mock.calls[0]![1];
        expect(plainIsActive()).toBe(true);
        current = { ...plain, type: "none", isAuthenticated: false, pubkey: "" };
        expect(plainIsActive()).toBe(false);
        current = { ...plain, pubkey: "b".repeat(64) };
        expect(plainIsActive()).toBe(false);
        // As isSameAuthSession: a session that started without a generation
        // is not stopped by one appearing later.
        current = { ...plain, nosskeySessionGeneration: 5 };
        expect(plainIsActive()).toBe(true);
    });

    it("signs stored-key logins with the key for the session pubkey", async () => {
        const getSecretKey = vi.fn(() => "secret");
        const signEvent = vi.fn(async () => "signed");
        const createSecretKeySigner = vi.fn(() => ({ signEvent }));
        const resolution = await resolveSessionSigner(params("nsec", { getSecretKey, createSecretKeySigner }));

        expect(resolution).toMatchObject({ ok: true, source: "secretKey" });
        expect(getSecretKey).toHaveBeenCalledWith(PUBKEY);
        expect(createSecretKeySigner).toHaveBeenCalledWith("secret");
        if (!resolution.ok) return;
        await expect(resolution.signer.signEvent({} as never)).resolves.toBe("signed");
        await expect(resolution.signer.getPublicKey()).resolves.toBe(PUBKEY);

        await expect(resolveSessionSigner(params("nsec")))
            .resolves.toEqual({ ok: false, error: "key_not_found" });
    });

    it("does not request any signer for a public-key login or no login", async () => {
        const lookups = {
            nip07: vi.fn(),
            nip46: vi.fn(),
            parentClient: vi.fn(),
            nosskey: vi.fn(),
            getSecretKey: vi.fn(() => "secret"),
        };
        for (const type of ["npub", "none"] as const) {
            await expect(resolveSessionSigner(params(type, lookups)))
                .resolves.toEqual({ ok: false, error: "key_not_found" });
        }
        for (const lookup of Object.values(lookups)) expect(lookup).not.toHaveBeenCalled();
    });

    it("does not read a saved key for an unavailable Nosskey account", async () => {
        const getSecretKey = vi.fn(() => "secret");
        expect((await resolveSessionSigner(params("nosskey", { getSecretKey }))).ok).toBe(false);
        expect(getSecretKey).not.toHaveBeenCalled();
    });

    it("rejects signers without signEvent", async () => {
        await expect(resolveSessionSigner(params("parentClient", { parentClient: () => ({}) })))
            .resolves.toEqual({ ok: false, error: "nostr_sign_event_not_supported" });
        await expect(resolveSessionSigner(params("nsec", { getSecretKey: () => "secret" })))
            .resolves.toEqual({ ok: false, error: "nostr_sign_event_not_supported" });
    });

    it("treats a method without its lookup as having no signer", async () => {
        const bare = (type: SessionAuthSnapshot["type"]): ResolveSessionSignerParams => ({
            ...params(type),
            providers: {},
        });
        await expect(resolveSessionSigner(bare("nip07"))).resolves.toEqual({ ok: false, error: "nostr_sign_event_not_supported" });
        await expect(resolveSessionSigner(bare("nip46"))).resolves.toEqual({ ok: false, error: "nip46_signer_not_available" });
        await expect(resolveSessionSigner(bare("parentClient"))).resolves.toEqual({ ok: false, error: "parent_client_signer_not_available" });
        await expect(resolveSessionSigner(bare("nosskey"))).resolves.toEqual({ ok: false, error: "nosskey_signer_not_available" });
        await expect(resolveSessionSigner(bare("nsec"))).resolves.toEqual({ ok: false, error: "key_not_found" });
        await expect(resolveSessionSigner({ ...bare("nsec"), providers: { getSecretKey: () => "secret" } }))
            .resolves.toEqual({ ok: false, error: "nostr_sign_event_not_supported" });
    });
});
