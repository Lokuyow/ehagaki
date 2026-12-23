import { getEventReadableText, isMetadataKind } from "./eventMetadataPreview";
import {
    channelMetadataRepository,
    type ChannelMetadataCache,
    type ChannelMetadataRepository,
} from "./storage/channelMetadataRepository";
import type { PostHistoryRecord, SensitivePayloadRecord } from "./storage/ehagakiDb";
import {
    postHistoryRepository,
    type PostHistoryRepository,
    type PostHistoryTimelineCursor,
} from "./storage/postHistoryRepository";
import {
    getChannelMetadataSearchRevision,
    getPostHistorySearchRevision,
} from "./postHistoryLocalSearchRevision";
import { getSensitivePayloadReference, verifySensitivePayloadLink } from "./sensitiveContentPayload";
import { sensitivePayloadRepository, type SensitivePayloadRepository } from "./storage/sensitivePayloadRepository";
import {
    extractPostHistoryChannelReference,
    isPostHistoryRawEventConsistent,
    isSignedNostrEvent,
} from "./postHistoryEventUtils";
import {
    classifyRepostTargetKind,
    getRepostReference,
    isRepostOuterKind,
    verifySupportedRepostTarget,
} from "./postRepostUtils";
import { matchesRelatedEventHints } from "./relatedEventVerification";
import { extractPostHistoryMedia } from "./postHistoryMediaUtils";
import type { NostrEvent } from "./types";

export interface SearchLocalPostsOptions {
    pubkeyHex?: string | null;
    query: string;
    page: number;
    pageSize: number;
    /** First-page previews only; the returned Promise still supplies the final count. */
    onProgress?: (progress: SearchLocalPostsProgress) => void | Promise<void>;
}

export interface SearchLocalPostsProgress {
    phase: "partial" | "reset";
    items: PostHistoryRecord[];
}

export interface SearchLocalPostsResult {
    items: PostHistoryRecord[];
    total: number;
    hasNext: boolean;
}

type SearchRevisionSnapshot = {
    postHistory: number;
    channelMetadata: number;
};

type CachedChannelMetadataText = {
    name: string | null;
    about: string | null;
    nameLower: string;
    aboutLower: string;
};

type ResolvedSearchCacheEntry = {
    pubkeyHex: string;
    normalizedQueryKey: string;
    queryTokens: readonly string[];
    revision: SearchRevisionSnapshot;
    filteredPosts: PostHistoryRecord[];
    searchTexts: string[] | null;
};

type InFlightSearchEntry = {
    identity: symbol;
    runtimeCacheToken: number;
    pubkeyHex: string;
    normalizedQueryKey: string;
    queryTokens: readonly string[];
    revision: SearchRevisionSnapshot;
    promise: Promise<PostHistoryRecord[]>;
    filteredPosts: PostHistoryRecord[];
    searchTexts: string[] | null;
    listeners: Set<SearchProgressListener>;
};

type SearchProgressListener = {
    pageSize: number;
    publishedCount: number;
    onProgress: NonNullable<SearchLocalPostsOptions["onProgress"]>;
};

const INITIAL_PROGRESS_SCAN_CHUNK_SIZE = 250;
const SEARCH_SCAN_CHUNK_SIZE = 2_000;
const MAX_RESOLVED_CACHE_ENTRIES = 8;
const MAX_CACHED_SEARCH_TEXT_POSTS = 5_000;
const MAX_TOTAL_CACHED_SEARCH_TEXTS = 10_000;
const MAX_RELAY_LOWER_CACHE_ENTRIES = 512;

function normalizePageNumber(page: number): number {
    return Number.isFinite(page) ? Math.max(1, Math.trunc(page)) : 1;
}

function normalizePageSize(pageSize: number): number {
    return Number.isFinite(pageSize) ? Math.max(1, Math.trunc(pageSize)) : 50;
}

function normalizeQueryTokens(query: string): string[] {
    return query
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean);
}

function getNormalizedQueryKey(queryTokens: string[]): string {
    return queryTokens.join(" ");
}

function getRevisionSnapshot(pubkeyHex: string): SearchRevisionSnapshot {
    return {
        postHistory: getPostHistorySearchRevision(pubkeyHex),
        channelMetadata: getChannelMetadataSearchRevision(),
    };
}

function areRevisionSnapshotsEqual(
    left: SearchRevisionSnapshot,
    right: SearchRevisionSnapshot,
): boolean {
    return left.postHistory === right.postHistory
        && left.channelMetadata === right.channelMetadata;
}

function isNarrowingQuery(
    parentTokens: readonly string[],
    childTokens: readonly string[],
): boolean {
    if (parentTokens.length === 0) return false;
    return parentTokens.every((parentToken) =>
        childTokens.some((childToken) => childToken.includes(parentToken)),
    );
}

function sortTokensBySelectivity(tokens: readonly string[]): string[] {
    return Array.from(new Set(tokens)).sort((left, right) => right.length - left.length);
}

type TargetInlineMatchCache = {
    contentLower?: string;
    media?: ReturnType<typeof extractPostHistoryMedia> | null;
};

/**
 * How filterBatch treats a repost whose stored target passed the structural
 * screen, decided from the query tokens before any signature verification.
 * - skip: some token can match no field, so the post is excluded unverified.
 * - match-outer-only: the outer's own fields match every token and no search
 *   text is cached, so the target is neither verified nor used.
 * - verify-for-match: some token needs the target; exclude it if unverified.
 * - verify-for-external: some token may need the target's sensitive payload or
 *   uncached channel metadata; verify before looking either up.
 * - verify-for-search-text: the outer matches every token, but the cached search
 *   text must include a verified target; keep the post even if unverified.
 */
type RepostPrefilterDecision =
    | "skip"
    | "match-outer-only"
    | "verify-for-match"
    | "verify-for-external"
    | "verify-for-search-text";

/**
 * Lightweight structural screen before running getRepostReference or Schnorr
 * verification. This never grants searchability on its own; every candidate
 * must still pass verifyRepostCandidateTarget before matching or driving lookups.
 */
function getRepostCandidateTarget(post: PostHistoryRecord): NostrEvent | null {
    if (!isRepostOuterKind(post.kind) || !post.repostTarget) return null;
    const rawTarget = post.repostTarget.rawEvent;
    if (!isSignedNostrEvent(rawTarget) || isRepostOuterKind(rawTarget.kind)) return null;
    return classifyRepostTargetKind(post.kind, rawTarget.kind) === "supported" ? rawTarget : null;
}

function verifyRepostCandidateTarget(
    post: PostHistoryRecord,
    candidate: NostrEvent,
): NostrEvent | null {
    const reference = getRepostReference(post);
    // verifySupportedRepostTarget checks these too, but only after hashing and
    // Schnorr verification; rejecting mismatches first keeps them cheap.
    if (!reference || candidate.id !== reference.eventId || !matchesRelatedEventHints(candidate, reference)) {
        return null;
    }
    const target = verifySupportedRepostTarget(post.repostTarget?.rawEvent, reference)?.event ?? null;
    // A reposted repost's content is opaque (embedded JSON), so it is never searched.
    return target && !isRepostOuterKind(target.kind) ? target : null;
}

function matchesOuterMetadataToken(
    post: PostHistoryRecord,
    kindText: string,
    token: string,
    relayLowerCache: Map<string, string>,
): boolean {
    if (
        includesLower(post.eventId, token)
        || kindText.includes(token)
        || includesTagList(post.tags, token)
    ) {
        return true;
    }
    if (post.media.length > 0) {
        for (let i = 0; i < post.media.length; i += 1) {
            const media = post.media[i];
            if (
                includesLower(media.url, token)
                || (media.alt ? includesLower(media.alt, token) : false)
            ) {
                return true;
            }
        }
    }
    return includesRelayList(post.relayHints, token, relayLowerCache)
        || includesRelayList(post.acceptedRelays, token, relayLowerCache)
        || includesRelayList(post.fetchedRelays, token, relayLowerCache);
}

function matchesTargetCoreToken(
    target: NostrEvent,
    token: string,
    channelId: string | undefined,
    cache: TargetInlineMatchCache,
): boolean {
    if (target.content.length > 0) {
        if (cache.contentLower === undefined) {
            cache.contentLower = getEventReadableText(target).toLowerCase();
        }
        if (cache.contentLower.includes(token)) return true;
    }
    return includesLower(target.id, token)
        || includesLower(target.pubkey, token)
        || includesTagList(target.tags, token)
        || (channelId !== undefined && includesLower(channelId, token));
}

function matchesTargetMediaToken(
    target: NostrEvent,
    token: string,
    cache: TargetInlineMatchCache,
): boolean {
    if (cache.media === undefined) {
        cache.media = !isMetadataKind(target.kind) && (
            target.content.includes("://")
            || target.tags.some((tag) => tag[0] === "imeta")
        )
            ? extractPostHistoryMedia(target)
            : null;
    }
    if (!cache.media) return false;
    for (let i = 0; i < cache.media.length; i += 1) {
        const media = cache.media[i];
        if (
            includesLower(media.url, token)
            || (media.alt ? includesLower(media.alt, token) : false)
        ) {
            return true;
        }
    }
    return false;
}

function classifyRepostCandidate(
    post: PostHistoryRecord,
    candidate: NostrEvent,
    searchTokens: readonly string[],
    channelMetadataById: Map<string, CachedChannelMetadataText | null>,
    relayLowerCache: Map<string, string>,
    needsSearchText: boolean,
): RepostPrefilterDecision {
    const kindText = String(post.kind);
    const candidateChannelId = extractPostHistoryChannelReference(candidate).channelEventId;
    const hasUncachedChannelMeta =
        candidateChannelId !== undefined && !channelMetadataById.has(candidateChannelId);
    const cachedChannelMeta =
        candidateChannelId !== undefined ? (channelMetadataById.get(candidateChannelId) ?? null) : null;
    const targetCache: TargetInlineMatchCache = {};
    let hasSensitiveRef: boolean | undefined;
    let allMatchedByOuter = true;

    for (let t = 0; t < searchTokens.length; t += 1) {
        const token = searchTokens[t];
        if (matchesOuterMetadataToken(post, kindText, token, relayLowerCache)) {
            continue;
        }
        allMatchedByOuter = false;

        if (matchesTargetCoreToken(candidate, token, candidateChannelId, targetCache)) {
            continue;
        }
        if (
            cachedChannelMeta !== null
            && (cachedChannelMeta.nameLower.includes(token) || cachedChannelMeta.aboutLower.includes(token))
        ) {
            continue;
        }
        if (matchesTargetMediaToken(candidate, token, targetCache)) {
            continue;
        }

        // Only data looked up after verification could still match this token.
        if (hasUncachedChannelMeta) return "verify-for-external";
        hasSensitiveRef ??= getSensitivePayloadReference(candidate) !== null
            && isPostHistoryRawEventConsistent(post.rawEvent, post);
        return hasSensitiveRef ? "verify-for-external" : "skip";
    }

    if (allMatchedByOuter) {
        return needsSearchText ? "verify-for-search-text" : "match-outer-only";
    }
    return "verify-for-match";
}

function getSearchChannelId(post: PostHistoryRecord, target: NostrEvent | null | undefined) {
    if (!isRepostOuterKind(post.kind)) return post.channelEventId;
    return target ? extractPostHistoryChannelReference(target).channelEventId : undefined;
}

function toCachedChannelMetadata(record: ChannelMetadataCache): CachedChannelMetadataText {
    return {
        name: record.name,
        about: record.about,
        nameLower: (record.name ?? "").toLowerCase(),
        aboutLower: (record.about ?? "").toLowerCase(),
    };
}

function includesLower(value: string, token: string): boolean {
    return value.length > 0 && value.toLowerCase().includes(token);
}

function includesTagList(tags: string[][], token: string): boolean {
    for (let i = 0; i < tags.length; i += 1) {
        const tag = tags[i];
        for (let j = 0; j < tag.length; j += 1) {
            const value = tag[j];
            if (value.length > 0 && value.toLowerCase().includes(token)) {
                return true;
            }
        }
    }
    return false;
}

function includesRelayList(
    relays: string[] | undefined,
    token: string,
    relayLowerCache: Map<string, string>,
): boolean {
    if (!relays || relays.length === 0) return false;
    for (let i = 0; i < relays.length; i += 1) {
        const relay = relays[i];
        if (relay.length === 0) continue;
        let lower = relayLowerCache.get(relay);
        if (lower === undefined) {
            lower = relay.toLowerCase();
            if (relayLowerCache.size < MAX_RELAY_LOWER_CACHE_ENTRIES) {
                relayLowerCache.set(relay, lower);
            }
        }
        if (lower.includes(token)) return true;
    }
    return false;
}

/**
 * Whether every token appears in at least one searchable field of the post.
 * Fields are checked one by one so most posts are rejected without building
 * the joined text. Keep the field list in sync with buildSearchText.
 */
function matchesPost(
    post: PostHistoryRecord,
    searchTokens: readonly string[],
    channelId: string | undefined,
    channelMetadata: CachedChannelMetadataText | null,
    sensitiveBody: string,
    target: NostrEvent | null | undefined,
    relayLowerCache: Map<string, string>,
): boolean {
    const repost = isRepostOuterKind(post.kind);
    const kindText = String(post.kind);
    let contentLower: string | undefined;
    let sensitiveBodyLower: string | undefined;
    const targetCache: TargetInlineMatchCache = {};

    for (let t = 0; t < searchTokens.length; t += 1) {
        const token = searchTokens[t];
        let matched = false;

        if (!repost && post.content.length > 0) {
            if (contentLower === undefined) contentLower = post.content.toLowerCase();
            if (contentLower.includes(token)) matched = true;
        }
        if (!matched && sensitiveBody.length > 0) {
            if (sensitiveBodyLower === undefined) sensitiveBodyLower = sensitiveBody.toLowerCase();
            if (sensitiveBodyLower.includes(token)) matched = true;
        }
        if (!matched && target) {
            matched = matchesTargetCoreToken(target, token, channelId, targetCache);
        } else if (!matched && channelId && includesLower(channelId, token)) {
            matched = true;
        }
        if (!matched) {
            matched = matchesOuterMetadataToken(post, kindText, token, relayLowerCache);
        }
        if (!matched && channelMetadata && (
            channelMetadata.nameLower.includes(token)
            || channelMetadata.aboutLower.includes(token)
        )) {
            matched = true;
        }
        if (!matched && target) {
            matched = matchesTargetMediaToken(target, token, targetCache);
        }

        if (!matched) return false;
    }

    return true;
}

/**
 * Lower-cased text of every searchable field, used to narrow cached results by
 * plain substring checks. It must cover the same fields as matchesPost: the
 * full scan uses matchesPost and narrowing uses this text, so a mismatch would
 * make results depend on which path served the query.
 */
function buildSearchText(
    post: PostHistoryRecord,
    channelMetadata: Pick<ChannelMetadataCache, "name" | "about"> | null,
    sensitiveBody = "",
    target: NostrEvent | null | undefined = null,
): string {
    return [
        isRepostOuterKind(post.kind) ? "" : post.content,
        ...(target ? [getEventReadableText(target), target.id, target.pubkey, target.tags.flat().join(" "),
            ...(isMetadataKind(target.kind) ? [] : extractPostHistoryMedia(target)).flatMap((media) => [media.url, media.alt ?? ""])] : []),
        sensitiveBody,
        post.eventId,
        String(post.kind),
        post.tags.flat().join(" "),
        ...post.media.flatMap((media) => [media.url, media.alt ?? ""]),
        getSearchChannelId(post, target) ?? "",
        post.relayHints.join(" "),
        post.acceptedRelays.join(" "),
        post.fetchedRelays?.join(" ") ?? "",
        channelMetadata?.name ?? "",
        channelMetadata?.about ?? "",
    ]
        .join("\n")
        .toLowerCase();
}

type SensitivePayloadCandidate = {
    structure: NostrEvent;
    payloadId: string;
    historyEventId: string;
};

type BatchMatchResult = {
    matches: PostHistoryRecord[];
    /** Search texts aligned with matches, or null once the cache limit is exceeded. */
    matchSearchTexts: string[] | null;
};

/** Map history event ids to the verified sensitive payload bodies of their structures. */
function resolveSensitiveBodies(
    candidates: readonly SensitivePayloadCandidate[],
    payloadRecords: readonly SensitivePayloadRecord[],
): Map<string, string> {
    const payloadById = new Map(payloadRecords.map((record) => [record.id, record]));
    const bodyByStructureId = new Map<string, string>();
    for (const { structure, payloadId, historyEventId } of candidates) {
        const record = payloadById.get(payloadId);
        if (!record || record.deletedAt !== undefined) continue;
        const payload = record.rawEvent as NostrEvent;
        if (verifySensitivePayloadLink(structure, payload, payloadId)) {
            bodyByStructureId.set(historyEventId, payload.content);
        }
    }
    return bodyByStructureId;
}

/**
 * Narrow a cached parent result to the posts whose search text contains every
 * token the parent query did not already guarantee. Order is preserved.
 */
function narrowBySearchTexts(
    parent: ResolvedSearchCacheEntry & { searchTexts: string[] },
    queryTokens: readonly string[],
): { filteredPosts: PostHistoryRecord[]; searchTexts: string[] } {
    const parentTokenSet = new Set(parent.queryTokens);
    const remainingTokens = sortTokensBySelectivity(
        queryTokens.filter((token) => !parentTokenSet.has(token)),
    );
    const filteredPosts: PostHistoryRecord[] = [];
    const searchTexts: string[] = [];
    for (let i = 0; i < parent.filteredPosts.length; i += 1) {
        const searchText = parent.searchTexts[i];
        if (remainingTokens.every((token) => searchText.includes(token))) {
            filteredPosts.push(parent.filteredPosts[i]);
            searchTexts.push(searchText);
        }
    }
    return { filteredPosts, searchTexts };
}

function hasSearchTexts(
    entry: ResolvedSearchCacheEntry,
): entry is ResolvedSearchCacheEntry & { searchTexts: string[] } {
    return entry.searchTexts !== null;
}

export class PostHistoryLocalSearchService {
    private resolvedCacheEntries: ResolvedSearchCacheEntry[] = [];
    private cachedChannelMetadataScope: {
        pubkeyHex: string;
        revision: SearchRevisionSnapshot;
        byId: Map<string, CachedChannelMetadataText | null>;
    } | null = null;
    private inFlightEntry: InFlightSearchEntry | null = null;
    private runtimeCacheToken = 0;

    constructor(
        private postHistoryRepositoryImpl: Pick<PostHistoryRepository, "getSearchScanChunk"> =
            postHistoryRepository,
        private channelMetadataRepositoryImpl: Pick<
            ChannelMetadataRepository,
            "getMany"
        > = channelMetadataRepository,
        private sensitivePayloadRepositoryImpl: Pick<SensitivePayloadRepository, "getByIds"> =
            sensitivePayloadRepository,
    ) { }

    clearCache(): void {
        this.resolvedCacheEntries = [];
        this.cachedChannelMetadataScope = null;
        this.inFlightEntry = null;
        this.runtimeCacheToken += 1;
    }

    private pruneResolvedCache(pubkeyHex: string, revision: SearchRevisionSnapshot): void {
        this.resolvedCacheEntries = this.resolvedCacheEntries.filter(
            (entry) =>
                entry.pubkeyHex === pubkeyHex
                && areRevisionSnapshotsEqual(entry.revision, revision),
        );
        if (
            this.cachedChannelMetadataScope
            && (
                this.cachedChannelMetadataScope.pubkeyHex !== pubkeyHex
                || !areRevisionSnapshotsEqual(this.cachedChannelMetadataScope.revision, revision)
            )
        ) {
            this.cachedChannelMetadataScope = null;
        }
    }

    private findExactCacheEntry(
        pubkeyHex: string,
        normalizedQueryKey: string,
        revision: SearchRevisionSnapshot,
    ): ResolvedSearchCacheEntry | null {
        const index = this.resolvedCacheEntries.findIndex(
            (entry) =>
                entry.pubkeyHex === pubkeyHex
                && entry.normalizedQueryKey === normalizedQueryKey
                && areRevisionSnapshotsEqual(entry.revision, revision),
        );
        if (index < 0) return null;
        const entry = this.resolvedCacheEntries[index];
        if (index < this.resolvedCacheEntries.length - 1) {
            this.resolvedCacheEntries.splice(index, 1);
            this.resolvedCacheEntries.push(entry);
        }
        return entry;
    }

    private findBestSupersetCacheEntry(
        pubkeyHex: string,
        queryTokens: readonly string[],
        revision: SearchRevisionSnapshot,
    ): ResolvedSearchCacheEntry | null {
        let best: ResolvedSearchCacheEntry | null = null;
        for (const entry of this.resolvedCacheEntries) {
            if (
                entry.pubkeyHex !== pubkeyHex
                || !areRevisionSnapshotsEqual(entry.revision, revision)
                || !isNarrowingQuery(entry.queryTokens, queryTokens)
            ) {
                continue;
            }
            if (!best || entry.filteredPosts.length < best.filteredPosts.length) {
                best = entry;
            }
        }
        return best;
    }

    private storeResolvedCacheEntry(entry: ResolvedSearchCacheEntry): void {
        const nextEntries = this.resolvedCacheEntries.filter(
            (cached) =>
                cached.pubkeyHex === entry.pubkeyHex
                && areRevisionSnapshotsEqual(cached.revision, entry.revision)
                && cached.normalizedQueryKey !== entry.normalizedQueryKey,
        );
        nextEntries.push(entry);
        while (nextEntries.length > MAX_RESOLVED_CACHE_ENTRIES) {
            nextEntries.shift();
        }
        let totalSearchTexts = 0;
        for (const cached of nextEntries) {
            totalSearchTexts += cached.searchTexts?.length ?? 0;
        }
        for (
            let i = 0;
            i < nextEntries.length - 1 && totalSearchTexts > MAX_TOTAL_CACHED_SEARCH_TEXTS;
            i += 1
        ) {
            const cached = nextEntries[i];
            if (cached.searchTexts) {
                totalSearchTexts -= cached.searchTexts.length;
                cached.searchTexts = null;
            }
        }
        this.resolvedCacheEntries = nextEntries;
    }

    private getChannelMetadataMap(
        pubkeyHex: string,
        revision: SearchRevisionSnapshot,
    ): Map<string, CachedChannelMetadataText | null> {
        if (
            this.cachedChannelMetadataScope
            && this.cachedChannelMetadataScope.pubkeyHex === pubkeyHex
            && areRevisionSnapshotsEqual(this.cachedChannelMetadataScope.revision, revision)
        ) {
            return this.cachedChannelMetadataScope.byId;
        }
        const byId = new Map<string, CachedChannelMetadataText | null>();
        this.cachedChannelMetadataScope = {
            pubkeyHex,
            revision,
            byId,
        };
        return byId;
    }

    private assertBuildActive(entry: InFlightSearchEntry): void {
        if (this.inFlightEntry !== entry || this.runtimeCacheToken !== entry.runtimeCacheToken) {
            throw new DOMException("Post history search was superseded", "AbortError");
        }
    }

    private dispatchListenerProgress(
        entry: InFlightSearchEntry,
        listener: SearchProgressListener,
        phase: SearchLocalPostsProgress["phase"] = "partial",
    ): Promise<void> | null {
        this.assertBuildActive(entry);
        const count = Math.min(listener.pageSize, entry.filteredPosts.length);
        if (phase === "partial" && count <= listener.publishedCount) return null;
        listener.publishedCount = count;
        const result = listener.onProgress({ phase, items: entry.filteredPosts.slice(0, count) });
        if (result && typeof (result as PromiseLike<void>).then === "function") {
            return Promise.resolve(result);
        }
        return null;
    }

    private async notifyListener(
        entry: InFlightSearchEntry,
        listener: SearchProgressListener,
        phase: SearchLocalPostsProgress["phase"] = "partial",
    ): Promise<void> {
        const pending = this.dispatchListenerProgress(entry, listener, phase);
        if (pending) {
            await pending;
        }
    }

    private async filterBatch(
        entry: InFlightSearchEntry,
        posts: PostHistoryRecord[],
        searchTokens: readonly string[],
        channelMetadataById: Map<string, CachedChannelMetadataText | null>,
        relayLowerCache: Map<string, string>,
    ): Promise<BatchMatchResult> {
        // Keyed by batch index: a verified target, or null to exclude the post.
        // Reposts missing from the map are matched on their outer fields only.
        let repostTargets: Map<number, NostrEvent | null> | null = null;
        const structures: SensitivePayloadCandidate[] = [];
        const uncachedChannelIds = new Set<string>();
        const needsSearchText = entry.searchTexts !== null;

        /** Queue lookups for the post's own event, or for a repost's verified target. */
        const queueLookups = (
            post: PostHistoryRecord,
            verifiedTarget: NostrEvent | null,
            channelId: string | undefined,
        ) => {
            const reference = getSensitivePayloadReference(verifiedTarget ?? post);
            if (reference && isPostHistoryRawEventConsistent(post.rawEvent, post)) {
                structures.push({
                    structure: verifiedTarget ?? post.rawEvent,
                    payloadId: reference.eventId,
                    historyEventId: post.eventId,
                });
            }
            if (channelId && !channelMetadataById.has(channelId)) {
                uncachedChannelIds.add(channelId);
            }
        };

        for (let i = 0; i < posts.length; i += 1) {
            const post = posts[i];
            if (!isRepostOuterKind(post.kind)) {
                queueLookups(post, null, post.channelEventId);
                continue;
            }

            const candidate = getRepostCandidateTarget(post);
            if (!candidate) continue;

            const decision = classifyRepostCandidate(
                post,
                candidate,
                searchTokens,
                channelMetadataById,
                relayLowerCache,
                needsSearchText,
            );
            if (decision === "match-outer-only") continue;

            const target = decision === "skip" ? null : verifyRepostCandidateTarget(post, candidate);
            if (!target && decision === "verify-for-search-text") continue;
            repostTargets ??= new Map();
            repostTargets.set(i, target);

            if (target && (decision === "verify-for-external" || needsSearchText)) {
                queueLookups(post, target, extractPostHistoryChannelReference(target).channelEventId);
            }
        }

        const channelEventIds = Array.from(uncachedChannelIds);
        let bodyByStructureId: Map<string, string> | null = null;

        if (structures.length > 0 || channelEventIds.length > 0) {
            const [payloadRecords, channelRecords] = await Promise.all([
                structures.length > 0
                    ? this.sensitivePayloadRepositoryImpl.getByIds(
                        structures.map(({ payloadId }) => payloadId),
                    )
                    : Promise.resolve(null),
                channelEventIds.length > 0
                    ? this.channelMetadataRepositoryImpl.getMany(channelEventIds)
                    : Promise.resolve(null),
            ]);
            this.assertBuildActive(entry);

            if (channelRecords !== null) {
                for (let i = 0; i < channelEventIds.length; i += 1) {
                    channelMetadataById.set(channelEventIds[i], null);
                }
                for (let i = 0; i < channelRecords.length; i += 1) {
                    const record = channelRecords[i];
                    channelMetadataById.set(record.channelEventId, toCachedChannelMetadata(record));
                }
            }

            if (payloadRecords !== null && payloadRecords.length > 0) {
                bodyByStructureId = resolveSensitiveBodies(structures, payloadRecords);
            }
        }

        return this.collectMatches(
            entry,
            posts,
            searchTokens,
            channelMetadataById,
            repostTargets,
            bodyByStructureId,
            relayLowerCache,
        );
    }

    private collectMatches(
        entry: InFlightSearchEntry,
        posts: PostHistoryRecord[],
        searchTokens: readonly string[],
        channelMetadataById: Map<string, CachedChannelMetadataText | null>,
        repostTargets: Map<number, NostrEvent | null> | null,
        bodyByStructureId: Map<string, string> | null,
        relayLowerCache: Map<string, string>,
    ): BatchMatchResult {
        const matches: PostHistoryRecord[] = [];
        let matchSearchTexts: string[] | null = entry.searchTexts !== null ? [] : null;
        for (let i = 0; i < posts.length; i += 1) {
            const target = repostTargets?.get(i);
            if (target === null) continue;
            const post = posts[i];
            const channelId = getSearchChannelId(post, target);
            const channelMetadata = channelId
                ? channelMetadataById.get(channelId) ?? null
                : null;
            const sensitiveBody = bodyByStructureId?.get(post.eventId) ?? "";

            if (!matchesPost(
                post,
                searchTokens,
                channelId,
                channelMetadata,
                sensitiveBody,
                target,
                relayLowerCache,
            )) {
                continue;
            }

            matches.push(post);
            if (matchSearchTexts !== null) {
                if (entry.filteredPosts.length + matches.length <= MAX_CACHED_SEARCH_TEXT_POSTS) {
                    matchSearchTexts.push(
                        buildSearchText(post, channelMetadata, sensitiveBody, target),
                    );
                } else {
                    matchSearchTexts = null;
                }
            }
        }
        return { matches, matchSearchTexts };
    }

    private async buildFilteredPosts(
        entry: InFlightSearchEntry,
        queryTokens: string[],
        retryOnRevisionChange: boolean,
        preferFastFirstChunk: boolean,
        candidatePosts?: readonly PostHistoryRecord[],
    ): Promise<PostHistoryRecord[]> {
        const channelMetadataById = this.getChannelMetadataMap(entry.pubkeyHex, entry.revision);
        const searchTokens = sortTokensBySelectivity(queryTokens);
        const relayLowerCache = new Map<string, string>();
        let cursor: PostHistoryTimelineCursor | undefined;
        let candidateOffset = 0;
        const pendingNotifications: Promise<void>[] = [];
        let hasNotificationError = false;
        let notificationError: unknown = null;

        while (true) {
            if (hasNotificationError) {
                throw notificationError;
            }
            this.assertBuildActive(entry);

            let items: PostHistoryRecord[];
            let nextCursor: PostHistoryTimelineCursor | null = null;
            let hasMore = false;

            if (candidatePosts) {
                const sliceEnd = Math.min(candidatePosts.length, candidateOffset + SEARCH_SCAN_CHUNK_SIZE);
                items = candidatePosts.slice(candidateOffset, sliceEnd);
                candidateOffset = sliceEnd;
                hasMore = candidateOffset < candidatePosts.length;
            } else {
                const limit = cursor === undefined && preferFastFirstChunk
                    ? INITIAL_PROGRESS_SCAN_CHUNK_SIZE
                    : SEARCH_SCAN_CHUNK_SIZE;
                const chunk = await this.postHistoryRepositoryImpl.getSearchScanChunk({
                    pubkeyHex: entry.pubkeyHex,
                    cursor,
                    limit,
                });
                items = chunk.items;
                nextCursor = chunk.nextCursor;
                hasMore = chunk.hasMore;
            }

            this.assertBuildActive(entry);
            const { matches, matchSearchTexts } = await this.filterBatch(
                entry,
                items,
                searchTokens,
                channelMetadataById,
                relayLowerCache,
            );
            const isStable = areRevisionSnapshotsEqual(
                entry.revision,
                getRevisionSnapshot(entry.pubkeyHex),
            );
            if (!isStable && retryOnRevisionChange) break;

            entry.filteredPosts.push(...matches);
            if (matchSearchTexts === null) {
                entry.searchTexts = null;
            } else if (entry.searchTexts !== null) {
                entry.searchTexts.push(...matchSearchTexts);
            }
            if (isStable) {
                for (const listener of entry.listeners) {
                    const pending = this.dispatchListenerProgress(entry, listener);
                    if (pending) {
                        pendingNotifications.push(
                            pending.catch((error) => {
                                if (!hasNotificationError) {
                                    hasNotificationError = true;
                                    notificationError = error;
                                }
                            }),
                        );
                    }
                }
            }
            this.assertBuildActive(entry);
            if (!hasMore || (!candidatePosts && !nextCursor)) break;
            cursor = nextCursor ?? undefined;
        }

        if (pendingNotifications.length > 0) {
            await Promise.all(pendingNotifications);
        }
        if (hasNotificationError) {
            throw notificationError;
        }

        return entry.filteredPosts;
    }

    private startFilteredPostsBuild(
        pubkeyHex: string,
        normalizedQueryKey: string,
        queryTokens: string[],
        revision: SearchRevisionSnapshot,
        preferFastFirstChunk: boolean,
        candidatePosts?: readonly PostHistoryRecord[],
    ): InFlightSearchEntry {
        const identity = Symbol("post-history-local-search");
        const runtimeCacheToken = this.runtimeCacheToken;
        const entry: InFlightSearchEntry = {
            identity,
            runtimeCacheToken,
            pubkeyHex,
            normalizedQueryKey,
            queryTokens,
            revision,
            promise: Promise.resolve([] as PostHistoryRecord[]),
            filteredPosts: [],
            searchTexts: [],
            listeners: new Set(),
        };
        this.inFlightEntry = entry;

        entry.promise = (async () => {
            let attemptRevision = revision;

            for (let attempt = 0; attempt < 2; attempt += 1) {
                const filteredPosts = await this.buildFilteredPosts(
                    entry,
                    queryTokens,
                    attempt === 0,
                    preferFastFirstChunk,
                    attempt === 0 ? candidatePosts : undefined,
                );
                this.assertBuildActive(entry);
                const completedRevision = getRevisionSnapshot(pubkeyHex);
                const isStable = areRevisionSnapshotsEqual(
                    attemptRevision,
                    completedRevision,
                );

                if (
                    isStable
                    && this.inFlightEntry?.identity === identity
                    && this.runtimeCacheToken === runtimeCacheToken
                ) {
                    this.storeResolvedCacheEntry({
                        pubkeyHex,
                        normalizedQueryKey,
                        queryTokens,
                        revision: attemptRevision,
                        filteredPosts,
                        searchTexts: entry.searchTexts,
                    });
                }

                if (isStable || attempt === 1) {
                    return filteredPosts;
                }

                attemptRevision = completedRevision;
                if (
                    this.inFlightEntry?.identity === identity
                    && this.runtimeCacheToken === runtimeCacheToken
                ) {
                    entry.revision = attemptRevision;
                }
                entry.filteredPosts = [];
                entry.searchTexts = [];
                for (const listener of entry.listeners) {
                    await this.notifyListener(entry, listener, "reset");
                }
            }

            return [];
        })().finally(() => {
            if (this.inFlightEntry?.identity === identity) {
                this.inFlightEntry = null;
            }
        });
        // Prevent unhandled rejection warnings when a synchronous listener error
        // unwinds searchLocalPosts before entry.promise settles.
        entry.promise.catch(() => undefined);
        this.inFlightEntry = entry;
        return entry;
    }

    async searchLocalPosts(
        options: SearchLocalPostsOptions,
    ): Promise<SearchLocalPostsResult> {
        const queryTokens = normalizeQueryTokens(options.query);
        if (!options.pubkeyHex || queryTokens.length === 0) {
            return {
                items: [],
                total: 0,
                hasNext: false,
            };
        }

        const page = normalizePageNumber(options.page);
        const pageSize = normalizePageSize(options.pageSize);
        const pubkeyHex = options.pubkeyHex;
        const normalizedQueryKey = getNormalizedQueryKey(queryTokens);
        const revision = getRevisionSnapshot(pubkeyHex);
        if (this.inFlightEntry && (
            this.inFlightEntry.pubkeyHex !== pubkeyHex
            || this.inFlightEntry.normalizedQueryKey !== normalizedQueryKey
            || !areRevisionSnapshotsEqual(this.inFlightEntry.revision, revision)
        )) {
            this.inFlightEntry = null;
        }
        this.pruneResolvedCache(pubkeyHex, revision);

        let filteredPosts: PostHistoryRecord[];
        const exactCacheEntry = this.findExactCacheEntry(
            pubkeyHex,
            normalizedQueryKey,
            revision,
        );
        if (exactCacheEntry) {
            filteredPosts = exactCacheEntry.filteredPosts;
        } else {
            const supersetEntry = this.findBestSupersetCacheEntry(
                pubkeyHex,
                queryTokens,
                revision,
            );
            // A narrowing query can only match a subset of a cached parent
            // result at the same revision. This branch runs synchronously, so
            // the revision cannot change before the derived entry is stored.
            const narrowed = supersetEntry && supersetEntry.filteredPosts.length === 0
                ? { filteredPosts: [], searchTexts: [] }
                : supersetEntry && hasSearchTexts(supersetEntry)
                    ? narrowBySearchTexts(supersetEntry, queryTokens)
                    : null;
            if (narrowed) {
                this.storeResolvedCacheEntry({
                    pubkeyHex,
                    normalizedQueryKey,
                    queryTokens,
                    revision,
                    ...narrowed,
                });
                filteredPosts = narrowed.filteredPosts;
            } else {
                const preferFastFirstChunk = page === 1 && typeof options.onProgress === "function";
                const inFlightEntry = this.inFlightEntry;
                const entry = inFlightEntry
                    && inFlightEntry.runtimeCacheToken === this.runtimeCacheToken
                    && inFlightEntry.pubkeyHex === pubkeyHex
                    && inFlightEntry.normalizedQueryKey === normalizedQueryKey
                    && areRevisionSnapshotsEqual(inFlightEntry.revision, revision)
                    ? inFlightEntry
                    // Without cached search texts, rescan only the parent's posts.
                    : this.startFilteredPostsBuild(
                        pubkeyHex,
                        normalizedQueryKey,
                        queryTokens,
                        revision,
                        preferFastFirstChunk,
                        supersetEntry?.filteredPosts,
                    );
                const listener: SearchProgressListener | null = page === 1 && options.onProgress
                    ? { pageSize, publishedCount: 0, onProgress: options.onProgress }
                    : null;
                if (listener) entry.listeners.add(listener);
                try {
                    const initialNotification = listener
                        ? this.dispatchListenerProgress(entry, listener)
                        : null;
                    const [posts] = await Promise.all([
                        entry.promise,
                        initialNotification ?? Promise.resolve(),
                    ]);
                    filteredPosts = posts;
                } finally {
                    if (listener) entry.listeners.delete(listener);
                }
            }
        }

        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;

        return {
            items: filteredPosts.slice(startIndex, endIndex),
            total: filteredPosts.length,
            hasNext: endIndex < filteredPosts.length,
        };
    }
}

export const postHistoryLocalSearchService =
    new PostHistoryLocalSearchService();
