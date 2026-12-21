import { EHAGAKI_LOGIN_STORAGE_KEYS } from "./appLoginStorageKeys";

// --- fileUploadManager用定数 ---
export const DEFAULT_API_URL = "https://nostr.build/api/v2/upload/files";
export const MAX_FILE_SIZE = 1024 * 1024 * 1024; // 1GB

export const IMAGE_RESIZE_LIMITS = { maxPixels: 8_000_000, maxLongEdge: 8192 } as const;

export const COMPRESSION_OPTIONS_MAP = {
    none: {
        skip: true
    },
    high: {
        maxShortEdge: 2048,
        fileType: "image/webp" as const,
        quality: 0.95,
    },
    medium: {
        maxShortEdge: 1024,
        fileType: "image/webp" as const,
        quality: 0.80,
    },
    low: {
        maxShortEdge: 800,
        fileType: "image/webp" as const,
        quality: 0.50,
    }
} as const;

export { VIDEO_COMPRESSION_OPTIONS_MAP } from './videoCompression/videoCompressionConfig';

export const HASHTAG_REGEX = /(?:^|[\s\n\u3000])#([^\s\n\u3000#]+)/g;

export const ALLOWED_PROTOCOLS = ['http:', 'https:'];
export const ALLOWED_IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.avif'];
export const ALLOWED_VIDEO_EXTENSIONS = ['.mp4', '.webm', '.mov', '.avi', '.mkv'];
export const ALLOWED_AUDIO_EXTENSIONS = ['.mp3', '.m4a', '.aac', '.ogg', '.oga', '.opus', '.wav', '.flac', '.weba'];

// --- SvelteImageNode用定数 ---
export const LONG_PRESS_DELAY = 400; // ms
export const MOVE_CANCEL_THRESHOLD = 10; // px

// --- スクロール関連定数 ---
export const SCROLL_THRESHOLD = 100; // px, ドラッグ時の自動スクロール境界範囲
export const SCROLL_BASE_SPEED = 1;  // px/frame, 自動スクロールの基本速度
export const SCROLL_MAX_SPEED = 10;   // px/frame, 自動スクロールの最大速度

// --- SettingsDialog用定数 ---
export const DEFAULT_COMPRESSION_LEVEL = "medium";
export const DEFAULT_CLIENT_TAG_ENABLED = true;
export const DEFAULT_SHOW_MASCOT = true;
export const DEFAULT_SHOW_FLAVOR_TEXT = true;
export const DEFAULT_QUOTE_NOTIFICATION_ENABLED = false;
export const DEFAULT_REPLY_NOTIFICATION_ENABLED = false;
export const DEFAULT_FAIL_CLOSED_CONTENT_WARNING = false;

export const STORAGE_KEYS = {
    HISTORY_ACTIVE_TAB: "historyActiveTab",
    LOCALE: "locale",
    UPLOAD_ENDPOINT: "uploadEndpoint",
    CLIENT_TAG_ENABLED: "clientTagEnabled",
    QUOTE_NOTIFICATION_ENABLED: "quoteNotificationEnabled",
    REPLY_NOTIFICATION_ENABLED: "replyNotificationEnabled",
    FAIL_CLOSED_CONTENT_WARNING: "failClosedContentWarning",
    IMAGE_QUALITY_LEVEL: "imageQualityLevel",
    VIDEO_QUALITY_LEVEL: "videoQualityLevel",
    LEGACY_IMAGE_COMPRESSION_LEVEL: "imageCompressionLevel",
    LEGACY_VIDEO_COMPRESSION_LEVEL: "videoCompressionLevel",
    SHOW_MASCOT: "showMascot",
    SHOW_FLAVOR_TEXT: "showFlavorText",
    EXTERNAL_NOSTR_CLIENT: "externalNostrClient",
    EXTERNAL_NOSTR_CLIENT_CUSTOM_URL: "externalNostrClientCustomUrl",
    LOCAL_RELAY_URL: "localRelayUrl",
    SETTINGS_PREFERENCE_METADATA: "settingsPreferenceMetadata",
    FIRST_VISIT: "firstVisit",
    SHARED_MEDIA_PROCESSED: "sharedMediaProcessed",
    NOSTR_RELAYS: "nostr-relays-",
    DRAFTS: "nostr-drafts",
    DRAFTS_FALLBACK: "nostr-drafts-fallback-v1",
    HASHTAG_HISTORY: "hashtagHistory",
    MEDIA_FREE_PLACEMENT: "mediaFreePlacement",
    THEME_MODE: "themeMode",
    DARK_MODE: "darkMode",
    FOOTER_SETTING_SHORTCUTS: "footerSettingShortcuts",
    ACCENT_COLOR: "accentColor",
    BASE_COLOR: "baseColor",
    NOSTR_ACCOUNTS: "nostr-accounts",
    NOSTR_ACTIVE_ACCOUNT: "nostr-active-account",
    /** Per-tab active account, kept in sessionStorage (standalone only). */
    NOSTR_TAB_ACTIVE_ACCOUNT: "nostr-tab-active-account",
    NOSTR_SECRET_KEY_PREFIX: EHAGAKI_LOGIN_STORAGE_KEYS.secretKeyPrefix,
    /** The passkey-wrapped key of an nsec account (shares the secret-key prefix). */
    NOSTR_SECRET_KEY_PASSKEY_PREFIX: EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlockPrefix,
    NOSTR_NIP46_SESSION_PREFIX: EHAGAKI_LOGIN_STORAGE_KEYS.nip46SessionPrefix,
    NOSTR_PARENT_CLIENT_SESSION_PREFIX: "nostr-parent-client-session-",
    NOSTR_NIP46_CONNECT_RELAYS: EHAGAKI_LOGIN_STORAGE_KEYS.nip46ConnectRelays,
    NOSTR_NIP07_PUBKEY: "nostr-nip07-pubkey",
    NOSTR_SECRET_KEY_LEGACY: EHAGAKI_LOGIN_STORAGE_KEYS.secretKeyLegacy,
    NOSTR_NIP46_SESSION_LEGACY: EHAGAKI_LOGIN_STORAGE_KEYS.nip46SessionLegacy,
    NOSTR_PROFILE: "nostr-profile-",
    /** Per-account state of the automatic own replaceable event check. */
    OWN_REPLACEABLE_CHECK_PREFIX: "own-replaceable-check-",
} as const;

export const DEFAULT_MEDIA_FREE_PLACEMENT = false;
export const VALID_COMPRESSION_LEVELS = ["none", "low", "medium", "high"] as const;

// --- 下書き機能用定数 ---
export const MAX_DRAFTS = 100; // 下書きの最大保存数
export const DRAFT_PREVIEW_LENGTH = 50; // 下書きプレビューの最大文字数

export const uploadEndpoints = [
    { label: "share.yabu.me", url: "https://share.yabu.me/api/v2/media" },
    { label: "nostpic.com", url: "https://nostpic.com/api/v2/media" },
    { label: "nostrcheck.me", url: "https://nostrcheck.me/api/v2/media" },
    // Retain the old uploadEndpoint setting; it now resolves to the Blossom preset.
    { label: "files.sovbit.host", url: "https://files.sovbit.host/api/v2/media" },
    { label: "nostr.build", url: "https://nostr.build/api/v2/nip96/upload" },
];

// デフォルトエンドポイント取得関数
export function getDefaultEndpoint(locale: string | null | undefined): string {
    return locale === "ja"
        ? "https://share.yabu.me/api/v2/media"
        : "https://nostrcheck.me/api/v2/media";
}

// 圧縮設定候補を返す関数(i18n対応)
export function getCompressionLevels($_: (key: string) => string | undefined) {
    return [
        { label: $_("settingsDialog.quality_lossless"), value: "none" },
        { label: $_("settingsDialog.quality_high"), value: "high" },
        { label: $_("settingsDialog.quality_medium"), value: "medium" },
        { label: $_("settingsDialog.quality_low"), value: "low" },
    ];
}

// --- ContentTracking Extension用定数 ---
export const CONTENT_TRACKING_CONFIG = {
    // デフォルト設定
    DEBOUNCE_DELAY: 300, // ms
    ENABLE_HASHTAGS: true,
    ENABLE_AUTO_LINK: true, // ContentTrackingで動的なURL判定・判定解除を処理
    ENABLE_IMAGE_CONVERSION: true,

    // CSS クラス名
    HASHTAG_CLASS: 'hashtag',

    // プラグインキー名
    PLUGIN_KEYS: {
        HASHTAG_DECORATION: 'hashtag-decoration',
        LINK_AND_IMAGE_CONVERSION: 'link-and-image-conversion',
        CONTENT_UPDATE_TRACKER: 'content-update-tracker'
    }
} as const;

// --- バルーンメッセージ用キー配列 ---
// 投稿成功時(successカテゴリ)
export const BALLOON_MESSAGE_SUCCESS_KEYS: readonly string[] = [
    "balloonMessage.success.post_success",
    "balloonMessage.success.sent",
    "balloonMessage.success.to_everyone",
];

// 投稿エラー時(errorカテゴリ)
export const BALLOON_MESSAGE_ERROR_KEY = "balloonMessage.error.post_error";
export const BALLOON_MESSAGE_REJECTED_KEY = "balloonMessage.error.post_rejected";
export const BALLOON_MESSAGE_TIMEOUT_KEY = "balloonMessage.error.post_timeout";
export const BALLOON_MESSAGE_NETWORK_ERROR_KEY = "balloonMessage.error.post_network_error";
export const BALLOON_MESSAGE_SIGN_EXTENSION_UNAVAILABLE_KEY = "balloonMessage.error.sign_extension_unavailable";

// アプリの使い方Tips(tipsカテゴリ)
export const BALLOON_MESSAGE_TIPS_KEYS: readonly string[] = [
    "balloonMessage.tips.long_press_to_post",
];

// --- fileUploadManager.ts から移動した定数 ---
export const UPLOAD_POLLING_CONFIG = {
    MAX_WAIT_TIME: 15000,     // 15秒
    RETRY_INTERVAL: 1000,     // 1秒
    TIMEOUT_MESSAGE: "Upload processing timeout"
} as const;

export const UPLOADED_MEDIA_AVAILABILITY_CONFIG = {
    MAX_WAIT_TIME: 15000,
    RETRY_INTERVAL: 1000,
    TIMEOUT_MESSAGE: "Uploaded media is not available yet",
} as const;

// --- appUtils.ts から移動した定数 ---
// Nostr Key パターン
/** Returned when a login result arrives after the user started another login. */
export const AUTH_SUPERSEDED_ERROR = 'auth_superseded';

export const NSEC_PATTERN = /nsec1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{10,}/;

// 共有ハンドラー設定
export const SHARE_HANDLER_CONFIG = {
    REQUEST_TIMEOUT: 3000,
    SW_CONTROLLER_WAIT_TIMEOUT: 100
} as const;
