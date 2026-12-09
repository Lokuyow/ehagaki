import { parseReactionReference } from "./reactionReference";
import type { NostrEvent } from "./types";
import { ZAP_RECEIPT_KIND, parseZapReceiptReference } from "./zap/zapReceipt";

/** Kinds stored as reactions to a post: NIP-25 reactions and NIP-57 zap receipts. */
export const POST_REACTION_LIKE_KINDS = [7, ZAP_RECEIPT_KIND] as const;

export function isPostReactionLikeKind(kind: number): boolean {
    return kind === 7 || kind === ZAP_RECEIPT_KIND;
}

/** The post a reaction or zap receipt points at. */
export function parseInteractionTargetReference(event: NostrEvent) {
    return event.kind === ZAP_RECEIPT_KIND ? parseZapReceiptReference(event) : parseReactionReference(event);
}
