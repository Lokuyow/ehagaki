import { chunkArray } from "./utils/arrayUtils";
import { RelayOperation } from "./relay/operation";
import { ehagakiDb } from "./storage/ehagakiDb";
import { getPostHistoryChildWriteGeneration } from "./storage/postHistoryLocalWriteScope";
import {
    createRxBackwardReq,
    Nip11Registry,
    type ConnectionStatePacket,
    type ErrorPacket,
    type MessagePacket,
    type RxNostr,
} from "rx-nostr";
import { FALLBACK_RELAYS } from "./relayLists";
import { getNip65RelayDirectory } from "./nip65RelayDirectory";
import {
    getHostReadRelayDefaults,
    isHostRelayConfigActive,
    mergeHostReadDefaultsWithHints,
} from "./hostRelayRuntime";
import {
    postHistoryDirectReplyRepairSaveService,
    type PostHistoryDirectReplyRepairItem,
    type PostHistoryDirectReplyRepairSaveService,
    type PostHistoryDirectReplyRepairSaveTask,
} from "./postHistoryDirectReplyRepairSaveService";
import { isSameSignedNostrEvent } from "./postHistoryEventUtils";
import {
    parsePostHistoryThreadReferences,
} from "./postHistoryNip10Utils";
import { matchesReactionReferenceTarget, type ReactionReferenceTarget } from "./reactionReference";
import { isPostReactionLikeKind, parseInteractionTargetReference } from "./interactionTargetReference";
import { isZapTargetKind } from "./zap/zapCapability";
import { ZAP_RECEIPT_KIND } from "./zap/zapReceipt";
import {
    buildPostHistoryDirectReplyParentContext,
    validatePostHistoryDirectReplyRelation,
} from "./postHistoryDirectReplyRelationUtils";
import { RelayConfigUtils } from "./relayConfigUtils";
import type { PostHistoryRecord } from "./storage/ehagakiDb";
import {
    postHistoryChildInteractionsRepository,
    type PostHistoryChildInteractionItem,
    type PostHistoryChildInteractionsRepository,
} from "./storage/postHistoryChildInteractionsRepository";
import type { NostrEvent, RelayConfig } from "./types";
import { usePostHistoryRelayEvents } from "./postHistoryRawEventVerification";
import type { PostHistoryRelationKind } from "./postHistoryRelationLifecycleTypes";
import {
    POST_HISTORY_RELATION_REPAIR_KINDS,
    normalizePostHistoryRelationKinds,
} from "./postHistoryRelationRefreshContracts";

export const POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_PARENT_LIMIT = 150;
export const POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_CHUNK_SIZE = 30;
export const POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_FALLBACK_CHUNK_SIZE = 10;
export const POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_CONCURRENCY = 2;
export const POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_FETCH_LIMIT = 250;
export const POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_FETCH_TIMEOUT_MS = 6_000;
const POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_RELAY_LIMIT = 8;
/** Older pages read from one relay, so a post with endless reactions stays bounded. */
export const POST_HISTORY_RELATED_REACTION_OLDER_PAGE_LIMIT = 20;
/** No further older page is requested after this long. */
export const POST_HISTORY_RELATED_REACTION_OLDER_PAGES_TIME_LIMIT_MS = 30_000;
/** A smaller first page is taken as the relay's complete answer: result limits this low are not expected. */
export const POST_HISTORY_RELATED_REACTION_OLDER_PAGE_MIN_COUNT = 50;
/** Relays read in addition to the ones the first request asked. */
export const POST_HISTORY_RELATED_REACTION_EXTRA_RELAY_LIMIT = 10;
/** Times one relay may fail or time out before the rest of its pages is given up. */
const POST_HISTORY_RELATED_REACTION_OLDER_PAGE_RETRIES = 2;
const POST_HISTORY_RELATED_REACTION_OLDER_PAGE_RETRY_DELAY_MS = 500;
const POST_HISTORY_RELATED_REACTION_AUTHOR_LOOKUP_TIMEOUT_MS = 3_000;
const DEFAULT_VISIBLE_RANGE_RELATION_KINDS: PostHistoryRelationKind[] =
    POST_HISTORY_RELATION_REPAIR_KINDS;

export interface PostHistoryVisibleRangeChildInteractionRepairRequest {
    ownerPubkeyHex: string;
    visiblePosts: PostHistoryRecord[];
    relayConfig?: RelayConfig | null;
    isActive?: () => boolean;
}

export interface PostHistoryVisibleRangeRelationRepairRequest
    extends PostHistoryVisibleRangeChildInteractionRepairRequest {
    relationKinds?: PostHistoryRelationKind[];
    quoteVisibleRangeRepairExecutor?: (
        rxNostr: RxNostr,
        params: PostHistoryVisibleRangeRelationRepairRequest,
    ) => Promise<void>;
}

export interface PostHistoryVisibleRangeChildInteractionRepairResult {
    status: "success" | "partial" | "cancelled";
    targetParentEventIds: string[];
    checkedParentEventIds: string[];
    savedParentEventIds: string[];
    savedDirectReplyCount: number;
    attemptedChunkCount: number;
    saturatedChunkCount: number;
    incompleteParentEventIds: string[];
    deletionConfirmationIncomplete: boolean;
}

export interface PostHistoryVisibleRangeChildInteractionRepairTask {
    promise: Promise<PostHistoryVisibleRangeChildInteractionRepairResult>;
    cancel: () => void;
}

export interface PostHistoryVisibleRangeRelationRepairResult
    extends PostHistoryVisibleRangeChildInteractionRepairResult {
    relationKinds: PostHistoryRelationKind[];
    quoteRepairApplied: boolean;
}

export interface PostHistoryVisibleRangeRelationRepairTask {
    promise: Promise<PostHistoryVisibleRangeRelationRepairResult>;
    cancel: () => void;
}

export interface PostHistoryVisibleRangeChildInteractionRepairServiceDeps {
    directReplySaveService?: Pick<PostHistoryDirectReplyRepairSaveService, "saveRepairDirectReplies">;
    childInteractionsRepository?: Pick<PostHistoryChildInteractionsRepository, "upsertChildInteractions">;
    quoteVisibleRangeRepairExecutor?: (
        rxNostr: RxNostr,
        params: PostHistoryVisibleRangeRelationRepairRequest,
    ) => Promise<void>;
    console?: Pick<Console, "warn" | "error">;
    setTimeoutFn?: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>;
    clearTimeoutFn?: (id: ReturnType<typeof setTimeout>) => void;
    now?: () => number;
    /** Largest result limit the relay is already known to advertise (NIP-11). Must not fetch. */
    getKnownRelayMaxLimit?: (relayUrl: string) => number | undefined;
    /** Relays likely to hold more reactions to these authors' posts. */
    lookUpReactionRelays?: (rxNostr: RxNostr, authorPubkeys: string[]) => Promise<string[]>;
}

type CandidateFetchStatus = "success" | "partial" | "error" | "cancelled";

type CandidateRelayPlan = {
    destinationRelayUrls: string[];
    coverageRelayUrls: string[];
};

type CandidateTarget = {
    eventId: string;
    kind: number;
    relayHints?: string[];
    overflowRelayHints?: string[];
    acceptedRelays?: string[];
    fetchedRelays?: string[];
    reactionTarget?: ReactionReferenceTarget;
};

export interface PostHistoryRelatedReactionTarget extends ReactionReferenceTarget {
    relayHints: string[];
    /** Hints beyond the usual limit. Asked only when older pages are read. */
    overflowRelayHints?: string[];
}

export interface PostHistoryRelatedReactionOlderPages {
    /**
     * `buildPostHistoryOlderReactionsKey` of every relay already read to its end.
     * Owned by the caller and added to here, so a retry skips those relays.
     */
    completedKeys: Set<string>;
    /** New reactions were saved while older pages are still being read. */
    onSaved?: () => void;
}

export interface PostHistoryRelatedReactionRepairRequest {
    targets: PostHistoryRelatedReactionTarget[];
    relayConfig?: RelayConfig | null;
    isActive?: () => boolean;
    /**
     * When a relay cuts its answer at the result limit, read its older pages too.
     * Nothing changes for targets whose reactions fit in one answer.
     */
    olderPages?: PostHistoryRelatedReactionOlderPages;
}

export interface PostHistoryRelatedReactionRepairTask {
    promise: Promise<{
        status: "success" | "partial" | "cancelled";
        targetEventIds: string[];
    }>;
    cancel: () => void;
}

/** Raw events one relay sent for one request. */
type RelayPage = {
    count: number;
    newestCreatedAt: number;
    oldestCreatedAt: number;
    eventIds: Set<string>;
};

type CandidateFetchResult = {
    status: CandidateFetchStatus;
    items: Array<{ event: NostrEvent; relayUrls: string[] }>;
    rawCount: number;
    requiresFallback: boolean;
    coverageSaturated: boolean;
    fetchedAt: number;
    relayUrls: string[];
    eoseRelayUrls: string[];
    closedRelayUrls: string[];
    errorRelayUrls: string[];
    downRelayUrls: string[];
    perRelayRawCounts: Array<{ relayUrl: string; rawCount: number }>;
    /** Filled only for `trackRelayPages` requests. */
    relayPages: Map<string, RelayPage>;
};

type CandidateFetchTask = {
    promise: Promise<CandidateFetchResult>;
    cancel: () => void;
};

type EventAccumulator = {
    event: NostrEvent;
    relayUrls: Set<string>;
};

type SubscriptionLike = {
    unsubscribe?: () => void;
};

type ParentChunk = {
    posts: PostHistoryRecord[];
    depth: 0 | 1;
};

type PostHistoryVisibleRangeChildInteractionItem = {
    parentEventId: string;
    event: NostrEvent;
    relayUrls: string[];
    reactionTarget?: ReactionReferenceTarget;
};

type VisibleRangeRepairInclusionOptions = {
    includeDirectReplies: boolean;
    includeReactions: boolean;
    trackRelayPages?: boolean;
    /** Read only this relay, up to and including `until`, or from its newest event. */
    olderPage?: { relayUrl: string; until?: number };
};

const EMPTY_RESULT: PostHistoryVisibleRangeChildInteractionRepairResult = {
    status: "success",
    targetParentEventIds: [],
    checkedParentEventIds: [],
    savedParentEventIds: [],
    savedDirectReplyCount: 0,
    attemptedChunkCount: 0,
    saturatedChunkCount: 0,
    incompleteParentEventIds: [],
    deletionConfirmationIncomplete: false,
};

function buildVisibleRangeRelationRepairRxReqId(): string {
    const randomValue = Math.random().toString(36).slice(2, 10);
    return `post-history-visible-relation-repair-${Date.now().toString(36)}-${randomValue}`;
}

export function buildPostHistoryOlderReactionsKey(targetEventId: string, relayUrl: string): string {
    return `${targetEventId}:${relayUrl}`;
}

/** The authors' read relays, where NIP-65 clients send reactions, and the app's defaults. */
async function lookUpReactionRelays(rxNostr: RxNostr, authorPubkeys: string[]): Promise<string[]> {
    const deadlineAt = Date.now() + POST_HISTORY_RELATED_REACTION_AUTHOR_LOOKUP_TIMEOUT_MS;
    const directory = getNip65RelayDirectory(rxNostr);
    const entries = await Promise.all(authorPubkeys.map((pubkey) => directory.lookup(pubkey, { deadlineAt })));
    return [
        ...entries.flatMap((entry) => entry.readRelays),
        ...(isHostRelayConfigActive() ? [] : FALLBACK_RELAYS),
    ];
}

function toUniqueDirectReplyOwnerPosts(
    ownerPubkeyHex: string,
    posts: PostHistoryRecord[],
): PostHistoryRecord[] {
    const postsByEventId = new Map<string, PostHistoryRecord>();
    for (const post of posts) {
        if (
            ![1, 42, 1111].includes(post.kind)
            || post.pubkeyHex !== ownerPubkeyHex
            || !post.eventId
            || postsByEventId.has(post.eventId)
        ) {
            continue;
        }

        postsByEventId.set(post.eventId, post);
        if (postsByEventId.size >= POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_PARENT_LIMIT) {
            break;
        }
    }

    return Array.from(postsByEventId.values());
}

function buildInitialParentChunks(
    posts: PostHistoryRecord[],
    options: VisibleRangeRepairInclusionOptions,
): ParentChunk[] {
    if (!options.includeDirectReplies) {
        return chunkArray(
            posts,
            POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_CHUNK_SIZE,
        ).map((chunk) => ({ posts: chunk, depth: 0 }));
    }

    return ([1, 42, 1111] as const).flatMap((kind) =>
        chunkArray(
            posts.filter((post) => post.kind === kind),
            POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_CHUNK_SIZE,
        ).map((chunk) => ({ posts: chunk, depth: 0 as const }))
    );
}

function toResultItems(eventsById: Map<string, EventAccumulator>) {
    return Array.from(eventsById.values())
        .map((item) => ({
            event: item.event,
            relayUrls: Array.from(item.relayUrls).sort((left, right) => left.localeCompare(right)),
        }))
        .sort((left, right) => {
            if (left.event.created_at !== right.event.created_at) {
                return right.event.created_at - left.event.created_at;
            }

            return left.event.id.localeCompare(right.event.id);
        });
}

export class PostHistoryVisibleRangeChildInteractionRepairService {
    private directReplySaveService: Pick<PostHistoryDirectReplyRepairSaveService, "saveRepairDirectReplies">;
    private childInteractionsRepository: Pick<PostHistoryChildInteractionsRepository, "upsertChildInteractions">;
    private quoteVisibleRangeRepairExecutor:
        | ((rxNostr: RxNostr, params: PostHistoryVisibleRangeRelationRepairRequest) => Promise<void>)
        | undefined;
    private console: Pick<Console, "warn" | "error">;
    private setTimeoutFn: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>;
    private clearTimeoutFn: (id: ReturnType<typeof setTimeout>) => void;
    private now: () => number;
    private getKnownRelayMaxLimit: (relayUrl: string) => number | undefined;
    private lookUpReactionRelays: (rxNostr: RxNostr, authorPubkeys: string[]) => Promise<string[]>;

    constructor(deps: PostHistoryVisibleRangeChildInteractionRepairServiceDeps = {}) {
        this.directReplySaveService =
            deps.directReplySaveService ?? postHistoryDirectReplyRepairSaveService;
        this.childInteractionsRepository =
            deps.childInteractionsRepository ?? postHistoryChildInteractionsRepository;
        this.quoteVisibleRangeRepairExecutor = deps.quoteVisibleRangeRepairExecutor;
        this.console = deps.console ?? (typeof globalThis.console !== "undefined"
            ? globalThis.console
            : { warn: () => undefined, error: () => undefined });
        this.setTimeoutFn = deps.setTimeoutFn ?? ((fn, ms) => setTimeout(fn, ms));
        this.clearTimeoutFn = deps.clearTimeoutFn ?? ((id) => clearTimeout(id));
        this.now = deps.now ?? Date.now;
        this.getKnownRelayMaxLimit = deps.getKnownRelayMaxLimit
            ?? ((relayUrl) => Nip11Registry.get(relayUrl)?.limitation?.max_limit);
        this.lookUpReactionRelays = deps.lookUpReactionRelays ?? lookUpReactionRelays;
    }

    repairVisibleRangeChildInteractions(
        rxNostr: RxNostr,
        params: PostHistoryVisibleRangeChildInteractionRepairRequest,
    ): PostHistoryVisibleRangeChildInteractionRepairTask {
        return this.repairVisibleRangeChildInteractionsInternal(
            rxNostr,
            params,
            {
                includeDirectReplies: true,
                includeReactions: true,
            },
        );
    }

    repairRelatedCardReactions(
        rxNostr: RxNostr,
        params: PostHistoryRelatedReactionRepairRequest,
    ): PostHistoryRelatedReactionRepairTask {
        let active = true;
        const candidateFetches = new Set<CandidateFetchTask>();
        const isActive = () => active && params.isActive?.() !== false;
        const targetsById = new Map<string, PostHistoryRelatedReactionTarget>();
        for (const target of params.targets) {
            if (!target.eventId) continue;
            const current = targetsById.get(target.eventId);
            targetsById.set(target.eventId, {
                eventId: target.eventId,
                targetAuthorPubkey: target.targetAuthorPubkey ?? current?.targetAuthorPubkey,
                targetKind: target.targetKind ?? current?.targetKind,
                relayHints: RelayConfigUtils.sanitizeExternalRelayUrls([
                    ...(current?.relayHints ?? []),
                    ...target.relayHints,
                ]),
                overflowRelayHints: [
                    ...(current?.overflowRelayHints ?? []),
                    ...(target.overflowRelayHints ?? []),
                ],
            });
        }
        const targets = Array.from(targetsById.values()).slice(
            0,
            POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_PARENT_LIMIT,
        );
        const targetEventIds = targets.map((target) => target.eventId);
        const generationReady = getPostHistoryChildWriteGeneration(ehagakiDb);
        const promise = (async () => {
            if (targets.length === 0) {
                return { status: "success" as const, targetEventIds };
            }
            let partial = false;
            const chunks: CandidateTarget[][] = [];
            for (let index = 0; index < targets.length; index += POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_CHUNK_SIZE) {
                chunks.push(targets.slice(index, index + POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_CHUNK_SIZE)
                    .map((target) => ({
                        eventId: target.eventId,
                        kind: 1,
                        relayHints: target.relayHints,
                        overflowRelayHints: target.overflowRelayHints,
                        reactionTarget: { eventId: target.eventId,
                            targetAuthorPubkey: target.targetAuthorPubkey, targetKind: target.targetKind },
                    })));
            }
            let nextIndex = 0;
            const fetchChunk = async (
                chunk: CandidateTarget[],
                olderPage?: VisibleRangeRepairInclusionOptions["olderPage"],
            ): Promise<CandidateFetchResult> => {
                const task = this.fetchCandidates(rxNostr, chunk, params.relayConfig, {
                    includeDirectReplies: false,
                    includeReactions: true,
                    trackRelayPages: !!params.olderPages,
                    olderPage,
                });
                candidateFetches.add(task);
                const result = await task.promise;
                candidateFetches.delete(task);
                return result;
            };
            /** Returns whether reactions that were not saved before were added. */
            const saveItems = async (
                chunk: CandidateTarget[],
                result: Pick<CandidateFetchResult, "items" | "fetchedAt">,
            ): Promise<boolean> => {
                const reactionItems = this.toReactionItems(
                    chunk.map(target => target.reactionTarget ?? { eventId: target.eventId }), result.items,
                );
                if (reactionItems.length === 0) return false;
                const { insertedCount } = await this.saveReactionInteractions(
                    reactionItems,
                    result.fetchedAt,
                    isActive,
                    await generationReady,
                );
                return insertedCount > 0;
            };
            const repairChunk = async (chunk: CandidateTarget[], depth: 0 | 1): Promise<void> => {
                if (!isActive()) return;
                const result = await fetchChunk(chunk);
                if (!isActive() || result.status === "cancelled") return;
                const fallbackDefersCompleteness = depth === 0 && result.requiresFallback && !params.olderPages;
                if (result.status !== "success" && !fallbackDefersCompleteness) partial = true;
                const saved = await saveItems(chunk, result);
                if (params.olderPages) {
                    if (!this.hasRelayPageAtLimit(result)) return;
                    if (saved) params.olderPages.onSaved?.();
                    const complete = await this.readOlderReactionPages({
                        chunk,
                        firstResult: result,
                        coverageRelayUrls: this.resolveRelayPlan(chunk, params.relayConfig).coverageRelayUrls,
                        extraRelayUrls: [
                            chunk.flatMap((target) => target.overflowRelayHints ?? []),
                            this.lookUpReactionRelays(rxNostr, Array.from(new Set(chunk.flatMap((target) =>
                                target.reactionTarget?.targetAuthorPubkey ?? [])))),
                        ],
                        olderPages: params.olderPages,
                        isActive,
                        fetchPage: (olderPage) => fetchChunk(chunk, olderPage),
                        saveItems: (pageResult) => saveItems(chunk, pageResult),
                    });
                    if (!complete) partial = true;
                    return;
                }
                if (result.requiresFallback) {
                    if (depth === 0) {
                        for (let index = 0; index < chunk.length; index += POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_FALLBACK_CHUNK_SIZE) {
                            await repairChunk(chunk.slice(index, index + POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_FALLBACK_CHUNK_SIZE), 1);
                        }
                    } else if (result.coverageSaturated) {
                        partial = true;
                    }
                }
            };
            const runWorker = async () => {
                while (isActive()) {
                    const chunk = chunks[nextIndex++];
                    if (!chunk) return;
                    await repairChunk(chunk, 0);
                }
            };
            await Promise.all(Array.from({
                length: Math.min(POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_CONCURRENCY, chunks.length),
            }, () => runWorker()));
            return {
                status: !isActive() ? "cancelled" as const : partial ? "partial" as const : "success" as const,
                targetEventIds,
            };
        })();
        return {
            promise,
            cancel: () => {
                active = false;
                candidateFetches.forEach((task) => task.cancel());
            },
        };
    }

    private hasRelayPageAtLimit(result: CandidateFetchResult): boolean {
        return Array.from(result.relayPages).some(([relayUrl, page]) => {
            const maxLimit = this.getKnownRelayMaxLimit(relayUrl);
            return page.count >= Math.min(
                POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_FETCH_LIMIT,
                typeof maxLimit === "number" && maxLimit > 0 ? maxLimit : Infinity,
            );
        });
    }

    /**
     * Reads each relay backwards until it has nothing older. The relays run side by
     * side, one request at a time each. Once one relay cut its answer, the others may
     * have done so at a limit of their own that they do not advertise, so every relay
     * with a sizeable first page is continued, and one that did not finish its first
     * answer is read from the start. Reactions of such a post are also spread over
     * more relays than the first request asks, so `extraRelayUrls` are read as well.
     *
     * Returns false when a coverage relay failed and is worth asking again.
     */
    private async readOlderReactionPages(params: {
        chunk: CandidateTarget[];
        firstResult: CandidateFetchResult;
        coverageRelayUrls: string[];
        /** Each list is read as soon as it is known. */
        extraRelayUrls: Array<string[] | Promise<string[]>>;
        olderPages: PostHistoryRelatedReactionOlderPages;
        isActive: () => boolean;
        fetchPage: (olderPage: { relayUrl: string; until?: number }) => Promise<CandidateFetchResult>;
        saveItems: (result: Pick<CandidateFetchResult, "items" | "fetchedAt">) => Promise<boolean>;
    }): Promise<boolean> {
        const { firstResult, olderPages, isActive } = params;
        const deadlineAt = this.now() + POST_HISTORY_RELATED_REACTION_OLDER_PAGES_TIME_LIMIT_MS;
        let complete = true;

        const readRelay = async (relayUrl: string, firstPage: RelayPage | null): Promise<void> => {
            const completedKeys = params.chunk.map((target) =>
                buildPostHistoryOlderReactionsKey(target.eventId, relayUrl));
            if (completedKeys.every((key) => olderPages.completedKeys.has(key))) return;

            const seenEventIds = new Set(firstPage?.eventIds);
            const itemsById = new Map<string, CandidateFetchResult["items"][number]>();
            let largestPageCount = firstPage?.count ?? 0;
            let until = firstPage?.oldestCreatedAt;
            let hasAnswered = firstPage !== null;
            let retriesLeft = POST_HISTORY_RELATED_REACTION_OLDER_PAGE_RETRIES;
            let failed = false;

            for (
                let pageIndex = 0;
                (until === undefined || until >= 0)
                    && pageIndex < POST_HISTORY_RELATED_REACTION_OLDER_PAGE_LIMIT
                    && this.now() < deadlineAt;
                pageIndex += 1
            ) {
                const result = await params.fetchPage({ relayUrl, until });
                if (!isActive() || result.status === "cancelled") return;
                for (const item of result.items) itemsById.set(item.event.id, item);
                const page = result.relayPages.get(relayUrl);
                if (result.status !== "success") {
                    // A relay that never answered is taken as down; others may only be
                    // slow or limit the request rate, so the same page is asked again.
                    hasAnswered ||= !!page;
                    if (!hasAnswered || retriesLeft === 0) {
                        failed = true;
                        break;
                    }
                    retriesLeft -= 1;
                    await new Promise<void>((resolve) => {
                        this.setTimeoutFn(resolve, POST_HISTORY_RELATED_REACTION_OLDER_PAGE_RETRY_DELAY_MS);
                    });
                    if (!isActive()) return;
                    continue;
                }
                hasAnswered = true;

                // Nothing older is left, or the relay ignores `until`.
                if (!page || (until !== undefined && page.newestCreatedAt > until)) break;
                if (until === undefined && page.count < POST_HISTORY_RELATED_REACTION_OLDER_PAGE_MIN_COUNT) break;

                const knownCount = seenEventIds.size;
                page.eventIds.forEach((eventId) => seenEventIds.add(eventId));
                if (seenEventIds.size > knownCount) {
                    // `until` is inclusive: events of the same second can be split across pages.
                    until = page.oldestCreatedAt;
                } else if (page.count >= largestPageCount) {
                    // A full page of known events: this one second fills it. Step over it.
                    until = page.oldestCreatedAt - 1;
                } else {
                    break;
                }
                largestPageCount = Math.max(largestPageCount, page.count);
            }

            // One write per relay instead of one per page.
            const saved = itemsById.size > 0 && await params.saveItems({
                items: Array.from(itemsById.values()),
                fetchedAt: this.now(),
            });
            if (!isActive()) return;
            if (failed) {
                if (params.coverageRelayUrls.includes(relayUrl)) complete = false;
            } else {
                completedKeys.forEach((key) => olderPages.completedKeys.add(key));
            }
            if (saved) olderPages.onSaved?.();
        };

        const startedRelayUrls = new Set(firstResult.relayUrls);
        const extraRelayLimit = startedRelayUrls.size + POST_HISTORY_RELATED_REACTION_EXTRA_RELAY_LIMIT;
        const readExtraRelays = async (extraRelayUrls: string[] | Promise<string[]>): Promise<void> => {
            const relayUrls = RelayConfigUtils.sanitizeExternalRelayUrls(
                await Promise.resolve(extraRelayUrls).catch(() => []),
            ).filter((relayUrl) => {
                if (startedRelayUrls.has(relayUrl) || startedRelayUrls.size >= extraRelayLimit) return false;
                startedRelayUrls.add(relayUrl);
                return true;
            });
            if (!isActive()) return;
            await Promise.all(relayUrls.map((relayUrl) => readRelay(relayUrl, null)));
        };

        await Promise.all([
            ...firstResult.relayUrls.map(async (relayUrl) => {
                if (!firstResult.eoseRelayUrls.includes(relayUrl)) return readRelay(relayUrl, null);
                const firstPage = firstResult.relayPages.get(relayUrl);
                if (firstPage && firstPage.count >= POST_HISTORY_RELATED_REACTION_OLDER_PAGE_MIN_COUNT) {
                    return readRelay(relayUrl, firstPage);
                }
            }),
            ...params.extraRelayUrls.map(readExtraRelays),
        ]);
        return complete;
    }

    repairVisibleRangeRelations(
        rxNostr: RxNostr,
        params: PostHistoryVisibleRangeRelationRepairRequest,
    ): PostHistoryVisibleRangeRelationRepairTask {
        const relationKinds = normalizePostHistoryRelationKinds(
            params.relationKinds ?? DEFAULT_VISIBLE_RANGE_RELATION_KINDS,
        );
        const childRepairTask = this.repairVisibleRangeChildInteractionsInternal(
            rxNostr,
            params,
            {
                includeDirectReplies: relationKinds.includes("reply"),
                includeReactions: relationKinds.includes("reaction"),
            },
        );

        const promise = (async (): Promise<PostHistoryVisibleRangeRelationRepairResult> => {
            const childResult = await childRepairTask.promise;
            let quoteRepairApplied = false;
            const quoteExecutor =
                params.quoteVisibleRangeRepairExecutor
                ?? this.quoteVisibleRangeRepairExecutor;
            if (
                relationKinds.includes("quote")
                && childResult.status !== "cancelled"
                && params.isActive?.() !== false
                && quoteExecutor
            ) {
                await quoteExecutor(rxNostr, params);
                quoteRepairApplied = true;
            }

            return {
                ...childResult,
                relationKinds,
                quoteRepairApplied,
            };
        })();

        return {
            promise,
            cancel: () => childRepairTask.cancel(),
        };
    }

    private repairVisibleRangeChildInteractionsInternal(
        rxNostr: RxNostr,
        params: PostHistoryVisibleRangeChildInteractionRepairRequest,
        options: VisibleRangeRepairInclusionOptions,
    ): PostHistoryVisibleRangeChildInteractionRepairTask {
        let active = true;
        const candidateFetches = new Set<CandidateFetchTask>();
        const saveTasks = new Set<PostHistoryDirectReplyRepairSaveTask>();
        const isActive = () => active && params.isActive?.() !== false;
        const targetPosts = toUniqueDirectReplyOwnerPosts(params.ownerPubkeyHex, params.visiblePosts);
        const targetParentEventIds = targetPosts.map((post) => post.eventId);

        const generationReady = getPostHistoryChildWriteGeneration(ehagakiDb);
        const promise = (async (): Promise<PostHistoryVisibleRangeChildInteractionRepairResult> => {
            if (targetPosts.length === 0) {
                return {
                    ...EMPTY_RESULT,
                    targetParentEventIds,
                };
            }

            const savedParentEventIds = new Set<string>();
            const checkedParentEventIds = new Set<string>();
            let savedDirectReplyCount = 0;
            let attemptedChunkCount = 0;
            let saturatedChunkCount = 0;
            let deletionConfirmationIncomplete = false;
            let partial = false;

            const processChunks = async (chunks: ParentChunk[]): Promise<ParentChunk[]> => {
                const fallbackChunks: ParentChunk[] = [];
                let nextIndex = 0;
                const workerCount = Math.min(
                    POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_CONCURRENCY,
                    chunks.length,
                );
                const runWorker = async () => {
                    while (isActive()) {
                        const chunk = chunks[nextIndex++];
                        if (!chunk) {
                            return;
                        }

                        attemptedChunkCount += 1;
                        const candidateTask = this.fetchCandidates(
                            rxNostr,
                            chunk.posts,
                            params.relayConfig,
                            options,
                        );
                        candidateFetches.add(candidateTask);
                        const candidateResult = await candidateTask.promise;
                        candidateFetches.delete(candidateTask);
                        if (!isActive() || candidateResult.status === "cancelled") {
                            return;
                        }

                        const defersCompletenessToFallback =
                            chunk.depth === 0 && candidateResult.requiresFallback;
                        if (
                            candidateResult.status !== "success"
                            && !defersCompletenessToFallback
                        ) {
                            partial = true;
                        }
                        if (candidateResult.requiresFallback) {
                            saturatedChunkCount += 1;
                            if (chunk.depth === 0) {
                                fallbackChunks.push(
                                    ...chunkArray(
                                        chunk.posts,
                                        POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_FALLBACK_CHUNK_SIZE,
                                    ).map((posts) => ({ posts, depth: 1 as const })),
                                );
                            } else if (candidateResult.coverageSaturated) {
                                partial = true;
                            }
                        }

                        const repairItems = options.includeDirectReplies
                            ? this.toDirectReplyItems(
                                chunk.posts,
                                candidateResult.items,
                            )
                            : [];
                        const reactionItems = options.includeReactions
                            ? this.toReactionItems(
                                chunk.posts.map(post => ({ eventId: post.eventId,
                                    targetAuthorPubkey: post.pubkeyHex, targetKind: post.kind })),
                                candidateResult.items,
                            )
                            : [];
                        const canMarkChunkChecked =
                            candidateResult.status === "success"
                            && !candidateResult.coverageSaturated
                            && !(chunk.depth === 0 && candidateResult.requiresFallback);
                        if (repairItems.length === 0 && reactionItems.length === 0) {
                            if (canMarkChunkChecked) {
                                chunk.posts.forEach((post) => checkedParentEventIds.add(post.eventId));
                            }
                            continue;
                        }

                        if (repairItems.length > 0) {
                            const saveTask = this.directReplySaveService.saveRepairDirectReplies(rxNostr, {
                                items: repairItems,
                                expectedChildGeneration: await generationReady,
                                relayHints: [
                                    ...this.collectParentRelayHints(chunk.posts),
                                    ...candidateResult.relayUrls,
                                ],
                                relayConfig: params.relayConfig,
                                fetchedAt: candidateResult.fetchedAt,
                                isActive,
                            });
                            saveTasks.add(saveTask);
                            const saveResult = await saveTask.promise;
                            saveTasks.delete(saveTask);
                            if (!isActive() || saveResult.status === "cancelled") {
                                return;
                            }

                            saveResult.savedParentEventIds.forEach((eventId) =>
                                savedParentEventIds.add(eventId)
                            );
                            savedDirectReplyCount += saveResult.savedDirectReplyCount;
                            deletionConfirmationIncomplete =
                                deletionConfirmationIncomplete || saveResult.deletionConfirmationIncomplete;
                        }

                        if (reactionItems.length > 0) {
                            const reactionSaveResult = await this.saveReactionInteractions(
                                reactionItems,
                                candidateResult.fetchedAt,
                                isActive,
                                await generationReady,
                            );
                            if (!isActive()) {
                                return;
                            }

                            reactionSaveResult.savedParentEventIds.forEach((eventId) =>
                                savedParentEventIds.add(eventId)
                            );
                        }
                        if (canMarkChunkChecked) {
                            chunk.posts.forEach((post) => checkedParentEventIds.add(post.eventId));
                        }
                    }
                };

                await Promise.all(Array.from({ length: workerCount }, () => runWorker()));
                return fallbackChunks;
            };

            const fallbackChunks = await processChunks(buildInitialParentChunks(targetPosts, options));
            if (isActive() && fallbackChunks.length > 0) {
                await processChunks(fallbackChunks);
            }
            if (!isActive()) {
                return {
                    ...EMPTY_RESULT,
                    status: "cancelled",
                    targetParentEventIds,
                    attemptedChunkCount,
                    saturatedChunkCount,
                    deletionConfirmationIncomplete,
                };
            }

            const incompleteParentEventIds = targetParentEventIds.filter(
                (eventId) => !checkedParentEventIds.has(eventId),
            );

            return {
                status: partial || incompleteParentEventIds.length > 0 ? "partial" : "success",
                targetParentEventIds,
                checkedParentEventIds: Array.from(checkedParentEventIds),
                savedParentEventIds: Array.from(savedParentEventIds),
                savedDirectReplyCount,
                attemptedChunkCount,
                saturatedChunkCount,
                incompleteParentEventIds,
                deletionConfirmationIncomplete,
            };
        })();

        return {
            promise,
            cancel: () => {
                active = false;
                candidateFetches.forEach((task) => task.cancel());
                saveTasks.forEach((task) => task.cancel());
            },
        };
    }

    private toDirectReplyItems(
        posts: PostHistoryRecord[],
        items: Array<{ event: NostrEvent; relayUrls: string[] }>,
    ): PostHistoryDirectReplyRepairItem[] {
        const parentContextsById = new Map(posts.flatMap((post) => {
            const context = buildPostHistoryDirectReplyParentContext({
                event: {
                    id: post.eventId,
                    kind: post.kind,
                    tags: post.tags,
                    created_at: post.createdAt,
                },
                relayHints: [
                    ...post.relayHints,
                    ...post.acceptedRelays,
                    ...(post.fetchedRelays ?? []),
                ],
            });
            return context ? [[post.eventId, context] as const] : [];
        }));
        return items.flatMap((item) => {
            const parentEventId = parsePostHistoryThreadReferences(item.event).parentId;
            const parent = parentEventId ? parentContextsById.get(parentEventId) : null;
            if (
                !parentEventId
                || !parent
                || !validatePostHistoryDirectReplyRelation({ child: item.event, parent }).valid
            ) {
                return [];
            }

            return [{
                parentEventId,
                event: item.event,
                relayUrls: item.relayUrls,
            }];
        });
    }

    private toReactionItems(
        targets: ReactionReferenceTarget[],
        items: Array<{ event: NostrEvent; relayUrls: string[] }>,
    ): PostHistoryVisibleRangeChildInteractionItem[] {
        const targetsById = new Map(targets.map(target => [target.eventId, target]));
        return items.flatMap((item) => {
            if (!isPostReactionLikeKind(item.event.kind)) {
                return [];
            }

            const reference = parseInteractionTargetReference(item.event).reference;
            const target = reference ? targetsById.get(reference.eventId) : undefined;
            if (!reference || !target || !matchesReactionReferenceTarget(reference, target)
                || item.event.id === reference.eventId) {
                return [];
            }

            return [{
                parentEventId: reference.eventId,
                event: item.event,
                relayUrls: item.relayUrls,
                reactionTarget: target,
            }];
        });
    }

    private async saveReactionInteractions(
        items: PostHistoryVisibleRangeChildInteractionItem[],
        fetchedAt: number,
        isActive: () => boolean,
        expectedChildGeneration: number,
    ): Promise<{ savedParentEventIds: string[]; insertedCount: number }> {
        const itemsByParentId = new Map<string, PostHistoryChildInteractionItem[]>();
        const targetsByParentId = new Map<string, ReactionReferenceTarget>();
        for (const item of items) {
            const parentItems = itemsByParentId.get(item.parentEventId) ?? [];
            parentItems.push({
                event: item.event,
                relayUrls: item.relayUrls,
            });
            itemsByParentId.set(item.parentEventId, parentItems);
            if (item.reactionTarget) targetsByParentId.set(item.parentEventId, item.reactionTarget);
        }

        const savedParentEventIds: string[] = [];
        let insertedCount = 0;
        for (const [parentEventId, events] of itemsByParentId.entries()) {
            if (!isActive()) {
                break;
            }

            const target = targetsByParentId.get(parentEventId);
            const result = await this.childInteractionsRepository.upsertChildInteractions({
                parentEventId,
                expectedChildGeneration,
                events,
                fetchedAt,
                ...(target && (target.targetKind != null || target.targetAuthorPubkey != null)
                    ? { reactionTarget: target } : {}),
            });
            insertedCount += result.insertedCount;
            const savedCount = result.insertedCount + result.updatedCount;
            if (savedCount > 0) {
                savedParentEventIds.push(parentEventId);
            }
        }

        return {
            savedParentEventIds,
            insertedCount,
        };
    }

    private fetchCandidates(
        rxNostr: RxNostr,
        posts: CandidateTarget[],
        relayConfig: RelayConfig | null | undefined,
        options: VisibleRangeRepairInclusionOptions,
    ): CandidateFetchTask {
        const relayPlan = options.olderPage
            ? {
                destinationRelayUrls: [options.olderPage.relayUrl],
                coverageRelayUrls: [options.olderPage.relayUrl],
            }
            : this.resolveRelayPlan(posts, relayConfig);
        const { destinationRelayUrls, coverageRelayUrls } = relayPlan;
        const parentEventIds = posts.map((post) => post.eventId);
        const rxReqId = buildVisibleRangeRelationRepairRxReqId();
        const targetSubId = `${rxReqId}:0`;
        const rxReq = createRxBackwardReq(rxReqId);
        const eventsById = new Map<string, EventAccumulator>();
        const perRelayRawCounts = new Map<string, number>();
        const relayPages = new Map<string, RelayPage>();
        const eoseRelayUrls = new Set<string>();
        const closedRelayUrls = new Set<string>();
        const errorRelayUrls = new Set<string>();
        const downRelayUrls = new Set<string>();
        let rawCount = 0;
        let resolved = false;
        let subscription: SubscriptionLike | undefined;
        let messageSubscription: SubscriptionLike | undefined;
        let errorSubscription: SubscriptionLike | undefined;
        let connectionStateSubscription: SubscriptionLike | undefined;
        let operation: RelayOperation;
        let resolveTask: ((terminal: "complete" | "timeout" | "error" | "cancelled") => void) | undefined;

        const cleanup = () => {
            subscription?.unsubscribe?.();
            subscription = undefined;
            messageSubscription?.unsubscribe?.();
            messageSubscription = undefined;
            errorSubscription?.unsubscribe?.();
            errorSubscription = undefined;
            connectionStateSubscription?.unsubscribe?.();
            connectionStateSubscription = undefined;
        };
        const buildResult = (
            terminal: "complete" | "timeout" | "error" | "cancelled",
        ): CandidateFetchResult => {
            const items = toResultItems(eventsById);
            const saturatedRelayUrls = new Set(
                Array.from(perRelayRawCounts.entries())
                    .filter(([, count]) => (
                        count >= POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_FETCH_LIMIT
                    ))
                    .map(([relayUrl]) => relayUrl),
            );
            const coverageSaturated = coverageRelayUrls.some((relayUrl) =>
                saturatedRelayUrls.has(relayUrl)
            );
            const coverageComplete = coverageRelayUrls.length > 0
                && coverageRelayUrls.every((relayUrl) => eoseRelayUrls.has(relayUrl));
            const status: CandidateFetchStatus = terminal === "cancelled"
                ? "cancelled"
                : terminal === "error"
                    ? "error"
                    : coverageComplete
                        ? "success"
                        : "partial";
            return {
                status,
                items,
                rawCount,
                requiresFallback: saturatedRelayUrls.size > 0,
                coverageSaturated,
                fetchedAt: this.now(),
                relayUrls: destinationRelayUrls,
                eoseRelayUrls: Array.from(eoseRelayUrls).sort(),
                closedRelayUrls: Array.from(closedRelayUrls).sort(),
                errorRelayUrls: Array.from(errorRelayUrls).sort(),
                downRelayUrls: Array.from(downRelayUrls).sort(),
                perRelayRawCounts: Array.from(perRelayRawCounts.entries())
                    .map(([relayUrl, relayRawCount]) => ({ relayUrl, rawCount: relayRawCount }))
                    .sort((left, right) => left.relayUrl.localeCompare(right.relayUrl)),
                relayPages,
            };
        };

        const promise = new Promise<CandidateFetchResult>((resolve) => {
            const safeResolve = (terminal: "complete" | "timeout" | "error" | "cancelled") => {
                if (resolved) {
                    return;
                }

                resolved = true;
                operation?.finish(terminal === "complete" ? "complete" : terminal);
                resolve(buildResult(terminal));
            };
            resolveTask = safeResolve;
            operation = new RelayOperation(POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_FETCH_TIMEOUT_MS,
                reason => safeResolve(reason === "cancelled" ? "cancelled" : reason === "timeout" ? "timeout" : "complete"),
                { now: this.now, setTimeoutFn: this.setTimeoutFn, clearTimeoutFn: this.clearTimeoutFn });
            operation.add(cleanup);

            try {
                if (parentEventIds.length === 0) {
                    safeResolve("complete");
                    return;
                }

                messageSubscription = rxNostr.createAllMessageObservable?.().subscribe({
                    next: (packet: MessagePacket) => {
                        this.handleCandidateMessagePacket({
                            packet,
                            targetSubId,
                            destinationRelayUrls,
                            eoseRelayUrls,
                            closedRelayUrls,
                            perRelayRawCounts,
                            relayPages: options.trackRelayPages ? relayPages : undefined,
                        });
                    },
                });
                errorSubscription = rxNostr.createAllErrorObservable?.().subscribe({
                    next: (packet: ErrorPacket) => {
                        const relayUrl = this.sanitizeCandidateRelayUrl(packet.from, destinationRelayUrls);
                        if (relayUrl) {
                            errorRelayUrls.add(relayUrl);
                        }
                    },
                });
                connectionStateSubscription = rxNostr.createConnectionStateObservable?.().subscribe({
                    next: (packet: ConnectionStatePacket) => {
                        const relayUrl = this.sanitizeCandidateRelayUrl(packet.from, destinationRelayUrls);
                        if (
                            relayUrl
                            && (packet.state === "error"
                                || packet.state === "rejected"
                                || packet.state === "terminated")
                        ) {
                            downRelayUrls.add(relayUrl);
                        }
                    },
                });

                subscription = usePostHistoryRelayEvents(rxNostr, rxReq, {
                    on: destinationRelayUrls.length > 0
                        ? { relays: destinationRelayUrls }
                        : { defaultReadRelays: true },
                }).subscribe({
                    next: (packet: { event?: NostrEvent; from?: string }) => {
                        rawCount += 1;
                        const relayUrl = this.sanitizeCandidateRelayUrl(
                            packet.from,
                            destinationRelayUrls,
                        );
                        this.handleCandidatePacket(eventsById, packet, relayUrl);
                    },
                    complete: () => safeResolve("complete"),
                    error: (error: unknown) => {
                        this.console.error("post_history_visible_child_interaction_repair_fetch_error", error);
                        safeResolve("error");
                    },
                });

                const replyKinds = options.includeDirectReplies
                    ? posts.flatMap((post) => {
                        if (post.kind === 1) return [1, 1111];
                        if (post.kind === 42) return [42];
                        if (post.kind === 1111) {
                            return [1111];
                        }
                        return [];
                    })
                    : [];
                const kinds = Array.from(new Set([
                    ...replyKinds,
                    ...(options.includeReactions ? [7] : []),
                    ...(options.includeReactions && posts.some((post) => isZapTargetKind(post.kind))
                        ? [ZAP_RECEIPT_KIND]
                        : []),
                ])).sort((left, right) => left - right);
                rxReq.emit({
                    kinds,
                    "#e": parentEventIds,
                    limit: POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_FETCH_LIMIT,
                    ...(options.olderPage?.until !== undefined ? { until: options.olderPage.until } : {}),
                } as never);
                rxReq.over();


            } catch (error) {
                this.console.error("post_history_visible_child_interaction_repair_request_error", error);
                safeResolve("error");
            }
        });

        return {
            promise,
            cancel: () => resolveTask?.("cancelled"),
        };
    }


    private handleCandidatePacket(
        eventsById: Map<string, EventAccumulator>,
        packet: { event?: NostrEvent; from?: string },
        relayUrl: string | null,
    ): void {
        const event = packet.event;
        if (!event?.id || ![1, 7, 42, 1111, ZAP_RECEIPT_KIND].includes(event.kind)) {
            return;
        }

        const existing = eventsById.get(event.id);
        if (!existing) {
            eventsById.set(event.id, {
                event,
                relayUrls: new Set(relayUrl ? [relayUrl] : []),
            });
            return;
        }

        if (!isSameSignedNostrEvent(existing.event, event)) {
            this.console.warn("post_history_visible_child_interaction_repair_packet_conflict");
            return;
        }

        if (relayUrl) {
            existing.relayUrls.add(relayUrl);
        }
    }

    private collectParentRelayHints(posts: CandidateTarget[]): string[] {
        return posts.flatMap((post) => [
            ...(post.relayHints ?? []),
            ...(post.acceptedRelays ?? []),
            ...(post.fetchedRelays ?? []),
        ]);
    }

    private handleCandidateMessagePacket(params: {
        packet: MessagePacket;
        targetSubId: string;
        destinationRelayUrls: string[];
        eoseRelayUrls: Set<string>;
        closedRelayUrls: Set<string>;
        perRelayRawCounts: Map<string, number>;
        relayPages?: Map<string, RelayPage>;
    }): void {
        const relayUrl = this.sanitizeCandidateRelayUrl(
            params.packet.from,
            params.destinationRelayUrls,
        );
        if (!relayUrl) {
            return;
        }

        if (
            params.packet.type === "EVENT"
            && params.packet.subId === params.targetSubId
        ) {
            params.perRelayRawCounts.set(
                relayUrl,
                (params.perRelayRawCounts.get(relayUrl) ?? 0) + 1,
            );
            if (params.relayPages) {
                this.addToRelayPage(params.relayPages, relayUrl, params.packet.event);
            }
            return;
        }

        if (
            params.packet.type === "EOSE"
            && params.packet.subId === params.targetSubId
        ) {
            params.eoseRelayUrls.add(relayUrl);
            return;
        }

        if (
            params.packet.type === "CLOSED"
            && params.packet.subId === params.targetSubId
        ) {
            params.closedRelayUrls.add(relayUrl);
        }
    }

    /** Raw events are unverified; they only steer paging of the relay that sent them. */
    private addToRelayPage(
        relayPages: Map<string, RelayPage>,
        relayUrl: string,
        event: { id?: string; created_at?: number } | undefined,
    ): void {
        if (!event?.id || !Number.isSafeInteger(event.created_at)) return;
        const createdAt = event.created_at as number;
        const page = relayPages.get(relayUrl);
        if (!page) {
            relayPages.set(relayUrl, {
                count: 1, newestCreatedAt: createdAt, oldestCreatedAt: createdAt, eventIds: new Set([event.id]),
            });
            return;
        }
        page.count += 1;
        page.newestCreatedAt = Math.max(page.newestCreatedAt, createdAt);
        page.oldestCreatedAt = Math.min(page.oldestCreatedAt, createdAt);
        page.eventIds.add(event.id);
    }

    private sanitizeCandidateRelayUrl(
        relayUrl: string | undefined,
        destinationRelayUrls: string[],
    ): string | null {
        const sanitizedRelayUrl = RelayConfigUtils.sanitizeExternalRelayUrls(
            typeof relayUrl === "string" ? [relayUrl] : [],
            { limit: 1 },
        )[0] ?? null;
        return sanitizedRelayUrl && destinationRelayUrls.includes(sanitizedRelayUrl)
            ? sanitizedRelayUrl
            : null;
    }

    private resolveRelayPlan(
        posts: CandidateTarget[],
        relayConfig: RelayConfig | null | undefined,
    ): CandidateRelayPlan {
        const contextualHints = this.collectParentRelayHints(posts);
        const hostRelays = mergeHostReadDefaultsWithHints(
            contextualHints,
            POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_RELAY_LIMIT,
        );
        if (hostRelays !== null) {
            return {
                destinationRelayUrls: hostRelays,
                coverageRelayUrls: getHostReadRelayDefaults(),
            };
        }
        const configuredReadRelayUrls = relayConfig
            ? RelayConfigUtils.sanitizeExternalRelayUrls(
                RelayConfigUtils.extractReadRelays(relayConfig),
            )
            : [];
        const configuredWriteRelayUrls = relayConfig
            ? RelayConfigUtils.sanitizeExternalRelayUrls(
                RelayConfigUtils.extractWriteRelays(relayConfig),
            )
            : [];
        const fallbackRelayUrls = RelayConfigUtils.sanitizeExternalRelayUrls(FALLBACK_RELAYS);
        const coverageRelayUrls = configuredReadRelayUrls.length > 0
            ? configuredReadRelayUrls
            : configuredWriteRelayUrls.length > 0
                ? configuredWriteRelayUrls
                : fallbackRelayUrls;
        const writeOnlyRelayUrls = configuredReadRelayUrls.length > 0
            ? configuredWriteRelayUrls.filter((relayUrl) => !coverageRelayUrls.includes(relayUrl))
            : [];
        const limitedContextualHints = RelayConfigUtils.sanitizeExternalRelayUrls(
            contextualHints,
            { limit: POST_HISTORY_VISIBLE_RANGE_CHILD_INTERACTION_REPAIR_RELAY_LIMIT },
        );

        return {
            coverageRelayUrls,
            destinationRelayUrls: RelayConfigUtils.sanitizeExternalRelayUrls([
                ...coverageRelayUrls,
                ...writeOnlyRelayUrls,
                ...limitedContextualHints,
            ]),
        };
    }
}

export const postHistoryVisibleRangeChildInteractionRepairService =
    new PostHistoryVisibleRangeChildInteractionRepairService();
