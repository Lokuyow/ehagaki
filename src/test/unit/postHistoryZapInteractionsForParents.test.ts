import "fake-indexeddb/auto";
import { liveQuery } from "dexie";
import { afterEach, describe, expect, it } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import { buildPostHistoryZapReadModels } from "../../lib/postHistoryZapReadModel";
import { EHagakiDB, type PostHistoryChildInteractionRecord } from "../../lib/storage/ehagakiDb";
import { DexiePostHistoryChildInteractionsRepository } from "../../lib/storage/postHistoryChildInteractionsRepository";
import type { NostrEvent } from "../../lib/types";
import { signedZapReceipt } from "./fixtures/zapReceiptFixture";

/**
 * Current behaviour of `getZapInteractionsForParents`, the read behind the
 * received-zap totals on post cards (#695). Optimisations of the read range
 * or of the live subscription must keep these results.
 */

const ownerKey = generateSecretKey();
const OWNER = getPublicKey(ownerKey);
const databases: EHagakiDB[] = [];
afterEach(async () => { for (const db of databases.splice(0)) await db.delete(); });

function ownPost(content: string, createdAt = 1_699_999_000): NostrEvent {
    return finalizeEvent({ kind: 1, created_at: createdAt, content, tags: [] }, ownerKey) as NostrEvent;
}

function reply(parent: NostrEvent, createdAt = 1_700_000_010): NostrEvent {
    return finalizeEvent({ kind: 1, created_at: createdAt, content: "reply",
        tags: [["e", parent.id, "", "root"], ["p", OWNER]] }, generateSecretKey()) as NostrEvent;
}

function reaction(parent: NostrEvent, createdAt = 1_700_000_020): NostrEvent {
    return finalizeEvent({ kind: 7, created_at: createdAt, content: "+",
        tags: [["e", parent.id], ["p", OWNER], ["k", "1"]] }, generateSecretKey()) as NostrEvent;
}

function zap(parent: NostrEvent, amountSats = 21, createdAt = 1_700_000_000): NostrEvent {
    return signedZapReceipt({ recipient: OWNER, targetEventId: parent.id, amountSats, createdAt });
}

function setup() {
    const db = new EHagakiDB(`zap-parents-${crypto.randomUUID()}`);
    databases.push(db);
    const repository = new DexiePostHistoryChildInteractionsRepository(db);
    const save = (parent: NostrEvent, events: NostrEvent[]) => repository.upsertChildInteractions({
        parentEventId: parent.id,
        events: events.map((event) => ({ event })),
        reactionTarget: { eventId: parent.id, targetAuthorPubkey: OWNER, targetKind: 1 },
    });
    return { db, repository, save };
}

const ids = (records: PostHistoryChildInteractionRecord[]) => records.map((record) => record.eventId).sort();

describe("getZapInteractionsForParents (#695 current behaviour)", () => {
    it("returns nothing for no parents or only empty ids", async () => {
        const { repository, save } = setup();
        const post = ownPost("a");
        await save(post, [zap(post)]);
        expect(await repository.getZapInteractionsForParents([])).toEqual([]);
        expect(await repository.getZapInteractionsForParents(["", ""])).toEqual([]);
    });

    it("returns only kind 9735 receipts of the requested parents, ignoring replies and reactions", async () => {
        const { repository, save } = setup();
        const first = ownPost("first");
        const second = ownPost("second", 1_699_999_100);
        const other = ownPost("other", 1_699_999_200);
        const firstZap = zap(first, 21);
        const secondZap = zap(second, 100);
        await save(first, [firstZap, reply(first), reaction(first)]);
        await save(second, [secondZap, reaction(second)]);
        await save(other, [zap(other), reply(other)]);

        const records = await repository.getZapInteractionsForParents([first.id, second.id]);
        expect(ids(records)).toEqual([firstZap.id, secondZap.id].sort());
        expect(records.every((record) => record.kind === 9735)).toBe(true);
        expect(records.find((record) => record.eventId === firstZap.id)).toMatchObject({ parentEventId: first.id, rawEvent: firstZap });
        expect(records.find((record) => record.eventId === secondZap.id)).toMatchObject({ parentEventId: second.id, rawEvent: secondZap });
    });

    it("returns the same receipts for duplicated, reordered and unknown parent ids", async () => {
        const { repository, save } = setup();
        const first = ownPost("first");
        const second = ownPost("second", 1_699_999_100);
        await save(first, [zap(first)]);
        await save(second, [zap(second)]);
        const expected = ids(await repository.getZapInteractionsForParents([first.id, second.id]));
        expect(expected).toHaveLength(2);
        expect(ids(await repository.getZapInteractionsForParents([second.id, first.id, second.id, "f".repeat(64)]))).toEqual(expected);
    });

    it("keeps one record when the same receipt is saved again", async () => {
        const { repository, save } = setup();
        const post = ownPost("a");
        const receipt = zap(post, 50);
        expect(await save(post, [receipt, receipt])).toMatchObject({ insertedCount: 1 });
        expect(await save(post, [receipt])).toMatchObject({ insertedCount: 0, updatedCount: 0, unchangedCount: 1 });
        const records = await repository.getZapInteractionsForParents([post.id]);
        expect(ids(records)).toEqual([receipt.id]);
        expect(buildPostHistoryZapReadModels(records, { recipientPubkey: OWNER }).get(post.id)).toMatchObject({ count: 1, totalMsat: 50_000 });
    });

    it("returns a receipt whose saved event body is missing without its raw event, so it is not counted", async () => {
        const { db, repository, save } = setup();
        const post = ownPost("a");
        const kept = zap(post, 21, 1_700_000_000);
        const orphan = zap(post, 1000, 1_700_000_100);
        await save(post, [kept, orphan]);
        await db.events.delete(orphan.id);

        const records = await repository.getZapInteractionsForParents([post.id]);
        expect(ids(records)).toEqual([kept.id, orphan.id].sort());
        expect(records.find((record) => record.eventId === orphan.id)?.rawEvent).toBeUndefined();
        expect(buildPostHistoryZapReadModels(records, { recipientPubkey: OWNER }).get(post.id))
            .toMatchObject({ count: 1, totalMsat: 21_000 });
    });

    it("reads receipts across many parents", async () => {
        const { repository, save } = setup();
        const posts = Array.from({ length: 300 }, (_, index) => ownPost(`post ${index}`, 1_699_000_000 + index));
        const zapped = posts.filter((_, index) => index % 50 === 0);
        const receipts = zapped.map((post) => zap(post));
        for (const [index, post] of zapped.entries()) await save(post, [receipts[index], reaction(post)]);

        const records = await repository.getZapInteractionsForParents(posts.map((post) => post.id));
        expect(ids(records)).toEqual(receipts.map((receipt) => receipt.id).sort());
    });

    it("updates a live query when receipts are added or removed, and keeps its result when replies or reactions are saved", async () => {
        const { repository, save } = setup();
        const post = ownPost("a");
        const other = ownPost("other", 1_699_999_100);
        const results: string[][] = [];
        const subscription = liveQuery(() => repository.getZapInteractionsForParents([post.id, other.id]))
            .subscribe({ next: (records) => { results.push(ids(records)); } });
        const latest = () => results[results.length - 1];

        try {
            await expect.poll(() => results.length).toBeGreaterThan(0);
            expect(latest()).toEqual([]);

            const first = zap(post, 21);
            await save(post, [first]);
            await expect.poll(latest).toEqual([first.id]);

            await save(post, [reply(post), reaction(post)]);
            await save(other, [reaction(other)]);
            const second = zap(other, 100);
            await save(other, [second]);
            await expect.poll(latest).toEqual([first.id, second.id].sort());
            // Every emission after the first zap contains it: replies and reactions never drop it.
            expect(results.slice(results.findIndex((result) => result.length > 0)).every((result) => result.includes(first.id))).toBe(true);

            await repository.deleteChildInteractionByEventId(first.id);
            await expect.poll(latest).toEqual([second.id]);
        } finally {
            subscription.unsubscribe();
        }
    });
});
