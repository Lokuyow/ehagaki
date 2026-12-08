import { onDestroy, untrack } from "svelte";
import type { RxNostr } from "rx-nostr";
import {
    createPostHistoryRelatedTargetResolver,
    type PostHistoryRelatedTargetResolver,
    type PostHistoryRelatedTargetErrorCode,
    type PostHistoryRelatedTargetSnapshot,
    type PostHistoryRelatedTargetStatus,
    type RelatedTargetDescriptor,
} from "../postHistoryRelatedTargetResolver.svelte";
import {
    postHistoryContextFetchService,
    type PostHistoryContextFetchService,
} from "../postHistoryContextFetchService";
import {
    postHistoryDeletionFetchService,
    type PostHistoryDeletionFetchService,
} from "../postHistoryDeletionFetchService";
import {
    EMPTY_POST_HISTORY_QUOTE_TARGET_INDEX,
    postHistoryQuoteTargetDiscoveryAdapter,
    type PostHistoryQuoteTargetIndex,
} from "../postHistoryRelatedTargetDiscoveryAdapter";
import {
    postHistoryDeletionRequestsRepository,
    type PostHistoryDeletionRequestsRepository,
} from "../storage/postHistoryDeletionRequestsRepository";
import {
    postHistoryRepository,
    type PostHistoryRepository,
} from "../storage/postHistoryRepository";
import type { PostHistoryRecord } from "../storage/ehagakiDb";
import type { NostrEvent, ProfileData, RelayConfig } from "../types";
import type { PostHistoryProfileSyncCoordinator } from "../postHistoryProfileSync";
import { repostTargetToPost } from "../postRepostUtils";

let nextQuotePreviewResolverScopeId = 0;

const EMPTY_QUOTE_PREVIEWS: PostHistoryQuotePreviewState[] = [];

type QuoteReferences = PostHistoryQuoteTargetIndex["byPostId"][string];

/** A preview state and the snapshot it was derived from. */
interface CachedQuotePreview {
    eventId: string;
    snapshot: PostHistoryRelatedTargetSnapshot | null;
    state: PostHistoryQuotePreviewState;
}

/** The last preview array of one card, reused while none of its snapshots change. */
interface CachedQuotePreviews {
    entries: CachedQuotePreview[];
    states: PostHistoryQuotePreviewState[];
}

/** Drops cached previews of cards no longer in any of the indexes. */
function retainIndexedPreviews(cache: Map<string, CachedQuotePreviews>, indexes: PostHistoryQuoteTargetIndex[]): void {
    for (const eventId of cache.keys()) {
        if (!indexes.some((index) => index.byPostId[eventId])) cache.delete(eventId);
    }
}

export type PostHistoryQuotePreviewStatus =
    | "idle"
    | "loading"
    | "resolved"
    | "not-found"
    | "deleted"
    | "error";

export interface PostHistoryQuotePreviewIdleState {
    eventId: string;
    status: "idle";
}

export interface PostHistoryQuotePreviewLoadingState {
    eventId: string;
    status: "loading";
}

export interface PostHistoryQuotePreviewResolvedState {
    eventId: string;
    status: "resolved";
    event: NostrEvent;
    profile: ProfileData | null;
    relayHints: string[];
}

export interface PostHistoryQuotePreviewNotFoundState {
    eventId: string;
    status: "not-found";
}

export interface PostHistoryQuotePreviewDeletedState {
    eventId: string;
    status: "deleted";
}

export interface PostHistoryQuotePreviewErrorState {
    eventId: string;
    status: "error";
    errorCode: PostHistoryRelatedTargetErrorCode;
}

export type PostHistoryQuotePreviewState =
    | PostHistoryQuotePreviewIdleState
    | PostHistoryQuotePreviewLoadingState
    | PostHistoryQuotePreviewResolvedState
    | PostHistoryQuotePreviewNotFoundState
    | PostHistoryQuotePreviewDeletedState
    | PostHistoryQuotePreviewErrorState;

/** An event shown as a card of its own, outside the listed posts. */
export interface PostHistoryQuoteSourceEvent {
    event: NostrEvent;
    relayHints: string[];
}

interface UsePostHistoryQuotePreviewsParams {
    getShow: () => boolean;
    getPosts: () => PostHistoryRecord[];
    /** Further cards whose quotes are shown, such as repost targets or thread nodes. */
    getSourceEvents?: () => PostHistoryQuoteSourceEvent[];
    getRxNostr: () => RxNostr | undefined;
    getRelayConfig: () => RelayConfig | null | undefined;
    postHistoryRepositoryImpl?: Pick<PostHistoryRepository, "getByEventId">;
    contextFetchService?: Pick<PostHistoryContextFetchService, "fetchEventById">;
    deletionRequestsRepositoryImpl?: Pick<
        PostHistoryDeletionRequestsRepository,
        "getDeletedTargets" | "upsertValidDeletionRequests"
    >;
    deletionFetchService?: Pick<PostHistoryDeletionFetchService, "fetchDeletionRequests">;
    profileSyncCoordinator?: PostHistoryProfileSyncCoordinator;
    relatedTargetResolver?: PostHistoryRelatedTargetResolver;
}

function toQuotePreviewStatus(
    status: PostHistoryRelatedTargetStatus | undefined,
): PostHistoryQuotePreviewStatus {
    switch (status) {
        case undefined:
            return "idle";
        case "resolved":
        case "not-found":
        case "deleted":
        case "error":
            return status;
        default:
            return "loading";
    }
}

function toQuotePreviewState(
    eventId: string,
    snapshot: PostHistoryRelatedTargetSnapshot | null | undefined,
): PostHistoryQuotePreviewState {
    const status = toQuotePreviewStatus(snapshot?.status);
    switch (status) {
        case "idle":
            return {
                eventId,
                status,
            };
        case "loading":
            return {
                eventId,
                status,
            };
        case "resolved":
            if (snapshot?.event) {
                return {
                    eventId,
                    status,
                    event: snapshot.event,
                    profile: snapshot.profile ?? null,
                    relayHints: snapshot.relayHints,
                };
            }

            return {
                eventId,
                status: "error",
                errorCode: snapshot?.errorCode ?? "fetch_failed",
            };
        case "not-found":
            return {
                eventId,
                status,
            };
        case "deleted":
            return {
                eventId,
                status,
            };
        case "error":
            return {
                eventId,
                status,
                errorCode: snapshot?.errorCode ?? null,
            };
    }
}

export function usePostHistoryQuotePreviews({
    getShow,
    getPosts,
    getSourceEvents = undefined,
    getRxNostr,
    getRelayConfig,
    postHistoryRepositoryImpl = postHistoryRepository,
    contextFetchService = postHistoryContextFetchService,
    deletionRequestsRepositoryImpl = postHistoryDeletionRequestsRepository,
    deletionFetchService = postHistoryDeletionFetchService,
    profileSyncCoordinator = undefined,
    relatedTargetResolver = undefined,
}: UsePostHistoryQuotePreviewsParams) {
    const resolver = relatedTargetResolver
        ?? createPostHistoryRelatedTargetResolver({
            getShow,
            getRxNostr,
            getRelayConfig,
            postHistoryRepositoryImpl,
            contextFetchService,
            deletionRequestsRepositoryImpl,
            deletionFetchService,
            profileSyncCoordinator,
        });
    const ownsResolver = !relatedTargetResolver;
    const scopeKey = `post-history-quote-preview:${++nextQuotePreviewResolverScopeId}`;
    // Quotes of quoted events resolve in their own scope, so either level can be
    // invalidated without dropping the other.
    const nestedScopeKey = `${scopeKey}:nested`;
    // Source events (repost targets, thread nodes, ...) change as they resolve;
    // their own scope keeps that from cancelling the listed posts' quote loads.
    const sourceScopeKey = `${scopeKey}:sources`;

    let indexedPosts: PostHistoryRecord[] | null = null;
    let indexedSources: PostHistoryRecord[] = [];
    let quoteIndex = EMPTY_POST_HISTORY_QUOTE_TARGET_INDEX;
    let sourceQuoteIndex = EMPTY_POST_HISTORY_QUOTE_TARGET_INDEX;
    let nestedIndexKey = "";
    let nestedIndex = EMPTY_POST_HISTORY_QUOTE_TARGET_INDEX;
    let loadGeneration = 0;
    const nestedLoadGeneration = { value: 0 };
    const sourceLoadGeneration = { value: 0 };
    const sourceRecordByEvent = new WeakMap<NostrEvent, PostHistoryRecord>();
    const quotePreviewsBySourceId = new Map<string, CachedQuotePreviews>();
    const nestedQuotePreviewsBySourceId = new Map<string, CachedQuotePreviews>();

    function toSourceRecord(event: NostrEvent, relayHints: string[]): PostHistoryRecord {
        let record = sourceRecordByEvent.get(event);
        if (!record) {
            record = repostTargetToPost(event, relayHints);
            sourceRecordByEvent.set(event, record);
        }
        return record;
    }

    function getCurrentQuoteIndex() {
        const posts = getPosts();
        if (posts !== indexedPosts) {
            indexedPosts = posts;
            quoteIndex = postHistoryQuoteTargetDiscoveryAdapter.buildIndex(posts);
            retainIndexedPreviews(quotePreviewsBySourceId, [quoteIndex, sourceQuoteIndex]);
        }
        return getShow() ? quoteIndex : EMPTY_POST_HISTORY_QUOTE_TARGET_INDEX;
    }

    function getCurrentSourceQuoteIndex() {
        const listed = new Set(getPosts().map((post) => post.eventId));
        const sources: PostHistoryRecord[] = [];
        for (const source of getSourceEvents?.() ?? []) {
            if (listed.has(source.event.id)) continue;
            listed.add(source.event.id);
            sources.push(toSourceRecord(source.event, source.relayHints));
        }
        if (sources.length !== indexedSources.length
            || sources.some((source, index) => source !== indexedSources[index])) {
            indexedSources = sources;
            sourceQuoteIndex = sources.length > 0
                ? postHistoryQuoteTargetDiscoveryAdapter.buildIndex(sources)
                : EMPTY_POST_HISTORY_QUOTE_TARGET_INDEX;
            retainIndexedPreviews(quotePreviewsBySourceId, [quoteIndex, sourceQuoteIndex]);
        }
        return getShow() ? sourceQuoteIndex : EMPTY_POST_HISTORY_QUOTE_TARGET_INDEX;
    }

    /**
     * Quotes of the resolved quoted events. Only first-level quoted events are
     * sources here, so nothing beyond a quote of a quote is ever looked up.
     */
    function getCurrentNestedQuoteIndex(indexes: PostHistoryQuoteTargetIndex[]) {
        const sources: PostHistoryRecord[] = [];
        const seen = new Set<string>();
        for (const index of indexes) {
            for (const [eventId, context] of Object.entries(index.contextsByEventId)) {
                if (seen.has(eventId)) continue;
                const snapshot = resolver.getTargetSnapshot(eventId, context);
                if (snapshot?.status === "resolved" && snapshot.event) {
                    seen.add(eventId);
                    sources.push(toSourceRecord(snapshot.event, snapshot.relayHints));
                }
            }
        }
        const key = sources.map((source) => source.eventId).join(",");
        if (key !== nestedIndexKey) {
            nestedIndexKey = key;
            nestedIndex = sources.length > 0
                ? postHistoryQuoteTargetDiscoveryAdapter.buildIndex(sources)
                : EMPTY_POST_HISTORY_QUOTE_TARGET_INDEX;
            retainIndexedPreviews(nestedQuotePreviewsBySourceId, [nestedIndex]);
        }
        return nestedIndex;
    }

    const currentQuoteIndex = $derived.by(getCurrentQuoteIndex);
    const currentSourceQuoteIndex = $derived.by(getCurrentSourceQuoteIndex);
    const currentNestedQuoteIndex = $derived.by(() =>
        getCurrentNestedQuoteIndex([currentQuoteIndex, currentSourceQuoteIndex]));

    function resetState(): void {
        quotePreviewsBySourceId.clear();
        nestedQuotePreviewsBySourceId.clear();
        if (ownsResolver) {
            resolver.reset();
        }
    }

    /**
     * Preview states of one card. The array and each state keep their identity
     * while the card's projected snapshots do, so unchanged cards are not
     * re-rendered when another target resolves.
     */
    function toPreviewStates(
        references: QuoteReferences | undefined,
        cache: Map<string, CachedQuotePreviews>,
        cacheKey: string,
    ): PostHistoryQuotePreviewState[] {
        if (!references || references.length === 0) {
            cache.delete(cacheKey);
            return EMPTY_QUOTE_PREVIEWS;
        }

        const previous = cache.get(cacheKey);
        let reusedAll = previous?.entries.length === references.length;
        const entries = references.map((reference, index): CachedQuotePreview => {
            const snapshot = resolver.getTargetSnapshot(reference.eventId, reference);
            const prior = previous?.entries[index];
            if (prior?.eventId === reference.eventId && prior.snapshot === snapshot) return prior;
            reusedAll = false;
            return { eventId: reference.eventId, snapshot, state: toQuotePreviewState(reference.eventId, snapshot) };
        });
        if (reusedAll && previous) return previous.states;

        const states = entries.map((entry) => entry.state);
        cache.set(cacheKey, { entries, states });
        return states;
    }

    /** Quotes of a listed post or of a source event. */
    function getQuotePreviewsByEventId(eventId: string): PostHistoryQuotePreviewState[] {
        return toPreviewStates(
            currentQuoteIndex.byPostId[eventId] ?? currentSourceQuoteIndex.byPostId[eventId],
            quotePreviewsBySourceId,
            eventId,
        );
    }

    function getQuotePreviews(post: PostHistoryRecord): PostHistoryQuotePreviewState[] {
        return getQuotePreviewsByEventId(post.eventId);
    }

    /** Quotes of a quoted event: the last level that is shown. */
    function getNestedQuotePreviews(quoteEventId: string): PostHistoryQuotePreviewState[] {
        return toPreviewStates(
            currentNestedQuoteIndex.byPostId[quoteEventId],
            nestedQuotePreviewsBySourceId,
            quoteEventId,
        );
    }

    function retryQuotePreview(eventId: string): void {
        if (!getShow()) return;
        const index = currentQuoteIndex;
        if (index.contextsByEventId[eventId]) {
            void resolveQuoteTargets(index, scopeKey, () => loadGeneration, true, eventId);
        }
        const sources = currentSourceQuoteIndex;
        if (sources.contextsByEventId[eventId]) {
            void resolveQuoteTargets(sources, sourceScopeKey, () => sourceLoadGeneration.value, true, eventId);
        }
        const nested = currentNestedQuoteIndex;
        if (nested.contextsByEventId[eventId]) {
            void resolveQuoteTargets(nested, nestedScopeKey, () => nestedLoadGeneration.value, true, eventId);
        }
    }

    function groupQuoteDescriptors(index: PostHistoryQuoteTargetIndex, descriptorScopeKey: string, eventId?: string) {
        const byTarget = new Map<string, RelatedTargetDescriptor[]>();
        for (const [sourceEventId, references] of Object.entries(index.byPostId)) {
            for (const reference of references) {
                if (eventId && reference.eventId !== eventId) continue;
                const context = index.contextsByEventId[reference.eventId];
                const descriptor = postHistoryQuoteTargetDiscoveryAdapter.toDescriptor({ ...context,
                    sourceEventId, authorHint: reference.authorHint }, descriptorScopeKey);
                const group = byTarget.get(reference.eventId);
                if (group) group.push(descriptor);
                else byTarget.set(reference.eventId, [descriptor]);
            }
        }
        return byTarget;
    }

    async function resolveQuoteTargets(index: PostHistoryQuoteTargetIndex, descriptorScopeKey: string,
        getGeneration: () => number, force = false, eventId?: string): Promise<void> {
        const generation = getGeneration();
        await Promise.all([...groupQuoteDescriptors(index, descriptorScopeKey, eventId).values()].map(async candidates => {
            for (let attempt = 0; attempt < candidates.length; attempt++) {
                if (!getShow() || generation !== getGeneration()) return;
                const descriptor = candidates[attempt];
                const snapshot = resolver.getTargetSnapshot(descriptor.targetEventId);
                const result = await resolver.ensureTarget(descriptor, { force: attempt === 0 ? force : snapshot?.status !== 'resolved' });
                if (result?.status === 'resolved' || result?.status === 'deleted') return;
                if (result?.status !== 'not-found' && result?.errorCode !== 'invalid_event') return;
            }
        }));
    }

    async function refreshQuotePreviews(posts: PostHistoryRecord[]): Promise<void> {
        if (!getShow()) return;
        await resolveQuoteTargets(postHistoryQuoteTargetDiscoveryAdapter.buildIndex(posts), scopeKey,
            () => loadGeneration, true);
    }

    $effect(() => {
        if (!getShow()) {
            return;
        }

        getRxNostr();
        getRelayConfig();
        const index = currentQuoteIndex;
        loadGeneration++;
        untrack(() => { void resolveQuoteTargets(index, scopeKey, () => loadGeneration); });
        return () => { loadGeneration++; resolver.invalidateScope(scopeKey); };
    });

    /**
     * Source events and first-level quotes resolve one by one, so these indexes
     * grow while loads are pending. Growing must not cancel those loads: the
     * scope is dropped only when the relay setup or visibility changes, and an
     * index change just requests its targets (pending loads are reused).
     */
    function watchGrowingScope(getIndex: () => PostHistoryQuoteTargetIndex, descriptorScopeKey: string,
        generation: { value: number }): void {
        let epoch = $state(0);
        $effect(() => {
            if (!getShow()) {
                return;
            }

            getRxNostr();
            getRelayConfig();
            untrack(() => { epoch++; });
            return () => { generation.value++; resolver.invalidateScope(descriptorScopeKey); };
        });
        $effect(() => {
            if (!getShow()) {
                return;
            }

            epoch;
            const index = getIndex();
            untrack(() => { void resolveQuoteTargets(index, descriptorScopeKey, () => generation.value); });
        });
    }

    watchGrowingScope(() => currentSourceQuoteIndex, sourceScopeKey, sourceLoadGeneration);
    watchGrowingScope(() => currentNestedQuoteIndex, nestedScopeKey, nestedLoadGeneration);

    function suspend(): void {
        loadGeneration++;
        nestedLoadGeneration.value++;
        sourceLoadGeneration.value++;
        quotePreviewsBySourceId.clear();
        nestedQuotePreviewsBySourceId.clear();
        resolver.invalidateScope(scopeKey);
        resolver.invalidateScope(sourceScopeKey);
        resolver.invalidateScope(nestedScopeKey);
    }

    onDestroy(() => {
        suspend();
        resetState();
    });

    return {
        getQuotePreviews,
        getQuotePreviewsByEventId,
        getNestedQuotePreviews,
        collectLocalDescriptors: (posts: PostHistoryRecord[]) =>
            [...groupQuoteDescriptors(postHistoryQuoteTargetDiscoveryAdapter.buildIndex(posts), scopeKey).values()].flat(),
        retryQuotePreview,
        refreshQuotePreviews,
        suspend,
    };
}
