<script lang="ts">
    import { _ } from "svelte-i18n";
    import { Dialog } from "bits-ui";
    import { PublicKeyState } from "../lib/keyManager.svelte";
    import type { SecretKeyLoginOptions } from "../lib/appAuthLoginController";
    import Button from "./Button.svelte";
    import DialogWrapper from "./DialogWrapper.svelte";
    import PanelPageHeader from "./PanelPageHeader.svelte";
    import LoginParentClientSection from "./login/LoginParentClientSection.svelte";
    import LoginNip07Section from "./login/LoginNip07Section.svelte";
    import LoginNosskeySection from "./login/LoginNosskeySection.svelte";
    import LoginRemoteSignerSection from "./login/LoginRemoteSignerSection.svelte";
    import LoginKeyInputSection, {
        SECRET_KEY_INPUT_PATTERN,
    } from "./login/LoginKeyInputSection.svelte";
    import { useDialogHistory } from "../lib/hooks/useDialogHistory.svelte";
    import { useOnDialogOpen } from "../lib/hooks/useOnDialogOpen.svelte";

    interface Props {
        show: boolean;
        secretKey: string;
        onClose: () => void;
        onSave: (options: SecretKeyLoginOptions) => Promise<string | undefined> | void;
        onParentClientLogin?: () => Promise<string | undefined>;
        onNosskeyLogin?: () => Promise<void>;
        onCancelNosskeyLogin?: () => void;
        nosskeyBusy?: boolean;
        onNip07Login: () => Promise<string | undefined>;
        onNip46Login: (bunkerUrl: string) => Promise<string | undefined>;
        onNostrConnectStart?: (relays: string[]) => Promise<string | undefined>;
        onNostrConnectCancel?: () => void;
        isParentClientAvailable?: boolean;
        isLoadingParentClient?: boolean;
        isNip07ExtensionAvailable?: boolean;
        isLoadingNip07?: boolean;
        isLoadingNip46?: boolean;
        isPreparingNip46NostrConnect?: boolean;
        isWaitingNip46NostrConnect?: boolean;
        isHandshakeStartedNip46NostrConnect?: boolean;
        nip46NostrConnectUri?: string | null;
        nip46NostrConnectErrorMessage?: string;
        initialNostrConnectRelayCandidates?: string[];
        isAddAccountMode?: boolean;
        /** アカウント追加のページで、見出しの戻るボタンからプロフィールへ戻る */
        onBack?: () => void;
        localNsecAuthEnabled?: boolean;
        /** Read-only npub / nprofile sign-in; available without local nsec. */
        publicKeyAuthEnabled?: boolean;
        /** Whether an nsec can be saved protected by a new passkey here. */
        passkeyStorageAvailable?: boolean;
    }

    let {
        show = $bindable(false),
        secretKey = $bindable(),
        onClose,
        onSave,
        onParentClientLogin,
        onNosskeyLogin,
        onCancelNosskeyLogin,
        nosskeyBusy = false,
        onNip07Login,
        onNip46Login,
        onNostrConnectStart,
        onNostrConnectCancel,
        isParentClientAvailable = false,
        isLoadingParentClient = false,
        isNip07ExtensionAvailable = false,
        isLoadingNip07 = false,
        isLoadingNip46 = false,
        isPreparingNip46NostrConnect = false,
        isWaitingNip46NostrConnect = false,
        isHandshakeStartedNip46NostrConnect = false,
        nip46NostrConnectUri = null,
        nip46NostrConnectErrorMessage = "",
        initialNostrConnectRelayCandidates = [],
        isAddAccountMode = false,
        onBack = undefined,
        localNsecAuthEnabled = true,
        publicKeyAuthEnabled = true,
        passkeyStorageAvailable = false,
    }: Props = $props();

    // Where local nsec sign-in is disabled (Full Web Component), the key input
    // accepts only public keys and never forwards a secret key.
    const publicKeyOnly = $derived(!localNsecAuthEnabled && publicKeyAuthEnabled);

    // ダイアログを閉じるハンドラ
    function handleClose() {
        if (nosskeyBusy) return false;
        show = false;
        onClose?.();
        return true;
    }

    /** フッターのプロフィールボタンなどから閉じる。Nosskey の処理中は閉じず false */
    export function requestClose(): boolean {
        if (!show) return true;
        return handleClose();
    }

    // ブラウザ履歴統合
    useDialogHistory(() => show, handleClose, true);

    // --- 公開鍵状態管理 ---
    const publicKeyState = new PublicKeyState();
    let isValid = $derived(publicKeyState.isValid);
    let npubValue = $derived(publicKeyState.npub);
    let nprofileValue = $derived(publicKeyState.nprofile);

    let isSavingSecretKey = $state(false);
    let remoteSignerSection:
        | ReturnType<typeof LoginRemoteSignerSection>
        | undefined = $state();

    // Starting another login method stops waiting for a signer app opened
    // from the remote signer section.
    function cleanupNostrConnectDirectOpenState(): void {
        remoteSignerSection?.cleanupNostrConnectDirectOpenState();
    }

    // --- ダイアログを開くたびに入力をクリア ---
    // Each section clears its own inputs and errors the same way.
    useOnDialogOpen(
        () => show,
        () => {
            secretKey = "";
        },
    );

    // --- 秘密鍵入力の監視と公開鍵状態の更新 ---
    $effect(() => {
        if (secretKey !== undefined) {
            // A secret key typed into the public-key-only field is never
            // derived or shown; the input handler clears it immediately.
            publicKeyState.setNsec(
                publicKeyOnly && SECRET_KEY_INPUT_PATTERN.test(secretKey) ? "" : secretKey,
            );
        }
    });
</script>

<!-- npubまたはnprofileのいずれかが存在する場合、1つのトースト要素でまとめて表示 -->
{#if npubValue || nprofileValue}
    <div class="toast npub-toast">
        {#if npubValue}
            <div>
                <span style="word-break:break-all">{npubValue}</span>
            </div>
        {/if}
        {#if nprofileValue}
            <div>
                <span style="word-break:break-all">{nprofileValue}</span>
            </div>
        {/if}
    </div>
{/if}

<!-- アカウント追加はフッターの上のパネルで、フッターのプロフィールボタンで閉じる -->
{#snippet closeFooter()}
    <Dialog.Close>
        {#snippet child({ props })}
            <Button
                {...props}
                className="modal-close"
                disabled={nosskeyBusy}
                shape="square"
                ariaLabel={$_("global.close")}
            >
                <div class="xmark-icon svg-icon" aria-hidden="true"></div>
            </Button>
        {/snippet}
    </Dialog.Close>
{/snippet}

<DialogWrapper
    bind:open={show}
    onOpenChange={(open) => !open && handleClose()}
    onInteractOutside={(event) => { if (nosskeyBusy) event.preventDefault(); }}
    onEscapeKeydown={(event) => { if (nosskeyBusy) event.preventDefault(); }}
    title={isAddAccountMode
        ? $_("loginDialog.add_account_title")
        : localNsecAuthEnabled
          ? $_("loginDialog.input_secret")
          : $_("app.login")}
    description={isAddAccountMode
        ? $_("loginDialog.add_account_hint")
        : localNsecAuthEnabled
          ? $_("loginDialog.hint_input_secret")
          : $_("loginDialog.login_methods_hint")}
    contentClass="login-dialog"
    placement={isAddAccountMode ? "above-footer" : "default"}
    panelHeight="content"
    footerVariant={isAddAccountMode ? "default" : "close-button"}
    footer={isAddAccountMode ? undefined : closeFooter}
>
    {#if isAddAccountMode}
        <!-- アカウント追加はフッター上のページ。見出し行と、広いときは 2 列の本文 -->
        <PanelPageHeader
            title={$_("loginDialog.add_account_title")}
            {onBack}
            backLabel={$_("loginDialog.back_to_profile")}
        />
    {:else}
        <div class="login-dialog-header" aria-hidden="true">
            <div class="login-dialog-heading">{$_("app.login")}</div>
            <div class="login-dialog-subtitle">{$_("loginDialog.login_methods_hint")}</div>
        </div>
    {/if}

    <div class="login-body" class:login-page={isAddAccountMode}>
    {#if isAddAccountMode}
        <p class="login-page-hint">{$_("loginDialog.add_account_hint")}</p>
    {/if}
    <div class="login-columns" class:has-key-section={localNsecAuthEnabled || publicKeyAuthEnabled}>
    <div class="login-method-list">
    <fieldset class="existing-login-methods" disabled={nosskeyBusy}>
    {#if isParentClientAvailable}
        <LoginParentClientSection
            open={show}
            {isLoadingParentClient}
            {onParentClientLogin}
            onBeforeLogin={cleanupNostrConnectDirectOpenState}
        />
    {/if}

    <LoginNip07Section
        open={show}
        isNip07Available={isNip07ExtensionAvailable}
        {isLoadingNip07}
        {onNip07Login}
        onBeforeLogin={cleanupNostrConnectDirectOpenState}
    />
    </fieldset>

    {#if onNosskeyLogin}
        <LoginNosskeySection
            {nosskeyBusy}
            disabled={nosskeyBusy || isLoadingNip07 || isLoadingNip46 || isSavingSecretKey}
            {onNosskeyLogin}
            {onCancelNosskeyLogin}
        />
    {/if}

    <fieldset class="existing-login-methods" disabled={nosskeyBusy}>
    <LoginRemoteSignerSection
        bind:this={remoteSignerSection}
        open={show}
        {onNip46Login}
        {onNostrConnectStart}
        {onNostrConnectCancel}
        {isLoadingNip46}
        {isPreparingNip46NostrConnect}
        {isWaitingNip46NostrConnect}
        {isHandshakeStartedNip46NostrConnect}
        {nip46NostrConnectUri}
        {nip46NostrConnectErrorMessage}
        {initialNostrConnectRelayCandidates}
    />
    </fieldset>
    </div>

    <fieldset class="existing-login-methods" disabled={nosskeyBusy}>
    {#if localNsecAuthEnabled || publicKeyAuthEnabled}
        <div class="divider">
            <span>{$_("common.or")}</span>
        </div>

        <LoginKeyInputSection
            open={show}
            bind:secretKey
            bind:isSavingSecretKey
            {isValid}
            {publicKeyOnly}
            {onSave}
            onBeforeSubmit={cleanupNostrConnectDirectOpenState}
            {passkeyStorageAvailable}
        />
    {/if}

    </fieldset>
    </div>
    </div>

</DialogWrapper>

<style>
    .existing-login-methods { display: contents; }

    .login-dialog-header {
        display: flex;
        flex-direction: column;
        gap: 4px;
        width: 100%;
        margin-bottom: 16px;
        text-align: center;
    }

    .login-dialog-heading {
        font-size: 1.4rem;
        font-weight: 700;
    }

    .login-dialog-subtitle {
        color: var(--text-light);
        font-size: 0.9rem;
    }

    .login-method-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
    }

    /* Each login method is a card: icon tile, name and description, arrow. */
    :global(.ehagaki-app-root .login-dialog button.login-method-card) {
        --btn-bg: var(--dialog-bg2);
        justify-content: flex-start;
        gap: 12px;
        min-height: 68px;
        padding: 10px 12px;
        border: 1px solid var(--border-hr);
        color: var(--text);
        text-align: start;
        transition:
            border-color 0.15s,
            background-color 0.15s;
    }

    @media (hover: hover) and (pointer: fine) {
        :global(.ehagaki-app-root .login-dialog button.login-method-card:hover:not(:disabled)) {
            border-color: var(--theme);
            background-color: color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);
        }
    }

    :global(.ehagaki-app-root .login-dialog button.login-method-card:focus-visible) {
        outline: 2px solid var(--theme);
        outline-offset: 2px;
    }

    /* A method that cannot be used here is shown small and gray. */
    :global(.ehagaki-app-root .login-dialog button.login-method-card.unavailable) {
        --btn-bg: transparent;
        min-height: 56px;
        border-style: dashed;
        opacity: 1;
    }

    :global(.login-dialog button.login-method-card.unavailable .icon-tile) {
        background: var(--dialog-bg2);
    }

    :global(.login-dialog button.login-method-card.unavailable .method-icon) {
        --svg: var(--text-light);
    }

    :global(.login-dialog button.login-method-card.unavailable .btn-text) {
        color: var(--text-light);
        font-size: 0.95rem;
    }

    .xmark-icon {
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.login-dialog form) {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
    }

    /* トースト用スタイル */
    .toast {
        position: fixed;
        top: 0px;
        left: 50%;
        translate: -50% 0;
        display: flex;
        width: 100%;
        max-width: 500px;
        background: var(--dialog-bg);
        color: var(--text);
        border-radius: 0 0 6px 6px;
        z-index: 101;
        font-family: monospace;
        font-size: 1rem;
        line-height: 1.2;
        word-break: break-all;
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
        padding: 8px 14px 14px;
        margin-bottom: 8px;
    }
    @keyframes toast-fadein {
        from {
            opacity: 0;
            translate: -50% -10px;
        }
        to {
            opacity: 0.98;
            translate: -50% 0;
        }
    }

    /* Shared by the login method sections in ./login/. */
    :global(.login-dialog .parent-client-feedback),
    :global(.login-dialog .section-feedback) {
        font-size: 0.95rem;
        text-align: center;
    }

    :global(.login-dialog .parent-client-feedback.info),
    :global(.login-dialog .section-feedback.info) {
        color: var(--text-light);
    }

    :global(.login-dialog .parent-client-feedback.error),
    :global(.login-dialog .section-feedback.error) {
        background: var(--balloon-error-bg, hsl(351, 99%, 96%));
        border: 1px solid var(--balloon-error-border, hsl(351, 99%, 70%));
        color: var(--balloon-error-color, hsl(351, 99%, 32%));
    }

    :global(.login-dialog .secret-input-row),
    :global(.login-dialog .bunker-input-row) {
        display: flex;
        gap: 6px;
        width: 100%;
        flex: none;
    }

    :global(.login-dialog .input-shell) {
        position: relative;
        display: flex;
        align-items: center;
        flex: 1;
        min-width: 0;
    }

    :global(.login-dialog .secret-input),
    :global(.login-dialog .bunker-input) {
        font-family: monospace;
        font-size: 1rem;
        padding: 0.6rem 3.25rem 0.6rem 0.6rem;
        background-color: var(--btn-bg);
        border: none;
        flex: 1;
        min-width: 0;
    }

    :global(.ehagaki-app-root button.clear-input-btn) {
        position: absolute;
        inset: 50% auto 50% auto;
        right: 2px;
        transform: translateY(-50%);
        width: 46px;
        min-width: 46px;
        height: 46px;
        min-height: 46px;
        padding: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        --btn-bg: transparent;
        background-color: transparent;
        background-image: none;
        border: none;
        color: var(--text-muted);
        flex: 0 0 auto;
        z-index: 1;
    }

    :global(.ehagaki-app-root button.clear-input-btn:hover:not(:disabled)),
    :global(.ehagaki-app-root button.clear-input-btn:active:not(:disabled)),
    :global(.ehagaki-app-root button.clear-input-btn:focus-visible),
    :global(.ehagaki-app-root button.clear-input-btn:disabled) {
        --btn-bg: transparent;
        background-color: transparent;
        background-image: none;
        border: none;
        color: var(--text-muted);
    }

    :global(.ehagaki-app-root button.clear-input-btn:focus-visible) {
        outline: 2px solid var(--theme);
        outline-offset: 2px;
    }

    :global(.login-dialog .clear-input-icon) {
        width: 24px;
        height: 24px;
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    @media (max-width: 600px) {
        :global(.login-dialog .bunker-input-row),
        :global(.login-dialog .secret-input-row) {
            flex-direction: column;
        }
    }

    .login-body {
        display: flex;
        flex-direction: column;
        width: 100%;
    }

    /* アカウント追加のページ: 余白は自分で持ち、見出し行をパネルの端まで広げる */
    :global(.login-dialog.dialog-above-footer .dialog-content) {
        align-items: stretch;
        padding: 0;
    }

    .login-page {
        container-type: inline-size;
        padding: 16px;
    }

    .login-page-hint {
        margin: 0 0 16px;
        color: var(--text-light);
        font-size: 0.9rem;
    }

    /*
     * パネルが広いときは、署名アプリなどの方法と鍵の入力を左右に並べ、
     * 「または」は縦の区切りにする
     */
    @container (min-width: 640px) {
        .login-page .login-columns.has-key-section {
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
            align-items: start;
            column-gap: 20px;
        }

        .login-page .login-columns.has-key-section .divider {
            flex-direction: column;
            align-self: stretch;
            width: auto;
            margin: 0;
        }

        .login-page .login-columns.has-key-section .divider::before,
        .login-page .login-columns.has-key-section .divider::after {
            width: 1px;
            height: auto;
        }

        .login-page .login-columns.has-key-section .divider span {
            padding: 10px 0;
        }
    }

    .divider {
        display: flex;
        align-items: center;
        text-align: center;
        margin: 18px 0 14px;
        width: 100%;
    }

    .divider::before,
    .divider::after {
        content: "";
        flex: 1;
        height: 1px;
        background: var(--border-hr);
    }

    .divider span {
        color: var(--text-light);
        padding: 0 12px;
        font-size: 0.85rem;
    }

    :global(input.u-control, button.u-control) {
        min-height: 50px;
        min-width: 60px;
        width: 100%;
        display: inline-flex;
        align-items: center;
    }

    @media (min-width: 601px) {
        :global(.bunker-connect-btn.u-control) {
            width: 120px;
        }
    }
</style>
