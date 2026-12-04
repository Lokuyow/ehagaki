import { describe, expect, it } from "vitest";

import {
    isSamePostHistoryRecord,
    reconcilePostHistoryRecords,
} from "../../lib/postHistoryRecordReconciliation";
import type { PostHistoryRecord } from "../../lib/storage/ehagakiDb";
import type { NostrEvent } from "../../lib/types";

const PUBKEY = "a".repeat(64);

function signedEvent(id: string, overrides: Partial<NostrEvent> = {}): NostrEvent {
    return {
        id,
        pubkey: PUBKEY,
        kind: 1,
        content: `content-${id}`,
        tags: [["t", "tag"]],
        created_at: 1_700_000_000,
        sig: "c".repeat(128),
        ...overrides,
    };
}

function createRecord(seed: string, overrides: Partial<PostHistoryRecord> = {}): PostHistoryRecord {
    const eventId = seed.repeat(64).slice(0, 64);
    return {
        id: eventId,
        eventId,
        pubkeyHex: PUBKEY,
        kind: 1,
        content: `content-${eventId}`,
        tags: [["t", "tag"]],
        createdAt: 1_700_000_000,
        postedAt: 1_700_000_000_000,
        relayHints: ["wss://hint.example"],
        acceptedRelays: ["wss://accepted.example"],
        fetchedRelays: ["wss://fetched.example"],
        media: [{
            url: "https://media.example/a.png",
            mimeType: "image/png",
            alt: "alt",
            blurhash: "LKO2?U%2Tw=w]~RBVZRi};RPxuwH",
            dim: "10x10",
            size: 100,
            uploadProtocol: "blossom",
        }],
        rawEvent: signedEvent(eventId),
        repostTarget: {
            rawEvent: signedEvent("e".repeat(64)),
            rawEventVerification: { status: "valid", ruleVersion: 1 },
            relayHints: ["wss://target.example"],
        },
        rawEventVerification: { status: "valid", ruleVersion: 1 },
        fetchedAt: 10,
        lastSeenAt: 11,
        channelEventId: "f".repeat(64),
        channelRelayHints: ["wss://channel.example"],
        deletedAt: undefined,
        deletionEventId: undefined,
        updatedAt: 12,
        schemaVersion: 2,
        ...overrides,
    };
}

/** A deep copy, as a fresh IndexedDB read would return. */
function reread(record: PostHistoryRecord): PostHistoryRecord {
    return structuredClone(record);
}

describe("isSamePostHistoryRecord", () => {
    it("IndexedDB から読み直しただけの同じ内容は同一とみなす", () => {
        const record = createRecord("1");
        expect(isSamePostHistoryRecord(record, reread(record))).toBe(true);
    });

    const changes: Array<[string, (record: PostHistoryRecord) => PostHistoryRecord]> = [
        ["content", (r) => ({ ...r, content: "edited" })],
        ["tags の値", (r) => ({ ...r, tags: [["t", "other"]] })],
        ["tags の行数", (r) => ({ ...r, tags: [...r.tags, ["p", PUBKEY]] })],
        ["postedAt", (r) => ({ ...r, postedAt: r.postedAt + 1 })],
        ["updatedAt", (r) => ({ ...r, updatedAt: r.updatedAt + 1 })],
        ["deletedAt", (r) => ({ ...r, deletedAt: 99 })],
        ["deletionEventId", (r) => ({ ...r, deletionEventId: "d".repeat(64) })],
        ["acceptedRelays", (r) => ({ ...r, acceptedRelays: [] })],
        ["fetchedRelays の有無", (r) => ({ ...r, fetchedRelays: undefined })],
        ["channelRelayHints", (r) => ({ ...r, channelRelayHints: ["wss://other.example"] })],
        ["media の alt", (r) => ({ ...r, media: [{ ...r.media[0], alt: "changed" }] })],
        ["media の件数", (r) => ({ ...r, media: [] })],
        ["rawEventVerification", (r) => ({ ...r, rawEventVerification: { status: "invalid", ruleVersion: 1 } })],
        ["rawEvent の sig", (r) => ({ ...r, rawEvent: signedEvent(r.eventId, { sig: "0".repeat(128) }) })],
        ["repostTarget の有無", (r) => ({ ...r, repostTarget: undefined })],
        ["repostTarget の relayHints", (r) => ({
            ...r,
            repostTarget: { ...r.repostTarget!, relayHints: [] },
        })],
        ["repostTarget の rawEvent", (r) => ({
            ...r,
            repostTarget: {
                ...r.repostTarget!,
                rawEvent: signedEvent("9".repeat(64)),
            },
        })],
    ];

    it.each(changes)("%s が変わったら別の内容とみなす", (_label, change) => {
        const record = createRecord("2");
        expect(isSamePostHistoryRecord(record, change(reread(record)))).toBe(false);
    });

    it("署名済みでない rawEvent は空同士だけを同一とみなす", () => {
        const empty = createRecord("3", { rawEvent: {} });
        expect(isSamePostHistoryRecord(empty, reread(empty))).toBe(true);

        const unsigned = createRecord("4", { rawEvent: { note: "x" } });
        expect(isSamePostHistoryRecord(unsigned, reread(unsigned))).toBe(false);

        const absent = createRecord("5", { rawEvent: null });
        expect(isSamePostHistoryRecord(absent, reread(absent))).toBe(true);
    });
});

describe("reconcilePostHistoryRecords", () => {
    it("内容と順序が同じなら前の配列そのものを返す", () => {
        const previous = [createRecord("1"), createRecord("2")];
        expect(reconcilePostHistoryRecords(previous, previous.map(reread))).toBe(previous);
    });

    it("前の一覧が空なら次の配列をそのまま返す", () => {
        const next = [createRecord("1")];
        expect(reconcilePostHistoryRecords([], next)).toBe(next);
    });

    it("1 件だけ変わったら新しい配列にし、変わらない投稿は前のオブジェクトを使う", () => {
        const previous = [createRecord("1"), createRecord("2"), createRecord("3")];
        const next = previous.map(reread);
        next[1] = { ...next[1], content: "edited" };

        const result = reconcilePostHistoryRecords(previous, next);

        expect(result).not.toBe(previous);
        expect(result[0]).toBe(previous[0]);
        expect(result[1]).toBe(next[1]);
        expect(result[2]).toBe(previous[2]);
    });

    it("並び替え・追加・削除では新しい配列にし、残った投稿のオブジェクトは使い回す", () => {
        const [a, b, c] = [createRecord("1"), createRecord("2"), createRecord("3")];

        const reordered = reconcilePostHistoryRecords([a, b], [reread(b), reread(a)]);
        expect(reordered).toEqual([b, a]);
        expect(reordered[0]).toBe(b);
        expect(reordered[1]).toBe(a);

        const appended = reconcilePostHistoryRecords([a, b], [reread(a), reread(b), c]);
        expect(appended[0]).toBe(a);
        expect(appended[1]).toBe(b);
        expect(appended[2]).toBe(c);

        const removed = reconcilePostHistoryRecords([a, b, c], [reread(a), reread(c)]);
        expect(removed).toHaveLength(2);
        expect(removed[0]).toBe(a);
        expect(removed[1]).toBe(c);
    });

    it("次の一覧が空なら空配列を返す", () => {
        const previous = [createRecord("1")];
        expect(reconcilePostHistoryRecords(previous, [])).toEqual([]);
    });
});
