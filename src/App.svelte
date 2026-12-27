<script lang="ts">
  import { usePostRepostOperation } from "./lib/hooks/usePostRepostOperation.svelte";
  import { onMount, untrack } from "svelte";
  import NosskeyNotice from "./components/NosskeyNotice.svelte";
  import {
    canUseNosskey,
    nosskeyUiState,
    readNosskeyPublicKey,
    registerNosskeyApprovalHost,
    reportNosskeyError,
  } from "./lib/nosskeyBridge.svelte";
  import Button from './components/Button.svelte';
  import "./i18n";
  import { _, locale, waitLocale } from "svelte-i18n";
  import { MAX_DRAFTS } from "./lib/constants";
  import { Tooltip } from "bits-ui";
  import type { RelayProfileService } from "./lib/relayProfileService";
  import { createReplyQuoteProfileSyncController } from "./lib/replyQuoteProfileSync";
  import { useReplyQuoteProfileSync } from "./lib/hooks/useReplyQuoteProfileSync.svelte";
  import { useProfileProjectionSync } from "./lib/hooks/useProfileProjectionSync.svelte";
  import ConfirmDialog from "./components/ConfirmDialog.svelte";
  import type { UnlockDialogOtherAccount } from "./components/UnlockDialog.svelte";
  import { authService, type PendingNip46AuthSession } from "./lib/appAuthService";
  import { getAppRuntimeEnvironment } from "./lib/appRuntimeEnvironment";
  import { iframeMessageService } from "./lib/iframeMessageService";
  import type { AppPostNotificationPort } from "./lib/appNotificationPort";
  import { useRelayDeliveryFeedback } from "./lib/hooks/useRelayDeliveryFeedback.svelte";
  import RelayDeliveryToasts from "./components/RelayDeliveryToasts.svelte";
  import { Nip07AuthService } from "keytten-core/nip07AuthService";
  import { AccountManager } from "./lib/accountManager";
  import { createFollowListSession } from "./lib/followListService.svelte";
  import { startOwnReplaceableSync } from "./lib/bootstrap/ownReplaceableSyncBootstrap";
  import { profileMentionLabel, sanitizeProfileRelayHints, type ProfileMentionCandidate, type ProfileMentionSource } from "./lib/profileMention";
  import type { ResolvePollQuote } from "./lib/editor/pollQuoteExtension";
  import { fetchPollQuoteAttrs } from "./lib/pollQuoteFetchService";
  import { fetchPollVotesBatch } from "./lib/pollResultsFetchService";
  import { setPollVoterProfileSource, setPollVotesBatchFetcher } from "./lib/pollResults";
  import { usePollVotingRegistration } from "./lib/hooks/usePollVotingRegistration.svelte";
  import { mergeHostReadDefaultsWithHints } from "./lib/hostRelayRuntime";
  import { RelayConfigUtils } from "./lib/relayConfigUtils";
  import { profileMetadataCache } from "./lib/profileMetadataCache.svelte";
  import { channelContextCoordinator } from "./lib/channelContextCoordinator";
  import { isMetadataKind, PROFILE_METADATA_KIND } from "./lib/eventMetadataPreview";
  import { provideProfileMentionPreview } from "./lib/profileMentionPreviewContext";
  import { createProfileMentionPreviewProfiles } from "./lib/profileMentionPreviewProfiles.svelte";
  import { nip46Service } from "./lib/appNip46Service";
  import { parentClientAuthService } from "./lib/parentClientAuthService";
  import { embedComposerContextService } from "./lib/embedComposerContextService";
  import { embedIndexedDbService } from "./lib/embedIndexedDbService";
  import { embedSettingsService } from "./lib/embedSettingsService";
  import { uploadDestinationsRepository } from "./lib/storage/uploadDestinationsRepository";
  import {
    embedStorageService,
    EMBED_STORAGE_KEYS,
  } from "./lib/embedStorageService";
  import HeaderComponent from "./components/HeaderComponent.svelte";
  import { useNotifications } from "./lib/hooks/useNotifications.svelte";
  import FooterComponent from "./components/FooterComponent.svelte";
  import KeyboardButtonBar from "./components/KeyboardButtonBar.svelte";
  import ReasonInput from "./components/ReasonInput.svelte";
  import ImageFullscreen from "./components/ImageFullscreen.svelte";
  import type PostComponentType from "./components/PostComponent.svelte";
  import ReplyQuotePreview from "./components/ReplyQuotePreview.svelte";
  import PollDialog from "./components/PollDialog.svelte";
  import ProfileReferenceCard from "./components/ProfileReferenceCard.svelte";
  import QuotePreviewList from "./components/QuotePreviewList.svelte";
  import { useEventQuotePreviews } from "./lib/hooks/useEventQuotePreviews.svelte";
  import { stripPostHistoryInlineQuoteUrisForDisplay } from "./lib/postHistoryQuoteUtils";
  import {
    authState,
    clearAuthState,
    accountListStore,
    accountProfileCacheStore,
  } from "./stores/authStore.svelte";
  import {
    showLoginDialogStore,
    showLogoutDialogStore,
    showSettingsDialogStore,
    showWelcomeDialogStore,
    showPostHistoryDialogStore,
    showNotificationDialogStore,
    showComposerTargetDialogStore,
    showZapDialogStore,
    showDraftListDialogStore,
    showDraftLimitConfirmStore,
    showAddAccountDialogStore,
    showUnlockDialogStore,
    isAnyDialogOpen,
  } from "./stores/dialogStore.svelte";
  import { swNeedRefresh } from "./stores/swStore.svelte";
  import {
    requestStaleReloadPrompt,
    staleAssetReloadState,
  } from "./stores/staleAssetReloadStore.svelte";
  import {
    profileDataStore,
    profileLoadedStore,
    isLoadingProfileStore,
  } from "./stores/profileStore.svelte";
  import {
    setRelayManager,
    relayListUpdatedStore,
    saveRelayConfigToStorage,
    invalidatePendingRelayConfigOperations,
    resetRelayConfigStore,
    applyHostRelayConfig,
    clearHostRelayConfig,
    relayConfigSourceStore,
  } from "./stores/relayStore.svelte";
  import type { RelayConfig, SettingsSecretKeyStorage } from "./lib/types";
  import {
    sharedMediaStore,
    urlQueryContentStore,
    updateUrlQueryContentStore,
    clearUrlQueryContentStore,
    clearSharedMediaStore,
  } from "./stores/sharedContentStore.svelte";
  import {
    mediaFreePlacementStore,
    setSharedMediaError,
    clearSharedMediaError,
    resetUploadDisplayState,
  } from "./stores/uploadStore.svelte";
  import {
    settingsStore,
    consumeFirstVisitFlag,
  } from "./stores/settingsStore.svelte";
  import { footerSettingShortcutsStore } from "./stores/footerSettingShortcutsStore.svelte";
  import { themeColorStore } from "./stores/themeColorStore.svelte";
  import { sharedMediaRepository } from "./lib/storage/sharedMediaRepository";
  import { composeSharedText } from "./lib/sharedContentUtils";
  import { createAppSharedContentController } from "./lib/appSharedContentController";
  import { acknowledgeSharedMedia } from "./lib/utils/swCommunication";
  import type {
    AuthResult,
    Draft,
    FullscreenMediaItem,
    NostrEvent,
    PostResult,
    ReplyQuoteState,
  } from "./lib/types";
  import { useBalloonMessage } from "./lib/hooks/useBalloonMessage.svelte";
  import { saveDraft, saveDraftWithReplaceOldest } from "./lib/draftManager";
  import { editorState, currentEditorStore, resetPostStatus } from "./stores/editorStore.svelte";
  import { reactionComposerState, clearReactionTarget } from './stores/reactionComposerStore.svelte';
  import ReactionTargetPreview from './components/ReactionTargetPreview.svelte';
  import { postReactionService, type PostReactionResult } from './lib/postReactionService';
  import { postHistoryContextFetchService } from './lib/postHistoryContextFetchService';
  import { buildPostHistoryComposerEventTarget } from './lib/postHistoryReplyUtils';
  import { buildComposerInteractionRenderModel, isComposerInteractionKind } from './lib/composerTargetRelatedPreview';
  import { isZapReceiptKind, parseZapReceipt } from './lib/zap/zapReceipt';
  import { mediaGalleryStore } from "./stores/mediaGalleryStore.svelte";
  import {
    addQuoteReference,
    setReplyQuote,
    updateReferencedEvent,
    updateAuthorProfile,
    applyPreloadedAuthorPreviewPresentation,
    setReplyQuoteError,
    onReplyQuoteChanged,
    replyQuoteState,
    restoreReplyQuote,
    clearReplyQuote,
    clearReplyReference,
    removeQuoteReference,
    setQuoteNotificationEnabled,
    initializeReplyNotificationRecipients,
    updateReplyNotificationRecipientProfile,
    setReplyNotificationRecipientEnabled,
  } from "./stores/replyQuoteStore.svelte";
  import {
    channelContextState,
    channelContextProvenanceState,
    channelContextRuntimeState,
    effectiveChannelContextState,
    getChannelContextOwnerToken,
    clearChannelContext,
    onChannelContextChanged,
    setChannelContextRuntimeState,
    setChannelContextWithProvenance,
  } from "./stores/channelContextStore.svelte";
  import { isChannelPictureCacheEligible } from "./lib/channelContextRuntime";
  import { relayConfigStore } from "./stores/relayStore.svelte";
  let nip46ConnectUiUtilsModule: typeof import("./lib/nip46ConnectUiUtils") | null = null;
  async function ensureNip46ConnectUiUtils(): Promise<typeof import("./lib/nip46ConnectUiUtils")> {
    nip46ConnectUiUtilsModule ??= await import("./lib/nip46ConnectUiUtils");
    return nip46ConnectUiUtilsModule;
  }
  import {
    completePostAuthBootstrap,
    refreshRelaysAndProfileForAccount,
    applyProfileToStores,
    runInitializeNostrSession,
    syncAccountStores,
    type NostrSessionBootstrap,
  } from "./lib/bootstrap/authBootstrap";
  import {
    POST_EDITOR_COMPACT_MIN_HEIGHT,
    POST_EDITOR_MIN_HEIGHT,
  } from "./lib/postLayoutUtils";
  import {
    onComposerSizeVariablesChange,
    setupViewportListener,
  } from "./stores/uiStore.svelte";
  import {
    runAppInitializationBootstrap,
    registerNip46VisibilityHandler,
  } from "./lib/bootstrap/appInitializationBootstrap";
  import { resolveNip07AutoLoginSession } from "./lib/bootstrap/nip07AutoLoginBootstrap";
  import { relayAuthModeForLogin } from "./lib/relayAuthDemand";
  import { initializeEmbedRuntimeServices } from "./lib/bootstrap/embedRuntimeServicesBootstrap";
  import {
    applyReplyQuoteQuery,
    applyReplyQuoteSelection,
    hydrateReplyQuoteReferences,
    type RunExternalInputBootstrapParams,
  } from "./lib/bootstrap/externalInputBootstrap";
  import { createChannelContextApplyController } from "./lib/channelContextApplyController";
  import type {
    EmbedIframeSettingsSetPayload,
    EmbedSettingsSetPayload,
  } from "./lib/embedProtocol";
  import { createDraftComposerController } from "./lib/draftComposerController";
  import { createPostHistoryDialogApplyController } from "./lib/postHistoryDialogApplyController";
  import {
    createComposerTargetApplyController,
    type ComposerEventTarget,
  } from "./lib/composerTargetApplyController";
  import { createUrlComposerTargetLaunchController } from "./lib/urlComposerTargetLaunchController";
  import { appModalBarrier } from "./stores/appModalBarrier.svelte";
  import { buildPostHistoryNevent } from "./lib/postHistoryNevent";
  import type { ComposerTargetAction } from "./lib/composerTargetUtils";
  import type { PostHistoryRecord } from "./lib/storage/ehagakiDb";
  import {
    createAppEmbedController,
    type AppEmbedAppliedSettingKey,
    type AppEmbedNotificationPort,
  } from "./lib/appEmbedController";
  import {
    createAppComponentLoaders,
    type AppComponentKey,
    type AppComponentLoadFailure,
  } from "./lib/appComponentLoaders";
  import { createNip46AuthFlowController } from "./lib/nip46AuthFlowCoordinator";
  import { createDialogVisibilityHandlers } from "./lib/appDialogUtils";
  import { beginDialogHistoryHandoff, cancelDialogHistoryHandoff } from "./lib/hooks/useDialogHistory.svelte";
  import {
    clearNip46RuntimeForAuthChange,
    disposeNostrSession,
    disposeNostrSessionIfDisposable,
    handleSuccessfulAuthResult,
    resolveLogoutAccountAction,
    restoreManagedAccountSession,
  } from "./lib/appAuthUtils";
  import { createAppAccountSessionController } from "./lib/appAccountSessionController";
  import { registerCrossTabAccountSync } from "./lib/crossTabAccountSync";
  import { clearRegisteredPersistedPostHistoryListingSnapshots } from "./lib/postHistoryListingSnapshotCleanup";
  import { createAppAuthLoginController, type NosskeyLoginStatus, type SecretKeyLoginOptions } from "./lib/appAuthLoginController";
  import { createAppParentClientSyncController } from "./lib/appParentClientSyncController";
  import { createAppAuthInteractionController } from "./lib/appAuthInteractionController";
  import { createAppAccountDialogController } from "./lib/appAccountDialogController";
  import {
    createAppSecretKeyUnlockController,
    type SecretKeyUnlockTarget,
  } from "./lib/appSecretKeyUnlockController";
  import { setupAppRuntimeBindings } from "./lib/appRuntimeBindings";
  import { createAppAuthEffectController } from "./lib/appAuthEffectController";
  import {
    createDelayedNip07RecoveryController,
    shouldStartDelayedNip07RecoveryAfterStartup,
  } from "./lib/delayedNip07Recovery";
  import type { AuthInitializationResult } from "./lib/authRestoreUtils";
  import { createParentClientAuthCoordinator } from "./lib/parentClientAuthCoordinator";
  import { focusEditor as focusEditorElement } from "./lib/utils/appDomUtils";
  import { generateMediaItemId } from "./lib/utils/appUtils";
  import { CUSTOM_EMOJI_PICKER_CHROME_HEIGHT } from "./lib/customEmoji";

  import type { CustomEmojiSelection } from "./lib/customEmojiUsage";
  import { usePostHistoryInboundInteractionsRealtime } from "./lib/hooks/usePostHistoryInboundInteractionsRealtime.svelte";
  import { usePostHistoryInboundReplyReconciliation } from "./lib/hooks/usePostHistoryInboundReplyReconciliation.svelte";
  import { usePostHistoryAuthoredPostsRealtime } from "./lib/hooks/usePostHistoryAuthoredPostsRealtime.svelte";
  import { usePostHistoryForegroundPeriodicSync } from "./lib/hooks/usePostHistoryForegroundPeriodicSync.svelte";
  import { usePostHistoryVisibilityResumeSync } from "./lib/hooks/usePostHistoryVisibilityResumeSync.svelte";
  import { useComposerLayoutMetrics } from "./lib/hooks/useComposerLayoutMetrics.svelte";
  import { usePostContentEmojiState } from "./lib/hooks/usePostContentEmojiState.svelte";
  import {
    buildPostContentRenderModel,
    resolveEventContentBody,
    type PostContentRenderModel,
  } from "./lib/postContentPreview";
  import { createLazySensitivePayloadBodyLoader } from "./lib/lazySensitivePayloadBodyLoader";
  import { customEmojiStore } from "./stores/customEmojiStore.svelte";
  import { customEmojiUsageStore } from "./stores/customEmojiUsageStore.svelte";
  import { zapSignerDirectory } from "./lib/zap/zapSignerDirectory.svelte";
  import { uploadDestinationStore } from "./stores/uploadDestinationStore.svelte";
  import { postHistoryLocalRelayService } from "./lib/postHistoryLocalRelayService";
  import { uploadFiles as normalUploadFiles } from "./lib/normalUploadHelper";
  import type { EHagakiUploadResult } from "./web-component/types";
  import { createLazyHostUpload } from "./lib/upload/lazyHostUpload";

  const appRuntimeEnvironment = getAppRuntimeEnvironment();
  const nosskeyEnabled = canUseNosskey();
  let nosskeyLoginStatus = $state<NosskeyLoginStatus>("idle");
  let nosskeyConfirming = $state(false);
  const showNosskeyNotice = $derived(nosskeyEnabled && !!nosskeyUiState.notice && !nosskeyUiState.visible
    && !showLoginDialogStore.value && !showAddAccountDialogStore.value && !showLogoutDialogStore.value);
  const showSharedUpload = $derived(authState.value.type === "nosskey"
    && sharedMediaStore.received && sharedMediaStore.files.length > 0);
  interface Props {
    /** The iframe transport remains the default for the PWA and iframe entry. */
    notificationPort?: AppPostNotificationPort & AppEmbedNotificationPort;
    onInitialized?: () => void;
    /** Full embed or iframe bootstrap input; never persisted as user state. */
    hostRelayConfig?: RelayConfig;
    onEditorEmptyChange?: (isEmpty: boolean) => void;
    onPostComponentLoadFailure?: () => void;
    showTestLabel?: boolean;
  }

  const iframeNotificationPort: AppPostNotificationPort & AppEmbedNotificationPort = {
    notifyPostSuccess: (options) => iframeMessageService.notifyPostSuccess(options),
    notifyPostError: (error) => iframeMessageService.notifyPostError(error),
    notifyComposerContextApplied: (requestId) =>
      iframeMessageService.notifyComposerContextApplied(requestId),
    notifyComposerContextError: (error, requestId) =>
      iframeMessageService.notifyComposerContextError(error, requestId),
    notifyComposerContextUpdated: (payload) =>
      iframeMessageService.notifyComposerContextUpdated(payload),
    notifySettingsApplied: (applied, requestId) =>
      iframeMessageService.notifySettingsApplied([...applied], requestId),
    notifySettingsError: (error, requestId) =>
      iframeMessageService.notifySettingsError(error, requestId),
  };
  let {
    notificationPort = iframeNotificationPort,
    onInitialized = () => undefined,
    hostRelayConfig = undefined,
    onEditorEmptyChange = undefined,
    onPostComponentLoadFailure = undefined,
    showTestLabel = false,
  }: Props = $props();

  type PostComponent =
    typeof import("./components/PostComponent.svelte").default;
  type LoginDialogComponent =
    typeof import("./components/LoginDialog.svelte").default;
  type UnlockDialogComponent =
    typeof import("./components/UnlockDialog.svelte").default;
  type ProfileComponent =
    typeof import("./components/ProfileComponent.svelte").default;
  type SettingsDialogComponent =
    typeof import("./components/SettingsDialog.svelte").default;
  type WelcomeDialogComponent =
    typeof import("./components/WelcomeDialog.svelte").default;
  type DraftListDialogComponent =
    typeof import("./components/DraftListDialog.svelte").default;
  type PostHistoryDialogComponent =
    typeof import("./components/PostHistoryDialog.svelte").default;
  type ComposerTargetDialogComponent =
    typeof import("./components/ComposerTargetDialog.svelte").default;
  type ZapDialogComponent =
    typeof import("./components/ZapDialog.svelte").default;
  type CustomEmojiPickerComponent =
    typeof import("./components/CustomEmojiPicker.svelte").default;
  type ChannelContextPreviewComponent =
    typeof import("./components/ChannelContextPreview.svelte").default;
  type NosskeyApprovalLayerComponent =
    typeof import("./components/NosskeyApprovalLayer.svelte").default;
  let NosskeyApprovalLayerComponent: NosskeyApprovalLayerComponent | null = $state(null);
  let nosskeyApprovalLayerPromise: Promise<void> | null = null;
  async function ensureNosskeyApprovalLayer(): Promise<void> {
    if (NosskeyApprovalLayerComponent || appDisposed) return;
    if (!nosskeyApprovalLayerPromise) {
      nosskeyApprovalLayerPromise = import("./components/NosskeyApprovalLayer.svelte")
        .then((mod) => {
          if (!appDisposed) {
            NosskeyApprovalLayerComponent = mod.default;
          }
        })
        .catch((error) => {
          nosskeyApprovalLayerPromise = null;
          throw error;
        });
    }
    await nosskeyApprovalLayerPromise;
  }
  let PostComponent: PostComponent | null = $state(null);
  let LoginDialogComponent: LoginDialogComponent | null = $state(null);
  let UnlockDialogComponent: UnlockDialogComponent | null = $state(null);
  let ProfileComponent: ProfileComponent | null = $state(null);
  let SettingsDialogComponent: SettingsDialogComponent | null = $state(null);
  let NotificationDialogComponent = $state<typeof import("./components/NotificationDialog.svelte").default | null>(null);
  type FooterPanelCloser = { requestClose(restoreFocus?: boolean): boolean };
  type FooterPanelRef = FooterPanelCloser & { invalidateSession(): void };
  let notificationDialogRef: FooterPanelRef | null = $state(null);
  let profileDialogRef: FooterPanelCloser | null = $state(null);
  let addAccountDialogRef: FooterPanelCloser | null = $state(null);
  let loginDialogRef: FooterPanelCloser | null = $state(null);
  let unlockDialogRef: FooterPanelCloser | null = $state(null);
  let settingsDialogRef: FooterPanelCloser | null = $state(null);
  let notificationReturnFocus = $state<HTMLElement | null>(null);
  let historyReturnFocus: HTMLElement | null = $state(null);
  let postHistoryDialogRef: FooterPanelRef | null = $state(null);
  let WelcomeDialogComponent: WelcomeDialogComponent | null = $state(null);
  let DraftListDialogComponent: DraftListDialogComponent | null = $state(null);
  let PostHistoryDialogComponent: PostHistoryDialogComponent | null =
    $state(null);
  let ComposerTargetDialogComponent: ComposerTargetDialogComponent | null =
    $state(null);
  let ZapDialogComponent: ZapDialogComponent | null = $state(null);
  let CustomEmojiPickerComponent: CustomEmojiPickerComponent | null =
    $state(null);
  let ChannelContextPreviewComponent: ChannelContextPreviewComponent | null =
    $state(null);
  let transientComponentLoadFailure: AppComponentKey | null = $state(null);
  let showStaleAssetReloadPrompt = $state(false);
  let handledStalePromptRevision = 0;
  let staleAssetReloadRequired = $derived(staleAssetReloadState.required);

  function closeFailedComponentSurface(componentKey: AppComponentKey): void {
    switch (componentKey) {
      case "login":
        if (showLoginDialogStore.value) showLoginDialogStore.set(false);
        if (showAddAccountDialogStore.value) showAddAccountDialogStore.set(false);
        break;
      case "unlock":
        showUnlockDialogStore.set(false);
        break;
      case "profile":
        showLogoutDialogStore.set(false);
        break;
      case "settings":
        showSettingsDialogStore.set(false);
        break;
      case "welcome":
        showWelcomeDialogStore.set(false);
        break;
      case "draft-list":
        showDraftListDialogStore.set(false);
        break;
      case "notifications":
        showNotificationDialogStore.set(false);
        break;
      case "post-history-posts":
      case "post-history-media":
      case "post-history":
        showPostHistoryDialogStore.set(false);
        break;
      case "composer-target":
        showComposerTargetDialogStore.set(false);
        break;
      case "zap":
        closeZapDialog();
        break;
      case "custom-emoji-picker":
        customEmojiPickerOpen = false;
        break;
      case "channel-context-preview":
        break;
      case "post":
        break;
    }
  }

  function handleAppComponentLoadFailure(
    failure: AppComponentLoadFailure,
  ): void {
    closeFailedComponentSurface(failure.componentKey);
    if (failure.componentKey === "post") {
      onPostComponentLoadFailure?.();
    }
    if (failure.failureKind === "stale") {
      requestStaleReloadPrompt();
      return;
    }
    console.warn(
      `Failed to load app component: ${failure.componentKey}`,
      failure.error,
    );
    transientComponentLoadFailure = failure.componentKey;
  }

  function blockUnloadedComponentWhileStale(
    component: unknown,
    closeSurface: () => void,
  ): boolean {
    if (component || !staleAssetReloadRequired) {
      return false;
    }
    closeSurface();
    requestStaleReloadPrompt();
    return true;
  }

  function handleReloadConfirmation(): void {
    window.location.reload();
  }

  function handleOpenSettingsFromFooter(): void {
    if (staleAssetReloadRequired) {
      requestStaleReloadPrompt();
      return;
    }
    settingsDialog.open();
  }

  $effect(() => {
    const revision = staleAssetReloadState.promptRevision;
    if (revision <= handledStalePromptRevision) {
      return;
    }
    handledStalePromptRevision = revision;
    if (!showStaleAssetReloadPrompt) {
      showStaleAssetReloadPrompt = true;
    }
  });

  const {
    loadPostComponent,
    loadLoginDialog,
    loadUnlockDialog,
    loadProfileDialog,
    loadSettingsDialog,
    loadWelcomeDialog,
    loadDraftListDialog,
    loadPostHistoryDialog,
    loadNotificationDialog,
    preloadNotificationDialog,
    preloadPostHistoryDialog,
    preloadDialogCode,
    loadComposerTargetDialog,
    loadZapDialog,
    loadCustomEmojiPicker,
    loadChannelContextPreview,
  } = createAppComponentLoaders({
    isStaleAssetReloadRequired: () => staleAssetReloadState.required,
    onLoadFailure: handleAppComponentLoadFailure,
    setPostComponent: (component) => {
      PostComponent = component;
    },
    prepareLoginDialog: async () => {
      await ensureNip46ConnectUiUtils();
    },
    setLoginDialogComponent: (component) => {
      LoginDialogComponent = component;
    },
    setUnlockDialogComponent: (component) => {
      UnlockDialogComponent = component;
    },
    setProfileComponent: (component) => {
      ProfileComponent = component;
    },
    setSettingsDialogComponent: (component) => {
      SettingsDialogComponent = component;
    },
    setWelcomeDialogComponent: (component) => {
      WelcomeDialogComponent = component;
    },
    setDraftListDialogComponent: (component) => {
      DraftListDialogComponent = component;
    },
    setNotificationDialogComponent: (component) => { NotificationDialogComponent = component; },
    setPostHistoryDialogComponent: (component) => {
      PostHistoryDialogComponent = component;
    },
    setComposerTargetDialogComponent: (component) => {
      ComposerTargetDialogComponent = component;
    },
    setZapDialogComponent: (component) => {
      ZapDialogComponent = component;
    },
    setCustomEmojiPickerComponent: (component) => {
      CustomEmojiPickerComponent = component;
    },
    setChannelContextPreviewComponent: (component) => {
      ChannelContextPreviewComponent = component;
    },
  });

  // The channel preview (and its sanitizer) is needed only for a channel post.
  $effect(() => {
    // A cancelled transient-failure prompt resets the key to null and retries.
    if (
      effectiveChannelContextState.value &&
      !ChannelContextPreviewComponent &&
      transientComponentLoadFailure !== "channel-context-preview"
    ) {
      void loadChannelContextPreview();
    }
  });

  // --- 秘密鍵入力・保存・認証 ---
  let secretKey = $state("");

  let isAuthenticated = $derived(authState.value?.isAuthenticated === true);
  const isPublicKeyLogin = $derived(authState.value.type === "npub");
  const draftPubkeyHex = $derived(isPublicKeyLogin ? null : authState.value.pubkey || null);
  let isAuthInitialized = $derived(authState.value?.isInitialized ?? false);

  let rxNostr: NostrSessionBootstrap["rxNostr"] | undefined = $state();
  // 貼り付けたアンケートの nevent を、取得時点の rxNostr で読み込んでカードにする
  const resolvePollQuote: ResolvePollQuote = (pointer, signal) => {
    const runtime = rxNostr;
    return runtime ? fetchPollQuoteAttrs(runtime, pointer, { signal }) : Promise.resolve(null);
  };
  // 履歴・通知などのプレビューとエディターのカードが、現在の rxNostr でアンケートの回答を集計する
  $effect(() => {
    const runtime = rxNostr;
    setPollVotesBatchFetcher(runtime ? (requests, signal) => fetchPollVotesBatch(runtime, requests, { signal }) : null);
    return () => setPollVotesBatchFetcher(null);
  });
  const deliveryFeedback = useRelayDeliveryFeedback(() => rxNostr, () => settingsStore.showMascot);
  let relayProfileService = $state<RelayProfileService | undefined>();
  let isLoadingParentClient = $state(false);
  let isLoadingNip07 = $state(false);
  let isLoadingNip46 = $state(false);
  let hasPendingNip46AuthSession = $state(false);
  let pendingNip46ConnectionUri = $state<string | null>(null);
  let isHandshakeStartedNip46NostrConnect = $state(false);
  let nip46NostrConnectErrorMessage = $state("");
  let pendingNip46AuthSession: PendingNip46AuthSession | null = null;
  let parentClientAvailable = $state(false);
  // NIP-07拡張機能の検出状態（nos2x等の遅延注入に対応するためリアクティブ）
  let nip07ExtensionAvailable = $state(authService.isNip07Available());
  let postComponentRef: PostComponentType | null = $state(null);
  let isLoggingOut = $state(false); // 追加: ログアウト中の状態管理
  let isSwitchingAccount = $state(false); // アカウント切替中フラグ
  let showLastAccountLogoutConfirm = $state(false);
  let pendingLastLogoutPubkey: string | null = $state(null);
  let lastAccountLogoutError = $state("");
  let showTransitionOverlay = $state(false); // ダイアログ切替時のちらつき防止用
  let isBootstrappingApp = true;
  let authTransitionGeneration = $state(0);
  let appDisposed = false;
  let postAuthAbort: AbortController | undefined;
  let followListSession = $state.raw<ReturnType<typeof createFollowListSession>>();
  const mentionPreviewProfiles = createProfileMentionPreviewProfiles({
    getRxNostr: () => (appDisposed || !isAuthenticated ? undefined : rxNostr),
  });
  provideProfileMentionPreview({
    read: mentionPreviewProfiles.read,
    load: mentionPreviewProfiles.load,
    ProfileCard: ProfileReferenceCard,
    getProfileService: () => relayProfileService,
    resolveChannel: (query) => channelContextCoordinator.resolveInternal(
      query, appDisposed || !isAuthenticated ? undefined : rxNostr, relayConfigStore.value),
    canMention: () => canApplyMention,
  });
  // アンケートの投票者の名前・アイコンも、プレビューのメンションと同じ取得を使う
  setPollVoterProfileSource(mentionPreviewProfiles);
  // 署名できるログイン中だけ、プレビューからアンケートに投票できるようにする
  usePollVotingRegistration(() => postComponentRef);
  $effect(() => { rxNostr; isAuthenticated; untrack(() => mentionPreviewProfiles.refresh()); });
  let profileFetchPending = $state(false);
  let readyAuthSession = $state<{
    pubkeyHex: string;
    authType: string;
    runtime: NostrSessionBootstrap["rxNostr"];
  } | null>(null);
  let pendingParentClientGeneration = $state<number | null>(null);
  let hasPostingCapability = $derived(isAuthenticated && !isPublicKeyLogin
    && pendingParentClientGeneration !== authTransitionGeneration
    && readyAuthSession?.pubkeyHex === authState.value.pubkey
    && readyAuthSession.authType === authState.value.type
    && readyAuthSession.runtime === rxNostr);
  const canApplyMention = $derived(hasPostingCapability && !reactionComposerState.value && !editorState.postStatus.sending);
  let startupAuthResult: AuthInitializationResult | null = null;
  let latestInboundInteractionSave = $state<{
    revision: number;
    parentEventIds: string[];
  } | null>(null);
  let latestAuthoredSelfPostSave = $state<{
    revision: number;
    eventIds: string[];
  } | null>(null);
  let latestPostedEvent: NostrEvent | null = $state(null);
  let reactionSaveFailure = $state.raw<PostReactionResult | null>(null);
  $effect(() => { authState.value; rxNostr; untrack(() => { clearReactionTarget('ownership'); reactionSaveFailure = null; }); });
  $effect(() => {
    const target = reactionComposerState.value;
    if (target && authState.value.pubkey) reactionSaveFailure = postReactionService.getFailedSave(authState.value.pubkey, target.eventId);
  });
  let composerScrollRegionEl: HTMLDivElement | null = $state(null);
  let composerScrollContentEl: HTMLDivElement | null = $state(null);
  let customEmojiPickerRegionEl: HTMLDivElement | null = $state(null);
  let customEmojiPickerOpen = $state(false);
  // Usage history is shown only once it belongs to the current account, so a
  // picker left open across an account switch never shows another account's.
  let customEmojiUsageForCurrentAccount = $derived(
    customEmojiUsageStore.loadedPubkey === (authState.value.pubkey || null),
  );
  let referenceFullscreenMediaItems = $state<FullscreenMediaItem[]>([]);
  let referenceFullscreenIndex = $state(-1);
  let showReferenceImageFullscreen = $state(false);

  let composerReferencePreviewModels = $derived.by(() => {
    const models: Record<string, PostContentRenderModel> = {};
    const references = [
      replyQuoteState.value.reply,
      ...replyQuoteState.value.quotes,
    ];

    for (const reference of references) {
      const event = reference?.referencedEvent;
      if (!reference || !event) {
        continue;
      }

      if (isComposerInteractionKind(event.kind)) {
        models[reference.eventId] = buildComposerInteractionRenderModel(event);
        continue;
      }

      const content = resolveEventContentBody(event.content, event.tags);

      // Its quotes are shown as cards beneath it, so their URIs leave the text.
      models[reference.eventId] = buildPostContentRenderModel({
        kind: event.kind,
        eventId: event.id,
        sourceContent: content,
        displayContent: stripPostHistoryInlineQuoteUrisForDisplay({ content, tags: event.tags }),
        tags: event.tags,
      });
    }

    return models;
  });
  let composerReferenceQuoteSources = $derived(
    [replyQuoteState.value.reply, ...replyQuoteState.value.quotes].flatMap((reference) =>
      reference?.referencedEvent
        ? [{ event: reference.referencedEvent, relayHints: reference.relayHints }]
        : []),
  );
  const composerReferenceQuotes = useEventQuotePreviews({
    getShow: () => composerReferenceQuoteSources.length > 0,
    getSourceEvents: () => composerReferenceQuoteSources,
    getRxNostr: () => rxNostr,
    getRelayConfig: () => relayConfigStore.value,
    getOwner: () => authState.value.pubkey,
  });
  function hasComposerReferenceQuotes(reference: ReplyQuoteState): boolean {
    return !!reference.referencedEvent
      && composerReferenceQuotes.getQuotePreviews(reference.referencedEvent.id).length > 0;
  }
  let composerReferenceEmojiUrls = $derived.by(() => {
    const urls = new Set<string>();
    const reaction = reactionComposerState.value;
    if (reaction) {
      const model = isComposerInteractionKind(reaction.kind) ? buildComposerInteractionRenderModel(reaction.event)
        : buildPostContentRenderModel({ kind: reaction.kind, sourceContent: reaction.event.content, tags: reaction.event.tags });
      for (const url of model.previewContent.emojiUrls) urls.add(url);
    }
    for (const model of Object.values(composerReferencePreviewModels)) {
      for (const url of model.previewContent.emojiUrls) {
        urls.add(url);
      }
    }
    for (const url of composerReferenceQuotes.getEmojiUrls()) urls.add(url);
    return [...urls];
  });
  const composerReferenceEmojiState = usePostContentEmojiState({
    getShow: () => composerReferenceEmojiUrls.length > 0,
    getEmojiUrls: () => composerReferenceEmojiUrls,
  });

  function getComposerReferencePreviewModel(
    reference: ReplyQuoteState,
  ): PostContentRenderModel | undefined {
    return composerReferencePreviewModels[reference.eventId];
  }

  function getComposerReferenceZapRecipientName(
    reference: ReplyQuoteState,
  ): string | null {
    const event = reference.referencedEvent;
    if (!event || !isZapReceiptKind(event.kind)) return null;
    const parsed = parseZapReceipt(event);
    if (!parsed) return null;
    const profile = profileMetadataCache.getReactiveEntry(parsed.recipientPubkey)?.profile;
    return profile?.displayName?.trim() || profile?.name?.trim() || null;
  }

  function getComposerReferenceZapSignerStatus(
    reference: ReplyQuoteState,
  ): "verified" | "mismatch" | "unknown" {
    const event = reference.referencedEvent;
    if (!event || !isZapReceiptKind(event.kind)) return "unknown";
    return zapSignerDirectory.status(event);
  }

  function handleReferenceImageOpen(params: {
    index: number;
    mediaList: FullscreenMediaItem[];
  }): void {
    referenceFullscreenMediaItems = params.mediaList;
    referenceFullscreenIndex = params.index;
    showReferenceImageFullscreen = true;
  }

  function handleReferenceFullscreenClose(): void {
    showReferenceImageFullscreen = false;
    referenceFullscreenMediaItems = [];
    referenceFullscreenIndex = -1;
  }

  function handleReferenceFullscreenNavigate(index: number): void {
    referenceFullscreenIndex = index;
  }

  const composerLayoutMetrics = useComposerLayoutMetrics({
    setupViewportListener: () =>
      setupViewportListener({
        hasHeader: true,
        hasFooter: true,
      }),
    onComposerSizeVariablesChange,
    getComposerScrollRegionEl: () => composerScrollRegionEl,
    getComposerScrollContentEl: () => composerScrollContentEl,
    getCustomEmojiPickerRegionEl: () => customEmojiPickerRegionEl,
    getCustomEmojiPickerOpen: () => customEmojiPickerOpen,
    getReplyQuoteState: () => replyQuoteState.value,
    minHeight: POST_EDITOR_MIN_HEIGHT,
  });
  let composerAvailableHeight = $derived(
    composerLayoutMetrics.composerAvailableHeight,
  );
  let customEmojiPickerHeight = $derived(
    composerLayoutMetrics.customEmojiPickerHeight,
  );
  const parentClientAuthCoordinator = createParentClientAuthCoordinator({
    authenticateWithParentClient: (options) =>
      authService.authenticateWithParentClient(options),
    syncParentClientAccount,
    setLoading: (isLoading) => {
      isLoadingParentClient = isLoading;
    },
    onRequestSettled: () => {
      void flushPendingRemoteParentClientAndEmbedActions();
    },
  });
  const postHistoryDialogApplyController =
    createPostHistoryDialogApplyController({
      startChannelContextQuery: (channelContextQuery) =>
        channelContextApplyController.applyPostHistory({
          query: channelContextQuery,
          rxNostr,
          relayConfig: relayConfigStore.value,
        }),
      applyReplyQuoteQuery,
      hydrateReplyQuoteReferences,
      getReplyQuoteApplyParams: () => getReplyQuoteApplyParams(),
      clearChannelContext: () => channelContextApplyController.clear(),
      hasReplyOrQuotes: () =>
        replyQuoteState.value.reply !== null ||
        replyQuoteState.value.quotes.length > 0,
      clearReplyQuote,
      addQuoteReference,
      focusEditor: () => {
        focusEditorElement(".tiptap-editor", 100);
      },
      logger: console,
    });
  const appAuthEffectController = createAppAuthEffectController({
    customEmojiStore,
    customEmojiUsageStore,
  });
  const appAuthInteractionController = createAppAuthInteractionController({
    getCurrentAuthType: () => authState.value?.type,
    getCurrentPubkeyHex: () => authState.value?.pubkey,
    authenticateWithNip07: (options) => authService.authenticateWithNip07(options),
    authenticateWithNip46: (bunkerUrl, options) =>
      authService.authenticateWithNip46(bunkerUrl, options),
    cancelPendingNip46Auth,
    clearNip46RuntimeForAuthChange,
    handlePostAuth,
    setNip07Loading: (next) => {
      isLoadingNip07 = next;
    },
    setNip46Loading: (next) => {
      isLoadingNip46 = next;
    },
    nip46Service,
    logger: console,
  });
  const appAuthLoginController = createAppAuthLoginController({
    parentClientAuthCoordinator,
    beginParentClientTransition: () => {
      beginAuthTransition({ parentClient: true });
      pendingParentClientGeneration = authTransitionGeneration;
      return authTransitionGeneration;
    },
    isAuthTransitionCurrent,
    finishParentClientTransition: (generation) => {
      if (pendingParentClientGeneration === generation) pendingParentClientGeneration = null;
      if (!appDisposed) {
        void flushPendingRemoteParentClientAndEmbedActions();
        void flushPendingReplyQuoteHydrationWhenRuntimeReady();
      }
    },
    getCurrentAuthType: () => authState.value?.type,
    getCurrentPubkeyHex: () => authState.value?.pubkey,
    getCurrentRxNostr: () => rxNostr,
    setCurrentRxNostr: (next) => {
      rxNostr = next;
    },
    clearNip46RuntimeForAuthChange,
    nip46Service,
    disposeNostrSession,
    handlePostAuth,
    cancelPendingNip46Auth,
    authenticateWithPublicKey: (input) => authService.authenticateWithPublicKey(input),
    disconnectParentClient: () => parentClientAuthService.disconnect(false),
    authenticateWithNsec: (targetSecretKey, options) =>
      authService.authenticateWithNsec(targetSecretKey, options),
    authenticateWithNcryptsec: (ncryptsec, password, options) =>
      authService.authenticateWithNcryptsec(ncryptsec, password, options),
    handleSuccessfulAuthResult,
    nosskey: nosskeyEnabled ? {
      beginTransition: beginAuthTransition,
      readPublicKey: readNosskeyPublicKey,
      authenticate: (pubkey) => authService.authenticateWithNosskey(pubkey),
      reportError: reportNosskeyError,
      setStatus: (status) => { nosskeyLoginStatus = status; },
    } : undefined,
    clearSecretKeyInput: () => {
      secretKey = "";
    },
    setProfileLoading: (next) => {
      isLoadingProfileStore.set(next);
    },
    logger: console,
  });
  const nip46AuthFlowCoordinator = createNip46AuthFlowController({
    startNip46NostrConnect: (relayCandidates) =>
      authService.startNip46NostrConnect(relayCandidates),
    finalizeNip46Authentication: (pubkeyHex, { isCurrent }) => {
      // An account switch or logout while the session is saved counts as well.
      const generation = authTransitionGeneration;
      return authService.finalizeNip46Authentication(pubkeyHex, {
        isCurrent: () => isCurrent() && isAuthTransitionCurrent(generation),
      });
    },
    onAuthenticated: handlePostAuth,
    saveLastUsedRelayCandidates: (relayCandidates) => {
      if (nip46ConnectUiUtilsModule) {
        nip46ConnectUiUtilsModule.saveLastUsedNip46ConnectionRelayCandidates(
          appRuntimeEnvironment.storage,
          relayCandidates,
        );
        return;
      }
      void ensureNip46ConnectUiUtils().then((utils) => {
        utils.saveLastUsedNip46ConnectionRelayCandidates(
          appRuntimeEnvironment.storage,
          relayCandidates,
        );
      });
    },
    console,
    state: {
      setPendingAuthSession: (session) => {
        pendingNip46AuthSession = session;
      },
      setHasPendingAuthSession: (hasPendingSession) => {
        hasPendingNip46AuthSession = hasPendingSession;
      },
      setConnectionUri: (connectionUri) => {
        pendingNip46ConnectionUri = connectionUri;
      },
      setHandshakeStarted: (isHandshakeStarted) => {
        isHandshakeStartedNip46NostrConnect = isHandshakeStarted;
      },
      setLoading: (isLoading) => {
        isLoadingNip46 = isLoading;
      },
      setErrorMessage: (message) => {
        nip46NostrConnectErrorMessage = message;
      },
    },
  });
  let postEditorMinHeight = $derived(
    customEmojiPickerOpen
      ? POST_EDITOR_COMPACT_MIN_HEIGHT
      : POST_EDITOR_MIN_HEIGHT,
  );
  let customEmojiPickerMaxHeight = $derived(
    Math.max(
      0,
      Math.floor(
        composerAvailableHeight -
          postEditorMinHeight -
          CUSTOM_EMOJI_PICKER_CHROME_HEIGHT,
      ),
    ),
  );
  let postAvailableComposerHeight = $derived(
    customEmojiPickerOpen
      ? Math.max(
          postEditorMinHeight,
          composerAvailableHeight - customEmojiPickerHeight,
        )
      : composerAvailableHeight,
  );
  let hasDraftComposerContext = $derived(
    !!channelContextState.value ||
      !!replyQuoteState.value.reply ||
      replyQuoteState.value.quotes.length > 0,
  );
  // NIP-88 アンケートは作成時に kind 1068 を発行するため、投稿できる状態でだけ開ける。
  // リアクション入力中は本文に引用を挿入できないので除外する
  let pollDisabled = $derived(
    !hasPostingCapability ||
      editorState.postStatus.sending ||
      !!reactionComposerState.value,
  );
  let pollDialogOpen = $state(false);
  let pollReturnFocus: HTMLElement | null = $state(null);
  // AccountManager初期化
  // 単体ページではタブごとに使用中アカウントを持つ(埋め込み時は保存先が親や名前空間に委ねられるため共有のまま)
  const accountManager = new AccountManager({
    localStorage: appRuntimeEnvironment.storage,
    tabStorage: getStandaloneTabStorage(),
  });

  function getStandaloneTabStorage(): Storage | null {
    if (appRuntimeEnvironment.runtimeKind !== "standalone") return null;
    try {
      return appRuntimeEnvironment.window?.sessionStorage ?? null;
    } catch {
      return null;
    }
  }
  authService.setAccountManager(accountManager);

  const delayedNip07Recovery = createDelayedNip07RecoveryController({
    window: appRuntimeEnvironment.window,
    document: appRuntimeEnvironment.document,
    nip07Service: authService.getNip07Service(),
    readIdentity: () => authService.readNip07Identity(),
    restoreAccount: (pubkeyHex, type, options) =>
      authService.restoreAccount(pubkeyHex, type, options),
    handlePostAuth,
    getActivePubkey: () => accountManager.getActiveAccountPubkey(),
    getAccountType: (pubkeyHex) => accountManager.getAccountType(pubkeyHex),
    isAuthenticated: () => authState.value?.isAuthenticated === true,
    getGeneration: () => authTransitionGeneration,
    console,
  });

  function isAuthTransitionCurrent(generation: number): boolean {
    return !appDisposed && generation === authTransitionGeneration;
  }

  function beginAuthTransition(options: { parentClient?: boolean; invalidateSession?: boolean } = {}): number {
    // Trying another login must preserve the current account's preparation.
    // Successful authentication replaces it in handlePostAuth.
    if (options.invalidateSession) {
      profileFetchPending = false;
      postAuthAbort?.abort();
      postAuthAbort = undefined;
    }
    pendingParentClientGeneration = null;
    if (!options.parentClient) {
      appParentClientSyncController.clearPendingRemoteLogin();
      if (appAuthLoginController.hasPendingParentClientTransition()
        && (options.invalidateSession || parentClientAuthCoordinator.hasPendingRequest())) {
        parentClientAuthService.disconnect(false);
      }
    }
    postHistoryLocalRelayService.cancelSession();
    authTransitionGeneration += 1;
    delayedNip07Recovery.markTransition();
    return authTransitionGeneration;
  }

  const loginDialog = createDialogVisibilityHandlers(showLoginDialogStore);
  const logoutDialog = createDialogVisibilityHandlers(showLogoutDialogStore);
  const settingsDialog = createDialogVisibilityHandlers(
    showSettingsDialogStore,
  );
  const welcomeDialog = createDialogVisibilityHandlers(showWelcomeDialogStore);
  const draftListDialog = createDialogVisibilityHandlers(
    showDraftListDialogStore,
  );
  $effect(() => {
    if (isAuthenticated && footerSettingShortcutsStore.notificationsEnabled && !isSwitchingAccount && !isLoggingOut) void preloadNotificationDialog();
  });
  const notificationDialog = createDialogVisibilityHandlers(showNotificationDialogStore);
  const postHistoryDialog = createDialogVisibilityHandlers(
    showPostHistoryDialogStore,
  );
  /*
   * フッター上パネル（ログイン・ロック解除・プロフィール・履歴・通知・設定）。フッターは見えたままで、
   * 各ボタンで開閉し、開いているパネルがあればそのまま別のパネルへ切り替える。
   */
  /**
   * addAccount はプロフィールから開くパネルで、フッターではプロフィールボタンが受け持つ。
   * login は未ログイン時のフッターのログインボタンが受け持つ。unlock（鍵のロック解除）は
   * ログインの代わりに開くので、ログインボタン（ログイン中はプロフィールボタン）が受け持つ。
   * ログイン中にロック解除の「別の方法でログイン」から開いたログインも、プロフィールボタンが受け持つ
   */
  type FooterPanelId =
    | "login" | "unlock" | "profile" | "addAccount" | "postHistory" | "notifications" | "settings";
  type FooterPanelStore = { value: boolean; set(value: boolean): void };
  const footerPanels: Record<FooterPanelId, { store: FooterPanelStore; ref: () => FooterPanelCloser | null }> = {
    login: { store: showLoginDialogStore, ref: () => loginDialogRef },
    unlock: { store: showUnlockDialogStore, ref: () => unlockDialogRef },
    profile: { store: showLogoutDialogStore, ref: () => profileDialogRef },
    addAccount: { store: showAddAccountDialogStore, ref: () => addAccountDialogRef },
    postHistory: { store: showPostHistoryDialogStore, ref: () => postHistoryDialogRef },
    notifications: { store: showNotificationDialogStore, ref: () => notificationDialogRef },
    settings: { store: showSettingsDialogStore, ref: () => settingsDialogRef },
  };
  /**
   * パネルを閉じる。処理中などで閉じられないときは false。
   * 未マウント（読み込み中）のときは表示要求だけを取り消す。
   */
  function closeFooterPanel(id: FooterPanelId, restoreFocus: boolean): boolean {
    const { store, ref } = footerPanels[id];
    if (!store.value) return true;
    const component = ref();
    if (component) return component.requestClose(restoreFocus);
    store.set(false);
    return true;
  }
  /** 他に開いているパネルを閉じる。戻る履歴は次に開くパネルへ引き継ぐ */
  function closeOtherFooterPanels(id: FooterPanelId): boolean {
    for (const other of Object.keys(footerPanels) as FooterPanelId[]) {
      if (other === id || !footerPanels[other].store.value) continue;
      const mounted = footerPanels[other].ref() !== null;
      // 閉じる側が履歴を戻さないよう、閉じる要求より前に受け渡しを始める
      if (mounted) beginDialogHistoryHandoff();
      if (!closeFooterPanel(other, false)) {
        if (mounted) cancelDialogHistoryHandoff();
        return false;
      }
    }
    return true;
  }
  /** フッターのボタン押下。open が false なら閉じ、true なら他を閉じてから openPanel で開く */
  function toggleFooterPanel(id: FooterPanelId, open: boolean, openPanel: () => void): void {
    if (!open) {
      closeFooterPanel(id, true);
      return;
    }
    if (!closeOtherFooterPanels(id)) return;
    openPanel();
  }
  function toggleLoginPanel(open: boolean): void {
    if (!open) {
      closeFooterPanel("login", true);
      closeFooterPanel("unlock", true);
      return;
    }
    // 秘密鍵が保護されているときは、ログインの代わりにロック解除のページを開く
    toggleFooterPanel("login", open, openLoginOrUnlockDialog);
  }
  function toggleProfilePanel(open: boolean): void {
    if (!open) {
      // アカウント追加・ロック解除・そこから開いたログインも、プロフィールボタンで閉じる
      closeFooterPanel("profile", true);
      closeFooterPanel("addAccount", true);
      closeFooterPanel("unlock", true);
      closeFooterPanel("login", true);
      return;
    }
    toggleFooterPanel("profile", open, logoutDialog.open);
  }
  function togglePostHistoryPanel(open: boolean, trigger: HTMLElement | null): void {
    toggleFooterPanel("postHistory", open, () => {
      historyReturnFocus = trigger;
      postHistoryDialog.open();
    });
  }
  function toggleNotificationPanel(open: boolean, trigger: HTMLElement | null): void {
    if (open && !footerSettingShortcutsStore.notificationsEnabled) return;
    toggleFooterPanel("notifications", open, () => {
      notificationReturnFocus = trigger;
      notificationDialog.open();
    });
  }
  function toggleSettingsPanel(open: boolean): void {
    if (open && staleAssetReloadRequired) {
      requestStaleReloadPrompt();
      return;
    }
    toggleFooterPanel("settings", open, handleOpenSettingsFromFooter);
  }
  let notificationTargetInput = $state("");
  $effect(() => { if (!showComposerTargetDialogStore.value) notificationTargetInput = ""; });
  const composerTargetDialog = createDialogVisibilityHandlers(
    showComposerTargetDialogStore,
  );
  // `?target=` の ID を、起動処理（ロック中の鍵の解除案内と、起動中に届いた親ページの操作の反映を含む）とほかのモーダルが済んでから開く。
  let urlComposerTargetStartupSettled = $state(false);
  // dialogStore のダイアログに加え、App 側で開閉を持つモーダルと Nosskey の承認も見る。
  function isAnyAppModalOpen(): boolean {
    return isAnyDialogOpen()
      || appModalBarrier.active
      || customEmojiPickerOpen
      || pollDialogOpen
      || showLastAccountLogoutConfirm
      || showStaleAssetReloadPrompt
      || transientComponentLoadFailure !== null
      || showReferenceImageFullscreen;
  }
  function isUrlComposerTargetLaunchBlocked(): boolean {
    return !urlComposerTargetStartupSettled
      || isSwitchingAccount
      || isLoggingOut
      || showTransitionOverlay
      // 親クライアントのログイン待ちの間は、保留中の composer.setContext がまだ反映されていない。
      || isLoadingParentClient
      || isAnyAppModalOpen();
  }
  const urlComposerTargetLaunch = createUrlComposerTargetLaunchController({
    isBlocked: isUrlComposerTargetLaunchBlocked,
    hasComposerContext: () => hasDraftComposerContext || !!reactionComposerState.value,
    hasPendingDialogHistoryEntry: () =>
      appRuntimeEnvironment.historyEnabled
      && typeof window !== "undefined"
      && !!window.history.state?.modalId,
    onceHistoryPop: (callback) => {
      if (typeof window === "undefined") return () => {};
      window.addEventListener("popstate", callback, { once: true });
      return () => window.removeEventListener("popstate", callback);
    },
    open: (input) => {
      notificationTargetInput = input;
      composerTargetDialog.open();
    },
  });
  $effect(() => {
    isUrlComposerTargetLaunchBlocked();
    untrack(() => urlComposerTargetLaunch.evaluate());
  });
  $effect(() => () => urlComposerTargetLaunch.dispose());
  const addAccountDialog = createDialogVisibilityHandlers(
    showAddAccountDialogStore,
  );
  function invalidatePendingAccountScopedAsyncState(): void {
    closeZapDialog();
    notificationDialogRef?.invalidateSession();
    showNotificationDialogStore.set(false);
    postHistoryDialogRef?.invalidateSession();
    customEmojiStore.invalidatePendingLoads();
    uploadDestinationStore.invalidatePendingOperations();
    invalidatePendingRelayConfigOperations();
  }
  function clearAccountScopedAsyncState(): void {
    zapSignerDirectory.clear();
    notificationDialogRef?.invalidateSession();
    showNotificationDialogStore.set(false);
    postHistoryDialogRef?.invalidateSession();
    customEmojiStore.reset();
    uploadDestinationStore.reset();
    resetRelayConfigStore();
  }
  const appAccountSessionController = createAppAccountSessionController({
    getIsSwitchingAccount: () => isSwitchingAccount,
    setIsSwitchingAccount: (next) => {
      isSwitchingAccount = next;
    },
    getIsLoggingOut: () => isLoggingOut,
    setIsLoggingOut: (next) => {
      isLoggingOut = next;
    },
    setProfileLoading: (next) => {
      isLoadingProfileStore.set(next);
    },
    getAuthStateSnapshot: () => authState.value,
    getCurrentRxNostr: () => rxNostr,
    setCurrentRxNostr: (next) => {
      rxNostr = next;
    },
    disposeNostrSession,
    nip46Service,
    parentClientService: parentClientAuthService,
    accountManager,
    nosskey: nosskeyEnabled ? {
      getGeneration: () => authTransitionGeneration,
      isGenerationCurrent: isAuthTransitionCurrent,
      beginSwitchTransition: () => beginAuthTransition({ invalidateSession: true }),
      readPublicKey: readNosskeyPublicKey,
      reportError: reportNosskeyError,
      setConfirming: (confirming) => { nosskeyConfirming = confirming; },
    } : undefined,
    restoreManagedAccountSession,
    restoreAccount: (pubkeyHex, type) =>
      authService.restoreAccount(pubkeyHex, type),
    handlePostAuth,
    resetUploadDisplayState,
    invalidatePendingAccountScopedAsyncState,
    clearAccountScopedAsyncState,
    clearPersistedPostHistoryListingSnapshots:
      clearRegisteredPersistedPostHistoryListingSnapshots,
    logoutAccountFromAuthService: (pubkeyHex, options) =>
      authService.logoutAccount(pubkeyHex, {
        notifyParentClient: options.notifyParentClient,
      }),
    resolveLogoutAccountAction,
    clearAuthState,
    setGuestProfile: (profile) => {
      profileDataStore.set(profile);
    },
    setProfileLoaded: (next) => {
      profileLoadedStore.set(next);
    },
    initializeNostr: () => initializeNostr(),
    setSecretKey: (next) => {
      secretKey = next;
    },
    refreshAccountList,
    reloadWindow: () => window.location.reload(),
    closeLogoutDialog: logoutDialog.close,
    logger: console,
  });
  const appAccountDialogController = createAppAccountDialogController({
    accountManager,
    requestLogoutAccount: (pubkeyHex) => logoutAccount(pubkeyHex),
    closeLogoutDialog: logoutDialog.close,
    getPendingLastLogoutPubkey: () => pendingLastLogoutPubkey,
    setPendingLastLogoutPubkey: (next) => {
      pendingLastLogoutPubkey = next;
    },
    setLastAccountLogoutError: (next) => {
      lastAccountLogoutError = next;
    },
    setShowTransitionOverlay: (next) => {
      showTransitionOverlay = next;
    },
    getIsLoggingOut: () => isLoggingOut,
    setIsLoggingOut: (next) => {
      isLoggingOut = next;
    },
    setShowLastAccountLogoutConfirm: (next) => {
      showLastAccountLogoutConfirm = next;
    },
    resetUploadDisplayState,
    invalidatePendingAccountScopedAsyncState,
    clearAccountScopedAsyncState,
    clearPersistedPostHistoryListingSnapshots:
      clearRegisteredPersistedPostHistoryListingSnapshots,
    getCurrentRxNostr: () => rxNostr,
    setCurrentRxNostr: (next) => {
      rxNostr = next;
    },
    disposeNostrSession,
    logoutLastAccount: (pubkeyHex) => authService.logoutLastAccount(pubkeyHex),
    reloadWindow: () => window.location.reload(),
    logger: console,
  });

  // --- 秘密鍵のロック解除（NIP-49 / この端末に保存しない） ---
  let unlockTarget = $state<SecretKeyUnlockTarget | null>(null);
  let unlockPasskeyAvailable = $state(false);
  // Whether the login dialog offers to protect an nsec with a new passkey.
  let passkeyStorageAvailable = $state(false);
  $effect(() => {
    if (!showLoginDialogStore.value && !showAddAccountDialogStore.value) return;
    let active = true;
    void authService.isPasskeyUnlockSupported().then((supported) => {
      if (active) passkeyStorageAvailable = supported;
    });
    return () => {
      active = false;
    };
  });
  const secretKeyUnlockController = createAppSecretKeyUnlockController({
    getSecretKeyStatus: (pubkeyHex) => authService.getSecretKeyStatus(pubkeyHex),
    unlockAccount: (pubkeyHex, password) => authService.unlockAccount(pubkeyHex, password),
    unlockAccountWithPasskey: (pubkeyHex) => authService.unlockAccountWithPasskey(pubkeyHex),
    unlockAccountWithSecretKey: (pubkeyHex, targetSecretKey) =>
      authService.unlockAccountWithSecretKey(pubkeyHex, targetSecretKey),
    switchAccount: (pubkeyHex) => switchAccount(pubkeyHex),
    loginWithUnsavedSecretKey: (targetSecretKey) => {
      beginAuthTransition();
      return appAuthLoginController.saveSecretKey(targetSecretKey, authTransitionGeneration, { storage: "none" });
    },
    openDialog: (target) => {
      unlockTarget = target;
      unlockPasskeyAvailable = false;
      if (target.mode !== "secret-key" && authService.hasPasskeyUnlock(target.pubkeyHex)) {
        void authService.isPasskeyUnlockSupported().then((supported) => {
          // $state proxies the target, so compare by account rather than identity.
          if (unlockTarget?.pubkeyHex === target.pubkeyHex && unlockTarget.mode === target.mode) {
            unlockPasskeyAvailable = supported;
          }
        });
      }
      showUnlockDialogStore.set(true);
    },
  });

  // 設定画面から、ログイン中の nsec アカウントの鍵の保存方式を変える
  const secretKeyStorage: SettingsSecretKeyStorage = {
    getStatus: (pubkeyHex) => authService.getSecretKeyStatus(pubkeyHex),
    change: async (pubkeyHex, options) => {
      const profile = accountProfileCacheStore.value.get(pubkeyHex);
      const result = await authService.changeSecretKeyStorage(pubkeyHex, {
        ...options,
        displayName: profile?.displayName || profile?.name || "",
      });
      return result.success ? undefined : (result.error ?? "error_saving");
    },
    exportNcryptsec: async (pubkeyHex, options) => {
      const result = await authService.exportNcryptsec(pubkeyHex, options);
      return result.success ? { ncryptsec: result.ncryptsec } : { error: result.error };
    },
    passkey: {
      isSupported: () => authService.isPasskeyUnlockSupported(),
      has: (pubkeyHex) => authService.hasPasskeyUnlock(pubkeyHex),
      enable: async (pubkeyHex, currentPassword) => {
        const profile = accountProfileCacheStore.value.get(pubkeyHex);
        const result = await authService.enablePasskeyUnlock(pubkeyHex, {
          currentPassword,
          displayName: profile?.displayName || profile?.name || "",
        });
        return result.success ? undefined : (result.error ?? "passkey_failed");
      },
      disable: (pubkeyHex) => {
        const result = authService.disablePasskeyUnlock(pubkeyHex);
        return result.success ? undefined : (result.error ?? "error_saving");
      },
    },
  };

  function closeUnlockDialog(): void {
    showUnlockDialogStore.set(false);
  }

  /** ロック解除の「別の方法でログイン」: フッターのパネル切り替えと同じく、そのままログインへ */
  function openLoginAfterUnlockDialog(): void {
    if (!closeOtherFooterPanels("login")) return;
    loginDialog.open();
  }

  const getSecretKeyStorage = (pubkeyHex: string) => authService.getSecretKeyStorageMode(pubkeyHex);

  // Saved accounts the unlock dialog offers instead of the locked one. Nosskey
  // accounts need their own approval flow, so they are switched to from the
  // profile dialog only.
  let unlockOtherAccounts = $derived.by((): UnlockDialogOtherAccount[] => {
    const target = unlockTarget?.pubkeyHex;
    if (!showUnlockDialogStore.value || !target) return [];
    return accountListStore.value
      .filter((account) => account.pubkeyHex !== target && account.type !== "nosskey")
      .map((account) => {
        const profile = accountProfileCacheStore.value.get(account.pubkeyHex);
        return {
          pubkeyHex: account.pubkeyHex,
          type: account.type,
          displayName: profile?.displayName || profile?.name || "",
          picture: profile?.picture || "",
          keyStorage: account.type === "nsec"
            ? getSecretKeyStorage(account.pubkeyHex)
            : null,
        };
      });
  });

  /** Gives up on the locked account and signs in with another saved one. */
  function switchFromUnlockDialog(pubkeyHex: string): void {
    closeUnlockDialog();
    // Closing pops the dialog's history entry asynchronously; switch after it,
    // like the login dialog does. A locked account opens its own unlock dialog.
    setTimeout(() => void switchAccount(pubkeyHex), 50);
  }

  /** The login button: an active account waiting for its key is unlocked first. */
  function openLoginOrUnlockDialog(): void {
    if (!isAuthenticated && secretKeyUnlockController.promptIfLocked(accountManager.getActiveAccountPubkey())) {
      return;
    }
    loginDialog.open();
  }

  /** The welcome dialog's login button: it has already closed itself. */
  function openLoginFromWelcomeDialog(): void {
    // Closing pops the dialog's history entry asynchronously; open after it.
    setTimeout(openLoginOrUnlockDialog, 50);
  }
  function getInitialNip46ConnectRelayCandidates(): string[] {
    return nip46ConnectUiUtilsModule
      ? nip46ConnectUiUtilsModule.resolveInitialNip46ConnectionRelayCandidates(
          appRuntimeEnvironment.storage,
        )
      : [];
  }

  function resetPendingNip46State(
    options: { preserveError?: boolean } = {},
  ): void {
    nip46AuthFlowCoordinator.resetPendingState(options);
  }

  async function cancelPendingNip46Auth(
    session: PendingNip46AuthSession | null = pendingNip46AuthSession,
    options: { preserveError?: boolean } = {},
  ): Promise<void> {
    await nip46AuthFlowCoordinator.cancelPendingAuth(session, options);
  }

  function handleLoginDialogClose(): void {
    loginDialog.close();
    void cancelPendingNip46Auth();
  }

  function handleAddAccountDialogClose(): void {
    addAccountDialog.close();
    void cancelPendingNip46Auth();
  }

  async function handleNostrConnectStart(
    relayCandidates: string[],
  ): Promise<string | undefined> {
    beginAuthTransition();
    return nip46AuthFlowCoordinator.handleNostrConnectStart(relayCandidates);
  }

  function handleNostrConnectCancel(): void {
    void nip46AuthFlowCoordinator.cancelPendingAuth();
  }

  let draftLimitConfirmError = $state(false);

  const draftComposerController = createDraftComposerController({
    getEditorHtml: () => postComponentRef?.getEditorHtml?.(),
    getGalleryItems: () => mediaGalleryStore.getItems(),
    getChannelContextState: () => channelContextState.value,
    getChannelContextProvenance: () => channelContextProvenanceState.value,
    getReplyQuoteState: () => replyQuoteState.value,
    getPubkeyHex: () => draftPubkeyHex,
    saveDraft,
    saveDraftWithReplaceOldest,
    openDraftLimitConfirm: () => {
      draftLimitConfirmError = false;
      showDraftLimitConfirmStore.set(true);
    },
    closeDraftLimitConfirm: () => showDraftLimitConfirmStore.set(false),
    logger: console,
    isGalleryMode: () => !mediaFreePlacementStore.value,
    document: appRuntimeEnvironment.document ?? document,
    clearGallery: () => mediaGalleryStore.clearAll(),
    addGalleryItem: (item) => mediaGalleryStore.addItem(item),
    loadDraftContent: (content) => {
      postComponentRef?.loadDraftContent(content);
    },
    appendMediaToEditor: (items) => {
      postComponentRef?.appendMediaToEditor(items);
    },
    generateMediaItemId,
    restoreChannelContext: (channelData) => {
      channelContextApplyController.applyDraft({
        channelData,
        rxNostr,
        relayConfig: relayConfigStore.value,
      });
    },
    clearChannelContext: () => channelContextApplyController.clear(),
    restoreReplyQuote,
    clearReplyQuote,
  });

  function notifyInboundInteractionsSaved(parentEventIds: string[]): void {
    latestInboundInteractionSave = {
      revision: (latestInboundInteractionSave?.revision ?? 0) + 1,
      parentEventIds,
    };
  }

  const postHistoryInboundReplyReconciliation =
    usePostHistoryInboundReplyReconciliation({
      getIsAuthenticated: () => isAuthenticated,
      getPubkeyHex: () => authState.value?.pubkey ?? null,
      getRxNostr: () => rxNostr,
      getRelayConfig: () => relayConfigStore.value,
      onSavedInboundInteractions: notifyInboundInteractionsSaved,
    });

  useNotifications({
    getEnabled: () => footerSettingShortcutsStore.notificationsEnabled,
    getOwner: () => isAuthenticated && !isSwitchingAccount && !isLoggingOut ? authState.value?.pubkey ?? null : null,
    getRxNostr: () => rxNostr,
    getRelayConfig: () => relayConfigStore.value,
    reconcileDirectReplyCandidates: postHistoryInboundReplyReconciliation.reconcileDirectReplyCandidates,
  });

  $effect(() => {
    if (!footerSettingShortcutsStore.notificationsEnabled) {
      notificationDialogRef?.invalidateSession();
      showNotificationDialogStore.set(false);
      return;
    }
    if (showNotificationDialogStore.value) {
      if (blockUnloadedComponentWhileStale(NotificationDialogComponent, () => showNotificationDialogStore.set(false))) return;
      void loadNotificationDialog();
    }
  });

  usePostHistoryInboundInteractionsRealtime({
    getNotificationsEnabled: () => footerSettingShortcutsStore.notificationsEnabled,
    getIsAuthenticated: () => isAuthenticated,
    getPubkeyHex: () => authState.value?.pubkey ?? null,
    getRxNostr: () => rxNostr,
    getRelayConfig: () => relayConfigStore.value,
    onSavedInboundInteractions: notifyInboundInteractionsSaved,
    reconcileDirectReplyCandidates:
      postHistoryInboundReplyReconciliation.reconcileDirectReplyCandidates,
  });

  const repostOperation = usePostRepostOperation({ getPubkey: () => authState.value.pubkey,
    getRxNostr: () => rxNostr, onSaved: (ids) => handleSavedSelfPosts(ids) });

  async function handleSavedSelfPosts(eventIds: string[]): Promise<void> {
    await postHistoryInboundReplyReconciliation.notifySelfPostsSaved(eventIds);
    latestAuthoredSelfPostSave = {
      revision: (latestAuthoredSelfPostSave?.revision ?? 0) + 1,
      eventIds,
    };
  }

  usePostHistoryAuthoredPostsRealtime({
    getIsAuthenticated: () => isAuthenticated,
    getPubkeyHex: () => authState.value?.pubkey ?? null,
    getRxNostr: () => rxNostr,
    getRelayConfig: () => relayConfigStore.value,
    onSavedSelfPosts: handleSavedSelfPosts,
  });

  $effect(() => {
    const auth = authState.value;
    const runtime = rxNostr;
    const generation = authTransitionGeneration;
    const canUseLocalRelay = !isSwitchingAccount && !isLoggingOut && auth.type !== "npub";
    return postHistoryLocalRelayService.configureSession({
      ownerPubkeyHex: canUseLocalRelay && auth.isAuthenticated && runtime ? auth.pubkey : null,
      url: settingsStore.localRelayUrl,
      isActive: () => authState.value === auth && rxNostr === runtime
        && authTransitionGeneration === generation && auth.isAuthenticated
        && !isSwitchingAccount && !isLoggingOut,
    });
  });

  usePostHistoryVisibilityResumeSync({
    getIsAuthenticated: () => isAuthenticated,
    getPubkeyHex: () => authState.value?.pubkey ?? null,
    getRxNostr: () => rxNostr,
    getRelayConfig: () => relayConfigStore.value,
    getReconciliationPubkeyHex: () =>
      postHistoryInboundReplyReconciliation.state.activePubkeyHex,
    reconcileDirectReplyCandidates:
      postHistoryInboundReplyReconciliation.reconcileDirectReplyCandidates,
    onSavedSelfPosts: handleSavedSelfPosts,
  });

  usePostHistoryForegroundPeriodicSync({
    getIsAuthenticated: () => isAuthenticated,
    getPubkeyHex: () => authState.value?.pubkey ?? null,
    getRxNostr: () => rxNostr,
    getRelayConfig: () => relayConfigStore.value,
    getReconciliationPubkeyHex: () =>
      postHistoryInboundReplyReconciliation.state.activePubkeyHex,
    reconcileDirectReplyCandidates:
      postHistoryInboundReplyReconciliation.reconcileDirectReplyCandidates,
    onSavedSelfPosts: handleSavedSelfPosts,
  });

  $effect(() => {
    if ($locale && localeInitialized) {
      void loadPostComponent();
    }
  });

  let startupAuthenticationSettled = $state(
    !appRuntimeEnvironment.autoLoginNip07Enabled,
  );
  let initializationNotified = false;
  $effect(() => {
    if (
      !$locale
      || !localeInitialized
      || !startupAuthenticationSettled
      || initializationNotified
    ) return;
    initializationNotified = true;
    onInitialized();
  });

  // Lazy-load each dialog surface when it opens; while stale assets are pending,
  // an unloaded surface is closed and the reload prompt is shown instead.
  const lazyDialogSurfaces: ReadonlyArray<{
    isOpen: () => boolean;
    getComponent: () => unknown;
    close: () => void;
    load: () => Promise<unknown>;
  }> = [
    {
      isOpen: () => showLoginDialogStore.value || showAddAccountDialogStore.value,
      getComponent: () => LoginDialogComponent,
      close: () => {
        showLoginDialogStore.set(false);
        showAddAccountDialogStore.set(false);
      },
      load: loadLoginDialog,
    },
    {
      isOpen: () => showUnlockDialogStore.value,
      getComponent: () => UnlockDialogComponent,
      close: () => showUnlockDialogStore.set(false),
      load: loadUnlockDialog,
    },
    { isOpen: () => showLogoutDialogStore.value, getComponent: () => ProfileComponent, close: () => showLogoutDialogStore.set(false), load: loadProfileDialog },
    { isOpen: () => showSettingsDialogStore.value, getComponent: () => SettingsDialogComponent, close: () => showSettingsDialogStore.set(false), load: loadSettingsDialog },
    { isOpen: () => showWelcomeDialogStore.value, getComponent: () => WelcomeDialogComponent, close: () => showWelcomeDialogStore.set(false), load: loadWelcomeDialog },
    { isOpen: () => showDraftListDialogStore.value, getComponent: () => DraftListDialogComponent, close: () => showDraftListDialogStore.set(false), load: loadDraftListDialog },
    { isOpen: () => showPostHistoryDialogStore.value, getComponent: () => PostHistoryDialogComponent, close: () => showPostHistoryDialogStore.set(false), load: loadPostHistoryDialog },
    { isOpen: () => showComposerTargetDialogStore.value, getComponent: () => ComposerTargetDialogComponent, close: () => showComposerTargetDialogStore.set(false), load: loadComposerTargetDialog },
    { isOpen: () => showZapDialogStore.value, getComponent: () => ZapDialogComponent, close: closeZapDialog, load: loadZapDialog },
    {
      isOpen: () => customEmojiPickerOpen,
      getComponent: () => CustomEmojiPickerComponent,
      close: () => {
        customEmojiPickerOpen = false;
      },
      load: loadCustomEmojiPicker,
    },
  ];

  // One effect per surface keeps each dependency set independent, as before.
  for (const surface of lazyDialogSurfaces) {
    $effect(() => {
      if (!surface.isOpen()) return;
      if (blockUnloadedComponentWhileStale(surface.getComponent(), surface.close)) return;
      void surface.load();
    });
  }

  async function initializeNostr(pubkeyHex?: string): Promise<void> {
    await runInitializeNostrSession({
      pubkeyHex,
      relayAuth: relayAuthModeForLogin(authState.value.type),
      relayListUpdatedStore: {
        value: relayListUpdatedStore.value,
        set: (value: number) => relayListUpdatedStore.set(value),
      },
      setRelayManager,
      onRelayConfigSaved: (pubkeyHex, relayConfig) =>
        saveRelayConfigToStorage(pubkeyHex, relayConfig ?? {}),
      hostRelayConfig,
      onSession: (session) => {
        rxNostr = session.rxNostr;
        relayProfileService = session.relayProfileService;
        void flushPendingReplyQuoteHydrationWhenRuntimeReady();
      },
    });
  }

  /**
   * 認証成功後の共通処理: Nostr初期化 → リレー・プロフィール取得 → ストア更新
   */
  async function handlePostAuth(
    pubkeyHex: string,
    options: { generation?: number; profileRelayHints?: string[] } = {},
  ): Promise<void> {
    const generation = options.generation ?? authTransitionGeneration;
    const authType = authState.value.type;
    if (appDisposed || generation !== authTransitionGeneration || authState.value.pubkey !== pubkeyHex) return;
    const abort = new AbortController();
    postAuthAbort?.abort();
    postAuthAbort = abort;
    let publishedSession: NostrSessionBootstrap | undefined;
    let settleStartupProfile!: () => void;
    const startupProfileSettled = new Promise<void>((resolve) => { settleStartupProfile = resolve; });
    abort.signal.addEventListener("abort", () => settleStartupProfile(), { once: true });
    const isCurrent = () => !appDisposed && !abort.signal.aborted && postAuthAbort === abort
      && authState.value.pubkey === pubkeyHex && authState.value.type === authType
      && (!publishedSession || rxNostr === publishedSession.rxNostr);
    if (!isCurrent()) return;
    if (readyAuthSession && readyAuthSession.pubkeyHex !== pubkeyHex) {
      zapSignerDirectory.clear();
    }
    readyAuthSession = null;
    rxNostr = disposeNostrSession(rxNostr);
    relayProfileService = undefined;
    const session = await completePostAuthBootstrap({
      pubkeyHex,
      relayAuth: relayAuthModeForLogin(authType),
      profileRelayHints: options.profileRelayHints,
      closeAuthDialogs: () => {
        nip46AuthFlowCoordinator.resetPendingState();
        loginDialog.close();
        addAccountDialog.close();
      },
      relayListUpdatedStore: {
        value: relayListUpdatedStore.value,
        set: (value: number) => relayListUpdatedStore.set(value),
      },
      setRelayManager,
      onRelayConfigSaved: (pubkeyHex, relayConfig) =>
        saveRelayConfigToStorage(pubkeyHex, relayConfig ?? {}),
      profileDataStore,
      profileLoadedStore,
      isLoadingProfileStore,
      accountManager,
      accountListStore,
      accountProfileCacheStore,
      hostRelayConfig,
      isCurrent,
      profileLoadMode: appRuntimeEnvironment.runtimeKind === "web-component" && isBootstrappingApp
        ? "blocking" : "background",
      signal: abort.signal,
      onProfileFetchStatusChange: (pending) => {
        profileFetchPending = pending;
        if (!pending) settleStartupProfile();
      },
    });

    if (!isCurrent()) {
      disposeNostrSession(session.rxNostr);
      return;
    }
    rxNostr = session.rxNostr;
    relayProfileService = session.relayProfileService;
    publishedSession = session;
    readyAuthSession = { pubkeyHex, authType, runtime: session.rxNostr };
    const follows = createFollowListSession(session.rxNostr, pubkeyHex, abort.signal);
    followListSession = follows;
    void follows.refresh(false);
    startOwnReplaceableSync({
      pubkeyHex,
      rxNostr: session.rxNostr,
      relayProfileService: session.relayProfileService,
      followList: follows,
      customEmoji: customEmojiStore,
      applyProfile: (profile) => applyProfileToStores({
        pubkeyHex,
        profile,
        profileDataStore,
        profileLoadedStore,
        accountProfileCacheStore,
      }),
      canApplyRelays: () => !editorState.postStatus.sending,
      profileReady: startupProfileSettled,
      signal: abort.signal,
      isCurrent,
    });
    void flushPendingReplyQuoteHydrationWhenRuntimeReady();
  }

  /** アカウントリストストアを保存済みプロフィールキャッシュから同期 */
  function refreshAccountList(): void {
    void syncAccountStores({
      accountManager,
      accountListStore,
      accountProfileCacheStore,
    });
  }

  function syncParentClientAccount(pubkeyHex: string): void {
    if (accountManager.hasAccount(pubkeyHex) && accountManager.getAccountType(pubkeyHex) !== "npub") {
      accountManager.setActiveAccount(pubkeyHex);
      return;
    }

    accountManager.addAccount(pubkeyHex, "parentClient");
  }

  async function activateParentClientAuth(
    options: {
      silent?: boolean;
      timeoutMs?: number;
    } = {},
  ): Promise<string | undefined> {
    return appAuthLoginController.activateParentClientAuth(options);
  }

  function getReplyQuoteApplyParams() {
    return {
      rxNostr,
      relayConfig: relayConfigStore.value,
      setReplyQuote,
      updateReferencedEvent,
      initializeReplyNotificationRecipients,
      setReplyQuoteError,
    };
  }

  const channelContextApplyController = createChannelContextApplyController({
    getCurrentChannelContext: () => channelContextState.value,
    getChannelContextOwnerToken,
    setChannelContext: (context, provenance, ownerToken) =>
      setChannelContextWithProvenance(context, provenance, ownerToken),
    setRuntimeState: setChannelContextRuntimeState,
    clearChannelContext,
    logger: console,
  });

  const composerTargetApplyController = createComposerTargetApplyController({
    captureReactionOwnership: () => {
      const auth = authState.value;
      const runtime = rxNostr;
      const instance = currentEditorStore.value;
      const reaction = reactionComposerState.value;
      const reply = replyQuoteState.value.reply;
      const quotes = replyQuoteState.value.quotes;
      const channel = channelContextState.value;
      const manualOpen = showComposerTargetDialogStore.value;
      const historyOpen = showPostHistoryDialogStore.value;
      return () => authState.value === auth && rxNostr === runtime
        && currentEditorStore.value === instance && !!instance && !editorState.postStatus.sending
        && reactionComposerState.value === reaction && replyQuoteState.value.reply === reply
        && replyQuoteState.value.quotes === quotes && channelContextState.value === channel
        && showComposerTargetDialogStore.value === manualOpen && showPostHistoryDialogStore.value === historyOpen;
    },
    prepareReactionTarget: async target => {
      if (!rxNostr) return null;
      const result = await postHistoryContextFetchService.fetchEventById(rxNostr, { eventId: target.eventId,
        authorHint: target.authorPubkey, relayHints: target.relayHints, relayConfig: relayConfigStore.value }).promise;
      return result.event ? { event: result.event, relayHints: [...(result.relayUrl ? [result.relayUrl] : []), ...target.relayHints] } : null;
    },
    startChannelContextQuery: (query) =>
      channelContextApplyController.applyExternal({
        query,
        source: "manual",
        rxNostr,
        relayConfig: relayConfigStore.value,
      }),
    applyReplyQuoteQuery,
    hydrateReplyQuoteReferences,
    getReplyQuoteApplyParams: () => getReplyQuoteApplyParams(),
    clearChannelContext: () => channelContextApplyController.clear(),
    hasReplyOrQuotes: () =>
      replyQuoteState.value.reply !== null ||
      replyQuoteState.value.quotes.length > 0,
    clearReplyQuote,
    clearReplyReference,
    addQuoteReference,
    focusEditor: () => {
      focusEditorElement(".tiptap-editor", 100);
    },
    logger: console,
  });

  const appEmbedController = createAppEmbedController({
    composerInput: {
      get: () =>
        postComponentRef
          ? {
              resetContent: () => postComponentRef?.resetPostContent?.(),
              insertText: (content: string) =>
                postComponentRef?.insertTextContent?.(content),
            }
          : null,
    },
    sharedContent: {
      clearUrlQueryContentStore,
      updateUrlQueryContentStore,
    },
    composerContextApply: {
      applyReplyQuoteSelection: (query) => {
        const references = applyReplyQuoteSelection({
          replyQuoteQuery: query,
          setReplyQuote,
        });
        return references;
      },
      hydrateReplyQuoteReferences: (references, runtime, preloadedEvents, preloadedProfiles) =>
        hydrateReplyQuoteReferences({
          references,
          preloadedEvents,
          preloadedProfiles,
          rxNostr: runtime.rxNostr,
          relayConfig: runtime.relayConfig,
          updateReferencedEvent,
          initializeReplyNotificationRecipients,
          setReplyQuoteError,
          applyPreloadedAuthorPreviewPresentation,
        }),
      applyPreloadedAuthorPreviewPresentation,
      clearReplyQuote,
      applyChannelContextQuery: (query, runtime) => {
        channelContextApplyController.applyExternal({
          query,
            source: appRuntimeEnvironment.externalInputEnabled ? "iframe" : "manual",
          rxNostr: runtime.rxNostr,
          relayConfig: runtime.relayConfig,
        });
      },
      clearChannelContext: () => channelContextApplyController.clear(),
    },
    settingsApply: {
      applySettings: async (payload: EmbedIframeSettingsSetPayload) => {
        const appliedColors = themeColorStore.applyExternalSettings({
          forcedAccentColor: payload.accentColor,
          forcedBaseColor: payload.baseColor,
        });
        const applied = settingsStore.applyParentSettings(
          payload,
          "parentForced",
        ) as AppEmbedAppliedSettingKey[];
        applied.push(...appliedColors as AppEmbedAppliedSettingKey[]);
        if (payload.uploadEndpoint !== undefined) {
          await uploadDestinationsRepository.applyUploadEndpointPreference({
            endpoint: payload.uploadEndpoint,
            mode: "forced",
            pubkeyHex: null,
          });
          applied.push("uploadEndpoint");
        }

        return applied;
      },
    },
    notificationPort: {
      notifyComposerContextApplied: (requestId: string) =>
        notificationPort.notifyComposerContextApplied(requestId),
      notifyComposerContextError: (error, requestId: string) =>
        notificationPort.notifyComposerContextError(
          {
            code: error.code,
            ...(error.message ? { message: error.message } : {}),
          },
          requestId,
        ),
      notifyComposerContextUpdated: (payload) =>
        notificationPort.notifyComposerContextUpdated(payload),
      notifySettingsApplied: (applied, requestId: string) =>
        notificationPort.notifySettingsApplied([...applied], requestId),
      notifySettingsError: (error, requestId: string) =>
        notificationPort.notifySettingsError(
          {
            code: error.code,
            ...(error.message ? { message: error.message } : {}),
          },
          requestId,
        ),
    },
    runtime: {
      isBootstrappingApp: () => isBootstrappingApp,
      isParentClientTransitioning: () => pendingParentClientGeneration === authTransitionGeneration,
      getReplyQuoteState: () => replyQuoteState.value,
      getChannelContextState: () => channelContextState.value,
      getChannelContextProvenance: () => channelContextProvenanceState.value,
      getRuntimeSnapshot: () => ({
        rxNostr,
        relayConfig: relayConfigStore.value,
      }),
    },
    storage: {
      getEmbedStorageSnapshot: async () => {
        const result = await embedStorageService.get([...EMBED_STORAGE_KEYS]);
        return result.values ?? {};
      },
      applyEmbedStorageSnapshot: (values) => ({
        appliedKeys: embedStorageService.applySnapshotToLocalStorage(values),
      }),
      applyStoredSettingsSnapshot: () => {
        settingsStore.applyStoredSnapshot();
        themeColorStore.reload();
        footerSettingShortcutsStore.reload();
      },
      persistEmbedStorageKeys: () => {
        embedStorageService.persistLocalStorageKeys([...EMBED_STORAGE_KEYS]);
      },
    },
    logger: {
      warn: (message: string, meta?: unknown) => {
        console.warn(message, meta);
      },
      error: (message: string, meta?: unknown) => {
        console.error(message, meta);
      },
    },
  });

  async function flushPendingReplyQuoteHydrationWhenRuntimeReady(): Promise<void> {
    if (!rxNostr || pendingParentClientGeneration === authTransitionGeneration) {
      return;
    }

    await appEmbedController.flushPendingReplyQuoteHydration();
  }

  const appParentClientSyncController = createAppParentClientSyncController({
    isBootstrappingApp: () => isBootstrappingApp,
    hasPendingParentAuth: () => parentClientAuthCoordinator.hasPendingRequest(),
    hasPendingParentClientTransition: () => appAuthLoginController.hasPendingParentClientTransition(),
    isCurrentParentClientRuntime: (pubkeyHex) => {
      const currentPubkey = authState.value?.pubkey;
      const connectedPubkey = parentClientAuthService.getUserPubkey();

      if (
        authState.value?.type !== "parentClient" ||
        !parentClientAuthService.isConnected() ||
        !currentPubkey ||
        !connectedPubkey || !rxNostr || readyAuthSession?.runtime !== rxNostr
      ) {
        return false;
      }

      if (!pubkeyHex) {
        return currentPubkey === connectedPubkey;
      }

      return currentPubkey === pubkeyHex && connectedPubkey === pubkeyHex;
    },
    activateParentClientAuth,
    flushPendingComposerAction: () =>
      appEmbedController.flushPendingComposerAction(),
    logger: console,
  });

  // Parent client login/logout の保留処理と embed action の flush をまとめる coordinator.
  async function flushPendingRemoteParentClientAndEmbedActions(): Promise<void> {
    if (appDisposed) return;
    await appParentClientSyncController.flushPendingRemoteParentClientAndEmbedActions();
  }

  /** Public in-process embedding seam used by the Web Component root. */
  export async function setEmbedContext(payload: unknown): Promise<void> {
    await appEmbedController.applyComposerContext(payload);
  }

  /** Public in-process embedding seam used by the Web Component root. */
  export async function setEmbedSettings(
    payload: EmbedSettingsSetPayload,
  ): Promise<ReadonlyArray<AppEmbedAppliedSettingKey>> {
    return appEmbedController.applySettings(payload);
  }

  const uploadHostFile = createLazyHostUpload({
    isEditorBusy: () =>
      editorState.isUploading || editorState.isSubmitPending || editorState.postStatus.sending,
  });

  /** Full Web Component upload path. It deliberately avoids Composer upload UI state. */
  export async function uploadFileForHost(
    file: File,
    options: { signal: AbortSignal },
  ): Promise<EHagakiUploadResult> {
    return await uploadHostFile(file, options.signal);
  }

  /** Public in-process editor control used by the Direct Web Component root. */
  export function focusEditor(): void {
    postComponentRef?.focusEditor?.();
  }

  /** Public in-process editor control used by the Direct Web Component root. */
  export function blurEditor(): void {
    postComponentRef?.blurEditor?.();
  }

  async function handleRemoteParentClientLogin(
    pubkeyHex: string | null,
  ): Promise<void> {
    await appParentClientSyncController.handleRemoteParentClientLogin(
      pubkeyHex,
    );
  }

  async function handleRemoteParentClientLogout(
    pubkeyHex: string | null,
  ): Promise<void> {
    if (authState.value.type === "parentClient" && (!pubkeyHex || authState.value.pubkey === pubkeyHex)) beginAuthTransition({ invalidateSession: true });
    await appAccountSessionController.handleRemoteParentClientLogout(pubkeyHex);
  }

  // --- 秘密鍵認証・保存処理 ---
  async function saveSecretKey(options: SecretKeyLoginOptions = {}): Promise<string | undefined> {
    beginAuthTransition();
    return appAuthLoginController.saveSecretKey(secretKey, authTransitionGeneration, options);
  }

  /**
   * 指定アカウントのログアウト（マルチアカウント対応）
   */
  async function logoutAccount(
    pubkeyHex: string,
    options: { closeDialog?: boolean; notifyParentClient?: boolean } = {},
  ) {
    const currentPubkey = authState.value.pubkey || accountManager.getActiveAccountPubkey();
    if (currentPubkey === pubkeyHex) beginAuthTransition({ invalidateSession: true });
    await appAccountSessionController.logoutAccount(pubkeyHex, options);
  }

  async function handleNip46IdentityMismatch(pubkeyHex: string): Promise<void> {
    if (appDisposed) return;
    await appAccountSessionController.handleNip46IdentityMismatch(pubkeyHex, {
      beforeConverge: () => beginAuthTransition({ invalidateSession: true }),
    });
  }

  async function handleAccountsChangedElsewhere(): Promise<void> {
    if (appDisposed) return;
    await appAccountSessionController.handleAccountsChangedElsewhere({
      beforeConverge: () => beginAuthTransition({ invalidateSession: true }),
    });
  }

  function requestLogoutAccount(pubkeyHex: string) {
    appAccountDialogController.requestLogoutAccount(pubkeyHex);
  }

  function cancelLastAccountLogout() {
    appAccountDialogController.cancelLastAccountLogout();
  }

  async function confirmLastAccountLogout() {
    await appAccountDialogController.confirmLastAccountLogout();
  }

  /**
   * アカウント切替
   */
  async function switchAccount(pubkeyHex: string): Promise<boolean> {
    if (isSwitchingAccount) return false;
    // An account whose key is encrypted or not saved needs it first; the
    // unlock dialog switches once it has the key.
    const unlock = secretKeyUnlockController.getUnlockTarget(pubkeyHex);
    if (unlock) {
      appAccountDialogController.openAfterProfileDialogClose(() => secretKeyUnlockController.promptIfLocked(unlock.pubkeyHex));
      return false;
    }
    beginAuthTransition({ invalidateSession: true });
    return appAccountSessionController.switchAccount(pubkeyHex);
  }

  /**
   * プロフィールからアカウント追加パネルへ切り替える。
   * フッターのパネル切り替えと同じく、戻る履歴をアカウント追加へ引き継ぐ。
   */
  function handleAddAccount() {
    if (!closeOtherFooterPanels("addAccount")) return;
    addAccountDialog.open();
  }

  /** アカウント追加の見出しの戻るボタン。プロフィールへ切り替える */
  function handleBackFromAddAccount() {
    if (!closeOtherFooterPanels("profile")) return;
    logoutDialog.open();
  }

  async function handleNip07Login(): Promise<string | undefined> {
    beginAuthTransition();
    const generation = authTransitionGeneration;
    return appAuthInteractionController.handleNip07Login(
      () => !appDisposed && authTransitionGeneration === generation,
    );
  }

  async function handleParentClientLogin(): Promise<string | undefined> {
    return appAuthLoginController.handleParentClientLogin();
  }

  async function handleNip46Login(
    bunkerUrl: string,
  ): Promise<string | undefined> {
    beginAuthTransition();
    const generation = authTransitionGeneration;
    return appAuthInteractionController.handleNip46Login(
      bunkerUrl,
      () => isAuthTransitionCurrent(generation),
    );
  }

  $effect(() => {
    appAuthEffectController.runAuthenticatedCustomEmojiPrefetch(
      authState.value,
    );
  });

  let localeInitialized = $state(false);

  onMount(() => {
    const unregisterNosskeyApprovalHost = nosskeyEnabled
      ? registerNosskeyApprovalHost(ensureNosskeyApprovalLayer)
      : () => {};
    const overlayScopeTarget = appRuntimeEnvironment.overlayTarget;
    overlayScopeTarget.classList.add("ehagaki-app-root");

    if (hostRelayConfig) {
      applyHostRelayConfig(hostRelayConfig);
    }

    if (appRuntimeEnvironment.externalInputEnabled) {
      ({ parentClientAvailable } = initializeEmbedRuntimeServices({
        locationSearch: window.location.search,
        parentClientAuthService,
        embedComposerContextService,
        embedSettingsService,
        embedStorageService,
        embedIndexedDbService,
        onEmbedStorageReady: () => {
          void appEmbedController.initializeEmbedStorageSync();
        },
      }));
    }

    const cleanupRuntimeBindings = setupAppRuntimeBindings({
      parentClientAvailable,
      parentClientAuthService,
      embedComposerContextService,
      embedSettingsService,
      onReplyQuoteChanged,
      onChannelContextChanged,
      handleRemoteParentClientLogin,
      handleRemoteParentClientLogout,
      handleRemoteComposerSetContext: (payload, requestId) =>
        appEmbedController.handleRemoteComposerSetContext(payload, requestId),
      handleRemoteSettingsSet: (payload, requestId) =>
        appEmbedController.handleRemoteSettingsSet(
          payload as Parameters<
            typeof appEmbedController.handleRemoteSettingsSet
          >[0],
          requestId,
        ),
      notifySettingsError: (error, requestId) =>
        notificationPort.notifySettingsError(
          typeof error === "string"
            ? { code: "settings_apply_failed", message: error }
            : error as { code: "settings_apply_failed"; message?: string },
          requestId,
        ),
      notifyComposerContextUpdatedIfChanged: () =>
        appEmbedController.notifyComposerContextUpdatedIfChanged(),
    });

    if (!nip07ExtensionAvailable) {
      new Nip07AuthService(window).waitForExtension(3000).then((found) => {
        if (found) nip07ExtensionAvailable = true;
      });
    }

    const getExternalInputBootstrapParams = (): Omit<
      RunExternalInputBootstrapParams,
      "sharedError"
    > => ({
      sharedMediaStore,
      setSharedMediaError,
      consumeFirstVisitFlag,
      showWelcomeDialog: welcomeDialog.open,
      updateUrlQueryContentStore,
      openComposerTargetInput: (input) => urlComposerTargetLaunch.setPending(input),
      applyChannelContextQuery: (query) => {
        channelContextApplyController.applyExternal({
          query,
          source: "url",
          rxNostr,
          relayConfig: relayConfigStore.value,
        });
      },
      setReplyQuote,
      updateReferencedEvent,
      initializeReplyNotificationRecipients,
      setReplyQuoteError,
      rxNostr,
      relayConfig: relayConfigStore.value,
      locationHref: window.location.href,
      // Recovery resumes media shared to the installed PWA. Embedded iframes
      // must not pick up media left over from a same-site standalone session.
      allowSharedMediaRecovery: appRuntimeEnvironment.runtimeKind === "standalone",
    });

    void runAppInitializationBootstrap({
      reloadSettings: () => {
        settingsStore.reload();
        themeColorStore.reload();
      },
      locationSearch: window.location.search,
      clearSharedMediaError,
      waitForLocale: waitLocale,
      markLocaleInitialized: () => {
        localeInitialized = true;
      },
      initializeAuth: async () => {
        startupAuthResult = await authService.initializeAuth();
        return startupAuthResult;
      },
      resolveAuthenticatedSession: appRuntimeEnvironment.autoLoginNip07Enabled
        ? async (current) => {
            startupAuthResult = await resolveNip07AutoLoginSession(current, {
              authenticateWithNip07: (identity) =>
                authService.authenticateWithNip07ForAutoLogin(identity),
              console,
            });
            return startupAuthResult;
          }
        : undefined,
      handleAuthenticated: handlePostAuth,
      initializeGuestSession: () => initializeNostr(),
      stopProfileLoading: () => isLoadingProfileStore.set(false),
      refreshAccountList,
      markAuthInitialized: () => authService.markAuthInitialized(),
      getExternalInputBootstrapParams,
      externalInputEnabled: appRuntimeEnvironment.externalInputEnabled,
      console,
    }).finally(() => {
      isBootstrappingApp = false;
      if (appRuntimeEnvironment.autoLoginNip07Enabled) {
        startupAuthenticationSettled = true;
      }
      // The selected account kept its selection because its key is locked
      // or not saved here: ask for it rather than staying a guest silently.
      if (!isAuthenticated && !isAnyDialogOpen()) {
        secretKeyUnlockController.promptIfLocked(accountManager.getActiveAccountPubkey());
      }
      const recoveryCheck = {
        startupAuthResult,
        activePubkey: accountManager.getActiveAccountPubkey(),
        getAccountType: (pubkey: string) => accountManager.getAccountType(pubkey),
        isAuthenticated,
      };
      if (shouldStartDelayedNip07RecoveryAfterStartup(recoveryCheck)) {
        delayedNip07Recovery.start(recoveryCheck.activePubkey);
      }
      void flushPendingRemoteParentClientAndEmbedActions().finally(() => {
        void flushPendingReplyQuoteHydrationWhenRuntimeReady();
        appEmbedController.notifyComposerContextUpdatedIfChanged();
        // 起動中に親ページから届いた composer.setContext を反映してから `?target=` を判定する。
        urlComposerTargetStartupSettled = true;
      });
    });

    const cleanupVisibilityHandler = registerNip46VisibilityHandler({
      document: appRuntimeEnvironment.document ?? document,
      authState,
      nip46Service,
      console,
    });

    nip46Service.setIdentityMismatchHandler(handleNip46IdentityMismatch);

    const cleanupCrossTabAccountSync =
      appRuntimeEnvironment.runtimeKind === "standalone" && appRuntimeEnvironment.window
        ? registerCrossTabAccountSync({
            window: appRuntimeEnvironment.window,
            storage: appRuntimeEnvironment.storage,
            onAccountsChanged: () => void handleAccountsChangedElsewhere(),
          })
        : () => {};

    return () => {
      unregisterNosskeyApprovalHost();
      cleanupCrossTabAccountSync();
      beginAuthTransition({ invalidateSession: true });
      appDisposed = true;
      readyAuthSession = null;
      mentionPreviewProfiles.dispose();
      overlayScopeTarget.classList.remove("ehagaki-app-root");
      cleanupVisibilityHandler();
      nip46Service.setIdentityMismatchHandler(null);
      cleanupRuntimeBindings();
      composerTargetApplyController.dispose();
      channelContextApplyController.dispose();
      if (hostRelayConfig) {
        clearHostRelayConfig();
      }
      rxNostr = disposeNostrSessionIfDisposable(rxNostr);
      void cancelPendingNip46Auth(undefined, { preserveError: true });
      void nip46Service.disconnect();
      delayedNip07Recovery.dispose();
    };
  });

  const appSharedContentController = createAppSharedContentController({
    sharedMediaStore,
    clearSharedMediaStore,
    setSharedMediaError,
    acknowledgeSharedMedia,
    sharedMediaRepository,
    composeSharedText,
    getComposer: () => postComponentRef,
    logger: console,
    requiresExplicitMediaUpload: () => authState.value.type === "nosskey",
    isMediaAuthenticationPending: () => nosskeyEnabled && !isAuthInitialized
      && authState.value.type === "none" && authService.hasNosskeyStartupCandidate(),
  });

  $effect(() => {
    // Revisit deferred files when startup finishes. Shared text can be
    // applied immediately, including while authentication is in progress.
    void isAuthInitialized;
    void appSharedContentController.consumeSharedContent();
  });

  // URLクエリコンテンツをエディターに挿入
  $effect(() => {
    if (
      urlQueryContentStore.received &&
      urlQueryContentStore.content &&
      postComponentRef
    ) {
      postComponentRef.insertTextContent(urlQueryContentStore.content);
      clearUrlQueryContentStore();
    }
  });

  function handlePostSuccess(result?: PostResult) {
    // 投稿成功時にfooter情報を全て削除
    resetUploadDisplayState();
    latestPostedEvent = result?.event ?? null;
  }

  function handleResetPostContent() {
    clearReactionTarget('reset');
    postComponentRef?.resetPostContent();
    clearReplyQuote();
    channelContextApplyController.clear();
  }

  // --- 下書き機能ハンドラ---
  async function handleSaveDraft() {
    if (reactionComposerState.value) return { status: 'not-saveable' as const };
    return draftComposerController.saveDraftFromComposer();
  }

  async function handleConfirmPendingDraftSave() {
    draftLimitConfirmError = false;
    const result = await draftComposerController.confirmPendingDraftSave();
    if (result.status === "failed") {
      draftLimitConfirmError = true;
    }
  }

  function handleCancelPendingDraftSave() {
    draftLimitConfirmError = false;
    draftComposerController.cancelPendingDraftSave();
  }

  function handleApplyDraft(draft: Draft) {
    clearReactionTarget('reset');
    draftComposerController.applyDraftToComposer(draft);
  }

  /** A profile or channel has no replies: mention the person, or post to the channel. */
  function applyMetadataTarget(target: ComposerEventTarget): boolean {
    if (target.kind === PROFILE_METADATA_KIND) {
      const pubkey = target.authorPubkey;
      return canApplyMention && !!pubkey && applyProfileMention({
        pubkey,
        relayHints: sanitizeProfileRelayHints(target.relayHints).slice(0, 3),
        label: profileMentionLabel(pubkey, profileMetadataCache.getReactiveEntry(pubkey)?.profile),
      });
    }
    return composerTargetApplyController.applyChannel({ ...target,
      channelQuery: { eventId: target.eventId, relayHints: target.relayHints } });
  }

  async function handlePostHistoryReply(post: PostHistoryRecord): Promise<boolean> {
    if (isMetadataKind(post.kind)) {
      return post.deletedAt === undefined && applyMetadataTarget({ ...buildPostHistoryComposerEventTarget(post),
        relayHints: [...(post.fetchedRelays ?? []), ...post.acceptedRelays, ...post.relayHints] });
    }
    return postHistoryDialogApplyController.applyReply(post);
  }

  function handlePostHistoryQuote(post: PostHistoryRecord): boolean {
    return postHistoryDialogApplyController.applyQuote(post);
  }

  async function handlePostHistoryReaction(post: PostHistoryRecord): Promise<boolean> {
    if (post.deletedAt !== undefined) return false;
    const target = buildPostHistoryComposerEventTarget(post);
    target.relayHints = [...(post.fetchedRelays ?? []), ...post.acceptedRelays, ...post.relayHints];
    const applied = await composerTargetApplyController.applyReaction(target);
    if (applied) resetPostStatus();
    return applied;
  }

  // The Zap dialog opens over the history, notification or target dialog and leaves it open.
  let zapTarget = $state.raw<{ event: NostrEvent; relayHints: string[] } | null>(null);
  function handlePostHistoryZap(post: PostHistoryRecord): void {
    if (post.deletedAt !== undefined || !post.rawEvent || typeof post.rawEvent !== "object") return;
    zapTarget = {
      event: post.rawEvent as NostrEvent,
      relayHints: [...(post.fetchedRelays ?? []), ...post.acceptedRelays, ...post.relayHints],
    };
    showZapDialogStore.set(true);
  }
  function closeZapDialog(): void {
    showZapDialogStore.set(false);
    zapTarget = null;
  }
  const zapPostHandler = $derived(isPublicKeyLogin ? undefined : handlePostHistoryZap);

  function handleReactionResult(result: PostReactionResult): void {
    resetUploadDisplayState();
    if (result.cacheSaved && result.targetEventId) notifyInboundInteractionsSaved([result.targetEventId]);
    reactionSaveFailure = result.retryInput ? result : null;
  }

  async function retryReactionSave(): Promise<void> {
    const result = reactionSaveFailure;
    if (!result) return;
    const auth = authState.value;
    const saved = await postReactionService.retrySave(result);
    if (authState.value !== auth || reactionSaveFailure !== result) return;
    if (saved) {
      reactionSaveFailure = null;
      if (result.targetEventId) notifyInboundInteractionsSaved([result.targetEventId]);
    }
  }

  function handleComposerTargetApply(
    action: ComposerTargetAction,
    target: ComposerEventTarget,
  ): boolean | Promise<boolean> {
    if (action === 'reaction') return composerTargetApplyController.applyReaction(target).then(applied => {
      if (applied) resetPostStatus();
      return applied;
    });
    if (action === "reply") {
      if (isMetadataKind(target.kind)) return applyMetadataTarget(target);
      return composerTargetApplyController.applyReply(target);
    }
    if (action === "quote") {
      return composerTargetApplyController.applyQuote(target);
    }
    return composerTargetApplyController.applyChannel(target);
  }

  function getProfileMentionItems(query: string): ProfileMentionCandidate[] {
    if (!hasPostingCapability || followListSession?.ownerPubkey !== authState.value.pubkey) return [];
    return followListSession?.getSuggestions(query) ?? [];
  }

  const profileMentionSource: ProfileMentionSource = {
    readProfile: pubkey => profileMetadataCache.getReactiveEntry(pubkey)?.profile,
    getInlineLoader: () => {
      const runtime = hasPostingCapability ? rxNostr : undefined;
      return (mention, signal) => profileMetadataCache.getProfile(mention.pubkey, {
        rxNostr: runtime,
        signal,
        allowBackgroundRefresh: false,
        additionalRelays: mergeHostReadDefaultsWithHints(
          mention.relayHints, RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT,
        ) ?? mention.relayHints,
      });
    },
  };

  function applyProfileMention(mention: ProfileMentionCandidate): boolean {
    if (!hasPostingCapability || !postComponentRef?.insertProfileMention(mention)) return false;
    focusEditorElement(".tiptap-editor", 100);
    return true;
  }

  function handlePreloadPostHistoryDialog(): void {
    void preloadPostHistoryDialog();
  }

  // バルーンメッセージフック
  const balloon = useBalloonMessage(
    () => $_,
    () => localeInitialized,
    { getSuccessReady: () => deliveryFeedback.successReady },
  );
  const showHeaderBalloonMessage = $derived(
    settingsStore.showMascot && settingsStore.showFlavorText,
  );
  useReplyQuoteProfileSync({
    getRelayProfileService: () => relayProfileService,
    getReplyQuoteState: () => replyQuoteState.value,
    onReplyQuoteChanged,
    createController: (service) =>
      createReplyQuoteProfileSyncController({
        relayProfileService: service,
        updateAuthorProfile,
        updateReplyNotificationRecipientProfile,
        logger: console,
      }),
  });
  useProfileProjectionSync({
    getRelayProfileService: () => relayProfileService,
    getCurrentPubkey: () => authState.value?.pubkey || null,
    getAccountPubkeys: () => accountListStore.value.map((account) => account.pubkeyHex),
    applyCurrentProfile: (profile) => {
      profileDataStore.set(profile);
      profileLoadedStore.set(true);
    },
    applyAccountProfile: (pubkeyHex, profile) => {
      accountProfileCacheStore.setProfile(pubkeyHex, {
        name: profile.name,
        displayName: profile.displayName,
        picture: profile.picture,
      });
    },
  });

  // --- 設定ダイアログからのリレー・プロフィール・フォローリスト再取得 ---
  async function handleRefreshRelaysAndProfile() {
    if (!isAuthenticated || !authState.value.pubkey) return;
    const auth = authState.value;
    const pubkeyHex = auth.pubkey;
    if (!relayProfileService) {
      await initializeNostr(pubkeyHex);
    }

    if (authState.value !== auth || !relayProfileService) return;
    const service = relayProfileService;
    const isCurrent = () => !appDisposed && authState.value === auth && service === relayProfileService;
    const follows = followListSession;

    await refreshRelaysAndProfileForAccount({
      pubkeyHex,
      relayProfileService: service,
      profileDataStore,
      profileLoadedStore,
      accountProfileCacheStore,
      isCurrent,
    }).catch(() => undefined);
    if (isCurrent() && follows?.ownerPubkey === pubkeyHex) return follows.refresh(true);
  }

  function recordCustomEmojiUse(emoji: CustomEmojiSelection): void {
    const pubkey = authState.value?.pubkey;
    if (!pubkey) return;

    void customEmojiUsageStore.recordUse({ pubkey, emoji });
  }

  function handleCustomEmojiSelect(emoji: CustomEmojiSelection): void {
    if (editorState.postStatus.sending) {
      return;
    }

    const inserted = postComponentRef?.insertCustomEmoji?.({
      identityKey: emoji.identityKey,
      shortcode: emoji.shortcode,
      src: emoji.src,
      setAddress: emoji.setAddress,
    });
    if (inserted) recordCustomEmojiUse(emoji);
  }
</script>

{#if $locale && localeInitialized}
  {#if nosskeyEnabled && NosskeyApprovalLayerComponent}
    <NosskeyApprovalLayerComponent />
  {/if}
  <Tooltip.Provider>
    <main class="ehagaki-app-root" tabindex="-1">
      <div class="main-content">
        <HeaderComponent
          deliveryProgress={deliveryFeedback.mascot}
          onResetPostContent={handleResetPostContent}
          onShowDraftList={draftListDialog.open}
          onPreloadDialog={preloadDialogCode}
          onChooseTarget={() => { urlComposerTargetLaunch.cancel(); composerTargetDialog.open(); }}
          canResetPostContent={hasDraftComposerContext || undefined}
          balloonMessage={showHeaderBalloonMessage
            ? balloon.finalMessage
            : null}
          compactMessage={showHeaderBalloonMessage
            ? null
            : balloon.compactMessage}
          showMascot={settingsStore.showMascot}
          {showTestLabel}
          showFlavorText={showHeaderBalloonMessage}
        />
        <div
          class="composer-scroll-region"
          bind:this={composerScrollRegionEl}
        >
          <div
            class="composer-scroll-content"
            bind:this={composerScrollContentEl}
          >
            {#if effectiveChannelContextState.value && ChannelContextPreviewComponent}
              <div class="composer-block composer-reference-block">
                <ChannelContextPreviewComponent
                  channel={effectiveChannelContextState.value}
                  runtime={channelContextRuntimeState.value}
                  pictureCacheEligible={isChannelPictureCacheEligible(
                    channelContextRuntimeState.value,
                    channelContextProvenanceState.value,
                  )}
                  onClear={() => channelContextApplyController.clear()}
                />
              </div>
            {/if}
            {#if reactionComposerState.value}
              <div class="composer-block composer-reference-block">
                <ReactionTargetPreview target={reactionComposerState.value}
                  profileService={relayProfileService}
                  onClear={() => { clearReactionTarget(); resetPostStatus(); }}
                  emojiLoadStateByUrl={composerReferenceEmojiState.emojiLoadStateByUrl}
                  emojiImageMetaByUrl={composerReferenceEmojiState.emojiImageMetaByUrl} />
              </div>
            {/if}
            {#if reactionSaveFailure}
              <div class="composer-block" role="status">
                <p>{$_('reaction.saveFailed')}</p>
                <Button onClick={retryReactionSave}>{$_('reaction.retrySave')}</Button>
              </div>
            {/if}
            {#snippet composerReferenceQuoteCards(eventId: string)}
              <QuotePreviewList previews={composerReferenceQuotes.getQuotePreviews(eventId)}
                getModel={composerReferenceQuotes.getModel}
                getNestedPreviews={composerReferenceQuotes.getNestedQuotePreviews}
                getNestedModel={composerReferenceQuotes.getNestedModel}
                getSensitiveBodyLoader={(event, relayHints) => createLazySensitivePayloadBodyLoader({
                  ownerPubkey: authState.value.pubkey, structure: event, relayHints, rxNostr,
                  relayConfig: relayConfigStore.value })}
                emojiLoadStateByUrl={composerReferenceEmojiState.emojiLoadStateByUrl}
                emojiImageMetaByUrl={composerReferenceEmojiState.emojiImageMetaByUrl}
                onImageOpen={handleReferenceImageOpen}
                onRetry={composerReferenceQuotes.retryQuotePreview} />
            {/snippet}
            {#snippet replyReferenceQuoteCards()}
              {#if replyQuoteState.value.reply?.referencedEvent}
                {@render composerReferenceQuoteCards(replyQuoteState.value.reply.referencedEvent.id)}
              {/if}
            {/snippet}
            {#if replyQuoteState.value.reply}
              <div class="composer-block composer-reference-block">
                <ReplyQuotePreview
                  reference={replyQuoteState.value.reply}
                  mode="reply"
                  model={getComposerReferencePreviewModel(
                    replyQuoteState.value.reply,
                  )}
                  zapRecipientName={getComposerReferenceZapRecipientName(
                    replyQuoteState.value.reply,
                  )}
                  zapSignerStatus={getComposerReferenceZapSignerStatus(
                    replyQuoteState.value.reply,
                  )}
                  loadSensitiveBody={createLazySensitivePayloadBodyLoader({
                    ownerPubkey: authState.value.pubkey,
                    structure: replyQuoteState.value.reply.referencedEvent,
                    relayHints: replyQuoteState.value.reply.relayHints,
                    rxNostr,
                    relayConfig: relayConfigStore.value,
                  })}
                  emojiLoadStateByUrl={composerReferenceEmojiState.emojiLoadStateByUrl}
                  emojiImageMetaByUrl={composerReferenceEmojiState.emojiImageMetaByUrl}
                  onImageOpen={handleReferenceImageOpen}
                  quotes={hasComposerReferenceQuotes(replyQuoteState.value.reply)
                    ? replyReferenceQuoteCards : undefined}
                  onToggleReplyNotification={(pubkey, enabled) =>
                    setReplyNotificationRecipientEnabled(
                      replyQuoteState.value.reply!.eventId,
                      pubkey,
                      enabled,
                    )}
                  onClear={clearReplyReference}
                />
              </div>
            {/if}
            <div
              class={[
                "composer-block composer-post-block",
                { "responsive-gallery": appRuntimeEnvironment.runtimeKind === "standalone" },
              ]}
              data-composer-block="post"
            >
              <div class="composer-post-layout">
                {#if PostComponent}
                  <PostComponent
                    bind:this={postComponentRef}
                    {rxNostr}
                    hasStoredKey={isAuthenticated && !isPublicKeyLogin}
                    hasPostingCapability={hasPostingCapability}
                    {isSwitchingAccount}
                    profilePending={profileFetchPending}
                    availableComposerHeight={postAvailableComposerHeight}
                    minEditorHeight={postEditorMinHeight}
                    onPostSuccess={handlePostSuccess}
                    storeSignedEventsFn={appRuntimeEnvironment.runtimeKind === "standalone"
                      ? (inputs, isActive) => postHistoryLocalRelayService.storeSignedEventsBestEffort(inputs, isActive)
                      : undefined}
                    onReactionResult={handleReactionResult}
                    onCustomEmojiSelect={recordCustomEmojiUse}
                    {getProfileMentionItems}
                    {profileMentionSource}
                    {resolvePollQuote}
                    {onEditorEmptyChange}
                    {notificationPort}
                    {normalUploadFiles}
                  />
                {/if}
                {#if customEmojiPickerOpen && CustomEmojiPickerComponent}
                  <div
                    class="custom-emoji-picker-region"
                    bind:this={customEmojiPickerRegionEl}
                  >
                    <CustomEmojiPickerComponent
                      {rxNostr}
                      pubkey={authState.value.pubkey}
                      open={customEmojiPickerOpen}
                      maxHeight={customEmojiPickerMaxHeight}
                      onSelect={handleCustomEmojiSelect}
                      customEmojiUsageItems={customEmojiUsageForCurrentAccount
                        ? customEmojiUsageStore.items
                        : []}
                      customEmojiUsageReady={customEmojiUsageForCurrentAccount &&
                        !customEmojiUsageStore.loading}
                      onMoveCaretLeft={() =>
                        postComponentRef?.moveCaretLeft?.()}
                      onMoveCaretRight={() =>
                        postComponentRef?.moveCaretRight?.()}
                      onDeleteBackward={() =>
                        postComponentRef?.deleteBackward?.()}
                      onInsertLineBreak={() =>
                        postComponentRef?.insertLineBreak?.()}
                    />
                  </div>
                {/if}
              </div>
            </div>
            {#each replyQuoteState.value.quotes as quote (quote.eventId)}
              {#snippet quoteReferenceQuoteCards()}
                {#if quote.referencedEvent}
                  {@render composerReferenceQuoteCards(quote.referencedEvent.id)}
                {/if}
              {/snippet}
              <div class="composer-block composer-reference-block">
                <ReplyQuotePreview
                  reference={quote}
                  mode="quote"
                  model={getComposerReferencePreviewModel(quote)}
                  zapRecipientName={getComposerReferenceZapRecipientName(quote)}
                  zapSignerStatus={getComposerReferenceZapSignerStatus(quote)}
                  loadSensitiveBody={createLazySensitivePayloadBodyLoader({
                    ownerPubkey: authState.value.pubkey,
                    structure: quote.referencedEvent,
                    relayHints: quote.relayHints,
                    rxNostr,
                    relayConfig: relayConfigStore.value,
                  })}
                  emojiLoadStateByUrl={composerReferenceEmojiState.emojiLoadStateByUrl}
                  emojiImageMetaByUrl={composerReferenceEmojiState.emojiImageMetaByUrl}
                  onImageOpen={handleReferenceImageOpen}
                  quotes={hasComposerReferenceQuotes(quote) ? quoteReferenceQuoteCards : undefined}
                  quoteNotificationEnabled={quote.quoteNotificationEnabled}
                  onToggleQuoteNotification={(enabled) =>
                    setQuoteNotificationEnabled(quote.eventId, enabled)}
                  onClear={() => removeQuoteReference(quote.eventId)}
                />
              </div>
            {/each}
          </div>
        </div>
      </div>
      <ReasonInput />
      <KeyboardButtonBar
        postLoading={editorState.postStatus.sending || (editorState.postStatus.success && !deliveryFeedback.successReady)}
        onUploadImage={() => postComponentRef?.openFileDialog()}
        onPostButtonTap={() => balloon.showTips()}
        {customEmojiPickerOpen}
        hasPostingCapability={hasPostingCapability}
        mediaEnabled={true}
        customEmojiEnabled={isAuthenticated && !isPublicKeyLogin}
        onCustomEmojiPickerOpenChange={(open) => (customEmojiPickerOpen = open)}
        pollAvailable={true}
        {pollDisabled}
        onOpenPollDialog={(trigger) => {
          pollReturnFocus = trigger;
          pollDialogOpen = true;
        }}
        onUploadFile={() => postComponentRef?.openAttachmentFileDialog()}
        fileAttachmentAvailable={true}
        fileAttachmentDisabled={!!reactionComposerState.value}
      />
      {#if pollDialogOpen}
        <PollDialog
          bind:open={pollDialogOpen}
          returnFocus={pollReturnFocus}
          onSubmit={(draft) => postComponentRef?.publishPoll(draft) ?? Promise.resolve(undefined)}
        />
      {/if}
      {#if showNosskeyNotice || showSharedUpload}
        <div class="nosskey-floating">
          {#if showNosskeyNotice}
            <div class="nosskey-notice">
              <NosskeyNotice reconnecting={nosskeyConfirming}
                onReconnect={authState.value.type === "nosskey" ? () => void appAccountSessionController.confirmNosskeyAccount(authState.value.pubkey) : undefined} />
            </div>
          {/if}
          {#if showSharedUpload}
            <div class="nosskey-shared-upload" role="status">
              <span>{$_("nosskey.shared_pending", { values: { count: sharedMediaStore.files.length } })}</span>
              <Button variant="primary" shape="rounded" className="nosskey-shared-upload-button"
                onClick={() => void appSharedContentController.consumeSharedContent(true)}>
                <span class="svg-icon upload-icon" aria-hidden="true"></span>
                <span>{$_("nosskey.upload_shared")}</span>
              </Button>
            </div>
          {/if}
        </div>
      {/if}
      <FooterComponent
        profilePending={profileFetchPending}
        {isAuthenticated}
        {isAuthInitialized}
        {isSwitchingAccount}
        swNeedRefresh={appRuntimeEnvironment.serviceWorkerEnabled &&
          ($swNeedRefresh || staleAssetReloadRequired)}
        loginOpen={showLoginDialogStore.value || showUnlockDialogStore.value}
        onToggleLogin={toggleLoginPanel}
        onPreloadPostHistoryDialog={handlePreloadPostHistoryDialog}
        onPreloadDialog={preloadDialogCode}
        postHistoryOpen={showPostHistoryDialogStore.value}
        notificationOpen={showNotificationDialogStore.value}
        onToggleNotification={toggleNotificationPanel}
        onTogglePostHistory={togglePostHistoryPanel}
        profileOpen={showLogoutDialogStore.value ||
          showAddAccountDialogStore.value ||
          showUnlockDialogStore.value ||
          (isAuthenticated && showLoginDialogStore.value)}
        settingsOpen={showSettingsDialogStore.value}
        onToggleProfile={toggleProfilePanel}
        onToggleSettings={toggleSettingsPanel}
      />
      <ConfirmDialog
        open={showStaleAssetReloadPrompt}
        onOpenChange={(open) => (showStaleAssetReloadPrompt = open)}
        title={$_("staleAsset.reload_required_title")}
        description={$_("staleAsset.reload_required_description")}
        confirmLabel={$_("staleAsset.reload")}
        cancelLabel={$_("common.cancel")}
        confirmVariant="primary"
        closeOnConfirm={false}
        onConfirm={handleReloadConfirmation}
        onCancel={() => (showStaleAssetReloadPrompt = false)}
      />
      <ConfirmDialog
        open={transientComponentLoadFailure !== null}
        onOpenChange={(open) => {
          if (!open) transientComponentLoadFailure = null;
        }}
        title={$_("staleAsset.temporary_error_title")}
        description={$_("staleAsset.temporary_error_description")}
        confirmLabel={$_("staleAsset.reload")}
        cancelLabel={$_("common.cancel")}
        confirmVariant="primary"
        closeOnConfirm={false}
        onConfirm={handleReloadConfirmation}
        onCancel={() => (transientComponentLoadFailure = null)}
      />
      {#if showUnlockDialogStore.value && unlockTarget && UnlockDialogComponent}
        {@const unlockProfile = accountProfileCacheStore.value.get(unlockTarget.pubkeyHex)}
        <UnlockDialogComponent
          bind:this={unlockDialogRef}
          show={showUnlockDialogStore.value}
          pubkeyHex={unlockTarget.pubkeyHex}
          displayName={unlockProfile?.displayName || unlockProfile?.name || ""}
          mode={unlockTarget.mode}
          onClose={closeUnlockDialog}
          onUnlock={(input) => secretKeyUnlockController.unlock(unlockTarget!, input)}
          onUseAnotherMethod={openLoginAfterUnlockDialog}
          passkeyAvailable={unlockPasskeyAvailable}
          onUnlockWithPasskey={() => secretKeyUnlockController.unlockWithPasskey(unlockTarget!)}
          otherAccounts={unlockOtherAccounts}
          onSwitchAccount={switchFromUnlockDialog}
        />
      {/if}
      {#if showLoginDialogStore.value && LoginDialogComponent}
        <LoginDialogComponent
          bind:this={loginDialogRef}
          show={showLoginDialogStore.value}
          bind:secretKey
          onClose={handleLoginDialogClose}
          onSave={saveSecretKey}
          onParentClientLogin={handleParentClientLogin}
          onNosskeyLogin={nosskeyEnabled ? appAuthLoginController.handleNosskeyLogin : undefined}
          nosskeyBusy={nosskeyLoginStatus !== "idle"}
          onCancelNosskeyLogin={nosskeyLoginStatus === "confirming" ? appAuthLoginController.cancelNosskeyLogin : undefined}
          onNip07Login={handleNip07Login}
          onNip46Login={handleNip46Login}
          onNostrConnectStart={handleNostrConnectStart}
          onNostrConnectCancel={handleNostrConnectCancel}
          isParentClientAvailable={parentClientAvailable}
          {isLoadingParentClient}
          isNip07ExtensionAvailable={nip07ExtensionAvailable}
          {isLoadingNip07}
          {isLoadingNip46}
          isPreparingNip46NostrConnect={isLoadingNip46 &&
            hasPendingNip46AuthSession &&
            pendingNip46ConnectionUri === null}
          isWaitingNip46NostrConnect={hasPendingNip46AuthSession &&
            pendingNip46ConnectionUri !== null}
          {isHandshakeStartedNip46NostrConnect}
          nip46NostrConnectUri={pendingNip46ConnectionUri}
          {nip46NostrConnectErrorMessage}
          initialNostrConnectRelayCandidates={getInitialNip46ConnectRelayCandidates()}
          localNsecAuthEnabled={appRuntimeEnvironment.localNsecAuthEnabled}
          publicKeyAuthEnabled={appRuntimeEnvironment.publicKeyAuthEnabled}
          {passkeyStorageAvailable}
        />
      {/if}
      <RelayDeliveryToasts rows={deliveryFeedback.bars} onDismiss={deliveryFeedback.dismiss} />
      {#if showTransitionOverlay}
        <div class="transition-overlay"></div>
      {/if}
      {#if showAddAccountDialogStore.value && LoginDialogComponent}
        <LoginDialogComponent
          bind:this={addAccountDialogRef}
          show={showAddAccountDialogStore.value}
          bind:secretKey
          onClose={handleAddAccountDialogClose}
          onSave={saveSecretKey}
          onParentClientLogin={handleParentClientLogin}
          onNosskeyLogin={nosskeyEnabled ? appAuthLoginController.handleNosskeyLogin : undefined}
          nosskeyBusy={nosskeyLoginStatus !== "idle"}
          onCancelNosskeyLogin={nosskeyLoginStatus === "confirming" ? appAuthLoginController.cancelNosskeyLogin : undefined}
          onNip07Login={handleNip07Login}
          onNip46Login={handleNip46Login}
          onNostrConnectStart={handleNostrConnectStart}
          onNostrConnectCancel={handleNostrConnectCancel}
          isParentClientAvailable={parentClientAvailable}
          {isLoadingParentClient}
          isNip07ExtensionAvailable={nip07ExtensionAvailable}
          {isLoadingNip07}
          {isLoadingNip46}
          isPreparingNip46NostrConnect={isLoadingNip46 &&
            hasPendingNip46AuthSession &&
            pendingNip46ConnectionUri === null}
          isWaitingNip46NostrConnect={hasPendingNip46AuthSession &&
            pendingNip46ConnectionUri !== null}
          {isHandshakeStartedNip46NostrConnect}
          nip46NostrConnectUri={pendingNip46ConnectionUri}
          {nip46NostrConnectErrorMessage}
          initialNostrConnectRelayCandidates={getInitialNip46ConnectRelayCandidates()}
          isAddAccountMode={true}
          onBack={handleBackFromAddAccount}
          localNsecAuthEnabled={appRuntimeEnvironment.localNsecAuthEnabled}
          publicKeyAuthEnabled={appRuntimeEnvironment.publicKeyAuthEnabled}
          {passkeyStorageAvailable}
        />
      {/if}
      {#if showLogoutDialogStore.value && ProfileComponent}
        <ProfileComponent
          bind:this={profileDialogRef}
          profilePending={profileFetchPending}
          show={showLogoutDialogStore.value}
          onClose={() => { appAccountSessionController.cancelNosskeyConfirmation(); logoutDialog.close(); }}
          onLogout={requestLogoutAccount}
          fallbackRecoveryPubkeyHex={accountManager.getActiveAccountPubkey() ||
            accountManager.getAccounts()[0]?.pubkeyHex ||
            ""}
          onSwitchAccount={switchAccount}
          onSwitchNosskeyAccount={nosskeyEnabled ? appAccountSessionController.switchNosskeyAccount : undefined}
          cancelNosskeySwitch={appAccountSessionController.cancelNosskeyConfirmation}
          nosskeySwitching={nosskeyConfirming}
          onAddAccount={handleAddAccount}
          accounts={accountListStore.value}
          getSecretKeyStorage={getSecretKeyStorage}
          accountProfiles={accountProfileCacheStore.value}
          {isLoggingOut}
          {isSwitchingAccount}
        />
      {/if}
      {#if showLastAccountLogoutConfirm}
        <ConfirmDialog
          open={showLastAccountLogoutConfirm}
          onOpenChange={(open) => {
            if (!open) cancelLastAccountLogout();
          }}
          title={$_("logoutDialog.last_account_reset_confirmation")}
          description={$_("logoutDialog.last_account_reset_warning")}
          confirmLabel={$_("logoutDialog.logout")}
          cancelLabel={$_("logoutDialog.cancel")}
          confirmVariant="danger"
          confirmDisabled={isLoggingOut}
          closeOnConfirm={false}
          onConfirm={confirmLastAccountLogout}
          onCancel={cancelLastAccountLogout}
        >
          <div class="last-account-logout-confirm-content">
            <div class="confirm-dialog-message">
              {$_("logoutDialog.last_account_reset_warning")}
            </div>
            {#if lastAccountLogoutError}
              <div class="last-account-logout-error">
                {$_("logoutDialog.last_account_reset_error")}
              </div>
            {/if}
          </div>
        </ConfirmDialog>
      {/if}
      {#if showWelcomeDialogStore.value && WelcomeDialogComponent}
        <WelcomeDialogComponent
          show={showWelcomeDialogStore.value}
          onClose={welcomeDialog.close}
          {isAuthenticated}
          onLogin={openLoginFromWelcomeDialog}
        />
      {/if}
      {#if showDraftListDialogStore.value && DraftListDialogComponent}
        <DraftListDialogComponent
          show={showDraftListDialogStore.value}
          onClose={draftListDialog.close}
          onApplyDraft={handleApplyDraft}
          onSaveDraft={handleSaveDraft}
          subscribeToDraftSaveCompleted={draftComposerController.subscribeToDraftSaveCompleted}
          canSaveDraft={!reactionComposerState.value && (editorState.canPost || hasDraftComposerContext)}
          pubkeyHex={draftPubkeyHex}
        />
      {/if}
      {#if showNotificationDialogStore.value && NotificationDialogComponent}
        <NotificationDialogComponent bind:this={notificationDialogRef} show={true} readOnly={isPublicKeyLogin}
          pubkeyHex={authState.value?.pubkey ?? null} {rxNostr} relayConfig={relayConfigStore.value}
          returnFocus={notificationReturnFocus} onClose={notificationDialog.close}
          onLoadFailure={handleAppComponentLoadFailure} isStaleAssetReloadRequired={() => staleAssetReloadRequired}
          onReplyPost={handlePostHistoryReply} onReactionPost={handlePostHistoryReaction} onZapPost={zapPostHandler}
          onOpenTarget={(post) => { urlComposerTargetLaunch.cancel(); notificationTargetInput = buildPostHistoryNevent(post, []); composerTargetDialog.open(); }}
          onQuotePost={handlePostHistoryQuote} onRepostPost={repostOperation.execute} repostPending={repostOperation.pending}
          repostSaveFailure={repostOperation.saveFailure} onRetryRepostSave={repostOperation.retrySave}
          reconcileDirectReplyCandidates={postHistoryInboundReplyReconciliation.reconcileDirectReplyCandidates} />
      {/if}
      {#if showPostHistoryDialogStore.value && PostHistoryDialogComponent}
        <PostHistoryDialogComponent bind:this={postHistoryDialogRef} readOnly={isPublicKeyLogin}
          returnFocus={historyReturnFocus} onLoadFailure={handleAppComponentLoadFailure} isStaleAssetReloadRequired={() => staleAssetReloadRequired}
          onRepostPost={isPublicKeyLogin ? undefined : repostOperation.execute} repostPending={repostOperation.pending}
          repostSaveFailure={repostOperation.saveFailure}
          onRetryRepostSave={repostOperation.retrySave}
          show={showPostHistoryDialogStore.value}
          onClose={postHistoryDialog.close}
          onReplyPost={isPublicKeyLogin ? undefined : handlePostHistoryReply}
          onReactionPost={isPublicKeyLogin ? undefined : handlePostHistoryReaction}
          onZapPost={zapPostHandler}
          onQuotePost={isPublicKeyLogin ? undefined : handlePostHistoryQuote}
          pubkeyHex={authState.value?.pubkey ?? null}
          {rxNostr}
          relayConfig={relayConfigStore.value}
          {latestPostedEvent}
          inboundInteractionSave={latestInboundInteractionSave}
          authoredSelfPostSave={latestAuthoredSelfPostSave}
          reconcileInboundDirectReplyCandidates={postHistoryInboundReplyReconciliation.reconcileDirectReplyCandidates}
          notifySavedAuthoredPosts={postHistoryInboundReplyReconciliation.notifySelfPostsSaved}
        />
      {/if}
      {#if showComposerTargetDialogStore.value && ComposerTargetDialogComponent}
        <ComposerTargetDialogComponent
          readOnly={isPublicKeyLogin}
          onRepostPost={repostOperation.execute} repostPending={repostOperation.pending}
          repostSaveFailure={repostOperation.saveFailure}
          onRetryRepostSave={repostOperation.retrySave}
          initialInput={notificationTargetInput}
          show={showComposerTargetDialogStore.value}
          onClose={composerTargetDialog.close}
          onApply={handleComposerTargetApply}
          onApplyMention={applyProfileMention}
          {canApplyMention}
          inboundInteractionSave={latestInboundInteractionSave}
          {rxNostr}
          relayConfig={relayConfigStore.value}
          profileService={relayProfileService}
          pubkeyHex={authState.value?.pubkey ?? null}
          onZapPost={zapPostHandler}
        />
      {/if}
      {#if showZapDialogStore.value && zapTarget && ZapDialogComponent}
        {#key zapTarget}
          <ZapDialogComponent
            open={true}
            target={zapTarget.event}
            relayHints={zapTarget.relayHints}
            {rxNostr}
            onOpenChange={(open) => { if (!open) closeZapDialog(); }}
          />
        {/key}
      {/if}
      {#if showDraftLimitConfirmStore.value}
        <ConfirmDialog
          open={showDraftLimitConfirmStore.value}
          title={$_("draft.limit_title")}
          description={$_("draft.limit_reached", { values: { maxDrafts: MAX_DRAFTS } })}
          confirmLabel={$_("draft.limit_confirm")}
          cancelLabel={$_("common.cancel")}
          confirmVariant="danger"
          closeOnConfirm={false}
          preventCloseWhileConfirming={true}
          onConfirm={handleConfirmPendingDraftSave}
          onCancel={handleCancelPendingDraftSave}
        >
          <div class="draft-limit-confirm-content">
            <div class="confirm-dialog-message">
              {$_("draft.limit_reached", { values: { maxDrafts: MAX_DRAFTS } })}
            </div>
            {#if draftLimitConfirmError}
              <div class="draft-limit-confirm-error" role="alert">
                {$_("draft.replace_save_failed")}
              </div>
            {/if}
          </div>
        </ConfirmDialog>
      {/if}
      {#if SettingsDialogComponent}
        <SettingsDialogComponent
          bind:this={settingsDialogRef}
          show={showSettingsDialogStore.value}
          onClose={settingsDialog.close}
          onRefreshRelaysAndProfile={handleRefreshRelaysAndProfile}
          hostRelayConfigActive={relayConfigSourceStore.value === "host"}
          onOpenWelcomeDialog={welcomeDialog.open}
          {rxNostr}
          {secretKeyStorage}
        />
      {/if}
      <ImageFullscreen
        bind:show={showReferenceImageFullscreen}
        src={referenceFullscreenMediaItems[referenceFullscreenIndex]?.src ??
          ""}
        alt={referenceFullscreenMediaItems[referenceFullscreenIndex]?.alt ??
          ""}
        onClose={handleReferenceFullscreenClose}
        mediaList={referenceFullscreenMediaItems}
        currentIndex={referenceFullscreenIndex}
        onNavigate={handleReferenceFullscreenNavigate}
      />
    </main>
  </Tooltip.Provider>
{/if}

<style>
  .nosskey-floating {
    position: fixed;
    z-index: 11000;
    /* Stay above the editor toolbar and footer so their buttons remain usable. */
    bottom: 9rem;
    left: 50%;
    translate: -50% 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: min(480px, calc(100vw - 24px));
  }
  .nosskey-notice {
    border-radius: var(--radius);
    box-shadow: 0 4px 16px rgb(0 0 0 / 25%);
  }
  .nosskey-shared-upload {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 10px 12px;
    color: var(--text);
    background: var(--dialog-bg);
    border: 1px solid var(--btn-border);
    border-radius: var(--radius);
    box-shadow: 0 4px 16px rgb(0 0 0 / 25%);
  }
  .nosskey-shared-upload .upload-icon {
    --icon-size: 22px;
    background-color: currentColor;
    mask-image: url("/icons/upload_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
  }
  :global(.nosskey-shared-upload .nosskey-shared-upload-button) {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    padding: 4px 14px;
  }
  main {
    position: var(--app-main-position, relative);
    /* When fixed, use the same bottom edge as the keyboard button bar. */
    inset: 0 0 var(--keyboard-button-bar-bottom);
    display: flex;
    flex-direction: column;
    height: var(--app-main-height);
    overflow: hidden;
  }

  .last-account-logout-confirm-content {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .last-account-logout-error {
    color: var(--error-color, #d32f2f);
    font-size: 0.9rem;
    line-height: 1.5;
  }

  .draft-limit-confirm-content {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .draft-limit-confirm-error {
    color: var(--error-color, #d32f2f);
    font-size: 0.9rem;
    line-height: 1.5;
  }

  .transition-overlay {
    position: fixed;
    inset: 0;
    background-color: var(--dialog-bg-overlay);
    z-index: 100;
    pointer-events: none;
  }

  .main-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: var(--main-content-top-spacing);
    width: 100%;
    height: calc(
      100% - var(--composer-bottom-reserved-height) -
        var(--main-content-keyboard-adjustment) - var(--reason-input-height)
    );
    min-height: 0;
    overflow: hidden;
    /* 切手・郵便番号枠・書き込み部分を 1 枚の紙に載せる。幅は .header-container などと同じ 800px */
    background:
      linear-gradient(var(--surface-editor), var(--surface-editor)) center / min(100%, 800px) 100% no-repeat;
  }

  .composer-reference-block {
    animation: composer-reference-enter var(--motion-enter) var(--ease-enter);
  }

  @keyframes composer-reference-enter {
    from {
      transform: translateY(-8px);
    }
  }

  .composer-scroll-region {
    width: 100%;
    /* 中身の高さを基準にすると、領域が縮んだ時にヘッダーまで押しつぶされ、
       エディタの高さが追いつくまで上下にずれる。残りの高さだけを使う */
    flex: 1 1 0;
    min-height: 0;
    overflow-x: hidden;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  .composer-scroll-content {
    width: 100%;
    min-height: 100%;
    display: flex;
    flex: 1 0 auto;
    flex-direction: column;
    gap: 4px;
  }

  .composer-block {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 0;
  }

  .composer-post-block {
    flex: 1 1 auto;
    min-height: 0;
  }

  .composer-post-layout {
    width: 100%;
    max-width: 800px;
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }

  .custom-emoji-picker-region {
    width: 100%;
    flex: 0 0 auto;
    min-height: 0;
    position: relative;
    z-index: 99;
    animation: custom-emoji-picker-enter var(--motion-enter) var(--ease-enter);
  }

  /* 高さをレイアウト計算に使うので位置は動かさず、見せる範囲だけを上へ広げる */
  @keyframes custom-emoji-picker-enter {
    from {
      clip-path: inset(28px 0 0);
    }
    to {
      clip-path: inset(0);
    }
  }
</style>
