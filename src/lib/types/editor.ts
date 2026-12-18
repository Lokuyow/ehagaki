// --- Editor, Post, Draft, ContentTracking, EditorEvents関連型定義 ---

import type { Editor as TipTapEditor } from "@tiptap/core";
import type { Readable } from "svelte/store";
import type { MediaGalleryItem } from "./media";
import type { ReactionInputMode } from '../reactionValue';
import type { ChannelContextState } from "./nostr";
import type { CustomEmojiSelection } from "../customEmojiUsage";
import type { CustomEmojiItem } from "../customEmoji";
import type { ProfileMentionCandidate, ProfileMentionSource } from "../profileMention";
import type { EHagakiHostSubmitShortcut } from "../../web-component/types";

// Post and Editor types
export interface PostStatus {
    sending: boolean;
    success: boolean;
    error: boolean;
    message: string;
    completed?: boolean;
}

export interface EditorState {
    isSubmitPending: boolean;
    content: string;
    canPost: boolean;
    submitIcon: 'plane' | 'favorite';
    isUploading: boolean;
    uploadErrorMessage: string;
    postStatus: PostStatus;
    hasImage?: boolean;
}

export interface PostResult {
    success: boolean;
    fullyDelivered?: boolean;
    /** The first ACK is committed; remaining relay deliveries are still running. */
    deliveryPending?: boolean;
    /** Internal completion, never serialized into embed messages. */
    deliverySettled?: Promise<PostResult>;
    /** Internal success state: the published event belongs to a prior session, so preserve the active composer. */
    preserveComposerContent?: boolean;
    error?: string;
    eventId?: string;
    acceptedRelays?: string[];
    rejectedRelays?: RelayRejection[];
    timedOutRelays?: string[];
    authRequiredRelays?: string[];
    delivery?: PostDeliverySummary;
    event?: import("./nostr").NostrEvent;
}

export interface PostDeliveryClassResult {
    status: "delivered" | "partial" | "not-delivered" | "unavailable" | "cancelled";
    requestedRelays: string[];
    acceptedRelays: string[];
    rejectedRelays: RelayRejection[];
    timedOutRelays: string[];
    authRequiredRelays: string[];
    unconfirmedRelays: string[];
}

export interface PostDeliverySummary {
    authorWrite: PostDeliveryClassResult;
    taggedUserRead: Record<string, PostDeliveryClassResult>;
    additional: PostDeliveryClassResult[];
}

export type RelayRejectionCategory =
    | "auth-required"
    | "restricted"
    | "blocked"
    | "rate-limited"
    | "duplicate"
    | "invalid"
    | "pow"
    | "error"
    | "mute"
    | "unsupported"
    | "unknown";

export interface RelayRejection {
    relay: string;
    reason?: string;
    category: RelayRejectionCategory;
}

// Editor and Utils types
export interface NodeData {
    type: string;
    attrs?: Record<string, unknown>;
    content?: NodeData[];
}

export interface DragEvent {
    type: "start" | "move" | "end";
    details?: Record<string, unknown>;
    getPos?: () => number;
}

export interface CleanUrlResult {
    cleanUrl: string;
    actualLength: number;
}

// ContentTracking Extension types
export interface ContentTrackingOptions {
    isMediaConversionDisabled?: () => boolean;
    debounceDelay?: number;
    enableHashtags?: boolean;
    enableAutoLink?: boolean;
    enableImageConversion?: boolean;
}

// Menu Item types
export interface MenuItem {
    label: string;
    action: () => void;
    disabled?: boolean;
    src?: string;
    icon?: string;
}

// Editor Event Listener types
export interface EditorEventCallbacks {
    onContentUpdate?: (plainText: string, hasMedia: boolean) => void;
    onImageFullscreenRequest?: (
        src: string,
        alt: string,
        mediaId?: string,
    ) => void;
    onSelectImageNode?: (pos: number) => void;
}

export interface EditorEventHandlers {
    handleContentUpdate: EventListener;
    handleImageFullscreenRequest: EventListener;
    handleSelectImageNode: EventListener;
}

export interface EditorSubmitTrigger {
    readonly shortcutId?: string;
}

export interface SetupEventListenersParams {
    currentEditor: TipTapEditor | null;
    editorContainerEl: HTMLElement | null;
    callbacks: EditorEventCallbacks;
}

export interface InitializeEditorParams {
    isReactionMode?: () => boolean;
    onReactionImageUrls?: (urls: string[]) => void;
    getReactionInputMode?: () => ReactionInputMode;
    isInputBlocked?: () => boolean;
    isCompositionInputAllowed?: () => boolean;
    compositionController?: import('../editor/submittedComposition').SubmittedCompositionController;
    placeholderText: string;
    editorContainerEl: HTMLElement | null;
    currentEditor: TipTapEditor | null;
    hasStoredKey: boolean;
    hasPostingCapability?: boolean;
    submitPost: (trigger?: EditorSubmitTrigger) => Promise<void>;
    onCustomEmojiSelect?: (emoji: CustomEmojiSelection) => void;
    getCustomEmojiItems?: () => CustomEmojiItem[];
    getProfileMentionItems?: (query: string) => ProfileMentionCandidate[];
    profileMentionSource?: ProfileMentionSource;
    resolvePollQuote?: import('../editor/pollQuoteExtension').ResolvePollQuote;
    enterKeyBehavior?: "newline" | "submit";
    hostOwnedLite?: boolean;
    submitShortcuts?: readonly EHagakiHostSubmitShortcut[];
    uploadFiles?: (files: File[] | FileList) => void;
    eventCallbacks: EditorEventCallbacks;
}

export interface InitializeEditorResult {
    editor: Readable<TipTapEditor>;
    unsubscribe: () => void;
    handlers: EditorEventHandlers;
}

export interface CleanupEditorParams {
    unsubscribe: () => void;
    componentUnsubscribe: () => void;
    handlers: EditorEventHandlers;
    currentEditor: TipTapEditor | null;
    editorContainerEl: HTMLElement | null;
    submitPost: (trigger?: EditorSubmitTrigger) => Promise<void>;
}

// Draft types
export interface DraftReplyNotificationRecipientData {
    pubkey: string;
    displayName: string | null;
    picture?: string | null;
    enabled: boolean;
}

export interface DraftReplyQuoteEntryData {
    mode: import('./nostr').ReplyQuoteMode;
    eventId: string;
    relayHints: string[];
    authorPubkey: string | null;
    quoteNotificationEnabled?: boolean;
    replyNotificationRecipients?: DraftReplyNotificationRecipientData[];
    authorDisplayName: string | null;
    authorPicture?: string | null;
    /** Pubkey whose profile `authorDisplayName` / `authorPicture` came from. Absent in older drafts. */
    authorPresentationPubkey?: string | null;
    referencedEvent: import('./nostr').NostrEvent | null;
    rootEventId: string | null;
    rootRelayHint: string | null;
    rootPubkey: string | null;
}

export interface DraftReplyQuoteSelectionData {
    reply: DraftReplyQuoteEntryData | null;
    quotes: DraftReplyQuoteEntryData[];
}

export type DraftReplyQuoteData = DraftReplyQuoteSelectionData | DraftReplyQuoteEntryData;

export interface DraftChannelMetadataData {
    name: string | null;
    about: string | null;
    picture: string | null;
}

export interface DraftChannelMetadataOverrides {
    name?: string | null;
    about?: string | null;
    picture?: string | null;
}

/** Legacy persisted shape. Presentation values are seeds, not overrides. */
export interface DraftChannelDataV1 extends ChannelContextState {
    version?: never;
    /** Legacy runtime field. It is ignored during decode and never re-saved. */
    isMetadataLoading?: boolean;
}

export interface DraftChannelDataV2 {
    version: 2;
    eventId: string;
    relayHints: string[];
    channelRelayCandidates?: string[];
    seedMetadata?: DraftChannelMetadataData;
    overrides?: DraftChannelMetadataOverrides;
}

export type DraftChannelData = DraftChannelDataV1 | DraftChannelDataV2;

export interface Draft {
    id: string;
    content: string;
    preview: string;
    timestamp: number;
    pinned?: boolean;
    galleryItems?: MediaGalleryItem[];
    channelData?: DraftChannelData;
    replyQuoteData?: DraftReplyQuoteData;
}
