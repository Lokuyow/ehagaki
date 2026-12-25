<script lang="ts" module>
    import type { AccountAuthType } from "../lib/types";

    export interface UnlockDialogOtherAccount {
        pubkeyHex: string;
        type: AccountAuthType;
        displayName: string;
        picture: string;
        /** How an nsec account keeps its key, for its label. */
        keyStorage: string | null;
    }
</script>

<script lang="ts">
    import { untrack } from "svelte";
    import { _ } from "svelte-i18n";
    import { nip19 } from "nostr-tools";
    import Button from "./Button.svelte";
    import DialogWrapper from "./DialogWrapper.svelte";
    import PanelPageHeader from "./PanelPageHeader.svelte";
    import IconTile from "./IconTile.svelte";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import SecretField from "./SecretField.svelte";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import { getAccountLoginMethodLabelKeys } from "../lib/accountLoginMethodLabel";
    import { splitPasskeyErrorDetail } from "keytten-core/passkeyErrorDetail";
    import { appendPasskeyErrorDetail } from "../lib/passkeyErrorMessage";
    import { useDialogHistory } from "../lib/hooks/useDialogHistory.svelte";
    import { useOnDialogOpen } from "../lib/hooks/useOnDialogOpen.svelte";
    import { formatShortNpub } from "../lib/utils/nostrUtils";
    import { derivePublicKeyFromNsec, isValidNsec } from "keytten-core/keys";

    interface Props {
        show: boolean;
        /** The account to unlock. */
        pubkeyHex: string;
        displayName?: string;
        /**
         * `password`: the saved key is an ncryptsec. `passkey`: only a passkey
         * protects it, and the nsec is the way back. `secret-key`: no key is saved.
         */
        mode: "password" | "passkey" | "secret-key";
        onClose: () => void;
        /** Resolves with an error code, or undefined once the account is unlocked. */
        onUnlock: (input: string) => Promise<string | undefined>;
        onUseAnotherMethod: () => void;
        /** Whether the account's key can be unlocked with its passkey here. */
        passkeyAvailable?: boolean;
        /** Resolves with an error code, or undefined once the account is unlocked. */
        onUnlockWithPasskey?: () => Promise<string | undefined>;
        /** Saved accounts the user can sign in with instead of this one. */
        otherAccounts?: UnlockDialogOtherAccount[];
        onSwitchAccount?: (pubkeyHex: string) => void;
    }

    let {
        show = $bindable(false),
        pubkeyHex,
        displayName = "",
        mode,
        onClose,
        onUnlock,
        onUseAnotherMethod,
        passkeyAvailable = false,
        onUnlockWithPasskey,
        otherAccounts = [],
        onSwitchAccount,
    }: Props = $props();

    let value = $state("");
    let showValue = $state(false);
    let isUnlocking = $state(false);
    let errorMessage = $state("");
    let inputEl: HTMLInputElement | null = $state(null);

    let canUsePasskey = $derived(mode !== "secret-key" && passkeyAvailable && !!onUnlockWithPasskey);
    let description = $derived(
        mode === "secret-key"
            ? $_("unlockDialog.description_secret_key")
            : mode === "passkey"
              ? $_(canUsePasskey
                  ? "unlockDialog.description_passkey_only"
                  : "unlockDialog.description_passkey_only_unavailable")
              : canUsePasskey
                ? $_("unlockDialog.description_passkey")
                : $_("unlockDialog.description_password"),
    );

    let fieldLabel = $derived(
        $_(mode === "password" ? "loginDialog.password" : "unlockDialog.secret_key_label"),
    );

    let npub = $derived.by(() => {
        try {
            return nip19.npubEncode(pubkeyHex);
        } catch {
            return "";
        }
    });

    function resetError(): void {
        errorMessage = "";
        inputEl?.setCustomValidity("");
    }

    function handleClose() {
        if (isUnlocking) return false;
        show = false;
        value = "";
        onClose();
        return true;
    }

    /** フッターのログイン・プロフィールボタンなどから閉じる。解除の処理中は閉じず false */
    export function requestClose(): boolean {
        if (!show) return true;
        return handleClose();
    }

    useDialogHistory(() => show, handleClose, true);

    useOnDialogOpen(
        () => show,
        () => {
            value = "";
            errorMessage = "";
            showValue = false;
        },
    );

    const LOGIN_ERROR_MESSAGES = new Set([
        "wrong_password",
        "invalid_ncryptsec",
        "ncryptsec_cost_too_high",
        "nip49_failed",
        "nip49_unavailable",
        "invalid_secret",
    ]);

    const PASSKEY_ERROR_MESSAGES = new Set([
        "passkey_cancelled",
        "passkey_prf_unavailable",
        "passkey_failed",
        "passkey_unsupported",
    ]);

    function resolveErrorMessage(error: string): string {
        const { code, detail } = splitPasskeyErrorDetail(error);
        return appendPasskeyErrorDetail(resolveCodeMessage(code), detail);
    }

    function resolveCodeMessage(code: string): string {
        if (code === "identity_mismatch") return $_("unlockDialog.identity_mismatch");
        if (PASSKEY_ERROR_MESSAGES.has(code)) {
            // Without a password, the nsec is the way back.
            return mode === "passkey" && (code === "passkey_failed" || code === "passkey_prf_unavailable")
                ? $_(`unlockDialog.${code}_secret_key`)
                : $_(`unlockDialog.${code}`);
        }
        if (LOGIN_ERROR_MESSAGES.has(code)) return $_(`loginDialog.${code}`);
        return $_("loginDialog.secret_login_failed");
    }

    /** The account the passkey was last asked for without a click, while this dialog is open. */
    let autoPasskeyFor: string | null = null;

    // Asks for the passkey as soon as the dialog can use it, so a reload
    // needs no extra click. Browsers that need a click first (Safari) refuse
    // quietly, and the button stays.
    $effect(() => {
        if (!show) {
            autoPasskeyFor = null;
            return;
        }
        if (!canUsePasskey || autoPasskeyFor === pubkeyHex) return;
        autoPasskeyFor = pubkeyHex;
        untrack(() => void handlePasskeyUnlock({ automatic: true }));
    });

    async function handlePasskeyUnlock(options: { automatic?: boolean } = {}) {
        if (isUnlocking || !onUnlockWithPasskey) return;
        errorMessage = "";
        isUnlocking = true;
        try {
            const error = await onUnlockWithPasskey();
            if (error) {
                // A refusal without a click is not the user cancelling: say nothing.
                if (options.automatic && splitPasskeyErrorDetail(error).code === "passkey_cancelled") return;
                errorMessage = resolveErrorMessage(error);
                return;
            }
            value = "";
            show = false;
        } catch {
            errorMessage = $_("unlockDialog.passkey_failed");
        } finally {
            isUnlocking = false;
        }
    }

    async function handleSubmit(event: Event) {
        event.preventDefault();
        if (isUnlocking || !inputEl) return;
        errorMessage = "";
        inputEl.setCustomValidity("");

        const input = value.trim();
        if (!input) {
            inputEl.setCustomValidity(
                $_(mode === "password" ? "loginDialog.password_required" : "loginDialog.secret_key_required"),
            );
            inputEl.reportValidity();
            return;
        }
        if (mode !== "password") {
            if (!isValidNsec(input)) {
                errorMessage = $_("loginDialog.invalid_secret");
                return;
            }
            if (derivePublicKeyFromNsec(input).hex !== pubkeyHex) {
                errorMessage = $_("unlockDialog.identity_mismatch");
                return;
            }
        }

        isUnlocking = true;
        try {
            // A password is used as typed; only a secret key is trimmed.
            const error = await onUnlock(mode === "password" ? value : input);
            if (error) {
                errorMessage = resolveErrorMessage(error);
                return;
            }
            value = "";
            show = false;
        } catch {
            errorMessage = $_("loginDialog.secret_login_failed");
        } finally {
            isUnlocking = false;
        }
    }
</script>

<DialogWrapper
    bind:open={show}
    onOpenChange={(open) => !open && handleClose()}
    title={$_("unlockDialog.title")}
    description={description}
    contentClass="unlock-dialog"
    placement="above-footer"
    panelHeight="content"
>
    <!--
        ログインと同じく、フッターの上に中身の高さだけ伸びるページ。閉じるのはフッターの
        ログイン（ログイン中はプロフィール）ボタン。広いときは他のアカウントを右の列に置く
    -->
    <PanelPageHeader title={$_("unlockDialog.title")} />
    <div class="unlock-page">
    <div class="unlock-columns" class:has-other-accounts={otherAccounts.length > 0 && !!onSwitchAccount}>
    <div class="unlock-content">
        <p class="unlock-description">
            {description}
        </p>

        <!-- The locked account, shown as a card like the login methods. -->
        <div class="account-card">
            <IconTile>
                <span class="lock-icon svg-icon"></span>
            </IconTile>
            <div class="account-label">
                {#if displayName}
                    <span class="account-name" title={displayName}>{displayName}</span>
                {/if}
                <span class="account-npub">{formatShortNpub(pubkeyHex)}</span>
            </div>
        </div>

        {#if canUsePasskey}
            <Button
                variant="primary"
                shape="square"
                disabled={isUnlocking}
                className="passkey-unlock-btn"
                onClick={() => handlePasskeyUnlock()}
            >
                <span class="passkey-icon svg-icon" aria-hidden="true"></span>
                {$_("unlockDialog.unlock_with_passkey")}
            </Button>
            <div class="unlock-divider" aria-hidden="true">{$_("unlockDialog.or")}</div>
        {/if}

        <form novalidate onsubmit={handleSubmit}>
            {#if mode === "password"}
                <!-- Lets password managers keep one password per account. -->
                <input class="visually-hidden-username" type="text" name="username" autocomplete="username" value={npub} readonly tabindex="-1" aria-hidden="true" />
            {/if}
            <SecretField
                filled={value.length > 0}
                clearLabel={$_("common.clearField", { values: { field: fieldLabel } })}
                onClear={() => {
                    value = "";
                    resetError();
                }}
                showLabel={$_(mode === "password" ? "loginDialog.show_password" : "unlockDialog.show_secret_key")}
                bind:shown={showValue}
                disabled={isUnlocking}
            >
                <input
                    bind:this={inputEl}
                    bind:value
                    type={showValue ? "text" : "password"}
                    class="unlock-input u-control"
                    id="unlockInput"
                    name={mode === "password" ? "password" : "secretKey"}
                    autocomplete={mode === "password" ? "current-password" : "off"}
                    placeholder={fieldLabel}
                    aria-label={fieldLabel}
                    autocapitalize="none"
                    autocorrect="off"
                    spellcheck={false}
                    disabled={isUnlocking}
                    required
                    oninput={resetError}
                />
            </SecretField>

            {#if errorMessage}
                <div class="unlock-error" aria-live="polite" role="alert">
                    {errorMessage}
                </div>
            {/if}

            <Button
                variant="primary"
                shape="square"
                type="submit"
                disabled={isUnlocking}
                className="unlock-btn u-control {isUnlocking ? 'loading' : ''}"
            >
                {#if isUnlocking}
                    <LoadingPlaceholder showLoader={true} />
                {:else}
                    {$_("unlockDialog.unlock")}
                {/if}
            </Button>
        </form>

        {#if mode === "password"}
            <p class="unlock-hint">{$_("unlockDialog.forgot_password")}</p>
        {/if}
        <Button
            variant="outline"
            shape="square"
            className="another-method-btn"
            disabled={isUnlocking}
            onClick={onUseAnotherMethod}
        >
            {$_("unlockDialog.use_another_method")}
        </Button>
    </div>

        {#if otherAccounts.length > 0 && onSwitchAccount}
            <section class="other-accounts" aria-labelledby="unlock-other-accounts-label">
                <h3 id="unlock-other-accounts-label" class="other-accounts-label">
                    {$_("unlockDialog.other_accounts")}
                </h3>
                <ul class="other-account-list">
                    {#each otherAccounts as account (account.pubkeyHex)}
                        <li>
                            <button
                                type="button"
                                class="other-account-button"
                                disabled={isUnlocking}
                                onclick={() => onSwitchAccount(account.pubkeyHex)}
                            >
                                <ProfileAvatar
                                    pubkeyHex={account.pubkeyHex}
                                    displayName={account.displayName}
                                    src={account.picture}
                                    alt={account.displayName || $_("profileDialog.profile_image_alt")}
                                    rootClassName="other-account-avatar"
                                    imageClassName="other-account-avatar-img"
                                    fallbackClassName="other-account-avatar-placeholder"
                                    fallbackAriaLabel={$_("profileDialog.profile_image_fallback")}
                                />
                                <span class="other-account-details">
                                    <span class="other-account-name-row">
                                        <span class="other-account-name">
                                            {account.displayName || $_("profileDialog.anonymous")}
                                        </span>
                                        <span class="other-account-npub">{formatShortNpub(account.pubkeyHex)}</span>
                                    </span>
                                    <span class="other-account-method">
                                        {getAccountLoginMethodLabelKeys(account.type, { keyStorage: account.keyStorage })
                                            .map((key) => $_(key))
                                            .join(" · ")}
                                    </span>
                                </span>
                            </button>
                        </li>
                    {/each}
                </ul>
            </section>
        {/if}
    </div>
    </div>
</DialogWrapper>

<style>
    /* ページの余白は自分で持ち、見出し行をパネルの端まで広げる */
    :global(.unlock-dialog.dialog-above-footer .dialog-content) {
        align-items: stretch;
        padding: 0;
    }

    .unlock-page {
        container-type: inline-size;
        width: 100%;
        padding: 16px;
    }

    .unlock-columns {
        display: flex;
        flex-direction: column;
        gap: 20px;
        min-width: 0;
    }

    /* パネルが広く、他のアカウントがあるときは、解除の操作と他のアカウントを左右に並べる */
    @container (min-width: 640px) {
        .unlock-columns.has-other-accounts {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            align-items: start;
            gap: 20px 32px;
        }

        /* 横に並ぶときは区切り線を使わない */
        .unlock-columns.has-other-accounts .other-accounts {
            padding-top: 0;
            border-top: none;
        }
    }

    .unlock-content {
        display: flex;
        flex-direction: column;
        gap: 12px;
        /* Fill the dialog instead of growing to a long account name. */
        align-self: stretch;
        min-width: 0;
    }



    .account-card {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        padding: 10px 12px;
        background: var(--dialog-bg2);
        border: 1px solid var(--border-hr);
    }


    .lock-icon {
        mask-image: url("/icons/key_vertical_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
    }

    .account-label {
        display: flex;
        flex-direction: column;
        gap: 2px;
        flex: 1;
        min-width: 0;
    }

    .account-name {
        max-width: 100%;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 1.05rem;
        font-weight: 600;
    }

    .account-npub {
        font-family: monospace;
        font-size: 0.85rem;
        color: var(--text-light);
    }

    .unlock-description,
    .unlock-hint {
        margin: 0;
        overflow-wrap: anywhere;
    }

    .unlock-description {
        color: var(--text-light);
        font-size: 0.9rem;
    }

    .unlock-hint {
        color: var(--text-light);
        font-size: 0.85rem;
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .visually-hidden-username {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        opacity: 0;
        pointer-events: none;
    }

    .unlock-input {
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
        font-size: 1rem;
        padding: 0.6rem;
        background-color: var(--btn-bg);
        border: none;
    }

    .unlock-error {
        padding: 8px 10px;
        border-radius: var(--radius);
        background: var(--balloon-error-bg, hsl(351, 99%, 96%));
        border: 1px solid var(--balloon-error-border, hsl(351, 99%, 70%));
        color: var(--balloon-error-color, hsl(351, 99%, 32%));
        overflow-wrap: anywhere;
    }

    .passkey-icon {
        mask-image: url("/icons/passkey_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
        width: 24px;
        height: 24px;
        flex: 0 0 24px;
    }

    .unlock-divider {
        display: flex;
        align-items: center;
        gap: 8px;
        color: var(--text-light);
        font-size: 0.85rem;
    }

    .unlock-divider::before,
    .unlock-divider::after {
        content: "";
        flex: 1;
        border-top: 1px solid var(--border-hr);
    }

    .other-accounts {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding-top: 12px;
        border-top: 1px solid var(--border-hr);
    }

    .other-accounts-label {
        margin: 0;
        color: var(--text-light);
        font-size: 0.85rem;
        font-weight: 600;
    }

    .other-account-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .other-account-button {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-width: 0;
        min-height: 56px;
        padding: 8px 12px;
        border: 1px solid var(--border-hr);
        background-color: var(--dialog-bg2);
        color: inherit;
        font: inherit;
        text-align: start;
        cursor: pointer;
        transition:
            border-color 0.15s,
            background-color 0.15s;

        @media (hover: hover) and (pointer: fine) {
            &:hover:not(:disabled) {
                border-color: var(--theme);
                background-color: color-mix(in srgb, var(--dialog-bg2), var(--theme) 8%);
            }
        }

        &:focus-visible {
            outline: 2px solid var(--theme);
            outline-offset: 2px;
        }

        &:disabled {
            cursor: default;
            opacity: 0.6;
        }
    }

    :global(.other-account-avatar) {
        width: 38px;
        height: 38px;
        border-radius: var(--radius);
        overflow: hidden;
        flex-shrink: 0;
    }

    :global(.other-account-avatar-img),
    :global(.other-account-avatar-placeholder) {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .other-account-details {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
        flex: 1;
    }

    .other-account-name-row {
        display: flex;
        align-items: baseline;
        gap: 6px;
        min-width: 0;
    }

    .other-account-name {
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        min-width: 0;
    }

    .other-account-npub {
        font-family: monospace;
        font-size: 0.7rem;
        color: var(--text-light);
        white-space: nowrap;
        flex-shrink: 0;
    }

    .other-account-method {
        font-size: 0.75rem;
        color: var(--text-light);
        overflow-wrap: anywhere;
    }

    :global(.unlock-dialog .passkey-unlock-btn) {
        gap: 8px;
    }

    :global(.unlock-dialog .passkey-unlock-btn),
    :global(.unlock-dialog .unlock-btn),
    :global(.unlock-dialog .another-method-btn) {
        width: 100%;
        min-height: 50px;
        justify-content: center;
    }
</style>
