<script lang="ts">
    import NosskeyNotice from "./NosskeyNotice.svelte";
    import { _ } from "svelte-i18n";
    import Button from "./Button.svelte";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import DialogWrapper from "./DialogWrapper.svelte";
    import PanelPageHeader from "./PanelPageHeader.svelte";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import { profileDataStore } from "../stores/profileStore.svelte";
    import { authState } from "../stores/authStore.svelte";
    import { tryCopyToClipboard } from "../lib/utils/clipboardUtils";
    import { useDialogHistory } from "../lib/hooks/useDialogHistory.svelte";
    import type { StoredAccount } from "../lib/types";
    import { toNpub } from "../lib/utils/nostrUtils";
    import { shortenMiddle } from "../lib/utils/textDisplayUtils";
    import { getAccountLoginMethodLabelKeys } from "../lib/accountLoginMethodLabel";

    function formatNpubShort(pubkeyHex: string): string {
        try {
            const npub = toNpub(pubkeyHex);
            return shortenMiddle(npub, 9, 4);
        } catch {
            return "";
        }
    }

    function formatNpub(pubkeyHex: string): string {
        try {
            return toNpub(pubkeyHex);
        } catch {
            return "";
        }
    }

    interface Props {
        show: boolean;
        onClose: () => void;
        onLogout: (pubkeyHex: string) => void;
        fallbackRecoveryPubkeyHex?: string;
        onSwitchAccount?: (pubkeyHex: string) => void;
        onSwitchNosskeyAccount?: (pubkeyHex: string) => Promise<boolean>;
        cancelNosskeySwitch?: () => void;
        nosskeySwitching?: boolean;
        onAddAccount?: () => void;
        accounts?: StoredAccount[];
        /** How an nsec account keeps its key on this device; null for other accounts. */
        getSecretKeyStorage?: (pubkeyHex: string) => string | null;
        accountProfiles?: Map<
            string,
            { name: string; displayName: string; picture: string }
        >;
        isLoggingOut?: boolean;
        isSwitchingAccount?: boolean;
        profilePending?: boolean;
    }

    let {
        show = $bindable(false),
        onClose,
        onLogout,
        fallbackRecoveryPubkeyHex = "",
        onSwitchAccount,
        onSwitchNosskeyAccount,
        cancelNosskeySwitch,
        nosskeySwitching = false,
        onAddAccount,
        accounts = [],
        getSecretKeyStorage,
        accountProfiles = new Map(),
        isLoggingOut = false,
        isSwitchingAccount = false,
        profilePending = false,
    }: Props = $props();

    // ダイアログを閉じるハンドラ
    function handleClose() {
        show = false;
        onClose?.();
    }

    /** フッターの切り替えなど外部からの閉じ要求 */
    export function requestClose(): boolean {
        if (show) handleClose();
        return true;
    }

    // ブラウザ履歴統合
    useDialogHistory(() => show, handleClose, true);

    // ストアから直接プロフィールデータを取得
    let profile = $derived(profileDataStore.value);
    let auth = $derived(authState.value);

    // ログアウト中の場合、プロフィールデータを保持して表示を維持
    let displayedProfile = $state(profileDataStore.value);
    let currentPubkeyHex = $derived(
        auth?.pubkey || fallbackRecoveryPubkeyHex || "",
    );
    let currentNpub = $derived(
        displayedProfile.npub ||
            (currentPubkeyHex ? formatNpub(currentPubkeyHex) : ""),
    );
    let currentProfileAlt = $derived(
        displayedProfile.displayName || displayedProfile.name
            ? displayedProfile.displayName || displayedProfile.name
            : $_("profileDialog.profile_image_alt"),
    );
    let profileAvatarFallbackLabel = $derived(
        $_("profileDialog.profile_image_fallback"),
    );
    let showRecoveryActions = $derived(
        accounts.length === 0 && !!currentPubkeyHex,
    );

    $effect(() => {
        // ログアウト中でない場合のみ、プロフィールデータを更新
        if (!isLoggingOut && profile) {
            displayedProfile = profile;
        }
    });

    function handleLogout(pubkeyHex?: string) {
        const key =
            pubkeyHex || auth?.pubkey || fallbackRecoveryPubkeyHex || "";
        if (key) onLogout?.(key);
    }

    function handleSwitchAccount(pubkeyHex: string) {
        onSwitchAccount?.(pubkeyHex);
        handleClose();
    }

    async function handleCopy(text: string, type: string): Promise<boolean> {
        return tryCopyToClipboard(text, type, navigator, window);
    }
</script>

<DialogWrapper
    bind:open={show}
    onOpenChange={(open) => !open && handleClose()}
    title={$_("profileDialog.title")}
    description={$_("profileDialog.npub")}
    contentClass="profile-dialog"
    placement="above-footer"
    panelHeight="content"
>
    <PanelPageHeader title={$_("profileDialog.title")} />
    <!-- 狭い画面は 1 列。パネルが広いときは「自分の情報」と「アカウント」を 2 列に並べる -->
    <div class="profile-page">
    <div class="profile-container">
        <div class="profile-column">
        <div class="current-account-section">
            <div class="profile-summary">
                <!-- プロフィール画像 -->
                <ProfileAvatar
                    pubkeyHex={currentPubkeyHex}
                    displayName={displayedProfile.displayName} name={displayedProfile.name}
                    showLoadingIndicator
                    pending={profilePending}
                    src={displayedProfile.picture}
                    alt={currentProfileAlt}
                    rootClassName="profile-image-container"
                    imageClassName="profile-image"
                    fallbackClassName="profile-image-placeholder"
                    fallbackAriaLabel={profileAvatarFallbackLabel}
                />

                <div class="profile-identity">
                    <!-- 名前 -->
                    <div class="profile-name">
                        {displayedProfile.displayName ||
                            displayedProfile.name ||
                            $_("profileDialog.anonymous")}
                    </div>
                    {#if auth.type === "npub"}
                        <span class="account-type-badge public-key-status">{$_("profileDialog.public_key_login_active")}</span>
                    {/if}
                </div>
            </div>

            <div class="nostr-ids">
                <div class="profile-info-label">
                    {$_("profileDialog.npub")}
                </div>
                <div class="profile-info-container">
                    <!-- npub -->
                    {#if currentNpub}
                        <div class="profile-info-row">
                            <div class="profile-info-content">
                                <span class="profile-info-text"
                                    >{currentNpub}</span
                                >
                                <Button
                                    shape="square"
                                    className="copy-button"
                                    onClick={() =>
                                        handleCopy(currentNpub, "npub")}
                                    ariaLabel={$_("profileDialog.copy_npub")}
                                    floatingMessage={$_("common.copySuccess")}
                                >
                                    <div
                                        class="copy-icon svg-icon"
                                        aria-hidden="true"
                                    ></div>
                                </Button>
                            </div>
                        </div>
                    {/if}

                    <!-- nprofile -->
                    {#if displayedProfile.nprofile}
                        <div class="profile-info-row">
                            <div class="profile-info-content">
                                <span class="profile-info-text"
                                    >{displayedProfile.nprofile}</span
                                >
                                <Button
                                    className="copy-button"
                                    onClick={() =>
                                        handleCopy(
                                            displayedProfile.nprofile!,
                                            "nprofile",
                                        )}
                                    ariaLabel={$_(
                                        "profileDialog.copy_nprofile",
                                    )}
                                    floatingMessage={$_("common.copySuccess")}
                                >
                                    <div
                                        class="copy-icon svg-icon"
                                        aria-hidden="true"
                                    ></div>
                                </Button>
                            </div>
                        </div>
                    {/if}
                </div>
            </div>
        </div>

        {#if showRecoveryActions}
            <div class="recovery-section">
                <div class="profile-info-label">
                    {$_("profileDialog.recovery_title")}
                </div>
                <div class="recovery-description">
                    {$_("profileDialog.recovery_description")}
                </div>
                <Button
                    className="recovery-logout-btn"
                    variant="danger"
                    shape="square"
                    disabled={isLoggingOut || isSwitchingAccount}
                    onClick={() => handleLogout(currentPubkeyHex)}
                    ariaLabel={$_("profileDialog.recovery_logout_current")}
                >
                    <div class="logout-icon svg-icon" aria-hidden="true"></div>
                    <span>{$_("profileDialog.recovery_logout_current")}</span>
                </Button>
            </div>
        {/if}

        </div>

        <div class="profile-column">
        {#if onSwitchNosskeyAccount}<NosskeyNotice />{/if}
        {#if nosskeySwitching}
            <div class="nosskey-switch-status" role="status">
                <LoadingPlaceholder showLoader={true} variant="spinner" loaderSize={20} />
                <span class="nosskey-switch-text">{$_("nosskey.preparing")}</span>
                <Button variant="secondary" shape="square" className="nosskey-switch-cancel"
                    onClick={cancelNosskeySwitch}>{$_("nosskey.cancel")}</Button>
            </div>
        {/if}

        <!-- アカウント一覧 -->
        {#if accounts.length > 0}
            <div class="accounts-section">
                <div class="profile-info-label">
                    {$_("profileDialog.accounts")}
                </div>
                <div class="account-list">
                    {#each accounts as account (account.pubkeyHex)}
                        {@const isActive = account.pubkeyHex === auth?.pubkey}
                        {@const cachedProfile = accountProfiles.get(
                            account.pubkeyHex,
                        )}
                        <div class="account-item" class:active={isActive}>
                            <div class="account-row">
                                <button
                                    class="account-info-button"
                                    onclick={() => {
                                        if (account.type === "nosskey") {
                                            void onSwitchNosskeyAccount?.(account.pubkeyHex).then((success) => {
                                                if (success) handleClose();
                                            });
                                        } else {
                                            handleSwitchAccount(account.pubkeyHex);
                                        }
                                    }}
                                    disabled={isActive || isSwitchingAccount || nosskeySwitching || (account.type === "nosskey" && !onSwitchNosskeyAccount)}
                                >
                                    <ProfileAvatar
                                        pubkeyHex={account.pubkeyHex}
                                        displayName={cachedProfile?.displayName} name={cachedProfile?.name}
                                        showLoadingIndicator
                                        pending={isActive && profilePending}
                                        src={cachedProfile?.picture}
                                        alt={cachedProfile?.displayName ||
                                            cachedProfile?.name ||
                                            $_("profileDialog.profile_image_alt")}
                                        rootClassName="account-avatar"
                                        imageClassName="account-avatar-img"
                                        fallbackClassName="account-avatar-placeholder"
                                        fallbackAriaLabel={profileAvatarFallbackLabel}
                                    />
                                    <div class="account-details">
                                        <span class="account-name">
                                            {cachedProfile?.displayName ||
                                                cachedProfile?.name ||
                                                $_(
                                                    "profileDialog.anonymous",
                                                )}
                                        </span>
                                        <span class="account-meta-row">
                                            <span class="account-npub-short">
                                                {formatNpubShort(
                                                    account.pubkeyHex,
                                                )}
                                            </span>
                                            <span class="account-type-badge">
                                            {getAccountLoginMethodLabelKeys(account.type, {
                                                keyStorage: account.type === "nsec"
                                                    ? getSecretKeyStorage?.(account.pubkeyHex)
                                                    : null,
                                                nosskeyAvailable: !!onSwitchNosskeyAccount,
                                            }).map((key) => $_(key)).join(" · ")}
                                            </span>
                                        </span>
                                    </div>
                                    {#if isActive}
                                        <span class="active-badge"
                                            >{$_("profileDialog.active")}</span
                                        >
                                    {/if}
                                </button>
                                <button
                                    class="account-logout-button"
                                    onclick={() =>
                                        handleLogout(account.pubkeyHex)}
                                    disabled={isLoggingOut ||
                                        isSwitchingAccount || nosskeySwitching}
                                    aria-label={$_(
                                        "profileDialog.logout_account",
                                    )}
                                >
                                    <div class="logout-icon svg-icon"></div>
                                </button>
                            </div>
                        </div>
                    {/each}
                </div>
                <Button
                    onClick={() => onAddAccount?.()}
                    variant="outline"
                    className="add-account-btn"
                    shape="square"
                >
                    <div class="plus-icon svg-icon" aria-hidden="true"></div>
                    <span class="add-account-label"
                        >{$_("profileDialog.add_account")}</span
                    >
                </Button>
            </div>
        {/if}
        </div>
    </div>
    </div>

</DialogWrapper>

<style>
    .nosskey-switch-status {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 8px 12px;
        box-sizing: border-box;
        border: 1px solid var(--border-hr);
        background: var(--dialog-bg2);
    }

    .nosskey-switch-text {
        flex: 1 1 auto;
        min-width: 0;
    }

    :global(.nosskey-switch-status .nosskey-switch-cancel) {
        min-height: 40px;
        padding: 4px 14px;
    }


    /* ページの余白は自分で持ち、見出し行をパネルの端まで広げる */
    :global(.profile-dialog .dialog-content) {
        align-items: stretch;
        padding: 0;
    }

    .profile-page {
        container-type: inline-size;
        width: 100%;
        padding: 16px;
    }

    .profile-container {
        display: flex;
        flex-direction: column;
        gap: 24px;
        width: 100%;
    }

    .profile-column {
        display: flex;
        flex-direction: column;
        gap: 24px;
        min-width: 0;
    }

    /* パネルが広いときは「自分の情報」と「アカウント」を左右に並べる */
    @container (min-width: 640px) {
        .profile-container {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            align-items: start;
            gap: 24px 32px;
        }
    }

    .current-account-section {
        display: flex;
        flex-direction: column;
        width: 100%;
        gap: 20px;
    }

    /* アバターと名前を横に並べる（狭い画面でも縦に積まない） */
    .profile-summary {
        display: flex;
        align-items: center;
        width: 100%;
        min-width: 0;
        gap: 14px;

        :global(.profile-image-container) {
            width: 72px;
            height: 72px;
            flex: 0 0 72px;
            border-radius: var(--radius);
            overflow: hidden;
        }

        :global(.profile-image) {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        :global(.profile-image-placeholder) {
            width: 100%;
            height: 100%;
        }
    }

    .profile-identity {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
        min-width: 0;
    }

    .profile-name {
        max-width: 100%;
        overflow: hidden;
        color: var(--text);
        font-size: 1.375rem;
        font-weight: 600;
        line-height: 1.3;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .nostr-ids {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
        width: 100%;
        min-width: 0;

        .profile-info-container {
            display: flex;
            flex-direction: column;
            gap: 6px;
            width: 100%;
            min-width: 0;

            .profile-info-row {
                min-height: 50px;
                width: 100%;
                min-width: 0;
                display: flex;
                flex-direction: column;

                .profile-info-content {
                    display: flex;
                    align-items: stretch;
                    background-color: var(--dialog-bg2);
                    border: 1px solid var(--border-hr);
                    overflow: hidden;
                    width: 100%;
                    min-width: 0;

                    .profile-info-text {
                        flex: 1 1 auto;
                        min-width: 0;
                        font-family: monospace;
                        font-size: 1rem;
                        line-height: 1.2;
                        color: var(--text);
                        margin: 10px 0 10px 12px;
                        overflow-wrap: anywhere;
                    }
                }
            }
        }
    }

    :global(.copy-button) {
        height: auto;
        width: 48px;
        flex: 0 0 48px;
        --btn-bg: transparent;
        background-color: transparent;

        .copy-icon {
            width: 20px;
            height: 20px;
            mask-image: url("/icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        }
    }

    .profile-info-label {
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--text-light);
    }

    .accounts-section {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 100%;

        .account-list {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        /* Each account is one card; the switch and logout buttons sit inside it. */
        .account-item {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            padding: 0;
            background-color: var(--dialog-bg2);
            border: 1px solid var(--border-hr);
            transition:
                border-color 0.15s,
                background-color 0.15s;

            .account-row {
                display: flex;
                align-items: stretch;
            }

            @media (hover: hover) and (pointer: fine) {
                &:not(.active):has(.account-info-button:hover:not(:disabled)) {
                    border-color: var(--theme);
                    background-color: color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);
                }
            }

            &.active {
                border-color: var(--theme);
                background-color: color-mix(in srgb, var(--dialog-bg2), var(--theme) 10%);

                :global(:disabled) {
                    opacity: 1;
                }
            }
        }

        :global(.account-avatar) {
            width: 38px;
            height: 38px;
            border-radius: var(--radius);
            overflow: hidden;
            flex-shrink: 0;
        }

        :global(.account-avatar-img) {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        :global(.account-avatar-placeholder) {
            width: 100%;
            height: 100%;
        }

        .account-details {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            min-width: 0;
            width: 100%;
            gap: 2px;
        }

        .account-meta-row {
            display: flex;
            flex-wrap: wrap;
            align-items: baseline;
            gap: 2px 8px;
            min-width: 0;
            width: 100%;
        }

        .account-name {
            max-width: 100%;
            font-size: 1rem;
            font-weight: 600;
            color: var(--text);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            min-width: 0;
            flex-shrink: 1;
        }

        .account-npub-short {
            font-size: 0.7rem;
            color: var(--text-light);
            font-family: monospace;
            white-space: nowrap;
            flex-shrink: 0;
        }

        .account-type-badge {
            font-size: 0.75rem;
            color: var(--text-light);
        }

        .active-badge {
            font-size: 0.875rem;
            font-weight: 600;
            color: var(--theme);
            margin-inline-start: auto;
            flex-shrink: 0;
        }

        .account-logout-button {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 52px;
            min-height: 60px;
            background-color: transparent;
            border: none;
            border-inline-start: 1px solid var(--border-hr);
            cursor: pointer;
            flex-shrink: 0;
            color: var(--text-light);
            transition:
                background-color 0.15s,
                color 0.15s;

            @media (hover: hover) and (pointer: fine) {
                &:hover:not(:disabled) {
                    background-color: rgba(239, 68, 68, 0.1);
                    color: #ef4444;
                }
            }

            &:disabled {
                opacity: 0.4;
                cursor: default;
            }
        }

        .add-account-label {
            font-size: 1rem;
            font-weight: 600;
        }
    }

    /* A dashed "add" row under the list, quieter than a filled button. */
    :global(.ehagaki-app-root button.add-account-btn) {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        width: 100%;
        height: 52px;
        margin-top: 2px;
        border-style: dashed;
        transition:
            border-color 0.15s,
            background-color 0.15s;
    }

    :global(.ehagaki-app-root button.add-account-btn .plus-icon) {
        --svg: var(--theme);
    }

    .logout-icon {
        mask-image: url("/icons/logout_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        width: 26px;
        height: 26px;
    }

    .public-key-status {
        color: var(--text-light);
        font-size: 0.85rem;
    }

    .recovery-section {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px;
        border: 1px solid var(--border-hr);
        background: var(--dialog-bg2);

        .recovery-description {
            color: var(--text-light);
            font-size: 0.9rem;
            line-height: 1.4;
        }

        :global(.recovery-logout-btn) {
            width: 100%;
            min-height: 44px;
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }
    }

    .account-info-button {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
        min-width: 0;
        min-height: 60px;
        padding: 8px 12px;
        background-color: transparent;
        border: none;
        text-align: start;
        cursor: pointer;
        color: inherit;
        font: inherit;

        &:disabled {
            cursor: default;
        }
    }

    .plus-icon.svg-icon {
        mask-image: url("/icons/add_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        width: 26px;
        height: 26px;
        flex-shrink: 0;
    }
</style>
