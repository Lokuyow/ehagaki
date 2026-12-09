import {
    parsePostHistoryThreadReferences,
    type PostHistoryThreadReferences,
} from "./postHistoryNip10Utils";
import type { NostrEvent } from "./types";
import { parseReactionReference } from "./reactionReference";
import { eventMentionsProfile } from "./profileMention";
import { ZAP_RECEIPT_KIND, parseZapReceipt, parseZapReceiptReference } from "./zap/zapReceipt";

export type PostHistoryInboundInteractionType =
    | "direct-reply"
    | "direct-reply-candidate"
    | "mention-like"
    | "reaction"
    | "unsupported";

export interface PostHistoryInboundInteractionClassification {
    type: PostHistoryInboundInteractionType;
    event: NostrEvent;
    references: PostHistoryThreadReferences | null;
    parentEventId: string | null;
    rootEventId: string | null;
    targetEventId: string | null;
    targetAuthorPubkey: string | null;
    reason: string;
}

function eventHasPTag(event: NostrEvent, pubkeyHex: string): boolean {
    return event.tags.some((tag) => tag[0] === "p" && tag[1] === pubkeyHex);
}

function eventHasRootAuthorTag(event: NostrEvent, pubkeyHex: string): boolean {
    return event.tags.some((tag) => tag[0] === "P" && tag[1] === pubkeyHex);
}

export function classifyPostHistoryInboundInteraction(input: {
    event: NostrEvent;
    ownerPubkeyHex: string;
    ownerPostEventIds: ReadonlySet<string>;
}): PostHistoryInboundInteractionClassification {
    const { event, ownerPubkeyHex, ownerPostEventIds } = input;

    if (event.kind === 7) {
        const parsed = parseReactionReference(event);

        return {
            type: parsed.reference ? "reaction" : "unsupported",
            event,
            references: null,
            parentEventId: null,
            rootEventId: null,
            targetEventId: parsed.reference?.eventId ?? null,
            targetAuthorPubkey: parsed.reference?.authorHint ?? null,
            reason: parsed.reference ? "owner-post-reaction" : parsed.status,
        };
    }

    // A zap receipt to one of the owner's posts is stored and counted like a reaction.
    if (event.kind === ZAP_RECEIPT_KIND) {
        const parsed = parseZapReceipt(event);
        const reference = parsed?.recipientPubkey === ownerPubkeyHex && parsed.senderPubkey !== ownerPubkeyHex
            ? parseZapReceiptReference(event).reference : null;
        return {
            type: reference ? "reaction" : "unsupported",
            event,
            references: null,
            parentEventId: null,
            rootEventId: null,
            targetEventId: reference?.eventId ?? null,
            targetAuthorPubkey: reference?.authorHint ?? null,
            reason: reference ? "owner-post-zap" : "unsupported-zap-receipt",
        };
    }

    if (event.kind !== 1 && event.kind !== 42 && event.kind !== 1111) {
        return {
            type: "unsupported",
            event,
            references: null,
            parentEventId: null,
            rootEventId: null,
            targetEventId: null,
            targetAuthorPubkey: null,
            reason: "unsupported-kind",
        };
    }

    const references = parsePostHistoryThreadReferences(event);
    const includesOwnerPTag = eventHasPTag(event, ownerPubkeyHex);
    const includesOwnerRootTag = eventHasRootAuthorTag(event, ownerPubkeyHex);
    if (!includesOwnerPTag && !includesOwnerRootTag) {
        return {
            type: "unsupported",
            event,
            references,
            parentEventId: references.parentId,
            rootEventId: references.rootId,
            targetEventId: references.parentId,
            targetAuthorPubkey: ownerPubkeyHex,
            reason: "missing-owner-p-tag",
        };
    }

    if (
        references.parentId
        && references.parentId !== event.id
    ) {
        const ownerPostParentConfirmed = ownerPostEventIds.has(references.parentId);
        const isNip22Comment = event.kind === 1111;
        const parentAuthorHint = references.replyId ? references.replyAuthorHint : references.rootAuthorHint;
        const ownerIsDirectParent = ownerPostParentConfirmed
            || (isNip22Comment
                ? references.parentPubkey === ownerPubkeyHex
                : includesOwnerPTag && (parentAuthorHint === ownerPubkeyHex
                    || !eventMentionsProfile(event, ownerPubkeyHex)));
        if (ownerIsDirectParent) {
            return {
                type: ownerPostParentConfirmed ? "direct-reply" : "direct-reply-candidate",
                event,
                references,
                parentEventId: references.parentId,
                rootEventId: references.rootId,
                targetEventId: references.parentId,
                targetAuthorPubkey: ownerPubkeyHex,
                reason: ownerPostParentConfirmed
                    ? "owner-post-parent"
                    : "owner-post-parent-unconfirmed",
            };
        }
    }

    return {
        type: "mention-like",
        event,
        references,
        parentEventId: references.parentId,
        rootEventId: references.rootId,
        targetEventId: references.parentId ?? references.rootId,
        targetAuthorPubkey: ownerPubkeyHex,
        reason: references.rootId
            ? "root-only-or-parent-missing"
            : "mention-without-thread-parent",
    };
}
