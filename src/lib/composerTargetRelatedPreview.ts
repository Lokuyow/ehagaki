import { resolvePostHistoryReactionDisplayContent } from "./postHistoryDialogPresentation";
import { buildPostContentRenderModel } from "./postContentPreview";
import { isRepostOuterKind } from "./postRepostUtils";
import type { NostrEvent } from "./types";
import { ZAP_RECEIPT_KIND, parseZapReceipt } from "./zap/zapReceipt";

// This only limits related presentation, never the generic main preview. 0: profile. 40: channel. 1068: NIP-88 poll. 9735: zap receipt.
export const COMPOSER_RELATED_PREVIEW_KINDS = [0, 1, 6, 7, 16, 40, 42, 1068, 1111, ZAP_RECEIPT_KIND] as const;

/** Events that point at another event: reposts, reactions and zap receipts. */
export const COMPOSER_INTERACTION_KINDS = [6, 7, 16, ZAP_RECEIPT_KIND] as const;

export function isComposerInteractionKind(kind: number): boolean {
    return (COMPOSER_INTERACTION_KINDS as readonly number[]).includes(kind);
}

/**
 * Repost content is opaque even when it contains a signed embedded event.
 * A zap receipt shows the sender's comment from the signed zap request, never
 * the receipt's own content, which the LNURL service wrote.
 */
export function buildComposerInteractionRenderModel(event: NostrEvent) {
    if (event.kind === ZAP_RECEIPT_KIND) {
        const parsed = parseZapReceipt(event);
        return buildPostContentRenderModel({ kind: event.kind, sourceContent: parsed?.comment ?? "",
            tags: parsed?.zapRequest.tags.filter((tag) => tag[0] === "emoji") ?? [], media: [] });
    }
    if (isRepostOuterKind(event.kind)) {
        return buildPostContentRenderModel({ kind: event.kind, sourceContent: "", tags: [], media: [] });
    }
    const content = resolvePostHistoryReactionDisplayContent(event.content);
    return buildPostContentRenderModel({ kind: event.kind, eventId: event.id, sourceContent: event.content,
        displayContent: content === "+" ? "❤️" : content, tags: event.tags, media: [] });
}
