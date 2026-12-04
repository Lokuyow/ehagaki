<script lang="ts">
    import NosskeyNotice from "./NosskeyNotice.svelte";
    import { _ } from "svelte-i18n";
    import { Dialog } from "bits-ui";
    import Button from "./Button.svelte";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import DialogWrapper from "./DialogWrapper.svelte";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import { profileDataStore } from "../stores/profileStore.svelte";
    import { authState } from "../stores/authStore.svelte";
    import { tryCopyToClipboard } from "../lib/utils/clipboardUtils";
    import { useDialogHistory } from "../lib/hooks/useDialogHistory.svelte";
    import type { StoredAccount } from "../lib/types";
    import { toNpub } from "../lib/utils/nostrUtils";
    import { shortenMiddle } from "../lib/utils/textDisplayUtils";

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
    footerVariant="close-button"
>
    <div class="profile-container">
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

                <!-- 名前 -->
                <div class="profile-name">
                    {displayedProfile.displayName ||
                        displayedProfile.name ||
                        $_("profileDialog.anonymous")}
                </div>
            </div>

            {#if auth.type === "npub"}
                <span class="account-type-badge public-key-status">{$_("profileDialog.public_key_login_active")}</span>
            {/if}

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
                    shape="rounded"
                    disabled={isLoggingOut || isSwitchingAccount}
                    onClick={() => handleLogout(currentPubkeyHex)}
                    ariaLabel={$_("profileDialog.recovery_logout_current")}
                >
                    <div class="logout-icon svg-icon" aria-hidden="true"></div>
                    <span>{$_("profileDialog.recovery_logout_current")}</span>
                </Button>
            </div>
        {/if}

        {#if onSwitchNosskeyAccount}<NosskeyNotice />{/if}
        {#if nosskeySwitching}
            <div class="nosskey-switch-status" role="status">
                <LoadingPlaceholder showLoader={true} variant="spinner" loaderSize={20} />
                <span class="nosskey-switch-text">{$_("nosskey.preparing")}</span>
                <Button variant="secondary" shape="rounded" className="nosskey-switch-cancel"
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
                                        <div class="account-name-row">
                                            <span class="account-name">
                                                {cachedProfile?.displayName ||
                                                    cachedProfile?.name ||
                                                    $_(
                                                        "profileDialog.anonymous",
                                                    )}
                                            </span>
                                            <span class="account-npub-short">
                                                {formatNpubShort(
                                                    account.pubkeyHex,
                                                )}
                                            </span>
                                        </div>
                                        <span class="account-type-badge">
                                            {#if account.type === "nsec"}
                                                {@const keyStorage = getSecretKeyStorage?.(account.pubkeyHex)}
                                                {$_(
                                                    "profileDialog.login_method_nsec",
                                                )}
                                                {#if keyStorage === "encrypted"}
                                                    · {$_("profileDialog.key_encrypted")}
                                                {:else if keyStorage === "none"}
                                                    · {$_("profileDialog.key_not_saved")}
                                                {/if}
                                            {:else if account.type === "nip07"}
                                                {$_(
                                                    "profileDialog.login_method_nip07",
                                                )}
                                            {:else if account.type === "nip46"}
                                                {$_(
                                                    "profileDialog.login_method_nip46",
                                                )}
                                            {:else if account.type === "nosskey"}
                                                {$_(onSwitchNosskeyAccount ? "nosskey.badge" : "nosskey.standalone_only")}
                                            {:else if account.type === "npub"}
                                                {$_("profileDialog.login_method_public_key")}
                                            {:else if account.type === "parentClient"}
                                                {$_(
                                                    "profileDialog.login_method_parent_client",
                                                )}
                                            {/if}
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
                    className="add-account-btn"
                    variant="primary"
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

    {#snippet footer()}
        <Dialog.Close>
            {#snippet child({ props })}
                <Button
                    {...props}
                    className="modal-close"
                    shape="square"
                    ariaLabel={$_("global.close")}
                >
                    <div class="xmark-icon svg-icon" aria-hidden="true"></div>
                </Button>
            {/snippet}
        </Dialog.Close>
    {/snippet}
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
        border: 1px solid var(--btn-border);
        border-radius: 8px;
    }

    .nosskey-switch-text {
        flex: 1 1 auto;
        min-width: 0;
    }

    :global(.nosskey-switch-status .nosskey-switch-cancel) {
        min-height: 40px;
        padding: 4px 14px;
    }

    .xmark-icon {
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .profile-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 28px;
        width: 100%;
        height: 100%;
    }

    .current-account-section {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 100%;
        gap: 16px;
        padding: 8px 0;
        border-bottom: 1px solid var(--border-hr);
    }

    .profile-summary {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 100%;
        gap: 10px;

        :global(.profile-image-container) {
            width: 80px;
            height: 80px;
            border-radius: 50%;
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

        .profile-name {
            font-size: 1.375rem;
            font-weight: 600;
            color: var(--text);
            text-align: center;
            max-width: 100%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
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
                    background-color: var(--btn-bg);
                    border-radius: 8px;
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
                        margin: 6px 0 6px 8px;
                        overflow-wrap: anywhere;
                    }
                }
            }
        }
    }

    :global(.copy-button) {
        height: auto;
        width: 44px;
        flex: 0 0 44px;
        background-color: var(--btn-bg);

        .copy-icon {
            width: 20px;
            height: 20px;
            mask-image: url("/icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        }
    }

    .profile-info-label {
        font-size: 0.875rem;
        font-weight: 500;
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
            gap: 4px;
        }

        .account-item {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 8px;
            padding: 0;
            border-radius: 8px;
            transition: background-color 0.15s;

            .account-row {
                display: flex;
                align-items: center;
            }

            &.active {
                :global(:disabled) {
                    opacity: 1;
                }

                .account-info-button {
                    background-color: transparent;
                    border: solid 1px var(--border);
                    border-inline-end: none;
                }

                .account-logout-button {
                    background-color: transparent;
                    border: solid 1px var(--border);
                    border-inline-start: none;
                }
            }
        }

        :global(.account-avatar) {
            width: 38px;
            height: 38px;
            border-radius: 50%;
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
            gap: 4px;
        }

        .account-name-row {
            display: flex;
            align-items: baseline;
            gap: 6px;
            min-width: 0;
            width: 100%;
        }

        .account-name {
            font-size: 1rem;
            font-weight: 500;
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
            width: 50px;
            height: 50px;
            background-color: var(--btn-bg);
            border: solid 1px var(--btn-bg);
            border-inline-start: none;
            border-radius: 0 8px 8px 0;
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

        :global(button.add-account-btn) {
            display: flex;
            align-items: center;
            gap: 4px;
            width: 100%;
            height: 50px;
            margin-top: 4px;
        }

        .add-account-label {
            font-size: 1rem;
        }
    }

    .logout-icon {
        mask-image: url("/icons/logout_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        width: 26px;
        height: 26px;
    }

    .public-key-status {
        align-self: flex-start;
    }

    .recovery-section {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 10px;
        border: 1px solid var(--border);
        border-radius: 10px;
        background: color-mix(in srgb, var(--btn-bg), transparent 18%);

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
        height: 50px;
        padding-inline-start: 8px;
        background-color: var(--btn-bg);
        border-radius: 8px 0 0 8px;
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
