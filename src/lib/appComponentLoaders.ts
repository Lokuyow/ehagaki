import { importNotificationContent } from './notificationDialogImports';
import {
    createComponentLoader,
    type ComponentLoadFailureKind,
    type ComponentLoadResult,
} from "./appComponentLoader";
import { importPostHistoryPosts, importPostHistoryMedia } from "./postHistoryTabImports";
import { historyTabStore } from "../stores/historyTabStore.svelte";
import { untrack } from "svelte";

type PostComponent = typeof import("../components/PostComponent.svelte").default;
type LoginDialogComponent = typeof import("../components/LoginDialog.svelte").default;
type ProfileComponent = typeof import("../components/ProfileComponent.svelte").default;
type SettingsDialogComponent = typeof import("../components/SettingsDialog.svelte").default;
type WelcomeDialogComponent = typeof import("../components/WelcomeDialog.svelte").default;
type DraftListDialogComponent = typeof import("../components/DraftListDialog.svelte").default;
type NotificationDialogComponent = typeof import("../components/NotificationDialog.svelte").default;
type PostHistoryDialogComponent = typeof import("../components/PostHistoryDialog.svelte").default;
type ComposerTargetDialogComponent = typeof import("../components/ComposerTargetDialog.svelte").default;
type ZapDialogComponent = typeof import("../components/ZapDialog.svelte").default;
type CustomEmojiPickerComponent = typeof import("../components/CustomEmojiPicker.svelte").default;
type ChannelContextPreviewComponent = typeof import("../components/ChannelContextPreview.svelte").default;
type UnlockDialogComponent = typeof import("../components/UnlockDialog.svelte").default;

export type AppComponentKey =
    | "post"
    | "login"
    | "unlock"
    | "profile"
    | "settings"
    | "welcome"
    | "draft-list"
    | "notifications-content"
    | "notifications"
    | "post-history"
    | "post-history-posts"
    | "post-history-media"
    | "composer-target"
    | "zap"
    | "custom-emoji-picker"
    | "channel-context-preview";

export interface AppComponentLoadFailure {
    componentKey: AppComponentKey;
    failureKind: ComponentLoadFailureKind;
    error: unknown;
}

export interface AppComponentLoaders {
    loadPostComponent(): Promise<void>;
    loadLoginDialog(): Promise<void>;
    loadUnlockDialog(): Promise<void>;
    loadProfileDialog(): Promise<void>;
    loadSettingsDialog(): Promise<void>;
    loadWelcomeDialog(): Promise<void>;
    loadDraftListDialog(): Promise<void>;
    loadNotificationDialog(): Promise<void>;
    preloadNotificationDialog(): Promise<void>;
    loadPostHistoryDialog(): Promise<void>;
    preloadPostHistoryDialog(): Promise<void>;
    /** ボタンに触れた時点で読み込みだけを始める。画面には何も出さず、失敗は開くときに扱う */
    preloadDialogCode(dialog: PreloadableDialog): void;
    loadComposerTargetDialog(): Promise<void>;
    loadZapDialog(): Promise<void>;
    loadCustomEmojiPicker(): Promise<void>;
    loadChannelContextPreview(): Promise<void>;
}

export type PreloadableDialog = "login" | "settings" | "draft-list" | "composer-target";

export interface AppComponentLoaderTargets {
    isStaleAssetReloadRequired(): boolean;
    onLoadFailure(failure: AppComponentLoadFailure): void;
    setPostComponent(component: PostComponent): void;
    prepareLoginDialog?(): Promise<void>;
    setLoginDialogComponent(component: LoginDialogComponent): void;
    setUnlockDialogComponent?(component: UnlockDialogComponent): void;
    setProfileComponent(component: ProfileComponent): void;
    setSettingsDialogComponent(component: SettingsDialogComponent): void;
    setWelcomeDialogComponent(component: WelcomeDialogComponent): void;
    setDraftListDialogComponent(component: DraftListDialogComponent): void;
    setNotificationDialogComponent?(component: NotificationDialogComponent): void;
    setPostHistoryDialogComponent(component: PostHistoryDialogComponent): void;
    setComposerTargetDialogComponent(component: ComposerTargetDialogComponent): void;
    setZapDialogComponent?(component: ZapDialogComponent): void;
    setCustomEmojiPickerComponent(component: CustomEmojiPickerComponent): void;
    setChannelContextPreviewComponent?(component: ChannelContextPreviewComponent): void;
}

function applyLoadResult<T, Key extends AppComponentKey>(
    result: ComponentLoadResult<T, Key>,
    setter: (component: T) => void,
    onLoadFailure: (failure: AppComponentLoadFailure) => void,
): void {
    if (result.status === "loaded") {
        setter(result.component);
        return;
    }
    onLoadFailure(result);
}

export function createAppComponentLoaders(
    targets: AppComponentLoaderTargets,
): AppComponentLoaders {
    const commonOptions = {
        isStale: targets.isStaleAssetReloadRequired,
    };
    const loadPostComponentModule = createComponentLoader(
        "post",
        () => import("../components/PostComponent.svelte"),
        { ...commonOptions, eager: true },
    );
    const loadLoginDialogModule = createComponentLoader(
        "login",
        async () => {
            const [dialogModule] = await Promise.all([
                import("../components/LoginDialog.svelte"),
                targets.prepareLoginDialog?.() ?? Promise.resolve(),
            ]);
            return dialogModule;
        },
        commonOptions,
    );
    const loadUnlockDialogModule = createComponentLoader(
        "unlock",
        () => import("../components/UnlockDialog.svelte"),
        commonOptions,
    );
    const loadProfileComponentModule = createComponentLoader(
        "profile",
        () => import("../components/ProfileComponent.svelte"),
        commonOptions,
    );
    const loadSettingsDialogModule = createComponentLoader(
        "settings",
        () => import("../components/SettingsDialog.svelte"),
        commonOptions,
    );
    const loadWelcomeDialogModule = createComponentLoader(
        "welcome",
        () => import("../components/WelcomeDialog.svelte"),
        commonOptions,
    );
    const loadDraftListDialogModule = createComponentLoader(
        "draft-list",
        () => import("../components/DraftListDialog.svelte"),
        commonOptions,
    );
    const notificationContent = createComponentLoader("notifications-content", importNotificationContent, commonOptions);
    const loadNotificationDialogModule = createComponentLoader("notifications", () => import("../components/NotificationDialog.svelte"), commonOptions);
    const loadPostHistoryDialogModule = createComponentLoader(
        "post-history",
        () => import("../components/PostHistoryDialog.svelte"),
        // Warm only the lightweight shell at startup; tab instances and I/O stay lazy.
        { ...commonOptions, eager: true },
    );
    const historyTabs = {
        posts: createComponentLoader("post-history-posts", importPostHistoryPosts, commonOptions),
        media: createComponentLoader("post-history-media", importPostHistoryMedia, commonOptions),
    };
    function preloadSelectedHistoryTab() {
        if (targets.isStaleAssetReloadRequired()) return;
        // Start alongside the shell, without delaying its publication or mounting a tab.
        void historyTabs[untrack(() => historyTabStore.restore())].preload();
    }
    const loadComposerTargetDialogModule = createComponentLoader(
        "composer-target",
        () => import("../components/ComposerTargetDialog.svelte"),
        commonOptions,
    );
    const loadZapDialogModule = createComponentLoader(
        "zap",
        () => import("../components/ZapDialog.svelte"),
        commonOptions,
    );
    const loadCustomEmojiPickerModule = createComponentLoader(
        "custom-emoji-picker",
        () => import("../components/CustomEmojiPicker.svelte"),
        commonOptions,
    );
    const loadChannelContextPreviewModule = createComponentLoader(
        "channel-context-preview",
        () => import("../components/ChannelContextPreview.svelte"),
        commonOptions,
    );

    const preloadableDialogs = {
        login: loadLoginDialogModule,
        settings: loadSettingsDialogModule,
        "draft-list": loadDraftListDialogModule,
        "composer-target": loadComposerTargetDialogModule,
    } satisfies Record<PreloadableDialog, { preload: () => Promise<unknown> }>;

    return {
        preloadDialogCode(dialog) {
            void preloadableDialogs[dialog].preload();
        },
        async loadPostComponent() {
            applyLoadResult(
                await loadPostComponentModule(),
                targets.setPostComponent,
                targets.onLoadFailure,
            );
        },
        async loadLoginDialog() {
            applyLoadResult(
                await loadLoginDialogModule(),
                targets.setLoginDialogComponent,
                targets.onLoadFailure,
            );
        },
        async loadUnlockDialog() {
            applyLoadResult(
                await loadUnlockDialogModule(),
                (component) => targets.setUnlockDialogComponent?.(component),
                targets.onLoadFailure,
            );
        },
        async loadProfileDialog() {
            applyLoadResult(
                await loadProfileComponentModule(),
                targets.setProfileComponent,
                targets.onLoadFailure,
            );
        },
        async loadSettingsDialog() {
            applyLoadResult(
                await loadSettingsDialogModule(),
                targets.setSettingsDialogComponent,
                targets.onLoadFailure,
            );
        },
        async loadWelcomeDialog() {
            applyLoadResult(
                await loadWelcomeDialogModule(),
                targets.setWelcomeDialogComponent,
                targets.onLoadFailure,
            );
        },
        async loadDraftListDialog() {
            applyLoadResult(
                await loadDraftListDialogModule(),
                targets.setDraftListDialogComponent,
                targets.onLoadFailure,
            );
        },
        async preloadNotificationDialog() {
            const result = await loadNotificationDialogModule.preload();
            if (result.status === "loaded") targets.setNotificationDialogComponent?.(result.component);
            void notificationContent.preload();
        },
        async loadNotificationDialog() {
            void notificationContent.preload();
            applyLoadResult(await loadNotificationDialogModule(), component => targets.setNotificationDialogComponent?.(component), targets.onLoadFailure);
        },
        async loadPostHistoryDialog() {
            const shell = loadPostHistoryDialogModule();
            preloadSelectedHistoryTab();
            applyLoadResult(
                await shell,
                targets.setPostHistoryDialogComponent,
                targets.onLoadFailure,
            );
        },
        async preloadPostHistoryDialog() {
            const shell = loadPostHistoryDialogModule.preload();
            preloadSelectedHistoryTab();
            const result = await shell;
            if (result.status === "loaded") {
                targets.setPostHistoryDialogComponent(result.component);
            }
        },
        async loadComposerTargetDialog() {
            applyLoadResult(
                await loadComposerTargetDialogModule(),
                targets.setComposerTargetDialogComponent,
                targets.onLoadFailure,
            );
        },
        async loadZapDialog() {
            applyLoadResult(
                await loadZapDialogModule(),
                (component) => targets.setZapDialogComponent?.(component),
                targets.onLoadFailure,
            );
        },
        async loadCustomEmojiPicker() {
            applyLoadResult(
                await loadCustomEmojiPickerModule(),
                targets.setCustomEmojiPickerComponent,
                targets.onLoadFailure,
            );
        },
        async loadChannelContextPreview() {
            applyLoadResult(
                await loadChannelContextPreviewModule(),
                (component) => targets.setChannelContextPreviewComponent?.(component),
                targets.onLoadFailure,
            );
        },
    };
}
