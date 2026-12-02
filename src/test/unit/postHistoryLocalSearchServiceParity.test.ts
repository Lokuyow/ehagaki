import { beforeEach, describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey } from "nostr-tools";
import { resetPostHistoryLocalSearchRevisionsForTesting } from "../../lib/postHistoryLocalSearchRevision";
import { PostHistoryLocalSearchService } from "../../lib/postHistoryLocalSearchService";
import { buildRepostEvent, createRepostTargetSnapshot, getRepostReference } from "../../lib/postRepostUtils";
import type { PostHistoryRecord, SensitivePayloadRecord } from "../../lib/storage/ehagakiDb";
import type { PostHistorySearchScanChunkOptions } from "../../lib/storage/postHistoryRepository";
import type { NostrEvent } from "../../lib/types";

/*
 * The full scan matches fields one by one (matchesPost), while narrowing a
 * cached parent query uses a joined search text (buildSearchText). These tests
 * pin both paths to the same result for every searchable field.
 */

const CHANNEL_ID = "c".repeat(64);

function createRecord(overrides: Partial<PostHistoryRecord> = {}): PostHistoryRecord {
    return {
        id: overrides.eventId ?? "event-1",
        eventId: "event-1",
        pubkeyHex: "a".repeat(64),
        kind: 1,
        content: "",
        tags: [],
        createdAt: 100,
        postedAt: 200,
        relayHints: [],
        acceptedRelays: [],
        media: [],
        rawEvent: {},
        updatedAt: 300,
        schemaVersion: 2,
        ...overrides,
    };
}

function createFixture() {
    const secretKey = generateSecretKey();
    const payload = finalizeEvent({
        kind: 36,
        content: "Hidden-Token alpha",
        created_at: 100,
        tags: [["k", "1"]],
    }, secretKey) as NostrEvent;
    const structure = finalizeEvent({
        kind: 1,
        content: "",
        created_at: 100,
        tags: [["content-warning", "cw"], ["c", payload.id]],
    }, secretKey) as NostrEvent;
    const pubkeyHex = structure.pubkey;
    const sensitivePost = createRecord({
        eventId: structure.id,
        pubkeyHex,
        tags: structure.tags,
        createdAt: structure.created_at,
        rawEvent: structure,
    });

    const target = finalizeEvent({
        kind: 1,
        content: "RepostedText alpha https://cdn.example.com/Target.png",
        created_at: 90,
        tags: [["t", "TargetTag"]],
    }, generateSecretKey()) as NostrEvent;
    const outer = finalizeEvent(
        buildRepostEvent(target, pubkeyHex, "wss://relay.example.com/", 150),
        secretKey,
    ) as NostrEvent;
    const reference = getRepostReference(outer);
    const repostTarget = createRepostTargetSnapshot(target, [], reference);
    expect(repostTarget).not.toBeNull();
    const repostPost = createRecord({
        eventId: outer.id,
        pubkeyHex,
        kind: outer.kind,
        tags: outer.tags,
        createdAt: outer.created_at,
        rawEvent: outer,
        repostTarget: repostTarget!,
    });

    const posts: PostHistoryRecord[] = [
        createRecord({ eventId: "evt-content", pubkeyHex, content: "Alpha Beta" }),
        createRecord({ eventId: "evt-tags", pubkeyHex, kind: 1, tags: [["t", "TagVal"], ["client", "Alpha"]] }),
        createRecord({
            eventId: "evt-media",
            pubkeyHex,
            media: [{ url: "https://cdn.example.com/Pic.png", alt: "AltDesc alpha" }],
        }),
        createRecord({ eventId: "evt-channel", pubkeyHex, content: "alpha", channelEventId: CHANNEL_ID }),
        createRecord({
            eventId: "evt-relays",
            pubkeyHex,
            content: "alpha",
            relayHints: ["wss://Hint.Example.com/"],
            acceptedRelays: ["wss://Accepted.Example.com/"],
            fetchedRelays: ["wss://Fetched.Example.com/"],
        }),
        sensitivePost,
        repostPost,
    ];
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
    return { pubkeyHex, posts, payloadRecord, target };
}

function createService(fixture: ReturnType<typeof createFixture>) {
    const getSearchScanChunk = vi.fn(async (_options: PostHistorySearchScanChunkOptions) => ({
        items: fixture.posts,
        nextCursor: null,
        hasMore: false,
    }));
    const service = new PostHistoryLocalSearchService(
        { getSearchScanChunk },
        {
            getMany: vi.fn(async () => [{
                channelEventId: CHANNEL_ID,
                name: "RoomName",
                about: "RoomAbout",
                picture: null,
                relays: [],
                relayHints: [],
            }]),
        },
        { getByIds: vi.fn(async () => [fixture.payloadRecord]) },
    );
    return { service, getSearchScanChunk };
}

async function searchIds(
    service: PostHistoryLocalSearchService,
    pubkeyHex: string,
    query: string,
): Promise<string[]> {
    const result = await service.searchLocalPosts({ pubkeyHex, query, page: 1, pageSize: 50 });
    return result.items.map((post) => post.eventId);
}

describe("PostHistoryLocalSearchService の全走査とキャッシュ絞り込みの一致", () => {
    beforeEach(() => {
        resetPostHistoryLocalSearchRevisionsForTesting();
    });

    // Each child token targets one searchable field; "alpha" and "example"
    // match several posts so the parent results contain more than the answer.
    const fieldTokens = [
        "beta",
        "evt-tags",
        "tagval",
        "pic.png",
        "altdesc",
        CHANNEL_ID.slice(0, 12),
        "roomname",
        "roomabout",
        "hint.example",
        "accepted.example",
        "fetched.example",
        "hidden-token",
        "repostedtext",
        "targettag",
        "target.png",
        "missing-token",
    ];

    it.each(["alpha", "example", "e"])("親クエリ %s から各フィールドへ絞り込んでも全走査と同じ結果になる", async (parent) => {
        const fixture = createFixture();

        for (const token of fieldTokens) {
            const child = `${parent} ${token}`;
            const fresh = createService(fixture);
            const expected = await searchIds(fresh.service, fixture.pubkeyHex, child);

            const warm = createService(fixture);
            await searchIds(warm.service, fixture.pubkeyHex, parent);
            const scansAfterParent = warm.getSearchScanChunk.mock.calls.length;
            const actual = await searchIds(warm.service, fixture.pubkeyHex, child);

            expect(actual, child).toEqual(expected);
            expect(warm.getSearchScanChunk.mock.calls.length, child).toBe(scansAfterParent);
        }
    });

    it("親トークンを延長した絞り込みでも全走査と同じ結果になる", async () => {
        const fixture = createFixture();
        const pairs: Array<[string, string]> = [
            ["pic", "pic.png"],
            ["room", "roomabout"],
            ["hidden", "hidden-token"],
            ["target", "target.png"],
            ["fetched", "fetched.example.com"],
        ];

        for (const [parent, child] of pairs) {
            const expected = await searchIds(createService(fixture).service, fixture.pubkeyHex, child);
            const warm = createService(fixture);
            await searchIds(warm.service, fixture.pubkeyHex, parent);
            const scansAfterParent = warm.getSearchScanChunk.mock.calls.length;

            expect(await searchIds(warm.service, fixture.pubkeyHex, child), child).toEqual(expected);
            expect(expected.length, child).toBeGreaterThan(0);
            expect(warm.getSearchScanChunk.mock.calls.length, child).toBe(scansAfterParent);
        }
    });

    it("全走査の一致判定は各フィールドの想定どおりの投稿を返す", async () => {
        const fixture = createFixture();
        const { service } = createService(fixture);
        const ids = (query: string) => searchIds(service, fixture.pubkeyHex, query);

        expect(await ids("roomname")).toEqual(["evt-channel"]);
        expect(await ids("fetched.example")).toEqual(["evt-relays"]);
        expect(await ids("hidden-token")).toEqual([fixture.posts[5]!.eventId]);
        expect(await ids("target.png")).toEqual([fixture.posts[6]!.eventId]);
        expect(await ids(fixture.target.id.slice(0, 16))).toEqual([fixture.posts[6]!.eventId]);
    });
});
