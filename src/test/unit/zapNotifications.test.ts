import { describe, expect, it } from "vitest";
import { generateSecretKey, getPublicKey } from "nostr-tools";
import { isNotificationEvent, notificationType } from "../../lib/notification";
import { groupNotifications, notificationGroupSourceIds } from "../../lib/notificationGrouping";
import { classifyPostHistoryInboundInteraction } from "../../lib/postHistoryInboundInteractionClassifier";
import { parseZapReceipt } from "../../lib/zap/zapReceipt";
import type { NotificationRecord } from "../../lib/storage/notificationRepository";
import type { NostrEvent } from "../../lib/types";
import { signedZapReceipt } from "./fixtures/zapReceiptFixture";

const ownerKey = generateSecretKey();
const OWNER = getPublicKey(ownerKey);
const TARGET = "e".repeat(64);
const target: NostrEvent = { id: TARGET, pubkey: OWNER, kind: 1, content: "post", tags: [], created_at: 1, sig: "d".repeat(128) };

function record(event: NostrEvent): NotificationRecord {
    return { id: `${OWNER}:${event.id}`, ownerPubkeyHex: OWNER, eventId: event.id, createdAt: event.created_at,
        receivedAt: 1, unread: 1, relayUrls: [], event };
}

describe("zap notifications", () => {
    it("accepts a valid zap to the owner and types it as zap", () => {
        const receipt = signedZapReceipt({ recipient: OWNER, amountSats: 100 });
        expect(parseZapReceipt(receipt)?.amountMsat).toBe(100_000);
        expect(isNotificationEvent(receipt, OWNER)).toBe(true);
        expect(notificationType(receipt, OWNER)).toBe("zap");
    });

    it("rejects zaps to someone else, self-zaps and broken receipts", () => {
        expect(isNotificationEvent(signedZapReceipt({ recipient: "a".repeat(64) }), OWNER)).toBe(false);
        expect(isNotificationEvent(signedZapReceipt({ recipient: OWNER, senderKey: ownerKey }), OWNER)).toBe(false);
        const broken = { ...signedZapReceipt({ recipient: OWNER }), tags: [["p", OWNER], ["e", TARGET], ["bolt11", "x"]] };
        expect(isNotificationEvent(broken, OWNER)).toBe(false);
    });

    it("groups zaps to the same post with reactions to it", () => {
        const zapA = record(signedZapReceipt({ recipient: OWNER, createdAt: 30 }));
        const zapB = record(signedZapReceipt({ recipient: OWNER, createdAt: 20 }));
        const reaction = record({ id: "f".repeat(64), pubkey: "c".repeat(64), kind: 7, content: "+",
            tags: [["e", TARGET], ["p", OWNER]], created_at: 10, sig: "d".repeat(128) });
        const groups = groupNotifications([zapA, zapB, reaction], () => target);
        expect(groups).toHaveLength(1);
        expect(groups[0]!.zaps.map(item => item.eventId)).toEqual([zapA.eventId, zapB.eventId]);
        expect(groups[0]!.reactions.map(item => item.eventId)).toEqual([reaction.eventId]);
        expect(notificationGroupSourceIds(groups[0]!)).toEqual([reaction.eventId, zapA.eventId, zapB.eventId]);
    });

    it("keeps profile zaps on their own", () => {
        const profileZap = record(signedZapReceipt({ recipient: OWNER, targetEventId: null }));
        const groups = groupNotifications([profileZap], () => null);
        expect(groups).toHaveLength(1);
        expect(groups[0]!.targetId).toBeUndefined();
        expect(groups[0]!.zaps).toHaveLength(1);
    });
});

describe("inbound zap classification", () => {
    it("treats a zap to an owner post like a reaction to it", () => {
        const receipt = signedZapReceipt({ recipient: OWNER });
        expect(classifyPostHistoryInboundInteraction({ event: receipt, ownerPubkeyHex: OWNER, ownerPostEventIds: new Set() }))
            .toMatchObject({ type: "reaction", targetEventId: TARGET, targetAuthorPubkey: OWNER });
    });

    it("ignores profile zaps, self-zaps and zaps to others", () => {
        for (const receipt of [
            signedZapReceipt({ recipient: OWNER, targetEventId: null }),
            signedZapReceipt({ recipient: OWNER, senderKey: ownerKey }),
            signedZapReceipt({ recipient: "a".repeat(64) }),
        ]) {
            expect(classifyPostHistoryInboundInteraction({ event: receipt, ownerPubkeyHex: OWNER, ownerPostEventIds: new Set() }).type)
                .toBe("unsupported");
        }
    });
});
