import { beforeEach, describe, expect, it, vi } from "vitest";
import type { NostrEvent } from "../../lib/types";
import { createEvent as createBaseEvent } from "../postHistoryEventTestUtils";

const rxNostrMock = vi.hoisted(() => ({
    emittedFilters: [] as any[],
    use: vi.fn(),
}));

const rxReqMock = vi.hoisted(() => ({
    emit: vi.fn((filter: any) => {
        rxNostrMock.emittedFilters.push(filter);
    }),
    over: vi.fn(),
}));

vi.mock("rx-nostr", () => ({
    createRxBackwardReq: vi.fn(() => rxReqMock),
}));
vi.mock("../../lib/postHistoryRawEventVerification", () => ({
    RAW_EVENT_VERIFICATION_RULE_VERSION: 1,
    attestFullyVerifiedPostHistoryRawEvent: (event: unknown) => ({ event, attestation: {} }),
    isCurrentPostHistoryRawEventAttestation: () => true,
    usePostHistoryRelayEvents: (rxNostr: { use: Function }, rxReq: unknown, options: unknown) =>
        rxNostr.use(rxReq, options),
}));

import { PostHistoryDeletionFetchService } from "../../lib/postHistoryDeletionFetchService";

function createEvent(overrides: Partial<NostrEvent> = {}): NostrEvent {
    return createBaseEvent({
        content: "reply",
        ...overrides,
    });
}

describe("PostHistoryDeletionFetchService", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        rxNostrMock.emittedFilters = [];
    });

    it("reply候補をpubkeyごとにgroup化し、kind:5 / authors / #e を指定する", async () => {
        const service = new PostHistoryDeletionFetchService({
            now: () => 2000,
            setTimeoutFn: (() => 1) as any,
            clearTimeoutFn: vi.fn(),
        });
        const deletionEvent = createEvent({
            id: "9".repeat(64),
            pubkey: "a".repeat(64),
            kind: 5,
            tags: [["e", "1".repeat(64)]],
            created_at: 1_700_000_010,
        });
        rxNostrMock.use.mockReturnValue({
            subscribe: ({ next, complete }: Record<string, any>) => {
                next({ event: deletionEvent, from: "wss://relay.example.com" });
                queueMicrotask(complete);
                return { unsubscribe: vi.fn() };
            },
        });

        const task = service.fetchDeletionRequests(rxNostrMock as any, {
            targets: [
                { event: createEvent({ id: "1".repeat(64), pubkey: "a".repeat(64) }) },
                { event: createEvent({ id: "2".repeat(64), pubkey: "a".repeat(64) }) },
                { event: createEvent({ id: "3".repeat(64), pubkey: "b".repeat(64) }) },
            ],
            relayHints: ["wss://hint.example.com"],
            relayConfig: null,
        });

        await expect(task.promise).resolves.toMatchObject({
            fetchedAt: 2000,
            events: [
                {
                    event: deletionEvent,
                    relayUrls: ["wss://relay.example.com/"],
                },
            ],
        });
        expect(rxNostrMock.use).toHaveBeenCalledWith(rxReqMock, {
            on: { relays: ["wss://hint.example.com/"] },
        });
        expect(rxNostrMock.emittedFilters).toEqual([
            {
                kinds: [5],
                authors: ["a".repeat(64)],
                "#e": ["1".repeat(64), "2".repeat(64)],
            },
            {
                kinds: [5],
                authors: ["b".repeat(64)],
                "#e": ["3".repeat(64)],
            },
        ]);
        expect(rxReqMock.over).toHaveBeenCalled();
    });

    it("50人を超えるとまとめて問い合わせ、他人のイベントへの kind:5 は採用しない", async () => {
        const service = new PostHistoryDeletionFetchService({
            setTimeoutFn: (() => 1) as any,
            clearTimeoutFn: vi.fn(),
        });
        const hex = (index: number) => (index + 1).toString(16).padStart(64, "0");
        const targets = Array.from({ length: 1327 }, (_, index) => ({
            event: createEvent({ id: hex(index + 5000), pubkey: hex(index), kind: 7 }),
        }));
        const own = createEvent({ id: "8".repeat(64), pubkey: hex(3), kind: 5, tags: [["e", hex(5003)]] });
        const foreign = createEvent({ id: "9".repeat(64), pubkey: hex(3), kind: 5, tags: [["e", hex(5004)]] });
        rxNostrMock.use.mockReturnValue({
            subscribe: ({ next, complete }: Record<string, any>) => {
                next({ event: own, from: "wss://relay.example.com" });
                next({ event: foreign, from: "wss://relay.example.com" });
                queueMicrotask(complete);
                return { unsubscribe: vi.fn() };
            },
        });

        const result = await service.fetchDeletionRequests(rxNostrMock as any, {
            targets, relayHints: ["wss://hint.example.com"], relayConfig: null,
        }).promise;

        expect(result.events.map(({ event }) => event.id)).toEqual([own.id]);
        expect(rxNostrMock.emittedFilters).toHaveLength(27);
        expect(rxNostrMock.emittedFilters.flatMap((filter) => filter.authors)).toEqual(targets.map(({ event }) => event.pubkey));
        expect(rxNostrMock.emittedFilters.flatMap((filter) => filter["#e"])).toEqual(targets.map(({ event }) => event.id));
        expect(Math.max(...rxNostrMock.emittedFilters.map((filter) => filter.authors.length))).toBe(50);
    });
});
