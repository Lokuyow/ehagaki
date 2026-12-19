import { beforeEach, describe, expect, it, vi } from "vitest";

// Fixtures here sign with placeholder keys that derive to no account.
vi.mock("@ehagaki/nostr-login-core/sessionSecretKey", () => import("../sessionSecretKeyPlaceholder"));
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";

const localRevision = vi.hoisted(() => ({ fail: false }));
vi.mock("../../lib/storage/postHistoryLocalWriteScope", async (importOriginal) => {
    const actual = await importOriginal<typeof import("../../lib/storage/postHistoryLocalWriteScope")>();
    return {
        ...actual,
        getPostHistoryLocalRevision: vi.fn(async (...args: Parameters<typeof actual.getPostHistoryLocalRevision>) => {
            if (localRevision.fail) throw new Error("database closed");
            return actual.getPostHistoryLocalRevision(...args);
        }),
    };
});
vi.mock("../../lib/postHistoryRawEventVerification", () => ({
    RAW_EVENT_VERIFICATION_RULE_VERSION: 1,
    attestFullyVerifiedPostHistoryRawEvent: (event: unknown) => ({ event, attestation: {} }),
}));
vi.mock("@ehagaki/nostr-login-core/signedEventResult", async (importOriginal) => ({
    ...await importOriginal<typeof import("@ehagaki/nostr-login-core/signedEventResult")>(),
    validateSignedEventResult: (_template: unknown, signedEvent: unknown) => signedEvent,
}));

import type { AuthState } from "../../lib/types";
import type { PostHistoryRecord } from "../../lib/storage/ehagakiDb";
import {
    PostDeletionService,
    buildDeletionRelayUrls,
    buildDeletionRequestEvent,
    canRequestPostDeletion,
} from "../../lib/postDeletionService";
import { createMockConsole } from "../helpers";

const PUBKEY = "a".repeat(64);
const EVENT_ID = "e".repeat(64);

function createAuthState(overrides: Partial<AuthState> = {}): AuthState {
    return {
        type: "nsec",
        isAuthenticated: true,
        pubkey: PUBKEY,
        npub: "npub1test",
        nprofile: "nprofile1test",
        isValid: true,
        isInitialized: true,
        isExtensionLogin: false,
        ...overrides,
    };
}

function createRecord(overrides: Partial<PostHistoryRecord> = {}): PostHistoryRecord {
    return {
        id: "event-1",
        eventId: EVENT_ID,
        pubkeyHex: PUBKEY,
        kind: 1,
        content: "hello world",
        tags: [],
        createdAt: 100,
        postedAt: 200,
        relayHints: [],
        acceptedRelays: [],
        fetchedRelays: [],
        media: [],
        rawEvent: {},
        updatedAt: 300,
        schemaVersion: 2,
        ...overrides,
    };
}

const signedDeletion = {
    id: "d".repeat(64),
    sig: "s".repeat(128),
    kind: 5,
    content: "",
    tags: [["e", EVENT_ID], ["k", "1"]],
    pubkey: PUBKEY,
    created_at: 10,
};

describe("canRequestPostDeletion boundaries", () => {
    it.each([
        ["currentPubkey が null", {}, null, false],
        ["currentPubkey が空文字", {}, "", false],
        ["deletedAt が 0 (削除済み)", { deletedAt: 0 }, PUBKEY, false],
        ["eventId が空", { eventId: "" }, PUBKEY, false],
        ["kind:5 自体", { kind: 5 }, PUBKEY, false],
        ["kind:36 (sensitive payload 単体)", { kind: 36 }, PUBKEY, false],
        ["kind:42", { kind: 42 }, PUBKEY, true],
        ["kind:1111", { kind: 1111 }, PUBKEY, true],
    ] as const)("%s", (_name, overrides, currentPubkey, expected) => {
        expect(canRequestPostDeletion(createRecord(overrides as Partial<PostHistoryRecord>), currentPubkey))
            .toBe(expected);
    });
});

describe("deletion request builders", () => {
    it("payloadEventId なしでは e/k tag を 1 組だけ持つ", () => {
        expect(buildDeletionRequestEvent(createRecord({ kind: 7 }), 5).tags).toEqual([
            ["e", EVENT_ID],
            ["k", "7"],
        ]);
    });

    it("kind:42 以外では channelRelayHints を送信先に含めない", () => {
        const relays = buildDeletionRelayUrls(
            createRecord({ kind: 1, channelRelayHints: ["wss://channel.example.com/"] }),
            [],
        );
        expect(relays).not.toContain("wss://channel.example.com/");
    });

    it("重複や不正な relay URL を除外する", () => {
        expect(buildDeletionRelayUrls(
            createRecord({
                acceptedRelays: ["wss://a.example.com/", "not a url"],
                fetchedRelays: ["wss://a.example.com/"],
            }),
            ["wss://a.example.com/"],
        )).toEqual(["wss://a.example.com/"]);
    });
});

describe("PostDeletionService.requestDeletion error paths", () => {
    beforeEach(() => {
        localRevision.fail = false;
    });

    it("rxNostr 未準備では何もしない", async () => {
        const sendEvent = vi.fn();
        const service = new PostDeletionService({
            authStateStore: { value: createAuthState() },
            eventSenderFactory: () => ({ sendEvent }),
        });
        await expect(service.requestDeletion({ post: createRecord() })).resolves.toEqual({
            success: false,
            error: "nostr_not_ready",
        });
        expect(sendEvent).not.toHaveBeenCalled();
    });

    it("未ログインでは pubkey_not_found", async () => {
        const service = new PostDeletionService({
            authStateStore: { value: createAuthState({ isAuthenticated: false }) },
        });
        await expect(service.requestDeletion({ post: createRecord(), rxNostr: {} as never }))
            .resolves.toEqual({ success: false, error: "pubkey_not_found" });
    });

    it("signer provider が例外を投げても reject せず post_error を返す", async () => {
        const sendEvent = vi.fn();
        const console = createMockConsole();
        const service = new PostDeletionService({
            authStateStore: { value: createAuthState({ type: "parentClient" }) },
            getParentClientSignerFn: () => {
                throw new Error("bridge disconnected");
            },
            eventSenderFactory: () => ({ sendEvent }),
            console,
        });

        await expect(service.requestDeletion({ post: createRecord(), rxNostr: {} as never }))
            .resolves.toEqual({ success: false, error: "post_error" });
        expect(sendEvent).not.toHaveBeenCalled();
        expect(console.error).toHaveBeenCalledWith(
            "post_deletion_signer_failed",
            expect.objectContaining({ stage: "resolve-signer" }),
        );
    });

    it("nsec signer 生成が例外を投げても reject しない", async () => {
        const service = new PostDeletionService({
            authStateStore: { value: createAuthState() },
            keyManager: { getFromStore: () => "nsec1test", loadFromStorage: () => null, isWindowNostrAvailable: () => false },
            seckeySignerFn: () => {
                throw new Error("invalid key");
            },
            console: createMockConsole(),
        });

        await expect(service.requestDeletion({ post: createRecord(), rxNostr: {} as never }))
            .resolves.toEqual({ success: false, error: "post_error" });
    });

    it("送信失敗の結果はそのまま返し、ローカル削除は保存しない", async () => {
        const saveLocalDeletion = vi.fn();
        const service = new PostDeletionService({
            authStateStore: { value: createAuthState({ type: "nip07" }) },
            window: { nostr: { signEvent: vi.fn().mockResolvedValue(signedDeletion) } },
            postHistoryDeletionRequestsRepository: { saveLocalDeletion },
            eventSenderFactory: () => ({ sendEvent: vi.fn().mockResolvedValue({ success: false, error: "relay_rejected" }) }),
            console: createMockConsole(),
        });

        await expect(service.requestDeletion({ post: createRecord(), rxNostr: {} as never }))
            .resolves.toEqual({ success: false, error: "relay_rejected" });
        expect(saveLocalDeletion).not.toHaveBeenCalled();
    });

    it("sendEvent が例外を投げたら post_error でローカル削除は保存しない", async () => {
        const saveLocalDeletion = vi.fn();
        const service = new PostDeletionService({
            authStateStore: { value: createAuthState({ type: "nip07" }) },
            window: { nostr: { signEvent: vi.fn().mockResolvedValue(signedDeletion) } },
            postHistoryDeletionRequestsRepository: { saveLocalDeletion },
            eventSenderFactory: () => ({ sendEvent: vi.fn().mockRejectedValue(new Error("boom")) }),
            console: createMockConsole(),
        });

        await expect(service.requestDeletion({ post: createRecord(), rxNostr: {} as never }))
            .resolves.toEqual({ success: false, error: "post_error" });
        expect(saveLocalDeletion).not.toHaveBeenCalled();
    });

    it("署名中にログアウトしたら送信しない", async () => {
        const authStateStore = { value: createAuthState({ type: "nip07" }) };
        const sendEvent = vi.fn();
        const service = new PostDeletionService({
            authStateStore,
            window: {
                nostr: {
                    signEvent: vi.fn(async () => {
                        authStateStore.value = createAuthState({ isAuthenticated: false, pubkey: "" });
                        return signedDeletion as never;
                    }),
                },
            },
            eventSenderFactory: () => ({ sendEvent }),
            console: createMockConsole(),
        });

        await expect(service.requestDeletion({ post: createRecord(), rxNostr: {} as never }))
            .resolves.toEqual({ success: false, error: "post_error" });
        expect(sendEvent).not.toHaveBeenCalled();
    });

    it("ローカル revision の読み込みに失敗しても payload なしで削除を送る", async () => {
        localRevision.fail = true;
        const secretKey = generateSecretKey();
        const pubkey = getPublicKey(secretKey);
        const payload = finalizeEvent({ kind: 36, content: "body", created_at: 100, tags: [["k", "1"]] }, secretKey);
        const structure = finalizeEvent({
            kind: 1,
            content: "",
            created_at: 101,
            tags: [["content-warning"], ["c", payload.id, "wss://payload.example.com/"]],
        }, secretKey);
        const post = createRecord({ id: structure.id, eventId: structure.id, pubkeyHex: pubkey, rawEvent: structure, tags: structure.tags, content: "" });
        const fetchPayloadFn = vi.fn();
        const sendEvent = vi.fn().mockResolvedValue({ success: true, eventId: "delete-id" });
        const service = new PostDeletionService({
            authStateStore: { value: createAuthState({ pubkey }) },
            keyManager: { getFromStore: () => "test-key", loadFromStorage: () => null, isWindowNostrAvailable: () => false },
            seckeySignerFn: () => ({ signEvent: async (template) => finalizeEvent(template, secretKey) }),
            sensitivePayloadRepository: { getByIds: vi.fn().mockResolvedValue([]) },
            fetchPayloadFn,
            saveSensitivePayloadFn: vi.fn(),
            postHistoryDeletionRequestsRepository: { saveLocalDeletion: vi.fn() },
            writeRelaysStore: { value: ["wss://write.example.com/"] },
            eventSenderFactory: () => ({ sendEvent }),
            console: createMockConsole(),
        });

        const result = await service.requestDeletion({ post, rxNostr: {} as never });

        expect(result.success).toBe(true);
        expect(result.sensitivePayloadOmitted).toBe(true);
        expect(fetchPayloadFn).not.toHaveBeenCalled();
        const targets = sendEvent.mock.calls[0]![0].tags
            .filter((tag: string[]) => tag[0] === "e")
            .map((tag: string[]) => tag[1]);
        expect(targets).toEqual([structure.id]);
    });
});
