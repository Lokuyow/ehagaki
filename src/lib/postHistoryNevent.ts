import type { PostHistoryRecord } from "./storage/ehagakiDb";
import { profileEventPointer } from "./profileReference";
import { toNevent } from "./utils/nostrUtils";

/** Pointer to copy: `nevent`, or the public key for a profile, whose event is replaced on every update. */
export function buildPostHistoryCopyPointer(post: PostHistoryRecord, writeRelays: string[] = []): string {
    return post.kind === 0 ? profileEventPointer(post) : buildPostHistoryNevent(post, writeRelays);
}

export function buildPostHistoryNevent(
    post: PostHistoryRecord,
    writeRelays: string[] = [],
): string {
    return toNevent({
        eventId: post.eventId,
        authorPubkey: post.pubkeyHex,
        kind: post.kind,
        acceptedRelays: post.acceptedRelays,
        relayHints: post.relayHints,
        writeRelays,
    });
}
