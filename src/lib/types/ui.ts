// --- UI, Component, BalloonMessage, ServiceWorker, Adapter関連型定義 ---
import type { RxNostr } from "rx-nostr";

// UI and Component types
export interface SettingsSecretKeyStorageChange {
    storage: import("@ehagaki/nostr-login-core/storedSecretKey").SecretKeyStorageMode;
    /** The new password, when encrypting. */
    password?: string;
    /** The password of the saved ncryptsec, when replacing or removing it. */
    currentPassword?: string;
    /** The nsec typed again, when saving a key that is not saved now. */
    secretKey?: string;
}

/** Shows and changes how the signed-in nsec account keeps its key on this device. */
export interface SettingsSecretKeyStorage {
    /** The account's key status, or null when it is not an nsec account. */
    getStatus(pubkeyHex: string): import("../appSecretKeyUnlockController").SecretKeyStatus;
    /** Resolves with an error code, or undefined once the change is saved. */
    change(pubkeyHex: string, options: SettingsSecretKeyStorageChange): Promise<string | undefined>;
    /** Writes the key out as an ncryptsec without changing how it is saved. */
    exportNcryptsec(
        pubkeyHex: string,
        options: Omit<SettingsSecretKeyStorageChange, "storage">,
    ): Promise<{ ncryptsec: string } | { error: string }>;
    /** Passkey protection of the key, with or without a password; absent where it is not offered. */
    passkey?: {
        /** False when this browser clearly cannot use the PRF extension. */
        isSupported(): Promise<boolean>;
        has(pubkeyHex: string): boolean;
        /** Creates a passkey after checking the current password. Resolves with an error code on failure. */
        enable(pubkeyHex: string, currentPassword: string): Promise<string | undefined>;
        /** Returns an error code on failure. */
        disable(pubkeyHex: string): string | undefined;
    };
}

export interface SettingsDialogProps {
    show?: boolean;
    onClose: () => void;
    onRefreshRelaysAndProfile?: () => void | Promise<import("../followListService.svelte").FollowListUpdateResult | undefined>;
    hostRelayConfigActive?: boolean;
    onOpenWelcomeDialog?: () => void;
    rxNostr?: RxNostr | null;
    secretKeyStorage?: SettingsSecretKeyStorage | null;
}

export interface CompressionLevel {
    label: string;
    value: string;
}

export interface UploadEndpoint {
    label: string;
    url: string;
}

// BalloonMessage関連型定義
// success/error/warning: システムメッセージ（投稿成功・失敗・エラーなど）
// flavor: コメント/フレーバーテキスト（挨拶など特別な意味を持たないメッセージ）
// tips: アプリの使い方を助けるTips
export type BalloonMessageType = "success" | "error" | "warning" | "flavor" | "tips";

export interface BalloonMessage {
    type: BalloonMessageType;
    message: string;
}

// 投稿エラー種別
export type PostErrorType = "post_rejected" | "post_timeout" | "post_network_error" | "post_error";

export interface I18nFunction {
    (key: string): string | undefined;
}

// PostComponent UI状態型定義
export interface PostComponentUIState {
    showSecretKeyDialog: boolean;
    pendingPost: string;
    showImageFullscreen: boolean;
    fullscreenMediaId: string;
    fullscreenImageSrc: string;
    fullscreenImageAlt: string;
    showFloatingMessage: boolean;
    floatingMessageX: number;
    floatingMessageY: number;
    floatingMessageText: string;
}

// Service Worker types
export interface ServiceWorkerStatus {
    isReady: boolean;
    hasController: boolean;
    canCommunicate: boolean;
    error?: string;
}

// App Utils types
export interface StorageAdapter {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
}

export interface NavigatorAdapter {
    language: string;
}

export interface WindowAdapter {
    location: {
        reload(): void;
    };
}

export interface TimeoutAdapter {
    setTimeout(callback: () => void, delay: number): void;
}

export interface ViewportInfo {
    centerX: number;
    centerY: number;
    offsetX: number;
    offsetY: number;
}

export interface TouchPosition {
    x: number;
    y: number;
}

export interface PinchInfo {
    distance: number;
    centerX: number;
    centerY: number;
}
