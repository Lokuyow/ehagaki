import { buildCustomEmojiTagMap, isCustomEmojiShortcodeText, normalizeEmojiShortcodeForLookup } from "./customEmoji";
import type { PostHistoryReactionRecordsAdapter } from "./postHistoryChildInteractionsAdapter";
import { postHistoryReactionRecordsAdapter } from "./postHistoryChildInteractionsAdapter";
import type { PostHistoryChildInteractionRecord } from "./storage/ehagakiDb";
import type { ProfileData } from "./types";
import { toNpub } from "./utils/nostrUtils";
import { shortenMiddle } from "./utils/textDisplayUtils";
import { firstGrapheme } from "./utils/graphemeUtils";

/**
 * Reactors per post whose profiles are looked up ahead of time. The rest are
 * looked up when their avatar is shown in the opened reaction list.
 */
export const POST_HISTORY_REACTION_EAGER_PROFILE_LIMIT = 100;

export interface PostHistoryReactionActor {
    eventId: string;
    pubkey: string;
    profile: ProfileData | null;
    createdAt: number;
}

export interface PostHistoryReactionGroup {
    content: string;
    count: number;
    emojiUrl?: string;
    reactors: PostHistoryReactionActor[];
}

export interface PostHistoryReactionReadModel {
    totalCount: number;
    groups: PostHistoryReactionGroup[];
}

export type PostHistoryReactionProfileLookup =
    | Record<string, ProfileData | null | undefined>
    | Map<string, ProfileData | null | undefined>;

export const EMPTY_POST_HISTORY_REACTION_READ_MODEL: PostHistoryReactionReadModel = {
    totalCount: 0,
    groups: [],
};

function resolveReactionEmojiUrl(
    record: Pick<PostHistoryChildInteractionRecord, "content" | "tags">,
): string | undefined {
    if (!isCustomEmojiShortcodeText(record.content)) {
        return undefined;
    }

    const shortcodeLower = normalizeEmojiShortcodeForLookup(record.content);
    if (!shortcodeLower) {
        return undefined;
    }

    return buildCustomEmojiTagMap(record.tags ?? []).get(shortcodeLower)?.url;
}

function resolveReactionDisplayContent(content: string): string {
    const normalized = content.trim();
    if (!normalized) {
        // NIP-25 treats an empty kind 7 content as a like. Keep its detail
        // group aligned with the aggregate count and the existing heart UI.
        return "+";
    }

    if (isCustomEmojiShortcodeText(normalized)) {
        return normalized;
    }

    return firstGrapheme(normalized);
}

function resolveProfileLookup(
    lookup: PostHistoryReactionProfileLookup | undefined,
    pubkey: string,
): ProfileData | null {
    if (!lookup) {
        return null;
    }

    return lookup instanceof Map
        ? lookup.get(pubkey) ?? null
        : lookup[pubkey] ?? null;
}

function formatReactionActorFallbackLabel(pubkey: string): string {
    try {
        return shortenMiddle(toNpub(pubkey), 9, 4);
    } catch {
        return pubkey.slice(0, 12);
    }
}

export function formatPostHistoryReactionActorLabel(
    actor: Pick<PostHistoryReactionActor, "pubkey" | "profile">,
): string {
    return actor.profile?.displayName?.trim()
        || actor.profile?.name?.trim()
        || formatReactionActorFallbackLabel(actor.pubkey);
}

export async function selectPostHistoryReactionRecords(
    parentEventId: string,
    adapter: Pick<PostHistoryReactionRecordsAdapter, "getReactionRecords"> = postHistoryReactionRecordsAdapter,
): Promise<PostHistoryChildInteractionRecord[]> {
    if (!parentEventId) {
        return [];
    }

    return adapter.getReactionRecords(parentEventId);
}

export function buildPostHistoryReactionReadModel<T extends Pick<PostHistoryChildInteractionRecord, "kind" | "content" | "tags" | "eventId" | "authorPubkey" | "createdAt">>(
    records: T[],
    profileLookup?: PostHistoryReactionProfileLookup,
): PostHistoryReactionReadModel {
    if (records.length === 0) {
        return EMPTY_POST_HISTORY_REACTION_READ_MODEL;
    }

    const groups: PostHistoryReactionGroup[] = [];
    const groupIndexByContent = new Map<string, number>();
    let totalCount = 0;

    for (const record of records) {
        if (record.kind !== 7) {
            continue;
        }

        totalCount += 1;
        const displayContent = resolveReactionDisplayContent(record.content);
        if (!displayContent) {
            continue;
        }

        const actor: PostHistoryReactionActor = {
            eventId: record.eventId,
            pubkey: record.authorPubkey,
            profile: resolveProfileLookup(profileLookup, record.authorPubkey),
            createdAt: record.createdAt,
        };
        const existingIndex = groupIndexByContent.get(displayContent);
        const emojiUrl = resolveReactionEmojiUrl(record);

        if (existingIndex === undefined) {
            groupIndexByContent.set(displayContent, groups.length);
            groups.push({
                content: displayContent,
                count: 1,
                ...(emojiUrl ? { emojiUrl } : {}),
                reactors: [actor],
            });
            continue;
        }

        // The groups are local to this call: append in place, so a post with
        // thousands of the same reaction is not copied once per reactor.
        const existingGroup = groups[existingIndex];
        existingGroup.count += 1;
        existingGroup.reactors.push(actor);
        if (emojiUrl && !existingGroup.emojiUrl) existingGroup.emojiUrl = emojiUrl;
    }

    if (totalCount === 0) {
        return EMPTY_POST_HISTORY_REACTION_READ_MODEL;
    }

    return {
        totalCount,
        groups,
    };
}
