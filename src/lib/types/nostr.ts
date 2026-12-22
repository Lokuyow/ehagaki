// --- Nostr, Auth, Relay, Profile, PostManager関連型定義 ---

import type { createRxNostr } from "rx-nostr";
import type { Editor as TipTapEditor } from "@tiptap/core";
import type { EventTemplate } from "nostr-tools";
import type { WindowNostr } from "nostr-tools/nip07";
import type { ImetaField, ImageImetaMetadataMap } from "./media";
import type { AppPostNotificationPort } from "../appNotificationPort";
import type { PostHistoryRawEventAttestation } from "../postHistoryRawEventVerification";
import type { AuthSessionSink } from "@ehagaki/nostr-login-core/authSessionSink";
import type { LoginStorageKeys } from "@ehagaki/nostr-login-core/storageKeys";
import type { PublicKeyData } from "@ehagaki/nostr-login-core/keys";
import type { KeyManagerError } from "@ehagaki/nostr-login-core/keyStorage";
import type { LoginMethod } from "@ehagaki/nostr-login-core/session";
import type { Nip49Codec } from "@ehagaki/nostr-login-core/nip49";
import type { Nip46Service } from "@ehagaki/nostr-login-core/nip46Service";
import type { Nip46RelayResolution, Nip46SessionData } from "@ehagaki/nostr-login-core/nip46/types";
import type { ParentClientAuthService } from "../parentClientAuthService";

// App Store types
export type AccountAuthType = LoginMethod;

export interface AuthState {
    type: 'none' | AccountAuthType;
    isAuthenticated: boolean;
    pubkey: string;
    npub: string;
    nprofile: string;
    isValid: boolean;
    isInitialized: boolean;
    isExtensionLogin?: boolean;
    serviceWorkerReady?: boolean;
    nosskeySessionGeneration?: number;
}

export interface HashtagData {
    content: string;
    hashtags: string[];
    tags: string[][];
}

// NIP-46 session data
export type { Nip46RelayResolution, Nip46SessionData };

export type ParentClientCapability =
    | 'signEvent'
    | 'nip44.encrypt'
    | 'nip44.decrypt';

export interface ParentClientSessionData {
    version: 1;
    pubkeyHex: string;
    parentOrigin: string;
    capabilities: ParentClientCapability[];
    connectedAt: number;
}

// Auth-related types
export interface AuthResult {
    success: boolean;
    error?: string;
    pubkeyHex?: string;
}

/** The account's key written out as an ncryptsec, or why it could not be. */
export type NcryptsecExportResult =
    | { success: true; ncryptsec: string }
    | { success: false; error: string };

export type { PublicKeyData };

export interface AuthServiceDependencies {
    /** Receives the session the login services establish (eHagaki: `authStore`). */
    session: AuthSessionSink;
    /** The app's NIP-46 remote signer service. */
    nip46Service: Nip46Service;
    /** The app's parent-client (iframe embed) login service. */
    parentClientAuthService: ParentClientAuthService;
    keyManager?: KeyManagerInterface;
    /**
     * Encrypts and decrypts NIP-49 ncryptsec keys, preferably off the UI
     * thread. Without it, encrypted saving and ncryptsec logins are refused.
     */
    nip49Codec?: Nip49Codec;
    /**
     * Wraps the key of an encrypted account with a passkey (WebAuthn PRF).
     * Without it, passkey unlock is not offered.
     */
    passkeyUnlock?: import('@ehagaki/nostr-login-core/passkeyUnlock').PasskeyUnlock;
    /** Where accounts, saved keys and NIP-46 sessions are kept. */
    localStorage: Storage;
    /** The keys saved secret keys and passkey records are kept under (eHagaki: `EHAGAKI_LOGIN_STORAGE_KEYS`). */
    storageKeys: LoginStorageKeys;
    indexedDB?: IDBFactory;
    caches?: CacheStorage;
    window?: Window;
    navigator?: Navigator;
    /** Whether the app runs a service worker that must be told about logouts. */
    serviceWorkerEnabled: boolean;
    /** Whether nsec sign-in and saved secret keys are allowed. */
    localNsecAuthEnabled: boolean;
    /** Whether read-only npub / nprofile sign-in is allowed. */
    publicKeyAuthEnabled: boolean;
    console?: Console;
    // Per-method overrides of `session`, kept for focused tests.
    setPublicKeyAuth?: (pubkey: string, npub: string, nprofile: string) => void;
    setNsecAuth?: (pubkey: string, npub: string, nprofile: string) => void;
    setNip07Auth?: (pubkey: string, npub: string, nprofile: string) => void;
    setNip46Auth?: (pubkey: string, npub: string, nprofile: string) => void;
    setParentClientAuth?: (pubkey: string, npub: string, nprofile: string) => void;
    clearAuthState?: () => void;
    secretKeyStore?: {
        value: string | null;
        set: (value: string | null) => void;
    };
}

export interface KeyManagerInterface {
    getFromStore(): string | null;
    loadFromStorage(pubkeyHex?: string): string | null;
    isWindowNostrAvailable(): boolean;
}

export interface KeyManagerDeps {
    /** Where saved secret keys are kept. */
    localStorage: Storage;
    /** The keys saved secret keys are kept under. */
    storageKeys: LoginStorageKeys;
    console?: Console;
    secretKeyStore?: {
        value: string | null;
        set: (value: string | null) => void;
    };
    window?: Window;
    clearAuthStateFn?: () => void;
}

export type { KeyManagerError };

// Relay and Profile types
export type RelayConfig = { [url: string]: { read: boolean; write: boolean } } | string[];

export interface RelayManagerDeps {
    localStorage?: Storage;
    console?: Console;
    setTimeoutFn?: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>;
    clearTimeoutFn?: (timeoutId: ReturnType<typeof setTimeout>) => void;
    onRelayConfigSaved?: (pubkeyHex: string, relayConfig: RelayConfig | null) => void | Promise<void>;
    relayListUpdatedStore?: {
        value: number;
        set: (value: number) => void;
    };
    /** Mount-scoped Full embed input. Never persisted by RelayManager. */
    hostRelayConfig?: RelayConfig;
}

export interface RelayFetchOptions {
    forceRemote?: boolean;
    timeoutMs?: number;
    signal?: AbortSignal;
}

export interface RelayFetchResult {
    success: boolean;
    relayConfig?: RelayConfig;
    source?: 'localStorage' | 'kind10002' | 'kind3' | 'fallback';
    error?: string;
    updatedAtFromEvent?: number;
}

export interface UserRelaysFetchResult {
    success: boolean;
    relayConfig: RelayConfig;
    source: 'localStorage' | 'kind10002' | 'kind3' | 'fallback' | 'host';
}

// Post Manager types
export interface HashtagStore {
    hashtags: string[];
    tags: string[][];
}

// Hashtag History types
export interface HashtagHistoryEntry {
    tag: string;
    lastUsed: number;
    useCount?: number;
}

export interface PostManagerDeps {
    /** Test seam for per-pubkey lookup; implementations must honor the Directory's consumer deadline. */
    nip65ReadRelayLookupFn?: (
        pubkeyHex: string,
        options?: { discoveryRelays?: string[]; deadlineAt?: number; resolveOnReadRoute?: boolean; operation?: import("../relay/operation").RelayOperation },
    ) => Promise<{ readRelays: string[] }>;
    authStateStore?: {
        value: AuthState;
    };
    hashtagStore?: HashtagStore;
    mediaFreePlacementStore?: {
        value: boolean;
    };
    mediaGalleryStore?: {
        getContentUrls: () => string[];
        getImageBlurhashMap: () => ImageImetaMetadataMap;
        clearAll: () => void;
    };
    contentWarningStore?: {
        value: boolean;
        reset: () => void;
    };
    contentWarningReasonStore?: {
        value: string;
        reset: () => void;
    };
    hashtagSnapshotFn?: (store: HashtagStore) => HashtagData;
    keyManager?: KeyManagerInterface;
    window?: { nostr?: Pick<WindowNostr, "signEvent"> };
    console?: Console;
    createImetaTagFn?: (meta: ImetaField) => Promise<string[]>;
    getClientTagFn?: () => string[] | null;
    seckeySignerFn?: (key: string) => PostManagerSigner;
    getNip46SignerForSessionFn?: (
        expectedPubkey: string,
    ) => Promise<PostManagerSigner | null | undefined>;
    getParentClientSignerFn?: () => PostManagerSigner | null | undefined;
    savePostHistoryFn?: (input: {
        event: NostrEvent;
        attestation?: PostHistoryRawEventAttestation;
        acceptedRelays?: string[];
        relayHints?: string[];
    }) => void | Promise<void>;
    saveSensitivePayloadFn?: (input: import("../storage/sensitivePayloadRepository").SaveSensitivePayloadInput) => void | Promise<void>;
    storeSignedEventsFn?: (inputs: import("../postHistoryRawEventVerification").AttestedPostHistoryRawEvent[], isActive: () => boolean) => void | Promise<void>;
    writeRelaysStore?: { value: string[] };
    extractContentWithImagesFn?: (editor: TipTapEditor) => string;
    extractContentWithEmojiTagsFn?: (editor: TipTapEditor) => {
        content: string;
        emojiTags: string[][];
    };
    extractImageBlurhashMapFn?: (editor: TipTapEditor) => Record<string, string>;
    resetEditorStateFn?: () => void;
    resetPostStatusFn?: () => void;
    iframeMessageService?: {
        notifyPostSuccess: (options?: {
            eventId?: string;
            replyToEventId?: string;
            quotedEventIds?: string[];
        }) => boolean;
        notifyPostError: (error?: string | { code: string; message?: string }) => boolean;
    };
    notificationPort?: AppPostNotificationPort;
    hashtagPinStore?: {
        has(hashtag: string): boolean;
        replace(hashtags: readonly string[]): void;
    };
    saveHashtagsToHistoryFn?: (hashtags: string[]) => void | Promise<void>;
    channelContextState?: { value: ChannelContextState | null };
    replyQuoteState?: { value: ReplyQuoteComposerState };
    settingsStore?: {
        clientTagEnabled?: boolean;
        failClosedContentWarning?: boolean;
        quoteNotificationEnabled: boolean;
        replyNotificationEnabled?: boolean;
    };
    replyQuoteService?: {
        buildReplyTags: (state: ReplyQuoteState) => string[][];
        buildQuoteTags: (state: ReplyQuoteState, includePTags?: boolean) => string[][];
        generateNostrUri: (eventId: string, relayHints: string[], authorPubkey?: string | null) => string;
        extractInlineQuoteTags?: (content: string, includePTags?: boolean) => string[][];
    };
    clearReplyQuoteFn?: () => void;
}

export interface PostManagerSigner {
    signEvent: (event: EventTemplate) => Promise<unknown>;
}

// マルチアカウント管理
export interface StoredAccount {
    pubkeyHex: string;
    type: AccountAuthType;
    addedAt: number;
}

// profileManager.ts から移動した型定義
export interface ProfileManagerDeps {
    localStorage?: Storage;
    navigator?: Navigator;
    setTimeoutFn?: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>;
    clearTimeoutFn?: (timeoutId: ReturnType<typeof setTimeout>) => void;
    console?: Console;
    rxNostrFactory?: () => ReturnType<typeof createRxNostr>;
}

export interface ProfileData {
    name: string;
    displayName: string;
    nip05?: string | null;
    picture: string;
    npub: string;
    nprofile: string;
    profileRelays?: string[];
    fetchedAt?: number;
    updatedAtFromEvent?: number;
}

// Reply / Quote types (NIP-10, NIP-18, NIP-21)
export type ReplyQuoteMode = 'reply' | 'quote';

export interface ReplyQuoteState {
    mode: ReplyQuoteMode;
    eventId: string;
    relayHints: string[];
    authorPubkey: string | null;
    quoteNotificationEnabled: boolean;
    replyNotificationRecipients?: ReplyNotificationRecipient[];
    authorDisplayName: string | null;
    authorPicture: string | null;
    /** Source for preview-only author display name and picture, not identity/event provenance. */
    authorPreviewPresentationSource?: 'none' | 'host-preload' | 'profile-sync' | 'draft';
    referencedEvent: NostrEvent | null;
    rootEventId: string | null;
    rootRelayHint: string | null;
    rootPubkey: string | null;
    loading: boolean;
    error: string | null;
    /** Runtime-only identity. Draft serialization intentionally excludes it. */
    ownerToken?: symbol;
}

export interface ReplyNotificationRecipient {
    pubkey: string;
    displayName: string | null;
    picture: string | null;
    enabled: boolean;
}

export interface ReplyQuoteComposerState {
    reply: ReplyQuoteState | null;
    quotes: ReplyQuoteState[];
}

export interface ChannelContextState {
    eventId: string;
    relayHints: string[];
    channelRelays?: string[];
    name: string | null;
    about: string | null;
    picture: string | null;
}

export interface ResolvedChannelMetadata {
    channelEventId: string;
    relayHints: string[];
    channelRelays?: string[];
    name: string | null;
    about: string | null;
    picture: string | null;
    creatorPubkey: string | null;
    createEventCreatedAt: number | null;
    metadataEventId: string | null;
    metadataCreatedAt: number | null;
}

export type ChannelMetadataLookupStatus = "complete" | "incomplete";

export interface VerifiedChannelMetadata extends ResolvedChannelMetadata {
    creatorPubkey: string;
    createEventCreatedAt: number;
    verifiedSourceRelays: string[];
}

export type ChannelNetworkFailureReason =
    | "root-not-found"
    | "wrong-kind"
    | "timeout"
    | "request-error";

export type ChannelNetworkResolution =
    | {
        status: "resolved";
        quality: "verified-metadata";
        metadataLookup: ChannelMetadataLookupStatus;
        metadata: VerifiedChannelMetadata;
    }
    | {
        status: "root-only";
        quality: "verified-root-only";
        reason: "invalid-root-content" | "no-valid-metadata";
        metadataLookup: ChannelMetadataLookupStatus;
        channelEventId: string;
        creatorPubkey: string;
        createEventCreatedAt: number;
        verifiedSourceRelays: string[];
    }
    | {
        status: "failed";
        reason: ChannelNetworkFailureReason;
        cause?: unknown;
    }
    | {
        status: "aborted";
    };

export interface NostrEvent {
    id: string;
    pubkey: string;
    created_at: number;
    kind: number;
    tags: string[][];
    content: string;
    sig: string;
}

export interface ReplyQuoteQueryResult {
    reply: ReplyQuoteQueryTarget | null;
    quotes: ReplyQuoteQueryTarget[];
}

export interface ReplyQuoteQueryTarget {
    eventId: string;
    relayHints: string[];
    authorPubkey: string | null;
}

export interface ReplyQuoteHydrationTarget extends ReplyQuoteQueryTarget {
    mode: ReplyQuoteMode;
    ownerToken: symbol;
}

export interface ReplyQuoteUpdateTarget {
    eventId: string;
    mode: ReplyQuoteMode;
    ownerToken: symbol;
    /** Optional canonical relay evidence to store while hydrating a resolved event. */
    relayHints?: string[];
}

export interface ChannelContextQueryTarget {
    eventId: string;
    relayHints: string[];
    channelRelays?: string[];
    name?: string | null;
    about?: string | null;
    picture?: string | null;
}

// Global Window extensions
declare global {
    interface Window {
        nostr?: WindowNostr;
        nostrZap?: {
            initTargets: () => void;
        };
    }
}
