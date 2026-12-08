import { attestFullyVerifiedPostHistoryRawEvent } from "./postHistoryRawEventVerification";
import type { NostrEvent } from "./types";

export interface RelatedEventReference {
    eventId: string;
    authorHint: string | null;
    authorHints?: string[];
    targetKindHint?: number | null;
    relayHints: string[];
}

/** Author and kind hints a reference places on an already verified event. */
export type RelatedEventHints = Pick<RelatedEventReference, "authorHint" | "authorHints" | "targetKindHint">;

/** Whether a verified event satisfies a reference's author and kind hints (its ID is checked by the caller). */
export function matchesRelatedEventHints(event: Pick<NostrEvent, "pubkey" | "kind">, hints: Partial<RelatedEventHints>): boolean {
    return !(hints.authorHint && event.pubkey !== hints.authorHint)
        && !(hints.authorHints?.length && !hints.authorHints.includes(event.pubkey))
        && !(hints.targetKindHint != null && event.kind !== hints.targetKindHint);
}

/** Verify the signed wire event independently of presentation or persistence. */
export function verifyRelatedEvent(event: unknown, reference?: RelatedEventReference | null) {
    const verified = attestFullyVerifiedPostHistoryRawEvent(event);
    if (!verified) return null;
    if (reference && (verified.event.id !== reference.eventId
        || !matchesRelatedEventHints(verified.event, reference))) return null;
    return verified;
}
