import { finalizeEvent, generateSecretKey } from "nostr-tools";
import { Observable, of } from "rxjs";
import { describe, expect, it, vi } from "vitest";
import type { PostHistoryRecord } from "../../lib/storage/ehagakiDb";
import {
    PostBroadcastService,
    resolveBroadcastEvent,
    type PostBroadcastServiceDeps,
} from "../../lib/postBroadcastService";
import { createMockConsole } from "../helpers";

function createRecord(
    overrides: Partial<PostHistoryRecord> = {},
): PostHistoryRecord {
    const rawEvent = {
        id: "e".repeat(64),
        pubkey: "b".repeat(64),
        created_at: 100,
        kind: 1,
        tags: [],
        content: "hello",
        sig: "s".repeat(128),
    };

    return {
        id: "event-1",
        eventId: rawEvent.id,
        pubkeyHex: rawEvent.pubkey,
        kind: rawEvent.kind,
        content: rawEvent.content,
        tags: rawEvent.tags,
        createdAt: rawEvent.created_at * 1000,
        postedAt: rawEvent.created_at * 1000,
        relayHints: ["wss://hint.example.com/"],
        acceptedRelays: ["wss://accepted.example.com/"],
        fetchedRelays: [],
        media: [],
        rawEvent,
        updatedAt: 300,
        schemaVersion: 2,
        ...overrides,
    };
}

function createService(
    writeRelays: string[],
    overrides: Partial<PostBroadcastServiceDeps> = {},
) {
    return new PostBroadcastService({
        writeRelaysStore: { value: writeRelays },
        ...overrides,
    });
}

function createObservable(packets: any[] = []) {
    return {
        subscribe(observer: any) {
            packets.forEach((packet) => observer.next(packet));
            observer.complete();
            return { unsubscribe: vi.fn() };
        },
    };
}

function createErrorObservable(error: unknown) {
    return {
        subscribe(observer: any) {
            observer.error(error);
            return { unsubscribe: vi.fn() };
        },
    };
}

describe("postBroadcastService helpers", () => {
    it("保存済み rawEvent から署名済みイベントを取り出す", () => {
        const post = createRecord();

        expect(resolveBroadcastEvent(post)).toEqual(post.rawEvent);
    });

    it("署名済みイベントの必須フィールドがない場合は null を返す", () => {
        expect(
            resolveBroadcastEvent(
                createRecord({ rawEvent: { id: "e".repeat(64) } }),
            ),
        ).toBeNull();
    });
});

describe("PostBroadcastService", () => {
    it("投稿者に関係なく自身の write relay に raw event をブロードキャストする", async () => {
        const post = createRecord({ pubkeyHex: "b".repeat(64) });
        const send = vi.fn().mockReturnValue(createObservable([
            {
                from: "wss://write.example.com/",
                ok: true,
                done: true,
                eventId: "e".repeat(64),
            },
            {
                from: "wss://second.example.com/",
                ok: true,
                done: true,
                eventId: "e".repeat(64),
            },
        ]));
        const service = createService(
            [
                "wss://write.example.com/",
                "wss://write.example.com/",
                "wss://second.example.com/",
            ],
            { console: createMockConsole() },
        );

        const result = await service.broadcast({
            post,
            rxNostr: { send } as any,
        });

        expect(result.deliverySettled ? await result.deliverySettled : result).toEqual({
            success: true,
            eventId: "e".repeat(64),
            acceptedRelays: [
                "wss://write.example.com/",
                "wss://second.example.com/",
            ],
        });
        expect(send).toHaveBeenCalledWith(post.rawEvent, {
            completeOn: "all-ok",
            signer: expect.objectContaining({
                signEvent: expect.any(Function),
            }),
            on: {
                relays: [
                    "wss://write.example.com/",
                    "wss://second.example.com/",
                ],
            },
        });
    });

    it("OK が返らないリレーはタイムアウトとして扱う", async () => {
        const post = createRecord();
        const send = vi.fn().mockReturnValue(createObservable());
        const service = createService(["wss://write.example.com/"]);

        const result = await service.broadcast({
            post,
            rxNostr: { send } as any,
        });

        expect(result.deliverySettled ? await result.deliverySettled : result).toEqual({
            success: false,
            error: "post_timeout",
            acceptedRelays: [],
            timedOutRelays: ["wss://write.example.com/"],
        });
    });

    it("send observable が error を返した場合は失敗にする", async () => {
        const send = vi.fn().mockReturnValue(
            createErrorObservable(new Error("network failed")),
        );
        const service = createService(["wss://write.example.com/"], {
            console: createMockConsole(),
        });

        const result = await service.broadcast({
            post: createRecord(),
            rxNostr: { send } as any,
        });

        expect(result.deliverySettled ? await result.deliverySettled : result).toEqual({
            success: false,
            error: "post_network_error",
            acceptedRelays: [],
        });
    });

    it("write relay がない場合は送信しない", async () => {
        const send = vi.fn();
        const service = createService([]);

        const result = await service.broadcast({
            post: createRecord(),
            rxNostr: { send } as any,
        });

        expect(result.deliverySettled ? await result.deliverySettled : result).toEqual({
            success: false,
            error: "no_write_relays",
        });
        expect(send).not.toHaveBeenCalled();
    });

    it("rawEvent が署名済みイベントでない場合は送信しない", async () => {
        const send = vi.fn();
        const service = createService(["wss://write.example.com/"]);

        const result = await service.broadcast({
            post: createRecord({ rawEvent: null }),
            rxNostr: { send } as any,
        });

        expect(result.deliverySettled ? await result.deliverySettled : result).toEqual({
            success: false,
            error: "invalid_event",
        });
        expect(send).not.toHaveBeenCalled();
    });
});

describe("broadcasting a profile (kind 0)", () => {
    const key = generateSecretKey();
    const profile = (created_at: number, secret = key) => finalizeEvent({ kind: 0, created_at, tags: [], content: "{}" }, secret);
    const record = (event: ReturnType<typeof profile>) =>
        createRecord({ rawEvent: event, eventId: event.id, pubkeyHex: event.pubkey, kind: 0 });
    async function broadcast(event: ReturnType<typeof profile>, source: Observable<any>) {
        const send = vi.fn((_event: any, _options?: unknown) => createObservable([{ from: "wss://write.example.com/", ok: true, done: true, eventId: event.id }]));
        const use = vi.fn(() => source);
        const result = await createService(["wss://write.example.com/"], { console: createMockConsole() })
            .broadcast({ post: record(event), rxNostr: { send, use } as any });
        return { result, sent: send.mock.calls[0]?.[0] };
    }

    it("リレーに新しい版があれば、そちらを送る", async () => {
        const old = profile(100);
        const latest = profile(200);
        const stranger = profile(300, generateSecretKey());
        const { sent } = await broadcast(old, of(...[old, latest, stranger].map((event) => ({ event, from: "wss://write.example.com/" }))));
        expect(sent.id).toBe(latest.id);
    });

    it("手元の版が最新なら、そのまま送る", async () => {
        const latest = profile(200);
        const { sent } = await broadcast(latest, of({ event: profile(100), from: "wss://write.example.com/" }));
        expect(sent.id).toBe(latest.id);
    });

    it("最新版か確認できなければ送らない", async () => {
        const { result, sent } = await broadcast(profile(100), new Observable((observer) => observer.error(new Error("offline"))));
        expect(result).toEqual({ success: false, error: "latest_profile_unconfirmed" });
        expect(sent).toBeUndefined();
    });
});
