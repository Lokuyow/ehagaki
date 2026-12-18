import { describe, expect, it } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import { getComposerTargetActions } from "../../lib/composerTargetUtils";
import { buildNip22ReplyTags, resolveSubmissionKind } from "../../lib/sensitiveEventUtils";
import { buildReactionEvent } from "../../lib/postReactionUtils";
import { buildComposerInteractionRenderModel, isComposerInteractionKind } from "../../lib/composerTargetRelatedPreview";
import { parseZapReceiptReference } from "../../lib/zap/zapReceipt";
import type { NostrEvent } from "../../lib/types";

const senderKey = generateSecretKey();
const serviceKey = generateSecretKey();
const SERVICE = getPublicKey(serviceKey);
const RECIPIENT = "a".repeat(64);
const TARGET = "e".repeat(64);

function zapReceipt(options: { e?: boolean; comment?: string } = {}): NostrEvent {
    const withTarget = options.e !== false;
    const request = finalizeEvent({
        kind: 9734, created_at: 1_700_000_000, content: options.comment ?? "thanks :wave:",
        tags: [
            ["relays", "wss://relay.example"], ["p", RECIPIENT],
            ...(withTarget ? [["e", TARGET], ["k", "1"]] : []),
            ["emoji", "wave", "https://emoji.example/wave.png"],
        ],
    }, senderKey);
    return finalizeEvent({
        kind: 9735, created_at: 1_700_000_100, content: "service text",
        tags: [
            ["p", RECIPIENT],
            ...(withTarget ? [["e", TARGET, "wss://hint.example"]] : []),
            ["bolt11", `lnbc210n1${"p".repeat(60)}`],
            ["description", JSON.stringify(request)],
        ],
    }, serviceKey) as NostrEvent;
}

describe("zap receipts as composer targets", () => {
    it("offers reply, quote and reaction", () => {
        expect(getComposerTargetActions(9735, false)).toEqual(["reply", "quote", "reaction"]);
        expect(isComposerInteractionKind(9735)).toBe(true);
    });

    it("replies with a NIP-22 comment whose root is the receipt", () => {
        const receipt = zapReceipt();
        expect(resolveSubmissionKind({ channel: false, hasReply: true, replyKind: 9735 })).toBe(1111);
        expect(buildNip22ReplyTags(receipt, "wss://relay.example")).toEqual([
            ["E", receipt.id, "wss://relay.example/", SERVICE],
            ["K", "9735"],
            ["P", SERVICE],
            ["e", receipt.id, "wss://relay.example/", SERVICE],
            ["k", "9735"],
            ["p", SERVICE],
        ]);
    });

    it("reacts with e, p and k tags naming the receipt", () => {
        const receipt = zapReceipt();
        const reaction = buildReactionEvent(receipt, "b".repeat(64), { type: "text", text: "+" }, [], 1_700_000_200);
        expect(reaction.tags).toEqual([
            ["e", receipt.id, "", SERVICE],
            ["p", SERVICE],
            ["k", "9735"],
        ]);
    });

    it("shows the sender's comment, never the receipt content", () => {
        const model = buildComposerInteractionRenderModel(zapReceipt());
        expect(model.kind).toBe(9735);
        expect(JSON.stringify(model.previewContent)).toContain("thanks");
        expect(JSON.stringify(model.previewContent)).toContain("https://emoji.example/wave.png");
        expect(JSON.stringify(model.previewContent)).not.toContain("service text");
    });

    it("yields an empty preview model for invalid kind 9735 receipts instead of exposing receipt content", () => {
        const invalid = finalizeEvent({
            kind: 9735,
            created_at: 1_700_000_100,
            content: "untrusted receipt text :fake:",
            tags: [
                ["p", RECIPIENT],
                ["emoji", "fake", "https://emoji.example/fake.png"],
                ["description", "{not-json"],
            ],
        }, serviceKey) as NostrEvent;
        const model = buildComposerInteractionRenderModel(invalid);
        expect(model.hasRenderableText).toBe(false);
        expect(model.previewContent.emojiUrls).toEqual([]);
        expect(JSON.stringify(model.previewContent)).not.toContain("untrusted receipt text");
    });

    it("points at the zapped event with the recipient as author hint", () => {
        expect(parseZapReceiptReference(zapReceipt())).toEqual({
            status: "valid",
            reference: {
                eventId: TARGET,
                authorHint: RECIPIENT,
                targetKindHint: 1,
                relayHints: ["wss://hint.example/", "wss://relay.example/"],
            },
        });
    });

    it("has no zapped event for profile zaps", () => {
        expect(parseZapReceiptReference(zapReceipt({ e: false })).status).toBe("unsupported-reference");
    });
});
