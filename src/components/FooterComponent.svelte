<script lang="ts">
    import FooterInfoDisplay from "./FooterMiddleDisplay.svelte";
    import Button from "./Button.svelte";
    import FooterPanelToggle from "./FooterPanelToggle.svelte";
    import FooterSettingShortcutButton from "./FooterSettingShortcutButton.svelte";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import { authState } from "../stores/authStore.svelte";
    import { _ } from "svelte-i18n";
    import {
        profileDataStore,
        isLoadingProfileStore,
        profileLoadedStore,
    } from "../stores/profileStore.svelte";
    import { isSameOriginProfilePictureUrl } from "../lib/profilePictureUrlUtils";
    import type { FooterSettingShortcutId } from "../lib/footerSettingShortcuts";
    import { footerSettingShortcutsStore } from "../stores/footerSettingShortcutsStore.svelte";

    import { notificationStore } from "../stores/notificationStore.svelte";
    import { resolveAppAssetUrl } from "../lib/appAssetUrl";
    interface Props {
        isAuthenticated: boolean;
        isAuthInitialized: boolean;
        isSwitchingAccount: boolean;
        profilePending?: boolean;
        swNeedRefresh: boolean;
        onPreloadPostHistoryDialog?: () => void;
        /** ボタンに触れた時点で、開く画面の読み込みを始める */
        onPreloadDialog?: (dialog: "login" | "settings") => void;
        /*
         * フッター上パネルの開閉状態（フッターのトグル表示に使う）と、各ボタンの押下。
         * onToggle の open は押下後に望む状態、trigger はボタン要素。
         */
        loginOpen?: boolean;
        profileOpen?: boolean;
        postHistoryOpen?: boolean;
        notificationOpen?: boolean;
        settingsOpen?: boolean;
        onToggleLogin: (open: boolean, trigger: HTMLElement | null) => void;
        onToggleProfile: (open: boolean, trigger: HTMLElement | null) => void;
        onTogglePostHistory: (open: boolean, trigger: HTMLElement | null) => void;
        onToggleNotification?: (open: boolean, trigger: HTMLElement | null) => void;
        onToggleSettings: (open: boolean, trigger: HTMLElement | null) => void;
    }

    let {
        isAuthenticated,
        isAuthInitialized,
        isSwitchingAccount,
        profilePending = false,
        swNeedRefresh,
        onPreloadPostHistoryDialog = undefined,
        onPreloadDialog = undefined,
        loginOpen = false,
        profileOpen = false,
        postHistoryOpen = false,
        notificationOpen = false,
        settingsOpen = false,
        onToggleLogin,
        onToggleProfile,
        onTogglePostHistory,
        onToggleNotification,
        onToggleSettings,
    }: Props = $props();

    // 画質は投稿するときの設定なので、未ログインの間は出さない（起動時の認証確認中も含む）。
    // 保存した選択は変えないので、ログインすると選んだ位置に戻る。
    const visibleShortcut = (id: FooterSettingShortcutId | null) =>
        id === "image-quality" && !isAuthenticated ? null : id;
    const leftShortcut = $derived(visibleShortcut(footerSettingShortcutsStore.value.left));
    const rightShortcut = $derived(visibleShortcut(footerSettingShortcutsStore.value.right));

    let compact = $state(false);
    function observeFooter(node: HTMLElement) {
        compact = node.clientWidth > 0 && node.clientWidth <= 336;
        if (typeof ResizeObserver === "undefined") return;
        const observer = new ResizeObserver(([entry]) => { compact = entry.contentRect.width <= 320; });
        observer.observe(node);
        return () => observer.disconnect();
    }

    // ストアから直接プロフィール情報を取得
    let profileData = $derived(profileDataStore.value);
    let isLoadingProfile = $derived(isLoadingProfileStore.value);
    let profileLoaded = $derived(profileLoadedStore.value);
    const isPublicKeyLogin = $derived(authState.value.type === "npub");
    const profileLabel = $derived(isPublicKeyLogin
        ? `${$_("profileDialog.title")} (${$_("profileDialog.public_key_login_active")})`
        : $_("profileDialog.title"));
    const publicKeyIcon = resolveAppAssetUrl("icons/key_vertical_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");

    // プロフィール画像のaltテキスト取得
    const getProfileAlt = () =>
        profileData?.displayName
            ? profileData.displayName
            : profileData?.name
              ? profileData.name
              : profileData?.npub
                ? profileData.npub
                : $_("profileDialog.profile_image_alt");

    let settingsButtonAriaLabel = $derived(
        swNeedRefresh
            ? `${$_("settingsDialog.info_header_setting")}, ${$_("settingsDialog.sw_update_available")}`
            : $_("settingsDialog.info_header_setting"),
    );

    function handleAvatarLoadingStatusChange(
        status: "loading" | "loaded" | "error",
    ) {
        if (
            status === "error" &&
            profileData?.picture &&
            "serviceWorker" in navigator &&
            navigator.serviceWorker.controller
        ) {
            console.log("Service Workerによるキャッシュ処理の可能性があります");
        }
    }

    // 同一オリジン判定（外部テストからも利用できる純粋関数としてエクスポート）
    export function isSameOriginPictureUrl(
        pictureUrl: string | undefined | null,
    ): boolean {
        return isSameOriginProfilePictureUrl(pictureUrl);
    }

    function handlePostHistoryIntent(): void {
        onPreloadPostHistoryDialog?.();
    }
</script>

{#snippet notificationShortcut()}
    {#if isAuthenticated && onToggleNotification}
        <FooterPanelToggle pressed={notificationOpen} onToggle={onToggleNotification}
            shape="rounded" contentLayout="icon" className="notification-btn footer-setting-shortcut-button"
            ariaLabel={$_(notificationStore.hasUnread ? "notifications.openUnread" : "notifications.open")}>
            <div class="notification-icon svg-icon" aria-hidden="true"
                style:mask-image={`url("${resolveAppAssetUrl('icons/notifications_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg')}")`}></div>
            {#if notificationStore.hasUnread}<span class="notification-badge" aria-hidden="true"></span>{/if}
        </FooterPanelToggle>
    {/if}
{/snippet}

{#snippet publicKeyBadge()}
    {#if isPublicKeyLogin}
        <span class="public-key-badge" aria-hidden="true">
            <span class="svg-icon" style:mask-image={`url("${publicKeyIcon}")`}></span>
        </span>
    {/if}
{/snippet}

<div class="footer-bar" class:compact data-app-footer {@attach observeFooter}>
    {#if isSwitchingAccount}
        <Button
            variant="default"
            shape="rounded"
            className="profile-display loading"
            disabled={true}
            aria-busy="true"
            ariaLabel={$_("profileDialog.switching_account")}
        >
            <LoadingPlaceholder
                showLoader={true}
                variant="spinner"
                loaderSize={24}
            />
        </Button>
    {:else if !isAuthInitialized}
        <FooterPanelToggle
            pressed={profileOpen}
            onToggle={onToggleProfile}
            shape="rounded"
            className="profile-display loading"
            ariaLabel={$_("profileDialog.title")}
        >
            <LoadingPlaceholder
                showLoader={true}
                variant="spinner"
                loaderSize={24}
            />
        </FooterPanelToggle>
    {:else if isAuthenticated && isLoadingProfile}
        <FooterPanelToggle
            pressed={profileOpen}
            onToggle={onToggleProfile}
            shape="rounded"
            className="profile-display loading"
            ariaLabel={profileLabel}
        >
            <LoadingPlaceholder
                showLoader={true}
                variant="spinner"
                loaderSize={24}
            />
            {@render publicKeyBadge()}
        </FooterPanelToggle>
    {:else if isAuthenticated && profileLoaded}
        <FooterPanelToggle
            pressed={profileOpen}
            onToggle={onToggleProfile}
            shape="rounded"
            className="profile-display"
            ariaLabel={profileLabel}
            keepContentMounted={true}
        >
            <ProfileAvatar
                pubkeyHex={authState.value.pubkey}
                displayName={profileData?.displayName} name={profileData?.name}
                showLoadingIndicator
                pending={profilePending}
                src={profileData?.picture || ""}
                alt={getProfileAlt()}
                rootClassName="profile-picture"
                imageClassName="profile-picture-image"
                fallbackClassName="profile-picture-fallback"
                fallbackAriaLabel={$_("profileDialog.profile_image_fallback")}
                onLoadingStatusChange={handleAvatarLoadingStatusChange}
            />
            {@render publicKeyBadge()}
        </FooterPanelToggle>
    {:else if !isLoadingProfile && !isAuthenticated}
        <FooterPanelToggle
            pressed={loginOpen}
            onToggle={onToggleLogin}
            onmouseenter={() => onPreloadDialog?.("login")}
            onpointerdown={() => onPreloadDialog?.("login")}
            className="login-btn"
            variant="primary"
            shape="rounded"
            contentLayout="iconText"
            ariaLabel={loginOpen ? $_("app.login") : undefined}
        >
            <div class="login-icon svg-icon"></div>
            <span class="btn-text">{$_("app.login")}</span>
        </FooterPanelToggle>
    {/if}

    <FooterInfoDisplay>
        {#snippet fallback()}
            <div class="footer-setting-controls"
                class:single-shortcut={isAuthenticated && !!leftShortcut !== !!rightShortcut}
                class:left-shortcut={!!leftShortcut}
                class:right-shortcut={!!rightShortcut}>
                {#if leftShortcut}
                    {#if leftShortcut === 'notifications'}
                        {@render notificationShortcut()}
                    {:else}
                        <FooterSettingShortcutButton shortcutId={leftShortcut} />
                    {/if}
                {/if}
                {#if isAuthenticated}
                    <FooterPanelToggle pressed={postHistoryOpen} onToggle={onTogglePostHistory}
                        shape="rounded" contentLayout="icon" className="post-history-btn"
                        onmouseenter={handlePostHistoryIntent}
                        onfocus={handlePostHistoryIntent}
                        onpointerdown={handlePostHistoryIntent}
                        ariaLabel={$_("postHistory.open")}>
                        <div class="post-history-icon svg-icon" aria-hidden="true"></div>
                    </FooterPanelToggle>
                {/if}
                {#if rightShortcut}
                    {#if rightShortcut === 'notifications'}
                        {@render notificationShortcut()}
                    {:else}
                        <FooterSettingShortcutButton shortcutId={rightShortcut} />
                    {/if}
                {/if}
            </div>
        {/snippet}
    </FooterInfoDisplay>

    <FooterPanelToggle
        pressed={settingsOpen}
        onToggle={onToggleSettings}
        onmouseenter={() => onPreloadDialog?.("settings")}
        onpointerdown={() => onPreloadDialog?.("settings")}
        shape="rounded"
        contentLayout="icon"
        className="settings-btn {swNeedRefresh ? 'has-update' : ''}"
        ariaLabel={settingsButtonAriaLabel}
    >
        <div class="settings-icon svg-icon" aria-hidden="true"></div>
        {#if swNeedRefresh}
            <div class="update-indicator"></div>
        {/if}
    </FooterPanelToggle>
</div>

<style>
    :global(:root.light .ehagaki-app-root :where(.footer-bar button):not(.login-btn):not(.profile-display)),
    :global(:host(.light) .ehagaki-app-root :where(.footer-bar button):not(.login-btn):not(.profile-display)) {
        --btn-bg: var(--base-color-surface-button, var(--surface-editor));
    }
    :global(:root.light .ehagaki-app-root .footer-bar button.profile-display),
    :global(:host(.light) .ehagaki-app-root .footer-bar button.profile-display) {
        --btn-bg: var(--surface-editor);
    }
    .footer-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        max-width: 800px;
        height: var(--footer-height);
        gap: 6px;
        margin: auto;
        padding: 8px;
        background: var(--bg-footer);
        position: var(--app-overlay-position);
        left: 0;
        right: 0;
        bottom: var(--footer-bottom);
        z-index: 99;
    }

    :global(.login-btn) {
        width: 140px;
        font-size: 1.1rem;
        min-width: 50px;

        .login-icon {
            mask-image: url("/icons/login_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
            width: 24px;
            height: 24px;
        }
    }

    :global(.settings-btn.default),
    :global(button.profile-display.default) {
        width: 50px;
        height: 50px;
    }

    .settings-icon {
        mask-image: url("/icons/settings_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }
    .post-history-icon {
        mask-image: url("/icons/history_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }
    /* 開いているパネルのボタン: bits-ui Toggle の data-state="on" でボタンの下に線を出す */
    :global(.footer-bar button.footer-panel-toggle) {
        position: relative;
        overflow: visible;
    }
    /* ログインボタンは主ボタンの色を保ち、閉じるアイコンと下の線で開いていることを示す */
    :global(.footer-bar button.footer-panel-toggle[data-state="on"]:not(.login-btn)) {
        --btn-bg: var(--dialog-bg);
        background-color: var(--dialog-bg);
    }
    :global(.footer-bar button.footer-panel-toggle[data-state="on"])::after {
        content: "";
        position: absolute;
        left: 50%;
        bottom: -6px;
        translate: -50% 0;
        width: min(2rem, 60%);
        height: 3px;
        background: var(--theme);
        pointer-events: none;
        animation: footer-panel-indicator-enter var(--motion-base) var(--ease-out);
    }
    @keyframes footer-panel-indicator-enter {
        from { transform: scaleX(0.3); }
    }
    .settings-icon,
    .post-history-icon,
    .notification-icon {
        transition:
            rotate var(--motion-slow) var(--ease-spring);
    }
    .login-icon { transition: translate var(--motion-base) var(--ease-spring); }
    @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
        .footer-bar :global(button:hover .settings-icon) { rotate: 60deg; }
        .footer-bar :global(button:hover .post-history-icon) { rotate: -40deg; }
        .footer-bar :global(button:hover .notification-icon) { rotate: 14deg; }
        .footer-bar :global(button:hover .login-icon) { translate: 3px 0; }
    }
    .footer-setting-controls {
        display: flex;
        align-items: center;
        justify-content: space-evenly;
        gap: 6px;
        flex: 1 1 auto;
        min-width: 0;
        height: 100%;
    }
    .footer-setting-controls.single-shortcut {
        --shortcut-space: 72px;
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(44px, min(200px, calc(100% - 2 * var(--shortcut-space) - 12px))) minmax(0, 1fr);
    }
    .single-shortcut :global(.post-history-btn.default) {
        grid-column: 2;
        grid-row: 1;
        width: 100%;
    }
    .single-shortcut :global(.footer-setting-shortcut-button) {
        grid-row: 1;
        justify-self: center;
    }
    .single-shortcut.left-shortcut :global(.footer-setting-shortcut-button) { grid-column: 1; }
    .single-shortcut.right-shortcut :global(.footer-setting-shortcut-button) { grid-column: 3; }
    .compact .footer-setting-controls.single-shortcut { --shortcut-space: 44px; }
    :global(.post-history-btn.default) {
        background-color: var(--btn-bg);
        max-width: 200px;
        height: 50px;
        flex: 1 1 auto;
        min-width: 0;

        :global(.svg-icon) {
            width: 32px;
            height: 32px;
        }
    }
    .compact .footer-setting-controls { gap: 4px; }
    .compact :global(.footer-setting-controls button.footer-setting-shortcut-button),
    .compact :global(.footer-setting-controls button.post-history-btn),
    .compact :global(.footer-setting-controls button.notification-btn) {
        width: 32px; min-width: 0; flex: 1 1 32px; padding-inline: 0;
    }
    .compact .single-shortcut :global(button.post-history-btn) { width: 100%; }
    .compact :global(.footer-setting-controls .quality-shortcut-label) { display: none; }
    .compact :global(.footer-setting-controls .svg-icon) { width: 24px; height: 24px; }
    .compact :global(.footer-setting-controls .paired-icons) { width: 30px; flex-basis: 30px; gap: 2px; }
    .compact :global(.footer-setting-controls .paired-icons .svg-icon) { width: 14px; height: 20px; }
    :global(.notification-btn.default) { position: relative; width: 50px; height: 50px; min-width: 50px; flex: 0 0 50px; padding: 0; }
    .compact :global(.footer-setting-controls button.notification-btn) { width: 44px; height: 44px; min-width: 44px; flex: 0 0 44px; }
    .notification-icon { width: 28px; height: 28px; }
    .notification-badge { position: absolute; inset: 8px 8px auto auto; width: 10px; height: 10px;
        border-radius: 50%; background: var(--theme); pointer-events: none;
        animation: notification-badge-enter var(--motion-slow) var(--ease-spring); }
    @keyframes notification-badge-enter { from { transform: scale(0); } }
    :global(.settings-btn.has-update) {
        position: relative;
    }
    .update-indicator {
        position: absolute;
        inset: 8px 8px auto auto;
        width: 10px;
        height: 10px;
        background: var(--theme);
        border-radius: 50%;
        animation: pulse 2600ms linear infinite;
    }

    @media (prefers-reduced-motion: reduce) {
        .update-indicator {
            animation: none;
            opacity: 1;
        }
    }

    @keyframes pulse {
        0% {
            opacity: 1;
            animation-timing-function: cubic-bezier(
                0.4,
                0.1,
                0.8,
                0.6
            ); /* 滅 */
        }
        50% {
            opacity: 0;
            animation-timing-function: cubic-bezier(0, 0.8, 0.5, 1); /* 点 */
        }
        100% {
            opacity: 1;
        }
    }
    /* :global(.profile-display.loading) {
        gap: 2px;
    } */

    /* プロフィール表示のスタイル */
    :global(button.profile-display.default) {
        position: relative;
        flex: 0 0 auto;
        padding: 0;
        z-index: 10;

        @media (hover: hover) and (pointer: fine) {
            &:hover:not(:disabled) {
                opacity: 0.85;
                background: var(--btn-bg);
            }
        }
    }

    .public-key-badge {
        position: absolute;
        display: grid;
        place-items: center;
        inset-inline-end: 0;
        inset-block-end: 0;
        width: 16px;
        height: 16px;
        border: 1px solid var(--dialog-bg);
        border-radius: var(--radius);
        background: var(--dialog-bg);
        color: var(--text);
        pointer-events: none;
    }

    .public-key-badge .svg-icon {
        width: 12px;
        height: 12px;
        background-color: currentColor;
    }

    :global(.profile-picture),
    :global(.profile-picture-image),
    :global(.profile-picture-fallback) {
        width: 100%;
        height: 100%;
    }

    /* 隣のボタンと同じ形にそろえる */
    :global(.profile-picture),
    :global(.profile-picture-image) {
        border-radius: var(--radius);
    }

    :global(.profile-picture) {
        overflow: hidden;
    }

    :global(.profile-picture-image) {
        object-fit: cover;
    }
</style>
