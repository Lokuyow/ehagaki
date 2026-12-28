<script lang="ts">
    import { parseDate, type DateValue } from "@internationalized/date";
    import type { RxNostr } from "rx-nostr";
    import { flushSync, onDestroy, tick, untrack, type ComponentProps } from "svelte";
    import { _, locale } from "svelte-i18n";
    import { Dialog, DropdownMenu } from "bits-ui";
    import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";
    import { usePostEventOperations } from '../lib/hooks/usePostEventOperations.svelte';
    import PostEventMenu from './PostEventMenu.svelte';
    import Button from "./Button.svelte";
    import EmptyStamp from "./EmptyStamp.svelte";
    import ConfirmDialog from "./ConfirmDialog.svelte";
    import FloatingMessage from "./FloatingMessage.svelte";
    import ImageFullscreen from "./ImageFullscreen.svelte";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import PostHistoryRepostPreview from "./PostHistoryRepostPreview.svelte";
    import { isNosskeyErrorMessage } from "keytten-core/nosskey/nosskeyErrors";
    import PostRepostFeedback from "./PostRepostFeedback.svelte";
    import { usePostHistoryRepostPreviews, loadStoredRepostTarget } from "../lib/hooks/usePostHistoryRepostPreviews.svelte";
    import type { PostRepostResult } from "../lib/postRepostService";
    import { getRepostReference, isRepostOuterKind, isRepostTargetKind, repostTargetToPost } from "../lib/postRepostUtils";
    import {
        createTransientPostHistoryRecord,
        isPostHistoryRawEventConsistent,
    } from "../lib/postHistoryEventUtils";
    import PostHistoryActionMenu from "./PostHistoryActionMenu.svelte";
    import PostHistoryRecordActionItems from "./PostHistoryRecordActionItems.svelte";
    import PostHistoryRecordHeader from "./PostHistoryRecordHeader.svelte";
    import PostHistoryRecordQuotePreviews from "./PostHistoryRecordQuotePreviews.svelte";
    import PostContentPreview from "./PostContentPreview.svelte";
    import PostHistoryRecordFooter from "./PostHistoryRecordFooter.svelte";
    import PostHistoryQuotePreview from "./PostHistoryQuotePreview.svelte";
    import PostHistoryImportDialog from "./PostHistoryImportDialog.svelte";
    import PostHistoryRelayFullScanDialog from "./PostHistoryRelayFullScanDialog.svelte";
    import { usePostHistoryRelayFullScan } from "../lib/hooks/usePostHistoryRelayFullScan.svelte";
    import type { PostHistoryFullScanResult } from "../lib/postHistoryRelayFullScanService";
    import type { PostHistoryJsonlImportResult } from "../lib/postHistoryJsonlImportService";
    import PostHistoryRawJsonDialog from "./PostHistoryRawJsonDialog.svelte";
    import { verifyRelatedEvent } from '../lib/relatedEventVerification';
    import PostHistoryReactionDetails from "./PostHistoryReactionDetails.svelte";
    import PostHistoryReactionActionButton from "./PostHistoryReactionActionButton.svelte";
    import PostPreviewFooterActionButton from "./PostPreviewFooterActionButton.svelte";
    import PostPreviewToggleButton from "./PostPreviewToggleButton.svelte";
    import PostHistoryJumpDatePanel from "./PostHistoryJumpDatePanel.svelte";
    import PostHistoryThreadGraphPanel from "./PostHistoryThreadGraphPanel.svelte";
    const overlayTarget = getAppRuntimeEnvironment().overlayTarget;
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import { usePostHistoryChannelDisplay } from "../lib/hooks/usePostHistoryChannelDisplay.svelte";
    import { usePostHistoryCopyNevent } from "../lib/hooks/usePostHistoryCopyNevent.svelte";
    import { usePostHistoryEmojiState } from "../lib/hooks/usePostHistoryEmojiState.svelte";
    import {
        buildEmojiUrlPreviewIndex,
        collectPreviewEventIdsForEmojiUrls,
    } from "../lib/postPreviewEmojiIndex";
    import { usePostHistoryPostActionUiController } from "../lib/hooks/usePostHistoryPostActionUiController.svelte";
    import {
        usePostHistoryQuotePreviews,
        type PostHistoryQuotePreviewState,
        type PostHistoryQuoteSourceEvent,
    } from "../lib/hooks/usePostHistoryQuotePreviews.svelte";
    import { usePostHistoryListing } from "../lib/hooks/usePostHistoryListing.svelte";
    import { usePostHistoryDialogViewport } from "../lib/hooks/usePostHistoryDialogViewport.svelte";
    import { usePostHistoryAutoLoadRootHeight } from "../lib/hooks/usePostHistoryAutoLoadRootHeight.svelte";
    import {
        observePostHistoryAutoLoadSentinel,
        type PostHistoryAutoLoadSentinelObserverContext,
    } from "../lib/postHistoryAutoLoadSentinelObserver";
    import { observeListEnd } from "../lib/listEdgeObserver";
    import { usePostHistoryPreviewCollapse } from "../lib/hooks/usePostHistoryPreviewCollapse.svelte";
    import {
        createRelatedPreviewCollapseRegistry,
        setRelatedPreviewCollapseContext,
    } from "../lib/hooks/useRelatedPreviewCollapseContext.svelte";
    import { usePostHistoryThreadGraph } from "../lib/hooks/usePostHistoryThreadGraph.svelte";
    import { usePostHistoryRelatedReactions, type PostHistoryRelatedReactionCardTarget } from "../lib/hooks/usePostHistoryRelatedReactions.svelte";
    import { usePostHistoryInboundInteractionsSync } from "../lib/hooks/usePostHistoryInboundInteractionsSync.svelte";
    import type { PostHistoryThreadGraphNodeState } from "../lib/hooks/usePostHistoryThreadGraph.svelte";
    import {
        canRequestPostDeletion,
    } from "../lib/postDeletionService";
    import {
        formatPostedAt,
        formatPostedAtExact,
    } from "../lib/postHistoryDialogUtils";
    import {
        buildPostContentRenderModel,
        resolveEventContentBody,
        type SensitiveBodyCacheStatus,
        type PostContentRenderModel,
    } from "../lib/postContentPreview";
    import { restoreAvifHistoryMedia } from "../lib/postHistoryMediaUtils";
    import {
        resolvePostHistoryCountSummaryState,
        resolvePostHistoryNavigationLabelKey,
        resolvePostHistoryReactionsActionLabelState,
        resolvePostHistoryRepliesActionLabelState,
        type PostHistoryDialogMessageState,
    } from "../lib/postHistoryDialogPresentation";
    import {
        buildQuoteSourceRenderModel,
        stripPostHistoryInlineQuoteUrisForDisplay,
    } from "../lib/postHistoryQuoteUtils";
    import { createPostHistoryRelatedTargetResolver } from "../lib/postHistoryRelatedTargetResolver.svelte";
    import { buildComposerInteractionRenderModel, isComposerInteractionKind } from "../lib/composerTargetRelatedPreview";
    import { createPostHistoryProfileSyncCoordinator } from "../lib/postHistoryProfileSync";
    import { postHistoryQuoteTargetDiscoveryAdapter } from "../lib/postHistoryRelatedTargetDiscoveryAdapter";
    import { POST_HISTORY_PAGE_SIZE } from "../lib/postHistoryRelayFetchService";
    import { loadVerifiedSensitivePayloadEvent } from "../lib/sensitiveContentPayloadReader";
    import { createSensitiveBodyLoaderCache } from "../lib/sensitiveBodyLoaderCache";
    import { reconcilePendingDeletionRequestsForParentEventIds } from "../lib/postHistoryPendingDeletionRequestsReconcile";
    import { triggerPostHistoryChildInteractionDeletionLifecycle } from "../lib/postHistoryChildInteractionDeletionLifecycleTrigger";
    import { formatPostHistoryReactionActorLabel } from "../lib/postHistoryReactionReadModel";
    import {
        resolveBroadcastEvent,
    } from "../lib/postBroadcastService";
    import { usePostHistoryJsonlExport } from "../lib/hooks/usePostHistoryJsonlExport.svelte";
    import type { PostHistoryRecord } from "../lib/storage/ehagakiDb";
    import { calculateContextMenuPosition } from "../lib/utils/appUtils";
    import {
        buildPostHistoryExternalClientUrl,
        getExternalNostrClientDisplayName,
    } from "../lib/postHistoryExternalClient";
    import { resetPendingDeletionRequests } from "../stores/postHistoryDeletionLifecycleStore.svelte";
    import { settingsStore } from "../stores/settingsStore.svelte";
    import { writeRelaysStore } from "../stores/relayStore.svelte";
    import type {
        FullscreenMediaItem,
        NostrEvent,
        PostResult,
        RelayConfig,
        ProfileData,
    } from "../lib/types";

    type PostHistoryUtilityPanel = "none" | "search" | "jump-date";
    type BroadcastPointerPosition = {
        eventId: string;
        x: number;
        y: number;
    };

    const POST_HISTORY_LIST_LOADING_DELAY_MS = 200;

    import type { PostHistoryDialogProps } from "../lib/postHistoryDialogTypes";
    import { usePostHistoryZapReadModels } from "../lib/hooks/usePostHistoryZapReadModels.svelte";
    interface Props extends PostHistoryDialogProps { sessionOpen?: boolean; onInitialReady?: () => void }

    let {
        show: active = false,
        sessionOpen = undefined,
        onInitialReady = undefined,
        onClose,
        readOnly = false,
        onReplyPost = undefined,
        onQuotePost = undefined,
        onReactionPost = undefined,
        onZapPost = undefined,
        onRepostPost = undefined,
        repostPending = false,
        onRetryRepostSave = undefined,
        repostSaveFailure = null,
        pubkeyHex = null,
        rxNostr = undefined,
        relayConfig = null,
        latestPostedEvent = null,
        inboundInteractionSave = null,
        authoredSelfPostSave = null,
        reconcileInboundDirectReplyCandidates = undefined,
        notifySavedAuthoredPosts = undefined,
    }: Props = $props();

    let suspended = $state(false);
    let show = $derived(active && !suspended);
    const showFooterTimestampMenu = $derived(readOnly || Boolean(onReplyPost || onQuotePost));
    let activationEpoch = 0;
    let destroyed = false;
    let closing = false;
    export function activate() { closing = false; suspended = false; }
    export function suspend() {
        if (suspended) return;
        if (!closing) historyViewport.saveCurrentSessionScrollAnchor();
        suspended = true;
        // The tab stays mounted while hidden, so stop any audio/video the user started.
        historyContainer?.querySelectorAll<HTMLMediaElement>("audio, video").forEach((media) => media.pause());
        activationEpoch++;
        surroundingPostsNavigationRequestId++;
        repostUiGeneration++;
        history.suspend();
        historyViewport.suspend();
        previewCollapse.suspend();
        channelDisplay.cancelCurrentChannelResolution();
        postHistoryThreadGraph.cancelCurrentGraphFetches();
        relatedReactions.suspend();
        inboundSync.cancelCurrentSync();
        profileSyncCoordinator.reset();
        relatedTargetResolver.invalidateScope("post-history-listing-quote-visible-range-repair");
        quotePreviews.suspend();
        repostPreviews.suspend();
        relatedTargetResolver.invalidateScope("post-history-repost-operation");
        emojiState.suspend();
        postActionUi.resetDeleteConfirmation();
        postActionUi.closeAllPostItemMenus();
        importDialogOpen = false;
        fullScan.suspend();
        rawJsonDialogOpen = false;
        selectedRawEvent = null;
        localHistoryDeleteConfirmOpen = false;
        headingMenuOpen = false;
        jumpDatePickerOpen = false;
        jumpToDateRequestId += 1;
        isJumpingToDate = false;
        copyNeventUi.resetState();
        hideBroadcastFloatingMessage();
        jsonlExport.hideMessage();
        hideRelatedEventsResultMessage();
        jsonlExport.cancel();
        showImageFullscreen = false;
        fullscreenMediaItems = [];
        fullscreenIndex = -1;
        broadcastRequestState = {};
        deleteRequestState = {};
        isAutoLoadingOlder = false; isAutoLoadingNewer = false;
        autoLoadOlderAwaitingExit = false; autoLoadNewerAwaitingExit = false;
        isAutoFetchingOlderFromRelays = false; olderRelayAutoFetchSuspended = false;
    }
    export function invalidateSession() { suspend(); activationEpoch++; }
    export function isFullscreen() { return showImageFullscreen; }
    $effect(() => { const enabled = active; untrack(() => enabled ? activate() : suspend()); });
    function captureOperation() {
        const epoch = activationEpoch, owner = pubkeyHex, runtime = rxNostr;
        return () => epoch === activationEpoch && show && owner === pubkeyHex && runtime === rxNostr;
    }
    const profileSyncCoordinator = createPostHistoryProfileSyncCoordinator({
        getShow: () => !destroyed && show,
        getRxNostr: () => destroyed ? undefined : rxNostr,
    });
    const relatedTargetResolver = createPostHistoryRelatedTargetResolver({
        loadRepostTarget: loadStoredRepostTarget,
        getOwner: () => pubkeyHex,
        getShow: () => !destroyed && show,
        getRxNostr: () => destroyed ? undefined : rxNostr,
        getRelayConfig: () => destroyed ? null : relayConfig,
        profileSyncCoordinator,
    });
    const history = usePostHistoryListing({
        getShow: () => !destroyed && show,
        getSessionOpen: () => sessionOpen ?? active,
        getPubkeyHex: () => destroyed ? null : pubkeyHex,
        getRxNostr: () => destroyed ? undefined : rxNostr,
        getRelayConfig: () => destroyed ? null : relayConfig,
        getSessionScrollState: () =>
            historyViewport.readCurrentSessionScrollState(),
        onSessionScrollStateInvalidated: () =>
            historyViewport.clearAllSessionScrollAnchorsForCurrentPubkey(),
        onSavedAuthoredPosts: async (eventIds) => {
            await notifySavedAuthoredPosts?.(eventIds);
        },
        onLocalHistoryChanged: applyLocalHistoryChange,
        prepareLocalPreviews: (posts, isCurrent) => {
            const owned = captureOperation();
            const descriptors = [
                ...quotePreviews.collectLocalDescriptors(posts),
                ...repostPreviews.collectLocalDescriptors(posts),
            ];
            if (descriptors.length > 0) {
                return relatedTargetResolver.prepareLocalTargets(descriptors, () => owned() && isCurrent());
            }
        },
        onChildInteractionBadgeRefreshRequested: (posts, parentEventIds) =>
            postHistoryThreadGraph.loadCachedChildInteractionStateForPosts(
                posts,
                parentEventIds,
            ),
        onQuoteVisibleRangeRefreshRequested: (posts) =>
            quotePreviews.refreshQuotePreviews(posts),
        quoteVisibleRangeRepairExecutor: async (_repairRxNostr, params) => {
            const quoteDescriptors = collectQuoteRelatedTargetDescriptors(
                params.visiblePosts,
            );
            if (quoteDescriptors.length === 0) {
                return;
            }

            await relatedTargetResolver.ensureTargets(quoteDescriptors);
        },
        pageSize: POST_HISTORY_PAGE_SIZE,
    });
    const repostPreviews = usePostHistoryRepostPreviews({
        getShow: () => !destroyed && show, getPubkey: () => destroyed ? null : pubkeyHex, getPosts: () => history.posts,
        resolver: relatedTargetResolver,
    });
    // One preview pass per change, shared by every reader below and in the list.
    // Each pass still verifies the target; this only drops repeated calls.
    let repostPreviewByEventId = $derived(
        new Map(history.posts.flatMap((post) => isRepostOuterKind(post.kind)
            ? [[post.eventId, repostPreviews.getPreview(post)] as const]
            : [])),
    );
    function getRepostTargetLabel(kind: number | undefined): string | null {
        return kind === 6 ? $_("repost.entry") : kind === 16 ? $_("composerTarget.genericRepost") : null;
    }
    function getRepostPreview(post: PostHistoryRecord) {
        return repostPreviewByEventId.get(post.eventId)
            ?? repostPreviews.getPreview(post);
    }
    let repostResult = $state<PostRepostResult | null>(null);
    let repostUiGeneration = 0;
    $effect(() => {
        show; pubkeyHex; repostUiGeneration++; repostResult = null;
        return () => relatedTargetResolver.invalidateScope("post-history-repost-operation");
    });
    type RecordActionItemProps = Omit<
        ComponentProps<typeof PostHistoryRecordActionItems>,
        "order" | "showDeleteSeparator" | "afterExternalClient"
    >;

    function buildRecordActionItemProps(
        post: PostHistoryRecord,
        options: { externalClient: boolean },
    ): RecordActionItemProps {
        return {
            onRepost: canRepost(post) ? () => void handleRepost(post) : undefined,
            repostPending,
            kind: post.kind,
            copyFailed: copyNeventUi.copyState[post.eventId] === "failed",
            showBroadcast: !readOnly && canBroadcastPost(post),
            broadcastSending: isBroadcastSending(post),
            showDelete: canDeletePost(post),
            deletionSending: isDeletionSending(post),
            onCopyPointerDown: (event) =>
                copyNeventUi.captureCopyPointerPosition(post, event),
            onCopyNevent: (event) =>
                void copyNeventUi.handleCopyNevent(post, event),
            ...(options.externalClient
                ? {
                    externalClientLabel: getExternalClientOpenLabel(),
                    onOpenExternalClient: () => handleOpenExternalClient(post),
                }
                : {}),
            onShowRawJson: () =>
                openRawJson(post.rawEvent, [
                    ...post.relayHints,
                    ...post.acceptedRelays,
                    ...(post.fetchedRelays ?? []),
                ]),
            onBroadcastPointerDown: (event) =>
                captureBroadcastPointerPosition(post, event),
            onBroadcastPost: (event) => void handleBroadcastPost(post, event),
            onOpenDeleteConfirm: () => openDeleteConfirm(post),
        };
    }

    function canRepost(post: PostHistoryRecord): boolean {
        return !!onRepostPost && isRepostTargetKind(post.kind) && post.deletedAt === undefined
            && isPostHistoryRawEventConsistent(post.rawEvent, post);
    }
    async function handleRepost(post: PostHistoryRecord) {
        if (!onRepostPost || repostPending || !canRepost(post)) return;
        repostResult = null;
        const generation = repostUiGeneration;
        const owned = captureOperation();
        const result = await onRepostPost(post, (target, relayHints) => {
            if (!owned()) throw new DOMException("History tab suspended", "AbortError");
            return relatedTargetResolver.prepareRepostTarget({
            relationKind: "repost", scopeKey: "post-history-repost-operation",
            targetEventId: target.id, authorHint: target.pubkey, relayHints }, target); });
        if (generation === repostUiGeneration && show) repostResult = result;
    }
    const channelDisplay = usePostHistoryChannelDisplay({
        getShow: () => !destroyed && show,
        getSessionOpen: () => sessionOpen ?? active,
        getPosts: () => [...history.posts, ...history.posts.flatMap((post) => {
            if (!isRepostOuterKind(post.kind)) return [];
            const preview = getRepostPreview(post);
            return preview.status === "resolved" && preview.event?.kind === 42
                ? [repostTargetToPost(preview.event, preview.relayHints)] : [];
        })],
        getRxNostr: () => destroyed ? undefined : rxNostr,
        getRelayConfig: () => destroyed ? null : relayConfig,
        getIsSearchMode: () => history.isSearchMode,
    });
    const quotePreviews = usePostHistoryQuotePreviews({
        getShow: () => !destroyed && show,
        getPosts: () => history.posts,
        getSourceEvents: () => quoteSourceEvents,
        getRxNostr: () => destroyed ? undefined : rxNostr,
        getRelayConfig: () => destroyed ? null : relayConfig,
        relatedTargetResolver,
        profileSyncCoordinator,
    });

    function getRepostChannelText(post: PostHistoryRecord): string | null {
        const preview = getRepostPreview(post);
        return preview.status === "resolved" && preview.event?.kind === 42
            ? channelDisplay.getChannelText(repostTargetToPost(preview.event, preview.relayHints), $_) : null;
    }

    function collectQuoteRelatedTargetDescriptors(posts: PostHistoryRecord[]) {
        const quoteIndex =
            postHistoryQuoteTargetDiscoveryAdapter.buildIndex(posts);
        return Object.values(quoteIndex.contextsByEventId).map((context) =>
            postHistoryQuoteTargetDiscoveryAdapter.toDescriptor(
                context,
                "post-history-listing-quote-visible-range-repair",
            ),
        );
    }
    const postHistoryThreadGraph = usePostHistoryThreadGraph({
        onRelatedEventsRefreshed: (status) => {
            if (status === "success" || status === "partial") showRelatedEventsResultMessage();
        },
        onDeletedPost: (eventId, deletedAt, deletionEventId) => history.patchDeletedPost(eventId, deletedAt, deletionEventId),
        getShow: () => !destroyed && show,
        getSessionOpen: () => sessionOpen ?? active,
        getPubkeyHex: () => destroyed ? null : pubkeyHex,
        getRxNostr: () => destroyed ? undefined : rxNostr,
        getRelayConfig: () => destroyed ? null : relayConfig,
        relatedTargetResolver,
        profileSyncCoordinator,
    });
    let postByEventId = $derived(
        new Map(history.posts.map((post) => [post.eventId, post])),
    );
    // One pass over the thread graph per change, shared by every reader below and in the list.
    let threadAnchorStateByEventId = $derived(
        new Map(history.posts.map((post) => [
            post.eventId,
            postHistoryThreadGraph.getAnchorState(post),
        ])),
    );
    function getThreadAnchorState(post: PostHistoryRecord) {
        return threadAnchorStateByEventId.get(post.eventId)
            ?? postHistoryThreadGraph.getAnchorState(post);
    }
    /**
     * Cards drawn for a listed post besides the post itself: its repost target
     * and its loaded thread nodes. Their quotes are shown as well.
     */
    function getQuoteSourceEventsForPost(post: PostHistoryRecord): PostHistoryQuoteSourceEvent[] {
        if (isRepostOuterKind(post.kind)) {
            const repost = getRepostPreview(post);
            // A reposted repost is opaque: its content never yields quote cards.
            return repost.status === "resolved" && repost.event && !isRepostOuterKind(repost.event.kind)
                ? [{ event: repost.event, relayHints: repost.relayHints }] : [];
        }
        const sources: PostHistoryQuoteSourceEvent[] = [];
        const visited = new Set<string>();
        const addNode = (node: { eventId: string; event: NostrEvent; relayUrls: string[] }) => {
            if (visited.has(node.eventId)) return false;
            visited.add(node.eventId);
            sources.push({ event: node.event, relayHints: node.relayUrls });
            return true;
        };
        const visitNode = (nodeState: PostHistoryThreadGraphNodeState | null) => {
            if (!nodeState || !addNode(nodeState.node)) return;
            visitNode(nodeState.parentNodeState);
            nodeState.replyNodeStates.forEach(visitNode);
        };
        const anchorState = getThreadAnchorState(post);
        visitNode(anchorState.parentNodeState);
        if (anchorState.parentNode) addNode(anchorState.parentNode);
        anchorState.replyNodeStates.forEach(visitNode);
        return sources;
    }
    let quoteSourceEventsByPostId = $derived(
        new Map(history.posts.map((post) => [post.eventId, getQuoteSourceEventsForPost(post)])),
    );
    let quoteSourceEvents = $derived([...quoteSourceEventsByPostId.values()].flat());

    function hasQuoteCards(eventId: string): boolean {
        return quotePreviews.getQuotePreviewsByEventId(eventId).length > 0;
    }

    /** Every quote card a listed post shows, quotes of quotes included. */
    function getPostQuoteCardStates(post: PostHistoryRecord): PostHistoryQuotePreviewState[] {
        const states: PostHistoryQuotePreviewState[] = [];
        const sourceIds = [post.eventId, ...(quoteSourceEventsByPostId.get(post.eventId) ?? [])
            .map((source) => source.event.id)];
        for (const sourceId of sourceIds) {
            for (const quote of quotePreviews.getQuotePreviewsByEventId(sourceId)) {
                states.push(quote);
                if (quote.status === "resolved") {
                    states.push(...quotePreviews.getNestedQuotePreviews(quote.event.id));
                }
            }
        }
        return states;
    }

    function getRelatedReactionTargets() {
        const targets = new Map<string, PostHistoryRelatedReactionCardTarget>();
        const listedPostIds = new Set(history.posts.filter((post) => ![6, 16].includes(post.kind)).map((post) => post.eventId));
        const addTarget = (event: NostrEvent, relayHints: string[]) => {
            const eventId = event.id;
            if (!eventId || listedPostIds.has(eventId)) return;
            targets.set(eventId, { eventId, targetAuthorPubkey: event.pubkey, targetKind: event.kind,
                relayHints: Array.from(new Set([...(targets.get(eventId)?.relayHints ?? []), ...relayHints])) });
        };
        const visitNode = (nodeState: PostHistoryThreadGraphNodeState | null) => {
            if (!nodeState) return;
            addTarget(nodeState.node.event, nodeState.node.relayUrls);
            visitNode(nodeState.parentNodeState);
            nodeState.replyNodeStates.forEach(visitNode);
        };
        for (const post of history.posts) {
            const outer = [6, 16].includes(post.kind) ? verifyRelatedEvent(post.rawEvent) : null;
            if (outer) addTarget(outer.event, [...(post.fetchedRelays ?? []), ...post.acceptedRelays, ...post.relayHints]);
            const repost = isRepostOuterKind(post.kind) ? getRepostPreview(post) : null;
            if (repost?.status === 'resolved' && repost.event) addTarget(repost.event, repost.relayHints);
            const anchorState = getThreadAnchorState(post);
            visitNode(anchorState.parentNodeState);
            anchorState.replyNodeStates.forEach(visitNode);
            for (const quote of getPostQuoteCardStates(post)) {
                if (quote.status === "resolved") addTarget(quote.event, quote.relayHints);
            }
        }
        return Array.from(targets.values());
    }
    let relatedReactionTargets = $derived.by(getRelatedReactionTargets);
    const relatedReactions = usePostHistoryRelatedReactions({
        getShow: () => !destroyed && show,
        getSessionOpen: () => sessionOpen ?? active,
        getPubkeyHex: () => destroyed ? null : pubkeyHex,
        getRxNostr: () => destroyed ? undefined : rxNostr,
        getRelayConfig: () => destroyed ? null : relayConfig,
        getTargets: () => relatedReactionTargets,
        profileSync: profileSyncCoordinator,
    });
    const inboundSync = usePostHistoryInboundInteractionsSync({
        getShow: () => !destroyed && show,
        getPubkeyHex: () => destroyed ? null : pubkeyHex,
        getRxNostr: () => destroyed ? undefined : rxNostr,
        getRelayConfig: () => destroyed ? null : relayConfig,
        getPosts: () => history.posts,
        onSavedInboundInteractions: (parentEventIds) =>
            postHistoryThreadGraph.loadCachedChildInteractionStateForPosts(
                history.posts,
                parentEventIds,
            ),
        reconcileDirectReplyCandidates: (candidates) =>
            reconcileInboundDirectReplyCandidates?.(candidates) ??
            Promise.resolve({
                changedParentEventIds: [],
                savedDirectReplyCount: 0,
                unresolvedParentEventIds: candidates
                    .map((candidate) => candidate.classification.parentEventId)
                    .filter((eventId): eventId is string => !!eventId),
            }),
    });
    const postActionUi =
        usePostHistoryPostActionUiController<PostHistoryRecord>();
    const copyNeventUi = usePostHistoryCopyNevent();

    function createTodayDateValue(): DateValue {
        const now = new Date();
        const year = `${now.getFullYear()}`;
        const month = `${now.getMonth() + 1}`.padStart(2, "0");
        const day = `${now.getDate()}`.padStart(2, "0");
        return parseDate(`${year}-${month}-${day}`);
    }

    let localHistoryDeleteConfirmOpen = $state(false);
    let activeUtilityPanel = $state<PostHistoryUtilityPanel>("none");
    let isExplicitNavigation = $state(false);
    let surroundingPostsNavigationRequestId = 0;
    /** The post whose "show surrounding posts" was chosen, highlighted until the next search or reset. */
    let surroundingPostsFocusEventId = $state<string | null>(null);
    $effect(() => {
        if (history.isSearchMode) surroundingPostsFocusEventId = null;
    });
    let jumpDateValue = $state<DateValue | undefined>(createTodayDateValue());
    let jumpDatePlaceholder = $state<DateValue | undefined>(
        createTodayDateValue(),
    );
    let jumpDatePickerOpen = $state(false);
    let isJumpingToDate = $state(false);
    let jumpToDateRequestId = 0;
    let showRefetchStatusLoader = $derived(history.showStatusLoader && !isJumpingToDate);
    let appliedLatestPostedReplyEventId: string | null = null;
    let headingMenuOpen = $state(false);
    let importDialogOpen = $state(false);
    const fullScan = usePostHistoryRelayFullScan({
        getShow: () => !destroyed && show,
        getScope: () => ({ ownerPubkeyHex: pubkeyHex, rxNostr, relayConfig }),
        onSettled: handleFullScanSettled,
    });
    const jsonlExport = usePostHistoryJsonlExport({
        getShow: () => show,
        getPubkeyHex: () => pubkeyHex,
        downloadContainer: overlayTarget,
        onStart: () => { headingMenuOpen = false; },
    });
    let showRelatedEventsResult = $state(false);
    let relatedEventsMessageKey = $state<"postHistory.relatedEventsChecking" | "postHistory.relatedEventsApplied">("postHistory.relatedEventsApplied");
    let relatedEventsResultTimeout: ReturnType<typeof setTimeout> | undefined;

    function hideRelatedEventsResultMessage(): void {
        if (relatedEventsResultTimeout !== undefined) {
            clearTimeout(relatedEventsResultTimeout);
            relatedEventsResultTimeout = undefined;
        }
        showRelatedEventsResult = false;
    }

    function showRelatedEventsResultMessage(key: typeof relatedEventsMessageKey = "postHistory.relatedEventsApplied"): void {
        hideRelatedEventsResultMessage();
        relatedEventsMessageKey = key;
        showRelatedEventsResult = true;
        if (key === "postHistory.relatedEventsApplied") {
            relatedEventsResultTimeout = setTimeout(hideRelatedEventsResultMessage, 1800);
        }
    }

    async function handleRefreshRelatedEvents(post: PostHistoryRecord, nodeEventId = post.eventId): Promise<void> {
        const owned = captureOperation();
        showRelatedEventsResultMessage("postHistory.relatedEventsChecking");
        try {
            await postHistoryThreadGraph.refreshRelatedEvents(post, nodeEventId);
        } finally {
            if (owned() && relatedEventsMessageKey === "postHistory.relatedEventsChecking") {
                hideRelatedEventsResultMessage();
            }
        }
    }

    let rawJsonDialogOpen = $state(false);
    let selectedRawEvent = $state<unknown>(null);
    let selectedRawRelayHints = $state<string[]>([]);
    let rawJsonSelectionVersion = $state(0);
    let deleteRequestState = $state<
        Record<string, "sending" | "failed" | undefined>
    >({});
    let broadcastRequestState = $state<Record<string, "sending" | undefined>>(
        {},
    );
    let showBroadcastFloatingMessage = $state(false);
    let broadcastFloatingMessageX = $state(0);
    let broadcastFloatingMessageY = $state(0);
    let broadcastFloatingMessageKey = $state<
        | "postHistory.broadcastSent"
        | "postHistory.broadcastFailed"
    >("postHistory.broadcastSent");
    let broadcastFloatingMessageTimeout:
        | ReturnType<typeof setTimeout>
        | undefined;
    let lastBroadcastPointerPosition = $state<
        BroadcastPointerPosition | undefined
    >(undefined);
    let reactionsExpandedByEventId = $state<Record<string, boolean>>({});
    let zapsExpandedByEventId = $state<Record<string, boolean>>({});
    const zapReadModels = usePostHistoryZapReadModels({
        getShow: () => !destroyed && show,
        getOwnerPubkey: () => (destroyed ? null : pubkeyHex),
        getTargets: () => history.posts,
        getRxNostr: () => rxNostr,
    });
    function toggleZaps(eventId: string): void {
        zapsExpandedByEventId = { ...zapsExpandedByEventId, [eventId]: !zapsExpandedByEventId[eventId] };
    }
    let fullscreenMediaItems = $state<FullscreenMediaItem[]>([]);
    let fullscreenIndex = $state(-1);
    let showImageFullscreen = $state(false);
    let postHistoryHeadingElement = $state<HTMLDivElement | null>(null);
    let historyContainer = $state<HTMLDivElement | null>(null);
    let autoLoadOlderSentinel = $state<HTMLDivElement | null>(null);
    let isAutoLoadingOlder = $state(false);
    let isAutoFetchingOlderFromRelays = $state(false);
    /** Set after an automatic relay fetch added nothing; the button takes over. */
    let olderRelayAutoFetchSuspended = $state(false);
    let isBrowserOnline = $state(typeof navigator === "undefined" || navigator.onLine !== false);
    let showOlderAutoLoadSpinner = $state(false);
    const OLDER_AUTO_LOAD_SPINNER_DELAY_MS = 150;
    let isAutoLoadingNewer = $state(false);
    let isAutoLoadingSearchOlder = $state(false);
    let searchAutoLoadRequestId = 0;
    /** Bumped when an auto-load settles so the sentinel remounts and re-observes the viewport. */
    let searchAutoLoadGeneration = $state(0);
    /** A stall applies only while the same results are listed; any new search replaces them and lifts it. */
    let stalledSearchAutoLoad = $state.raw<{ key: string; posts: readonly PostHistoryRecord[] } | null>(null);
    let consideredSelfPostRevision = 0;
    let autoLoadOlderAwaitingExit = false;
    let autoLoadNewerAwaitingExit = false;
    let autoLoadOlderSentinelIsIntersecting = false;
    let autoLoadNewerSentinelIsIntersecting = false;
    let autoLoadOlderObserverContext: PostHistoryAutoLoadSentinelObserverContext | null = null;
    let autoLoadNewerObserverContext: PostHistoryAutoLoadSentinelObserverContext | null = null;
    const supportsAutoLoadOlder = typeof IntersectionObserver !== "undefined";
    const isOlderRelayAutoFetchMode = $derived(
        supportsAutoLoadOlder && isBrowserOnline && !olderRelayAutoFetchSuspended,
    );

    $effect(() => {
        if (typeof window === "undefined") return;
        const updateOnline = () => {
            isBrowserOnline = navigator.onLine !== false;
        };
        updateOnline();
        window.addEventListener("online", updateOnline);
        window.addEventListener("offline", updateOnline);
        return () => {
            window.removeEventListener("online", updateOnline);
            window.removeEventListener("offline", updateOnline);
        };
    });

    $effect(() => {
        // An owner or runtime change strands any in-flight automatic load:
        // its finally no longer owns these flags.
        void pubkeyHex;
        void rxNostr;
        untrack(() => {
            isAutoLoadingOlder = false;
            isAutoFetchingOlderFromRelays = false;
            autoLoadOlderAwaitingExit = false;
            olderRelayAutoFetchSuspended = false;
        });
    });

    $effect(() => {
        // Leaving the local end (new posts, a jump, or returning to latest)
        // gives the next approach to the end a fresh automatic attempt.
        if (history.state.hasOlderLocal) {
            untrack(() => {
                olderRelayAutoFetchSuspended = false;
            });
        }
    });
    let hasNewerAutoLoadTopReservation = $state(false);
    let pendingNewerAutoLoadTopReservationRestore: {
        anchor: ReturnType<typeof historyViewport.captureHistoryScrollAnchor>;
    } | null = null;
    let searchInputElement = $state<HTMLInputElement | null>(null);
    let showDelayedListLoading = $state(false);
    let initialReadyReported = $state(false);
    const relatedPreviewCollapse = createRelatedPreviewCollapseRegistry();
    const previewCollapse = usePostHistoryPreviewCollapse({
        getShow: () => !destroyed && show,
        getSessionOpen: () => sessionOpen ?? active,
        getPosts: () => [
            ...history.posts.map((post) => ({
                eventId: post.eventId,
                content: resolveEventContentBody(post.content, post.tags),
            })),
            ...Object.values(relatedPreviewCollapse.entries),
        ],
        getContainer: () => historyContainer,
    });
    setRelatedPreviewCollapseContext({
        ...previewCollapse,
        registerPreview: relatedPreviewCollapse.registerPreview,
        unregisterPreview: relatedPreviewCollapse.unregisterPreview,
    });
    const historyViewport = usePostHistoryDialogViewport({
        getShow: () => !destroyed && show,
        getPubkeyHex: () => destroyed ? null : pubkeyHex,
        getPosts: () => history.posts,
        getLocale: () => $locale,
        getContainer: () => historyContainer,
        getIsSearchMode: () => history.isSearchMode,
        getSearchQuery: () => history.state.searchQuery,
    });

    // Observe the shape of related content, independently of profile and badge updates.
    function threadLayoutKey(state: ReturnType<typeof getThreadAnchorState> | PostHistoryThreadGraphNodeState): unknown {
        const parent = state.parentExpansion;
        return [
            parent.visibleParent && [
                state.parentNodeState?.node.eventId ?? ("parentNode" in state ? state.parentNode?.eventId : null),
                parent.parentDeleted,
                parent.parentMissing,
                parent.parentError,
                state.parentNodeState && threadLayoutKey(state.parentNodeState),
            ],
            state.repliesActionState.visible && state.replyNodeStates.map(reply => [
                reply.node.eventId, threadLayoutKey(reply),
            ]),
        ];
    }

    let previousRelatedLayout: { posts: PostHistoryRecord[]; key: string } | null = null;
    $effect.pre(() => {
        if (!show || !historyContainer) {
            previousRelatedLayout = null;
            return;
        }
        const posts = history.posts;
        const key = JSON.stringify(posts.map(post => {
            const quotes = getPostQuoteCardStates(post).map(quote => [quote.eventId,
                quote.status === "idle" ? "loading" : quote.status]);
            if (isRepostOuterKind(post.kind)) {
                const preview = getRepostPreview(post);
                return [preview.status, preview.event?.id, preview.saveFailed,
                    preview.event?.kind === 42 ? getRepostChannelText(post) : null, quotes];
            }
            return [
                quotes,
                threadLayoutKey(getThreadAnchorState(post)),
            ];
        }));
        const previous = previousRelatedLayout;
        previousRelatedLayout = { posts, key };
        if (previous?.posts === posts && previous.key !== key) {
            untrack(() => {
                const owned = captureOperation();
                historyViewport.preserveRelatedLayoutScroll(() => owned() && history.posts === posts);
            });
        }
    });
    const emojiState = usePostHistoryEmojiState({
        getShow: () => !destroyed && show,
        getSessionOpen: () => sessionOpen ?? active,
        getEmojiUrls: () => dialogEmojiUrls,
        onStateChanged: (changedUrls) => {
            const affectedEventIds = collectPreviewEventIdsForEmojiUrls(
                postEventIdsByEmojiUrl,
                changedUrls,
            );
            if (affectedEventIds.size > 0) {
                void previewCollapse.remeasure(affectedEventIds);
            }
        },
    });

    // Listing updates retain existing records when paging and replace changed records.
    const displayPreviewModelByPost = new WeakMap<PostHistoryRecord, PostContentRenderModel>();

    function getDisplayPreviewModel(
        post: PostHistoryRecord,
    ): PostContentRenderModel {
        const cached = displayPreviewModelByPost.get(post);
        if (cached) return cached;

        const content = isRepostOuterKind(post.kind) ? "" : resolveEventContentBody(post.content, post.tags);
        const displayContent = stripPostHistoryInlineQuoteUrisForDisplay({
            content,
            tags: post.tags,
        });
        const model = buildPostContentRenderModel({
            kind: post.kind,
            sourceContent: content,
            displayContent,
            tags: post.tags,
            media: restoreAvifHistoryMedia(content, post.media),
        });
        displayPreviewModelByPost.set(post, model);
        return model;
    }

    /**
     * One loader per event for the current account, runtime and relay config.
     * PostContentPreview resubscribes to the payload whenever it is handed a
     * new loader, and the thread cards re-read theirs on every graph change.
     */
    const sensitiveBodyLoaders = createSensitiveBodyLoaderCache();

    function getSensitiveBodyLoader(event: NostrEvent | null | undefined) {
        return sensitiveBodyLoaders.get(event, {
            ownerPubkey: pubkeyHex,
            rxNostr,
            relayConfig,
        });
    }

    let previewModelByEventId = $derived.by(() => {
        const nextContent: Record<string, PostContentRenderModel> = {};

        for (const post of history.posts) {
            nextContent[post.eventId] = getDisplayPreviewModel(post);
        }

        return nextContent;
    });
    // Only the post's own text is inside its collapse-measured element.
    const postEventIdsByEmojiUrl = $derived(
        buildEmojiUrlPreviewIndex([
            ...Object.entries(previewModelByEventId).map(([eventId, previewModel]) => ({
                eventId,
                emojiUrls: previewModel.previewContent.emojiUrls,
            })),
            ...Object.values(relatedPreviewCollapse.entries).map(({ eventId, emojiUrls }) => ({
                eventId,
                emojiUrls,
            })),
        ]),
    );
    let headingStatusMessageKey = $derived(
        history.isRefetchingAroundCurrentView
            ? null
            : history.currentViewRefetchStatusMessageKey ?? history.syncStatusMessageKey,
    );
    let headingStatusMessageValues = $derived(
        history.currentViewRefetchStatusMessageKey
            ? history.currentViewRefetchStatusMessageValues
            : null,
    );
    let headingStatusError = $derived(
        history.syncStatus === "failed" ||
            history.currentViewRefetchStatusMessageKey ===
                "postHistory.repairFetchFailed",
    );
    let canUseReturnToLatest = $derived(
        history.canReturnToLatest || !historyViewport.isHistoryScrolledToTop,
    );
    let canUseJumpToOldest = $derived(
        history.canJumpToOldest || !historyViewport.isHistoryScrolledToBottom,
    );
    let isHistoryListLoading = $derived(
        history.isSearchMode
            ? history.searchResultStatus === "loading"
            : history.initialLocalLoadStatus === "loading",
    );
    let canShowEmptyHistoryState = $derived(
        history.posts.length === 0
        && (history.isSearchMode
            ? history.searchResultStatus === "ready"
            : history.initialLocalLoadStatus === "ready"),
    );
    $effect(() => {
        if (!show || initialReadyReported || !onInitialReady) return;
        const loadStatus = history.isSearchMode
            ? history.searchResultStatus
            : history.initialLocalLoadStatus;
        if (!pubkeyHex || history.posts.length > 0 || loadStatus === "ready" || loadStatus === "failed") {
            initialReadyReported = true;
            onInitialReady();
        }
    });

    // A model depends on its event alone, so an unchanged event keeps its model and
    // the cards showing it are left alone when another part of the graph changes.
    const relatedPreviewModelByEvent = new WeakMap<NostrEvent, PostContentRenderModel>();
    let lastRelatedPreviewModelByEventId: Record<string, PostContentRenderModel> = {};

    function addRelatedPreviewModel(
        event: NostrEvent,
        models: Record<string, PostContentRenderModel>,
    ): void {
        if (models[event.id]) {
            return;
        }

        // Each of these cards shows its quotes beneath it, so their URIs leave the text.
        let model = relatedPreviewModelByEvent.get(event);
        if (!model) {
            model = isComposerInteractionKind(event.kind)
                ? buildComposerInteractionRenderModel(event)
                : buildQuoteSourceRenderModel(event);
            relatedPreviewModelByEvent.set(event, model);
        }
        models[event.id] = model;
    }

    function addThreadNodePreviewModels(
        nodeState: PostHistoryThreadGraphNodeState | null,
        models: Record<string, PostContentRenderModel>,
        visitedEventIds: Set<string>,
    ): void {
        if (!nodeState || visitedEventIds.has(nodeState.node.eventId)) {
            return;
        }

        visitedEventIds.add(nodeState.node.eventId);
        addRelatedPreviewModel(nodeState.node.event, models);
        addThreadNodePreviewModels(
            nodeState.parentNodeState,
            models,
            visitedEventIds,
        );
        for (const replyState of nodeState.replyNodeStates) {
            addThreadNodePreviewModels(replyState, models, visitedEventIds);
        }
    }

    let relatedPreviewModelByEventId = $derived.by(() => {
        const models: Record<string, PostContentRenderModel> = {};

        for (const post of history.posts) {
            const visitedEventIds = new Set<string>();
            const repostTarget = isRepostOuterKind(post.kind) ? getRepostPreview(post).event : null;
            if (repostTarget) addRelatedPreviewModel(repostTarget, models);
            for (const source of quoteSourceEventsByPostId.get(post.eventId) ?? []) {
                addRelatedPreviewModel(source.event, models);
            }
            for (const sourceId of [post.eventId, ...(quoteSourceEventsByPostId.get(post.eventId) ?? [])
                .map((source) => source.event.id)]) {
                for (const quotePreview of quotePreviews.getQuotePreviewsByEventId(sourceId)) {
                    if (quotePreview.status === "resolved") {
                        addRelatedPreviewModel(quotePreview.event, models);
                    }
                }
            }

            const graphState = getThreadAnchorState(post);
            if (graphState.parentNode) {
                addRelatedPreviewModel(graphState.parentNode.event, models);
            }
            addThreadNodePreviewModels(
                graphState.parentNodeState,
                models,
                visitedEventIds,
            );
            for (const replyState of graphState.replyNodeStates) {
                addThreadNodePreviewModels(
                    replyState,
                    models,
                    visitedEventIds,
                );
            }
        }

        const eventIds = Object.keys(models);
        if (
            eventIds.length !== Object.keys(lastRelatedPreviewModelByEventId).length
            || eventIds.some((eventId) =>
                models[eventId] !== lastRelatedPreviewModelByEventId[eventId])
        ) {
            lastRelatedPreviewModelByEventId = models;
        }
        return lastRelatedPreviewModelByEventId;
    });

    // A quote of a quote is the last level shown, so its own quote URIs stay in the text.
    const nestedQuoteModelByEvent = new WeakMap<NostrEvent, PostContentRenderModel>();
    let lastNestedQuoteModelByEventId: Record<string, PostContentRenderModel> = {};
    let nestedQuoteModelByEventId = $derived.by(() => {
        const models: Record<string, PostContentRenderModel> = {};
        for (const post of history.posts) {
            const sourceIds = [post.eventId, ...(quoteSourceEventsByPostId.get(post.eventId) ?? [])
                .map((source) => source.event.id)];
            for (const sourceId of sourceIds) {
                for (const quote of quotePreviews.getQuotePreviewsByEventId(sourceId)) {
                    if (quote.status !== "resolved") continue;
                    for (const nested of quotePreviews.getNestedQuotePreviews(quote.event.id)) {
                        if (nested.status !== "resolved" || models[nested.event.id]) continue;
                        let model = nestedQuoteModelByEvent.get(nested.event);
                        if (!model) {
                            model = isComposerInteractionKind(nested.event.kind)
                                ? buildComposerInteractionRenderModel(nested.event)
                                : buildPostContentRenderModel({ kind: nested.event.kind, eventId: nested.event.id,
                                    sourceContent: nested.event.content, tags: nested.event.tags });
                            nestedQuoteModelByEvent.set(nested.event, model);
                        }
                        models[nested.event.id] = model;
                    }
                }
            }
        }
        const eventIds = Object.keys(models);
        if (eventIds.length !== Object.keys(lastNestedQuoteModelByEventId).length
            || eventIds.some((eventId) => models[eventId] !== lastNestedQuoteModelByEventId[eventId])) {
            lastNestedQuoteModelByEventId = models;
        }
        return lastNestedQuoteModelByEventId;
    });

    let dialogEmojiUrls = $derived.by(() => {
        const urls = new Set<string>();

        for (const previewModel of [
            ...Object.values(previewModelByEventId),
            ...Object.values(relatedPreviewModelByEventId),
            ...Object.values(nestedQuoteModelByEventId),
        ]) {
            for (const url of previewModel.previewContent.emojiUrls) {
                urls.add(url);
            }
        }

        for (const post of history.posts) {
            const graphState = getThreadAnchorState(post);
            if (!reactionsExpandedByEventId[post.eventId]) {
                continue;
            }

            for (const reactionGroup of graphState.reactionReadModel.groups) {
                if (reactionGroup.emojiUrl) {
                    urls.add(reactionGroup.emojiUrl);
                }
            }
        }

        for (const target of relatedReactionTargets) {
            if (!reactionsExpandedByEventId[target.eventId]) continue;
            const reactionModel = getRelatedReactionReadModel(target.eventId);
            for (const reactionGroup of reactionModel?.groups ?? []) {
                if (reactionGroup.emojiUrl) urls.add(reactionGroup.emojiUrl);
            }
        }

        return [...urls];
    });

    function resetDialogState(): void {
        surroundingPostsNavigationRequestId += 1;
        surroundingPostsFocusEventId = null;
        profileSyncCoordinator.reset();
        copyNeventUi.resetState();
        hideBroadcastFloatingMessage();
        jsonlExport.hideMessage();
        hideRelatedEventsResultMessage();
        postActionUi.resetDeleteConfirmation();
        importDialogOpen = false;
        fullScan.setOpen(false);
        rawJsonDialogOpen = false;
        selectedRawEvent = null;
        localHistoryDeleteConfirmOpen = false;
        activeUtilityPanel = "none";
        isExplicitNavigation = false;
        jumpDateValue = createTodayDateValue();
        jumpDatePlaceholder = createTodayDateValue();
        jumpDatePickerOpen = false;
        jumpToDateRequestId += 1;
        isJumpingToDate = false;
        headingMenuOpen = false;
        deleteRequestState = {};
        broadcastRequestState = {};
        resetPendingDeletionRequests();
        reactionsExpandedByEventId = {};
        zapsExpandedByEventId = {};
        emojiState.resetState();
        fullscreenMediaItems = [];
        fullscreenIndex = -1;
        showImageFullscreen = false;
    }

    export function prepareClose() {
        if (closing) return;
        closing = true;
        surroundingPostsNavigationRequestId += 1;
        jumpToDateRequestId += 1;
        isJumpingToDate = false;
        resetSearchAutoLoad();
        const wasSearchMode = history.isSearchMode;
        if (wasSearchMode) {
            historyViewport.clearCurrentSessionScrollAnchor();
        }
        history.resetSearchState();
        const shouldClearAllSessionScrollState = history.prepareForClose();
        if (shouldClearAllSessionScrollState) {
            historyViewport.clearAllSessionScrollAnchorsForCurrentPubkey();
        } else if (!wasSearchMode) {
            historyViewport.saveCurrentSessionScrollAnchor();
        }
        channelDisplay.cancelCurrentChannelResolution();
        postHistoryThreadGraph.cancelCurrentGraphFetches();
        postActionUi.resetDeleteConfirmation();
        importDialogOpen = false;
        fullScan.setOpen(false);
        rawJsonDialogOpen = false;
        selectedRawEvent = null;
        localHistoryDeleteConfirmOpen = false;
        headingMenuOpen = false;
        copyNeventUi.hideCopyFloatingMessage();
        hideBroadcastFloatingMessage();
        jsonlExport.hideMessage();
        hideRelatedEventsResultMessage();
        jsonlExport.cancel();
        showImageFullscreen = false;
        fullscreenMediaItems = [];
        fullscreenIndex = -1;
        activationEpoch++;
    }
    function handleClose() {
        prepareClose();
        onClose?.();
    }



    $effect.pre(() => {
        const shouldReserveTopSlot =
            supportsAutoLoadOlder
            && !history.isSearchMode
            && history.state.listingMode === "contiguous"
            && !isExplicitNavigation
            && history.state.hasNewerLocal;

        if (untrack(() => hasNewerAutoLoadTopReservation) === shouldReserveTopSlot) {
            return;
        }

        pendingNewerAutoLoadTopReservationRestore = {
            anchor: historyViewport.captureHistoryScrollAnchor(),
        };
        hasNewerAutoLoadTopReservation = shouldReserveTopSlot;
    });

    $effect(() => {
        hasNewerAutoLoadTopReservation;
        const pendingRestore = untrack(
            () => pendingNewerAutoLoadTopReservationRestore,
        );
        if (!pendingRestore) {
            return;
        }

        historyViewport.restoreHistoryScrollAnchor(pendingRestore.anchor);
        pendingNewerAutoLoadTopReservationRestore = null;
    });

    $effect(() => {
        if (sessionOpen ?? active) return;
        untrack(() => { jsonlExport.cancel(); resetDialogState(); });
    });

    $effect(() => {
        if (jsonlExport.running && jsonlExport.ownerPubkeyHex && pubkeyHex !== jsonlExport.ownerPubkeyHex) {
            jsonlExport.cancel();
        }
    });

    $effect(() => {
        if (!show || !isHistoryListLoading || (onInitialReady && !initialReadyReported)) {
            showDelayedListLoading = false;
            return;
        }

        showDelayedListLoading = false;
        const timeoutId = setTimeout(() => {
            if (show && isHistoryListLoading) {
                showDelayedListLoading = true;
            }
        }, POST_HISTORY_LIST_LOADING_DELAY_MS);

        return () => {
            clearTimeout(timeoutId);
        };
    });

    const autoLoadRootSize = usePostHistoryAutoLoadRootHeight({
        getRoot: () => historyContainer,
    });

    $effect(() => {
        if (!show || !autoLoadOlderSentinel || !isAutoLoadingOlder
            || !historyViewport.isHistoryScrolledToBottom || history.syncStatus === "syncing") {
            return;
        }
        const owned = captureOperation();
        const timer = setTimeout(() => {
            if (owned()) showOlderAutoLoadSpinner = true;
        }, OLDER_AUTO_LOAD_SPINNER_DELAY_MS);
        return () => {
            clearTimeout(timer);
            showOlderAutoLoadSpinner = false;
        };
    });

    $effect(() => {
        const sentinel = autoLoadOlderSentinel;
        const root = historyContainer;
        const rootHeight = autoLoadRootSize.height;
        const resizeGeneration = autoLoadRootSize.resizeGeneration;
        const enabled =
            show
            && !!sentinel
            && !!root
            && rootHeight !== null
            && rootHeight > 0
            && !history.isSearchMode
            && history.state.listingMode === "contiguous"
            && (history.state.hasOlderLocal || canAutoFetchOlderFromRelays())
            && !history.isFetchingOlderFromRelays
            && !history.isRefetchingAroundCurrentView;
        if (!enabled || !supportsAutoLoadOlder) {
            autoLoadOlderAwaitingExit = false;
            autoLoadOlderSentinelIsIntersecting = false;
            autoLoadOlderObserverContext = null;
            return;
        }

        const observation = observePostHistoryAutoLoadSentinel({
            direction: "older",
            root,
            sentinel,
            rootHeight,
            resizeGeneration,
            previousContext: autoLoadOlderObserverContext,
            isAutoLoading: () => isAutoLoadingOlder,
            isAwaitingExit: () => autoLoadOlderAwaitingExit,
            clearAwaitingExit: () => {
                autoLoadOlderAwaitingExit = false;
            },
            setSentinelIntersecting: (isIntersecting) => {
                autoLoadOlderSentinelIsIntersecting = isIntersecting;
            },
            canAutoLoad: canAutoLoadOlderEdge,
            load: handleAutoLoadOlderEdge,
        });
        autoLoadOlderObserverContext = observation.context;

        return () => {
            observation.dispose();
        };
    });

    $effect(() => {
        // Track window replacements (rebase, reload) rather than their contents.
        void history.state.loadedPosts;
        untrack(() => autoLoadOlderObserverContext?.reconcileAfterWindowChange());
    });

    $effect(() => {
        const root = historyContainer;
        const rootHeight = autoLoadRootSize.height;
        const resizeGeneration = autoLoadRootSize.resizeGeneration;
        const enabled =
            show
            && !!root
            && rootHeight !== null
            && rootHeight > 0
            && !history.isSearchMode
            && history.state.listingMode === "contiguous"
            && history.state.hasNewerLocal
            && hasNewerAutoLoadTopReservation
            && !isExplicitNavigation
            && !history.isRefetchingAroundCurrentView;
        if (!enabled || !supportsAutoLoadOlder) {
            autoLoadNewerAwaitingExit = false;
            autoLoadNewerSentinelIsIntersecting = false;
            autoLoadNewerObserverContext = null;
            return;
        }

        const previousObserverContext = autoLoadNewerObserverContext;
        let isObserverActive = true;
        let cleanupObserver = () => {};
        let setupFrame: number | null = null;
        void tick().then(() => {
            if (!isObserverActive) {
                return;
            }

            setupFrame = requestAnimationFrame(() => {
                setupFrame = null;
                if (!isObserverActive) {
                    return;
                }

                const sentinel = root.querySelector<HTMLDivElement>(
                    ".post-history-auto-load-newer-sentinel",
                );
                if (!sentinel || historyContainer !== root) {
                    return;
                }

                const observation = observePostHistoryAutoLoadSentinel({
                    direction: "newer",
                    root,
                    sentinel,
                    rootHeight,
                    resizeGeneration,
                    previousContext: previousObserverContext,
                    isAutoLoading: () => isAutoLoadingNewer,
                    isAwaitingExit: () => autoLoadNewerAwaitingExit,
                    clearAwaitingExit: () => {
                        autoLoadNewerAwaitingExit = false;
                    },
                    setSentinelIntersecting: (isIntersecting) => {
                        autoLoadNewerSentinelIsIntersecting = isIntersecting;
                    },
                    canAutoLoad: canAutoLoadNewerPosts,
                    load: () => {
                        void handleAutoLoadNewer();
                    },
                });
                autoLoadNewerObserverContext = observation.context;
                cleanupObserver = observation.dispose;
            });
        });

        return () => {
            isObserverActive = false;
            if (setupFrame !== null) {
                cancelAnimationFrame(setupFrame);
            }
            cleanupObserver();
        };
    });

    onDestroy(() => {
        destroyed = true;
        activationEpoch++;
        surroundingPostsNavigationRequestId += 1;
        jsonlExport.cancel();
        resetPendingDeletionRequests();
        profileSyncCoordinator.dispose();
        jsonlExport.hideMessage();
        hideRelatedEventsResultMessage();
    });

    $effect(() => {
        if (!show || !latestPostedEvent?.id) {
            return;
        }

        const eventId = latestPostedEvent.id;
        const owned = captureOperation();
        if (appliedLatestPostedReplyEventId === eventId) {
            return;
        }

        history.posts;
        void postHistoryThreadGraph
            .recordPostedReply(latestPostedEvent, history.posts)
            .then((applied) => {
                if (applied && owned()) {
                    appliedLatestPostedReplyEventId = eventId;
                }
            })
            .catch(() => undefined);
    });

    const listedPostEventIdsKey = $derived(
        history.posts.map((post) => post.eventId).join("\n"),
    );

    $effect(() => {
        const postIdsKey = listedPostEventIdsKey;
        if (!show || !postIdsKey) {
            return;
        }

        const posts = untrack(() => history.posts);
        const postEventIds = untrack(() => posts.map((post) => post.eventId));
        void reconcilePendingDeletionRequestsForParentEventIds(
            postEventIds,
        ).catch(() => undefined);

        void untrack(() =>
            postHistoryThreadGraph.loadCachedChildInteractionStateForPosts(
                posts,
            ),
        );
    });

    $effect(() => {
        const revision = inboundInteractionSave?.revision ?? 0;
        const parentEventIds = inboundInteractionSave?.parentEventIds ?? [];
        const posts = history.posts;
        if (!show || revision <= 0 || parentEventIds.length === 0) {
            return;
        }

        void untrack(() => relatedReactions.refreshCachedReactions(parentEventIds)).catch(() => undefined);

        void untrack(() =>
            postHistoryThreadGraph.loadCachedChildInteractionStateForPosts(
                posts,
                parentEventIds,
            ),
        );

        const owned = captureOperation();
        void triggerPostHistoryChildInteractionDeletionLifecycle({
            source: "dialog-inbound-save",
            parentEventIds,
            rxNostr,
            relayConfig,
            isActive: owned,
        })
            .then((result) => {
                if (
                    !owned() ||
                    (result.deletedReactionEventIds.length === 0 &&
                        result.deletedReplyEventIds.length === 0)
                ) {
                    return;
                }

                return postHistoryThreadGraph.loadCachedChildInteractionStateForPosts(
                    history.posts,
                    result.checkedParentEventIds,
                );
            })
            .catch(() => undefined);
    });

    $effect(() => {
        const revision = authoredSelfPostSave?.revision ?? 0;
        const eventIds = authoredSelfPostSave?.eventIds ?? [];
        if (!show || revision <= 0 || history.isSearchMode) {
            return;
        }
        // Away from the latest window, consider each save only once so later
        // navigation is not pulled back by an old save.
        if (history.canReturnToLatest && consideredSelfPostRevision === revision) {
            return;
        }

        consideredSelfPostRevision = revision;
        void untrack(() => history.showSavedSelfPosts(eventIds)).catch(() => undefined);
    });

    $effect(() => {
        if (!show) {
            return;
        }

        return () => {
            channelDisplay.cancelCurrentChannelResolution();
        };
    });

    function translateDialogMessage(
        state: PostHistoryDialogMessageState | null,
    ): string | null {
        if (!state) {
            return null;
        }

        return state.values
            ? $_(state.key, { values: state.values })
            : $_(state.key);
    }

    function buildVisibleCountLabel(): string | null {
        const totalCountKnown = history.displayTotalCountKnown;
        return translateDialogMessage(
            resolvePostHistoryCountSummaryState({
                totalCount: history.displayTotalCount,
                totalCountKnown,
                totalCountStatus: totalCountKnown
                    ? "ready"
                    : history.displayTotalCountStatus,
                isSearchMode: history.isSearchMode,
            }),
        );
    }

    function parseDateValueToCreatedAt(
        value: DateValue | undefined,
    ): number | null {
        if (!value) {
            return null;
        }

        const year = Number(value.year);
        const month = Number(value.month);
        const day = Number(value.day);
        // The Date constructor reads years 0-99 as 1900-1999; setFullYear keeps them as written.
        const date = new Date(0);
        date.setFullYear(year, month - 1, day);
        date.setHours(23, 59, 59, 999);
        const time = date.getTime();
        return Number.isFinite(time) ? Math.floor(time / 1000) : null;
    }

    function getLoadOlderLabel(): string {
        return $_(
            resolvePostHistoryNavigationLabelKey({
                direction: "older",
                isSearchMode: history.isSearchMode,
            }),
        );
    }

    function getLoadNewerLabel(): string {
        return $_(
            resolvePostHistoryNavigationLabelKey({
                direction: "newer",
                isSearchMode: history.isSearchMode,
            }),
        );
    }

    async function handleLoadOlder(): Promise<void> {
        const owned = captureOperation();
        if (!owned()) return;
        const isSearchMode = history.isSearchMode;
        const scrollAnchor = isSearchMode
            ? historyViewport.captureHistoryScrollAnchor()
            : null;
        const changed = await history.loadOlder();
        if (!owned()) return;

        if (changed && isSearchMode) {
            historyViewport.restoreHistoryScrollAnchor(scrollAnchor);
        }
    }

    /** Request the next search page from the bottom sentinel; each page mounts a new sentinel. */
    function requestAutoLoadSearchOlder(): boolean {
        if (!show || !history.isSearchMode || !history.canLoadOlder || isAutoLoadingSearchOlder) {
            return false;
        }
        const key = getSearchAutoLoadKey();
        const postsBefore = history.posts;
        const requestId = ++searchAutoLoadRequestId;
        const owned = captureOperation();
        isAutoLoadingSearchOlder = true;
        // The next page is appended below the viewport, so keep the user's scroll as is:
        // restoring an anchor captured at the start would undo scrolling done during the load.
        void history.loadOlder()
            .then(() => {
                // A load that left the results untouched would leave this sentinel spent; offer the button instead.
                // A newer search (even for the same query) replaces the results or is still loading, so it is not a stall.
                if (
                    owned()
                    && requestId === searchAutoLoadRequestId
                    && getSearchAutoLoadKey() === key
                    && history.posts === postsBefore
                    && !history.isSearchPageLoading
                ) {
                    stalledSearchAutoLoad = { key, posts: postsBefore };
                }
            })
            .finally(() => {
                if (requestId !== searchAutoLoadRequestId) return;
                isAutoLoadingSearchOlder = false;
                searchAutoLoadGeneration += 1;
            });
        return true;
    }

    function getSearchAutoLoadKey(): string {
        return `${pubkeyHex ?? ""}\n${history.state.searchQuery}\n${history.state.searchPage}`;
    }

    function isSearchAutoLoadStalled(): boolean {
        return stalledSearchAutoLoad !== null
            && stalledSearchAutoLoad.key === getSearchAutoLoadKey()
            && stalledSearchAutoLoad.posts === history.posts;
    }

    function resetSearchAutoLoad(): void {
        searchAutoLoadRequestId += 1;
        isAutoLoadingSearchOlder = false;
        stalledSearchAutoLoad = null;
    }

    function canAutoLoadOlderPosts(): boolean {
        return show
            && !history.isSearchMode
            && history.state.listingMode === "contiguous"
            && history.state.hasOlderLocal
            && !history.isRefetchingAroundCurrentView;
    }

    /** Continue scrolling past the local end by fetching from relays. */
    function canAutoFetchOlderFromRelays(): boolean {
        return show
            && isOlderRelayAutoFetchMode
            && !history.isSearchMode
            && history.state.listingMode === "contiguous"
            && history.isOlderLocalAvailabilityKnown
            && !history.state.hasOlderLocal
            && !history.showSavedPostsBoundary
            // Only the in-flight jump is excluded. isExplicitNavigation stays
            // set after a jump, while older auto-load continues as usual.
            && !isJumpingToDate
            // Wait for the open refresh: its reads would leave this attempt
            // without sources and suspend it as empty.
            && !history.isFetchingFromRelays
            && history.canFetchOlderFromRelays;
    }

    function canAutoLoadOlderEdge(): boolean {
        return canAutoLoadOlderPosts() || canAutoFetchOlderFromRelays();
    }

    function handleAutoLoadOlderEdge(): void {
        if (history.state.hasOlderLocal) {
            void handleAutoLoadOlder();
        } else {
            void handleAutoFetchOlderFromRelays();
        }
    }

    function createAutoLoadViewportCommit() {
        let scrollAnchor: ReturnType<
            typeof historyViewport.captureHistoryScrollAnchor
        > = null;

        return {
            captureAnchorEventId: () => {
                scrollAnchor = historyViewport.captureHistoryScrollAnchor();
                return scrollAnchor?.eventId ?? null;
            },
            canCommitWindowChange: (
                direction: "older" | "newer",
                currentPosts: PostHistoryRecord[],
                nextPosts: PostHistoryRecord[],
            ) =>
                historyViewport.canCommitAutoLoadWindowChange(
                    direction,
                    currentPosts,
                    nextPosts,
                ),
            onCommitted: () => {
                flushSync();
                historyViewport.restoreHistoryScrollAnchor(scrollAnchor, {
                    flushUpdates: false,
                });
                autoLoadOlderObserverContext?.reconcileAfterCommit();
                autoLoadNewerObserverContext?.reconcileAfterCommit();
            },
        };
    }

    async function handleAutoLoadOlder(): Promise<void> {
        const owned = captureOperation();
        if (
            isAutoLoadingOlder
            || autoLoadOlderAwaitingExit
            || !canAutoLoadOlderPosts()
        ) {
            return;
        }

        isAutoLoadingOlder = true;
        autoLoadOlderAwaitingExit = true;

        try {
            const changed = await history.loadOlder(createAutoLoadViewportCommit());
            // Reaching the local end lets the same arrival continue into one
            // relay fetch instead of waiting for the edge to be left first.
            if (owned() && (!changed || !history.state.hasOlderLocal)) {
                autoLoadOlderAwaitingExit = false;
            }
        } finally {
            if (!owned()) return;
            isAutoLoadingOlder = false;
            if (!autoLoadOlderSentinelIsIntersecting) {
                autoLoadOlderAwaitingExit = false;
            }
            autoLoadOlderObserverContext?.resumeAfterLoad();
        }
    }

    async function handleAutoFetchOlderFromRelays(): Promise<void> {
        const owned = captureOperation();
        if (
            isAutoLoadingOlder
            || autoLoadOlderAwaitingExit
            || !canAutoFetchOlderFromRelays()
        ) {
            return;
        }

        isAutoLoadingOlder = true;
        isAutoFetchingOlderFromRelays = true;
        autoLoadOlderAwaitingExit = true;
        const oldestBefore = history.state.loadedPosts.at(-1)?.eventId ?? null;
        let revealedRows = false;

        try {
            const changed = await runFetchOlderFromRelays();
            if (!owned()) return;
            // An empty, failed, or timed-out fetch hands control back to the
            // button so a sentinel resting at the edge does not refetch.
            if (!changed) olderRelayAutoFetchSuspended = true;
            // Rows shown by this fetch count as this arrival's load, like a
            // local chunk. Rows saved for a later local reveal let that
            // reveal follow while the edge stays near.
            revealedRows = changed
                && (history.state.loadedPosts.at(-1)?.eventId ?? null) !== oldestBefore;
            autoLoadOlderAwaitingExit = revealedRows;
        } finally {
            if (owned()) {
                isAutoLoadingOlder = false;
                isAutoFetchingOlderFromRelays = false;
                // The observer was rebuilt during the fetch, so its exit
                // record is unreliable here; the rebuilt observer clears a
                // revealed arrival once the edge is out of range.
                if (!revealedRows && !autoLoadOlderSentinelIsIntersecting) {
                    autoLoadOlderAwaitingExit = false;
                }
                autoLoadOlderObserverContext?.resumeAfterLoad();
            }
        }
    }

    function canAutoLoadNewerPosts(): boolean {
        return show
            && !history.isSearchMode
            && history.state.listingMode === "contiguous"
            && history.state.hasNewerLocal
            && !isExplicitNavigation
            && !isJumpingToDate
            && !history.isRefetchingAroundCurrentView;
    }

    async function handleAutoLoadNewer(): Promise<void> {
        const owned = captureOperation();
        if (
            isAutoLoadingNewer
            || autoLoadNewerAwaitingExit
            || !canAutoLoadNewerPosts()
        ) {
            return;
        }

        isAutoLoadingNewer = true;
        autoLoadNewerAwaitingExit = true;

        try {
            await history.loadNewer(createAutoLoadViewportCommit());
        } finally {
            if (!owned()) return;
            isAutoLoadingNewer = false;
            if (!autoLoadNewerSentinelIsIntersecting) {
                autoLoadNewerAwaitingExit = false;
            }
            autoLoadNewerObserverContext?.resumeAfterLoad();
        }
    }

    async function handleShowSavedOlderPosts(): Promise<void> {
        const owned = captureOperation();
        if (!owned()) return;
        const changed = await history.showSavedOlderPosts();
        if (!owned()) return;
        if (changed) {
            historyViewport.resetHistoryScrollSoon();
        }
    }

    async function runFetchOlderFromRelays(): Promise<boolean> {
        const owned = captureOperation();
        if (!owned()) return false;
        let scrollAnchor = historyViewport.captureHistoryScrollAnchor();
        const previousScrollTop = historyContainer?.scrollTop ?? null;
        let scrollTopToRestore = previousScrollTop;
        const loadedPostsBeforeLength = history.state.loadedPosts.length;
        const scrollHeightBefore = historyContainer?.scrollHeight ?? null;
        const clientHeight = historyContainer?.clientHeight ?? null;
        let didRestoreAnchor = false;
        let didPreserveScrollTop = false;
        /** Where the last restore left the list; null until the rows are committed. */
        let restoredScrollTop: number | null = null;
        const restoreScrollPosition = () => {
            if (!owned() || scrollTopToRestore === null || !show || !historyContainer) {
                return;
            }
            didRestoreAnchor = historyViewport.restoreHistoryScrollAnchor(
                scrollAnchor,
                { flushUpdates: false },
            );
            if (!didRestoreAnchor) {
                historyContainer.scrollTop = scrollTopToRestore;
                didPreserveScrollTop = true;
            }
            restoredScrollTop = historyContainer.scrollTop;
        };
        const changed = await history.fetchOlderFromRelays({
            anchorEventId: scrollAnchor?.eventId,
            viewportCommit: {
                captureAnchorEventId: () => {
                    scrollAnchor = historyViewport.captureHistoryScrollAnchor();
                    if (!owned()) return null;
                    if (scrollAnchor) {
                        scrollTopToRestore = historyContainer?.scrollTop ?? null;
                    }
                    return scrollAnchor?.eventId ?? null;
                },
                onCommitted: () => {
                    flushSync();
                    restoreScrollPosition();
                },
            },
        });
        if (!owned()) return false;
        // Restore against the committed rows and completion status geometry.
        await tick();
        if (!owned()) return false;

        const didFollowBottom = false;
        // The rows were committed before the fetch settled. Leave the list alone
        // if the user has scrolled since then.
        const scrolledSinceCommit = restoredScrollTop !== null
            && Math.abs((historyContainer?.scrollTop ?? restoredScrollTop) - restoredScrollTop) >= 0.5;
        if (changed && !scrolledSinceCommit) {
            restoreScrollPosition();
        }

        const olderBackfillUiResult = history.latestOlderBackfillUiResult;
        const scrollTopAfter = historyContainer?.scrollTop ?? null;
        const scrollHeightAfter = historyContainer?.scrollHeight ?? null;
        if (import.meta.env.DEV) {
            globalThis.console?.debug?.("post_history_older_backfill_scroll", {
                changed,
                previousScrollTop,
                scrollTopAfter,
                scrollHeightBefore,
                scrollHeightAfter,
                didRestoreAnchor,
                didPreserveScrollTop,
                didFollowBottom,
                didTrimForOlderAppend:
                    olderBackfillUiResult?.didTrimForOlderAppend ?? false,
                didDeferOlderPosts:
                    olderBackfillUiResult?.didDeferOlderPosts ?? false,
                clientHeight,
                hadScrollAnchor: !!scrollAnchor,
                anchorEventId: scrollAnchor?.eventId,
                loadedPostsBeforeLength,
                loadedPostsAfterLength:
                    olderBackfillUiResult?.loadedPostsAfterLength ??
                    history.state.loadedPosts.length,
                maxVisiblePosts: olderBackfillUiResult?.maxVisiblePosts ?? null,
            });
        }
        return changed;
    }

    async function handleFetchOlderFromRelays(): Promise<void> {
        const owned = captureOperation();
        const changed = await runFetchOlderFromRelays();
        // A manual success shows the relays can continue; resume scrolling.
        if (owned() && changed) olderRelayAutoFetchSuspended = false;
    }

    async function handleLoadNewer(): Promise<void> {
        const owned = captureOperation();
        if (!owned()) return;
        const scrollAnchor = history.isSearchMode
            ? null
            : historyViewport.captureHistoryScrollAnchor();
        const changed = await history.loadNewer();
        if (!owned()) return;
        if (changed) {
            if (history.isSearchMode) {
                historyViewport.resetHistoryScrollSoon();
            } else {
                historyViewport.restoreHistoryScrollAnchor(scrollAnchor);
            }
        }
    }

    async function handleReturnToLatest(): Promise<void> {
        const owned = captureOperation();
        if (!owned()) return;
        historyViewport.clearAllSessionScrollAnchorsForCurrentPubkey();
        const changed = history.canReturnToLatest
            ? await history.returnToLatest()
            : false;
        if (!owned()) return;
        isExplicitNavigation = false;
        if (changed || !historyViewport.isHistoryScrolledToTop) {
            historyViewport.resetHistoryScrollSoon();
        }
    }

    async function handleJumpToDateSubmit(): Promise<void> {
        const owned = captureOperation();
        if (!owned() || isJumpingToDate) return;
        const createdAt = parseDateValueToCreatedAt(jumpDateValue);
        if (createdAt === null) {
            return;
        }

        const requestId = ++jumpToDateRequestId;
        isJumpingToDate = true;
        try {
            historyViewport.clearAllSessionScrollAnchorsForCurrentPubkey();
            const changed = await history.jumpToCreatedAt(createdAt);
            if (!owned() || requestId !== jumpToDateRequestId) return;
            // Set only on success: while the jump runs, isJumpingToDate already
            // blocks newer auto-load without collapsing its reserved top slot.
            isExplicitNavigation = changed;
            if (changed) {
                activeUtilityPanel = "none";
                jumpDatePickerOpen = false;
                historyViewport.resetHistoryScrollSoon();
            }
        } finally {
            if (requestId === jumpToDateRequestId) {
                isJumpingToDate = false;
            }
        }
    }

    function getPreviewModel(
        post: PostHistoryRecord,
    ): PostContentRenderModel {
        return (
            previewModelByEventId[post.eventId] ??
            getDisplayPreviewModel(post)
        );
    }
    function hasRenderablePostPreviewContent(post: PostHistoryRecord): boolean {
        return getPreviewModel(post).hasRenderableText;
    }


    function isDeletionSending(post: PostHistoryRecord): boolean {
        return deleteRequestState[post.eventId] === "sending";
    }

    function hasDeletionFailed(post: PostHistoryRecord): boolean {
        return deleteRequestState[post.eventId] === "failed";
    }

    function isBroadcastSending(post: PostHistoryRecord): boolean {
        return broadcastRequestState[post.eventId] === "sending";
    }

    const eventOperations = usePostEventOperations(() => rxNostr, () => show && !destroyed, () => `${pubkeyHex}:${JSON.stringify(relayConfig)}`);
    function canBroadcastPost(post: PostHistoryRecord): boolean {
        return resolveBroadcastEvent(post) !== null;
    }

    type ThreadGraphPanelProps = ComponentProps<typeof PostHistoryThreadGraphPanel>;

    /**
     * Handlers both thread sections of every post share. They never change, so
     * spreading them does not make the panels depend on anything reactive.
     * Props that do change (preview models, emoji state, scroll root,
     * reply/quote/reaction handlers) are passed one by one at the call sites:
     * bundling them here would re-evaluate every panel when any one changes.
     */
    const threadPanelSharedHandlers = {
        getSensitiveBodyLoader,
        onImageOpen: handleImageOpen,
        buildPostRecordForNode: buildPostRecordFromNodeState,
        getActionItems: (state) =>
            buildRecordActionItemProps(buildPostRecordFromNodeState(state), { externalClient: true }),
    } satisfies Partial<ThreadGraphPanelProps>;

    /** Per-post node handlers both thread sections share. Depends on the post only. */
    function buildThreadPanelNodeHandlers(post: PostHistoryRecord) {
        return {
            onRefreshRelatedEvents: (nodeEventId) =>
                void handleRefreshRelatedEvents(post, nodeEventId),
            onToggleNodeParent: (nodeEventId) =>
                historyViewport.preserveThreadParentToggleScroll(
                    post.eventId,
                    nodeEventId,
                    () => postHistoryThreadGraph.toggleNodeParent(post, nodeEventId),
                ),
            onRetryNodeParent: (nodeEventId) =>
                postHistoryThreadGraph.retryNodeParent(post, nodeEventId),
            onToggleNodeChildren: (nodeEventId) =>
                postHistoryThreadGraph.toggleNodeChildren(post, nodeEventId),
            onRetryNodeChildren: (nodeEventId) =>
                postHistoryThreadGraph.retryNodeChildren(post, nodeEventId),
        } satisfies Partial<ThreadGraphPanelProps>;
    }

    function getRepliesActionLabel(post: PostHistoryRecord): string {
        const state =
            getThreadAnchorState(post).repliesActionState;
        return (
            translateDialogMessage(
                resolvePostHistoryRepliesActionLabelState(state),
            ) ?? ""
        );
    }

    function isReactionsExpanded(post: PostHistoryRecord): boolean {
        return !!reactionsExpandedByEventId[post.eventId];
    }

    function isReactionExpandedByEventId(eventId: string): boolean {
        return !!reactionsExpandedByEventId[eventId];
    }

    function toggleReactionsByEventId(eventId: string): void {
        reactionsExpandedByEventId = {
            ...reactionsExpandedByEventId,
            [eventId]: !reactionsExpandedByEventId[eventId],
        };
    }

    function getRelatedReactionReadModel(eventId: string) {
        const ownerPost = postByEventId.get(eventId);
        if (ownerPost && ![6, 16].includes(ownerPost.kind)) {
            return getThreadAnchorState(ownerPost).reactionReadModel;
        }

        return relatedReactions.getReadModel(eventId);
    }

    function getRelatedReactionLabel(eventId: string): string {
        const model = getRelatedReactionReadModel(eventId);
        return translateDialogMessage(resolvePostHistoryReactionsActionLabelState({
            visible: isReactionExpandedByEventId(eventId),
            reactionCount: model?.totalCount ?? 0,
        })) ?? "";
    }

    function getReactionsActionLabel(post: PostHistoryRecord): string {
        const reactionCount =
            getThreadAnchorState(post).reactionSummary
                .totalCount;
        return (
            translateDialogMessage(
                resolvePostHistoryReactionsActionLabelState({
                    visible: isReactionsExpanded(post),
                    reactionCount,
                }),
            ) ?? ""
        );
    }

    function getDisplayedReactionGroups(post: PostHistoryRecord) {
        return getThreadAnchorState(post).reactionReadModel
            .groups;
    }

    function getReactionActorLabel(actor: {
        pubkey: string;
        profile: ProfileData | null;
    }): string {
        return formatPostHistoryReactionActorLabel(actor);
    }

    function toggleReactions(post: PostHistoryRecord): void {
        toggleReactionsByEventId(post.eventId);
    }

    function handleRepliesAction(post: PostHistoryRecord): void {
        const state =
            getThreadAnchorState(post).repliesActionState;
        if (
            state.status === "failed" ||
            (state.status === "loaded" && state.replyCount === 0)
        ) {
            postHistoryThreadGraph.retryChildren(post);
            return;
        }

        postHistoryThreadGraph.toggleChildren(post);
    }

    function canDeletePost(post: PostHistoryRecord): boolean {
        return !readOnly && canRequestPostDeletion(post, pubkeyHex);
    }

    function openDeleteConfirm(post: PostHistoryRecord): void {
        if (!canDeletePost(post)) {
            return;
        }

        postActionUi.openDeleteConfirm(post);
    }

    async function handleBroadcastPost(
        post: PostHistoryRecord,
        event: Event,
    ): Promise<void> {
        const owned = captureOperation();
        if (!show || isBroadcastSending(post)) {
            return;
        }

        const messagePosition = getBroadcastFloatingMessagePosition(
            post,
            event,
        );
        broadcastRequestState = {
            ...broadcastRequestState,
            [post.eventId]: "sending",
        };

        const result = await eventOperations.broadcast(post) ?? { success: false };

        if (!owned()) return;
        broadcastRequestState = {
            ...broadcastRequestState,
            [post.eventId]: undefined,
        };
        showBroadcastResultMessage(messagePosition, result);
    }

    function hideBroadcastFloatingMessage(): void {
        if (broadcastFloatingMessageTimeout) {
            clearTimeout(broadcastFloatingMessageTimeout);
            broadcastFloatingMessageTimeout = undefined;
        }

        showBroadcastFloatingMessage = false;
        lastBroadcastPointerPosition = undefined;
    }

    function captureBroadcastPointerPosition(
        post: PostHistoryRecord,
        event: PointerEvent,
    ): void {
        lastBroadcastPointerPosition = {
            eventId: post.eventId,
            ...calculateContextMenuPosition(event.clientX, event.clientY),
        };
    }

    function getBroadcastFloatingMessagePosition(
        post: PostHistoryRecord,
        event: Event,
    ): { x: number; y: number } {
        if (lastBroadcastPointerPosition?.eventId === post.eventId) {
            return {
                x: lastBroadcastPointerPosition.x,
                y: lastBroadcastPointerPosition.y,
            };
        }

        const target = event.currentTarget;
        const rect =
            target instanceof HTMLElement
                ? target.getBoundingClientRect()
                : null;

        return calculateContextMenuPosition(
            rect ? rect.left + rect.width / 2 : 0,
            rect ? rect.bottom + 8 : 0,
        );
    }

    function showBroadcastResultMessage(
        position: { x: number; y: number },
        result: PostResult,
    ): void {
        if (broadcastFloatingMessageTimeout) {
            clearTimeout(broadcastFloatingMessageTimeout);
        }

        broadcastFloatingMessageX = position.x;
        broadcastFloatingMessageY = position.y;
        broadcastFloatingMessageKey = !result.success
            ? "postHistory.broadcastFailed"
            : "postHistory.broadcastSent";
        showBroadcastFloatingMessage = true;
        broadcastFloatingMessageTimeout = setTimeout(() => {
            showBroadcastFloatingMessage = false;
            broadcastFloatingMessageTimeout = undefined;
        }, 1800);
    }

    function buildPostRecordFromNodeState(
        nodeState: PostHistoryThreadGraphNodeState,
    ): PostHistoryRecord {
        return createTransientPostHistoryRecord(
            nodeState.node.event,
            nodeState.node.relayUrls,
        );
    }

    function buildQuotePreviewMenuKey(
        parentEventId: string,
        quoteEventId: string,
    ): string {
        return `quote-preview:${parentEventId}:${quoteEventId}`;
    }

    function setExclusivePostMenuOpen(menuKey: string, open: boolean): void {
        if (open) {
            postActionUi.closeAllPostItemMenus();
        }

        postActionUi.setPostMenuOpen(menuKey, open);
    }

    function openRawJson(rawEvent: unknown, relayHints: string[] = []): void {
        selectedRawEvent = rawEvent;
        selectedRawRelayHints = [...relayHints];
        rawJsonSelectionVersion += 1;
        rawJsonDialogOpen = true;
    }

    function loadRawJsonPayload(
        structure: NostrEvent,
        signal: AbortSignal,
    ): Promise<NostrEvent | null> {
        const runtimeAtStart = rxNostr;
        const pubkeyAtStart = pubkeyHex;
        return loadVerifiedSensitivePayloadEvent({
            structure,
            relayHints: selectedRawRelayHints,
            rxNostr: runtimeAtStart,
            relayConfig,
            signal,
        }).then((payload) =>
            signal.aborted
                || runtimeAtStart !== rxNostr
                || pubkeyAtStart !== pubkeyHex
                ? null
                : payload,
        );
    }

    function observeRawJsonPayload(
        structure: NostrEvent,
        onChange: (status: SensitiveBodyCacheStatus) => void,
    ): () => void {
        return getSensitiveBodyLoader(structure)?.observe?.(onChange) ?? (() => {});
    }

    function getExternalClientPreference() {
        return {
            client: settingsStore.externalNostrClient,
            customUrlTemplate: settingsStore.externalNostrClientCustomUrl,
        };
    }

    function getExternalClientOpenLabel(): string {
        const clientName = getExternalNostrClientDisplayName(
            getExternalClientPreference(),
        );
        return clientName
            ? $_("postHistory.openInExternalClient", {
                  values: { client: clientName },
              })
            : $_("postHistory.openInExternalClientFallback");
    }

    function handleOpenExternalClient(post: PostHistoryRecord): void {
        const url = buildPostHistoryExternalClientUrl(
            post,
            getExternalClientPreference(),
            writeRelaysStore.value,
        );
        if (url) {
            window.open(url, "_blank", "noopener,noreferrer");
        }
    }

    async function handleReactionPost(post: PostHistoryRecord): Promise<boolean> {
        const owned = captureOperation();
        if (!show) return false;
        const applied = await onReactionPost?.(post) ?? false;
        if (applied && owned()) handleClose();
        return applied;
    }

    async function handleReplyPost(post: PostHistoryRecord): Promise<void> {
        if (!onReplyPost) {
            return;
        }

        const owned = captureOperation();
        if ((await onReplyPost(post)) !== false && owned()) {
            handleClose();
        }
    }

    function handleQuotePost(post: PostHistoryRecord): void {
        if (!onQuotePost) {
            return;
        }

        onQuotePost(post);
        handleClose();
    }

    function handleDeleteCancel(): void {
        postActionUi.cancelDeleteConfirm();
    }

    async function focusSearchInputSoon(): Promise<void> {
        const owned = captureOperation();
        if (!owned()) return;
        await tick();
        if (!owned()) return;
        if (activeUtilityPanel !== "search") {
            return;
        }

        searchInputElement?.focus({ preventScroll: true });
    }

    function toggleSearch(): void {
        if (activeUtilityPanel === "search") {
            hideSearch();
            headingMenuOpen = false;
            return;
        }

        activeUtilityPanel = "search";
        headingMenuOpen = false;
        void focusSearchInputSoon();
    }

    function hideSearch(): void {
        historyViewport.clearCurrentSessionScrollAnchor();
        activeUtilityPanel = "none";
        history.resetSearchState();
        resetSearchAutoLoad();
    }

    async function handleShowSurroundingPosts(
        post: PostHistoryRecord,
    ): Promise<void> {
        const requestId = ++surroundingPostsNavigationRequestId;
        isExplicitNavigation = true;
        // Measure before the jump: the search results are still on screen now.
        const panelTop = historyViewport.captureHistoryEventPanelTop(post.eventId);
        const changed = await history.jumpToEventId(post.eventId);
        if (requestId !== surroundingPostsNavigationRequestId || !show) {
            return;
        }
        if (!changed) {
            isExplicitNavigation = false;
            return;
        }

        historyViewport.clearAllSessionScrollAnchorsForCurrentPubkey();
        activeUtilityPanel = "none";
        history.resetSearchState();
        surroundingPostsFocusEventId = post.eventId;
        historyViewport.scrollHistoryEventToPanelTopSoon(post.eventId, panelTop);
    }

    function toggleJumpDate(): void {
        const willOpen = activeUtilityPanel !== "jump-date";
        if (willOpen && (activeUtilityPanel === "search" || history.isSearchMode)) {
            // The panels are exclusive; leaving search must not keep its results listed without the search bar.
            // A search restored on remount is active while no panel is open, so check the mode as well.
            hideSearch();
        }
        activeUtilityPanel = willOpen ? "jump-date" : "none";
        if (!willOpen) {
            jumpDatePickerOpen = false;
        }
        headingMenuOpen = false;
    }

    function hideJumpDate(): void {
        activeUtilityPanel = "none";
        jumpDatePickerOpen = false;
    }

    function openLocalHistoryDeleteConfirm(): void {
        localHistoryDeleteConfirmOpen = true;
        headingMenuOpen = false;
    }

    function openImportDialog(): void {
        importDialogOpen = true;
        headingMenuOpen = false;
    }

    async function handleFullScanSettled(result: PostHistoryFullScanResult): Promise<void> {
        const owned = captureOperation();
        if (!owned()) return;
        const owner = pubkeyHex;
        const requestId = surroundingPostsNavigationRequestId;
        const anchor = historyViewport.captureHistoryScrollAnchor();
        const previousScrollTop = historyContainer?.scrollTop ?? null;
        await history.refreshAfterRelayScan(result);
        await tick();
        if (!owned()) return;
        if (!show || pubkeyHex !== owner || requestId !== surroundingPostsNavigationRequestId) return;
        if (historyContainer && !historyViewport.restoreHistoryScrollAnchor(anchor) && previousScrollTop !== null) {
            historyContainer.scrollTop = previousScrollTop;
        }
    }

    async function handleImportedPostHistory(result: PostHistoryJsonlImportResult): Promise<void> {
        await applyLocalHistoryChange(() => history.refreshAfterLocalImport(result));
    }

    const postHistoryCoverageImportEvent = "ehagaki-post-history-coverage-import";
    $effect(() => {
        if (!(globalThis as typeof globalThis & { __POST_HISTORY_COVERAGE__?: unknown }).__POST_HISTORY_COVERAGE__) {
            return;
        }
        const onCoverageImport = (event: Event) => {
            if (!(event instanceof CustomEvent)) return;
            const detail = event.detail as {
                result?: PostHistoryJsonlImportResult;
                resolve?: () => void;
            } | undefined;
            if (!detail?.result || typeof detail.resolve !== "function") return;
            const resolve = detail.resolve;
            void handleImportedPostHistory(detail.result).finally(resolve);
        };
        window.addEventListener(postHistoryCoverageImportEvent, onCoverageImport);
        return () => {
            window.removeEventListener(postHistoryCoverageImportEvent, onCoverageImport);
        };
    });

    async function applyLocalHistoryChange(apply: () => Promise<void>): Promise<void> {
        const owned = captureOperation();
        if (!owned()) return;
        const owner = pubkeyHex;
        const requestId = surroundingPostsNavigationRequestId;
        const scrollAnchor = historyViewport.captureHistoryScrollAnchor();
        const previousScrollTop = historyContainer?.scrollTop ?? null;
        await apply();
        if (!owned()) return;
        if (!show || pubkeyHex !== owner || requestId !== surroundingPostsNavigationRequestId) return;
        if (!history.isSearchMode && historyContainer) {
            const restored = historyViewport.restoreHistoryScrollAnchor(scrollAnchor);
            if (!restored && previousScrollTop !== null) {
                historyContainer.scrollTop = previousScrollTop;
            }
        }
    }

    function handleRefetchAroundCurrentView(): void {
        if (isJumpingToDate) return;
        headingMenuOpen = false;
        void history.refetchAroundCurrentView();
    }

    function handleJumpToOldestFromMenu(): void {
        const owned = captureOperation();
        historyViewport.clearAllSessionScrollAnchorsForCurrentPubkey();
        headingMenuOpen = false;
        void history.jumpToOldest().then((changed) => {
            if (!owned()) return;
            if (changed || !historyViewport.isHistoryScrolledToBottom) {
                historyViewport.resetHistoryScrollToBottomSoon();
            }
        });
    }

    function handleReturnToLatestFromMenu(): void {
        headingMenuOpen = false;
        void handleReturnToLatest();
    }

    function handleLocalHistoryDeleteCancel(): void {
        localHistoryDeleteConfirmOpen = false;
    }

    function handleImageOpen(params: {
        index: number;
        mediaList: FullscreenMediaItem[];
    }): void {
        fullscreenMediaItems = params.mediaList;
        fullscreenIndex = params.index;
        showImageFullscreen = params.mediaList.length > 0 && params.index >= 0;
    }

    function handleFullscreenNavigate(index: number): void {
        fullscreenIndex = index;
    }

    function handleFullscreenClose(): void {
        showImageFullscreen = false;
        fullscreenMediaItems = [];
        fullscreenIndex = -1;
    }

    let sensitivePayloadDeletionOmitted = $state(false);
    $effect(() => {
        if (!show) sensitivePayloadDeletionOmitted = false;
    });
    async function handleDeleteConfirm(): Promise<void> {
        const owned = captureOperation();
        const targetPost = postActionUi.deleteTargetPost;
        if (!targetPost) {
            return;
        }

        deleteRequestState[targetPost.eventId] = "sending";

        const result = await eventOperations.deletePost(targetPost) ?? { success: false };
        if (!owned()) return;
        sensitivePayloadDeletionOmitted = result.success && result.sensitivePayloadOmitted === true;

        if (
            result.success &&
            typeof result.deletedAt === "number" &&
            result.deletionEventId
        ) {
            history.patchDeletedPost(
                targetPost.eventId,
                result.deletedAt,
                result.deletionEventId,
            );
            void postHistoryThreadGraph
                .recordDeletedEvent({
                    eventId: targetPost.eventId,
                    authorPubkey: targetPost.pubkeyHex,
                    deletionEvent: result.deletionEvent ?? null,
                    deletionEventAttestation: result.deletionEventAttestation,
                })
                .catch(() => undefined);
            delete deleteRequestState[targetPost.eventId];
            if (isRepostTargetKind(targetPost.kind)) {
                for (const outer of history.posts) {
                    if (
                        isRepostOuterKind(outer.kind)
                        && outer.deletedAt === undefined
                        && getRepostReference(outer)?.eventId === targetPost.eventId
                    ) {
                        repostPreviews.retry(outer);
                    }
                }
            }
        } else {
            if (isNosskeyErrorMessage(result.error)) {
                delete deleteRequestState[targetPost.eventId];
            } else {
                deleteRequestState[targetPost.eventId] = "failed";
            }
        }

        postActionUi.clearDeleteTarget();
    }

    async function handleLocalHistoryDeleteConfirm(): Promise<void> {
        const owner = pubkeyHex;
        const requestId = ++surroundingPostsNavigationRequestId;
        const deleted = await history.deleteLocalHistory();
        if (!show || pubkeyHex !== owner || requestId !== surroundingPostsNavigationRequestId) return;
        if (deleted) {
            historyViewport.clearAllSessionScrollAnchorsForCurrentPubkey();
            localHistoryDeleteConfirmOpen = false;
            activeUtilityPanel = "none";
            historyViewport.resetHistoryScrollSoon();
        }
    }
</script>

{#snippet quoteCards(sourceEventId: string)}
    <PostHistoryRecordQuotePreviews
        parentEventId={sourceEventId}
        previews={quotePreviews.getQuotePreviewsByEventId(sourceEventId)}
        emojiLoadStateByUrl={emojiState.emojiLoadStateByUrl}
        emojiImageMetaByUrl={emojiState.emojiImageMetaByUrl}
        scrollRoot={historyContainer}
        getSensitiveBodyLoader={getSensitiveBodyLoader}
        getModel={(eventId) => relatedPreviewModelByEventId[eventId]}
        getNestedPreviews={(eventId) => quotePreviews.getNestedQuotePreviews(eventId)}
        getNestedModel={(eventId) => nestedQuoteModelByEventId[eventId]}
        onImageOpen={handleImageOpen}
        onRetry={(eventId) => quotePreviews.retryQuotePreview(eventId)}
        onReactionPost={onReactionPost ? handleReactionPost : undefined} {onZapPost}
        onReplyPost={onReplyPost ? handleReplyPost : undefined}
        onQuotePost={onQuotePost ? handleQuotePost : undefined}
        getReactionReadModel={getRelatedReactionReadModel}
        isReactionExpanded={isReactionExpandedByEventId}
        getReactionLabel={getRelatedReactionLabel}
        onToggleReaction={toggleReactionsByEventId}
        buildRecord={createTransientPostHistoryRecord}
        buildMenuKey={buildQuotePreviewMenuKey}
        isMenuOpen={(menuKey) => postActionUi.isPostMenuOpen(menuKey)}
        onMenuOpenChange={setExclusivePostMenuOpen}
        getActionItems={(record) =>
            buildRecordActionItemProps(record, { externalClient: true })}
    />
{/snippet}

{#snippet repostTargetQuoteCards(target: PostHistoryRecord)}
    {@render quoteCards(target.eventId)}
{/snippet}

{#snippet threadNodeQuoteCards(event: NostrEvent)}
    {@render quoteCards(event.id)}
{/snippet}

{#snippet repostReactionCount(post: PostHistoryRecord)}
    {@const model = getRelatedReactionReadModel(post.eventId)}
    {#if model && model.totalCount > 0}
        <PostHistoryReactionActionButton count={model.totalCount} expanded={isReactionExpandedByEventId(post.eventId)}
            ariaLabel={getRelatedReactionLabel(post.eventId)} onToggle={() => toggleReactionsByEventId(post.eventId)} />
    {/if}
{/snippet}
{#snippet repostReactionDetails(post: PostHistoryRecord)}
    {@const model = getRelatedReactionReadModel(post.eventId)}
    {#if model && model.totalCount > 0 && isReactionExpandedByEventId(post.eventId)}
        <PostHistoryReactionDetails readModel={model} emojiLoadStateByUrl={emojiState.emojiLoadStateByUrl}
            emojiImageMetaByUrl={emojiState.emojiImageMetaByUrl} />
    {/if}
{/snippet}

{#if show}
<div class="post-history-tab-content">
    <FloatingMessage show={showRelatedEventsResult} variant="parent-top">
        <div>{$_(relatedEventsMessageKey)}</div>
    </FloatingMessage>
    {#if sensitivePayloadDeletionOmitted}
        <p role="status">{$_("postHistory.sensitivePayloadDeletionOmitted")}</p>
    {/if}
    <div
        class="post-history-heading"
        bind:this={postHistoryHeadingElement}
    >
        <div class="post-history-heading-main">
            {#if historyViewport.currentMonthLabel}
                <h3 class="post-history-current-month-heading">
                    <span class="post-history-current-month">
                        {historyViewport.currentMonthLabel}
                    </span>
                </h3>
            {/if}
            <Button
                className="post-history-heading-action-button post-history-heading-calendar-button"
                variant="default"
                shape="square"
                contentLayout="icon"
                ariaLabel={$_("postHistory.jumpToDate")}
                onClick={toggleJumpDate}
            >
                <div
                    class="calendar-icon svg-icon"
                    aria-hidden="true"
                ></div>
            </Button>
        </div>
        <div class="post-history-heading-actions">
            {#if jsonlExport.running}
                <LoadingPlaceholder
                    text={jsonlExport.progress.phase === "loading"
                        ? $_("postHistory.exportLoading")
                        : jsonlExport.progress.phase === "verifying"
                          ? $_("postHistory.exportVerifying", {
                              values: {
                                  processed: jsonlExport.progress.processed ?? 0,
                                  total: jsonlExport.progress.total ?? 0,
                              },
                          })
                          : $_("postHistory.exportCreating")}
                    showLoader={true}
                    loaderSize={30}
                    state="loading"
                    customClass="status-loading-placeholder"
                />
            {/if}
            <Button
                className={`post-history-heading-action-button post-history-heading-refetch-button ${showRefetchStatusLoader ? "loading" : ""}`}
                variant="default"
                shape="square"
                contentLayout="icon"
                ariaLabel={$_("postHistory.repair")}
                aria-busy={showRefetchStatusLoader}
                disabled={isJumpingToDate || !history.canRefetchAroundCurrentView}
                onClick={handleRefetchAroundCurrentView}
            >
                {#if showRefetchStatusLoader}
                    <LoadingPlaceholder
                        variant="spinner"
                        showLoader={true}
                        loaderSize={24}
                        ariaHidden={true}
                    />
                {:else}
                    <div class="repair-icon svg-icon" aria-hidden="true"></div>
                {/if}
            </Button>
            <Button
                className="post-history-heading-action-button post-history-heading-search-button"
                variant="default"
                shape="square"
                contentLayout="icon"
                ariaLabel={$_(
                    activeUtilityPanel === "search"
                        ? "postHistory.hideSearch"
                        : "postHistory.showSearch",
                )}
                onClick={toggleSearch}
            >
                <div class="search-icon svg-icon" aria-hidden="true"></div>
            </Button>
            <DropdownMenu.Root bind:open={headingMenuOpen}>
                <DropdownMenu.Trigger
                    class={`menu-trigger post-history-menu-trigger post-history-heading-menu-trigger ${headingMenuOpen ? "is-open" : ""}`.trim()}
                    aria-label={$_("postHistory.openMenu")}
                >
                    <div class="more-icon svg-icon"></div>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal to={overlayTarget}>
                    <DropdownMenu.Content
                        side="bottom"
                        align="end"
                        sideOffset={8}
                        class="post-history-menu-content"
                        trapFocus={false}
                        preventScroll={false}
                        onCloseAutoFocus={(event: Event) =>
                            event.preventDefault()}
                    >
                        <div class="post-history-menu-body">
                            {#if buildVisibleCountLabel()}
                                <div
                                    class="post-history-menu-summary"
                                    role="presentation"
                                >
                                    <span
                                        class="post-history-summary-line post-history-summary-count"
                                    >
                                        {buildVisibleCountLabel()}
                                    </span>
                                </div>
                                <DropdownMenu.Separator
                                    class="post-history-menu-separator"
                                />
                            {/if}
                            <DropdownMenu.Item
                                class="menu-action-button"
                                disabled={!canUseReturnToLatest}
                                onSelect={handleReturnToLatestFromMenu}
                            >
                                <div
                                    class="return-to-latest-icon svg-icon"
                                    aria-hidden="true"
                                ></div>
                                <span>{$_("postHistory.returnToLatest")}</span>
                            </DropdownMenu.Item>
                            <DropdownMenu.Item
                                class="menu-action-button"
                                disabled={!canUseJumpToOldest}
                                onSelect={handleJumpToOldestFromMenu}
                            >
                                <div
                                    class="jump-to-oldest-icon svg-icon"
                                    aria-hidden="true"
                                ></div>
                                <span>{$_("postHistory.jumpToOldest")}</span>
                            </DropdownMenu.Item>
                            <DropdownMenu.Separator
                                class="post-history-menu-separator"
                            />
                            <DropdownMenu.Item
                                class="menu-action-button"
                                disabled={!pubkeyHex || jsonlExport.running}
                                onSelect={jsonlExport.start}
                            >
                                <div
                                    class="export-icon svg-icon"
                                    aria-hidden="true"
                                ></div>
                                <span>{$_("postHistory.export")}</span>
                            </DropdownMenu.Item>
                            <DropdownMenu.Item
                                class="menu-action-button"
                                disabled={!pubkeyHex}
                                onSelect={openImportDialog}
                            >
                                <div
                                    class="import-icon svg-icon"
                                    aria-hidden="true"
                                ></div>
                                <span>{$_("postHistory.import")}</span>
                            </DropdownMenu.Item>
                            <DropdownMenu.Item class="menu-action-button" disabled={!pubkeyHex || !rxNostr}
                                onSelect={() => { headingMenuOpen = false; fullScan.setOpen(true); }}>
                                <div class="import-icon svg-icon" aria-hidden="true"></div>
                                <span>{$_("postHistory.fullScanTitle")}</span>
                            </DropdownMenu.Item>
                            <DropdownMenu.Separator
                                class="post-history-menu-separator"
                            />
                            <DropdownMenu.Item
                                class="menu-action-button menu-action-button-danger"
                                onSelect={openLocalHistoryDeleteConfirm}
                            >
                                <div
                                    class="trash-icon svg-icon"
                                    aria-hidden="true"
                                ></div>
                                <span>
                                    {$_("postHistory.deleteLocalHistory")}
                                </span>
                            </DropdownMenu.Item>
                        </div>
                    </DropdownMenu.Content>
                </DropdownMenu.Portal>
            </DropdownMenu.Root>
        </div>
    </div>

    {#if activeUtilityPanel === "search"}
        <div
            class="post-history-search-row"
        >
            <div
                class="post-history-search-input-wrapper"
                class:post-history-search-active={history.isSearchMode}
            >
                <div class="post-history-search-leading" aria-hidden="true">
                    {#if history.isSearchPageLoading}
                        <LoadingPlaceholder
                            variant="spinner"
                            showLoader={true}
                            loaderSize={24}
                            ariaHidden={true}
                            customClass="post-history-search-spinner"
                        />
                    {:else}
                        <div class="search-icon svg-icon"></div>
                    {/if}
                </div>
                <input
                    bind:value={history.state.searchInput}
                    bind:this={searchInputElement}
                    class="post-history-search-input"
                    type="search"
                    placeholder={$_("postHistory.searchPlaceholder")}
                    aria-label={$_("postHistory.search")}
                    aria-busy={history.isSearchPageLoading ? "true" : "false"}
                />
            </div>
            <Button
                type="button"
                class="post-history-search-close"
                contentLayout="icon"
                shape="square"
                ariaLabel={$_("postHistory.hideSearch")}
                onClick={hideSearch}
            >
                <div class="xmark-icon svg-icon" aria-hidden="true"></div>
            </Button>
        </div>
    {/if}

    {#if activeUtilityPanel === "jump-date"}
        <PostHistoryJumpDatePanel
            bind:value={jumpDateValue}
            bind:placeholder={jumpDatePlaceholder}
            bind:open={jumpDatePickerOpen}
            loading={isJumpingToDate}
            onSubmit={() => void handleJumpToDateSubmit()}
            onClose={hideJumpDate}
        />
    {/if}

    <div
        class={`post-history-container${supportsAutoLoadOlder && !history.isSearchMode && history.state.listingMode === "contiguous" ? " post-history-auto-load-enabled" : ""}`}
        bind:this={historyContainer}
        onscroll={historyViewport.handleHistoryScroll}
        aria-busy={isHistoryListLoading || isAutoLoadingOlder || isAutoLoadingSearchOlder ? "true" : "false"}
    >
        {#if history.posts.length === 0 && showDelayedListLoading}
            <div class="post-history-list-loading" aria-hidden="true">
                <LoadingPlaceholder
                    variant="spinner"
                    showLoader={true}
                    loaderSize={24}
                />
            </div>
        {:else if canShowEmptyHistoryState}
            <div class="empty-state">
                <EmptyStamp>
                    {#snippet icon()}<span class="empty-history-icon svg-icon"></span>{/snippet}
                    <div class="empty-message">
                        {history.isSearchMode
                            ? $_("postHistory.searchNoResults")
                            : $_("postHistory.empty")}
                    </div>
                </EmptyStamp>
            </div>
        {:else}
            {#if history.isSearchMode
                ? history.canLoadNewer
                : history.state.hasNewerLocal &&
                    (isExplicitNavigation ||
                        !supportsAutoLoadOlder ||
                        history.state.listingMode !== "contiguous")}
                <div class="post-history-nav-row post-history-nav-row-top">
                    <Button
                        type="button"
                        variant="default"
                        className="post-history-nav-button"
                        contentLayout="iconText"
                        disabled={!history.canLoadNewer}
                        onClick={() => void handleLoadNewer()}
                    >
                        <div
                            class="keyboard-arrow-up-icon svg-icon"
                            aria-hidden="true"
                        ></div>
                        {getLoadNewerLabel()}
                    </Button>
                </div>
            {/if}
            {#if supportsAutoLoadOlder && !history.isSearchMode && history.state.listingMode === "contiguous" && !isExplicitNavigation}
                <div class="post-history-auto-load-slot post-history-auto-load-newer-slot" class:post-history-auto-load-newer-slot-reserved={hasNewerAutoLoadTopReservation} aria-hidden="true">
                    {#if hasNewerAutoLoadTopReservation && history.state.hasNewerLocal}
                        <div
                            class="post-history-auto-load-sentinel post-history-auto-load-newer-sentinel"
                        >
                            {#if isAutoLoadingNewer}
                                <LoadingPlaceholder
                                    variant="spinner"
                                    showLoader={true}
                                    loaderSize={24}
                                    ariaHidden={true}
                                />
                            {/if}
                        </div>
                    {/if}
                </div>
            {/if}
            <ul class="post-history-list">
                {#each history.posts as post (post.eventId)}
                    {@const graphState =
                        getThreadAnchorState(post)}
                    {@const threadPanelNodeHandlers = buildThreadPanelNodeHandlers(post)}
                    <li
                        class="post-history-item"
                        data-post-history-event-id={post.eventId}
                        data-post-history-posted-at={post.postedAt}
                        class:post-history-item-deleted={!!post.deletedAt}
                        class:post-history-item-focused={post.eventId === surroundingPostsFocusEventId}
                    >
                        <div class="post-history-main">
                            <div class="post-preview">
                                {#if isRepostOuterKind(post.kind)}
                                    <PostHistoryRepostPreview onReactionPost={onReactionPost ? handleReactionPost : undefined} {onZapPost} reactionExtras={repostReactionCount} reactionDetails={repostReactionDetails} {post} preview={getRepostPreview(post)}
                                        channelText={getRepostChannelText(post)} menu={repostRecordMenu} onRetry={() => repostPreviews.retry(post)}
                                        onReplyPost={onReplyPost ? handleReplyPost : undefined}
                                        onQuotePost={onQuotePost ? handleQuotePost : undefined}
                                        loadSensitiveBody={getSensitiveBodyLoader(getRepostPreview(post).event)}
                                        model={getRepostPreview(post).event ? relatedPreviewModelByEventId[getRepostPreview(post).event!.id] : undefined}
                                        targetLabel={getRepostTargetLabel(getRepostPreview(post).event?.kind)}
                                        targetQuotes={getRepostPreview(post).event && hasQuoteCards(getRepostPreview(post).event!.id)
                                            ? repostTargetQuoteCards : undefined}
                                        scrollRoot={historyContainer} onImageOpen={handleImageOpen}
                                        emojiLoadStateByUrl={emojiState.emojiLoadStateByUrl}
                                        emojiImageMetaByUrl={emojiState.emojiImageMetaByUrl} />
                                {:else}
                                {#if post.kind === 42 || post.deletedAt || hasDeletionFailed(post) || !showFooterTimestampMenu}
                                    <PostHistoryRecordHeader
                                        {post}
                                        channelText={post.kind === 42 ? channelDisplay.getChannelText(post, $_) : null}
                                        deletionFailed={hasDeletionFailed(post)}
                                        showTimestampMenu={!showFooterTimestampMenu}
                                        menuOpen={postActionUi.isPostMenuOpen(post.eventId)}
                                        onMenuOpenChange={(open) => setExclusivePostMenuOpen(post.eventId, open)}
                                        showSurroundingPostsAction={history.isSearchMode}
                                        onShowSurroundingPosts={() => void handleShowSurroundingPosts(post)}
                                        getActionItems={() => buildRecordActionItemProps(post, { externalClient: true })}
                                    />
                                {/if}
                                <PostHistoryThreadGraphPanel
                                    state={graphState}
                                    section="parent"
                                    {...threadPanelSharedHandlers}
                                    {...threadPanelNodeHandlers}
                                    previewModelByEventId={relatedPreviewModelByEventId}
                                    nodeQuotes={threadNodeQuoteCards}
                                    hasNodeQuotes={hasQuoteCards}
                                    emojiLoadStateByUrl={emojiState.emojiLoadStateByUrl}
                                    emojiImageMetaByUrl={emojiState.emojiImageMetaByUrl}
                                    scrollRoot={historyContainer}
                                    onReactionPost={onReactionPost ? handleReactionPost : undefined} {onZapPost}
                                    onReplyPost={onReplyPost ? handleReplyPost : undefined}
                                    onQuotePost={onQuotePost ? handleQuotePost : undefined}
                                    onToggleParent={() =>
                                        historyViewport.preserveThreadParentToggleScroll(
                                            post.eventId,
                                            post.eventId,
                                            () =>
                                                postHistoryThreadGraph.toggleParent(
                                                    post,
                                                ),
                                        )}
                                    onRetryParent={() =>
                                        postHistoryThreadGraph.retryParent(
                                            post,
                                        )}
                                />
                                <div
                                    class="post-history-thread-anchor-post"
                                    data-post-history-thread-anchor-scope-id={post.eventId}
                                    data-post-history-thread-anchor-event-id={post.eventId}
                                >
                                    <div class="post-preview-body">
                                        {#snippet anchorQuoteCards()}
                                            {@render quoteCards(post.eventId)}
                                        {/snippet}
                                        <PostContentPreview
                                            model={getPreviewModel(post)}
                                            loadSensitiveBody={getSensitiveBodyLoader(post.rawEvent as NostrEvent)}
                                            resolveSensitiveDisplayContent={(rawBody) =>
                                                stripPostHistoryInlineQuoteUrisForDisplay({
                                                    content: rawBody,
                                                    tags: post.tags,
                                                })}
                                            contentWarningEventId={post.eventId}
                                            density="standard"
                                            emojiLoadStateByUrl={emojiState.emojiLoadStateByUrl}
                                            emojiImageMetaByUrl={emojiState.emojiImageMetaByUrl}
                                            scrollRoot={historyContainer}
                                            previewCollapseAction={previewCollapse.previewRef}
                                            previewCollapseEventId={post.eventId}
                                            previewContentId={"post-preview-content-" +
                                                post.eventId}
                                            isTextCollapsed={!previewCollapse.isPostExpanded(
                                                post,
                                            )}
                                            onImageOpen={handleImageOpen}
                                            afterContentAndMedia={hasQuoteCards(post.eventId)
                                                ? anchorQuoteCards
                                                : undefined}
                                        >
                                            {#snippet textOverlay()}
                                                <PostPreviewToggleButton
                                                    placement="overlay"
                                                    visible={previewCollapse.shouldCollapsePost(
                                                        post,
                                                    )}
                                                    expanded={previewCollapse.isPostExpanded(
                                                        post,
                                                    )}
                                                    controls={"post-preview-content-" +
                                                        post.eventId}
                                                    onToggle={() =>
                                                        previewCollapse.togglePostExpanded(
                                                            post.eventId,
                                                        )}
                                                />
                                            {/snippet}
                                            {#snippet footer()}
                                                <PostHistoryRecordFooter
                                                    {post}
                                                    showTimestampMenu={showFooterTimestampMenu}
                                                    {graphState}
                                                    emojiLoadStateByUrl={emojiState.emojiLoadStateByUrl}
                                                    emojiImageMetaByUrl={emojiState.emojiImageMetaByUrl}
                                                    onReactionPost={onReactionPost ? handleReactionPost : undefined} {onZapPost}
                                                    onReplyPost={onReplyPost ? handleReplyPost : undefined}
                                                    onQuotePost={onQuotePost ? handleQuotePost : undefined}
                                                    repliesActionLabel={getRepliesActionLabel(post)}
                                                    onRepliesAction={() => handleRepliesAction(post)}
                                                    reactionsExpanded={isReactionsExpanded(post)}
                                                    reactionsActionLabel={getReactionsActionLabel(post)}
                                                    onToggleReactions={() => toggleReactions(post)}
                                                    menuOpen={postActionUi.isPostMenuOpen(post.eventId)}
                                                    onMenuOpenChange={(open) => setExclusivePostMenuOpen(post.eventId, open)}
                                                    externalClientLabel={getExternalClientOpenLabel()}
                                                    onOpenExternalClient={() => handleOpenExternalClient(post)}
                                                    onRefreshRelatedEvents={() => void handleRefreshRelatedEvents(post)}
                                                    isSearchMode={history.isSearchMode}
                                                    onShowSurroundingPosts={() => void handleShowSurroundingPosts(post)}
                                                    getActionItems={() => buildRecordActionItemProps(post, { externalClient: false })}
                                                    zapReadModel={zapReadModels.getReadModel(post.eventId)}
                                                    zapsExpanded={!!zapsExpandedByEventId[post.eventId]}
                                                    onToggleZaps={() => toggleZaps(post.eventId)}
                                                    {rxNostr}
                                                />
                                            {/snippet}
                                        </PostContentPreview>

                                    </div>
                                    <PostHistoryThreadGraphPanel
                                        state={graphState}
                                        section="children"
                                        {...threadPanelSharedHandlers}
                                        {...threadPanelNodeHandlers}
                                        previewModelByEventId={relatedPreviewModelByEventId}
                                        nodeQuotes={threadNodeQuoteCards}
                                        hasNodeQuotes={hasQuoteCards}
                                        emojiLoadStateByUrl={emojiState.emojiLoadStateByUrl}
                                        emojiImageMetaByUrl={emojiState.emojiImageMetaByUrl}
                                        scrollRoot={historyContainer}
                                        onReactionPost={onReactionPost ? handleReactionPost : undefined} {onZapPost}
                                        onReplyPost={onReplyPost ? handleReplyPost : undefined}
                                        onQuotePost={onQuotePost ? handleQuotePost : undefined}
                                        getReactionReadModel={getRelatedReactionReadModel}
                                        isReactionExpanded={isReactionExpandedByEventId}
                                        getReactionLabel={getRelatedReactionLabel}
                                        onToggleReaction={toggleReactionsByEventId}
                                    />
                                </div>
                                {/if}
                            </div>
                        </div>
                    </li>
                {/each}
            </ul>

            {#if supportsAutoLoadOlder && !history.isSearchMode && history.state.listingMode === "contiguous" && !history.showSavedPostsBoundary}
                <div class="post-history-auto-load-slot" aria-hidden="true">
                    {#if history.state.hasOlderLocal || canAutoFetchOlderFromRelays() || isAutoFetchingOlderFromRelays}
                        <div
                            bind:this={autoLoadOlderSentinel}
                            class="post-history-auto-load-sentinel"
                        >
                            {#if showOlderAutoLoadSpinner && isAutoLoadingOlder && !isAutoFetchingOlderFromRelays && history.syncStatus !== "syncing"}
                                <LoadingPlaceholder
                                    variant="spinner"
                                    showLoader={true}
                                    loaderSize={24}
                                    ariaHidden={true}
                                />
                            {/if}
                        </div>
                    {/if}
                </div>
            {/if}

            {#if history.isShowingSavedOlderPosts}
                <div class="post-history-sparse-state" role="status">
                    <p>{$_("postHistory.savedOlderPostsShowing")}</p>
                    <p>{$_("postHistory.savedOlderPostsGapNotice")}</p>
                </div>
            {/if}

            {#if history.showSavedPostsBoundary}
                <div class="post-history-saved-boundary" role="status">
                    <div class="post-history-saved-boundary-actions">
                        {#if history.canFetchOlderFromRelays || history.isFetchingFromRelays}
                            <Button
                                type="button"
                                variant="primary"
                                className="post-history-nav-button"
                                contentLayout="iconText"
                                disabled={!history.canFetchOlderFromRelays ||
                                    history.isRefetchingAroundCurrentView}
                                onClick={() => void handleFetchOlderFromRelays()}
                            >
                                {#if history.isFetchingOlderFromRelays}
                                    <LoadingPlaceholder
                                        text={$_(
                                            "postHistory.fetchOlderFromRelaysLoading",
                                        )}
                                        showLoader={true}
                                        loaderSize={28}
                                        customClass="post-history-nav-loading-placeholder"
                                    />
                                {:else}
                                    <div
                                        class="cloud-download-icon svg-icon"
                                        aria-hidden="true"
                                    ></div>
                                    {$_("postHistory.fetchOlderFromRelays")}
                                {/if}
                            </Button>
                        {/if}
                        <Button
                            type="button"
                            variant="default"
                            className="post-history-nav-button"
                            contentLayout="iconText"
                            onClick={() => void handleShowSavedOlderPosts()}
                        >
                            <div
                                class="keyboard-arrow-down-icon svg-icon"
                                aria-hidden="true"
                            ></div>
                            {$_("postHistory.showSavedOlderPosts")}
                        </Button>
                    </div>
                </div>
            {:else if history.isSearchMode && supportsAutoLoadOlder && history.state.searchHasNext && !isSearchAutoLoadStalled() && (isAutoLoadingSearchOlder || (history.searchResultStatus === "ready" && history.canLoadOlder))}
                <!-- Unmount while another search load runs so the sentinel re-observes (and can load) once it settles. -->
                <div class="post-history-auto-load-slot" aria-hidden="true">
                    {#key `${getSearchAutoLoadKey()}\n${searchAutoLoadGeneration}`}
                        <div
                            class="post-history-auto-load-sentinel"
                            {@attach (node) => observeListEnd(historyContainer, node, requestAutoLoadSearchOlder)}
                        >
                            {#if isAutoLoadingSearchOlder}
                                <LoadingPlaceholder
                                    variant="spinner"
                                    showLoader={true}
                                    loaderSize={24}
                                    ariaHidden={true}
                                />
                            {/if}
                        </div>
                    {/key}
                </div>
                <div class="post-history-search-bottom-spacer" aria-hidden="true"></div>
            {:else if history.isSearchMode && history.canLoadOlder}
                <div class="post-history-nav-row post-history-nav-row-bottom">
                    <Button
                        type="button"
                        variant="default"
                        className="post-history-nav-button"
                        contentLayout="iconText"
                        disabled={!history.canLoadOlder}
                        onClick={() => void handleLoadOlder()}
                    >
                        <div
                            class="keyboard-arrow-down-icon svg-icon"
                            aria-hidden="true"
                        ></div>
                        {getLoadOlderLabel()}
                    </Button>
                </div>
            {:else if !history.isSearchMode && history.state.hasOlderLocal && (history.state.listingMode === "sparse" || !supportsAutoLoadOlder)}
                <div class="post-history-nav-row post-history-nav-row-bottom">
                    <Button
                        type="button"
                        variant="default"
                        className="post-history-nav-button"
                        contentLayout="iconText"
                        disabled={!history.canLoadOlder}
                        onClick={() => void handleLoadOlder()}
                    >
                        <div
                            class="keyboard-arrow-down-icon svg-icon"
                            aria-hidden="true"
                        ></div>
                        {getLoadOlderLabel()}
                    </Button>
                </div>
            {:else if history.showLocalExhaustedState}
                <div class="post-history-exhausted-state">
                    {#if isAutoFetchingOlderFromRelays}
                        <div class="post-history-auto-relay-fetch-status" role="status">
                            <LoadingPlaceholder
                                text={$_("postHistory.fetchOlderFromRelaysLoading")}
                                showLoader={true}
                                loaderSize={28}
                                customClass="post-history-nav-loading-placeholder"
                            />
                        </div>
                    {:else if !isOlderRelayAutoFetchMode && (history.canFetchOlderFromRelays || history.isFetchingFromRelays || history.isRefetchingAroundCurrentView)}
                        <Button
                            type="button"
                            variant="primary"
                            className="post-history-nav-button"
                            contentLayout="iconText"
                            disabled={!history.canFetchOlderFromRelays ||
                                history.isRefetchingAroundCurrentView}
                            onClick={() => void handleFetchOlderFromRelays()}
                        >
                            {#if history.isFetchingOlderFromRelays}
                                <LoadingPlaceholder
                                    text={$_(
                                        "postHistory.fetchOlderFromRelaysLoading",
                                    )}
                                    showLoader={true}
                                    loaderSize={28}
                                    customClass="post-history-nav-loading-placeholder"
                                />
                            {:else}
                                <div
                                    class="cloud-download-icon svg-icon"
                                    aria-hidden="true"
                                ></div>
                                {$_("postHistory.fetchOlderFromRelays")}
                            {/if}
                        </Button>
                    {/if}
                </div>
            {:else if history.isSearchMode && history.posts.length > 0}
                <div class="post-history-search-bottom-spacer" aria-hidden="true"></div>
            {/if}
        {/if}
        {#if
            !history.isSearchMode &&
            history.syncStatus === "syncing" &&
            (history.posts.length > 0 || jsonlExport.running)}
            <div class="post-history-nav-row post-history-sync-footer" role="status">
                <LoadingPlaceholder
                    text={$_("postHistory.syncing")}
                    variant="spinner"
                    showLoader={true}
                    loaderSize={24}
                />
            </div>
        {/if}
    </div>

    {#if previewCollapse.floatingCollapseEventId || canUseReturnToLatest}
        <div class="post-history-latest-row">
            {#if previewCollapse.floatingCollapseEventId}
                <Button
                    type="button"
                    variant="default"
                    shape="rounded"
                    className="post-history-floating-collapse-button"
                    contentLayout="icon"
                    ariaLabel={$_("postHistory.collapse")}
                    title={$_("postHistory.collapse")}
                    onClick={() => previewCollapse.collapseFloatingPost()}
                >
                    <div
                        class="collapse-content-icon svg-icon"
                        aria-hidden="true"
                    ></div>
                </Button>
            {/if}
            {#if canUseReturnToLatest}
                <Button
                    type="button"
                    variant="default"
                    shape="rounded"
                    className="post-history-latest-button"
                    contentLayout="icon"
                    ariaLabel={$_("postHistory.returnToLatest")}
                    onClick={() => void handleReturnToLatest()}
                >
                    <div
                        class="vertical-align-top-icon svg-icon"
                        aria-hidden="true"
                    ></div>
                </Button>
            {/if}
        </div>
    {/if}

    <PostHistoryRelayFullScanDialog open={fullScan.state.open} running={fullScan.state.running}
        canStart={!!pubkeyHex && !!rxNostr} progress={fullScan.state.progress} result={fullScan.state.result}
        elapsedMs={fullScan.state.elapsedMs} onOpenChange={fullScan.setOpen}
        onStart={() => void fullScan.start()} onCancel={fullScan.cancel} />

    <PostHistoryImportDialog
        open={importDialogOpen}
        ownerPubkeyHex={pubkeyHex}
        getCurrentPubkeyHex={() => pubkeyHex}
        onOpenChange={(open) => (importDialogOpen = open)}
        onImported={handleImportedPostHistory}
    />

    <PostHistoryRawJsonDialog
        open={rawJsonDialogOpen}
        rawEvent={selectedRawEvent}
        resetKey={rawJsonSelectionVersion}
        loadPayloadEvent={loadRawJsonPayload}
        observePayloadStatus={observeRawJsonPayload}
        onOpenChange={(open) => (rawJsonDialogOpen = open)}
    />

    <PostRepostFeedback result={repostResult} saveFailure={repostSaveFailure} pending={repostPending}
        anchor={postHistoryHeadingElement} anchorRightOffset={16} onRetrySave={onRetryRepostSave} />
</div>


<FloatingMessage
    show={show && !fullScan.state.open && !jsonlExport.running && !!headingStatusMessageKey}
    variant={history.showStatusLoader ? "anchor-bottom-right" : "anchor-center"}
    anchor={postHistoryHeadingElement}
    anchorRightOffset={16}
    showInfoIcon={!history.showStatusLoader}
>
    {#if headingStatusMessageKey}
        <LoadingPlaceholder
            text={headingStatusMessageValues
                ? $_(headingStatusMessageKey, {
                      values: headingStatusMessageValues,
                  })
                : $_(headingStatusMessageKey)}
            showLoader={history.showStatusLoader}
            loaderSize={30}
            state={history.showStatusLoader ? "loading" : "complete"}
            customClass={`status-loading-placeholder post-history-heading-status-placeholder${
                headingStatusError ? " status-error" : ""
            }`}
        />
    {/if}
</FloatingMessage>

<ConfirmDialog
    open={postActionUi.deleteConfirmOpen}
    onOpenChange={postActionUi.setDeleteConfirmOpen}
    title={$_("postHistory.deleteRequestTitle")}
    description={$_("postHistory.deleteRequestDescription")}
    confirmLabel={postActionUi.deleteTargetPost &&
    isDeletionSending(postActionUi.deleteTargetPost)
        ? $_("postHistory.deleteSending")
        : $_("postHistory.deleteConfirm")}
    cancelLabel={$_("postHistory.deleteCancel")}
    confirmVariant="danger"
    confirmDisabled={postActionUi.deleteTargetPost
        ? isDeletionSending(postActionUi.deleteTargetPost)
        : false}
    onConfirm={handleDeleteConfirm}
    onCancel={handleDeleteCancel}
    contentClass="post-history-delete-confirm"
>
    {#snippet children()}
        <div class="delete-confirm-body">
            <p class="delete-confirm-description">
                {$_("postHistory.deleteRequestDescription")}
            </p>
            <p class="delete-confirm-warning">
                {$_("postHistory.deleteRequestWarning")}
            </p>
        </div>
    {/snippet}
</ConfirmDialog>

<ConfirmDialog
    bind:open={localHistoryDeleteConfirmOpen}
    title={$_("postHistory.deleteLocalHistoryTitle")}
    description={$_("postHistory.deleteLocalHistoryDescription")}
    confirmLabel={$_("postHistory.deleteLocalHistoryConfirm")}
    cancelLabel={$_("postHistory.deleteLocalHistoryCancel")}
    confirmVariant="danger"
    onConfirm={handleLocalHistoryDeleteConfirm}
    onCancel={handleLocalHistoryDeleteCancel}
    closeOnConfirm={false}
    preventCloseWhileConfirming={true}
    showConfirmSpinner={true}
    contentClass="post-history-local-delete-confirm"
>
    {#snippet children()}
        <div class="delete-confirm-body">
            <p class="delete-confirm-description">
                {$_("postHistory.deleteLocalHistoryDescription")}
            </p>
        </div>
    {/snippet}
</ConfirmDialog>

<ImageFullscreen
    bind:show={showImageFullscreen}
    src={fullscreenMediaItems[fullscreenIndex]?.src ?? ""}
    alt={fullscreenMediaItems[fullscreenIndex]?.alt ?? ""}
    onClose={handleFullscreenClose}
    mediaList={fullscreenMediaItems}
    currentIndex={fullscreenIndex}
    onNavigate={handleFullscreenNavigate}
/>

<FloatingMessage
    show={copyNeventUi.showCopyFloatingMessage}
    x={copyNeventUi.copyFloatingMessageX}
    y={copyNeventUi.copyFloatingMessageY}
>
    <div>{$_("postHistory.copied")}</div>
</FloatingMessage>

<FloatingMessage
    show={showBroadcastFloatingMessage}
    x={broadcastFloatingMessageX}
    y={broadcastFloatingMessageY}
>
    <div>{$_(broadcastFloatingMessageKey)}</div>
</FloatingMessage>

<FloatingMessage show={jsonlExport.showMessage} variant="top-right">
    <div>
        {$_(jsonlExport.messageKey, {
            values: jsonlExport.messageValues,
        })}
    </div>
</FloatingMessage>

{/if}


{#snippet repostRecordMenu(record: PostHistoryRecord, menuKey: string)}
    <PostEventMenu {readOnly} open={postActionUi.isPostMenuOpen(menuKey)} onOpenChange={(open) => setExclusivePostMenuOpen(menuKey, open)} post={record} owner={pubkeyHex} {rxNostr} {relayConfig} operations={eventOperations} active={() => show && !destroyed}
        triggerLabel={$_(menuKey.startsWith("repost-target:") ? "repost.targetActions" : "repost.outerActions")} onDelete={() => openDeleteConfirm(record)} onRequestRepost={() => void handleRepost(record)} onRefresh={() => postHistoryThreadGraph.refreshRelatedEvents(record)}
        onBroadcastPointerDown={(event) => captureBroadcastPointerPosition(record, event)}
        onBroadcastPost={(event) => void handleBroadcastPost(record, event)}
        onRepost={onRepostPost} {repostPending} />
{/snippet}

<style>
    .post-history-tab-content { position: relative; display: flex; flex-direction: column; flex: 1; min-height: 0; overflow: hidden; width: 100%; }
    .post-history-heading {
        display: flex;
        align-items: stretch;
        justify-content: space-between;
        width: 100%;
        height: 48px;
        min-height: 48px;
        flex: 0 0 48px;
        overflow: hidden;
        padding: 0;
        border-bottom: 1px solid var(--border-hr);
    }

    .post-history-heading-main {
        display: flex;
        align-items: center;
        flex: 1 1 auto;
        min-width: 0;
        align-self: stretch;
        gap: 4px;
    }

    .post-history-current-month-heading {
        display: flex;
        align-items: center;
        flex: 0 1 auto;
        min-width: 0;
        height: 100%;
        margin: 0;
    }

    .post-history-current-month {
        display: block;
        color: var(--text-light);
        font-size: 1.75rem;
        line-height: 1.05;
        font-weight: 600;
        letter-spacing: -0.04em;
        min-width: 0;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding-left:12px;
    }

    :global(.post-history-heading-action-button) {
        width: 50px;
        height: 50px;
        min-width: 50px;
        min-height: 50px;
        flex: 0 0 50px;
        padding: 0;
        border: 0;
        color: var(--text-muted);
        background-color: var(--dialog-bg);
        --btn-bg: var(--dialog-bg);
    }

    :global(.post-history-heading-action-button .svg-icon) {
        width: 22px;
        height: 22px;
        background-color: currentColor;
        --svg: currentColor;
    }

    :global(
            .post-history-heading-refetch-button .svg-icon,
            .post-history-heading-search-button .svg-icon
        ) {
        width: 24px;
        height: 24px;
    }

    :global(.post-history-heading-calendar-button .calendar-icon) {
        mask-image: url("/icons/calendar_today_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.post-history-heading-refetch-button:disabled:not(.loading)) {
        opacity: 0.45;
    }

    .post-history-heading-actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        align-self: stretch;
        flex: 0 0 auto;
        min-width: 0;
        gap: 0;
        white-space: nowrap;
    }

    :global(.post-history-action-button) {
        color: var(--btn-post-preview-action);
    }

    :global(.post-history-action-button .svg-icon) {
        --svg: currentColor;
    }

    :global(.post-history-menu-summary) {
        padding: 8px 12px 4px;
        color: var(--text-muted);
        font-size: 0.875rem;
        line-height: 1.35;
        user-select: text;
    }

    .post-history-summary-line {
        overflow-wrap: anywhere;
    }

    .post-history-summary-count {
        flex: 0 0 auto;
        white-space: nowrap;
        text-align: end;
    }

    :global(.post-history-repair-button) {
        white-space: nowrap;
        padding: 6px 10px;
        font-size: 0.82rem;
    }

    .post-history-search-row {
        display: flex;
        align-items: center;
        width: 100%;
    }

    .post-history-search-input-wrapper {
        position: relative;
        flex: 1 1 auto;
        min-width: 0;
        border: 1px solid var(--border-soft);
        background: var(--background);
        color: var(--text);
        font: inherit;
        border-bottom: 1px solid var(--border-hr);
    }

    .post-history-search-leading {
        display: flex;
        position: absolute;
        inset: 0 auto 0 0;
        width: 40px;
        align-items: center;
        justify-content: center;
        color: var(--text-muted);
        pointer-events: none;
    }

    :global(.post-history-search-leading .search-icon),
    :global(.post-history-search-leading .inline-spinner) {
        width: 24px;
        height: 24px;
    }

    :global(.post-history-search-leading .loading-placeholder) {
        width: 24px;
        height: 24px;
        flex: 0 0 24px;
    }

    .post-history-search-active {
        border-bottom-color: color-mix(
            in srgb,
            var(--theme),
            var(--border-hr) 55%
        );
    }

    .post-history-search-input {
        display: block;
        width: 100%;
        min-width: 0;
        padding: 10px 12px 10px 40px;
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
    }

    :global(.post-history-search-close.square) {
        flex: 0 0 auto;
        min-height: 40px;
        aspect-ratio: 1;
        padding: 0;
        background: var(--btn-bg);

        :global(.svg-icon) {
            width: 28px;
            height: 28px;
        }
    }

    .post-history-search-input::placeholder {
        color: var(--text-muted);
    }

    .post-history-nav-row {
        display: flex;
        justify-content: center;
        width: 100%;
        padding: 8px 16px;
    }

    .post-history-nav-row-top {
        padding-bottom: 0;
    }

    .post-history-nav-row-bottom {
        padding-top: 0;
    }

    .post-history-search-bottom-spacer {
        /* Clear the 50px return-to-latest button and its 12px bottom inset. */
        height: 62px;
    }

    .post-history-auto-load-sentinel {
        display: grid;
        width: 100%;
        min-height: 24px;
        place-items: center;
    }

    .post-history-auto-load-slot {
        display: grid;
        height: 24px;
        min-height: 24px;
        place-items: center;
    }

    .post-history-auto-load-newer-slot:not(.post-history-auto-load-newer-slot-reserved) {
        height: 0;
        min-height: 0;
    }

    :global(.post-history-nav-button.primary) {
        opacity: 1;
    }

    :global(.post-history-nav-button:not(.primary)) {
        min-height: 50px;
        white-space: nowrap;
        gap: 4px;
    }

    .post-history-exhausted-state {
        display: flex;
        flex-direction: column;
        gap: 10px;
        align-items: center;
        padding: 0 16px 8px 16px;
    }

    /* Match the button height so switching to manual fetch does not shift rows. */
    .post-history-auto-relay-fetch-status {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 50px;
        max-width: 100%;
    }

    .post-history-latest-row {
        position: absolute;
        inset: auto 16px 12px auto;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 8px;
        width: auto;
        margin: 0;
        padding: 0;
        z-index: 3;

        :global(.post-history-latest-button),
        :global(.post-history-floating-collapse-button) {
            width: 50px;
            height: 50px;
            min-width: 50px;
            min-height: 50px;
            padding: 0;
            backdrop-filter: blur(1px);
        }

        :global(.post-history-latest-button) {
            background-color: color-mix(in srgb, var(--theme) 15%, transparent);

            :global(.vertical-align-top-icon) {
                mask-image: url("/icons/vertical_align_top_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
                width: 26px;
                height: 26px;
                opacity: 0.6;
            }
        }

        :global(.post-history-floating-collapse-button) {
            --btn-bg: color-mix(in srgb, var(--text) 12%, transparent);
            --button-hover-bg: color-mix(in srgb, var(--text) 20%, transparent);
            background-color: var(--btn-bg);

            :global(.collapse-content-icon) {
                mask-image: url("/icons/collapse_content_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
                width: 26px;
                height: 26px;
                opacity: 0.72;
            }
        }
    }

    .post-history-container {
        flex: 1 1 auto;
        min-height: 0;
        width: 100%;
        overflow-y: auto;
    }

    .post-history-container.post-history-auto-load-enabled {
        overflow-anchor: none;
    }

    .empty-state {
        display: grid;
        gap: 8px;
        min-height: 100px;
        align-content: center;
    }

    .post-history-list-loading {
        display: grid;
        min-height: 100px;
        place-items: center;
    }

    .empty-message {
        font-size: 1rem;
    }

    .empty-history-icon {
        mask-image: url("/icons/history_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.status-loading-placeholder) {
        justify-content: flex-end;
        width: auto;
        max-width: min(38vw, 240px);
        min-width: 0;
        overflow: hidden;
        flex: 0 1 auto;
        white-space: nowrap;
        column-gap: 0;
        color: var(--text-muted);
        font-size: 0.8rem;
        line-height: 1.3;
        height: auto;
    }

    :global(.post-history-heading-status-placeholder) {
        color: var(--svg);
    }

    :global(.status-loading-placeholder .loader-container) {
        :global(.square) {
            background: currentColor;
        }
    }

    :global(.status-loading-placeholder .placeholder-text) {
        color: inherit;
        font-size: inherit;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    :global(.status-error) {
        color: var(--danger);
    }

    :global(.post-history-heading-status-placeholder.status-error) {
        color: var(--svg);
    }

    :global(.status-loading-placeholder.status-error .square) {
        background-color: var(--danger);
    }

    .post-history-list {
        width: 100%;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .post-history-item {
        display: flex;
        align-items: center;
        border-bottom: 1px solid var(--border-hr-light);
        padding: 6px;
    }

    .post-history-item:last-child {
        border-bottom: none;
    }

    .post-history-item-focused {
        /* Opaque, so the footer can reuse it as the surface its buttons and badges cut out of. */
        --post-history-focused-bg: color-mix(in srgb, var(--theme) 14%, var(--dialog-bg));
        background-color: var(--post-history-focused-bg);
        box-shadow: inset 3px 0 0 var(--theme);
    }

    .post-history-item-focused :global(.post-preview-footer.post-preview-footer-regular) {
        --post-history-preview-footer-surface: var(--post-history-focused-bg);
    }

    .post-history-item-deleted .post-preview-body > :global(.post-content-preview) > :global(:not(.post-content-preview-footer)) {
        opacity: 0.65;
    }

    .post-history-main {
        display: flex;
        flex-direction: column;
        flex: 1 1 0;
        min-width: 0;
        gap: 2px;
    }

    :global(.post-history-menu-content .menu-action-button .calendar-icon) {
        mask-image: url("/icons/calendar_today_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        background-color: currentColor;
    }

    :global(.post-history-menu-content .menu-action-button .find_in_page-icon) {
        mask-image: url("/icons/find_in_page_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        background-color: currentColor;
    }

    :global(.post-history-menu-content .menu-action-button .broadcast-icon) {
        mask-image: url("/icons/cell_tower_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        background-color: currentColor;
    }

    :global(.post-history-menu-content .menu-action-button .raw-json-icon) {
        mask-image: url("/icons/data_object_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        background-color: currentColor;
    }

    :global(.post-history-menu-content .menu-action-button .export-icon) {
        mask-image: url("/icons/upload_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        background-color: currentColor;
    }

    :global(.post-history-menu-content .menu-action-button .import-icon) {
        mask-image: url("/icons/download_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        background-color: currentColor;
    }

    :global(
            .post-history-menu-content
                .menu-action-button
                .collapse-content-icon
        ) {
        mask-image: url("/icons/collapse_content_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        background-color: currentColor;
        width: 24px;
        height: 24px;
    }

    :global(
            .post-history-menu-content
                .menu-action-button
                .return-to-latest-icon
        ) {
        mask-image: url("/icons/vertical_align_top_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        background-color: currentColor;
    }

    :global(
            .post-history-menu-content .menu-action-button .jump-to-oldest-icon
        ) {
        mask-image: url("/icons/vertical_align_bottom_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        background-color: currentColor;
    }

    :global(.post-history-nav-button .keyboard-arrow-up-icon) {
        mask-image: url("/icons/keyboard_arrow_up_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        width: 28px;
        height: 28px;
    }

    :global(.post-history-nav-button .keyboard-arrow-down-icon) {
        mask-image: url("/icons/keyboard_arrow_down_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        width: 28px;
        height: 28px;
    }

    :global(.post-history-nav-button .cloud-download-icon) {
        mask-image: url("/icons/cloud_download_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        width: 28px;
        height: 28px;
    }

    :global(.post-history-nav-loading-placeholder .loader-container .square) {
        background-color: currentColor;
    }

    .post-preview {
        display: flex;
        flex-direction: column;
        min-width: 0;
        color: var(--text);
        font-size: 1rem;
    }

    .post-history-thread-anchor-post {
        display: flex;
        flex-direction: column;
        min-width: 0;
    }

    .post-preview-body {
        display: flex;
        flex-direction: column;
        padding-inline-start: 1rem;
        gap: 4px;
    }

    .post-preview-body > :global(.post-content-preview) > :global(.post-content-preview-footer) {
        margin-inline-start: -1rem;
    }

    .delete-confirm-body {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 0.5rem;
        margin: 10px 0 30px 0;
        margin-inline: auto;
        text-align: start;
    }

    .delete-confirm-description,
    .delete-confirm-warning {
        line-height: 1.5;
        margin: 0;
    }

    .delete-confirm-warning {
        color: var(--text-light);
        font-size: 0.875rem;
    }

    :global(.copy-icon) {
        mask-image: url("/icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .search-icon {
        mask-image: url("/icons/search_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.post-history-search-close) .xmark-icon {
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .repair-icon {
        mask-image: url("/icons/refresh_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .post-history-saved-boundary,
    .post-history-sparse-state {
        display: grid;
        gap: 8px;
        margin: 16px 0;
        padding: 12px;
        border: 1px solid var(--border-hr);
        border-radius: var(--radius);
        color: var(--text-muted);
        background: color-mix(in srgb, var(--bg-input) 72%, transparent);
    }

    .post-history-saved-boundary {
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
    }

    .post-history-saved-boundary p,
    .post-history-sparse-state p {
        margin: 0;
    }

    .post-history-saved-boundary-actions {
        display: flex;
        width: fit-content;
        max-width: 100%;
        box-sizing: border-box;
        justify-self: center;
        flex-wrap: wrap;
        justify-content: center;
        align-items: flex-start;
        gap: 8px;
    }

    :global(.post-history-saved-boundary-actions .post-history-nav-button) {
        height: 52px;
    }

    @media (max-width: 600px) {
        .post-history-saved-boundary-actions {
            width: min(100%, 320px);
            flex-direction: column;
            align-items: center;
        }

        :global(.post-history-saved-boundary-actions .post-history-nav-button) {
            width: 100%;
            flex: 0 0 52px;
        }
    }

    .import-icon {
        mask-image: url("/icons/cloud_download_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.trash-icon) {
        mask-image: url("/icons/delete_forever_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

</style>
