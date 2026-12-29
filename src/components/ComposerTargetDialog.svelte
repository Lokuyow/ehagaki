<script lang="ts">
    import { buildPostHistoryComposerEventTarget } from "../lib/postHistoryReplyUtils";
    import { onDestroy, untrack, type Snippet } from "svelte";
    import { _, locale } from "svelte-i18n";
    import { preventKeyboardFocusChange } from "../lib/utils/keyboardFocusUtils";
    import type { RxNostr } from "rx-nostr";
    import { Dialog, DropdownMenu } from "bits-ui";
    import Button from "./Button.svelte";
    import FloatingCollapseButton from "./FloatingCollapseButton.svelte";
    import ConfirmDialog from "./ConfirmDialog.svelte";
    import DialogWrapper from "./DialogWrapper.svelte";
    import FloatingMessage from "./FloatingMessage.svelte";
    import ImageFullscreen from "./ImageFullscreen.svelte";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import PostContentPreview from "./PostContentPreview.svelte";
    import PostHistoryRecordActionItems from "./PostHistoryRecordActionItems.svelte";
    import PostHistoryRelatedEventCard from "./PostHistoryRelatedEventCard.svelte";
    import PostHistoryRepostPreview from "./PostHistoryRepostPreview.svelte";
    import MetadataPrimaryActionButton from "./MetadataPrimaryActionButton.svelte";
    import { buildChannelCardModel } from "../lib/channelCardModel";
    import ProfileReferenceCard from "./ProfileReferenceCard.svelte";
    import { parseProfileInteractionTarget } from "../lib/profileReference";
    import QuotePreviewList from "./QuotePreviewList.svelte";
    import { useProfileCardMetadata } from "../lib/hooks/useProfileCardMetadata.svelte";
    import { useEventQuotePreviews } from "../lib/hooks/useEventQuotePreviews.svelte";
    import {
        buildQuoteSourceRenderModel,
        stripPostHistoryInlineQuoteUrisForDisplay,
    } from "../lib/postHistoryQuoteUtils";
    import { usePostHistoryChannelDisplay } from "../lib/hooks/usePostHistoryChannelDisplay.svelte";
    import { useComposerTargetRelatedPreview } from "../lib/hooks/useComposerTargetRelatedPreview.svelte";
    import { buildComposerInteractionRenderModel, isComposerInteractionKind } from "../lib/composerTargetRelatedPreview";
    import type { PostHistoryRelatedTargetResolver } from "../lib/postHistoryRelatedTargetResolver.svelte";
    import PostRepostFeedback from "./PostRepostFeedback.svelte";
    import type { RepostPostHandler } from "../lib/hooks/usePostRepostOperation.svelte";
    import type { PostRepostResult } from "../lib/postRepostService";
    import { isMetadataKind } from "../lib/eventMetadataPreview";
    import { isRepostTargetKind, repostTargetToPost } from "../lib/postRepostUtils";
    import { createPostHistoryRelatedTargetResolver } from "../lib/postHistoryRelatedTargetResolver.svelte";
    import PostHistoryActionMenu from "./PostHistoryActionMenu.svelte";
    import PostHistoryPostActions from "./PostHistoryPostActions.svelte";
    import PostHistoryPreviewFooter from "./PostHistoryPreviewFooter.svelte";
    import PostHistoryReactionActionButton from "./PostHistoryReactionActionButton.svelte";
    import PostHistoryReactionDetails from "./PostHistoryReactionDetails.svelte";
    import PostHistoryZapDetails from "./PostHistoryZapDetails.svelte";
    import PostHistoryZapTotalButton from "./PostHistoryZapTotalButton.svelte";
    import { usePostHistoryZapReadModels } from "../lib/hooks/usePostHistoryZapReadModels.svelte";
    import { isReactionTargetKind } from '../lib/postReactionUtils';
    import { isPostHistoryFavoriteReactionContent } from "../lib/postHistoryDialogPresentation";
    import { buildPostHistoryReactionReadModel } from "../lib/postHistoryReactionReadModel";
    import PostHistoryRawJsonDialog from "./PostHistoryRawJsonDialog.svelte";
    import PostPreviewFooterActionButton from "./PostPreviewFooterActionButton.svelte";
    import PostPreviewToggleButton from "./PostPreviewToggleButton.svelte";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import ChannelPicture from "./ChannelPicture.svelte";
    import {
        createComposerTargetResolver,
        type ComposerResolvedTarget,
        type ComposerTargetResolvePhase,
        type ComposerTargetResolveTask,
        type ComposerTargetResolver,
    } from "../lib/composerTargetResolver";
    import type { ComposerEventTarget } from "../lib/composerTargetApplyController";
    import {
        COMPOSER_TARGET_CHANNEL_ABOUT_PREVIEW_LENGTH,
        getComposerTargetActions,
        limitComposerTargetCollapsedContent,
        parseComposerTargetInput,
        truncateComposerTargetPreview,
        type ComposerTargetAction,
        type ComposerTargetPointer,
    } from "../lib/composerTargetUtils";
    import type { RelayProfileService } from "../lib/relayProfileService";
    import type { PostHistoryRecord } from "../lib/storage/ehagakiDb";
    import type {
        FullscreenMediaItem,
        PostResult,
        RelayConfig,
    } from "../lib/types";
    import { usePostHistoryPreviewCollapse } from "../lib/hooks/usePostHistoryPreviewCollapse.svelte";
    import {
        createRelatedPreviewCollapseRegistry,
        setRelatedPreviewCollapseContext,
    } from "../lib/hooks/useRelatedPreviewCollapseContext.svelte";
    import { usePostContentEmojiState } from "../lib/hooks/usePostContentEmojiState.svelte";
    import { setReactionActorProfileContext } from "../lib/hooks/useReactionActorProfileContext.svelte";
    import { usePostHistoryRelatedReactions } from "../lib/hooks/usePostHistoryRelatedReactions.svelte";
    import { usePostHistoryPostActionUiController } from "../lib/hooks/usePostHistoryPostActionUiController.svelte";
    import { createPostHistoryProfileSyncCoordinator } from "../lib/postHistoryProfileSync";
    import {
        buildPostContentRenderModel,
        resolveEventContentBody,
        type PostContentRenderModel,
    } from "../lib/postContentPreview";
    import {
        canRequestPostDeletion,
        postDeletionService,
        type DeletionRequestResult,
    } from "../lib/postDeletionService";
    import {
        postBroadcastService,
        resolveBroadcastEvent,
    } from "../lib/postBroadcastService";
    import {
        formatPostedAtCompact,
        formatPostedAtExact,
    } from "../lib/postHistoryDialogUtils";
    import { usePostHistoryCopyNevent } from "../lib/hooks/usePostHistoryCopyNevent.svelte";
    import {
        buildPostHistoryExternalClientUrl,
        getExternalNostrClientDisplayName,
    } from "../lib/postHistoryExternalClient";
    import { settingsStore } from "../stores/settingsStore.svelte";
    import { writeRelaysStore } from "../stores/relayStore.svelte";
    import { calculateContextMenuPosition } from "../lib/utils/appUtils";
    import { sanitizePlainText } from "../lib/utils/domSanitizer";
    import { tryCopyToClipboard } from "../lib/utils/clipboardUtils";
    import { canShareUrl, shareUrl } from "../lib/utils/shareUtils";
    import { resolveAppPageUrl } from "../lib/appAssetUrl";
    import { buildComposerTargetUrl } from "../lib/urlQueryHandler";
    import { shortenMiddle } from "../lib/utils/textDisplayUtils";
    import { formatShortNpub } from "../lib/utils/nostrUtils";
    import { profileMetadataCache } from "../lib/profileMetadataCache.svelte";
    import ZapReceiptSummary from "./ZapReceiptSummary.svelte";
    import { profileMentionLabel, type ProfileMention, type ProfileMentionCandidate } from "../lib/profileMention";
    import {
        createComposerTargetDeletionChecker,
        type ComposerTargetDeletionChecker,
        type ComposerTargetDeletionCheckTask,
    } from "../lib/composerTargetDeletionCheck";
    import { createSensitivePayloadBodyLoader } from "../lib/sensitiveContentPayloadReader";

    type DialogPhase =
        | "empty"
        | "parsing"
        | "debouncing"
        | ComposerTargetResolvePhase
        | "ready"
        | "error";

    type ErrorReason =
        | "invalid"
        | "unsupported"
        | "secret-key"
        | "not-found"
        | "timeout"
        | "network"
        | "mismatch"
        | "invalid-event"
        | "channel-unavailable"
        | "deleted"
        | "nostr-not-ready";

    interface Props {
        show: boolean;
        initialInput?: string;
        onClose: () => void;
        onApply: (
            action: ComposerTargetAction,
            target: ComposerEventTarget,
        ) => boolean | Promise<boolean>;
        onApplyMention?: (target: ProfileMentionCandidate) => boolean;
        canApplyMention?: boolean;
        inboundInteractionSave?: { revision: number; parentEventIds: string[] } | null;
        rxNostr?: RxNostr;
        relayConfig?: RelayConfig | null;
        profileService?: Pick<RelayProfileService, "fetchProfileRealtime">
            & Partial<Pick<RelayProfileService, "fetchProfile">>;
        resolver?: ComposerTargetResolver;
        deletionChecker?: ComposerTargetDeletionChecker;
        relatedResolver?: PostHistoryRelatedTargetResolver;
        quoteResolver?: PostHistoryRelatedTargetResolver;
        pubkeyHex?: string | null;
        readOnly?: boolean;
        onRepostPost?: RepostPostHandler;
        repostPending?: boolean;
        onRetryRepostSave?: (result: PostRepostResult) => Promise<boolean>;
        repostSaveFailure?: PostRepostResult | null;
        onZapPost?: (post: PostHistoryRecord) => void;
    }

    let {
        show,
        onClose,
        initialInput = "",
        onApply,
        onApplyMention,
        canApplyMention = true,
        inboundInteractionSave = null,
        rxNostr = undefined,
        relayConfig = null,
        profileService = undefined,
        resolver = createComposerTargetResolver(),
        deletionChecker = createComposerTargetDeletionChecker(),
        relatedResolver = undefined,
        quoteResolver = undefined,
        pubkeyHex = null,
        readOnly = false,
        onRepostPost = undefined,
        repostPending = false,
        onRetryRepostSave = undefined,
        repostSaveFailure = null,
        onZapPost = undefined,
    }: Props = $props();
    const zapPost = $derived(readOnly ? undefined : onZapPost);

    let profileTarget = $state.raw<ProfileMention | null>(null);
    let profileEventLoading = $state(false);
    const profileCard = useProfileCardMetadata({
        getTarget: () => show ? profileTarget : null,
        getProfileService: () => profileService,
    });

    let repostResolver: ReturnType<typeof createPostHistoryRelatedTargetResolver> | undefined;
    function getRepostResolver() {
        return repostResolver ??= createPostHistoryRelatedTargetResolver({ getShow: () => show,
            getRxNostr: () => rxNostr, getRelayConfig: () => relayConfig });
    }
    let repostResult = $state<PostRepostResult | null>(null);
    let repostGeneration = 0;
    $effect(() => {
        show; pubkeyHex; repostGeneration++; repostResult = null;
        return () => repostResolver?.invalidateScope("composer-repost");
    });
    onDestroy(() => repostResolver?.reset());
    async function handleRepost(post: PostHistoryRecord) {
        if (!onRepostPost || repostPending) return;
        repostResult = null;
        const generation = repostGeneration;
        const eventId = post.eventId;
        const result = await onRepostPost(post, (event, relayHints) =>
            getRepostResolver().prepareRepostTarget({ relationKind: "repost", scopeKey: "composer-repost",
                targetEventId: event.id, authorHint: event.pubkey, relayHints }, event));
        if (show && generation === repostGeneration && isShownEvent(eventId)) repostResult = result;
    }
    let inputValue = $state("");
    let inputElement: HTMLInputElement | null = $state(null);
    let targetPreviewElement: HTMLElement | null = $state(null);
    const targetUrl = $derived(buildComposerTargetUrl(inputValue));
    let targetMenuElement: HTMLElement | null = $state(null);
    let linkMessageKey = $state<
        | "common.copySuccess"
        | "postHistory.copyFailed"
        | "composerTarget.shareFailed"
        | null
    >(null);
    let linkMessageTimeout: ReturnType<typeof setTimeout> | undefined;
    let phase = $state<DialogPhase>("empty");
    let errorReason = $state<ErrorReason | null>(null);
    let target = $state<ComposerResolvedTarget | null>(null);
    let targetOverflowRelayHints = $state.raw<string[]>([]);
    let partialEvent = $state<ComposerResolvedTarget["event"] | null>(null);
    let partialAuthorProfile =
        $state<ComposerResolvedTarget["authorProfile"]>(null);
    let retryRevision = $state(0);
    let generation = 0;
    /** Versions of the shown profile that its latest one replaced; their operations still report here. */
    const replacedProfileEventIds = new Set<string>();
    let debounceId: ReturnType<typeof setTimeout> | undefined;
    let activeTask: ComposerTargetResolveTask | null = null;
    let deletionCheckTask: ComposerTargetDeletionCheckTask | null = null;
    let fullscreenMediaItems = $state<FullscreenMediaItem[]>([]);
    let fullscreenIndex = $state(-1);
    let showImageFullscreen = $state(false);
    let fullscreenFocusOrigin = $state<HTMLElement | null>(null);
    const postActionUi =
        usePostHistoryPostActionUiController<PostHistoryRecord>();
    const copyNevent = usePostHistoryCopyNevent();
    const externalClientPreference = $derived({
        client: settingsStore.externalNostrClient,
        customUrlTemplate: settingsStore.externalNostrClientCustomUrl,
    });
    const externalClientName = $derived(getExternalNostrClientDisplayName(externalClientPreference));
    let rawJsonDialogOpen = $state(false);
    let selectedRawEvent = $state<unknown>(null);
    let broadcastRequestState = $state<"sending" | undefined>(undefined);
    let deleteRequestState = $state<"sending" | "failed" | undefined>(
        undefined,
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
        { eventId: string; x: number; y: number } | undefined
    >(undefined);
    let expandedReactionEventId = $state<string | null>(null);
    let expandedZapEventId = $state<string | null>(null);

    let targetActions = $derived(
        target
            ? getComposerTargetActions(
                  target.event.kind,
                  [1, 1111].includes(target.event.kind) || !!target.channelQuery,
              )
            : [],
    );
    let previewEvent = $derived(target?.event ?? partialEvent);
    // A profile can be mentioned however it was entered: as a public key or as its kind 0 event.
    let mentionTarget = $derived<ProfileMention | null>(profileTarget
        ?? (onApplyMention && target?.event.kind === 0
            ? { pubkey: target.event.pubkey, relayHints: target.relayHints } : null));
    let mentionLabel = $derived(mentionTarget
        ? profileMentionLabel(mentionTarget.pubkey,
            profileMetadataCache.getReactiveEntry(mentionTarget.pubkey)?.profile ?? target?.authorProfile)
        : "");
    const relatedPreviewController = useComposerTargetRelatedPreview({
        getShow: () => show, getTarget: () => target, getRxNostr: () => rxNostr,
        getRelayConfig: () => relayConfig, getPubkey: () => pubkeyHex, resolver: untrack(() => relatedResolver),
    });
    let relatedPreview = $derived(relatedPreviewController.getPreview());
    let repostPreview = $derived(target && [6, 16].includes(target.event.kind) ? relatedPreview : null);
    let relatedZapTargetPost = $derived(relatedPreview?.status === "resolved" && relatedPreview.event
        ? repostTargetToPost(relatedPreview.event, relatedPreview.relayHints) : null);
    let relatedChannelPosts = $derived(relatedPreview?.status === "resolved" && relatedPreview.event?.kind === 42
        ? [repostTargetToPost(relatedPreview.event, relatedPreview.relayHints)] : []);
    const relatedChannelDisplay = usePostHistoryChannelDisplay({
        getShow: () => show, getPosts: () => relatedChannelPosts,
        getRxNostr: () => rxNostr, getRelayConfig: () => relayConfig, getIsSearchMode: () => false,
    });
    let relatedChannelText = $derived(relatedChannelPosts[0]
        ? relatedChannelDisplay.getChannelText(relatedChannelPosts[0], $_) : null);
    let relatedProfileTarget = $derived(target ? parseProfileInteractionTarget(target.event) : null);
    let relatedRenderModel = $derived(relatedPreview?.event
        ? isComposerInteractionKind(relatedPreview.event.kind)
            ? buildComposerInteractionRenderModel(relatedPreview.event)
            : buildQuoteSourceRenderModel(relatedPreview.event)
        : null);
    // The target, or the event a repost/reaction target points to, shows its quotes.
    let quoteSources = $derived.by(() => {
        if (!target) return [];
        if (![0, 6, 7, 16, 40, 9735].includes(target.event.kind)) {
            return [{ event: target.event, relayHints: target.relayHints }];
        }
        return relatedPreview?.status === "resolved" && relatedPreview.event
            && !isComposerInteractionKind(relatedPreview.event.kind)
            ? [{ event: relatedPreview.event, relayHints: relatedPreview.relayHints }] : [];
    });
    const targetQuotes = useEventQuotePreviews({
        getShow: () => show, getSourceEvents: () => quoteSources,
        getRxNostr: () => rxNostr, getRelayConfig: () => relayConfig, getOwner: () => pubkeyHex,
        resolver: untrack(() => quoteResolver),
    });
    function hasQuoteCards(eventId: string): boolean {
        return targetQuotes.getQuotePreviews(eventId).length > 0;
    }
    function getQuoteSensitiveBodyLoader(event: ComposerResolvedTarget["event"], relayHints: string[]) {
        return createSensitivePayloadBodyLoader({ ownerPubkey: pubkeyHex, structure: event, relayHints, rxNostr, relayConfig });
    }
    function interactionLabelKey(kind: number): string {
        return kind === 6 ? "repost.entry" : kind === 16 ? "composerTarget.genericRepost" : "composerTarget.reaction";
    }
    let relatedStatusKey = $derived(relatedPreview?.status === "loading" ? "composerTarget.relatedLoading"
        : relatedPreview?.status === "deleted" ? "composerTarget.relatedDeleted"
        : relatedPreview?.status === "unsupported-reference" || relatedPreview?.status === "unsupported-target-kind"
            ? "composerTarget.relatedUnsupported"
        : relatedPreview?.status === "invalid-reference" || relatedPreview?.status === "invalid-target"
            || relatedPreview?.status === "outer-target-kind-mismatch" ? "composerTarget.relatedInvalid"
        : "composerTarget.relatedMissing");
    let previewPostedAt = $derived(
        previewEvent ? previewEvent.created_at * 1000 : 0,
    );
    let targetPost = $derived.by(() =>
        target ? buildTargetPostHistoryRecord(target) : null,
    );
    let authorProfile = $derived(target?.authorProfile ?? partialAuthorProfile);
    let authorDisplay = $derived.by(() => {
        const pubkey = previewEvent?.pubkey;
        if (!pubkey) return "";
        return (
            authorProfile?.displayName?.trim() ||
            authorProfile?.name?.trim() ||
            formatShortNpub(pubkey)
        );
    });
    // A profile or channel is shown as a card. A channel uses its latest metadata (kind 41) once resolved.
    let metadataModel = $derived.by(() => {
        if (profileTarget && !target) return profileCard.model;
        if (!previewEvent || !isMetadataKind(previewEvent.kind)) return null;
        const channel = previewEvent.kind === 40 ? target?.channelContext : null;
        if (channel) return withMetadata(buildChannelCardModel(previewEvent, channel, target?.channelPictureCacheEligible ?? false));
        return withMetadata(buildPostContentRenderModel({
            kind: previewEvent.kind,
            eventId: previewEvent.id,
            sourceContent: previewEvent.content,
            tags: previewEvent.tags,
        }));
    });
    function withMetadata(model: PostContentRenderModel) {
        return model.metadata ? { ...model, metadata: model.metadata } : null;
    }
    let rawPreviewContent = $derived.by(() => {
        if (metadataModel) return metadataModel.metadata.about;
        if (!previewEvent || isComposerInteractionKind(previewEvent.kind)) return "";
        const content = resolveEventContentBody(previewEvent.content, previewEvent.tags);
        // A resolved target shows its quotes as cards, so their URIs leave the text.
        return previewEvent === target?.event
            ? stripPostHistoryInlineQuoteUrisForDisplay({ content, tags: previewEvent.tags })
            : content;
    });
    let collapsedContent = $derived(
        limitComposerTargetCollapsedContent(rawPreviewContent),
    );
    // A public key has no event, so its card is identified by the key.
    let previewKey = $derived(previewEvent?.id ?? profileTarget?.pubkey ?? "");
    const relatedPreviewCollapse = createRelatedPreviewCollapseRegistry();
    let mainPreviewCollapsePosts = $derived.by(() =>
        previewKey && rawPreviewContent
            ? [
                  {
                      eventId: previewKey,
                      content: collapsedContent.content,
                      forceCollapsible:
                          collapsedContent.exceedsRenderLimit,
                  },
              ]
            : [],
    );
    const previewCollapse = usePostHistoryPreviewCollapse<{
        eventId: string;
        content: string;
        forceCollapsible?: boolean;
    }>({
        getShow: () => show,
        getPosts: () => [
            ...mainPreviewCollapsePosts,
            ...Object.values(relatedPreviewCollapse.entries),
        ],
        getContainer: () => targetPreviewElement,
        getScrollContainer: () => targetPreviewElement?.closest<HTMLElement>(".dialog-content") ?? null,
    });
    setRelatedPreviewCollapseContext({
        ...previewCollapse,
        registerPreview: relatedPreviewCollapse.registerPreview,
        unregisterPreview: relatedPreviewCollapse.unregisterPreview,
    });
    const reactionProfileSyncCoordinator = createPostHistoryProfileSyncCoordinator({
        getShow: () => show,
        getRxNostr: () => rxNostr,
    });
    let reactionTargets = $derived.by(() => {
        const targets = target && isReactionTargetKind(target.event.kind)
            ? [{ eventId: target.event.id, relayHints: [...target.relayHints], overflowRelayHints: targetOverflowRelayHints,
                targetAuthorPubkey: target.event.pubkey, targetKind: target.event.kind }] : [];
        if (relatedPreview?.status === 'resolved' && relatedPreview.event && isReactionTargetKind(relatedPreview.event.kind)) {
            targets.push({ eventId: relatedPreview.event.id, relayHints: [...relatedPreview.relayHints], overflowRelayHints: [],
                targetAuthorPubkey: relatedPreview.event.pubkey, targetKind: relatedPreview.event.kind });
        }
        return targets;
    });
    // Received zaps on the owner's own target or related post.
    const zapReadModels = usePostHistoryZapReadModels({
        getShow: () => show,
        getOwnerPubkey: () => pubkeyHex,
        getTargets: () => [targetPost, relatedZapTargetPost].filter((post): post is PostHistoryRecord => !!post),
        getRxNostr: () => rxNostr,
    });
    const relatedReactions = usePostHistoryRelatedReactions({
        getShow: () => show,
        getPubkeyHex: () => pubkeyHex,
        getRxNostr: () => rxNostr,
        getRelayConfig: () => relayConfig,
        getTargets: () => reactionTargets,
        profileSync: reactionProfileSyncCoordinator,
        source: "composer-target-display",
        readOlderPages: true,
    });
    setReactionActorProfileContext(relatedReactions.requestReactorProfile);
    let targetReactionReadModel = $derived.by(() =>
        target && isReactionTargetKind(target.event.kind)
            ? relatedReactions.getReadModel(target.event.id)
            : null,
    );
    // The target reaction itself, shown in place of the generic heart label.
    let targetOwnReaction = $derived.by(() => {
        if (target?.event.kind !== 7) return null;
        const { event } = target;
        return buildPostHistoryReactionReadModel([{ kind: 7, content: event.content, tags: event.tags,
            eventId: event.id, authorPubkey: event.pubkey, createdAt: event.created_at }]).groups[0] ?? null;
    });
    function targetReactionEmojiSlotStyle(url: string): string {
        const ratio = emojiState.emojiImageMetaByUrl[url]?.aspectRatio;
        const width = typeof ratio === "number" && Number.isFinite(ratio) && ratio > 0 ? 22 * ratio : 22;
        return `width:${width}px;height:22px;`;
    }
    let isTargetReactionsExpanded = $derived(
        !!target && expandedReactionEventId === target.event.id,
    );
    let previousReactionTargetId: string | null = null;
    $effect(() => {
        const eventId = show && target
            && isReactionTargetKind(target.event.kind)
            ? target.event.id
            : null;
        if (eventId === previousReactionTargetId) return;
        previousReactionTargetId = eventId;
        expandedReactionEventId = null;
        reactionProfileSyncCoordinator.reset();
    });

    function toggleTargetReactions(): void {
        if (!target || !targetReactionReadModel?.totalCount) return;
        expandedReactionEventId = isTargetReactionsExpanded
            ? null
            : target.event.id;
    }

    function getTargetReactionsActionLabel(count: number): string {
        return isTargetReactionsExpanded
            ? $_("postHistory.hideReactions")
            : $_("postHistory.showReactionsWithCount", { values: { count } });
    }
    const previewCollapseAction = previewCollapse.previewRef;
    let previewCollapsePost = $derived(mainPreviewCollapsePosts[0]);
    let isPreviewExpanded = $derived(
        previewCollapsePost
            ? previewCollapse.isPostExpanded(previewCollapsePost)
            : false,
    );
    let displayedContent = $derived(
        isPreviewExpanded
            ? rawPreviewContent
            : collapsedContent.content,
    );
    let sourcePreviewRenderModel = $derived.by(() =>
        previewEvent && isComposerInteractionKind(previewEvent.kind)
            ? buildComposerInteractionRenderModel(previewEvent)
            : metadataModel
            ? metadataModel
            : buildPostContentRenderModel({
                  sourceContent: rawPreviewContent,
                  kind: previewEvent?.kind,
                  tags: previewEvent?.tags ?? [],
                  eventId: previewEvent?.id,
              }),
    );
    let previewRenderModel = $derived.by(() => {
        if (metadataModel || displayedContent === rawPreviewContent) {
            return sourcePreviewRenderModel;
        }

        return buildPostContentRenderModel({
            sourceContent: rawPreviewContent,
            kind: previewEvent?.kind,
            eventId: previewEvent?.id,
            displayContent: sourcePreviewRenderModel.hasRenderableText
                ? displayedContent
                : "",
            tags: previewEvent?.tags ?? [],
            media: sourcePreviewRenderModel.media,
        });
    });
    let dialogEmojiUrls = $derived.by(() => {
        const urls = new Set(previewRenderModel.previewContent.emojiUrls);
        for (const url of relatedRenderModel?.previewContent.emojiUrls ?? []) urls.add(url);
        for (const url of targetQuotes.getEmojiUrls()) urls.add(url);
        if (expandedReactionEventId) {
            for (const group of relatedReactions.getReadModel(expandedReactionEventId)?.groups ?? []) {
                if (group.emojiUrl) urls.add(group.emojiUrl);
            }
        }
        return [...urls];
    });
    let hasCollapsiblePreviewText = $derived(
        sourcePreviewRenderModel.hasRenderableText,
    );
    let shouldCollapsePreviewText = $derived(
        !!previewCollapsePost &&
            hasCollapsiblePreviewText &&
            previewCollapse.shouldCollapsePost(previewCollapsePost),
    );
    let previewContentId = $derived(
        previewKey ? `composer-target-preview-content-${previewKey}` : "",
    );
    let channelAbout = $derived.by(() => {
        const about = target?.channelContext?.about;
        if (!about) return "";
        return truncateComposerTargetPreview(
            sanitizePlainText(about),
            COMPOSER_TARGET_CHANNEL_ABOUT_PREVIEW_LENGTH,
        );
    });
    let channelDisplayName = $derived.by(() => {
        const context = target?.channelContext;
        if (!context) return "";
        return (
            context.name?.trim() ||
            `ID: ${shortenMiddle(context.eventId, 12, 8)}`
        );
    });
    let channelCreatorDisplay = $derived.by(() => {
        const pubkey = target?.channelCreatorPubkey;
        if (!pubkey) return "";
        return (
            target?.channelCreatorProfile?.displayName?.trim() ||
            target?.channelCreatorProfile?.name?.trim() ||
            formatShortNpub(pubkey)
        );
    });
    let statusText = $derived(resolveStatusText());
    let canRetry = $derived(
        errorReason === "not-found" ||
            errorReason === "timeout" ||
            errorReason === "network" ||
            errorReason === "channel-unavailable" ||
            errorReason === "nostr-not-ready",
    );
    let isLoading = $derived(
        phase === "debouncing" ||
            phase === "event-loading" ||
            phase === "channel-loading" ||
            phase === "profile-loading",
    );
    const emojiState = usePostContentEmojiState({
        getShow: () => show && dialogEmojiUrls.length > 0,
        getEmojiUrls: () => dialogEmojiUrls,
        onStateChanged: () => previewCollapse.remeasure(),
    });

    function clearAsyncWork(): void {
        if (debounceId !== undefined) {
            clearTimeout(debounceId);
            debounceId = undefined;
        }
        activeTask?.cancel();
        activeTask = null;
        deletionCheckTask?.cancel();
        deletionCheckTask = null;
    }

    function hideBroadcastFloatingMessage(): void {
        if (broadcastFloatingMessageTimeout !== undefined) {
            clearTimeout(broadcastFloatingMessageTimeout);
            broadcastFloatingMessageTimeout = undefined;
        }
        showBroadcastFloatingMessage = false;
        lastBroadcastPointerPosition = undefined;
    }

    function resetTargetActionUiState(): void {
        repostResolver?.reset();
        repostResolver = undefined;
        repostGeneration++;
        repostResult = null;
        postActionUi.reset();
        copyNevent.resetState();
        rawJsonDialogOpen = false;
        selectedRawEvent = null;
        broadcastRequestState = undefined;
        deleteRequestState = undefined;
        hideBroadcastFloatingMessage();
    }

    function resetState(): void {
        generation += 1;
        hideLinkMessage();
        clearAsyncWork();
        inputValue = "";
        phase = "empty";
        errorReason = null;
        target = null;
        profileTarget = null;
        partialEvent = null;
        partialAuthorProfile = null;
        retryRevision = 0;
        expandedReactionEventId = null;
        reactionProfileSyncCoordinator.reset();
        resetTargetActionUiState();
        emojiState.resetState();
        fullscreenMediaItems = [];
        fullscreenIndex = -1;
        showImageFullscreen = false;
        fullscreenFocusOrigin = null;
    }

    function resolveStatusText(): string {
        if (phase === "parsing") return $_("composerTarget.parsing");
        if (phase === "debouncing" || phase === "event-loading") {
            return $_("composerTarget.checking");
        }
        if (phase === "channel-loading") {
            return $_("composerTarget.channelLoading");
        }
        if (phase === "profile-loading") {
            return $_("composerTarget.profileLoading");
        }
        if (!errorReason) return "";
        if (errorReason === "unsupported")
            return $_("composerTarget.unsupportedFormat");
        if (errorReason === "secret-key") return $_("composerTarget.secretKey");
        if (errorReason === "invalid")
            return $_("composerTarget.invalidFormat");
        if (errorReason === "not-found") return $_("composerTarget.notFound");
        if (errorReason === "timeout") return $_("composerTarget.timeout");
        if (errorReason === "mismatch") return $_("composerTarget.mismatch");
        if (errorReason === "deleted") return $_("composerTarget.deleted");
        if (errorReason === "channel-unavailable") {
            return $_("composerTarget.channelUnavailable");
        }
        return $_("composerTarget.fetchFailed");
    }

    async function runResolve(
        pointer: ComposerTargetPointer,
        runGeneration: number,
    ): Promise<void> {
        if (!rxNostr) {
            if (generation === runGeneration) {
                phase = "error";
                errorReason = "nostr-not-ready";
            }
            return;
        }

        activeTask = resolver.resolve({
            pointer,
            rxNostr,
            relayConfig,
            profileService,
            onPhase: (nextPhase) => {
                if (generation === runGeneration) phase = nextPhase;
            },
        });
        const result = await activeTask.promise;
        if (generation !== runGeneration || result.status === "cancelled")
            return;
        activeTask = null;

        if (result.status === "resolved") {
            targetOverflowRelayHints = pointer.overflowRelayHints ?? [];
            target = result.target;
            // The event may be an old version of the profile: also look for the latest one.
            if (result.target.event.kind === 0) {
                profileTarget = { pubkey: result.target.event.pubkey, relayHints: result.target.relayHints };
            }
            partialEvent = null;
            partialAuthorProfile = null;
            phase = "ready";
            errorReason = null;
            void watchDeletion(result.target, runGeneration);
            return;
        }

        target = result.target ?? null;
        partialEvent = target ? null : result.event ?? null;
        partialAuthorProfile = target ? null : result.authorProfile ?? null;
        phase = "error";
        errorReason = result.reason;
        if (result.target) void watchDeletion(result.target, runGeneration);
    }

    /** The target is shown at once; relays may still report that its author deleted it. */
    async function watchDeletion(
        resolvedTarget: ComposerResolvedTarget,
        runGeneration: number,
    ): Promise<void> {
        if (!rxNostr) return;
        const task = deletionChecker.check({
            event: resolvedTarget.event,
            relayHints: resolvedTarget.relayHints,
            rxNostr,
            relayConfig,
        });
        deletionCheckTask = task;
        const deleted = await task.promise;
        if (deletionCheckTask !== task || generation !== runGeneration) return;
        deletionCheckTask = null;
        if (!deleted) return;
        resetTargetActionUiState();
        target = null;
        // The public key itself can still be mentioned.
        if (profileTarget) return;
        phase = "error";
        errorReason = "deleted";
    }

    function handleRetry(): void {
        retryRevision += 1;
    }

    function handleApplyMention(): void {
        if (mentionTarget && canApplyMention && onApplyMention?.({ ...mentionTarget, label: mentionLabel })) {
            handleClose();
        }
    }

    async function handleApply(action: ComposerTargetAction): Promise<boolean> {
        if (readOnly || !target) return false;
        const startedTarget = target;
        const startedGeneration = generation;
        const applied = await onApply(action, {
            source: "manual",
            kind: target.event.kind,
            eventId: target.event.id,
            relayHints: [...(target.fetchedRelayUrl ? [target.fetchedRelayUrl] : []), ...target.relayHints],
            authorPubkey: target.event.pubkey,
            event: target.event,
            channelQuery: target.channelQuery,
            isCurrent: () => show && generation === startedGeneration && target === startedTarget,
        });
        if (applied && show && target === startedTarget && generation === startedGeneration) handleClose();
        return applied;
    }

    /** Apply an action to the event a repost/reaction target points to. */
    async function handleRelatedApply(action: "reply" | "quote" | "reaction", post: PostHistoryRecord): Promise<boolean> {
        if (readOnly) return false;
        const startedGeneration = generation;
        const startedTarget = target;
        const applied = await onApply(action, {
            ...buildPostHistoryComposerEventTarget(post), source: 'manual',
            relayHints: [...(post.fetchedRelays ?? []), ...post.acceptedRelays, ...post.relayHints],
            isCurrent: () => show && generation === startedGeneration && target === startedTarget,
        });
        if (applied && show && generation === startedGeneration && target === startedTarget) handleClose();
        return applied;
    }

    $effect(() => {
        const saved = inboundInteractionSave;
        if (show && saved?.revision) void relatedReactions.refreshCachedReactions(saved.parentEventIds).catch(() => undefined);
    });

    function buildTargetPostHistoryRecord(
        resolvedTarget: ComposerResolvedTarget,
    ): PostHistoryRecord {
        const event = resolvedTarget.event;
        const now = Date.now();
        const channelRelayHints =
            event.kind === 42 &&
            resolvedTarget.channelContext?.channelRelays?.length
                ? [...resolvedTarget.channelContext.channelRelays]
                : undefined;

        return {
            id: event.id,
            eventId: event.id,
            pubkeyHex: event.pubkey,
            kind: event.kind,
            content: event.content,
            tags: event.tags.map((tag) => [...tag]),
            createdAt: event.created_at,
            postedAt: event.created_at * 1000,
            relayHints: [...resolvedTarget.relayHints],
            acceptedRelays: [],
            ...(resolvedTarget.fetchedRelayUrl ? { fetchedRelays: [resolvedTarget.fetchedRelayUrl] } : {}),
            media: [],
            rawEvent: event,
            ...(channelRelayHints ? { channelRelayHints } : {}),
            updatedAt: now,
            schemaVersion: 1,
        };
    }

    function setTargetMenuOpen(eventId: string, open: boolean): void {
        if (open) postActionUi.closeAllPostItemMenus();
        postActionUi.setPostMenuOpen(eventId, open);
    }

    function openInExternalClient(post: PostHistoryRecord): void {
        const url = buildPostHistoryExternalClientUrl(post, externalClientPreference, writeRelaysStore.value);
        if (url) window.open(url, "_blank", "noopener,noreferrer");
    }

    /** The target or the event it points at; both have a menu. */
    function isShownEvent(eventId: string): boolean {
        return target?.event.id === eventId || replacedProfileEventIds.has(eventId) || relatedPreview?.event?.id === eventId;
    }

    function openRawJson(rawEvent: unknown): void {
        postActionUi.closeAllPostItemMenus();
        selectedRawEvent = rawEvent;
        rawJsonDialogOpen = true;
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

        const targetElement = event.currentTarget;
        const rect =
            targetElement instanceof HTMLElement
                ? targetElement.getBoundingClientRect()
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
        hideBroadcastFloatingMessage();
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

    async function handleBroadcastPost(
        post: PostHistoryRecord,
        event: Event,
    ): Promise<void> {
        if (broadcastRequestState === "sending") return;

        const startedGeneration = generation;
        const startedEventId = post.eventId;
        const messagePosition = getBroadcastFloatingMessagePosition(post, event);
        broadcastRequestState = "sending";
        const result = await postBroadcastService.broadcast({ post, rxNostr });
        if (generation !== startedGeneration) return;

        // The target and the event it points at share this state, so it ends even
        // when the related event was found deleted while sending.
        broadcastRequestState = undefined;
        if (!isShownEvent(startedEventId)) return;
        showBroadcastResultMessage(messagePosition, result);
    }

    function openDeleteConfirm(post: PostHistoryRecord): void {
        if (!canRequestPostDeletion(post, pubkeyHex)) return;
        postActionUi.openDeleteConfirm(post);
    }

    function handleDeleteCancel(): void {
        postActionUi.cancelDeleteConfirm();
    }

    async function handleDeleteConfirm(): Promise<void> {
        const post = postActionUi.deleteTargetPost;
        if (!post || deleteRequestState === "sending") return;

        const startedGeneration = generation;
        const startedEventId = post.eventId;
        deleteRequestState = "sending";
        const result: DeletionRequestResult = await postDeletionService
            .requestDeletion({
                post,
                rxNostr,
            })
            .catch(() => ({ success: false, error: "deletion_failed" }));
        if (generation !== startedGeneration) return;

        postActionUi.setDeleteConfirmOpen(false);
        if (!isShownEvent(startedEventId)) {
            deleteRequestState = undefined;
            return;
        }
        if (result.success) {
            deleteRequestState = undefined;
            // Deleting the event a target points at leaves the target usable.
            if (target?.event.id === startedEventId) handleClose();
            else relatedPreviewController.retry();
            return;
        }

        deleteRequestState = "failed";
    }

    function handleClose(): void {
        resetState();
        onClose();
    }

    function handleClearInput(): void {
        if (inputValue.trim().length === 0) {
            return;
        }
        inputValue = "";
        inputElement?.focus({ preventScroll: true });
    }

    function hideLinkMessage(): void {
        clearTimeout(linkMessageTimeout);
        linkMessageKey = null;
    }

    function showLinkMessage(key: NonNullable<typeof linkMessageKey>): void {
        hideLinkMessage();
        if (!show) return;
        linkMessageKey = key;
        linkMessageTimeout = setTimeout(hideLinkMessage, 1800);
    }

    async function handleCopyTargetUrl(): Promise<void> {
        if (!targetUrl) return;
        const copied = await tryCopyToClipboard(targetUrl, "URL", navigator, window);
        showLinkMessage(copied ? "common.copySuccess" : "postHistory.copyFailed");
    }

    /** The share sheet reports its own success, so only a failure is shown. */
    async function handleShareTargetUrl(): Promise<void> {
        if (!targetUrl) return;
        if (!(await shareUrl(targetUrl))) showLinkMessage("composerTarget.shareFailed");
    }

    function handleOpenAutoFocus(event: Event): void {
        event.preventDefault();
        inputElement?.focus({ preventScroll: true });
    }

    function isFullscreenViewerTarget(target: EventTarget | null): boolean {
        return (
            target instanceof Element &&
            target.closest(".ehagaki-pswp") !== null
        );
    }

    function handleDialogInteractOutside(event: PointerEvent, target: EventTarget | null): void {
        if (isFullscreenViewerTarget(target)) {
            event.preventDefault();
        }
    }

    function handleDialogEscapeKeydown(event: KeyboardEvent): void {
        if (showImageFullscreen) {
            event.preventDefault();
        }
    }

    function handleImageOpen(params: {
        index: number;
        mediaList: FullscreenMediaItem[];
        focusOrigin: HTMLElement | null;
    }): void {
        fullscreenMediaItems = params.mediaList;
        fullscreenIndex = params.index;
        fullscreenFocusOrigin = params.focusOrigin;
        showImageFullscreen = true;
    }

    function handleFullscreenClose(): void {
        showImageFullscreen = false;
        fullscreenMediaItems = [];
        fullscreenIndex = -1;
        fullscreenFocusOrigin = null;
    }

    function handleFullscreenNavigate(index: number): void {
        fullscreenIndex = index;
    }

    $effect(() => {
        const seed = initialInput;
        if (show) untrack(() => inputValue = seed);
    });

    $effect(() => {
        if (!show) {
            resetState();
        }
    });

    $effect(() => {
        if (!show) return;
        const rawInput = inputValue;
        retryRevision;
        const runGeneration = ++generation;
        replacedProfileEventIds.clear();
        clearAsyncWork();
        resetTargetActionUiState();
        target = null;
        targetOverflowRelayHints = [];
        profileTarget = null;
        partialEvent = null;
        partialAuthorProfile = null;
        errorReason = null;
        phase = "parsing";
        const parsed = parseComposerTargetInput(rawInput);

        if (parsed.status === "empty") {
            phase = "empty";
            return;
        }
        if (parsed.status === "unsupported") {
            phase = "error";
            errorReason = "unsupported";
            return;
        }
        if (parsed.status === "profile") {
            if (!onApplyMention) {
                phase = "error";
                errorReason = "unsupported";
                return;
            }
            profileTarget = parsed.profile;
            phase = "ready";
            return;
        }
        if (parsed.status === "secret-key") {
            phase = "error";
            errorReason = "secret-key";
            return;
        }
        if (parsed.status === "invalid") {
            phase = "error";
            errorReason = "invalid";
            return;
        }

        const pointer = parsed.pointer;
        phase = "debouncing";
        debounceId = setTimeout(() => {
            debounceId = undefined;
            void runResolve(pointer, runGeneration);
        }, 250);

        return () => {
            if (debounceId !== undefined) {
                clearTimeout(debounceId);
                debounceId = undefined;
            }
        };
    });

    // A public key gets the actions of its kind 0 event once that event is found.
    // Without it, the card and the mention stay available.
    $effect(() => {
        const eventId = profileCard.sourceEventId;
        const runtime = rxNostr;
        if (!show || !profileTarget || !eventId || !runtime) return;
        if (untrack(() => target?.event.id === eventId)) return;
        const { pubkey, relayHints } = profileTarget;
        const runGeneration = generation;
        const task = untrack(() => resolver.resolve({
            pointer: {
                format: "nevent", eventId, authorHint: pubkey, kindHint: 0,
                relayHints: [...(profileCard.sourceRelay ? [profileCard.sourceRelay] : []), ...relayHints],
            },
            rxNostr: runtime, relayConfig, profileService,
        }));
        profileEventLoading = true;
        void task.promise.catch(() => null).then((result) => {
            if (generation !== runGeneration || result?.status === "cancelled") return;
            profileEventLoading = false;
            if (result?.status !== "resolved") return;
            if (target && target.event.created_at >= result.target.event.created_at) return;
            if (target) replacedProfileEventIds.add(target.event.id);
            target = result.target;
            void watchDeletion(result.target, runGeneration);
        });
        return () => {
            task.cancel();
            profileEventLoading = false;
        };
    });

    onDestroy(() => {
        generation += 1;
        clearAsyncWork();
        hideBroadcastFloatingMessage();
        hideLinkMessage();
        copyNevent.resetState();
        reactionProfileSyncCoordinator.dispose();
    });
</script>

{#snippet mainTargetMenu(post: PostHistoryRecord)}
    {@const isMainTarget = post.eventId === targetPost?.eventId}
    {#if isMainTarget || (!!post.eventId && post.eventId === relatedPreview?.event?.id)}
        {@const actionsLabel = $_("common.showActions")}
        <PostHistoryActionMenu
            open={postActionUi.isPostMenuOpen(
                post.eventId,
            )}
            onOpenChange={(open) =>
                setTargetMenuOpen(post.eventId, open)}
            triggerAriaLabel={actionsLabel}
            tooltipContent={actionsLabel}
            enableTooltip={true}
            timestamp={formatPostedAtExact(
                post.postedAt,
                $locale,
            )}
        >
            {#snippet items()}
                <PostHistoryRecordActionItems
                    order="standard"
                    kind={post.kind}
                    copyFailed={copyNevent.copyState[post.eventId] === "failed"}
                    showBroadcast={!readOnly && resolveBroadcastEvent(post) !== null}
                    broadcastSending={broadcastRequestState === "sending"}
                    showDelete={!readOnly && canRequestPostDeletion(post, pubkeyHex)}
                    showDeleteSeparator={true}
                    deletionSending={deleteRequestState === "sending"}
                    onCopyPointerDown={(event) => copyNevent.captureCopyPointerPosition(post, event)}
                    onCopyNevent={(event) => void copyNevent.handleCopyNevent(post, event)}
                    externalClientLabel={externalClientName
                        ? $_("postHistory.openInExternalClient", { values: { client: externalClientName } })
                        : $_("postHistory.openInExternalClientFallback")}
                    onOpenExternalClient={() => openInExternalClient(post)}
                    onShowRawJson={() => openRawJson(post.rawEvent)}
                    onRepost={!readOnly && onRepostPost && isRepostTargetKind(post.kind)
                        ? () => void handleRepost(post)
                        : undefined}
                    {repostPending}
                    onBroadcastPointerDown={(event) => captureBroadcastPointerPosition(post, event)}
                    onBroadcastPost={(event) => void handleBroadcastPost(post, event)}
                    onOpenDeleteConfirm={() => openDeleteConfirm(post)}
                />
            {/snippet}
        </PostHistoryActionMenu>
    {/if}
{/snippet}

{#snippet relatedTargetMenu(post: PostHistoryRecord, _menuKey: string)}{@render mainTargetMenu(post)}{/snippet}
{#snippet reactionCount(post: PostHistoryRecord)}
    {@const model = relatedReactions.getReadModel(post.eventId)}
    {#if model && model.totalCount > 0}
        <PostHistoryReactionActionButton count={model.totalCount} expanded={expandedReactionEventId === post.eventId}
            ariaLabel={expandedReactionEventId === post.eventId ? $_('postHistory.hideReactions') : $_('postHistory.showReactionsWithCount', { values: { count: model.totalCount } })}
            onToggle={() => expandedReactionEventId = expandedReactionEventId === post.eventId ? null : post.eventId} />
    {/if}
{/snippet}
{#snippet reactionDetails(post: PostHistoryRecord)}
    {@const model = relatedReactions.getReadModel(post.eventId)}
    {#if model && model.totalCount > 0 && expandedReactionEventId === post.eventId}
        <PostHistoryReactionDetails readModel={model} emojiLoadStateByUrl={emojiState.emojiLoadStateByUrl}
            emojiImageMetaByUrl={emojiState.emojiImageMetaByUrl} showSingleCount />
    {/if}
{/snippet}
{#snippet zapTotal(post: PostHistoryRecord)}
    {@const model = zapReadModels.getReadModel(post.eventId)}
    {#if model}
        <PostHistoryZapTotalButton totalMsat={model.totalMsat} count={model.count} expanded={expandedZapEventId === post.eventId}
            onToggle={() => expandedZapEventId = expandedZapEventId === post.eventId ? null : post.eventId} />
    {/if}
{/snippet}
{#snippet zapDetails(post: PostHistoryRecord)}
    {@const model = zapReadModels.getReadModel(post.eventId)}
    {#if model && expandedZapEventId === post.eventId}
        <PostHistoryZapDetails readModel={model} {rxNostr} />
    {/if}
{/snippet}
{#snippet channelPostAction()}
    <MetadataPrimaryActionButton type="channel" onClick={() => handleApply("channel")} />
{/snippet}
{#snippet mentionAction()}
    <MetadataPrimaryActionButton type="mention" disabled={!canApplyMention} onClick={handleApplyMention} />
{/snippet}
<!-- The cells of PostHistoryPostActions with only the mention, so it stays in place when the other actions appear. -->
{#snippet mentionOnlyActions()}
    <div class="post-preview-action-buttons-group">
        <div class="post-preview-action-cell post-preview-reply-action-cell">
            <div class="post-preview-reply-button-slot">{@render mentionAction()}</div>
        </div>
        <div class="post-preview-action-cell post-preview-quote-action-cell"></div>
        <div class="post-preview-action-cell post-preview-reaction-action-cell">
            <span class="reaction-compose-button" hidden></span>
        </div>
        {#if zapPost}<div class="post-preview-action-cell post-preview-zap-action-cell"></div>{/if}
    </div>
{/snippet}
{#snippet interactionFooter(leading?: Snippet, wideLeading = false)}
    {#if targetPost}
        <PostHistoryPreviewFooter formattedDate={formatPostedAtCompact(targetPost.postedAt)} {leading} {wideLeading}>
            {#snippet actions()}
                <PostHistoryPostActions post={targetPost} onReactionPost={readOnly ? undefined : () => handleApply('reaction')} onZapPost={zapPost}
                    zapExtras={zapReadModels.getReadModel(targetPost.eventId) ? zapTotal : undefined}
                    onReplyPost={!readOnly && targetActions.includes('reply') ? () => handleApply('reply') : undefined}
                    onQuotePost={!readOnly && targetActions.includes('quote') ? () => { void handleApply('quote'); } : undefined}>
                    {#snippet reactionExtras()}{@render reactionCount(targetPost)}{/snippet}
                </PostHistoryPostActions>
            {/snippet}
            {#snippet trailing()}{@render mainTargetMenu(targetPost)}{/snippet}
        </PostHistoryPreviewFooter>
        {@render reactionDetails(targetPost)}
        {@render zapDetails(targetPost)}
    {/if}
{/snippet}

<DialogWrapper
    open={show}
    onOpenChange={(open) => !open && handleClose()}
    title={$_("composerTarget.title")}
    description={$_("composerTarget.description")}
    contentClass="composer-target-dialog"
    footerVariant="close-button"
    onOpenAutoFocus={handleOpenAutoFocus}
    onInteractOutside={handleDialogInteractOutside}
    onEscapeKeydown={handleDialogEscapeKeydown}
>
    <div class="composer-target-content">
        <div class="target-heading">
            <h2>{$_("composerTarget.title")}</h2>
            <div class="target-heading-menu" bind:this={targetMenuElement}>
                <PostHistoryActionMenu
                    triggerAriaLabel={$_("composerTarget.openMenu")}
                    triggerClassName="post-history-heading-menu-trigger"
                    align="end"
                    restoreFocusOnClose={true}
                >
                    {#snippet items()}
                        <DropdownMenu.Item
                            class="menu-action-button"
                            disabled={!targetUrl}
                            onSelect={() => void handleCopyTargetUrl()}
                        >
                            <div class="target-link-copy-icon svg-icon" aria-hidden="true"></div>
                            <span>{$_("composerTarget.copyLink")}</span>
                        </DropdownMenu.Item>
                        {#if canShareUrl(targetUrl ?? resolveAppPageUrl())}
                            <DropdownMenu.Item
                                class="menu-action-button"
                                disabled={!targetUrl}
                                onSelect={() => void handleShareTargetUrl()}
                            >
                                <div class="target-link-share-icon svg-icon" aria-hidden="true"></div>
                                <span>{$_("composerTarget.shareLink")}</span>
                            </DropdownMenu.Item>
                        {/if}
                    {/snippet}
                </PostHistoryActionMenu>
            </div>
        </div>
        <label class="target-input-label" for="composer-target-input">
            {$_("composerTarget.inputLabel")}
        </label>
        <div class="composer-target-input-shell">
            <input
                id="composer-target-input"
                bind:this={inputElement}
                bind:value={inputValue}
                type="text"
                inputmode="text"
                autocomplete="off"
                spellcheck="false"
                placeholder={$_("composerTarget.placeholder")}
            />
            {#if inputValue.trim().length > 0}
                <Button
                    type="button"
                    className="composer-target-clear-button"
                    variant="default"
                    shape="square"
                    contentLayout="icon"
                    ariaLabel={$_("composerTarget.clearInput")}
                    onClick={handleClearInput}
                    onmousedown={preventKeyboardFocusChange}
                    ontouchstart={preventKeyboardFocusChange}
                >
                    <div
                        class="clear-input-icon svg-icon"
                        aria-hidden="true"
                    ></div>
                </Button>
            {/if}
        </div>

        {#if profileTarget && !previewEvent}
            <section bind:this={targetPreviewElement} class="target-preview" aria-label={$_("composerTarget.preview")}>
                <div class="target-preview-body profile-only">
                    {@render targetContentPreview()}
                    {#if profileCard.loading || profileEventLoading}
                        <p class="profile-loading" role="status">{$_("composerTarget.profileLoading")}</p>
                    {/if}
                </div>
                {#if !readOnly}
                    <PostHistoryPreviewFooter formattedDate="" actions={mentionOnlyActions} />
                {/if}
            </section>
        {/if}

        {#if statusText}
            <div
                class="target-status"
                class:error={phase === "error"}
                aria-live="polite"
            >
                {#if isLoading}
                    <LoadingPlaceholder
                        showLoader={true}
                        text={statusText}
                        customClass="composer-target-loading"
                    />
                {:else}
                    <p>{statusText}</p>
                {/if}
                {#if canRetry}
                    <Button onClick={handleRetry}>
                        {$_("postHistory.contextRetry")}
                    </Button>
                {/if}
            </div>
        {/if}

        {#snippet channelPreview()}
            <div class="channel-preview">
                {#if target?.channelContext?.picture}
                    <ChannelPicture
                        eventId={target.channelContext.eventId}
                        pictureUrl={target.channelContext.picture}
                        cacheEligible={target.channelPictureCacheEligible}
                        alt=""
                        className="channel-picture"
                    />
                {/if}
                <div class="channel-text">
                    <strong class="channel-name" title={channelDisplayName}>{channelDisplayName}</strong>
                    {#if channelAbout}<p>{channelAbout}</p>{/if}
                    {#if channelCreatorDisplay}
                        <span class="channel-creator" title={channelCreatorDisplay}>
                            {$_("composerTarget.creator")}: {channelCreatorDisplay}
                        </span>
                    {/if}
                    {#if target?.channelContext?.channelRelays?.length}
                        <span class="channel-relays">
                            {target.channelContext.channelRelays.join("\n")}
                        </span>
                    {/if}
                </div>
            </div>
        {/snippet}

        {#snippet quoteCards(sourceEventId: string)}
            <QuotePreviewList previews={targetQuotes.getQuotePreviews(sourceEventId)}
                getModel={targetQuotes.getModel}
                getNestedPreviews={targetQuotes.getNestedQuotePreviews}
                getNestedModel={targetQuotes.getNestedModel}
                getSensitiveBodyLoader={getQuoteSensitiveBodyLoader}
                emojiLoadStateByUrl={emojiState.emojiLoadStateByUrl}
                emojiImageMetaByUrl={emojiState.emojiImageMetaByUrl}
                onImageOpen={(params) => handleImageOpen({ ...params,
                    focusOrigin: document.activeElement instanceof HTMLElement ? document.activeElement : null })}
                onRetry={targetQuotes.retryQuotePreview} />
        {/snippet}

        {#snippet relatedTargetQuotes(relatedTarget: PostHistoryRecord)}
            {@render quoteCards(relatedTarget.eventId)}
        {/snippet}

        {#snippet relatedEventQuoteCards()}
            {#if relatedPreview?.event}{@render quoteCards(relatedPreview.event.id)}{/if}
        {/snippet}

        {#snippet targetQuoteCards()}
            {#if target}{@render quoteCards(target.event.id)}{/if}
        {/snippet}

        {#snippet targetContentPreview(footer?: Snippet)}
                <PostContentPreview
                model={previewRenderModel}
                loadSensitiveBody={previewEvent ? createSensitivePayloadBodyLoader({
                    ownerPubkey: pubkeyHex,
                    structure: previewEvent,
                    relayHints: target?.relayHints,
                    rxNostr,
                    relayConfig,
                }) : undefined}
                contentWarningEventId={previewKey}
                density="dialog"
                emojiLoadStateByUrl={emojiState.emojiLoadStateByUrl}
                emojiImageMetaByUrl={emojiState.emojiImageMetaByUrl}
                {previewContentId}
                contentClass="event-content"
                collapsedContentClass="event-content-collapsed"
                renderWhenEmpty={shouldCollapsePreviewText}
                isTextCollapsed={previewRenderModel.hasRenderableText &&
                    !isPreviewExpanded &&
                    shouldCollapsePreviewText}
                {previewCollapseAction}
                previewCollapseEventId={previewKey}
                onImageOpen={handleImageOpen}
                {footer}
                afterContentAndMedia={target && previewEvent === target.event
                    && hasQuoteCards(target.event.id) ? targetQuoteCards : undefined}
            >
                {#snippet betweenContentAndMedia()}
                    {#if previewCollapsePost && shouldCollapsePreviewText}
                        {#if !previewRenderModel.hasRenderableText}
                            <span
                                id={previewContentId}
                                hidden
                                aria-hidden="true"
                            ></span>
                        {/if}
                        <PostPreviewToggleButton
                            expanded={isPreviewExpanded}
                            controls={previewContentId}
                            onToggle={() =>
                                previewCollapse.togglePostExpanded(
                                    previewCollapsePost.eventId,
                                )}
                        />
                    {/if}
                {/snippet}
                </PostContentPreview>
        {/snippet}

        {#snippet interactionAuthor()}
            <span class="interaction-author">
                <ProfileAvatar
                    pubkeyHex={previewEvent?.pubkey ?? ""} displayName={authorProfile?.displayName} name={authorProfile?.name}
                    src={authorProfile?.picture ?? ""}
                    alt=""
                    rootClassName="composer-target-avatar"
                    imageClassName="composer-target-avatar-image"
                    fallbackClassName="composer-target-avatar-fallback"
                    fallbackAriaLabel=""
                />
                <span class="interaction-author-name">{authorDisplay}</span>
            </span>
        {/snippet}

        {#if repostPreview && targetPost}
            <section bind:this={targetPreviewElement} class="composer-target-repost-preview" aria-label={$_("composerTarget.preview")}>
                <PostHistoryRepostPreview post={targetPost}
                    onReactionPost={readOnly ? undefined : post => post.eventId === targetPost?.eventId ? handleApply('reaction') : handleRelatedApply('reaction', post)}
                    onZapPost={zapPost}
                    onReplyPost={readOnly ? undefined : async post => { await (post.eventId === targetPost?.eventId ? handleApply('reply') : handleRelatedApply('reply', post)); }}
                    onQuotePost={readOnly ? undefined : post => { void (post.eventId === targetPost?.eventId ? handleApply('quote') : handleRelatedApply('quote', post)); }}
                    reactionExtras={reactionCount} reactionDetails={reactionDetails} preview={repostPreview}
                    author={interactionAuthor}
                    footerMenu={mainTargetMenu} menu={relatedTargetMenu} channelText={relatedChannelText} model={relatedRenderModel ?? undefined}
                    targetQuotes={repostPreview.event && hasQuoteCards(repostPreview.event.id) ? relatedTargetQuotes : undefined}
                    targetLabel={repostPreview.event && [6, 7, 16].includes(repostPreview.event.kind)
                        ? $_(interactionLabelKey(repostPreview.event.kind)) : null}
                    onRetry={relatedPreviewController.retry}
                    onImageOpen={(params) => handleImageOpen({ ...params,
                        focusOrigin: document.activeElement instanceof HTMLElement ? document.activeElement : null })}
                    emojiLoadStateByUrl={emojiState.emojiLoadStateByUrl}
                    emojiImageMetaByUrl={emojiState.emojiImageMetaByUrl}
                    loadSensitiveBody={repostPreview.event ? createSensitivePayloadBodyLoader({ ownerPubkey: pubkeyHex,
                        structure: repostPreview.event, relayHints: repostPreview.relayHints, rxNostr, relayConfig }) : undefined} />
                {#if deleteRequestState === "failed"}<p class="delete-failed">{$_("postHistory.deleteFailed")}</p>{/if}
            </section>
        {:else if relatedPreview && (target?.event.kind === 7 || target?.event.kind === 9735) && targetPost}
            <section bind:this={targetPreviewElement} class="composer-target-reaction-preview" aria-label={$_("composerTarget.preview")}
                data-reaction-event-id={target.event.kind === 7 ? target.event.id : undefined}
                data-zap-receipt-event-id={target.event.kind === 9735 ? target.event.id : undefined}>
                {#if target.event.kind === 9735}
                    <ZapReceiptSummary event={target.event} {rxNostr} relayHints={target.relayHints} />
                    {@render interactionFooter()}
                {:else}
                    {#snippet reactionLabel()}
                        <div class="composer-target-reaction-label">
                            <div class="composer-target-reaction-title">
                                {@render interactionAuthor()}
                                {#if !targetOwnReaction || isPostHistoryFavoriteReactionContent(targetOwnReaction.content)}
                                    <div class="composer-target-reaction-symbol favorite-icon svg-icon" role="img"
                                        aria-label={$_("composerTarget.reaction")} title={$_("composerTarget.reaction")}></div>
                                {:else if targetOwnReaction.emojiUrl && emojiState.emojiLoadStateByUrl[targetOwnReaction.emojiUrl] !== "failed"}
                                    <span class="composer-target-reaction-emoji-slot" style={targetReactionEmojiSlotStyle(targetOwnReaction.emojiUrl)}
                                        role="img" aria-label={targetOwnReaction.content} title={targetOwnReaction.content}>
                                        {#if emojiState.emojiLoadStateByUrl[targetOwnReaction.emojiUrl] === "ready"}
                                            <img src={targetOwnReaction.emojiUrl} alt="" class="composer-target-reaction-emoji"
                                                draggable="false" decoding="async" />
                                        {/if}
                                    </span>
                                {:else}
                                    <span class="composer-target-reaction-content" title={targetOwnReaction.content}>{targetOwnReaction.content}</span>
                                {/if}
                            </div>
                        </div>
                    {/snippet}
                    {@render interactionFooter(reactionLabel, true)}
                {/if}
                {#if deleteRequestState === "failed"}<p class="delete-failed">{$_("postHistory.deleteFailed")}</p>{/if}
                {#if target.event.kind === 9735 && relatedPreview.status === "unsupported-reference"}
                    <!-- Profile zap: no zapped event to show. -->
                {:else if relatedPreview.status === "resolved" && relatedPreview.event && relatedRenderModel}
                    {@const relatedEvent = relatedPreview.event}
                    {@const relatedPost = repostTargetToPost(relatedEvent, relatedPreview.relayHints)}
                    <PostHistoryRelatedEventCard event={relatedEvent} profile={relatedPreview.profile} relayHints={relatedPreview.relayHints}
                        model={relatedRenderModel}
                        afterContent={hasQuoteCards(relatedEvent.id) ? relatedEventQuoteCards : undefined}
                        onImageOpen={(params) => handleImageOpen({ ...params,
                            focusOrigin: document.activeElement instanceof HTMLElement ? document.activeElement : null })}
                        emojiLoadStateByUrl={emojiState.emojiLoadStateByUrl}
                        emojiImageMetaByUrl={emojiState.emojiImageMetaByUrl}
                        loadSensitiveBody={createSensitivePayloadBodyLoader({ ownerPubkey: pubkeyHex,
                            structure: relatedEvent, relayHints: relatedPreview.relayHints, rxNostr, relayConfig })}>
                        {#snippet topActions()}
                            {#if relatedChannelText}
                                <div class="related-channel-row">
                                    <span>{$_("postHistory.channel")}</span>
                                    <strong>{relatedChannelText}</strong>
                                </div>
                            {:else if [6, 7, 16].includes(relatedEvent.kind)}
                                <p class="related-interaction-label">{$_(interactionLabelKey(relatedEvent.kind))}</p>
                            {/if}
                        {/snippet}
                        {#snippet footerActions()}
                            <PostHistoryPostActions post={relatedPost}
                                zapExtras={zapReadModels.getReadModel(relatedPost.eventId) ? zapTotal : undefined}
                                onReactionPost={readOnly ? undefined : post => handleRelatedApply('reaction', post)}
                                onZapPost={zapPost}
                                onReplyPost={readOnly ? undefined : post => handleRelatedApply('reply', post)}
                                onQuotePost={readOnly ? undefined : post => { void handleRelatedApply('quote', post); }}>
                                {#snippet reactionExtras()}{@render reactionCount(relatedPost)}{/snippet}
                            </PostHistoryPostActions>
                        {/snippet}
                        {#snippet footerMenu()}{@render mainTargetMenu(relatedPost)}{/snippet}
                        {#snippet footerDetails()}{@render reactionDetails(relatedPost)}{@render zapDetails(relatedPost)}{/snippet}
                    </PostHistoryRelatedEventCard>
                {:else if relatedProfileTarget
                    && ["loading", "not-found", "error", "unsupported-reference"].includes(relatedPreview.status)}
                    <ProfileReferenceCard profile={relatedProfileTarget} />
                {:else}
                    <p role="status">{$_(relatedStatusKey)}</p>
                    {#if ["not-found", "error", "invalid-target"].includes(relatedPreview.status)}
                        <Button
                            className="composer-target-related-retry-button"
                            onClick={relatedPreviewController.retry}
                        >
                            {$_("postHistory.contextRetry")}
                        </Button>
                    {/if}
                {/if}
            </section>
        {:else if previewEvent}
            {#snippet targetPreviewFooter()}
                {#if deleteRequestState === "failed" && target}
                    <p class="delete-failed">
                        {$_("postHistory.deleteFailed")}
                    </p>
                {/if}

                <PostHistoryPreviewFooter
                    formattedDate={formatPostedAtCompact(previewPostedAt)}
                >
                    {#snippet actions()}
                        {#if target}
                            {#if !readOnly && (targetActions.includes("reply") || targetActions.includes("quote"))}
                                {#if targetPost}
                                    <PostHistoryPostActions onReactionPost={() => handleApply("reaction")} onZapPost={zapPost}
                                        post={targetPost}
                                        zapExtras={zapReadModels.getReadModel(targetPost.eventId) ? zapTotal : undefined}
                                        resolvedChannelEventId={target.channelContext?.eventId}
                                        primaryAction={targetActions.includes("channel") ? channelPostAction : mentionTarget ? mentionAction : undefined}
                                        onReplyPost={targetActions.includes("reply")
                                            ? () => handleApply("reply")
                                            : undefined}
                                        onQuotePost={targetActions.includes("quote")
                                            ? () => handleApply("quote")
                                            : undefined}
                                    >
                                        {#snippet reactionExtras()}
                                            {#if targetReactionReadModel && targetReactionReadModel.totalCount > 0}
                                                <PostHistoryReactionActionButton
                                                    count={targetReactionReadModel.totalCount}
                                                    expanded={isTargetReactionsExpanded}
                                                    ariaLabel={getTargetReactionsActionLabel(targetReactionReadModel.totalCount)}
                                                    onToggle={toggleTargetReactions}
                                                />
                                            {/if}
                                        {/snippet}
                                    </PostHistoryPostActions>
                                {/if}
                            {:else if !readOnly && targetActions.includes('reaction') && targetPost}
                                <PostHistoryPostActions post={targetPost} onReactionPost={() => handleApply('reaction')} onZapPost={zapPost}
                                    zapExtras={zapReadModels.getReadModel(targetPost.eventId) ? zapTotal : undefined}>
                                    {#snippet reactionExtras()}{@render reactionCount(targetPost)}{/snippet}
                                </PostHistoryPostActions>
                            {/if}
                        {/if}
                    {/snippet}
                    {#snippet trailing()}
                        {#if targetPost}{@render mainTargetMenu(targetPost)}{/if}
                    {/snippet}
                </PostHistoryPreviewFooter>
                {#if targetReactionReadModel && targetReactionReadModel.totalCount > 0 && isTargetReactionsExpanded}
                    <PostHistoryReactionDetails
                        readModel={targetReactionReadModel}
                        emojiLoadStateByUrl={emojiState.emojiLoadStateByUrl}
                        emojiImageMetaByUrl={emojiState.emojiImageMetaByUrl}
                        showSingleCount
                    />
                {/if}
                {#if targetPost}{@render zapDetails(targetPost)}{/if}
            {/snippet}
            <section
                bind:this={targetPreviewElement}
                class="target-preview"
                aria-label={$_("composerTarget.preview")}
            >
                <div
                    class="target-preview-body"
                    class:channel-first={previewEvent.kind === 42 &&
                        !!target?.channelContext}
                >
                    {#if previewEvent.kind === 42 && target?.channelContext}
                        {@render channelPreview()}
                    {/if}
                    {#if previewRenderModel.metadata?.type !== "profile"}
                    <div class="event-author">
                    <ProfileAvatar
                        pubkeyHex={previewEvent?.pubkey ?? ""} displayName={authorProfile?.displayName} name={authorProfile?.name}
                        src={authorProfile?.picture ?? ""}
                        alt=""
                        rootClassName="composer-target-avatar"
                        imageClassName="composer-target-avatar-image"
                        fallbackClassName="composer-target-avatar-fallback"
                        fallbackAriaLabel=""
                    />
                    <span>{authorDisplay}</span>
                    <span class="event-kind">kind {previewEvent.kind}</span>
                    </div>
                    {/if}
                    {#if [6, 7, 16].includes(previewEvent.kind)}
                        <p class="interaction-label">{$_(interactionLabelKey(previewEvent.kind))}</p>
                    {/if}
                    {@render targetContentPreview(targetPreviewFooter)}
                </div>
            </section>
        {/if}

        {#if target && targetActions.length === 0 && !relatedPreview}
            <p class="unsupported-kind">
                {$_("composerTarget.unsupportedKind")}
            </p>
        {/if}

    </div>
    {#if previewCollapse.floatingCollapseEventId}
        <FloatingCollapseButton sticky onCollapse={previewCollapse.collapseFloatingPost} />
    {/if}

    {#snippet footer()}
        <PostRepostFeedback result={repostResult} saveFailure={repostSaveFailure} pending={repostPending} onRetrySave={onRetryRepostSave} />
        <Dialog.Close>
            {#snippet child({ props })}
                <Button
                    {...props}
                    className="modal-close"
                    shape="square"
                    ariaLabel={$_("global.close")}
                >
                    <div
                        class="xmark-icon svg-icon"
                        aria-label={$_("global.close")}
                    ></div>
                </Button>
            {/snippet}
        </Dialog.Close>
    {/snippet}
</DialogWrapper>

<PostHistoryRawJsonDialog
    open={rawJsonDialogOpen}
    rawEvent={selectedRawEvent}
    onOpenChange={(open) => (rawJsonDialogOpen = open)}
/>

<ConfirmDialog
    open={postActionUi.deleteConfirmOpen}
    onOpenChange={postActionUi.setDeleteConfirmOpen}
    title={$_("postHistory.deleteRequestTitle")}
    description={$_("postHistory.deleteRequestDescription")}
    confirmLabel={deleteRequestState === "sending"
        ? $_("postHistory.deleteSending")
        : $_("postHistory.deleteConfirm")}
    cancelLabel={$_("postHistory.deleteCancel")}
    confirmVariant="danger"
    confirmDisabled={deleteRequestState === "sending"}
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

<ImageFullscreen
    bind:show={showImageFullscreen}
    src={fullscreenMediaItems[fullscreenIndex]?.src ?? ""}
    alt={fullscreenMediaItems[fullscreenIndex]?.alt ?? ""}
    onClose={handleFullscreenClose}
    mediaList={fullscreenMediaItems}
    currentIndex={fullscreenIndex}
    onNavigate={handleFullscreenNavigate}
    openingFocusOrigin={fullscreenFocusOrigin}
/>

<FloatingMessage
    show={showBroadcastFloatingMessage}
    x={broadcastFloatingMessageX}
    y={broadcastFloatingMessageY}
>
    <div>{$_(broadcastFloatingMessageKey)}</div>
</FloatingMessage>

<FloatingMessage
    show={copyNevent.showCopyFloatingMessage}
    x={copyNevent.copyFloatingMessageX}
    y={copyNevent.copyFloatingMessageY}
>
    <div>{$_("postHistory.copied")}</div>
</FloatingMessage>

<FloatingMessage
    show={linkMessageKey !== null}
    variant="anchor-bottom-right"
    anchor={targetMenuElement}
>
    <div>{linkMessageKey ? $_(linkMessageKey) : ""}</div>
</FloatingMessage>

<style>
    .profile-loading { margin: 0; color: var(--text-muted); font-size: 0.85rem; }

    .xmark-icon {
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.composer-target-dialog) {
        max-width: 560px;
    }

    @media (max-width: 600px) {
        :global(.composer-target-dialog) {
            top: 0;
            translate:
                -50%
                max(
                    calc(
                        var(--mobile-dialog-viewport-top) +
                            env(safe-area-inset-top, 0px) + 12px
                    ),
                    calc(var(--mobile-dialog-center-y) - 50%)
                );
            width: calc(100% - 24px);
            max-height: calc(
                var(--mobile-dialog-viewport-height) -
                    env(safe-area-inset-top, 0px) -
                    env(safe-area-inset-bottom, 0px) -
                    24px
            );
        }

        :global(.composer-target-dialog .dialog-content) {
            min-height: 0;
            max-height: none;
            flex: 1 1 auto;
            overflow-y: auto;
        }

        :global(.composer-target-dialog .dialog-footer) {
            flex: 0 0 auto;
        }
    }

    .composer-target-content {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 10px;
        width: 100%;
    }

    .target-heading {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
    }

    h2 {
        min-width: 0;
        margin: 0;
        font-size: 1.25rem;
    }

    /* The button reaches into the dialog's padding, so the title keeps its height. */
    .target-heading-menu {
        flex: 0 0 50px;
        height: 50px;
        margin-block: -12px;
    }

    .target-input-label {
        font-weight: 600;
    }

    .composer-target-input-shell {
        position: relative;
    }

    input {
        width: 100%;
        min-height: 50px;
        padding: 8px 49px 8px 10px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--bg-input);
        color: var(--text);
        font: inherit;
        outline: none;
    }

    input:focus-visible {
        outline: 2px solid var(--theme);
        outline-offset: -1px;
    }

    :global(.ehagaki-app-root button.composer-target-clear-button) {
        position: absolute;
        inset-block: 50%;
        inset-inline-end: 2px;
        transform: translateY(-50%);
        width: 46px;
        height: 46px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        --btn-bg: transparent;
        background-color: transparent;
        background-image: none;
        border: none;
        color: var(--text-muted);
        z-index: 1;
    }

    :global(.ehagaki-app-root button.composer-target-clear-button:hover:not(:disabled)),
    :global(.ehagaki-app-root button.composer-target-clear-button:active:not(:disabled)),
    :global(.ehagaki-app-root button.composer-target-clear-button:focus-visible),
    :global(.ehagaki-app-root button.composer-target-clear-button:disabled) {
        --btn-bg: transparent;
        background-color: transparent;
        background-image: none;
        border: none;
        color: var(--text-muted);
    }

    :global(.ehagaki-app-root button.composer-target-clear-button:focus-visible) {
        outline: 2px solid var(--theme);
        outline-offset: 2px;
    }

    :global(.ehagaki-app-root button.composer-target-related-retry-button) {
        height: auto;
        min-height: 44px;
        padding: 8px 12px;
    }

    :global(.composer-target-clear-button .svg-icon) {
        --svg: currentColor;
        width: 24px;
        height: 24px;
    }

    .clear-input-icon {
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .target-link-copy-icon {
        mask-image: url("/icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .target-link-share-icon {
        mask-image: url("/icons/ios_share_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .target-status p,
    .channel-preview p,
    .unsupported-kind {
        margin: 0;
    }

    .event-kind,
    .channel-creator,
    .channel-relays {
        color: var(--text-muted);
        font-size: 0.85rem;
    }

    .target-status {
        display: grid;
        gap: 8px;
        color: var(--text-muted);
    }

    .target-status.error {
        color: var(--danger);
    }

    :global(.composer-target-loading) {
        justify-content: flex-start;
        padding: 0;
    }

    .target-preview {
        display: grid;
        min-width: 0;
        border: 1px solid var(--border-hr);
        background: var(--bg-input);
        --post-preview-toggle-surface: var(--bg-input);
    }

    :global(.target-preview .post-preview-footer) {
        --post-history-preview-footer-surface: var(--bg-input);
    }

    .target-preview-body {
        display: grid;
        min-width: 0;
        gap: 10px;
        padding: 12px 0 0;
    }

    .target-preview-body.profile-only {
        padding-bottom: 12px;
    }

    .target-preview-body > :global(:not(.post-content-preview)),
    .target-preview-body > :global(.post-content-preview > :not(.post-content-preview-footer)),
    .target-preview-body > :global(.post-content-preview > .post-content-preview-footer > .delete-failed) {
        width: auto;
        margin-inline: 12px;
    }

    .target-preview-body :global(.post-content-preview > .quote-preview-list) {
        margin-bottom: 12px;
    }

    .composer-target-repost-preview { min-width: 0; }
    .interaction-label { margin: 0; font-weight: 600; }
    .interaction-author { display: inline-flex; align-items: center; gap: 6px; min-width: 0; color: var(--text); }
    .interaction-author-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
    :global(.interaction-author .composer-target-avatar) { width: 24px; height: 24px; }
    :global(.composer-target-repost-preview .post-history-repost-title > span) { flex-shrink: 0; white-space: nowrap; }
    :global(.composer-target-repost-preview .post-history-repost-title > .interaction-author) { flex-shrink: 1; }
    .composer-target-reaction-preview { min-width: 0; }
    .composer-target-reaction-preview p { margin: 0; }
    .composer-target-reaction-label {
        display: flex; align-items: center; justify-content: space-between; gap: 12px;
        min-width: 0;
        color: var(--btn-post-preview-action);
    }
    .composer-target-reaction-title { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .composer-target-reaction-title > span { flex-shrink: 0; white-space: nowrap; }
    .composer-target-reaction-content {
        min-width: 0; max-width: 12em; overflow: hidden; text-overflow: ellipsis;
        color: var(--text); font-size: 1.15rem; line-height: 1.2;
    }
    .composer-target-reaction-emoji-slot { display: inline-flex; align-items: center; justify-content: center; max-width: 88px; }
    .composer-target-reaction-emoji { display: block; width: 100%; height: 100%; object-fit: contain; }
    .composer-target-reaction-title > .interaction-author { flex-shrink: 1; }
    .composer-target-reaction-symbol {
        flex-shrink: 0;
        width: 22px;
        height: 22px;
        flex: 0 0 22px;
        --svg: currentColor;
        mask-image: url("/icons/favorite_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
    }
    .related-channel-row { display: flex; flex-wrap: wrap; gap: 6px; padding: 4px 6px; overflow-wrap: anywhere; }
    .related-interaction-label { padding: 4px 6px; color: var(--text-muted); }

    .event-author {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
    }

    .event-author > span:first-of-type {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .event-kind {
        margin-inline-start: auto;
        white-space: nowrap;
    }

    :global(.composer-target-avatar) {
        width: 36px;
        height: 36px;
        flex: 0 0 auto;
    }

    :global(.composer-target-avatar-image),
    :global(.composer-target-avatar-fallback) {
        width: 100%;
        height: 100%;
        border-radius: var(--radius);
    }

    :global(.target-preview .event-content),
    .channel-preview p {
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        line-height: 1.45;
    }

    :global(.target-preview .event-content-collapsed) {
        max-height: calc(5 * 1.45em);
        overflow: hidden;
    }

    .channel-preview {
        display: flex;
        gap: 10px;
        padding-top: 10px;
        border-top: 1px solid var(--border-hr);
    }

    .target-preview-body.channel-first .channel-preview {
        padding-top: 0;
        border-top: 0;
    }

    .target-preview-body.channel-first .event-author {
        padding-top: 10px;
        border-top: 1px solid var(--border-hr);
    }

    :global(.channel-preview .channel-picture) {
        width: 48px;
        height: 48px;
        flex: 0 0 auto;
        object-fit: cover;
    }

    .channel-text {
        display: grid;
        gap: 4px;
        min-width: 0;
    }

    .channel-name {
        display: -webkit-box;
        min-width: 0;
        overflow: hidden;
        overflow-wrap: anywhere;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        line-clamp: 2;
    }

    .channel-creator {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .channel-relays {
        white-space: pre-wrap;
        overflow-wrap: anywhere;
    }

    .delete-failed {
        margin: 0;
        color: var(--danger);
    }

    .delete-confirm-body {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 0.5rem;
        margin: 10px 0 30px;
        margin-inline: auto;
        text-align: start;
    }

    .delete-confirm-description,
    .delete-confirm-warning {
        margin: 0;
        line-height: 1.5;
    }

    .delete-confirm-warning {
        color: var(--text-light);
        font-size: 0.875rem;
    }


</style>
