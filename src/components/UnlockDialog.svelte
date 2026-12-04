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
    import { Dialog } from "bits-ui";
    import { nip19 } from "nostr-tools";
    import Button from "./Button.svelte";
    import DialogWrapper from "./DialogWrapper.svelte";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import ProfileAvatar from "./ProfileAvatar.svelte";
    import { getAccountLoginMethodLabelKeys } from "../lib/accountLoginMethodLabel";
    import { appendPasskeyErrorDetail, splitPasskeyErrorDetail } from "../lib/auth/passkeyErrorDetail";
    import { useDialogHistory } from "../lib/hooks/useDialogHistory.svelte";
    import { useOnDialogOpen } from "../lib/hooks/useOnDialogOpen.svelte";
    import { derivePublicKeyFromNsec, formatShortNpub, isValidNsec } from "../lib/utils/nostrUtils";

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

    let npub = $derived.by(() => {
        try {
            return nip19.npubEncode(pubkeyHex);
        } catch {
            return "";
        }
    });

    function handleClose() {
        if (isUnlocking) return false;
        show = false;
        value = "";
        onClose();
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
    footerVariant="close-button"
>
    <div class="unlock-content">
        <div class="unlock-heading">
            <h2>{$_("unlockDialog.title")}</h2>
            <p class="unlock-description">
                {description}
            </p>
        </div>

        <!-- The locked account, shown as a card like the login methods. -->
        <div class="account-card">
            <span class="account-icon-tile" aria-hidden="true">
                <span class="lock-icon svg-icon"></span>
            </span>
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
            <input
                bind:this={inputEl}
                bind:value
                type={showValue ? "text" : "password"}
                class="unlock-input u-control"
                id="unlockInput"
                name={mode === "password" ? "password" : "secretKey"}
                autocomplete={mode === "password" ? "current-password" : "off"}
                placeholder={mode === "password"
                    ? $_("loginDialog.password")
                    : $_("unlockDialog.secret_key_label")}
                aria-label={mode === "password"
                    ? $_("loginDialog.password")
                    : $_("unlockDialog.secret_key_label")}
                spellcheck={false}
                disabled={isUnlocking}
                required
                oninput={() => {
                    errorMessage = "";
                    inputEl?.setCustomValidity("");
                }}
            />
            <label class="show-value">
                <input type="checkbox" bind:checked={showValue} />
                {$_(mode === "password" ? "loginDialog.show_password" : "unlockDialog.show_secret_key")}
            </label>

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
            variant="secondary"
            shape="square"
            className="another-method-btn"
            disabled={isUnlocking}
            onClick={onUseAnotherMethod}
        >
            {$_("unlockDialog.use_another_method")}
        </Button>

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

    {#snippet footer()}
        <Dialog.Close>
            {#snippet child({ props })}
                <Button
                    {...props}
                    className="modal-close"
                    disabled={isUnlocking}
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
    .unlock-content {
        display: flex;
        flex-direction: column;
        gap: 12px;
        /* Fill the dialog instead of growing to a long account name. */
        align-self: stretch;
        min-width: 0;
    }

    .unlock-heading {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        margin-bottom: 4px;
        text-align: center;
    }

    .unlock-heading h2 {
        margin: 0;
        font-size: 1.4rem;
        font-weight: 700;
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

    .account-icon-tile {
        flex: 0 0 44px;
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        background: color-mix(in srgb, var(--theme) 16%, transparent);

        .svg-icon {
            --svg: var(--theme);
            --icon-size: 26px;
        }
    }

    .xmark-icon {
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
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

    .show-value {
        display: flex;
        align-items: center;
        gap: 6px;

        input {
            accent-color: var(--theme);
        }
    }

    .unlock-error {
        padding: 8px 10px;
        border-radius: 6px;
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
        border-radius: 50%;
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

    /* A quiet outlined button, so the green unlock action stays the main one. */
    :global(.ehagaki-app-root .unlock-dialog button.another-method-btn) {
        --btn-bg: transparent;
        --text: var(--text);
        border: 1px solid var(--border-hr);
        color: var(--text);
    }

    @media (hover: hover) and (pointer: fine) {
        :global(.ehagaki-app-root .unlock-dialog button.another-method-btn:hover:not(:disabled)) {
            border-color: var(--theme);
            background: color-mix(in srgb, transparent, var(--theme) 8%);
            color: var(--text);
        }
    }
</style>
