import { beforeEach, describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey } from "nostr-tools";
import {
    bumpChannelMetadataSearchRevision,
    bumpPostHistorySearchRevision,
    resetPostHistoryLocalSearchRevisionsForTesting,
} from "../../lib/postHistoryLocalSearchRevision";
import type { ChannelMetadataCache } from "../../lib/storage/channelMetadataRepository";
import type { PostHistoryRecord, SensitivePayloadRecord } from "../../lib/storage/ehagakiDb";
import { PostHistoryLocalSearchService } from "../../lib/postHistoryLocalSearchService";
import type { PostHistorySearchScanChunkOptions } from "../../lib/storage/postHistoryRepository";
import type { NostrEvent } from "../../lib/types";

function createRecord(overrides: Partial<PostHistoryRecord> = {}): PostHistoryRecord {
    return {
        id: overrides.eventId ?? "event-1",
        eventId: "event-1",
        pubkeyHex: "a".repeat(64),
        kind: 1,
        content: "hello world",
        tags: [],
        createdAt: 100,
        postedAt: 200,
        relayHints: ["wss://hint.example.com/"],
        acceptedRelays: ["wss://accepted.example.com/"],
        media: [],
        rawEvent: {},
        updatedAt: 300,
        schemaVersion: 2,
        ...overrides,
    };
}

function createSearchRepository(getChunkItems: (options: { pubkeyHex?: string | null }) => Promise<PostHistoryRecord[]>) {
    return {
        getSearchScanChunk: async ({ pubkeyHex }: PostHistorySearchScanChunkOptions) => ({
            items: await getChunkItems({ pubkeyHex }), nextCursor: null, hasMore: false,
        }),
    };
}

function createChannelMetadata(
    overrides: Partial<ChannelMetadataCache> = {},
): ChannelMetadataCache {
    return {
        channelEventId: "channel-1",
        name: "General",
        about: "Public room",
        picture: null,
        relays: [],
        relayHints: [],
        ...overrides,
    };
}

describe("PostHistoryLocalSearchService", () => {
    beforeEach(() => {
        resetPostHistoryLocalSearchRevisionsForTesting();
    });

    it("publishes growing first-page previews before completion and shares the scan with late listeners and pages", async () => {
        const posts = Array.from({ length: 60 }, (_, index) => createRecord({ eventId: String(index), content: "alpha beta" }));
        let finish!: (chunk: { items: PostHistoryRecord[]; nextCursor: null; hasMore: boolean }) => void;
        const getSearchScanChunk = vi.fn()
            .mockResolvedValueOnce({ items: posts.slice(0, 20), nextCursor: posts[19], hasMore: true })
            .mockImplementationOnce(() => new Promise((resolve) => { finish = resolve; }));
        const service = new PostHistoryLocalSearchService({ getSearchScanChunk }, { getMany: vi.fn() });
        const onProgress = vi.fn();
        const options = { pubkeyHex: "a".repeat(64), query: "alpha beta", page: 1, pageSize: 50 };
        const first = service.searchLocalPosts({ ...options, onProgress });
        await vi.waitFor(() => expect(getSearchScanChunk).toHaveBeenCalledTimes(2));
        expect(onProgress).toHaveBeenCalledWith({ phase: "partial", items: posts.slice(0, 20) });
        const lateProgress = vi.fn();
        const late = service.searchLocalPosts({ ...options, query: " ALPHA   beta ", pageSize: 10, onProgress: lateProgress });
        const second = service.searchLocalPosts({ ...options, page: 2 });
        expect(lateProgress).toHaveBeenCalledWith({ phase: "partial", items: posts.slice(0, 10) });
        finish({ items: posts.slice(20), nextCursor: null, hasMore: false });
        await expect(first).resolves.toEqual({ items: posts.slice(0, 50), total: 60, hasNext: true });
        await expect(second).resolves.toEqual({ items: posts.slice(50), total: 60, hasNext: false });
        await expect(late).resolves.toMatchObject({ total: 60 });
        expect(onProgress.mock.calls.map(([progress]) => progress.items.length)).toEqual([20, 50]);
        await service.searchLocalPosts(options);
        expect(getSearchScanChunk).toHaveBeenCalledTimes(2);
    });

    it.each([0, 49, 50, 51])("keeps final count and paging correct for %i matches", async (count) => {
        const posts = Array.from({ length: count }, (_, index) => createRecord({ eventId: String(index), content: "alpha" }));
        const service = new PostHistoryLocalSearchService(createSearchRepository(vi.fn().mockResolvedValue(posts)), { getMany: vi.fn() });
        const onProgress = vi.fn();
        const result = await service.searchLocalPosts({ pubkeyHex: "a".repeat(64), query: "alpha", page: 1, pageSize: 50, onProgress });
        expect(result).toEqual({ items: posts.slice(0, 50), total: count, hasNext: count > 50 });
        expect(onProgress.mock.calls.map(([progress]) => progress.items.length)).toEqual(count ? [Math.min(count, 50)] : []);
    });

    it.each(["clear", "query", "account"])("stops a superseded scan after the pending batch (%s)", async (reason) => {
        const posts = [createRecord({ content: "alpha" })];
        let finish!: (chunk: { items: PostHistoryRecord[]; nextCursor: PostHistoryRecord; hasMore: boolean }) => void;
        const getSearchScanChunk = vi.fn()
            .mockResolvedValueOnce({ items: posts, nextCursor: posts[0], hasMore: true })
            .mockImplementationOnce(() => new Promise((resolve) => { finish = resolve; }))
            .mockResolvedValue({ items: [], nextCursor: null, hasMore: false });
        const service = new PostHistoryLocalSearchService({ getSearchScanChunk }, { getMany: vi.fn() });
        const onProgress = vi.fn();
        const options = { pubkeyHex: "a".repeat(64), query: "alpha", page: 1, pageSize: 50 };
        const first = service.searchLocalPosts({ ...options, onProgress });
        const cancelled = expect(first).rejects.toMatchObject({ name: "AbortError" });
        await vi.waitFor(() => expect(getSearchScanChunk).toHaveBeenCalledTimes(2));
        if (reason === "clear") service.clearCache();
        else await service.searchLocalPosts({ ...options, ...(reason === "query" ? { query: "beta" } : { pubkeyHex: "b".repeat(64) }) });
        finish({ items: posts, nextCursor: posts[0], hasMore: true });
        await cancelled;
        expect(onProgress).toHaveBeenCalledTimes(1);
        expect(getSearchScanChunk).toHaveBeenCalledTimes(reason === "clear" ? 2 : 3);
    });

    it("resets partial results before a revision retry and refreshes metadata for the new attempt", async () => {
        const pubkeyHex = "a".repeat(64);
        const firstPost = createRecord({ eventId: "old", content: "", channelEventId: "channel-1" });
        const newPost = createRecord({ eventId: "new", content: "", channelEventId: "channel-1" });
        let finish!: (chunk: { items: PostHistoryRecord[]; nextCursor: null; hasMore: boolean }) => void;
        const getSearchScanChunk = vi.fn()
            .mockResolvedValueOnce({ items: [firstPost], nextCursor: firstPost, hasMore: true })
            .mockImplementationOnce(() => new Promise((resolve) => { finish = resolve; }))
            .mockResolvedValueOnce({ items: [newPost], nextCursor: null, hasMore: false });
        const getMany = vi.fn().mockResolvedValue([createChannelMetadata({ name: "alpha" })]);
        const service = new PostHistoryLocalSearchService({ getSearchScanChunk }, { getMany });
        const onProgress = vi.fn();
        const pending = service.searchLocalPosts({ pubkeyHex, query: "alpha", page: 1, pageSize: 50, onProgress });
        await vi.waitFor(() => expect(getSearchScanChunk).toHaveBeenCalledTimes(2));
        bumpChannelMetadataSearchRevision();
        finish({ items: [firstPost], nextCursor: null, hasMore: false });
        await expect(pending).resolves.toEqual({ items: [newPost], total: 1, hasNext: false });
        expect(onProgress.mock.calls.map(([progress]) => [progress.phase, progress.items.map((post: PostHistoryRecord) => post.eventId)]))
            .toEqual([["partial", ["old"]], ["reset", []], ["partial", ["new"]]]);
        expect(getMany).toHaveBeenCalledTimes(2);
    });

    it("reuses channel metadata across batches while preserving metadata-only matches", async () => {
        const first = createRecord({ eventId: "first", content: "", channelEventId: "channel-1" });
        const second = createRecord({ eventId: "second", content: "", channelEventId: "channel-1" });
        const getSearchScanChunk = vi.fn()
            .mockResolvedValueOnce({ items: [first], nextCursor: first, hasMore: true })
            .mockResolvedValueOnce({ items: [second], nextCursor: null, hasMore: false });
        const getMany = vi.fn().mockResolvedValue([createChannelMetadata()]);
        const service = new PostHistoryLocalSearchService({ getSearchScanChunk }, { getMany });
        await expect(service.searchLocalPosts({ pubkeyHex: "a".repeat(64), query: "general public", page: 1, pageSize: 50 }))
            .resolves.toEqual({ items: [first, second], total: 2, hasNext: false });
        expect(getMany).toHaveBeenCalledTimes(1);
    });

    it("propagates a later batch failure after publishing the available results", async () => {
        const post = createRecord({ content: "alpha" });
        const getSearchScanChunk = vi.fn()
            .mockResolvedValueOnce({ items: [post], nextCursor: post, hasMore: true })
            .mockRejectedValueOnce(new Error("scan failed"));
        const onProgress = vi.fn();
        const service = new PostHistoryLocalSearchService({ getSearchScanChunk }, { getMany: vi.fn() });
        await expect(service.searchLocalPosts({ pubkeyHex: "a".repeat(64), query: "alpha", page: 1, pageSize: 50, onProgress }))
            .rejects.toThrow("scan failed");
        expect(onProgress).toHaveBeenCalledWith({ phase: "partial", items: [post] });
    });

    it("pubkey scoped の投稿だけを取得して cached channel metadata も検索対象に含める", async () => {
        const getChunkItems = vi.fn().mockResolvedValue([
            createRecord({
                eventId: "event-1",
                content: "first post",
                channelEventId: "channel-1",
            }),
            createRecord({
                eventId: "event-2",
                content: "second post",
                channelEventId: "channel-2",
            }),
        ]);
        const getMany = vi.fn().mockResolvedValue([
            createChannelMetadata({
                channelEventId: "channel-1",
                name: "General",
                about: "Public room",
            }),
        ]);
        const service = new PostHistoryLocalSearchService(
            createSearchRepository(getChunkItems),
            { getMany },
        );

        const result = await service.searchLocalPosts({
            pubkeyHex: "a".repeat(64),
            query: "general public",
            page: 1,
            pageSize: 50,
        });

        expect(getChunkItems).toHaveBeenCalledWith({ pubkeyHex: "a".repeat(64) });
        expect(getMany).toHaveBeenCalledWith(["channel-1", "channel-2"]);
        expect(result).toEqual({
            items: [
                expect.objectContaining({
                    eventId: "event-1",
                }),
            ],
            total: 1,
            hasNext: false,
        });
    });

    it("content, eventId, kind, tags, media, relay fields を大小文字無視で検索できる", async () => {
        const getChunkItems = vi.fn().mockResolvedValue([
            createRecord({
                eventId: "ABC-123",
                kind: 42,
                content: "Hello World",
                tags: [["t", "Topic"], ["p", "PubKey"]],
                media: [
                    {
                        url: "https://example.com/IMAGE.JPG",
                        alt: "Hero Banner",
                    },
                ],
                relayHints: ["wss://RelayHint.example.com/"],
                acceptedRelays: ["wss://Accepted.example.com/"],
                fetchedRelays: ["wss://Fetched.example.com/"],
            }),
        ]);
        const service = new PostHistoryLocalSearchService(
            createSearchRepository(getChunkItems),
            { getMany: vi.fn().mockResolvedValue([]) },
        );

        await expect(
            service.searchLocalPosts({
                pubkeyHex: "a".repeat(64),
                query: "hello",
                page: 1,
                pageSize: 50,
            }),
        ).resolves.toMatchObject({
            total: 1,
            items: [expect.objectContaining({ eventId: "ABC-123" })],
        });
        await expect(
            service.searchLocalPosts({
                pubkeyHex: "a".repeat(64),
                query: "abc-123",
                page: 1,
                pageSize: 50,
            }),
        ).resolves.toMatchObject({ total: 1 });
        await expect(
            service.searchLocalPosts({
                pubkeyHex: "a".repeat(64),
                query: "42",
                page: 1,
                pageSize: 50,
            }),
        ).resolves.toMatchObject({ total: 1 });
        await expect(
            service.searchLocalPosts({
                pubkeyHex: "a".repeat(64),
                query: "topic",
                page: 1,
                pageSize: 50,
            }),
        ).resolves.toMatchObject({ total: 1 });
        await expect(
            service.searchLocalPosts({
                pubkeyHex: "a".repeat(64),
                query: "hero banner",
                page: 1,
                pageSize: 50,
            }),
        ).resolves.toMatchObject({ total: 1 });
        await expect(
            service.searchLocalPosts({
                pubkeyHex: "a".repeat(64),
                query: "fetched.example.com",
                page: 1,
                pageSize: 50,
            }),
        ).resolves.toMatchObject({ total: 1 });
    });

    it("空白区切り AND で検索し、50 件単位でページングする", async () => {
        const getChunkItems = vi.fn().mockResolvedValue(
            Array.from({ length: 55 }, (_, index) =>
                createRecord({
                    eventId: `event-${index + 1}`,
                    content: `alpha beta ${index + 1}`,
                    postedAt: 10_000 - index,
                }),
            ),
        );
        const service = new PostHistoryLocalSearchService(
            createSearchRepository(getChunkItems),
            { getMany: vi.fn().mockResolvedValue([]) },
        );

        const firstPage = await service.searchLocalPosts({
            pubkeyHex: "a".repeat(64),
            query: " alpha   beta ",
            page: 1,
            pageSize: 50,
        });
        const secondPage = await service.searchLocalPosts({
            pubkeyHex: "a".repeat(64),
            query: "alpha beta",
            page: 2,
            pageSize: 50,
        });

        expect(firstPage.total).toBe(55);
        expect(firstPage.items).toHaveLength(50);
        expect(firstPage.hasNext).toBe(true);
        expect(secondPage.items).toHaveLength(5);
        expect(secondPage.items[0]?.eventId).toBe("event-51");
        expect(secondPage.hasNext).toBe(false);
        expect(getChunkItems).toHaveBeenCalledTimes(1);
    });

    it("同じ revision の近接した page request は全件検索を共有する", async () => {
        let resolvePosts: ((posts: PostHistoryRecord[]) => void) | undefined;
        const getChunkItems = vi.fn().mockImplementation(() => new Promise<PostHistoryRecord[]>((resolve) => {
            resolvePosts = resolve;
        }));
        const getMany = vi.fn().mockResolvedValue([]);
        const service = new PostHistoryLocalSearchService(createSearchRepository(getChunkItems), { getMany });
        const options = {
            pubkeyHex: "a".repeat(64),
            query: "alpha",
            pageSize: 1,
        };

        const firstPage = service.searchLocalPosts({ ...options, page: 1 });
        const secondPage = service.searchLocalPosts({ ...options, page: 2 });
        resolvePosts?.([
            createRecord({ eventId: "event-1", content: "alpha first" }),
            createRecord({ eventId: "event-2", content: "alpha second" }),
        ]);

        await expect(firstPage).resolves.toMatchObject({
            total: 2,
            items: [expect.objectContaining({ eventId: "event-1" })],
        });
        await expect(secondPage).resolves.toMatchObject({
            total: 2,
            items: [expect.objectContaining({ eventId: "event-2" })],
        });
        expect(getChunkItems).toHaveBeenCalledTimes(1);
        expect(getMany).toHaveBeenCalledTimes(0);
    });

    it("投稿または channel metadata revision の変更後は cache を再構築する", async () => {
        const pubkeyHex = "a".repeat(64);
        const getChunkItems = vi.fn().mockResolvedValue([
            createRecord({ content: "alpha" }),
        ]);
        const getMany = vi.fn().mockResolvedValue([]);
        const service = new PostHistoryLocalSearchService(createSearchRepository(getChunkItems), { getMany });
        const options = { pubkeyHex, query: "alpha", page: 1, pageSize: 50 };

        await service.searchLocalPosts(options);
        bumpPostHistorySearchRevision(pubkeyHex);
        await service.searchLocalPosts(options);
        bumpChannelMetadataSearchRevision();
        await service.searchLocalPosts(options);

        expect(getChunkItems).toHaveBeenCalledTimes(3);
    });

    it("clear 後に完了した古い request を resolved cache に復活させない", async () => {
        let resolvePosts: ((posts: PostHistoryRecord[]) => void) | undefined;
        const getChunkItems = vi.fn()
            .mockImplementationOnce(() => new Promise<PostHistoryRecord[]>((resolve) => {
                resolvePosts = resolve;
            }))
            .mockResolvedValueOnce([createRecord({ content: "alpha" })]);
        const service = new PostHistoryLocalSearchService(
            createSearchRepository(getChunkItems),
            { getMany: vi.fn().mockResolvedValue([]) },
        );
        const options = {
            pubkeyHex: "a".repeat(64),
            query: "alpha",
            page: 1,
            pageSize: 50,
        };

        const firstRequest = service.searchLocalPosts(options);
        const cancelled = expect(firstRequest).rejects.toMatchObject({ name: "AbortError" });
        service.clearCache();
        resolvePosts?.([createRecord({ content: "alpha" })]);
        await cancelled;
        await service.searchLocalPosts(options);

        expect(getChunkItems).toHaveBeenCalledTimes(2);
    });

    it("revision が連続して変わっても再構築は最大 2 回で cache しない", async () => {
        const pubkeyHex = "a".repeat(64);
        const getChunkItems = vi.fn().mockImplementation(async () => {
            bumpPostHistorySearchRevision(pubkeyHex);
            return [createRecord({ content: "alpha" })];
        });
        const service = new PostHistoryLocalSearchService(
            createSearchRepository(getChunkItems),
            { getMany: vi.fn().mockResolvedValue([]) },
        );
        const options = { pubkeyHex, query: "alpha", page: 1, pageSize: 50 };

        await expect(service.searchLocalPosts(options)).resolves.toMatchObject({ total: 1 });
        expect(getChunkItems).toHaveBeenCalledTimes(2);
        await service.searchLocalPosts(options);
        expect(getChunkItems).toHaveBeenCalledTimes(4);
    });

    it("retry 2 回目の同一 revision request は active in-flight Promise を共有する", async () => {
        const pubkeyHex = "a".repeat(64);
        let resolveFirstAttempt: ((posts: PostHistoryRecord[]) => void) | undefined;
        let resolveSecondAttempt: ((posts: PostHistoryRecord[]) => void) | undefined;
        const getChunkItems = vi.fn()
            .mockImplementationOnce(() => new Promise<PostHistoryRecord[]>((resolve) => {
                resolveFirstAttempt = resolve;
            }))
            .mockImplementationOnce(() => new Promise<PostHistoryRecord[]>((resolve) => {
                resolveSecondAttempt = resolve;
            }));
        const service = new PostHistoryLocalSearchService(
            createSearchRepository(getChunkItems),
            { getMany: vi.fn().mockResolvedValue([]) },
        );
        const options = { pubkeyHex, query: "alpha", page: 1, pageSize: 50 };

        const firstRequest = service.searchLocalPosts(options);
        bumpPostHistorySearchRevision(pubkeyHex);
        resolveFirstAttempt?.([createRecord({ content: "alpha result" })]);

        await vi.waitFor(() => {
            expect(getChunkItems).toHaveBeenCalledTimes(2);
        });
        const secondRequest = service.searchLocalPosts({
            ...options,
            query: "  ALPHA  ",
        });
        resolveSecondAttempt?.([createRecord({ content: "alpha result" })]);

        await expect(firstRequest).resolves.toMatchObject({
            total: 1,
            items: [expect.objectContaining({ content: "alpha result" })],
        });
        await expect(secondRequest).resolves.toMatchObject({
            total: 1,
            items: [expect.objectContaining({ content: "alpha result" })],
        });
        expect(getChunkItems).toHaveBeenCalledTimes(2);
    });

    it("6 万件を分割検索し、page 移動では再走査しない", async () => {
        const posts = Array.from({ length: 60_000 }, (_, index) => createRecord({
            eventId: String(index), content: 'alpha post', postedAt: 60_000 - index,
        }));
        const getSearchScanChunk = vi.fn(async ({ cursor, limit }: PostHistorySearchScanChunkOptions) => {
            const start = cursor ? Number(cursor.eventId) + 1 : 0;
            const items = posts.slice(start, start + limit);
            const last = items.at(-1);
            return { items, nextCursor: last ?? null, hasMore: start + items.length < posts.length };
        });
        const getMany = vi.fn().mockResolvedValue([]);
        const service = new PostHistoryLocalSearchService({ getSearchScanChunk }, { getMany });
        const options = { pubkeyHex: 'a'.repeat(64), query: 'alpha', pageSize: 50 };
        const first = await service.searchLocalPosts({ ...options, page: 1 });
        const reads = getSearchScanChunk.mock.calls.length;
        const second = await service.searchLocalPosts({ ...options, page: 2 });
        expect(first.total).toBe(60_000);
        expect(first.items).toHaveLength(50);
        expect(second.items[0]?.eventId).toBe('50');
        expect(reads).toBeGreaterThan(1);
        expect(getSearchScanChunk).toHaveBeenCalledTimes(reads);
        expect(getMany).not.toHaveBeenCalled();
    });

    it("空の query または pubkey なしなら検索しない", async () => {
        const getChunkItems = vi.fn();
        const getMany = vi.fn();
        const service = new PostHistoryLocalSearchService(
            createSearchRepository(getChunkItems),
            { getMany },
        );

        await expect(
            service.searchLocalPosts({
                pubkeyHex: null,
                query: "hello",
                page: 1,
                pageSize: 50,
            }),
        ).resolves.toEqual({ items: [], total: 0, hasNext: false });
        await expect(
            service.searchLocalPosts({
                pubkeyHex: "a".repeat(64),
                query: "   ",
                page: 1,
                pageSize: 50,
            }),
        ).resolves.toEqual({ items: [], total: 0, hasNext: false });

        expect(getChunkItems).not.toHaveBeenCalled();
        expect(getMany).not.toHaveBeenCalled();
    });

    it("visibleUntil の有無に関係なく全保存投稿を検索対象にする", async () => {
        const getChunkItems = vi.fn().mockResolvedValue([
            createRecord({ eventId: "event-1", content: "visible post", createdAt: 1000 }),
            createRecord({ eventId: "event-2", content: "imported old post", createdAt: 100 }),
        ]);
        const service = new PostHistoryLocalSearchService(
            createSearchRepository(getChunkItems),
            { getMany: vi.fn().mockResolvedValue([]) },
        );

        const result = await service.searchLocalPosts({
            pubkeyHex: "a".repeat(64),
            query: "old",
            page: 1,
            pageSize: 50,
        });

        expect(result).toMatchObject({
            total: 1,
            items: [expect.objectContaining({ eventId: "event-2" })],
            hasNext: false,
        });
        expect(getChunkItems).toHaveBeenCalledWith({
            pubkeyHex: "a".repeat(64),
        });
    });

    it("pair検証済みpayload本文で検索し、結果には本文を投影しない", async () => {
        const secretKey = generateSecretKey();
        const payload = finalizeEvent({
            kind: 36,
            content: "hidden search phrase",
            created_at: 100,
            tags: [["k", "1"]],
        }, secretKey) as NostrEvent;
        const structure = finalizeEvent({
            kind: 1,
            content: "",
            created_at: 100,
            tags: [["content-warning", "Sensitive"], ["c", payload.id]],
        }, secretKey) as NostrEvent;
        const post = createRecord({
            eventId: structure.id,
            kind: 1,
            content: "",
            tags: structure.tags,
            pubkeyHex: structure.pubkey,
            createdAt: structure.created_at,
            rawEvent: structure,
        });
        const payloadRecord: SensitivePayloadRecord = {
            id: payload.id,
            pubkeyHex: payload.pubkey,
            structureKind: 1,
            rawEvent: payload,
            acceptedRelays: [],
            fetchedRelays: [],
            relayHints: [],
            createdAt: 100,
            updatedAt: 100,
            schemaVersion: 1,
        };
        const getByIds = vi.fn().mockResolvedValue([payloadRecord]);
        const service = new PostHistoryLocalSearchService(
            createSearchRepository(vi.fn().mockResolvedValue([post])),
            { getMany: vi.fn().mockResolvedValue([]) },
            { getByIds },
        );

        const result = await service.searchLocalPosts({
            pubkeyHex: structure.pubkey,
            query: "hidden search phrase",
            page: 1,
            pageSize: 50,
        });

        expect(getByIds).toHaveBeenCalledWith([payload.id]);
        expect(result.items).toHaveLength(1);
        expect(result.items[0]).toMatchObject({
            eventId: structure.id,
            content: "",
            rawEvent: structure,
        });
        expect(JSON.stringify(result.items[0])).not.toContain("hidden search phrase");
    });

    it("未associationのpayload candidateは本文検索へ昇格しない", async () => {
        const secretKey = generateSecretKey();
        const payload = finalizeEvent({
            kind: 36,
            content: "orphan-only phrase",
            created_at: 100,
            tags: [["k", "42"]],
        }, secretKey) as NostrEvent;
        const structure = finalizeEvent({
            kind: 1,
            content: "",
            created_at: 100,
            tags: [["content-warning"], ["c", payload.id]],
        }, secretKey) as NostrEvent;
        const post = createRecord({
            eventId: structure.id,
            kind: 1,
            content: "",
            tags: structure.tags,
            pubkeyHex: structure.pubkey,
            createdAt: structure.created_at,
            rawEvent: structure,
        });
        const unassociatedPayload: SensitivePayloadRecord = {
            id: payload.id,
            pubkeyHex: payload.pubkey,
            structureKind: 42,
            rawEvent: payload,
            acceptedRelays: [],
            fetchedRelays: [],
            relayHints: [],
            createdAt: 100,
            updatedAt: 100,
            schemaVersion: 1,
        };
        const service = new PostHistoryLocalSearchService(
            createSearchRepository(vi.fn().mockResolvedValue([post])),
            { getMany: vi.fn().mockResolvedValue([]) },
            { getByIds: vi.fn().mockResolvedValue([unassociatedPayload]) },
        );

        await expect(service.searchLocalPosts({
            pubkeyHex: structure.pubkey,
            query: "orphan-only phrase",
            page: 1,
            pageSize: 50,
        })).resolves.toMatchObject({ total: 0, items: [] });
    });

    describe("エッジケース", () => {
        const pubkeyHex = "a".repeat(64);

        function createService(posts: PostHistoryRecord[]) {
            const getChunkItems = vi.fn().mockResolvedValue(posts);
            const service = new PostHistoryLocalSearchService(
                createSearchRepository(getChunkItems),
                { getMany: vi.fn().mockResolvedValue([]) },
            );
            return { service, getChunkItems };
        }

        it.each([
            [0, 1],
            [-3, 1],
            [Number.NaN, 1],
            [Number.POSITIVE_INFINITY, 1],
            [2.9, 2],
        ])("page=%s は %s ページ目として扱う", async (inputPage, expectedPage) => {
            const posts = Array.from({ length: 5 }, (_, index) => createRecord({ eventId: `event-${index}`, content: "alpha" }));
            const { service } = createService(posts);

            const result = await service.searchLocalPosts({ pubkeyHex, query: "alpha", page: inputPage, pageSize: 2 });

            expect(result.items.map((post) => post.eventId))
                .toEqual(posts.slice((expectedPage - 1) * 2, expectedPage * 2).map((post) => post.eventId));
            expect(result.total).toBe(5);
        });

        it.each([
            [0, 1],
            [-1, 1],
            [Number.NaN, 50],
        ])("pageSize=%s は %s 件単位として扱う", async (pageSize, expectedPageSize) => {
            const posts = Array.from({ length: 60 }, (_, index) => createRecord({ eventId: `event-${index}`, content: "alpha" }));
            const { service } = createService(posts);

            const result = await service.searchLocalPosts({ pubkeyHex, query: "alpha", page: 1, pageSize });

            expect(result.items).toHaveLength(expectedPageSize);
            expect(result.hasNext).toBe(true);
        });

        it("総数を超えるページは空の結果と正しい総数を返す", async () => {
            const posts = Array.from({ length: 3 }, (_, index) => createRecord({ eventId: `event-${index}`, content: "alpha" }));
            const { service } = createService(posts);

            await expect(service.searchLocalPosts({ pubkeyHex, query: "alpha", page: 3, pageSize: 2 }))
                .resolves.toEqual({ items: [], total: 3, hasNext: false });
        });

        it("2 ページ目以降の request には途中経過を通知しない", async () => {
            const posts = Array.from({ length: 3 }, (_, index) => createRecord({ eventId: `event-${index}`, content: "alpha" }));
            const { service } = createService(posts);
            const onProgress = vi.fn();

            await service.searchLocalPosts({ pubkeyHex, query: "alpha", page: 2, pageSize: 2, onProgress });

            expect(onProgress).not.toHaveBeenCalled();
        });

        it("全角スペース区切りの日本語クエリも AND 条件で検索する", async () => {
            const posts = [
                createRecord({ eventId: "both", content: "今日は晴れ。散歩した" }),
                createRecord({ eventId: "only-weather", content: "今日は晴れ" }),
            ];
            const { service } = createService(posts);

            const result = await service.searchLocalPosts({ pubkeyHex, query: "晴れ　散歩", page: 1, pageSize: 50 });

            expect(result.items.map((post) => post.eventId)).toEqual(["both"]);
        });

        it("正規表現の特殊文字を含むクエリは文字どおりに検索する", async () => {
            const posts = [
                createRecord({ eventId: "literal", content: "price is $1.50 (tax)" }),
                createRecord({ eventId: "other", content: "price is $1550 tax" }),
            ];
            const { service } = createService(posts);

            const result = await service.searchLocalPosts({ pubkeyHex, query: "$1.50 (tax)", page: 1, pageSize: 50 });

            expect(result.items.map((post) => post.eventId)).toEqual(["literal"]);
        });

        it("一致しない場合は 0 件を返し、途中経過も通知しない", async () => {
            const { service } = createService([createRecord({ content: "alpha" })]);
            const onProgress = vi.fn();

            await expect(service.searchLocalPosts({ pubkeyHex, query: "zzz", page: 1, pageSize: 50, onProgress }))
                .resolves.toEqual({ items: [], total: 0, hasNext: false });
            expect(onProgress).not.toHaveBeenCalled();
        });

        it("hasMore が true でも nextCursor がなければ走査を終える", async () => {
            const getSearchScanChunk = vi.fn().mockResolvedValue({
                items: [createRecord({ content: "alpha" })],
                nextCursor: null,
                hasMore: true,
            });
            const service = new PostHistoryLocalSearchService({ getSearchScanChunk }, { getMany: vi.fn() });

            await expect(service.searchLocalPosts({ pubkeyHex, query: "alpha", page: 1, pageSize: 50 }))
                .resolves.toMatchObject({ total: 1 });
            expect(getSearchScanChunk).toHaveBeenCalledTimes(1);
        });

        it("空のチャンクが続いても次の cursor で走査を進めて後続の一致を返す", async () => {
            const match = createRecord({ eventId: "later", content: "alpha" });
            const getSearchScanChunk = vi.fn()
                .mockResolvedValueOnce({ items: [], nextCursor: { postedAt: 1, createdAt: 1, eventId: "x" }, hasMore: true })
                .mockResolvedValueOnce({ items: [match], nextCursor: null, hasMore: false });
            const service = new PostHistoryLocalSearchService({ getSearchScanChunk }, { getMany: vi.fn() });

            await expect(service.searchLocalPosts({ pubkeyHex, query: "alpha", page: 1, pageSize: 50 }))
                .resolves.toEqual({ items: [match], total: 1, hasNext: false });
            expect(getSearchScanChunk.mock.calls[1]?.[0]).toMatchObject({ cursor: { eventId: "x" } });
        });

        it("公開鍵を切り替えると、その公開鍵の投稿だけを検索し直す", async () => {
            const otherPubkeyHex = "b".repeat(64);
            const getChunkItems = vi.fn(async ({ pubkeyHex: owner }: { pubkeyHex?: string | null }) => [
                createRecord({ eventId: `post-${owner?.[0]}`, pubkeyHex: owner ?? "", content: "alpha" }),
            ]);
            const service = new PostHistoryLocalSearchService(
                createSearchRepository(getChunkItems),
                { getMany: vi.fn().mockResolvedValue([]) },
            );

            const first = await service.searchLocalPosts({ pubkeyHex, query: "alpha", page: 1, pageSize: 50 });
            const second = await service.searchLocalPosts({ pubkeyHex: otherPubkeyHex, query: "alpha", page: 1, pageSize: 50 });

            expect(first.items.map((post) => post.eventId)).toEqual(["post-a"]);
            expect(second.items.map((post) => post.eventId)).toEqual(["post-b"]);
        });

        it("別の公開鍵の revision 変更では現在の公開鍵の結果を作り直さない", async () => {
            const { service, getChunkItems } = createService([createRecord({ content: "alpha" })]);
            const options = { pubkeyHex, query: "alpha", page: 1, pageSize: 50 };

            await service.searchLocalPosts(options);
            bumpPostHistorySearchRevision("b".repeat(64));
            await service.searchLocalPosts(options);

            expect(getChunkItems).toHaveBeenCalledTimes(1);
        });

        it("走査が失敗した後の再検索では失敗結果を cache せずに走査し直す", async () => {
            const getChunkItems = vi.fn()
                .mockRejectedValueOnce(new Error("db failed"))
                .mockResolvedValueOnce([createRecord({ content: "alpha" })]);
            const service = new PostHistoryLocalSearchService(
                createSearchRepository(getChunkItems),
                { getMany: vi.fn().mockResolvedValue([]) },
            );
            const options = { pubkeyHex, query: "alpha", page: 1, pageSize: 50 };

            await expect(service.searchLocalPosts(options)).rejects.toThrow("db failed");
            await expect(service.searchLocalPosts(options)).resolves.toMatchObject({ total: 1 });
            expect(getChunkItems).toHaveBeenCalledTimes(2);
        });

        it("途中経過の通知処理が失敗したら検索を失敗として返し、結果を cache しない", async () => {
            const { service, getChunkItems } = createService([createRecord({ content: "alpha" })]);
            const options = { pubkeyHex, query: "alpha", page: 1, pageSize: 50 };

            await expect(service.searchLocalPosts({
                ...options,
                onProgress: () => { throw new Error("render failed"); },
            })).rejects.toThrow("render failed");
            await expect(service.searchLocalPosts(options)).resolves.toMatchObject({ total: 1 });
            expect(getChunkItems).toHaveBeenCalledTimes(2);
        });
    });

    describe("最適化の回帰テスト", () => {
        const pubkeyHex = "a".repeat(64);

        it("絞り込みクエリと直近履歴の再検索は再走査や外部参照取得を行わずにキャッシュから返す", async () => {
            const posts = [
                createRecord({ eventId: "both", content: "alpha beta" }),
                createRecord({ eventId: "alpha-only", content: "alpha gamma" }),
                createRecord({ eventId: "other", content: "delta" }),
            ];
            const getChunkItems = vi.fn().mockResolvedValue(posts);
            const getMany = vi.fn().mockResolvedValue([]);
            const service = new PostHistoryLocalSearchService(
                createSearchRepository(getChunkItems),
                { getMany },
            );

            await expect(service.searchLocalPosts({ pubkeyHex, query: "alp", page: 1, pageSize: 50 }))
                .resolves.toMatchObject({ total: 2 });
            expect(getChunkItems).toHaveBeenCalledTimes(1);

            const narrowed = await service.searchLocalPosts({ pubkeyHex, query: "alpha", page: 1, pageSize: 50 });
            expect(narrowed.items.map((post) => post.eventId)).toEqual(["both", "alpha-only"]);

            const narrowedMore = await service.searchLocalPosts({ pubkeyHex, query: "alpha beta", page: 1, pageSize: 50 });
            expect(narrowedMore.items.map((post) => post.eventId)).toEqual(["both"]);

            const recalled = await service.searchLocalPosts({ pubkeyHex, query: "alp", page: 1, pageSize: 50 });
            expect(recalled.items.map((post) => post.eventId)).toEqual(["both", "alpha-only"]);

            expect(getChunkItems).toHaveBeenCalledTimes(1);
            expect(getMany).not.toHaveBeenCalled();
        });

        it("0件結果からの絞り込みは走査せずに 0 件を返す", async () => {
            const getChunkItems = vi.fn().mockResolvedValue([createRecord({ content: "alpha" })]);
            const service = new PostHistoryLocalSearchService(
                createSearchRepository(getChunkItems),
                { getMany: vi.fn().mockResolvedValue([]) },
            );

            await expect(service.searchLocalPosts({ pubkeyHex, query: "zzz", page: 1, pageSize: 50 }))
                .resolves.toEqual({ items: [], total: 0, hasNext: false });
            await expect(service.searchLocalPosts({ pubkeyHex, query: "zzzx", page: 1, pageSize: 50 }))
                .resolves.toEqual({ items: [], total: 0, hasNext: false });

            expect(getChunkItems).toHaveBeenCalledTimes(1);
        });

        it("revision 変更または clearCache 後は絞り込みキャッシュを使わず再走査する", async () => {
            const getChunkItems = vi.fn().mockResolvedValue([
                createRecord({ eventId: "1", content: "alpha beta" }),
            ]);
            const service = new PostHistoryLocalSearchService(
                createSearchRepository(getChunkItems),
                { getMany: vi.fn().mockResolvedValue([]) },
            );

            await service.searchLocalPosts({ pubkeyHex, query: "alpha", page: 1, pageSize: 50 });
            bumpPostHistorySearchRevision(pubkeyHex);
            await service.searchLocalPosts({ pubkeyHex, query: "alpha beta", page: 1, pageSize: 50 });
            expect(getChunkItems).toHaveBeenCalledTimes(2);

            bumpChannelMetadataSearchRevision();
            await service.searchLocalPosts({ pubkeyHex, query: "alpha beta gamma", page: 1, pageSize: 50 });
            expect(getChunkItems).toHaveBeenCalledTimes(3);

            service.clearCache();
            await service.searchLocalPosts({ pubkeyHex, query: "alpha beta gamma delta", page: 1, pageSize: 50 });
            expect(getChunkItems).toHaveBeenCalledTimes(4);
        });

        it("sensitive payload の絞り込み結果でも本文をレコードへ露出しない", async () => {
            const secretKey = generateSecretKey();
            const payload = finalizeEvent({
                kind: 36,
                content: "secret phrase narrowing",
                created_at: 100,
                tags: [["k", "1"]],
            }, secretKey) as NostrEvent;
            const structure = finalizeEvent({
                kind: 1,
                content: "",
                created_at: 100,
                tags: [["content-warning", "Sensitive"], ["c", payload.id]],
            }, secretKey) as NostrEvent;
            const post = createRecord({
                eventId: structure.id,
                kind: 1,
                content: "",
                tags: structure.tags,
                pubkeyHex: structure.pubkey,
                createdAt: structure.created_at,
                rawEvent: structure,
            });
            const payloadRecord: SensitivePayloadRecord = {
                id: payload.id,
                pubkeyHex: payload.pubkey,
                structureKind: 1,
                rawEvent: payload,
                acceptedRelays: [],
                fetchedRelays: [],
                relayHints: [],
                createdAt: 100,
                updatedAt: 100,
                schemaVersion: 1,
            };
            const getByIds = vi.fn().mockResolvedValue([payloadRecord]);
            const getChunkItems = vi.fn().mockResolvedValue([post]);
            const service = new PostHistoryLocalSearchService(
                createSearchRepository(getChunkItems),
                { getMany: vi.fn().mockResolvedValue([]) },
                { getByIds },
            );

            await expect(service.searchLocalPosts({
                pubkeyHex: structure.pubkey,
                query: "secret phrase",
                page: 1,
                pageSize: 50,
            })).resolves.toMatchObject({ total: 1 });

            const narrowed = await service.searchLocalPosts({
                pubkeyHex: structure.pubkey,
                query: "secret phrase narrowing",
                page: 1,
                pageSize: 50,
            });

            expect(narrowed.total).toBe(1);
            expect(getChunkItems).toHaveBeenCalledTimes(1);
            expect(getByIds).toHaveBeenCalledTimes(1);
            expect(JSON.stringify(narrowed.items[0])).not.toContain("secret phrase");
        });

        it("1 ページ目の onProgress あり初回チャンクだけ小さい limit を使い、後続と通常検索は 2000 を使う", async () => {
            const getSearchScanChunk = vi.fn()
                .mockResolvedValueOnce({
                    items: [createRecord({ eventId: "1", content: "alpha" })],
                    nextCursor: { postedAt: 200, createdAt: 100, eventId: "1" },
                    hasMore: true,
                })
                .mockResolvedValueOnce({
                    items: [createRecord({ eventId: "2", content: "alpha" })],
                    nextCursor: null,
                    hasMore: false,
                })
                .mockResolvedValueOnce({
                    items: [createRecord({ eventId: "3", content: "beta" })],
                    nextCursor: null,
                    hasMore: false,
                });
            const service = new PostHistoryLocalSearchService(
                { getSearchScanChunk },
                { getMany: vi.fn().mockResolvedValue([]) },
            );

            await service.searchLocalPosts({
                pubkeyHex,
                query: "alpha",
                page: 1,
                pageSize: 50,
                onProgress: vi.fn(),
            });
            await service.searchLocalPosts({
                pubkeyHex,
                query: "beta",
                page: 1,
                pageSize: 50,
            });

            expect(getSearchScanChunk.mock.calls.map(([opts]) => opts.limit)).toEqual([250, 2000, 2000]);
        });

        it("非同期 onProgress の完了を待たずに次チャンクの走査を開始し、完了前に失敗を検証する", async () => {
            let resolveProgress!: () => void;
            let resolveSecondChunk!: (chunk: { items: PostHistoryRecord[]; nextCursor: null; hasMore: boolean }) => void;
            let rejectProgress!: (error: Error) => void;
            const post1 = createRecord({ eventId: "1", content: "alpha" });
            const post2 = createRecord({ eventId: "2", content: "alpha" });
            const getSearchScanChunk = vi.fn()
                .mockResolvedValueOnce({
                    items: [post1],
                    nextCursor: { postedAt: 200, createdAt: 100, eventId: "1" },
                    hasMore: true,
                })
                .mockImplementationOnce(() => new Promise((resolve) => {
                    resolveSecondChunk = resolve;
                }));
            const service = new PostHistoryLocalSearchService(
                { getSearchScanChunk },
                { getMany: vi.fn().mockResolvedValue([]) },
            );

            const onProgress = vi.fn()
                .mockImplementationOnce(() => new Promise<void>((resolve) => {
                    resolveProgress = resolve;
                }))
                .mockResolvedValue(undefined);
            const pending = service.searchLocalPosts({
                pubkeyHex,
                query: "alpha",
                page: 1,
                pageSize: 50,
                onProgress,
            });

            await vi.waitFor(() => expect(getSearchScanChunk).toHaveBeenCalledTimes(2));
            expect(onProgress).toHaveBeenCalledTimes(1);
            resolveProgress();
            resolveSecondChunk({
                items: [post2],
                nextCursor: null,
                hasMore: false,
            });
            await expect(pending).resolves.toMatchObject({ total: 2 });

            service.clearCache();
            const getSearchScanChunkFail = vi.fn().mockResolvedValue({
                items: [post1],
                nextCursor: null,
                hasMore: false,
            });
            const failService = new PostHistoryLocalSearchService(
                { getSearchScanChunk: getSearchScanChunkFail },
                { getMany: vi.fn().mockResolvedValue([]) },
            );
            const failingProgress = vi.fn(() => new Promise<void>((_resolve, reject) => {
                rejectProgress = reject;
            }));
            const failingSearch = failService.searchLocalPosts({
                pubkeyHex,
                query: "alpha",
                page: 1,
                pageSize: 50,
                onProgress: failingProgress,
            });
            await vi.waitFor(() => expect(failingProgress).toHaveBeenCalledTimes(1));
            rejectProgress(new Error("async render failed"));
            await expect(failingSearch).rejects.toThrow("async render failed");
            await expect(failService.searchLocalPosts({
                pubkeyHex,
                query: "alpha",
                page: 1,
                pageSize: 50,
            })).resolves.toMatchObject({ total: 1 });
            expect(getSearchScanChunkFail).toHaveBeenCalledTimes(2);
        });

        it("複数フィールドにまたがる AND 検索と channel/sensitive 並列取得で一致判定が崩れない", async () => {
            const secretKey = generateSecretKey();
            const channelId = "c".repeat(64);
            const payload = finalizeEvent({
                kind: 36,
                content: "hidden-token",
                created_at: 100,
                tags: [["k", "42"]],
            }, secretKey) as NostrEvent;
            const structure = finalizeEvent({
                kind: 42,
                content: "",
                created_at: 100,
                tags: [["content-warning", "cw"], ["c", payload.id], ["e", channelId, "wss://ch.example/", "root"], ["t", "TagVal"]],
            }, secretKey) as NostrEvent;
            const post = createRecord({
                eventId: structure.id,
                kind: 42,
                content: "",
                tags: structure.tags,
                pubkeyHex: structure.pubkey,
                createdAt: structure.created_at,
                channelEventId: channelId,
                media: [{ url: "https://cdn.example.com/pic.png", alt: "AltDesc" }],
                relayHints: ["wss://Hint.Example.com/"],
                rawEvent: structure,
            });
            let getByIdsStarted = false;
            let getManyStarted = false;
            const getByIds = vi.fn(async () => {
                getByIdsStarted = true;
                return [{
                    id: payload.id,
                    pubkeyHex: payload.pubkey,
                    structureKind: 42,
                    rawEvent: payload,
                    acceptedRelays: [],
                    fetchedRelays: [],
                    relayHints: [],
                    createdAt: 100,
                    updatedAt: 100,
                    schemaVersion: 1,
                } satisfies SensitivePayloadRecord];
            });
            const getMany = vi.fn(async () => {
                getManyStarted = true;
                expect(getByIdsStarted).toBe(true);
                return [createChannelMetadata({ channelEventId: channelId, name: "RoomName", about: "RoomAbout" })];
            });
            const service = new PostHistoryLocalSearchService(
                createSearchRepository(vi.fn().mockResolvedValue([post])),
                { getMany },
                { getByIds },
            );

            const result = await service.searchLocalPosts({
                pubkeyHex: structure.pubkey,
                query: "hidden-token roomname tagval altdesc hint.example.com 42",
                page: 1,
                pageSize: 50,
            });

            expect(getByIdsStarted && getManyStarted).toBe(true);
            expect(result.items.map((item) => item.eventId)).toEqual([structure.id]);
        });
    });
});
