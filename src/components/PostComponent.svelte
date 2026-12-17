<script lang="ts">
  import { isSameAuthSession } from "../lib/sessionLiveness";
  import { isNosskeyErrorMessage } from "../lib/nosskeyErrors";
  import { _ } from "svelte-i18n";
  import { onDestroy, onMount } from "svelte";
  import { untrack } from "svelte";
  import { EditorContent } from "svelte-tiptap";
  import type { Editor as TipTapEditor } from "@tiptap/core";
  import { Selection } from "@tiptap/pm/state";
  import type { RxNostr } from "rx-nostr";
  import type {
    FullscreenMediaItem,
    ImageImetaMetadataMap,
    PostResult,
    UploadHelperResult,
    EditorSubmitTrigger,
  } from "../lib/types";
  import type { MediaGalleryItem } from "../lib/types";
  import { mediaFreePlacementStore, uploadAbortFlagStore } from "../stores/uploadStore.svelte";
  import { PostManager } from "../lib/postManager";
  import { postReactionService, type PostReactionResult } from '../lib/postReactionService';
  import { authState } from '../stores/authStore.svelte';
  import { reactionComposerState, clearReactionTarget } from '../stores/reactionComposerStore.svelte';
  import { inspectReactionDocument, isCustomEmojiShortcodeDraft } from '../lib/reactionValue';
  import { customEmojiStore } from '../stores/customEmojiStore.svelte';
  import { createReactionMediaController } from '../lib/reactionMediaController';
  import { getAppRuntimeEnvironment } from '../lib/appRuntimeEnvironment';
  import { isReactionComposing } from '../lib/editor/reactionInput';
  import { resetPostStatus } from '../stores/editorStore.svelte';
  import { nip46Service } from "../lib/appNip46Service";
  import { parentClientAuthService } from "../lib/parentClientAuthService";
  import { sanitizeDraftHtml } from "../lib/draftHtmlSanitizer";
  import {
    createPostUploadHandlers,
    type UploadFilesExecutor,
    updateEditorUploadState,
  } from "../lib/postUploadUtils";
  import { isUntypedAvifFile } from "../lib/utils/avifFile";
  import { MEDIA_FILE_ACCEPT_TYPES } from "../lib/utils/mediaKind";
  import FloatingMessage from "./FloatingMessage.svelte";
  import ConfirmDialog from "./ConfirmDialog.svelte";
  import ComposerMediaGallery from "./ComposerMediaGallery.svelte";
  import { mediaGalleryStore } from "../stores/mediaGalleryStore.svelte";
  import {
    fileDropAction as _fileDropAction,
    pasteAction,
    touchAction,
    keydownAction,
    fileDropActionWithDragState,
  } from "../lib/editor/editorDomActions.svelte";
  import { generateMediaItemId } from "../lib/utils/appUtils";
  import type { CustomEmojiAttrs } from "../lib/editor";
  import type { CustomEmojiSelection } from "../lib/customEmojiUsage";
  import { containsSecretKey } from "../lib/utils/nostrUtils";
  import { updateHashtagData } from "../lib/tags/hashtagManager";
  import {
    collectFullscreenMediaItems,
    createPostStatusHandlers,
    findFullscreenMediaIndex,
    getFullscreenMediaItemAt,
    moveEditorMediaToGallery,
    moveGalleryMediaToEditor,
    submitPendingPostWithSecretKey,
  } from "../lib/postComponentUtils";

  import { postComponentUIStore } from "../stores/postUIStore.svelte";
  import {
    replyQuoteState,
    clearReplyQuote,
  } from "../stores/replyQuoteStore.svelte";
  import { effectiveChannelContextState } from "../stores/channelContextStore.svelte";
  import { ReplyQuoteService } from "../lib/replyQuoteService";
  import { savePostedEventWithMediaCacheLink } from "../lib/postHistoryMediaPersistence";
  import { postHistoryRepository } from "../lib/storage/postHistoryRepository";
  import {
    editorState,
    updateEditorContent,
    updateEditorPostEligibility,
    updatePostStatus,
    currentEditorStore,
    updatePlaceholderText,
  } from "../stores/editorStore.svelte";
  import {
    initializeEditor,
    cleanupEditor,
  } from "../lib/editor/editorLifecycle";
  import { editorInputGuardKey } from "../lib/editor/editorInputGuard";
  import { SubmittedCompositionController } from "../lib/editor/submittedComposition";
  import { showToolbarCaret } from "../lib/editor/toolbarCaretExtension";
  import { insertCustomEmojiWithoutUnwantedKeyboard } from "../lib/editor/customEmojiInsertion";
  import { insertProfileMention as insertMention } from "../lib/editor/profileMentionExtension.svelte";
  import type { ProfileMentionCandidate, ProfileMentionSource } from "../lib/profileMention";
  import { focusEditorWithoutKeyboardForCurrentTap } from "../lib/utils/keyboardFocusUtils";
  import { isEditorElement } from "../lib/utils/appDomUtils";
  import { isIPhoneSafari } from "../lib/utils/viewportLayout";
  import {
    profileDataStore,
    isLoadingProfileStore,
    profileLoadedStore,
  } from "../stores/profileStore.svelte";
  import { POST_EDITOR_MIN_HEIGHT } from "../lib/postLayoutUtils";
  import {
    measureElementOuterHeight,
    resolvePostEditorTargetHeight,
  } from "../lib/utils/composerLayoutUtils";
  import ImageFullscreen from "./ImageFullscreen.svelte";
  import ProfileAvatar from "./ProfileAvatar.svelte";
  import Button from "./Button.svelte";
  import type { InitializeEditorResult, MenuItem } from "../lib/types";
  import type { AppPostNotificationPort } from "../lib/appNotificationPort";
  import type { EHagakiHostOwnedComposerOptions } from "../web-component/types";
  import type { CustomEmojiItem } from "../lib/customEmoji";
  import {
    buildHostOwnedComposerOutput,
    getHostSubmissionEventId,
  } from "../lib/hostOwnedComposer";
  import {
    createHostOwnedUploadDependencies,
    createHostOwnedUploadExecutor,
  } from "../lib/hostOwnedUpload";
  import { uploadHelper, showUploadErrorMessage } from "../lib/uploadHelper";
  import {
    extractPostContentWithEmojiTags,
    resolveLivePostEligibility,
  } from "../lib/utils/editorDocumentUtils";
  import {
    contentWarningStore,
    contentWarningReasonStore,
    getHashtagDataSnapshot,
    hashtagPinStore,
    imageSizeMapStore,
    selectPinnedHashtags,
  } from "../stores/tagsStore.svelte";
  import HashtagPinPopover from "./HashtagPinPopover.svelte";
  import { nip19 } from "nostr-tools";
  import { pollPublishService } from "../lib/pollPublishService";
  import type { PollDraft } from "../lib/tags/pollTags";
  import type { PollVoteRequest } from "../lib/pollResults";
  import { pollQuoteAttrsFromEvent } from "../lib/pollQuote";
  import { insertPollQuote, type ResolvePollQuote } from "../lib/editor/pollQuoteExtension";

  interface Props {
    rxNostr?: RxNostr;
    hasStoredKey: boolean;
    hasPostingCapability?: boolean;
    isSwitchingAccount?: boolean;
    profilePending?: boolean;
    onPostSuccess?: (result?: PostResult) => void;
    onReactionResult?: (result: PostReactionResult) => void;
    availableComposerHeight?: number;
    minEditorHeight?: number;
    onCustomEmojiSelect?: (emoji: CustomEmojiSelection) => void;
    onEditorEmptyChange?: (isEmpty: boolean) => void;
    onEditorContentUpdate?: () => void;
    notificationPort?: AppPostNotificationPort;
    hostOwnedConfig?: EHagakiHostOwnedComposerOptions & { signal: AbortSignal };
    hostCustomEmojiItems?: CustomEmojiItem[];
    getProfileMentionItems?: (query: string) => ProfileMentionCandidate[];
    profileMentionSource?: ProfileMentionSource;
    /** 貼り付けたアンケートの nevent を取得してカードにする（フル版だけが渡す。Lite は relay 取得を持たない） */
    resolvePollQuote?: ResolvePollQuote;
    /** The full composition root supplies the normal authenticated uploader. */
    normalUploadFiles?: UploadFilesExecutor;
    storeSignedEventsFn?: import("../lib/types").PostManagerDeps["storeSignedEventsFn"];
  }

  let {
    rxNostr,
    hasStoredKey,
    hasPostingCapability = hasStoredKey,
    isSwitchingAccount = false,
    profilePending = false,
    onPostSuccess,
    onReactionResult,
    availableComposerHeight = POST_EDITOR_MIN_HEIGHT,
    minEditorHeight = POST_EDITOR_MIN_HEIGHT,
    onCustomEmojiSelect,
    onEditorEmptyChange,
    onEditorContentUpdate,
    notificationPort,
    hostOwnedConfig,
    hostCustomEmojiItems = [],
    getProfileMentionItems,
    profileMentionSource,
    resolvePollQuote,
    normalUploadFiles,
    storeSignedEventsFn,
  }: Props = $props();
  const isHostOwnedLiteBuild =
    typeof __EHAGAKI_COMPOSER_LITE__ !== "undefined" &&
    __EHAGAKI_COMPOSER_LITE__;
  // Host-owned behavior is a build-time capability. The full distribution
  // never accepts the host config, allowing Rollup to remove this branch and
  // its dedicated output/upload modules from the full graph.
  const isHostOwned =
    isHostOwnedLiteBuild && (() => Boolean(hostOwnedConfig))();
  let mediaEnabled = $derived(!isHostOwned || !!hostOwnedConfig?.uploadMedia);
  let hashtagPinEnabled = $derived(
    !isHostOwned || hostOwnedConfig?.hashtagPinEnabled === true,
  );
  let isUploading = $derived(editorState.isUploading);
  let canPost = $derived(editorState.canPost);
  let showEditorSubmitButton = $derived(
    isHostOwned && hostOwnedConfig?.editorSubmitButtonEnabled === true,
  );
  let hostMountActive = true;
  let editor: ReturnType<typeof initializeEditor>["editor"] | null = $state(null);
  let currentEditor: TipTapEditor | null = $state(null);
  let submittedCompositionController = $state<SubmittedCompositionController | null>(null);
  let submittedCompositionReadOnly = $state(false);
  let dragOver = $state(false);
  let fileInput: HTMLInputElement | undefined = $state();
  let postManager: PostManager | undefined = $state();
  let componentDestroyed = false;
  let imageOxMap: Record<string, string> = $state({});
  let imageXMap: Record<string, string> = $state({});
  let mediaFreePlacement = $derived(mediaFreePlacementStore.value);
  let galleryVisible = $derived(!mediaFreePlacement || !!reactionComposerState.value);
  let reactionMediaRevision = $state(0);
  let reactionInputMode = $derived.by(() => {
    reactionMediaRevision;
    return reactionMedia?.getInputMode() ?? 'singleValue';
  });
  const reactionMedia = isHostOwnedLiteBuild ? null : createReactionMediaController({
    getEditor: () => currentEditorStore.value,
    getAuth: () => authState.value,
    getRuntime: () => rxNostr,
    getEnvironment: getAppRuntimeEnvironment,
    isFreePlacement: () => mediaFreePlacementStore.value,
    getItems: () => mediaGalleryStore.getItems(),
    addItem: item => mediaGalleryStore.addItem(item),
    removeItem: id => mediaGalleryStore.removeItem(id),
    removePlaceholderSize: id => imageSizeMapStore.update(map => {
      const next = { ...map }; delete next[id]; return next;
    }),
    restoreItems: (instance, items) => {
      // Release this retired Reaction's document guard before restoring normal media.
      if (reactionSubmit?.editor === instance && !reactionSubmit.isCurrent()) {
        reactionSubmit = null;
        postManager?.cancelActiveNip65Operations();
        editorState.isSubmitPending = false;
        if (editorState.postStatus.sending) resetPostStatus();
      }
      const result = moveGalleryMediaToEditor({ currentEditor: instance, items });
      Object.assign(imageOxMap, result.imageOxMap);
      Object.assign(imageXMap, result.imageXMap);
      return result.movedItemIds;
    },
    onChange: () => { reactionMediaRevision += 1; },
    onUploadEnd: () => updateEditorUploadState(editorState, false, ''),
  });
  function inspectCurrentReaction(instance: TipTapEditor) {
    reactionMediaRevision;
    return inspectReactionDocument(instance.state.doc, reactionMedia?.getContext() ?? false, customEmojiStore.items);
  }
  function isReactionInputSettled(instance: TipTapEditor): boolean {
    return !isReactionComposing(instance) && !instance.view.composing;
  }
  /** A known `:shortcode:` left in an open IME composition is final; other composition text is not. */
  function canSubmitCurrentReaction(instance: TipTapEditor): boolean {
    return Boolean(inspectCurrentReaction(instance).value)
      && (isReactionInputSettled(instance) || isCustomEmojiShortcodeDraft(instance.state.doc));
  }
  /** Commit the IME composition by releasing focus, then wait for ProseMirror and reaction reconciliation. */
  async function settleReactionComposition(instance: TipTapEditor): Promise<boolean> {
    if (isReactionInputSettled(instance)) return true;
    const dom = instance.view.dom as HTMLElement;
    const win = dom.ownerDocument.defaultView;
    if (!win) return false;
    dom.blur();
    for (let frame = 0; frame < 30 && !instance.isDestroyed; frame++) {
      await new Promise<void>(resolve => win.requestAnimationFrame(() => resolve()));
      if (isReactionInputSettled(instance)) {
        // Let Tiptap's compositionend input rule run before reading the document.
        await new Promise<void>(resolve => win.setTimeout(resolve));
        return !instance.isDestroyed;
      }
    }
    return false;
  }
  $effect(() => {
    authState.value; rxNostr; currentEditorStore.value; reactionComposerState.value;
    untrack(() => reactionMedia?.sync());
  });
  $effect(() => {
    if (uploadAbortFlagStore.value) untrack(() => reactionMedia?.abortUpload());
  });
  let postStatus = $derived(editorState.postStatus);
  let uploadErrorMessage = $derived(editorState.uploadErrorMessage);
  let profileData = $derived(profileDataStore.value);
  let profileLoaded = $derived(profileLoadedStore.value);
  let isLoadingProfile = $derived(isLoadingProfileStore.value);
  let editorIsEmpty = $state(true);
  let editorEmptyStateInitialized = false;
  let showAccountPlaceholder = $derived(
    !isHostOwnedLiteBuild &&
      hasStoredKey &&
      !isSwitchingAccount &&
      profileLoaded &&
      !isLoadingProfile &&
      editorIsEmpty,
  );
  let postContainerEl: HTMLDivElement | null = null;
  let editorContainerEl: HTMLElement | null = null;
  let editorResources: InitializeEditorResult | null = null;
  let editorSubscriptionUnsubscribe: (() => void) | null = null;
  let editorTargetHeight = $state(POST_EDITOR_MIN_HEIGHT);
  let editorAutoGrow = $derived(
    isHostOwned &&
      hostOwnedConfig?.editorMinLines !== undefined &&
      hostOwnedConfig.editorMaxLines !== undefined,
  );
  let postContainerStyle = $derived(
    editorAutoGrow
      ? `--post-editor-auto-grow-min-lines: ${hostOwnedConfig!.editorMinLines}lh; --post-editor-auto-grow-max-lines: ${hostOwnedConfig!.editorMaxLines}lh;`
      : `--post-editor-min-height: ${minEditorHeight}px; --post-editor-target-height: ${editorTargetHeight}px;`,
  );
  let editorPlaceholderText = $derived(
    reactionComposerState.value && reactionInputMode === 'uploadedShortcode'
      ? $_('reaction.shortcode_hint') : $_("postComponent.enter_your_text") || "テキストを入力してください",
  );

  $effect(() => {
    syncPostEligibility(currentEditor, mediaGalleryStore.hasNonPlaceholderItems());
  });

  function syncPostEligibility(instance: TipTapEditor | null, hasGalleryMedia: boolean): void {
    const reaction = reactionComposerState.value && instance ? inspectCurrentReaction(instance).value : null;
    updateEditorPostEligibility(instance, hasGalleryMedia,
      reactionComposerState.value ? Boolean(instance && canSubmitCurrentReaction(instance)) : undefined,
      reaction?.type === 'text' && reaction.text === '+' ? 'favorite' : 'plane');
  }

  let reactionSubmit = $state.raw<{ editor: TipTapEditor; isCurrent: () => boolean } | null>(null);
  $effect(() => {
    const operation = reactionSubmit;
    if (!operation || operation.isCurrent()) return;
    // Ownership transitions release the old UI immediately. A stale completion cannot change the new UI.
    reactionSubmit = null;
    untrack(() => {
      postManager?.cancelActiveNip65Operations();
      if (currentEditorStore.value === operation.editor) {
        editorState.isSubmitPending = false;
        if (editorState.postStatus.sending) resetPostStatus();
      }
    });
  });

  function isEditorMutationBlocked(): boolean {
    return postStatus.sending || submittedCompositionReadOnly;
  }

  $effect(() => {
    currentEditor;
    updatePlaceholderText(editorPlaceholderText);
  });

  $effect(() => {
    // Lite's non-inline submit mode retains its existing editable policy.
    // Normal composers use the document guard instead of closing the surface.
    if (!isHostOwned) return;
    const editable = !postStatus.sending || showEditorSubmitButton;
    if (currentEditor && currentEditor.isEditable !== editable) {
      currentEditor.setEditable(editable, false);
    }
  });

  function syncEditorTargetHeight() {
    if (editorAutoGrow) return;

    const minHeight = minEditorHeight;

    if (!postContainerEl || !editorContainerEl) {
      editorTargetHeight = minHeight;
      return;
    }

    const nonEditorHeight = Array.from(postContainerEl.children).reduce(
      (totalHeight, child) =>
        child === editorContainerEl
          ? totalHeight
          : totalHeight + measureElementOuterHeight(child),
      0,
    );
    const nextTargetHeight = resolvePostEditorTargetHeight({
      availableComposerHeight,
      nonEditorHeight,
      minHeight,
    });

    if (editorTargetHeight !== nextTargetHeight) {
      editorTargetHeight = nextTargetHeight;
    }
  }

  function handleEditorContainerClick(event: MouseEvent) {
    if (isEditorMutationBlocked()) {
      event.preventDefault();
      return;
    }

    if (!(event.target instanceof HTMLElement) || !currentEditor) {
      return;
    }

    if (isEditorElement(event.target)) {
      return;
    }

    currentEditor.commands.focus("end");
  }

  function handleEditorContainerKeydown(event: KeyboardEvent) {
    if (
      !currentEditor ||
      event.currentTarget !== event.target ||
      (event.key !== "Enter" && event.key !== " ")
    ) {
      return;
    }

    event.preventDefault();
    currentEditor.commands.focus("end");
  }

  function handleEditorContainerKeydownCapture(event: KeyboardEvent) {
    if (!isEditorMutationBlocked()) return;

    if (submittedCompositionController?.isCompositionInputAllowed() &&
      (event.isComposing || event.keyCode === 229)) {
      return;
    }

    // Keep the focused contenteditable surface during submission, but
    // stop the event before Tiptap's target keymap can create a transaction.
    event.preventDefault();
    event.stopPropagation();
  }

  function blockSendingInput(event: Event) {
    const isCompositionInput =
      submittedCompositionController?.isCompositionInputAllowed() &&
      event instanceof InputEvent &&
      (event.isComposing ||
        event.inputType === "insertCompositionText" ||
        event.inputType === "insertFromComposition");
    if (isEditorMutationBlocked() && !isCompositionInput) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  function handleEditorSubmitButtonPointerDown(event: PointerEvent): void {
    event.preventDefault();
  }

  function restoreEditorFocusAfterEditorSubmitButtonFocus(
    event: FocusEvent,
  ): void {
    const editorElement = currentEditor?.view.dom;
    if (
      !showEditorSubmitButton ||
      !editorElement ||
      event.relatedTarget !== editorElement
    ) {
      return;
    }

    // Android may focus a native button after its touch press even when the
    // press default was cancelled. Return focus synchronously to the editor
    // that was active before this button press so its soft keyboard remains.
    editorElement.focus({ preventScroll: true });
  }

  // UI状態をストアから取得
  let postComponentUI = $derived(postComponentUIStore.value);
  let showSecretKeyDialog = $derived(postComponentUI.showSecretKeyDialog);
  let showImageFullscreen = $derived(postComponentUI.showImageFullscreen);
  let fullscreenMediaId = $derived(postComponentUI.fullscreenMediaId);
  let fullscreenImageSrc = $derived(postComponentUI.fullscreenImageSrc);
  let fullscreenImageAlt = $derived(postComponentUI.fullscreenImageAlt);
  let showFloatingMessage = $derived(postComponentUI.showFloatingMessage);
  let floatingMessageX = $derived(postComponentUI.floatingMessageX);
  let floatingMessageY = $derived(postComponentUI.floatingMessageY);
  let floatingMessageText = $derived(postComponentUI.floatingMessageText);

  // --- PostManager初期化 ---
  $effect(() => {
    if (!isHostOwnedLiteBuild && rxNostr) {
      if (!postManager)
        postManager = new PostManager(rxNostr as RxNostr, {
          getNip46SignerForSessionFn: (expectedPubkey) =>
            nip46Service.getSignerForSession(expectedPubkey),
          getParentClientSignerFn: () => parentClientAuthService.getSigner(),
          channelContextState: effectiveChannelContextState,
          replyQuoteState,
          replyQuoteService: new ReplyQuoteService(),
          clearReplyQuoteFn: clearReplyQuote,
          savePostHistoryFn: (input) =>
            savePostedEventWithMediaCacheLink({
              input,
              postHistoryRepositoryImpl: postHistoryRepository,
            }),
          notificationPort,
          storeSignedEventsFn: (inputs, isActive) => storeSignedEventsFn?.(inputs, isActive),
        });
      else postManager.setRxNostr(rxNostr as RxNostr);
    }
  });

  const uploadHandlers = createPostUploadHandlers({
    getCurrentEditor: () => currentEditor,
    getFileInput: () => fileInput,
    getImageOxMap: () => imageOxMap,
    getImageXMap: () => imageXMap,
    getUploadFailedText: (key: string) => $_(key),
    updateUploadState: (isUploading: boolean, message?: string) => {
      if (isHostOwned && !hostMountActive) return;
      updateEditorUploadState(editorState, isUploading, message);
    },
    setUploadErrorMessage: (message: string) => {
      if (isHostOwned && !hostMountActive) return;
      editorState.uploadErrorMessage = message;
    },
    uploadFiles: async (params) => {
      if (
        isEditorMutationBlocked() ||
        editorState.isSubmitPending ||
        editorState.isUploading ||
        (isHostOwned && !hostMountActive)
      ) {
        return null;
      }
      if (!isHostOwned) {
        if (isHostOwnedLiteBuild) return null;
        const reaction = reactionComposerState.value;
        if (reaction && (params.files.length !== 1 ||
            (!params.files[0].type.startsWith('image/') && !isUntypedAvifFile(params.files[0])))) {
          editorState.uploadErrorMessage = $_('postComponent.reactionUnsupportedImage');
          return null;
        }
        const operation = reaction ? reactionMedia?.beginUpload() : undefined;
        if (reaction && !operation) return null;
        if (operation) uploadAbortFlagStore.reset();
        // Reserve the UI before an async module/destination lookup permits a second upload.
        updateEditorUploadState(editorState, true, '');
        try {
          const executor = normalUploadFiles ?? (await import('../lib/normalUploadHelper')).uploadFiles;
          if (operation && (!operation.isCurrent() || operation.signal.aborted)) return null;
          return await executor({ ...params, ...(operation ? { reactionUpload: operation } : {}) });
        } finally {
          if (operation) {
            if (operation.isCurrent()) updateEditorUploadState(editorState, false);
            reactionMedia?.endUpload(operation);
          } else updateEditorUploadState(editorState, false);
        }
      }
      if (!hostOwnedConfig?.uploadMedia) {
        updateEditorUploadState(
          editorState,
          false,
          $_("postComponent.media_not_supported"),
        );
        return null;
      }
      updateEditorUploadState(editorState, true, "");
      const executor = createHostOwnedUploadExecutor({
        uploadMedia: hostOwnedConfig.uploadMedia,
        signal: hostOwnedConfig.signal,
      });
      try {
        return await uploadHelper({
          ...params,
          showUploadError: (message, duration) =>
            showUploadErrorMessage(message, duration, {
              updateUploadState: (nextIsUploading, nextMessage) => {
                if (hostMountActive) {
                  updateEditorUploadState(
                    editorState,
                    nextIsUploading,
                    nextMessage,
                  );
                }
              },
              setUploadErrorMessage: (nextMessage) => {
                if (hostMountActive)
                  editorState.uploadErrorMessage = nextMessage;
              },
              keepUploading: true,
            }),
          setUploadErrorMessage: (message) => {
            if (hostMountActive) editorState.uploadErrorMessage = message;
          },
          devMode: false,
          dependencies: createHostOwnedUploadDependencies(
            executor.fileUploadManager,
          ),
          prepareFiles: executor.prepareFiles,
          uploadPreparedFiles: executor.uploadPreparedFiles,
          fileUploadManager: executor.fileUploadManager,
          fileUploadManagerInstance: new executor.fileUploadManager(),
          deferUploadStateClear: true,
          isUploadAborted: () =>
            !hostMountActive || !!hostOwnedConfig.signal.aborted,
        });
      } finally {
        if (hostMountActive) updateEditorUploadState(editorState, false);
      }
    },
  });

  function clearContentAfterSubmissionSuccess(): void {
    // WebKit can leave the native composition active after the document is
    // changed. Blur the active iPhone editor through the public Tiptap API
    // before clearing so the next tap can start a fresh editing session.
    const usesIPhoneCompositionFallback = Boolean(
      currentEditor?.view.composing && isIPhoneSafari(),
    );
    if (usesIPhoneCompositionFallback) {
      // Tiptap's blur command defers the actual DOM blur to a rAF. The
      // fallback must blur before clear/retire, so use the synchronous
      // standard HTMLElement API.
      currentEditor?.view.dom.blur();
    }
    clearContentAfterSuccess();
    if (usesIPhoneCompositionFallback) {
      submittedCompositionController?.retire();
    } else {
      submittedCompositionController?.markStale();
    }
  }

  const postStatusHandlers = createPostStatusHandlers({
    updatePostStatus,
    clearContentAfterSuccess: clearContentAfterSubmissionSuccess,
    onPostSuccess: (result) => {
      if (result?.event?.kind === 7) onReactionResult?.(result as PostReactionResult);
      else onPostSuccess?.(result);
    },
  });

  onDestroy(() => {
    reactionMedia?.dispose();
    componentDestroyed = true;
    pendingHostOwnedSecretKeySubmit = null;
    if (!isHostOwned) clearReactionTarget('ownership');
    postManager?.cancelActiveNip65Operations();
  });

  function markPostFailure(message?: string): void {
    submittedCompositionController?.markFailure();
    postStatusHandlers.markFailure(message);
  }

  $effect(() => {
    if (editorAutoGrow) return;

    availableComposerHeight;
    minEditorHeight;
    galleryVisible;
    uploadErrorMessage;
    currentEditor;
    if (galleryVisible) {
      mediaGalleryStore.items.length;
    }

    if (typeof window === "undefined") {
      editorTargetHeight = POST_EDITOR_MIN_HEIGHT;
      return;
    }

    // effect は DOM 更新後に走るので、その場で測って同じフレームで反映する。
    // 使える高さが縮んだ時に次のフレームへ回すと、古い高さのエディタが
    // スクロール領域からはみ出して描画される。
    untrack(() => syncEditorTargetHeight());
  });

  // ResizeObserver は editorAutoGrow の切り替えとアンマウント時だけ作り直し、
  // 高さ変化のたびに再生成しない。.post-container の子要素の増減は
  // 下の差分同期で同じインスタンスに observe / unobserve する。
  let postContainerResizeObserver: ResizeObserver | null = null;
  const observedPostContainerChildren = new Set<Element>();

  function syncObservedPostContainerChildren(): void {
    if (!postContainerResizeObserver || !postContainerEl) return;

    const currentChildren = new Set<Element>();
    for (const child of Array.from(postContainerEl.children)) {
      if (child !== editorContainerEl) {
        currentChildren.add(child);
        if (!observedPostContainerChildren.has(child)) {
          postContainerResizeObserver.observe(child);
          observedPostContainerChildren.add(child);
        }
      }
    }

    for (const child of Array.from(observedPostContainerChildren)) {
      if (!currentChildren.has(child)) {
        postContainerResizeObserver.unobserve?.(child);
        observedPostContainerChildren.delete(child);
      }
    }
  }

  $effect(() => {
    if (editorAutoGrow) return;

    if (!postContainerEl || typeof ResizeObserver === "undefined") {
      return;
    }

    let resizeSyncRaf: number | null = null;
    const scheduleEditorTargetHeightSync = () => {
      if (resizeSyncRaf !== null) return;
      resizeSyncRaf = window.requestAnimationFrame(() => {
        resizeSyncRaf = null;
        syncEditorTargetHeight();
      });
    };

    const resizeObserver = new ResizeObserver(scheduleEditorTargetHeightSync);
    postContainerResizeObserver = resizeObserver;
    scheduleEditorTargetHeightSync();

    resizeObserver.observe(postContainerEl);
    untrack(() => syncObservedPostContainerChildren());

    return () => {
      if (postContainerResizeObserver === resizeObserver) {
        postContainerResizeObserver = null;
      }
      observedPostContainerChildren.clear();
      resizeObserver.disconnect();
      if (resizeSyncRaf !== null) {
        window.cancelAnimationFrame(resizeSyncRaf);
      }
    };
  });

  // テンプレートで .post-container 直下の子要素を出し入れする条件
  // （ギャラリー・ファイル入力・アップロードエラー）と同じ値を購読する。
  // 直下に条件付きの子要素を追加したら、その条件もここに加えること。
  $effect(() => {
    if (editorAutoGrow) return;

    galleryVisible;
    if (galleryVisible) {
      mediaGalleryStore.items.length;
    }
    Boolean(uploadErrorMessage);
    mediaEnabled;

    untrack(() => syncObservedPostContainerChildren());
  });

  // --- Editor初期化・クリーンアップ ---
  onMount(() => {
    submittedCompositionReadOnly = false;
    submittedCompositionController = isHostOwned
      ? null
      : new SubmittedCompositionController((phase) => {
          submittedCompositionReadOnly = phase === 'stale';
        });
    editorResources = initializeEditor({
      isReactionMode: isHostOwned ? undefined : () => reactionComposerState.value !== null,
      onReactionImageUrls: isHostOwnedLiteBuild ? undefined : urls => {
        if (isEditorMutationBlocked() || editorState.isSubmitPending || editorState.isUploading) return;
        reactionMedia?.addImageUrls(urls);
      },
      getReactionInputMode: isHostOwned ? undefined : () => reactionMedia?.getInputMode() ?? 'singleValue',
      isInputBlocked: isHostOwned ? undefined : isEditorMutationBlocked,
      isCompositionInputAllowed: isHostOwned
        ? undefined
        : () => Boolean(submittedCompositionController?.isCompositionInputAllowed()),
      compositionController: submittedCompositionController ?? undefined,
      placeholderText: editorPlaceholderText,
      editorContainerEl,
      currentEditor,
      hasStoredKey,
      hasPostingCapability,
      submitPost,
      onCustomEmojiSelect,
      getCustomEmojiItems: isHostOwned ? () => hostCustomEmojiItems : undefined,
      getProfileMentionItems,
      profileMentionSource,
      resolvePollQuote: isHostOwned ? undefined : resolvePollQuote,
      enterKeyBehavior: isHostOwned
        ? hostOwnedConfig?.enterKeyBehavior
        : undefined,
      hostOwnedLite: isHostOwned,
      submitShortcuts: isHostOwned
        ? hostOwnedConfig?.submitShortcuts
        : undefined,
      uploadFiles: mediaEnabled
        ? (files: File[] | FileList) => {
            if (isEditorMutationBlocked()) return;
            void uploadHandlers.performUpload(files);
          }
        : undefined,
      eventCallbacks: {
        onContentUpdate: (plainText, hasMedia) => {
          updateEditorContent(plainText, hasMedia);
          onEditorContentUpdate?.();
        },
        onImageFullscreenRequest: (
          src: string,
          alt: string,
          mediaId?: string,
        ) => {
          postComponentUIStore.showImageFullscreen(src, alt, mediaId || "");
        },
        onSelectImageNode: (pos: number) => {
          // 既に handleSelectImageNode 内で処理済み
        },
      },
    });

    editor = editorResources.editor;

    // エディターの購読
    let subscribedEditor: TipTapEditor | null = null;
    const syncEditorEmptyState = (editorInstance: TipTapEditor): void => {
      const nextIsEmpty = editorInstance.isEmpty;
      const changed =
        !editorEmptyStateInitialized || editorIsEmpty !== nextIsEmpty;
      editorIsEmpty = nextIsEmpty;
      editorEmptyStateInitialized = true;
      if (changed) onEditorEmptyChange?.(nextIsEmpty);
    };
    const syncLivePostEligibility = (editorInstance: TipTapEditor): void => {
      syncPostEligibility(editorInstance, mediaGalleryStore.hasNonPlaceholderItems());
    };
    const handleEditorTransaction = ({
      editor: editorInstance,
    }: {
      editor: TipTapEditor;
    }) => {
      syncEditorEmptyState(editorInstance);
      syncLivePostEligibility(editorInstance);
    };

    editorSubscriptionUnsubscribe = editor.subscribe(
      (editorInstance: TipTapEditor | null) => {
        // Editor subscriptions re-notify for every transaction on the same
        // instance; keep listener ownership tied to instance identity. The
        // transaction listener below already syncs these transactions.
        if (editorInstance !== null && editorInstance === subscribedEditor) {
          currentEditor = editorInstance;
          return;
        }

        if (subscribedEditor) {
          subscribedEditor.off("transaction", handleEditorTransaction);
        }

        subscribedEditor = editorInstance;
        currentEditor = editorInstance;
        if (editorInstance) {
          submittedCompositionController?.attach(editorInstance);
          syncEditorEmptyState(editorInstance);
          syncLivePostEligibility(editorInstance);
        } else {
          submittedCompositionController?.detach();
          updateEditorPostEligibility(null, false);
        }
        editorInstance?.on("transaction", handleEditorTransaction);
        // ストアにも設定
        currentEditorStore.set(editorInstance);
      },
    );

    // 画像フルスクリーン表示イベントのリスナー
    const handleImageFullscreenRequest = (event: Event) => {
      const customEvent = event as CustomEvent<{
        src: string;
        alt: string;
        mediaId?: string;
      }>;
      const { src, alt, mediaId } = customEvent.detail;
      postComponentUIStore.showImageFullscreen(src, alt, mediaId || "");
    };
    window.addEventListener(
      "image-fullscreen-request",
      handleImageFullscreenRequest,
    );

    return () => {
      reactionMedia?.dispose();
      submittedCompositionController?.destroy();
      submittedCompositionController = null;
      submittedCompositionReadOnly = false;
      updateEditorPostEligibility(null, false);
      if (currentEditorStore.value === currentEditor) {
        editorState.isSubmitPending = false;
        if (!isHostOwned) postComponentUIStore.hideSecretKeyDialog();
      }
      window.removeEventListener(
        "image-fullscreen-request",
        handleImageFullscreenRequest,
      );
      if (editorResources) {
        if (subscribedEditor) {
          subscribedEditor.off("transaction", handleEditorTransaction);
        }
        cleanupEditor({
          unsubscribe: editorResources.unsubscribe,
          componentUnsubscribe: editorSubscriptionUnsubscribe ?? (() => {}),
          handlers: editorResources.handlers,
          currentEditor,
          editorContainerEl,
          submitPost,
        });
        editorSubscriptionUnsubscribe = null;
      }
      if (isHostOwned) {
        hostMountActive = false;
        updateEditorUploadState(editorState, false, "");
        updatePostStatus({
          sending: false,
          success: false,
          error: false,
          message: "",
          completed: false,
        });
      }
    };
  });

  const handleFileSelect = uploadHandlers.handleFileSelect;

  export async function uploadFiles(
    files: File[] | FileList,
  ): Promise<UploadHelperResult | null> {
    if (isEditorMutationBlocked()) return null;
    return await uploadHandlers.performUpload(files);
  }

  /** Focus the mounted TipTap editor without changing its current selection. */
  export function focusEditor(): void {
    currentEditor?.commands.focus();
  }

  /** Blur the mounted TipTap editor without changing its document or state. */
  export function blurEditor(): void {
    currentEditor?.commands.blur();
  }

  export function insertTextContent(content: string): void {
    if (!currentEditor || !content || isEditorMutationBlocked()) return;

    const editor = currentEditor; // nullチェック済みのローカル変数

    // 改行で分割してパラグラフの配列を作成
    const lines = content.split("\n");

    // Tiptapのパラグラフノードとして構造化
    const paragraphNodes = lines.map((line) => ({
      type: "paragraph",
      content: line ? [{ type: "text", text: line }] : undefined,
    }));

    // アクセス時の処理なので、常に直接挿入（既存内容を置き換え）
    editor.commands.setContent({
      type: "doc",
      content: paragraphNodes,
    });

    // カーソルを末尾に移動
    editor.commands.focus("end");
  }

  export function appendSharedTextContent(content: string): boolean {
    if (!currentEditor || !content || isEditorMutationBlocked()) return false;

    const lines = content.split("\n");
    const paragraphs = lines.map((line) => ({
      type: "paragraph",
      content: line ? [{ type: "text", text: line }] : undefined,
    }));

    if (currentEditor.isEmpty) {
      currentEditor.commands.setContent({ type: "doc", content: paragraphs });
    } else {
      currentEditor
        .chain()
        .focus("end")
        .insertContent([{ type: "paragraph" }, ...paragraphs])
        .run();
    }

    currentEditor.commands.focus("end");
    return true;
  }

  export function loadDraftContent(htmlContent: string): void {
    if (!currentEditor || !htmlContent || isEditorMutationBlocked()) return;

    const sanitizedHtmlContent = sanitizeDraftHtml(htmlContent);

    // HTMLコンテンツをそのまま設定（下書き保存時のHTML構造を復元）
    currentEditor.commands.setContent(sanitizedHtmlContent || "<p></p>");

    // カーソルを末尾に移動
    currentEditor.commands.focus("end");
  }

  export function getEditorHtml(): string {
    if (!currentEditor) return "";
    return currentEditor.getHTML();
  }

  export function appendMediaToEditor(items: MediaGalleryItem[]): void {
    if (
      !currentEditor ||
      items.length === 0 ||
      isEditorMutationBlocked()
    ) return;
    const { schema } = currentEditor.state;
    let transaction = currentEditor.state.tr;
    let insertPos = currentEditor.state.doc.content.size;

    items.forEach((item) => {
      if (item.isPlaceholder) return;
      const src = item.src;
      if (item.type === "image" && schema.nodes.image) {
        const imageNode = schema.nodes.image.create({
          src,
          alt: item.alt ?? "Image",
          blurhash: item.blurhash ?? null,
          dim: item.dim ?? null,
          size: item.size ?? null,
          uploadProtocol: item.uploadProtocol ?? null,
        });
        transaction = transaction.insert(insertPos, imageNode);
        insertPos += imageNode.nodeSize;
        if (item.ox) imageOxMap = { ...imageOxMap, [src]: item.ox };
        if (item.x) imageXMap = { ...imageXMap, [src]: item.x };
      } else if (item.type === "video" && schema.nodes.video) {
        const videoNode = schema.nodes.video.create({ src });
        transaction = transaction.insert(insertPos, videoNode);
        insertPos += videoNode.nodeSize;
      } else if (item.type === "audio" && schema.nodes.audio) {
        const audioNode = schema.nodes.audio.create({
          src,
          size: item.size ?? null,
          uploadProtocol: item.uploadProtocol ?? null,
          m: item.mimeType ?? null,
        });
        transaction = transaction.insert(insertPos, audioNode);
        insertPos += audioNode.nodeSize;
      }
    });

    currentEditor.view.dispatch(transaction);
    currentEditor.commands.focus("end");
  }

  export function insertCustomEmoji(emoji: CustomEmojiAttrs): boolean {
    if (!currentEditor || isEditorMutationBlocked()) return false;
    const before = currentEditor.state.doc;
    insertCustomEmojiWithoutUnwantedKeyboard(currentEditor, emoji);
    return !before.eq(currentEditor.state.doc);
  }

  export function insertProfileMention(mention: ProfileMentionCandidate): boolean {
    return Boolean(currentEditor && !reactionComposerState.value
      && !isEditorMutationBlocked() && insertMention(currentEditor, mention));
  }

  function revealToolbarCaret(): void {
    if (!currentEditor) return;
    const focusedWithoutKeyboard = focusEditorWithoutKeyboardForCurrentTap(
      currentEditor.view.dom,
    );
    if (!focusedWithoutKeyboard) {
      showToolbarCaret(currentEditor);
    }
  }

  function moveCaret(direction: -1 | 1): void {
    if (!currentEditor || isEditorMutationBlocked()) return;

    revealToolbarCaret();
    const { state, view } = currentEditor;
    const currentPos =
      direction < 0 ? state.selection.from : state.selection.to;
    const nextPos = Math.max(
      0,
      Math.min(state.doc.content.size, currentPos + direction),
    );

    if (nextPos === currentPos) return;

    const selection = Selection.near(state.doc.resolve(nextPos), direction);
    view.dispatch(
      state.tr
        .setSelection(selection)
        .scrollIntoView()
        .setMeta("addToHistory", false),
    );
  }

  export function moveCaretLeft(): void {
    moveCaret(-1);
  }

  export function moveCaretRight(): void {
    moveCaret(1);
  }

  export function deleteBackward(): void {
    if (!currentEditor || isEditorMutationBlocked()) return;

    revealToolbarCaret();
    const { state, view } = currentEditor;
    const { selection } = state;

    if (!selection.empty) {
      currentEditor.commands.deleteSelection();
      return;
    }

    const resolvedFrom = selection.$from;
    const nodeBefore = resolvedFrom.nodeBefore;

    if (nodeBefore) {
      const deleteSize = nodeBefore.isText
        ? (Array.from(nodeBefore.text ?? "").at(-1)?.length ?? 0)
        : nodeBefore.nodeSize;

      if (deleteSize > 0) {
        view.dispatch(
          state.tr
            .delete(selection.from - deleteSize, selection.from)
            .scrollIntoView(),
        );
      }
      return;
    }

    currentEditor.commands.first(({ commands }) => [
      () => commands.joinBackward(),
      () => commands.selectNodeBackward(),
    ]);
  }

  /**
   * NIP-88 アンケート (kind 1068) を発行し、成功したら nostr:nevent をキャレット位置に挿入する。
   * 本文 (kind 1) は通常どおり投稿され、q タグは本文中の nevent から付与される。
   */
  export async function publishPoll(draft: PollDraft): Promise<PostResult> {
    const manager = postManager;
    if (!manager || isHostOwned || isHostOwnedLiteBuild || !canSendNormalPost()) {
      return { success: false, error: "nostr_not_ready" };
    }
    const editorInstance = currentEditor;
    // 引用を挿入できない状態で発行すると、本文から参照されないアンケートだけが公開されるため先に止める
    if (
      !editorInstance ||
      editorInstance.isDestroyed ||
      isEditorMutationBlocked() ||
      reactionComposerState.value
    ) {
      return { success: false, error: "nostr_not_ready" };
    }
    const auth = authState.value;
    const isCurrent = () =>
      !componentDestroyed &&
      postManager === manager &&
      isSameAuthSession(authState.value, auth);
    const result = await pollPublishService.publish({ draft, publisher: manager, isCurrent });
    if (!result.success || !result.event) return result;
    const nevent = nip19.neventEncode({
      id: result.event.id,
      relays: (result.acceptedRelays ?? []).slice(0, 3),
      author: result.event.pubkey,
      kind: result.event.kind,
    });
    if (
      editorInstance &&
      !editorInstance.isDestroyed &&
      currentEditor === editorInstance &&
      !isEditorMutationBlocked()
    ) {
      const uri = `nostr:${nevent}`;
      const attrs = pollQuoteAttrsFromEvent(result.event, uri);
      if (!attrs || !insertPollQuote(editorInstance, attrs)) {
        insertInlineReference(editorInstance, uri);
      }
    }
    return result;
  }

  /**
   * 履歴・通知などのプレビューからアンケートに投票する（kind 1018）。
   * 本文の編集状態には関係しないため、エディターではなく署名・送信の準備だけを確かめる。
   */
  export async function votePoll(request: PollVoteRequest): Promise<PostResult> {
    const manager = postManager;
    if (!manager || isHostOwned || isHostOwnedLiteBuild || isSwitchingAccount || !hasPostingCapability) {
      return { success: false, error: "nostr_not_ready" };
    }
    const auth = authState.value;
    const isCurrent = () =>
      !componentDestroyed &&
      postManager === manager &&
      isSameAuthSession(authState.value, auth);
    return pollPublishService.vote({
      vote: {
        pollId: request.pollId,
        pollType: request.pollType,
        optionIds: request.optionIds,
        responses: request.responses,
        endsAt: request.endsAt,
      },
      pollRelays: request.relays,
      publisher: manager,
      isCurrent,
    });
  }

  /** 前後の文字と空白で区切って参照文字列を挿入する。 */
  function insertInlineReference(editor: TipTapEditor, text: string): void {
    const { state } = editor;
    const { from, to } = state.selection;
    const before = from > 1 ? state.doc.textBetween(from - 1, from, "\n", "\n") : "";
    const after = to < state.doc.content.size - 1 ? state.doc.textBetween(to, to + 1, "\n", "\n") : "";
    const prefix = before && !/\s/.test(before) ? " " : "";
    const suffix = after && /\s/.test(after) ? "" : " ";
    editor
      .chain()
      .focus()
      .insertContentAt({ from, to }, `${prefix}${text}${suffix}`)
      .scrollIntoView()
      .run();
  }

  export function insertLineBreak(): void {
    if (!currentEditor || isEditorMutationBlocked()) return;
    revealToolbarCaret();
    currentEditor.commands.keyboardShortcut("Enter");
  }

  function canStartSubmit(): boolean {
    return (
      canSendNormalPost() &&
      (reactionComposerState.value && currentEditor ?
        canSubmitCurrentReaction(currentEditor) : resolveLivePostEligibility(
        currentEditor,
        mediaGalleryStore.hasNonPlaceholderItems(),
      )) &&
      !editorState.isSubmitPending &&
      !showSecretKeyDialog
    );
  }

  function canSendNormalPost(): boolean {
    return (
      !!currentEditor &&
      !!postManager &&
      !isSwitchingAccount &&
      !postStatus.sending &&
      !editorState.isUploading &&
      !postStatus.completed &&
      hasPostingCapability
    );
  }

  function canStartHostOwnedSubmit(editorInstance: TipTapEditor): boolean {
    return (
      resolveLivePostEligibility(
        editorInstance,
        mediaGalleryStore.hasNonPlaceholderItems(),
      ) &&
      !postStatus.sending &&
      !editorState.isUploading &&
      !postStatus.completed &&
      !pendingHostOwnedSecretKeySubmit &&
      (hasPostingCapability || !!postManager)
    );
  }

  function createHostOwnedMediaImetaMap(
    editorInstance: TipTapEditor,
  ): ImageImetaMetadataMap {
    if (!mediaFreePlacement) {
      return mediaGalleryStore.getMediaImetaMap();
    }
    const mediaMetadata: ImageImetaMetadataMap = {};
    editorInstance.state.doc.descendants((node) => {
      if (
        (node.type?.name !== "image" && node.type?.name !== "video") ||
        !node.attrs?.src ||
        node.attrs?.isPlaceholder
      )
        return;
      const m = node.attrs.m ?? node.attrs.mimeType;
      if (typeof m !== "string" || !m) return;
      const size = Number(node.attrs.size);
      mediaMetadata[node.attrs.src] = {
        m,
        blurhash: node.attrs.blurhash ?? undefined,
        dim: node.attrs.dim ?? undefined,
        alt: node.attrs.alt ?? undefined,
        ...(Number.isFinite(size) && size > 0 ? { size } : {}),
        ox: node.attrs.ox ?? imageOxMap[node.attrs.src],
        x: node.attrs.x ?? imageXMap[node.attrs.src],
        uploadProtocol: node.attrs.uploadProtocol ?? undefined,
      };
    });
    return mediaMetadata;
  }

  type HostOwnedSubmitSnapshot = Parameters<typeof buildHostOwnedComposerOutput>[0];
  type HostOwnedConfig = NonNullable<typeof hostOwnedConfig>;

  /**
   * A Host-owned submission whose content contains a secret key waits for the
   * user's confirmation. It keeps the snapshot captured at submit time, so the
   * Host receives exactly what the user confirmed. Raw state: the editor and
   * the snapshot must not be wrapped in deep reactive proxies.
   */
  let pendingHostOwnedSecretKeySubmit = $state.raw<{
    snapshot: HostOwnedSubmitSnapshot;
    trigger?: EditorSubmitTrigger;
    editor: TipTapEditor;
  } | null>(null);

  function captureHostOwnedSnapshot(
    editorInstance: TipTapEditor,
    config: HostOwnedConfig,
  ): HostOwnedSubmitSnapshot {
    // Live eligibility may allow submission before the debounced content
    // tracker runs; refresh hashtag tags from the final document snapshot.
    updateHashtagData(editorInstance.state.doc);

    // Capture every mutable input before entering the host handler. The handler
    // is then free to await without observing later editor/context mutations.
    const extraction = extractPostContentWithEmojiTags(editorInstance);
    const content =
      !mediaFreePlacement && mediaGalleryStore.getContentUrls().length > 0
        ? [extraction.content.trim(), ...mediaGalleryStore.getContentUrls()]
            .filter(Boolean)
            .join("\n")
        : extraction.content;
    const hashtagSnapshot = getHashtagDataSnapshot();
    const snapshot = {
      content,
      hashtagTags: hashtagSnapshot.tags.map((tag) => [...tag]),
      hashtags: [...hashtagSnapshot.hashtags],
      contentWarningAvailable: config.contentWarningEnabled === true,
      contentWarningEnabled:
        config.contentWarningEnabled === true &&
        contentWarningStore.value,
      contentWarningReason:
        config.contentWarningEnabled === true
          ? contentWarningReasonStore.value
          : "",
      emojiTags: extraction.emojiTags.map((tag) => [...tag]),
      mediaImetaMap: createHostOwnedMediaImetaMap(editorInstance),
      replyQuote: $state.snapshot(replyQuoteState.value),
      channel: $state.snapshot(effectiveChannelContextState.value),
    };

    return snapshot;
  }

  async function deliverHostOwnedSnapshot(
    config: HostOwnedConfig,
    snapshot: HostOwnedSubmitSnapshot,
    trigger?: EditorSubmitTrigger,
  ): Promise<void> {
    postStatusHandlers.markSending();
    try {
      const output = await buildHostOwnedComposerOutput(snapshot);
      const submitOptions = trigger?.shortcutId !== undefined
        ? { signal: config.signal, shortcutId: trigger.shortcutId }
        : { signal: config.signal };
      const result = await config.submit(output, submitOptions);
      if (config.signal.aborted) return;
      const eventId = getHostSubmissionEventId(result);
      notificationPort?.notifyPostSuccess({
        ...(eventId ? { eventId } : {}),
        ...(output.context.reply
          ? { replyToEventId: output.context.reply.eventId }
          : {}),
        ...(output.context.quotes.length
          ? {
              quotedEventIds: output.context.quotes.map(
                (quote) => quote.eventId,
              ),
            }
          : {}),
      });
      postStatusHandlers.markSuccess({
        success: true,
        ...(eventId ? { eventId } : {}),
      });
      if (isHostOwnedLiteBuild) {
        updatePostStatus({
          sending: false,
          success: false,
          error: false,
          message: "",
          completed: false,
        });
      }
    } catch {
      if (config.signal.aborted) return;
      notificationPort?.notifyPostError("post_error");
      postStatusHandlers.markFailure("postComponent.post_error");
    }
  }

  async function submitHostOwned(
    editorInstance: TipTapEditor,
    trigger?: EditorSubmitTrigger,
  ): Promise<void> {
    const config = hostOwnedConfig;
    if (!config || !canStartHostOwnedSubmit(editorInstance)) return;
    const snapshot = captureHostOwnedSnapshot(editorInstance, config);
    if (containsSecretKey(snapshot.content)) {
      pendingHostOwnedSecretKeySubmit = { snapshot, trigger, editor: editorInstance };
      return;
    }
    await deliverHostOwnedSnapshot(config, snapshot, trigger);
  }

  async function confirmHostOwnedSecretKeySubmit(): Promise<void> {
    const pending = pendingHostOwnedSecretKeySubmit;
    pendingHostOwnedSecretKeySubmit = null;
    const config = hostOwnedConfig;
    if (
      !pending ||
      !config ||
      config.signal.aborted ||
      componentDestroyed ||
      currentEditor !== pending.editor ||
      !canStartHostOwnedSubmit(pending.editor)
    ) return;
    await deliverHostOwnedSnapshot(config, pending.snapshot, pending.trigger);
  }

  function cancelHostOwnedSecretKeySubmit(): void {
    pendingHostOwnedSecretKeySubmit = null;
  }

  export async function submitPost(trigger?: EditorSubmitTrigger) {
    if (!currentEditor) return;
    if (isHostOwned) {
      await submitHostOwned(currentEditor, trigger);
      return;
    }
    if (!canStartSubmit()) return;
    if (isHostOwnedLiteBuild) return;
    if (!postManager) return;
    const editorInstance = currentEditor;
    const reactionTarget = reactionComposerState.value;
    if (reactionTarget) {
      if (!isReactionInputSettled(editorInstance)) {
        editorState.isSubmitPending = true;
        const settled = await settleReactionComposition(editorInstance);
        if (currentEditorStore.value === editorInstance) editorState.isSubmitPending = false;
        if (!settled || componentDestroyed || currentEditorStore.value !== editorInstance
          || reactionComposerState.value !== reactionTarget || !canStartSubmit() || !isReactionInputSettled(editorInstance)) return;
      }
      const value = inspectCurrentReaction(editorInstance).value;
      if (!value) return;
      const runtime = rxNostr;
      const auth = authState.value;
      const isCurrent = () => !componentDestroyed && currentEditorStore.value === editorInstance
        && rxNostr === runtime && isSameAuthSession(authState.value, auth) && reactionComposerState.value === reactionTarget;
      const operation = { editor: editorInstance, isCurrent };
      reactionSubmit = operation;
      let appliedResult = false;
      editorState.isSubmitPending = true;
      postStatusHandlers.markSending();
      try {
        const result = await postReactionService.react({ target: reactionTarget.event, relayHints: reactionTarget.relayHints,
          value, publisher: postManager, isCurrent });
        if (!isCurrent()) return;
        appliedResult = true;
        if (result.success) {
          clearReactionTarget('success');
          postStatusHandlers.markSuccess(result);
        } else markPostFailure(isNosskeyErrorMessage(result.error) ? result.error : 'reaction.failed');
      } finally {
        if (reactionSubmit === operation && (appliedResult || isCurrent())) {
          reactionSubmit = null;
          if (!componentDestroyed && currentEditorStore.value === editorInstance) editorState.isSubmitPending = false;
        }
      }
      return;
    }
    editorState.isSubmitPending = true;
    try {
      if (
        editorInstance.isDestroyed ||
        currentEditorStore.value !== editorInstance ||
        !canSendNormalPost()
      ) return;
      const postPayload = postManager.preparePostPayload(editorInstance);
      updateHashtagData(editorInstance.state.doc);
      if (containsSecretKey(postPayload.content)) {
        // Confirmation owns only the immutable snapshot. A submitted
        // composition session starts only when confirmation actually sends.
        postComponentUIStore.showSecretKeyDialog(postPayload.content, postPayload.emojiTags);
        editorState.isSubmitPending = false;
        return;
      }
      if (editorInstance.view.composing) {
        submittedCompositionController?.startSession(
          editorInputGuardKey.getState(editorInstance.state) ?? { idsByGeneration: new Map() },
        );
      }
      await postManager.performPostSubmission(
        editorInstance,
        postPayload,
        imageOxMap,
        imageXMap,
        () => {
          if (componentDestroyed) return;
          postStatusHandlers.markSending();
          editorState.isSubmitPending = false;
        },
        (result) => {
          if (!componentDestroyed) postStatusHandlers.markSuccess(result);
        },
        (error) => {
          if (!componentDestroyed) markPostFailure(error);
        },
      );
    } finally {
      if (!componentDestroyed && currentEditorStore.value === editorInstance) {
        editorState.isSubmitPending = false;
      }
    }
  }

  export function resetPostContent() {
    if (!isHostOwned) clearReactionTarget('reset');
    if (!currentEditor) return;
    if (!isHostOwnedLiteBuild && postManager) {
      postManager.resetPostContent(currentEditor);
      return;
    }
    currentEditor.chain().clearContent().run();
  }

  export function clearContentAfterSuccess() {
    if (!isHostOwned) clearReactionTarget('success');
    if (!isHostOwnedLiteBuild && postManager && currentEditor) {
      postManager.clearContentAfterSuccess(currentEditor);
      return;
    }
    if (currentEditor) {
      const pinnedHashtags =
        hostOwnedConfig?.hashtagPinEnabled === true
          ? selectPinnedHashtags(getHashtagDataSnapshot().hashtags)
          : [];
      hashtagPinStore.replace(pinnedHashtags);
      currentEditor.chain().clearContent().run();
      contentWarningStore.reset();
      contentWarningReasonStore.reset();
      mediaGalleryStore.clearAll();
      imageOxMap = {};
      imageXMap = {};
      clearReplyQuote();
      if (pinnedHashtags.length > 0) {
        currentEditor.commands.insertContent(
          ` ${pinnedHashtags.map((hashtag) => `#${hashtag}`).join(" ")}`,
        );
      }
      currentEditor.commands.focus("start");
    }
  }

  // UI状態管理をストアから取得して使用
  async function confirmSendWithSecretKey() {
    if (!showSecretKeyDialog || !canSendNormalPost()) return;
    const pendingPost = postComponentUIStore.getPendingPost();
    const pendingEmojiTags = postComponentUIStore.getPendingEmojiTags();
    if (!pendingPost.trim()) return;
    if (!isHostOwnedLiteBuild && postManager && currentEditor) {
      if (currentEditor.view.composing) {
        submittedCompositionController?.startSession(
          editorInputGuardKey.getState(currentEditor.state) ?? { idsByGeneration: new Map() },
        );
      }
      await submitPendingPostWithSecretKey({
        postManager,
        currentEditor,
        imageOxMap,
        imageXMap,
        pendingPost,
        pendingEmojiTags,
        onStart: () => {
          postStatusHandlers.markSending();
          postComponentUIStore.hideSecretKeyDialog();
        },
        onSuccess: postStatusHandlers.markSuccess,
        onFailure: markPostFailure,
      });
    }
  }

  const cancelSendWithSecretKey = postComponentUIStore.hideSecretKeyDialog;
  const closeFullscreen = postComponentUIStore.hideImageFullscreen;

  // --- フルスクリーンメディアリスト ---
  let fullscreenMediaList = $derived.by<FullscreenMediaItem[]>(() => {
    return collectFullscreenMediaItems({
      mediaFreePlacement,
      includeTemporaryGallery: mediaFreePlacement && !!reactionComposerState.value,
      galleryItems: mediaGalleryStore.items,
      currentEditor,
    });
  });

  let fullscreenMediaIndex = $derived(
    findFullscreenMediaIndex(
      fullscreenMediaList,
      fullscreenMediaId,
      fullscreenImageSrc,
    ),
  );

  function handleFullscreenNavigate(index: number): void {
    const item = getFullscreenMediaItemAt(fullscreenMediaList, index);
    if (!item) return;
    postComponentUIStore.showImageFullscreen(
      item.src,
      item.alt ?? "",
      item.id ?? "",
    );
  }

  $effect(() => {
    // Check the error first so the document is serialized only while an
    // error is shown, not after every typing pause.
    if (
      postStatus.error &&
      !isHostOwnedLiteBuild &&
      currentEditor &&
      postManager &&
      postManager.preparePostContent(currentEditor) !== editorState.content
    ) {
      updatePostStatus({ ...postStatus, error: false, message: "" });
    }
  });

  export function openFileDialog() {
    if (!mediaEnabled || isEditorMutationBlocked() || editorState.isSubmitPending || editorState.isUploading) return;
    fileInput?.click();
  }

  // --- モード切替時の自動整理 ---
  let isFirstModeRender = true;
  let previousGalleryMode = !mediaFreePlacementStore.value;

  $effect(() => {
    const isGalleryMode = !mediaFreePlacementStore.value;
    if (reactionComposerState.value) return;

    if (isFirstModeRender) {
      isFirstModeRender = false;
      previousGalleryMode = isGalleryMode;
      return;
    }
    if (!currentEditor) return;
    if (previousGalleryMode === isGalleryMode) return;
    previousGalleryMode = isGalleryMode;
    const editorInstance = currentEditor;

    if (isGalleryMode) {
      const moved = untrack(() =>
        moveEditorMediaToGallery({
          currentEditor: editorInstance,
          imageOxMap,
          imageXMap,
          addGalleryItem: (item: MediaGalleryItem) =>
            mediaGalleryStore.addItem(item),
          createMediaItemId: generateMediaItemId,
        }),
      );

      if (moved) {
        untrack(() => {
          imageOxMap = {};
          imageXMap = {};
        });
      }
    } else {
      const items = untrack(() => mediaGalleryStore.getItems());
      const transferResult = moveGalleryMediaToEditor({
        currentEditor: editorInstance,
        items,
      });

      if (transferResult.hadItems) {
        untrack(() => {
          imageOxMap = transferResult.imageOxMap;
          imageXMap = transferResult.imageXMap;
        });
      }

      untrack(() => mediaGalleryStore.clearAll());
    }
  });
</script>

<div
  class="post-container"
  class:editor-auto-grow={editorAutoGrow}
  data-post-editor-root
  style={postContainerStyle}
  bind:this={postContainerEl}
>
  <div
    class="editor-container"
    class:drag-over={dragOver}
    class:gallery-mode={galleryVisible}
    class:sending={postStatus.sending || submittedCompositionReadOnly}
    class:editor-submit-enabled={showEditorSubmitButton}
    class:account-avatar-placeholder={showAccountPlaceholder}
    onclick={handleEditorContainerClick}
    onkeydowncapture={handleEditorContainerKeydownCapture}
    onkeydown={handleEditorContainerKeydown}
    onbeforeinputcapture={blockSendingInput}
    onpastecapture={blockSendingInput}
    oncutcapture={blockSendingInput}
    ondropcapture={blockSendingInput}
    use:fileDropActionWithDragState={{
      dragOver: (v: boolean) => (dragOver = v),
    }}
    use:pasteAction
    use:touchAction
    use:keydownAction={!isHostOwned}
    aria-label={$_("postComponent.editor_label")}
    aria-readonly={!isHostOwned && (postStatus.sending || submittedCompositionReadOnly) ? "true" : undefined}
    aria-disabled={isHostOwned && postStatus.sending ? "true" : undefined}
    role="textbox"
    tabindex="-1"
    bind:this={editorContainerEl}
  >
    {#if !isHostOwnedLiteBuild && showAccountPlaceholder}
      <div class="editor-account-placeholder" aria-hidden="true">
        <ProfileAvatar
          pubkeyHex={authState.value.pubkey}
          displayName={profileData?.displayName}
          name={profileData?.name}
          showLoadingIndicator
          pending={profilePending}
          src={profileData?.picture || ""}
          alt=""
          fallbackAriaLabel=""
          rootClassName="editor-account-placeholder-avatar"
          imageClassName="editor-account-placeholder-image"
          fallbackClassName="editor-account-placeholder-fallback"
        />
      </div>
    {/if}
    {#if editor && currentEditor}
      <!-- svelte-tiptap の Editor 型差異を回避するためここでは any キャスト -->
      <EditorContent editor={currentEditor as any} class="editor-content" />
      <HashtagPinPopover
        editor={currentEditor}
        enabled={hashtagPinEnabled}
        disabled={postStatus.sending || submittedCompositionReadOnly}
      />
    {/if}
    {#if showEditorSubmitButton}
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div
        class="editor-submit-button-container"
        onpointerdowncapture={handleEditorSubmitButtonPointerDown}
      >
        <Button
          variant="primary"
          shape="circle"
          contentLayout="icon"
          className="editor-submit-button"
          disabled={!canPost ||
            postStatus.sending ||
            isUploading ||
            !hasPostingCapability ||
            postStatus.completed}
          onClick={() => {
            if (
              !canPost ||
              postStatus.sending ||
              isUploading ||
              !hasPostingCapability ||
              postStatus.completed
            )
              return;
            void submitPost();
          }}
          onfocus={restoreEditorFocusAfterEditorSubmitButtonFocus}
          ariaLabel={$_("postComponent.post")}
        >
          <div class="plane-icon svg-icon"></div>
        </Button>
      </div>
    {/if}
  </div>

  {#if galleryVisible}
    <ComposerMediaGallery />
  {/if}

  {#if mediaEnabled}
    <input
      type="file"
      accept={reactionComposerState.value
        ? 'image/png,image/jpeg,image/webp,image/gif,image/avif,.avif'
        : isHostOwned
          ? 'image/*,video/*,.avif'
          : MEDIA_FILE_ACCEPT_TYPES.join(',')}
      multiple={!reactionComposerState.value}
      onchange={handleFileSelect}
      bind:this={fileInput}
      style="display: none;"
    />
  {/if}

  {#if uploadErrorMessage}
    <div class="upload-error">{uploadErrorMessage}</div>
  {/if}
</div>

<!-- The Lite build selects its own handlers at build time so the normal
     posting path stays out of the Host-owned module graph. -->
<ConfirmDialog
  open={isHostOwnedLiteBuild ? pendingHostOwnedSecretKeySubmit !== null : showSecretKeyDialog}
  title={$_("postComponent.warning")}
  description={$_("postComponent.secret_key_detected")}
  confirmLabel={$_("postComponent.post")}
  cancelLabel={$_("postComponent.cancel")}
  confirmVariant="danger"
  onConfirm={isHostOwnedLiteBuild ? confirmHostOwnedSecretKeySubmit : confirmSendWithSecretKey}
  onCancel={isHostOwnedLiteBuild ? cancelHostOwnedSecretKeySubmit : cancelSendWithSecretKey}
  contentClass="secretkey-warning-dialog"
/>

<ImageFullscreen
  bind:show={showImageFullscreen}
  src={fullscreenImageSrc}
  alt={fullscreenImageAlt}
  onClose={closeFullscreen}
  mediaList={fullscreenMediaList}
  currentIndex={fullscreenMediaIndex}
  onNavigate={handleFullscreenNavigate}
/>

{#if showFloatingMessage}
  <FloatingMessage
    show={showFloatingMessage}
    x={floatingMessageX}
    y={floatingMessageY}
  >
    <div>{floatingMessageText}</div>
  </FloatingMessage>
{/if}

<style>
  :global(.editor-profile-mention) {
    color: var(--accent-color, currentColor);
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .post-container,
  .editor-container,
  :global(.editor-content),
  :global(.tiptap-editor) {
    width: 100%;
    flex: 1 1 auto;
  }

  .post-container,
  .editor-container,
  :global(.editor-content) {
    display: flex;
    flex-direction: column;
  }

  .post-container,
  :global(.editor-content),
  :global(.tiptap-editor) {
    min-height: 0;
  }

  :global(.editor-content),
  :global(.tiptap-editor) {
    height: 100%;
  }

  .post-container {
    max-width: 800px;
    align-items: stretch;
    overflow: visible;
    --post-editor-block-padding: 10px;
    --post-editor-line-height: 30px;
    --post-editor-submit-button-size: 40px;
    --post-editor-submit-button-inline-inset: 14px;
  }

  .upload-error {
    color: #c62828;
    font-size: 0.9rem;
    margin-bottom: 10px;
    width: 100%;
    text-align: left;
  }

  .editor-container {
    min-height: var(--post-editor-min-height, 92px);
    height: var(--post-editor-target-height, auto);
    max-height: var(--post-editor-target-height, auto);
    position: relative;
    cursor: text;
    outline: none;
    background: var(--surface-editor);
    -webkit-tap-highlight-color: transparent;
    overflow: hidden;
  }

  .post-container.editor-auto-grow,
  .post-container.editor-auto-grow .editor-container,
  .post-container.editor-auto-grow :global(.editor-content),
  .post-container.editor-auto-grow :global(.tiptap-editor) {
    flex: 0 0 auto;
  }

  .post-container.editor-auto-grow .editor-container,
  .post-container.editor-auto-grow :global(.editor-content),
  .post-container.editor-auto-grow :global(.tiptap-editor) {
    height: auto;
  }

  .post-container.editor-auto-grow .editor-container {
    min-height: 0;
    max-height: none;
  }

  .post-container.editor-auto-grow :global(.tiptap-editor) {
    min-height: calc(
      var(--post-editor-auto-grow-min-lines) + var(--post-editor-block-padding) +
        var(--post-editor-block-padding)
    );
    max-height: calc(
      var(--post-editor-auto-grow-max-lines) + var(--post-editor-block-padding) +
        var(--post-editor-block-padding)
    );
  }

  :global(.editor-account-placeholder) {
    position: absolute;
    top: 11px;
    left: 14px;
    z-index: 3;
    width: 28px;
    height: 28px;
    pointer-events: none;
    user-select: none;
    -webkit-user-select: none;
  }

  :global(.editor-account-placeholder-avatar) {
    display: block;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: 50%;
  }

  :global(.editor-account-placeholder-image),
  :global(.editor-account-placeholder-fallback) {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }

  :global(.editor-account-placeholder-image) {
    opacity: 0.5;
    object-fit: cover;
  }

  :global(.editor-account-placeholder-fallback[data-loading="true"]) {
    visibility: hidden;
    animation: none;
  }

  .editor-container.account-avatar-placeholder
    :global(p.is-editor-empty:first-child::before) {
    padding-left: 38px;
  }

  .editor-container.sending {
    background: color-mix(
      in srgb,
      var(--surface-editor) 82%,
      var(--surface-button) 18%
    );
    cursor: not-allowed;
  }

  .editor-container.sending :global(.tiptap-editor) {
    cursor: not-allowed;
    opacity: 0.72;
  }

  .editor-container.editor-submit-enabled.sending :global(.tiptap-editor) {
    pointer-events: none;
  }

  .editor-container.sending :global(.editor-image-button),
  .editor-container.sending :global(.custom-emoji-drag-target),
  .editor-container.sending :global(.media-delete-btn) {
    pointer-events: none;
  }

  .editor-container.editor-submit-enabled :global(.tiptap-editor) {
    padding-inline-end: calc(var(--post-editor-submit-button-inline-inset) + var(--post-editor-submit-button-size));
  }

  .editor-submit-button-container {
    position: absolute;
    inset-inline-end: var(--post-editor-submit-button-inline-inset);
    bottom: var(--post-editor-block-padding);
    z-index: 4;
  }

  .post-container.editor-auto-grow .editor-submit-button-container {
    bottom: calc(
      var(--post-editor-block-padding) +
        (var(--post-editor-line-height) - var(--post-editor-submit-button-size)) /
        2
    );
  }

  :global(.editor-submit-button) {
    width: var(--post-editor-submit-button-size);
    height: var(--post-editor-submit-button-size);
    flex: 0 0 var(--post-editor-submit-button-size);
  }

  :global(button.editor-submit-button .plane-icon.svg-icon) {
    width: 22px;
    height: 22px;
    mask-image: url("/icons/paper-plane-solid-full.svg");
    margin-inline-end: 1px;
    margin-top: 1px;
  }

  .editor-container.drag-over {
    border: 3px dashed var(--theme);
  }

  /* 画像・アンケートカードのドラッグ中は行間のバーで位置を示すため、テキスト用のドロップカーソルを隠す */
  :global(.block-node-dragging > .tiptap-dropcursor) {
    display: none !important;
  }

  /* ギャラリーモード時はドロップカーソル（差し込み位置バー）を常に非表示 */
  .editor-container.gallery-mode :global(.tiptap-dropcursor) {
    display: none !important;
  }

  /* Tiptapエディターのスタイル */
  :global(.tiptap-editor) {
    display: block;
    padding: var(--post-editor-block-padding);
    font-family: inherit;
    font-size: 1.25rem;
    line-height: var(--post-editor-line-height);
    outline: none;
    overflow-y: auto;
    overflow-x: hidden;
    scroll-padding-bottom: 16px;
    scroll-behavior: auto;
    will-change: scroll-position;
    transform: translateZ(0);
    -webkit-tap-highlight-color: transparent;

    :global(.editor-paragraph) {
      margin: 0;
      padding: 0;
      color: var(--text);
      position: relative;
      z-index: 2;
      word-break: normal;
      overflow-wrap: anywhere;
      line-break: loose;
      white-space: break-spaces;
    }

    :global(.hashtag) {
      color: var(--hashtag-text);
      font-weight: 600;
      background: var(--hashtag-bg);
      padding: 2px 4px;
      border-radius: 4px;
      word-break: break-all;
    }

    /* 下辺の角丸を消し、固定中の下線を端までまっすぐにする */
    :global(.hashtag.pinned) {
      box-shadow: inset 0 -2px 0 var(--theme);
      border-end-start-radius: 0;
      border-end-end-radius: 0;
    }

    /* 入力中のサジェスト装飾で分割された span を1つのハッシュタグとしてつなげる */
    :global(.hashtag.hashtag-split-head) {
      padding-inline-end: 0;
      border-start-end-radius: 0;
      border-end-end-radius: 0;
    }

    :global(.hashtag.hashtag-split-tail) {
      padding-inline-start: 0;
      border-start-start-radius: 0;
      border-end-start-radius: 0;
    }

    :global(.preview-link) {
      color: var(--link);
      word-break: break-all;
    }

    :global(.preview-link:visited) {
      color: var(--link-visited);
    }

    :global(p.is-editor-empty:first-child::before) {
      color: var(--text);
      content: attr(data-placeholder);
      float: left;
      height: 0;
      pointer-events: none;
      opacity: 0.6;
    }

    :global(.toolbar-caret) {
      display: inline-block;
      width: 0;
      height: 1.5em;
      margin-left: -1px;
      border-left: 2px solid var(--text);
      vertical-align: -0.25em;
      pointer-events: none;
      animation: toolbar-caret-blink 1s steps(1) infinite;
    }
  }

  @keyframes toolbar-caret-blink {
    0%,
    49% {
      opacity: 1;
    }
    50%,
    100% {
      opacity: 0;
    }
  }

  /* ドロップゾーンのフェードアウトアニメーション（改善版） */
  :global(.drop-zone-fade-out) {
    animation: dropZoneFadeOut 0.3s ease-out forwards;
  }

  @keyframes dropZoneFadeOut {
    from {
      opacity: 0.9;
      transform: scale(1);
    }
    to {
      opacity: 0;
      transform: scale(0.8);
    }
  }

  /* タッチデバイス用の追加スタイル */
  @media (hover: none) and (pointer: coarse) {
    .editor-container {
      -webkit-tap-highlight-color: transparent;
      will-change: scroll-position;
    }

    /* ドラッグ中の視覚フィードバック強化 */
    :global(.editor-image-button[data-dragging="true"]) {
      z-index: 1;
    }

    :global(.tiptap-editor) {
      -webkit-user-select: text;
      user-select: text;
      -webkit-transform: translateZ(0);
      transform: translateZ(0);
      backface-visibility: hidden;
    }
  }

  /* ProseMirror のギャップカーソルの色を上書き（Light / Dark 対応） */
  :global(.tiptap-editor .ProseMirror-gapcursor):after,
  :global(.tiptap-editor .ProseMirror-gapcursor):before {
    border-top-color: light-dark(black, white);
  }
</style>
