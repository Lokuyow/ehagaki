<script lang="ts">
    import { _ } from "svelte-i18n";
    import { Dialog } from "bits-ui";
    import { nip19 } from "nostr-tools";
    import Button from "./Button.svelte";
    import DialogWrapper from "./DialogWrapper.svelte";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import { useDialogHistory } from "../lib/hooks/useDialogHistory.svelte";
    import { useOnDialogOpen } from "../lib/hooks/useOnDialogOpen.svelte";
    import { derivePublicKeyFromNsec, formatShortNpub, isValidNsec } from "../lib/utils/nostrUtils";

    interface Props {
        show: boolean;
        /** The account to unlock. */
        pubkeyHex: string;
        displayName?: string;
        /** `password`: the saved key is an ncryptsec. `secret-key`: no key is saved. */
        mode: "password" | "secret-key";
        onClose: () => void;
        /** Resolves with an error code, or undefined once the account is unlocked. */
        onUnlock: (input: string) => Promise<string | undefined>;
        onUseAnotherMethod: () => void;
        /** Whether the account's key can be unlocked with its passkey here. */
        passkeyAvailable?: boolean;
        /** Resolves with an error code, or undefined once the account is unlocked. */
        onUnlockWithPasskey?: () => Promise<string | undefined>;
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
    }: Props = $props();

    let value = $state("");
    let showValue = $state(false);
    let isUnlocking = $state(false);
    let errorMessage = $state("");
    let inputEl: HTMLInputElement | null = $state(null);

    let description = $derived(
        mode !== "password"
            ? $_("unlockDialog.description_secret_key")
            : passkeyAvailable && onUnlockWithPasskey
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

    function resolveErrorMessage(code: string): string {
        if (code === "identity_mismatch") return $_("unlockDialog.identity_mismatch");
        if (PASSKEY_ERROR_MESSAGES.has(code)) return $_(`unlockDialog.${code}`);
        if (LOGIN_ERROR_MESSAGES.has(code)) return $_(`loginDialog.${code}`);
        return $_("loginDialog.secret_login_failed");
    }

    async function handlePasskeyUnlock() {
        if (isUnlocking || !onUnlockWithPasskey) return;
        errorMessage = "";
        isUnlocking = true;
        try {
            const error = await onUnlockWithPasskey();
            if (error) {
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
        if (mode === "secret-key") {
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
            <div class="lock-icon svg-icon" aria-hidden="true"></div>
            <h2>{$_("unlockDialog.title")}</h2>
        </div>
        <div class="account-label">
            {#if displayName}
                <span class="account-name">{displayName}</span>
            {/if}
            <span class="account-npub">{formatShortNpub(pubkeyHex)}</span>
        </div>
        <p class="unlock-description">
            {description}
        </p>

        {#if mode === "password" && passkeyAvailable && onUnlockWithPasskey}
            <Button
                variant="primary"
                shape="square"
                disabled={isUnlocking}
                className="passkey-unlock-btn"
                onClick={handlePasskeyUnlock}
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
                {$_("loginDialog.show_password")}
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
        min-width: 0;
    }

    .unlock-heading {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
    }

    .unlock-heading h2 {
        margin: 0;
        font-size: 1.25rem;
    }

    .xmark-icon {
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .lock-icon {
        mask-image: url("/icons/key_vertical_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
        width: 28px;
        height: 28px;
        flex: 0 0 28px;
    }

    .account-label {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 4px 8px;
        min-width: 0;
    }

    .account-name {
        font-weight: 600;
        overflow-wrap: anywhere;
    }

    .account-npub {
        font-family: monospace;
        color: var(--text-muted);
    }

    .unlock-description,
    .unlock-hint {
        margin: 0;
        overflow-wrap: anywhere;
    }

    .unlock-hint {
        font-size: 0.85rem;
        opacity: 0.8;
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
        font-size: 0.85rem;
        opacity: 0.8;
    }

    .unlock-divider::before,
    .unlock-divider::after {
        content: "";
        flex: 1;
        border-top: 1px solid var(--border-hr);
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
