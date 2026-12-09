import "fake-indexeddb/auto";
import { afterEach, describe, expect, it } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import { EHagakiDB } from "../../lib/storage/ehagakiDb";
import { DexiePostHistoryChildInteractionsRepository } from "../../lib/storage/postHistoryChildInteractionsRepository";
import { buildPostHistoryZapReadModels } from "../../lib/postHistoryZapReadModel";
import type { PostHistoryChildInteractionRecord } from "../../lib/storage/ehagakiDb";
import type { NostrEvent } from "../../lib/types";
import { signedZapReceipt } from "./fixtures/zapReceiptFixture";

const ownerKey = generateSecretKey();
const OWNER = getPublicKey(ownerKey);
const post = finalizeEvent({ kind: 1, created_at: 1_699_999_000, content: "hello", tags: [] }, ownerKey) as NostrEvent;
const databases: EHagakiDB[] = [];
afterEach(async () => { for (const db of databases.splice(0)) await db.delete(); });

function record(event: NostrEvent, parentEventId = post.id): PostHistoryChildInteractionRecord {
    return { eventId: event.id, parentEventId, rawEvent: event } as PostHistoryChildInteractionRecord;
}

describe("received zap read model", () => {
    it("totals receipts per post, newest first, counting each receipt once", () => {
        const older = signedZapReceipt({ recipient: OWNER, targetEventId: post.id, amountSats: 21, createdAt: 1_700_000_000, comment: "first" });
        const newer = signedZapReceipt({ recipient: OWNER, targetEventId: post.id, amountSats: 1000, createdAt: 1_700_000_100 });
        const model = buildPostHistoryZapReadModels([record(older), record(newer), record(older)], { recipientPubkey: OWNER }).get(post.id);
        expect(model).toMatchObject({ totalMsat: 1_021_000, count: 2 });
        expect(model?.items.map(item => item.event.id)).toEqual([newer.id, older.id]);
        expect(model?.items[1]).toMatchObject({ comment: "first", amountMsat: 21_000 });
    });

    it("drops self-zaps, zaps to others, zaps for another post and receipts the directory rejects", () => {
        const valid = signedZapReceipt({ recipient: OWNER, targetEventId: post.id });
        const self = signedZapReceipt({ recipient: OWNER, targetEventId: post.id, senderKey: ownerKey });
        const other = signedZapReceipt({ recipient: "b".repeat(64), targetEventId: post.id });
        const elsewhere = signedZapReceipt({ recipient: OWNER, targetEventId: "c".repeat(64) });
        const rejected = signedZapReceipt({ recipient: OWNER, targetEventId: post.id });
        const models = buildPostHistoryZapReadModels(
            [record(valid), record(self), record(other), record(elsewhere), record(rejected)],
            { recipientPubkey: OWNER, isDisplayable: event => event.id !== rejected.id },
        );
        expect(models.get(post.id)?.items.map(item => item.event.id)).toEqual([valid.id]);
        expect(models.has("c".repeat(64))).toBe(false);
    });

    it("ignores broken receipts and records whose raw event does not match", () => {
        const valid = signedZapReceipt({ recipient: OWNER, targetEventId: post.id });
        const tampered = { ...valid, tags: valid.tags.map(tag => tag[0] === "bolt11" ? ["bolt11", "lnbc1broken"] : tag) };
        const mismatched = { ...record(valid), eventId: "d".repeat(64) };
        expect(buildPostHistoryZapReadModels([record(tampered), mismatched], { recipientPubkey: OWNER }).size).toBe(0);
    });

    it("saves receipts under the zapped post and reads them back without replies or reactions", async () => {
        const db = new EHagakiDB(`zap-read-${crypto.randomUUID()}`);
        databases.push(db);
        const repository = new DexiePostHistoryChildInteractionsRepository(db);
        const zap = signedZapReceipt({ recipient: OWNER, targetEventId: post.id, amountSats: 50 });
        const reaction = finalizeEvent({ kind: 7, created_at: 1_700_000_000, content: "+",
            tags: [["e", post.id], ["p", OWNER], ["k", "1"]] }, generateSecretKey()) as NostrEvent;
        const result = await repository.upsertChildInteractions({
            parentEventId: post.id, events: [{ event: zap }, { event: reaction }],
            reactionTarget: { eventId: post.id, targetAuthorPubkey: OWNER, targetKind: 1 },
        });
        expect(result.insertedCount).toBe(2);
        const records = await repository.getZapInteractionsForParents([post.id, "f".repeat(64)]);
        expect(records.map(item => item.eventId)).toEqual([zap.id]);
        expect(buildPostHistoryZapReadModels(records, { recipientPubkey: OWNER }).get(post.id)).toMatchObject({ totalMsat: 50_000, count: 1 });
    });
});
