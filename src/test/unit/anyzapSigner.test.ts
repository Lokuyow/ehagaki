import { finalizeEvent, generateSecretKey, getPublicKey, nip19, verifyEvent, type EventTemplate } from "nostr-tools";
import { describe, expect, it, vi } from "vitest";
import type { AuthState, KeyManagerInterface } from "../../lib/types";
import { createAnyzapSigner, type AnyzapSignerDeps } from "../../lib/anyzapSigner";

const mockNosskeySignerForSession = vi.hoisted(() => vi.fn());

vi.mock("../../lib/nosskeyBridge.svelte", () => ({
    canUseNosskey: vi.fn(() => true),
    nosskeySignerForSession: mockNosskeySignerForSession,
}));

function makeAccount() {
    const secretKey = generateSecretKey();
    const pubkey = getPublicKey(secretKey);
    const nsec = nip19.nsecEncode(secretKey);
    const npub = nip19.npubEncode(pubkey);
    return { secretKey, pubkey, nsec, npub };
}

function makeAuth(overrides: Partial<AuthState> = {}): AuthState {
    return {
        type: "none",
        isAuthenticated: false,
        pubkey: "",
        npub: "",
        nprofile: "",
        isValid: false,
        isInitialized: true,
        isExtensionLogin: false,
        ...overrides,
    };
}

function makeKeyManager(stored: Record<string, string | null> = {}, inMemory: string | null = null): KeyManagerInterface {
    return {
        getFromStore: vi.fn(() => inMemory),
        loadFromStorage: vi.fn((pubkeyHex?: string) => (pubkeyHex ? stored[pubkeyHex] ?? null : null)),
        isWindowNostrAvailable: vi.fn(() => false),
    };
}

function makeZapRequestTemplate(recipientPubkey: string, kind = 9734) {
    return {
        kind,
        created_at: 1_700_000_000,
        tags: [
            ["p", recipientPubkey],
            ["amount", "21000"],
            ["relays", "wss://relay.example/"],
        ],
        content: "thanks!",
    };
}

describe("createAnyzapSigner", () => {
    it("returns undefined for unauthenticated, npub, invalid pubkey, non-standalone nosskey, and locked nsec sessions", () => {
        const account = makeAccount();
        const keyManager = makeKeyManager();

        expect(createAnyzapSigner(makeAuth())).toBeUndefined();
        expect(
            createAnyzapSigner(
                makeAuth({ type: "npub", isAuthenticated: true, isValid: true, pubkey: account.pubkey, npub: account.npub }),
            ),
        ).toBeUndefined();
        expect(
            createAnyzapSigner(
                makeAuth({ type: "nip07", isAuthenticated: false, isValid: false, pubkey: account.pubkey }),
            ),
        ).toBeUndefined();
        expect(
            createAnyzapSigner(
                makeAuth({ type: "nip07", isAuthenticated: true, isValid: true, pubkey: "not-hex" }),
            ),
        ).toBeUndefined();
        expect(
            createAnyzapSigner(
                makeAuth({ type: "nosskey", isAuthenticated: true, isValid: true, pubkey: account.pubkey }),
                { canUseNosskey: () => false },
            ),
        ).toBeUndefined();
        expect(
            createAnyzapSigner(
                makeAuth({ type: "nsec", isAuthenticated: true, isValid: true, pubkey: account.pubkey }),
                { keyManager },
            ),
        ).toBeUndefined();
    });

    it("signs kind 9734 zap requests for nsec sessions (stored or in-memory)", async () => {
        const account = makeAccount();
        const recipient = makeAccount();
        const auth = makeAuth({
            type: "nsec",
            isAuthenticated: true,
            isValid: true,
            pubkey: account.pubkey,
            npub: account.npub,
        });
        const authStateStore = { value: auth };
        const keyManager = makeKeyManager({ [account.pubkey]: account.nsec });
        const signer = createAnyzapSigner(auth, {
            authStateStore,
            keyManager,
        });

        expect(signer?.pubkey).toBe(account.pubkey);
        const signed = await signer!.signEvent(makeZapRequestTemplate(recipient.pubkey));
        expect(verifyEvent(signed)).toBe(true);
        expect(signed.kind).toBe(9734);
        expect(signed.pubkey).toBe(account.pubkey);
        expect(signed.content).toBe("thanks!");
    });

    it("signs kind 9734 zap requests for nip07, nip46, nosskey, and parentClient sessions", async () => {
        const account = makeAccount();
        const recipient = makeAccount();
        const signWithAccount = vi.fn(async (event: EventTemplate) => finalizeEvent(event, account.secretKey));

        const cases: Array<{ type: AuthState["type"]; extra: Partial<AnyzapSignerDeps>; setup?: () => void }> = [
            { type: "nip07", extra: { getNip07Signer: () => ({ signEvent: signWithAccount }) } },
            { type: "nip46", extra: { getNip46Signer: async () => ({ signEvent: signWithAccount }) } },
            {
                type: "nosskey",
                extra: { canUseNosskey: () => true },
                setup: () => mockNosskeySignerForSession.mockReturnValue({ signEvent: signWithAccount }),
            },
            { type: "parentClient", extra: { getParentClientSigner: () => ({ signEvent: signWithAccount }) } },
        ];

        for (const testCase of cases) {
            signWithAccount.mockClear();
            mockNosskeySignerForSession.mockReset();
            testCase.setup?.();
            const auth = makeAuth({
                type: testCase.type,
                isAuthenticated: true,
                isValid: true,
                pubkey: account.pubkey,
                npub: account.npub,
                ...(testCase.type === "nosskey" ? { nosskeySessionGeneration: 1 } : {}),
            });
            const signer = createAnyzapSigner(auth, {
                authStateStore: { value: auth },
                ...testCase.extra,
            });
            expect(signer?.pubkey, testCase.type).toBe(account.pubkey);
            const signed = await signer!.signEvent(makeZapRequestTemplate(recipient.pubkey));
            expect(verifyEvent(signed), testCase.type).toBe(true);
            expect(signed.pubkey, testCase.type).toBe(account.pubkey);
            expect(signWithAccount, testCase.type).toHaveBeenCalledOnce();
        }
    });

    it("rejects non-9734 event kinds", async () => {
        const account = makeAccount();
        const recipient = makeAccount();
        const signEvent = vi.fn(async (event: EventTemplate) => finalizeEvent(event, account.secretKey));
        const auth = makeAuth({
            type: "nip07",
            isAuthenticated: true,
            isValid: true,
            pubkey: account.pubkey,
        });
        const signer = createAnyzapSigner(auth, {
            authStateStore: { value: auth },
            getNip07Signer: () => ({ signEvent }),
        });

        await expect(signer!.signEvent(makeZapRequestTemplate(recipient.pubkey, 1))).rejects.toThrow(/9734/);
        expect(signEvent).not.toHaveBeenCalled();
    });

    it("rejects signing if the session changed before signing or during async signing", async () => {
        const account = makeAccount();
        const other = makeAccount();
        const recipient = makeAccount();

        // Changed before signEvent is called
        const authBefore = makeAuth({
            type: "nip07",
            isAuthenticated: true,
            isValid: true,
            pubkey: account.pubkey,
        });
        const storeBefore = { value: authBefore };
        const signBefore = vi.fn(async (event: EventTemplate) => finalizeEvent(event, account.secretKey));
        const signerBefore = createAnyzapSigner(authBefore, {
            authStateStore: storeBefore,
            getNip07Signer: () => ({ signEvent: signBefore }),
        });
        storeBefore.value = makeAuth({
            type: "nip07",
            isAuthenticated: true,
            isValid: true,
            pubkey: other.pubkey,
        });
        await expect(signerBefore!.signEvent(makeZapRequestTemplate(recipient.pubkey))).rejects.toThrow(/session changed/i);
        expect(signBefore).not.toHaveBeenCalled();

        // Changed during async signing
        const authDuring = makeAuth({
            type: "nip46",
            isAuthenticated: true,
            isValid: true,
            pubkey: account.pubkey,
        });
        const storeDuring = { value: authDuring };
        const signerDuring = createAnyzapSigner(authDuring, {
            authStateStore: storeDuring,
            getNip46Signer: async () => ({
                signEvent: async (event: EventTemplate) => {
                    storeDuring.value = makeAuth();
                    return finalizeEvent(event, account.secretKey);
                },
            }),
        });
        await expect(signerDuring!.signEvent(makeZapRequestTemplate(recipient.pubkey))).rejects.toThrow(/session changed/i);
    });
});
