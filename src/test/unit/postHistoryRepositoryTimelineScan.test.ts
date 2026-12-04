import "fake-indexeddb/auto";
import Dexie from "dexie";
import { afterEach, describe, expect, it } from "vitest";

import { EHAGAKI_DB_NAME, EHagakiDB, type PostHistoryRecord } from "../../lib/storage/ehagakiDb";
import { isPostHistoryAuthoredKind } from "../../lib/postHistoryKinds";
import {
    comparePostHistoryTimelineOrder,
    DexiePostHistoryRepository,
} from "../../lib/storage/postHistoryRepository";

// Every chunk read walks the timeline index and, once it has rejected enough
// rows, may switch to the [pubkeyHex+createdAt] index or keep walking. These
// cases compare all of them against a brute-force model of the same contract,
// on data shaped to reach each branch.

const PUBKEY = "a".repeat(64);
const OTHER_PUBKEY = "b".repeat(64);
const BASE = 1_700_000_000;
const testDbNames = new Set<string>();

type Row = Pick<PostHistoryRecord, "eventId" | "pubkeyHex" | "kind" | "createdAt" | "postedAt">;

function mulberry32(seed: number): () => number {
    let value = seed;
    return () => {
        value = (value + 0x6d2b79f5) | 0;
        let t = Math.imul(value ^ (value >>> 15), 1 | value);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function eventIdOf(index: number): string {
    return index.toString(16).padStart(64, "0");
}

async function openRepository(rows: Row[]): Promise<DexiePostHistoryRepository> {
    const name = `${EHAGAKI_DB_NAME}-timeline-scan-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    testDbNames.add(name);
    const db = new EHagakiDB(name, { migrateEvents: false });
    await db.open();
    await db.transaction("rw", db.events, db.postHistory, async () => {
        await db.events.bulkPut(rows.map((row) => ({
            id: row.eventId,
            rawEvent: {
                id: row.eventId,
                pubkey: row.pubkeyHex,
                kind: row.kind,
                content: "",
                tags: [],
                created_at: row.createdAt,
                sig: "c".repeat(128),
            },
            verification: { status: "valid" as const, ruleVersion: 1 },
            relayUrls: [],
            receivedAt: row.postedAt,
            lastSeenAt: row.postedAt,
            relatedEventIds: [],
        })));
        await db.postHistory.bulkPut(rows.map((row) => ({
            ...row,
            id: row.eventId,
            relayHints: [],
            acceptedRelays: [],
            media: [],
            updatedAt: row.postedAt,
            schemaVersion: 2,
        })));
    });
    return new DexiePostHistoryRepository(db, () => Date.now());
}

function createModel(rows: Row[]) {
    const supported = rows
        .filter((row) => row.pubkeyHex === PUBKEY && isPostHistoryAuthoredKind(row.kind))
        .sort(comparePostHistoryTimelineOrder);
    const visible = (visibleUntil: number | null) => supported
        .filter((row) => visibleUntil === null || row.createdAt >= visibleUntil);
    const sparse = (visibleUntil: number) => supported.filter((row) => row.createdAt < visibleUntil);
    const olderThan = (list: Row[], cursor: Row) =>
        list.filter((row) => comparePostHistoryTimelineOrder(row, cursor) > 0);
    const newerThan = (list: Row[], cursor: Row) =>
        list.filter((row) => comparePostHistoryTimelineOrder(row, cursor) < 0);
    const ids = (list: Row[]) => list.map((row) => row.eventId);
    const takeNewest = (list: Row[], limit: number) => ids(list.slice(0, limit));
    const takeOldest = (list: Row[], limit: number) => ids(list.slice(Math.max(0, list.length - limit)));

    return {
        supported,
        latest: (visibleUntil: number | null, limit: number) => takeNewest(visible(visibleUntil), limit),
        older: (visibleUntil: number | null, cursor: Row, limit: number) =>
            takeNewest(olderThan(visible(visibleUntil), cursor), limit),
        newer: (visibleUntil: number | null, cursor: Row, limit: number) =>
            takeOldest(newerThan(visible(visibleUntil), cursor), limit),
        oldest: (visibleUntil: number | null, limit: number) => takeOldest(visible(visibleUntil), limit),
        fromCreatedAt: (visibleUntil: number | null, createdAt: number, limit: number) => {
            const list = visible(visibleUntil);
            const anchorIndex = visibleUntil !== null && createdAt < visibleUntil
                ? -1
                : list.findIndex((row) => row.createdAt <= createdAt);
            return anchorIndex < 0
                ? takeOldest(list, limit)
                : ids(list.slice(anchorIndex, anchorIndex + limit));
        },
        sparseLatest: (visibleUntil: number, limit: number) => takeNewest(sparse(visibleUntil), limit),
        sparseOlder: (visibleUntil: number, cursor: Row, limit: number) =>
            takeNewest(olderThan(sparse(visibleUntil), cursor), limit),
        sparseNewer: (visibleUntil: number, cursor: Row, limit: number) =>
            takeOldest(newerThan(sparse(visibleUntil), cursor), limit),
    };
}

async function expectRepositoryToMatchModel(
    rows: Row[],
    visibleUntils: Array<number | null>,
): Promise<void> {
    const repository = await openRepository(rows);
    const model = createModel(rows);
    const cursors = model.supported.filter((_, index) => index % 17 === 0 || index === model.supported.length - 1);
    const ids = (records: PostHistoryRecord[]) => records.map((record) => record.eventId);

    for (const visibleUntil of visibleUntils) {
        for (const limit of [1, 6, 40]) {
            const label = `visibleUntil=${visibleUntil} limit=${limit}`;
            expect(ids(await repository.getLatestVisibleChunk({ pubkeyHex: PUBKEY, visibleUntil, limit })), label)
                .toEqual(model.latest(visibleUntil, limit));
            expect(ids(await repository.getOldestVisibleChunk({ pubkeyHex: PUBKEY, visibleUntil, limit })), label)
                .toEqual(model.oldest(visibleUntil, limit));

            for (const cursor of cursors) {
                const cursorLabel = `${label} cursor=${cursor.eventId.slice(-4)}`;
                expect(ids(await repository.getOlderVisibleChunk({ pubkeyHex: PUBKEY, visibleUntil, cursor, limit })), cursorLabel)
                    .toEqual(model.older(visibleUntil, cursor, limit));
                expect(ids(await repository.getNewerVisibleChunk({ pubkeyHex: PUBKEY, visibleUntil, cursor, limit })), cursorLabel)
                    .toEqual(model.newer(visibleUntil, cursor, limit));
                expect(ids(await repository.getVisibleChunkFromCreatedAt({
                    pubkeyHex: PUBKEY,
                    visibleUntil,
                    createdAt: cursor.createdAt,
                    limit,
                })), cursorLabel).toEqual(model.fromCreatedAt(visibleUntil, cursor.createdAt, limit));

                if (visibleUntil === null) continue;
                expect(ids(await repository.getSparseChunk({
                    pubkeyHex: PUBKEY,
                    visibleUntil,
                    direction: "older",
                    cursor,
                    limit,
                })), cursorLabel).toEqual(model.sparseOlder(visibleUntil, cursor, limit));
                expect(ids(await repository.getSparseChunk({
                    pubkeyHex: PUBKEY,
                    visibleUntil,
                    direction: "newer",
                    cursor,
                    limit,
                })), cursorLabel).toEqual(model.sparseNewer(visibleUntil, cursor, limit));
            }

            if (visibleUntil === null) continue;
            expect(ids(await repository.getSparseChunk({
                pubkeyHex: PUBKEY,
                visibleUntil,
                direction: "latest",
                limit,
            })), label).toEqual(model.sparseLatest(visibleUntil, limit));
        }
    }
}

afterEach(async () => {
    for (const name of testDbNames) {
        await Dexie.delete(name);
    }
    testDbNames.clear();
});

describe("DexiePostHistoryRepository timeline scan fallbacks", () => {
    it("保存済み投稿が大半でも、各チャンク取得が timeline 順の参照モデルと一致する", async () => {
        const random = mulberry32(20261204);
        const rows: Row[] = [];
        for (let index = 0; index < 220; index += 1) {
            // Coarse createdAt values create same-second ties; postedAt sometimes
            // disagrees with createdAt like a local post saved later.
            const createdAt = BASE - Math.floor(index / 3);
            const postedAt = random() < 0.15
                ? (BASE - Math.floor(random() * 80)) * 1000
                : createdAt * 1000;
            rows.push({
                eventId: eventIdOf(index),
                pubkeyHex: random() < 0.05 ? OTHER_PUBKEY : PUBKEY,
                kind: random() < 0.1 ? 36 : 1,
                createdAt,
                postedAt,
            });
        }

        await expectRepositoryToMatchModel(rows, [null, BASE - 10, BASE - 40, BASE - 73]);
    });

    it("除外される行が先頭に固まり表示対象が多くても、走査を続けて参照モデルと一致する", async () => {
        const rows: Row[] = [];
        for (let index = 0; index < 40; index += 1) {
            rows.push({
                eventId: eventIdOf(1000 + index),
                pubkeyHex: PUBKEY,
                kind: 36,
                createdAt: BASE + 100 + index,
                postedAt: (BASE + 100 + index) * 1000,
            });
        }
        for (let index = 0; index < 160; index += 1) {
            const createdAt = BASE - Math.floor(index / 2);
            rows.push({
                eventId: eventIdOf(index),
                pubkeyHex: PUBKEY,
                kind: 1,
                createdAt,
                postedAt: createdAt * 1000,
            });
        }
        for (let index = 0; index < 40; index += 1) {
            rows.push({
                eventId: eventIdOf(2000 + index),
                pubkeyHex: PUBKEY,
                kind: 36,
                createdAt: BASE - 200 - index,
                postedAt: (BASE - 200 - index) * 1000,
            });
        }

        await expectRepositoryToMatchModel(rows, [null, BASE - 70, BASE - 79]);
    });
});
