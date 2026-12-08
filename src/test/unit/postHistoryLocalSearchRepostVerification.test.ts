import { beforeEach, describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey, verifyEvent } from "nostr-tools";
import {
    bumpPostHistorySearchRevision,
    resetPostHistoryLocalSearchRevisionsForTesting,
} from "../../lib/postHistoryLocalSearchRevision";
import { PostHistoryLocalSearchService } from "../../lib/postHistoryLocalSearchService";
import { buildRepostEvent } from "../../lib/postRepostUtils";
import { RAW_EVENT_VERIFICATION_RULE_VERSION } from "../../lib/rawEventVerificationState";
import type { ChannelMetadataCache } from "../../lib/storage/channelMetadataRepository";
import type { PostHistoryRecord, SensitivePayloadRecord } from "../../lib/storage/ehagakiDb";
import type {
    PostHistorySearchScanChunkOptions,
    PostHistoryTimelineCursor,
} from "../../lib/storage/postHistoryRepository";
import type { NostrEvent } from "../../lib/types";

/*
 * Issue #664: repost targets are verified (SHA-256 + Schnorr) while searching.
 * These tests pin the security boundary that any lazy-verification change must
 * keep: an unverified, tampered or mismatched target is never searchable and
 * never drives sensitive payload or channel metadata lookups.
 */

vi.mock("nostr-tools", async (importOriginal) => {
    const actual = await importOriginal<typeof import("nostr-tools")>();
    return { ...actual, verifyEvent: vi.fn(actual.verifyEvent) };
});

const verifyEventSpy = vi.mocked(verifyEvent);
const RELAY = "wss://relay.example.com/";
const CHANNEL_ID = "b".repeat(64);

const outerKey = generateSecretKey();
const targetKey = generateSecretKey();
const otherKey = generateSecretKey();

function sign(key: Uint8Array, kind: number, content: string, tags: string[][] = [], createdAt = 100): NostrEvent {
    return finalizeEvent({ kind, content, created_at: createdAt, tags }, key) as NostrEvent;
}

function toRecord(outer: NostrEvent, overrides: Partial<PostHistoryRecord> = {}): PostHistoryRecord {
    return {
        id: outer.id,
        eventId: outer.id,
        pubkeyHex: outer.pubkey,
        kind: outer.kind,
        content: outer.content,
        tags: outer.tags,
        createdAt: outer.created_at,
        postedAt: outer.created_at * 1000,
        relayHints: [],
        acceptedRelays: [],
        media: [],
        rawEvent: outer,
        updatedAt: 0,
        schemaVersion: 2,
        ...overrides,
    };
}

/** A repost record whose stored target is `storedTarget`, signed or not. */
function repostRecord(
    referencedTarget: NostrEvent,
    storedTarget: unknown,
    options: { createdAt?: number; outerTags?: string[][]; record?: Partial<PostHistoryRecord> } = {},
): PostHistoryRecord {
    const template = buildRepostEvent(referencedTarget, "", RELAY, options.createdAt ?? 150);
    const outer = sign(outerKey, template.kind, "", options.outerTags ?? template.tags, template.created_at);
    return toRecord(outer, {
        repostTarget: {
            rawEvent: storedTarget as NostrEvent,
            rawEventVerification: { status: "valid", ruleVersion: RAW_EVENT_VERIFICATION_RULE_VERSION },
            relayHints: [],
        },
        ...options.record,
    });
}

/**
 * Mimics getSearchScanChunk: every call returns freshly hydrated copies, so no
 * object-identity verification cache survives between scans.
 */
function createHydratingRepository(posts: readonly PostHistoryRecord[]) {
    const getSearchScanChunk = vi.fn(async (options: PostHistorySearchScanChunkOptions) => {
        const start = options.cursor ? options.cursor.createdAt : 0;
        const end = Math.min(posts.length, start + (options.limit ?? 2_000));
        const nextCursor: PostHistoryTimelineCursor | null = end < posts.length
            ? { postedAt: 0, createdAt: end, eventId: "cursor" }
            : null;
        return {
            items: structuredClone(posts.slice(start, end)) as PostHistoryRecord[],
            nextCursor,
            hasMore: end < posts.length,
        };
    });
    return { getSearchScanChunk };
}

function createService(
    posts: readonly PostHistoryRecord[],
    options: {
        channels?: ChannelMetadataCache[];
        payloads?: SensitivePayloadRecord[];
    } = {},
) {
    const repository = createHydratingRepository(posts);
    const getMany = vi.fn(async (ids: string[]) =>
        (options.channels ?? []).filter((channel) => ids.includes(channel.channelEventId)));
    const getByIds = vi.fn(async (ids: string[]) =>
        (options.payloads ?? []).filter((payload) => ids.includes(payload.id)));
    const service = new PostHistoryLocalSearchService(repository, { getMany }, { getByIds });
    const search = async (query: string, pageSize = 50) =>
        (await service.searchLocalPosts({ pubkeyHex: outerPubkey(), query, page: 1, pageSize }))
            .items.map((post) => post.eventId);
    return { service, search, getMany, getByIds, getSearchScanChunk: repository.getSearchScanChunk };
}

const outerPubkeyHex = getPublicKey(outerKey);

function outerPubkey(): string {
    return outerPubkeyHex;
}

function payloadRecord(payload: NostrEvent): SensitivePayloadRecord {
    return {
        id: payload.id,
        pubkeyHex: payload.pubkey,
        structureKind: 1,
        rawEvent: payload,
        acceptedRelays: [],
        fetchedRelays: [],
        relayHints: [],
        createdAt: payload.created_at,
        updatedAt: payload.created_at,
        schemaVersion: 1,
    };
}

const channelMetadata: ChannelMetadataCache = {
    channelEventId: CHANNEL_ID,
    name: "RoomOnlyName",
    about: "RoomOnlyAbout",
    picture: null,
    relays: [],
    relayHints: [],
};

describe("投稿履歴ローカル検索のリポスト対象検証境界 (#664)", () => {
    beforeEach(() => {
        resetPostHistoryLocalSearchRevisionsForTesting();
        verifyEventSpy.mockClear();
    });

    describe("検証できない対象はどのフィールドでもヒットしない", () => {
        const target = sign(targetKey, 1, "TargetOnlyToken https://cdn.example.com/TargetPic.png", [["t", "TargetOnlyTag"]]);
        const substitute = sign(targetKey, 1, "TargetOnlyToken substitute", [["t", "TargetOnlyTag"]]);
        const foreignSig = sign(otherKey, 1, "other").sig;

        const variants: Array<[string, () => PostHistoryRecord]> = [
            ["本文を改ざんした対象", () => repostRecord(target, { ...target, content: `${target.content} TamperedOnly` })],
            ["タグを改ざんした対象", () => repostRecord(target, { ...target, tags: [["t", "TamperedOnlyTag"]] })],
            ["署名を差し替えた対象", () => repostRecord(target, { ...target, sig: foreignSig })],
            ["参照 e タグと ID が異なる正規署名イベント", () => repostRecord(target, substitute)],
            ["参照 p タグと作者が異なる対象", () => repostRecord(target, target, {
                outerTags: [["e", target.id, RELAY], ["p", sign(otherKey, 1, "").pubkey]],
            })],
            ["kind 6 が kind 1 以外を指す対象", () => {
                const channelMessage = sign(targetKey, 42, "TargetOnlyToken channel", [["t", "TargetOnlyTag"]]);
                return repostRecord(target, channelMessage, {
                    outerTags: [["e", channelMessage.id, RELAY], ["p", channelMessage.pubkey]],
                });
            }],
            ["e タグのない outer", () => repostRecord(target, target, { outerTags: [["p", target.pubkey]] })],
            ["rawEvent が null", () => repostRecord(target, null)],
            ["rawEvent が空オブジェクト", () => repostRecord(target, {})],
            ["rawEvent が文字列", () => repostRecord(target, JSON.stringify(target))],
        ];

        it.each(variants)("%s", async (_label, createPost) => {
            const post = createPost();
            const { search } = createService([post]);

            expect(await search("targetonlytoken")).toEqual([]);
            expect(await search("targetonlytag")).toEqual([]);
            expect(await search("tamperedonly")).toEqual([]);
            expect(await search("targetpic.png")).toEqual([]);
            // Target ids and authors are hidden unless the outer's own tags carry them.
            const outerTagText = post.tags.flat().join(" ");
            for (const hidden of [target.id, target.pubkey, substitute.id]) {
                if (!outerTagText.includes(hidden)) {
                    expect(await search(hidden.slice(0, 20))).toEqual([]);
                }
            }
            // The outer's own fields stay searchable.
            expect(await search(post.eventId.slice(0, 20))).toEqual([post.eventId]);
        });

        it("検証済みの同じ対象は本文・ID・作者・タグ・メディアで1件ヒットする", async () => {
            const post = repostRecord(target, target);
            const { search } = createService([post]);

            for (const query of [
                "targetonlytoken",
                "targetonlytag",
                "targetpic.png",
                target.id.slice(0, 20),
                target.pubkey.slice(0, 20),
            ]) {
                expect(await search(query), query).toEqual([post.eventId]);
            }
        });

        it("リポスト outer 自身の content は検索対象にならない", async () => {
            const template = buildRepostEvent(target, "", RELAY, 150);
            const outer = sign(outerKey, template.kind, "OuterContentOnly", template.tags, 150);
            const post = toRecord(outer, {
                repostTarget: {
                    rawEvent: target,
                    rawEventVerification: { status: "valid", ruleVersion: RAW_EVENT_VERIFICATION_RULE_VERSION },
                    relayHints: [],
                },
            });
            const { search } = createService([post]);
            expect(await search("outercontentonly")).toEqual([]);
            expect(await search("targetonlytoken")).toEqual([post.eventId]);
        });

        it("repostTarget を持たないリポストは outer のフィールドだけで検索される", async () => {
            const template = buildRepostEvent(target, "", RELAY, 150);
            const outer = sign(outerKey, template.kind, "", template.tags, 150);
            const post = toRecord(outer, { relayHints: ["wss://outer-hint.example.com/"] });
            const { search, getMany, getByIds } = createService([post]);

            expect(await search("targetonlytoken")).toEqual([]);
            expect(await search("outer-hint")).toEqual([post.eventId]);
            // The e tag of the outer is a plain tag value and stays searchable.
            expect(await search(target.id.slice(0, 20))).toEqual([post.eventId]);
            expect(getMany).not.toHaveBeenCalled();
            expect(getByIds).not.toHaveBeenCalled();
        });
    });

    describe("未検証対象に基づく付帯データ参照を行わない", () => {
        function createSensitiveFixture() {
            const payload = sign(targetKey, 36, "PayloadOnlyBody", [["k", "1"]]);
            const structure = sign(targetKey, 1, "", [["content-warning", "cw"], ["c", payload.id]]);
            return { payload, structure };
        }

        it("署名済み sensitive structure を対象とするリポストは payload 本文で検索でき、本文を結果へ露出しない", async () => {
            const { payload, structure } = createSensitiveFixture();
            const post = repostRecord(structure, structure);
            const { search, service, getByIds } = createService([post], { payloads: [payloadRecord(payload)] });

            expect(await search("payloadonlybody")).toEqual([post.eventId]);
            expect(getByIds).toHaveBeenCalledWith([payload.id]);
            const result = await service.searchLocalPosts({
                pubkeyHex: outerPubkey(), query: "payloadonlybody", page: 1, pageSize: 50,
            });
            expect(JSON.stringify(result.items)).not.toContain("PayloadOnlyBody");
        });

        it("署名が無効な sensitive structure では payload を取得せず本文でもヒットしない", async () => {
            const { payload, structure } = createSensitiveFixture();
            const tampered = { ...structure, sig: sign(otherKey, 1, "x").sig };
            const post = repostRecord(structure, tampered);
            const { search, getByIds } = createService([post], { payloads: [payloadRecord(payload)] });

            expect(await search("payloadonlybody")).toEqual([]);
            expect(await search(post.eventId.slice(0, 20))).toEqual([post.eventId]);
            expect(getByIds).not.toHaveBeenCalled();
        });

        it("参照 ID と一致しない正規署名 structure では payload を取得しない", async () => {
            const { payload, structure } = createSensitiveFixture();
            const substitute = sign(targetKey, 1, "", [["content-warning", "other"], ["c", payload.id]], 101);
            const post = repostRecord(structure, substitute);
            const { search, getByIds } = createService([post], { payloads: [payloadRecord(payload)] });

            expect(await search("payloadonlybody")).toEqual([]);
            expect(getByIds).not.toHaveBeenCalled();
        });

        function createChannelPost(stored: (target: NostrEvent) => unknown) {
            const target = sign(targetKey, 42, "channel message", [["e", CHANNEL_ID, "wss://channel.example.com/", "root"]]);
            return repostRecord(target, stored(target));
        }

        it("署名済み kind 42 対象のチャンネル ID とメタデータで検索できる", async () => {
            const post = createChannelPost((target) => target);
            const { search, getMany } = createService([post], { channels: [channelMetadata] });

            expect(await search("roomonlyname")).toEqual([post.eventId]);
            expect(await search("roomonlyabout")).toEqual([post.eventId]);
            expect(await search(CHANNEL_ID.slice(0, 20))).toEqual([post.eventId]);
            expect(getMany).toHaveBeenCalledWith([CHANNEL_ID]);
        });

        it("改ざんされた kind 42 対象ではチャンネルメタデータを取得せずヒットもしない", async () => {
            const post = createChannelPost((target) => ({ ...target, content: "tampered channel message" }));
            const { search, getMany } = createService([post], { channels: [channelMetadata] });

            expect(await search("roomonlyname")).toEqual([]);
            expect(await search("roomonlyabout")).toEqual([]);
            expect(await search(CHANNEL_ID.slice(0, 20))).toEqual([]);
            expect(getMany).not.toHaveBeenCalled();
        });
    });

    describe("AND 検索・絞り込みキャッシュとの組み合わせ", () => {
        const target = sign(targetKey, 1, "TargetAndToken");

        function createPosts() {
            const verified = repostRecord(target, target, {
                createdAt: 160,
                record: { relayHints: ["wss://shared-hint.example.com/"] },
            });
            const tampered = repostRecord(target, { ...target, content: "TargetAndToken TamperedAnd" }, {
                createdAt: 150,
                record: { relayHints: ["wss://shared-hint.example.com/"] },
            });
            return { verified, tampered };
        }

        it("outer フィールドと未検証対象フィールドにまたがる AND 条件は成立しない", async () => {
            const { verified, tampered } = createPosts();
            const { search } = createService([verified, tampered]);

            expect(await search("shared-hint targetandtoken")).toEqual([verified.eventId]);
            expect(await search("shared-hint tamperedand")).toEqual([]);
            expect(await search("shared-hint")).toEqual([verified.eventId, tampered.eventId]);
        });

        it.each([
            "targetandtoken",
            "tamperedand",
            "no-such-token",
        ])("親クエリ shared-hint から %s への絞り込みは全走査と一致する", async (token) => {
            const { verified, tampered } = createPosts();
            const child = `shared-hint ${token}`;
            const expected = await createService([verified, tampered]).search(child);

            const warm = createService([verified, tampered]);
            await warm.search("shared-hint");
            const scans = warm.getSearchScanChunk.mock.calls.length;
            expect(await warm.search(child)).toEqual(expected);
            expect(warm.getSearchScanChunk.mock.calls.length).toBe(scans);
            expect(expected).not.toContain(tampered.eventId);
        });
    });

    describe("新規ハイドレートされたレコードでの再検索", () => {
        it("revision 変更・clearCache 後の再走査でも同じ結果を返し、レコードを書き換えない", async () => {
            const target = sign(targetKey, 1, "RescanToken");
            const verified = repostRecord(target, target, { createdAt: 160 });
            const tampered = repostRecord(target, { ...target, content: "RescanToken tampered" }, { createdAt: 150 });
            const { search, service, getSearchScanChunk } = createService([verified, tampered]);
            const snapshot = structuredClone([verified, tampered]);

            expect(await search("rescantoken")).toEqual([verified.eventId]);
            bumpPostHistorySearchRevision(outerPubkey());
            expect(await search("rescantoken")).toEqual([verified.eventId]);
            service.clearCache();
            expect(await search("rescantoken")).toEqual([verified.eventId]);
            expect(getSearchScanChunk).toHaveBeenCalledTimes(3);

            const result = await service.searchLocalPosts({
                pubkeyHex: outerPubkey(), query: "rescantoken", page: 1, pageSize: 50,
            });
            expect(result.items[0]!.content).toBe("");
            expect(structuredClone([verified, tampered])).toEqual(snapshot);
        });
    });

    describe("多数のリポストを含む履歴", () => {
        const REPOST_COUNT = 210;

        function createManyReposts() {
            const posts: PostHistoryRecord[] = [];
            for (let i = 0; i < REPOST_COUNT; i += 1) {
                const content = i === 37 ? "UniqueNeedle among reposts" : `ordinary repost ${i}`;
                const target = sign(targetKey, 1, content, [], 1_000 + i);
                posts.push(repostRecord(target, target, { createdAt: 10_000 - i }));
            }
            // One tampered target carrying the same needle must stay hidden.
            const genuine = sign(targetKey, 1, "ordinary repost tampered", [], 999);
            posts.push(repostRecord(genuine, { ...genuine, content: "UniqueNeedle tampered" }, { createdAt: 1 }));
            return posts;
        }

        it("チャンク境界をまたいでも一致する検証済みリポストだけを返し、0件クエリは 0 件を返す", async () => {
            const posts = createManyReposts();
            const { service, search } = createService(posts);

            expect(await search("uniqueneedle")).toEqual([posts[37]!.eventId]);
            expect(await search("no-such-token-anywhere")).toEqual([]);

            // A first-page progress search scans with a small first chunk.
            const progress = vi.fn();
            service.clearCache();
            const result = await service.searchLocalPosts({
                pubkeyHex: outerPubkey(), query: "ordinary", page: 1, pageSize: 50, onProgress: progress,
            });
            // Every verified target except the needle (index 37) contains "ordinary".
            expect(result.total).toBe(REPOST_COUNT - 1);
            expect(result.items.map((post) => post.eventId)).not.toContain(posts[REPOST_COUNT]!.eventId);
        });

        it("1回の走査で行う署名検証はリポスト件数を超えない", async () => {
            const posts = createManyReposts();
            const { search } = createService(posts);

            verifyEventSpy.mockClear();
            await search("uniqueneedle");
            expect(verifyEventSpy.mock.calls.length).toBeLessThanOrEqual(posts.length);

            verifyEventSpy.mockClear();
            await search("no-such-token-anywhere");
            expect(verifyEventSpy.mock.calls.length).toBeLessThanOrEqual(posts.length);
        });

        // Step 2 targets from #664: verify only candidates that can still match.
        it("1件のみヒットする検索では verifyEvent の呼び出しが 1 回になる", async () => {
            const posts = createManyReposts();
            const { search } = createService(posts);

            verifyEventSpy.mockClear();
            expect(await search("uniqueneedle")).toEqual([posts[37]!.eventId]);
            expect(verifyEventSpy).toHaveBeenCalledTimes(1);
        });

        it("0件ヒットの検索では verifyEvent を呼び出さない", async () => {
            const posts = createManyReposts();
            const { search } = createService(posts);

            verifyEventSpy.mockClear();
            expect(await search("no-such-token-anywhere")).toEqual([]);
            expect(verifyEventSpy).not.toHaveBeenCalled();
        });
    });

    describe("遅延検証の境界とキャッシュ整合性", () => {
        it("参照 ID・作者・kind が不一致な対象は本文が一致しても verifyEvent を呼ばずに除外する", async () => {
            const target = sign(targetKey, 1, "CandidateTargetText");
            const substitute = sign(targetKey, 1, "CandidateTargetText substitute", [], 101);
            const mismatchedKind = sign(targetKey, 42, "CandidateTargetText channel");
            const posts = [
                repostRecord(target, substitute),
                repostRecord(target, target, {
                    outerTags: [["e", target.id, RELAY], ["p", sign(otherKey, 1, "").pubkey]],
                }),
                repostRecord(target, mismatchedKind, {
                    outerTags: [["e", mismatchedKind.id, RELAY], ["p", mismatchedKind.pubkey]],
                }),
            ];
            const { search } = createService(posts);

            verifyEventSpy.mockClear();
            expect(await search("candidatetargettext")).toEqual([]);
            expect(verifyEventSpy).not.toHaveBeenCalled();
        });

        it("outer のみ一致した親クエリから sensitive payload / channel metadata の絞り込み検索を行っても全走査と一致する", async () => {
            const payload = sign(targetKey, 36, "LazyPayloadBody", [["k", "1"]]);
            const structure = sign(targetKey, 1, "", [["content-warning", "cw"], ["c", payload.id]]);
            const validSensitive = repostRecord(structure, structure, {
                createdAt: 200,
                record: { relayHints: ["wss://shared-hint.example.com/"] },
            });
            const tamperedSensitive = repostRecord(
                structure,
                { ...structure, sig: sign(otherKey, 1, "x").sig },
                {
                    createdAt: 190,
                    record: { relayHints: ["wss://shared-hint.example.com/"] },
                },
            );

            const channelTarget = sign(targetKey, 42, "channel body", [["e", CHANNEL_ID, "wss://channel.example.com/", "root"]]);
            const validChannel = repostRecord(channelTarget, channelTarget, {
                createdAt: 180,
                record: { relayHints: ["wss://shared-hint.example.com/"] },
            });
            const tamperedChannel = repostRecord(
                channelTarget,
                { ...channelTarget, content: "tampered channel body" },
                {
                    createdAt: 170,
                    record: { relayHints: ["wss://shared-hint.example.com/"] },
                },
            );

            const allPosts = [validSensitive, tamperedSensitive, validChannel, tamperedChannel];
            const options = { channels: [channelMetadata], payloads: [payloadRecord(payload)] };

            const warm = createService(allPosts, options);
            expect(await warm.search("shared-hint")).toEqual(allPosts.map((post) => post.eventId));
            const scansAfterParent = warm.getSearchScanChunk.mock.calls.length;

            expect(await warm.search("shared-hint lazypayloadbody")).toEqual([validSensitive.eventId]);
            expect(await warm.search("shared-hint roomonlyname")).toEqual([validChannel.eventId]);
            expect(warm.getSearchScanChunk.mock.calls.length).toBe(scansAfterParent);
            expect(warm.getByIds).toHaveBeenCalledTimes(1);
            expect(warm.getByIds).toHaveBeenCalledWith([payload.id]);
            expect(warm.getMany).toHaveBeenCalledTimes(1);
            expect(warm.getMany).toHaveBeenCalledWith([CHANNEL_ID]);
        });

        it("同一リビジョンでキャッシュ済みの kind 42 チャンネルメタデータでは非一致クエリ時に verifyEvent を呼ばない", async () => {
            const channelTarget = sign(targetKey, 42, "channel body", [["e", CHANNEL_ID, "wss://channel.example.com/", "root"]]);
            const post = repostRecord(channelTarget, channelTarget);
            const { search, getMany } = createService([post], { channels: [channelMetadata] });

            // Warm the channel metadata cache on the first scan.
            expect(await search("roomonlyname")).toEqual([post.eventId]);
            expect(getMany).toHaveBeenCalledTimes(1);

            verifyEventSpy.mockClear();
            expect(await search("no-such-channel-token")).toEqual([]);
            expect(verifyEventSpy).not.toHaveBeenCalled();
            expect(getMany).toHaveBeenCalledTimes(1);
        });

        it("検索テキストのキャッシュ上限を超えた後、outer だけで一致するリポストは対象を検証せずに返す", async () => {
            // Over 5,000 earlier matches drop the cached search texts, so later
            // chunks no longer need verified targets for outer-only matches.
            const pubkeyHex = outerPubkey();
            const plainPosts: PostHistoryRecord[] = Array.from({ length: 6_000 }, (_, i) => ({
                id: `plain-${i}`,
                eventId: `plain-${i}`,
                pubkeyHex,
                kind: 1,
                content: "plain",
                tags: [],
                createdAt: 20_000 - i,
                postedAt: (20_000 - i) * 1000,
                relayHints: ["wss://shared-hint.example.com/"],
                acceptedRelays: [],
                media: [],
                rawEvent: {},
                updatedAt: 0,
                schemaVersion: 2,
            }));
            const target = sign(targetKey, 1, "LateTargetToken");
            const record = { relayHints: ["wss://shared-hint.example.com/"] };
            const verified = repostRecord(target, target, { createdAt: 2, record });
            const tampered = repostRecord(target, { ...target, content: "LateTargetToken tampered" }, {
                createdAt: 1,
                record,
            });
            const { service } = createService([...plainPosts, verified, tampered]);
            verifyEventSpy.mockClear();
            const outerOnly = await service.searchLocalPosts({
                pubkeyHex, query: "shared-hint", page: 121, pageSize: 50,
            });
            expect(outerOnly.total).toBe(6_002);
            expect(outerOnly.items.map((post) => post.eventId)).toEqual([verified.eventId, tampered.eventId]);
            expect(verifyEventSpy).not.toHaveBeenCalled();

            service.clearCache();
            verifyEventSpy.mockClear();
            const targetToken = await service.searchLocalPosts({
                pubkeyHex, query: "shared-hint latetargettoken", page: 1, pageSize: 50,
            });
            expect(targetToken.items.map((post) => post.eventId)).toEqual([verified.eventId]);
            expect(verifyEventSpy).toHaveBeenCalledTimes(1);
        });
    });
});
