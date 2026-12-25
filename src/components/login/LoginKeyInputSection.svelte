<script lang="ts" module>
    /**
     * Input that starts like an nsec or ncryptsec; never kept where only
     * public keys are accepted.
     */
    export const SECRET_KEY_INPUT_PATTERN = /^\s*(nsec1|ncryptsec1)/i;
</script>

<script lang="ts">
    import { _ } from "svelte-i18n";
    import IconTile from "../IconTile.svelte";
    import { isPublicKeyLoginInput } from "../../lib/utils/nostrUtils";
    import {
        isNcryptsec,
        isNip49PasswordLongEnough,
        NIP49_MIN_PASSWORD_LENGTH,
        readNcryptsecParams,
    } from "keytten-core/nip49";
    import type { SecretKeyStorageMode } from "keytten-core/storedSecretKey";
    import type { SecretKeyLoginOptions } from "../../lib/appAuthLoginController";
    import { preventKeyboardFocusChange } from "../../lib/utils/keyboardFocusUtils";
    import { keepPassword, keepSecretKey } from "../../lib/utils/secretKeyInput";
    import { splitPasskeyErrorDetail } from "keytten-core/passkeyErrorDetail";
    import { appendPasskeyErrorDetail } from "../../lib/passkeyErrorMessage";
    import { useOnDialogOpen } from "../../lib/hooks/useOnDialogOpen.svelte";
    import Button from "../Button.svelte";
    import LoadingPlaceholder from "../LoadingPlaceholder.svelte";
    import SecretField from "../SecretField.svelte";

    interface Props {
        /** Whether the login dialog is open; the error clears each time it opens. */
        open: boolean;
        secretKey: string;
        /** Whether the typed nsec decodes to a valid key. */
        isValid: boolean;
        /** Accept only npub / nprofile and never forward a secret key. */
        publicKeyOnly: boolean;
        /** True while `onSave` runs. */
        isSavingSecretKey?: boolean;
        onSave: (options: SecretKeyLoginOptions) => Promise<string | undefined> | void;
        /** Runs before the key is validated and saved. */
        onBeforeSubmit?: () => void;
        /** Whether an nsec can be saved protected by a new passkey here. */
        passkeyStorageAvailable?: boolean;
    }

    let {
        open,
        secretKey = $bindable(),
        isValid,
        publicKeyOnly,
        isSavingSecretKey = $bindable(false),
        onSave,
        onBeforeSubmit,
        passkeyStorageAvailable = false,
    }: Props = $props();

    let inputEl: HTMLInputElement | null = $state(null);
    let passwordEl: HTMLInputElement | null = $state(null);
    let passwordConfirmEl: HTMLInputElement | null = $state(null);
    let secretKeyErrorMessage = $state("");
    let nsecStorage = $state<SecretKeyStorageMode>("plain");
    let ncryptsecStorage = $state<"encrypted" | "none">("encrypted");
    let password = $state("");
    let passwordConfirm = $state("");
    let showSecretKey = $state(false);
    let showPassword = $state(false);

    // Which secret key the input holds; the save options depend on it.
    let inputKind = $derived.by((): "nsec" | "ncryptsec" | null => {
        if (publicKeyOnly) return null;
        if (isNcryptsec(secretKey)) return "ncryptsec";
        return /^\s*nsec1/i.test(secretKey) ? "nsec" : null;
    });
    let needsPassword = $derived(
        inputKind === "ncryptsec" || (inputKind === "nsec" && nsecStorage === "encrypted"),
    );
    let needsPasswordConfirm = $derived(inputKind === "nsec" && nsecStorage === "encrypted");
    let storageHint = $derived(
        inputKind === "nsec" && nsecStorage === "passkey"
            ? $_("loginDialog.storage_passkey_hint")
            : (inputKind === "nsec" && nsecStorage === "encrypted")
            || (inputKind === "ncryptsec" && ncryptsecStorage === "encrypted")
            ? $_("loginDialog.storage_encrypted_hint")
            : (inputKind === "nsec" && nsecStorage === "none")
                || (inputKind === "ncryptsec" && ncryptsecStorage === "none")
                ? $_("loginDialog.storage_none_hint")
                : "",
    );
    let clearInputLabel = $derived(
        $_("clearInput") === "clearInput"
            ? "入力内容を消去"
            : $_("clearInput"),
    );
    // Hidden again as soon as the dialog closes, also after a login.
    let secretKeyShown = $derived(open && showSecretKey);
    let passwordShown = $derived(open && showPassword);

    useOnDialogOpen(
        () => open,
        () => {
            secretKeyErrorMessage = "";
            clearPasswords();
            nsecStorage = "plain";
            ncryptsecStorage = "encrypted";
            showSecretKey = false;
            showPassword = false;
        },
    );

    // The public-key field has no password fields beside it.
    function keepKey(event: Event): void {
        if (!publicKeyOnly) keepSecretKey(event, secretKey);
    }

    // A password never outlives the key it was typed for.
    function clearPasswords(): void {
        password = "";
        passwordConfirm = "";
    }

    /** Checks the password fields; reports the first problem and returns false. */
    function validatePasswords(): boolean {
        passwordEl?.setCustomValidity("");
        passwordConfirmEl?.setCustomValidity("");
        if (!needsPassword || !passwordEl) return true;

        if (!password) {
            passwordEl.setCustomValidity($_("loginDialog.password_required"));
            passwordEl.reportValidity();
            return false;
        }
        if (!needsPasswordConfirm) return true;
        if (!isNip49PasswordLongEnough(password)) {
            passwordEl.setCustomValidity(
                $_("loginDialog.password_too_short", { values: { min: NIP49_MIN_PASSWORD_LENGTH } }),
            );
            passwordEl.reportValidity();
            return false;
        }
        if (passwordConfirmEl && password !== passwordConfirm) {
            passwordConfirmEl.setCustomValidity($_("loginDialog.password_mismatch"));
            passwordConfirmEl.reportValidity();
            return false;
        }
        return true;
    }

    $effect(() => {
        if (secretKey !== undefined && inputEl && !secretKey) {
            inputEl.setCustomValidity("");
        }
    });

    function handleClearPublicKey(): void {
        secretKey = "";
        secretKeyErrorMessage = "";
        inputEl?.setCustomValidity("");
        inputEl?.focus({ preventScroll: true });
    }

    const PASSKEY_CREATE_ERROR_MESSAGES = new Set([
        "passkey_create_cancelled",
        "passkey_create_prf_unavailable",
        "passkey_create_failed",
        "passkey_unsupported",
    ]);

    const NIP49_ERROR_MESSAGES = new Set([
        "wrong_password",
        "invalid_ncryptsec",
        "ncryptsec_cost_too_high",
        "nip49_failed",
        "nip49_unavailable",
    ]);

    function resolveSecretKeyErrorMessage(error: string): string {
        const { code, detail } = splitPasskeyErrorDetail(error);
        return appendPasskeyErrorDetail(resolveCodeMessage(code), detail);
    }

    function resolveCodeMessage(errorMessage: string): string {
        if (errorMessage === "invalid_public_key" || errorMessage === "public_key_account_already_registered") {
            return $_(`loginDialog.${errorMessage}`);
        }
        if (NIP49_ERROR_MESSAGES.has(errorMessage)) {
            return $_(`loginDialog.${errorMessage}`);
        }
        if (PASSKEY_CREATE_ERROR_MESSAGES.has(errorMessage)) {
            return $_(`passkeyCreate.${errorMessage}`);
        }
        if (errorMessage === "password_too_short") {
            return $_("loginDialog.password_too_short", { values: { min: NIP49_MIN_PASSWORD_LENGTH } });
        }
        return errorMessage === "invalid_secret"
            ? $_("loginDialog.invalid_secret")
            : $_("loginDialog.secret_login_failed");
    }

    async function handleSave() {
        if (isSavingSecretKey) {
            return;
        }
        onBeforeSubmit?.();
        secretKeyErrorMessage = "";
        if (publicKeyOnly) {
            if (!inputEl || !isPublicKeyLoginInput(inputEl.value)) {
                // Never keep or submit a pasted secret key in this runtime.
                if (SECRET_KEY_INPUT_PATTERN.test(inputEl?.value ?? "")) secretKey = "";
                secretKeyErrorMessage = $_("loginDialog.public_key_only");
                return;
            }
        } else if (inputEl && !isPublicKeyLoginInput(inputEl.value)) {
            const validity = inputEl.validity;
            const value = inputEl.value ?? "";

            // バリデーションはsave時のみ
            if (validity.valueMissing) {
                inputEl.setCustomValidity(
                    $_("loginDialog.secret_key_required"),
                );
                inputEl.reportValidity();
                return;
            }

            if (isNcryptsec(value)) {
                if (!readNcryptsecParams(value)) {
                    inputEl.setCustomValidity($_("loginDialog.invalid_ncryptsec"));
                    inputEl.reportValidity();
                    return;
                }
                inputEl.setCustomValidity("");
                if (!validatePasswords()) return;
                await submit({ storage: ncryptsecStorage, password });
                return;
            }

            // nsec1で始まるかチェック
            if (!value.startsWith("nsec1")) {
                inputEl.setCustomValidity(
                    $_("loginDialog.secret_must_start_nsec1"),
                );
                inputEl.reportValidity();
                return;
            }

            // 長さのチェック
            if (value.length !== 63) {
                if (value.length < 63) {
                    inputEl.setCustomValidity(
                        $_("loginDialog.secret_too_short"),
                    );
                } else {
                    inputEl.setCustomValidity(
                        $_("loginDialog.secret_too_long"),
                    );
                }
                inputEl.reportValidity();
                return;
            }

            // PublicKeyStateの検証結果をチェック
            if (!isValid) {
                inputEl.setCustomValidity($_("loginDialog.invalid_secret"));
                inputEl.reportValidity();
                return;
            }

            inputEl.setCustomValidity("");
            if (!validatePasswords()) return;
            await submit({
                storage: nsecStorage,
                password: nsecStorage === "encrypted" ? password : undefined,
            });
            return;
        }

        await submit({});
    }

    async function submit(options: SecretKeyLoginOptions): Promise<void> {
        isSavingSecretKey = true;
        try {
            const errorMessage = await onSave?.(options);
            if (errorMessage) {
                secretKeyErrorMessage =
                    resolveSecretKeyErrorMessage(errorMessage);
            } else {
                clearPasswords();
            }
        } catch {
            secretKeyErrorMessage = $_("loginDialog.secret_login_failed");
        } finally {
            isSavingSecretKey = false;
        }
    }

    function handleFormSubmit(event: Event) {
        onBeforeSubmit?.();
        event.preventDefault();
        void handleSave();
    }
</script>

<div class={publicKeyOnly ? "public-key-section" : "secret-key-section"}>
    <div class="secret-heading-row">
        <IconTile>
            <span class={publicKeyOnly ? "public-key-icon svg-icon" : "secret-icon svg-icon"}></span>
        </IconTile>
        <div class="secret-heading-text">
            <h3>{publicKeyOnly ? $_("loginDialog.input_public_key") : $_("loginDialog.login_with_secret")}</h3>
            <p class="secret-heading-hint">
                {publicKeyOnly
                    ? $_("loginDialog.hint_input_public_key")
                    : $_("loginDialog.hint_input_secret")}
            </p>
        </div>
    </div>

    <form novalidate onsubmit={handleFormSubmit}>
        <div class="secret-input-row">
            {#snippet keyInput()}
                <input
                    bind:value={secretKey}
                    type={publicKeyOnly || secretKeyShown ? "text" : "password"}
                    placeholder={publicKeyOnly ? "npub1... / nprofile1..." : "nsec1... / ncryptsec1..."}
                    class="secret-input u-control"
                    id={publicKeyOnly ? "publicKeyLogin" : "secretKey"}
                    name={publicKeyOnly ? "publicKeyLogin" : "secretKey"}
                    autocomplete={publicKeyOnly ? "off" : "current-password"}
                    autocapitalize="none"
                    autocorrect="off"
                    spellcheck={false}
                    required
                    minlength="63"
                    bind:this={inputEl}
                    title={publicKeyOnly
                        ? $_("loginDialog.hint_input_public_key")
                        : $_("loginDialog.hint_input_secret")}
                    oninputcapture={keepKey}
                    onchange={keepKey}
                    oninput={() => {
                        secretKeyErrorMessage = "";
                        if (!inputEl?.value) clearPasswords();
                        inputEl?.setCustomValidity("");
                        if (publicKeyOnly && SECRET_KEY_INPUT_PATTERN.test(inputEl?.value ?? "")) {
                            // Never keep a pasted secret key in this runtime.
                            secretKey = "";
                            if (inputEl) inputEl.value = "";
                            secretKeyErrorMessage = $_("loginDialog.public_key_only");
                        }
                    }}
                />
            {/snippet}
            {#if publicKeyOnly}
                <div class="input-shell">
                    {@render keyInput()}
                    {#if secretKey.length > 0}
                        <Button
                            variant="secondary"
                            type="button"
                            className="clear-input-btn"
                            ariaLabel={clearInputLabel}
                            onClick={handleClearPublicKey}
                            onmousedown={preventKeyboardFocusChange}
                            ontouchstart={preventKeyboardFocusChange}
                        >
                            <div
                                class="clear-input-icon svg-icon"
                                aria-hidden="true"
                            ></div>
                        </Button>
                    {/if}
                </div>
            {:else}
                <SecretField showLabel={$_("unlockDialog.show_secret_key")} bind:shown={showSecretKey}>
                    {@render keyInput()}
                </SecretField>
            {/if}
        </div>

        {#if inputKind}
            <fieldset class="key-storage" disabled={isSavingSecretKey}>
                <legend>{$_("loginDialog.storage_label")}</legend>
                {#if inputKind === "nsec"}
                    <label class="storage-option">
                        <input type="radio" name="keyStorage" value="plain" bind:group={nsecStorage} />
                        {$_("loginDialog.storage_plain")}
                    </label>
                    <label class="storage-option">
                        <input type="radio" name="keyStorage" value="encrypted" bind:group={nsecStorage} />
                        {$_("loginDialog.storage_encrypted")}
                    </label>
                    {#if passkeyStorageAvailable}
                        <label class="storage-option">
                            <input type="radio" name="keyStorage" value="passkey" bind:group={nsecStorage} />
                            {$_("loginDialog.storage_passkey")}
                        </label>
                    {/if}
                    <label class="storage-option">
                        <input type="radio" name="keyStorage" value="none" bind:group={nsecStorage} />
                        {$_("loginDialog.storage_none")}
                    </label>
                {:else}
                    <label class="storage-option">
                        <input type="radio" name="keyStorage" value="encrypted" bind:group={ncryptsecStorage} />
                        {$_("loginDialog.storage_keep_encrypted")}
                    </label>
                    <label class="storage-option">
                        <input type="radio" name="keyStorage" value="none" bind:group={ncryptsecStorage} />
                        {$_("loginDialog.storage_none")}
                    </label>
                {/if}
                {#if storageHint}
                    <p class="storage-hint">{storageHint}</p>
                {/if}
            </fieldset>
        {/if}

        {#if needsPassword}
            <div class="password-fields">
                <SecretField showLabel={$_("loginDialog.show_password")} bind:shown={showPassword}>
                    <input
                        bind:this={passwordEl}
                        bind:value={password}
                        oninputcapture={(event) => keepPassword(event, password)}
                        onchange={(event) => keepPassword(event, password)}
                        type={passwordShown ? "text" : "password"}
                        class="password-input u-control"
                        id="secretKeyPassword"
                        name="secretKeyPassword"
                        autocomplete={needsPasswordConfirm ? "new-password" : "current-password"}
                        placeholder={$_("loginDialog.password")}
                        aria-label={$_("loginDialog.password")}
                        autocapitalize="none"
                        autocorrect="off"
                        spellcheck={false}
                        disabled={isSavingSecretKey}
                        required
                        oninput={() => passwordEl?.setCustomValidity("")}
                    />
                </SecretField>
                {#if needsPasswordConfirm}
                    <SecretField showLabel={$_("loginDialog.show_password")} bind:shown={showPassword}>
                        <input
                            bind:this={passwordConfirmEl}
                            bind:value={passwordConfirm}
                            oninputcapture={(event) => keepPassword(event, passwordConfirm)}
                            onchange={(event) => keepPassword(event, passwordConfirm)}
                            type={passwordShown ? "text" : "password"}
                            class="password-input u-control"
                            id="secretKeyPasswordConfirm"
                            name="secretKeyPasswordConfirm"
                            autocomplete="new-password"
                            placeholder={$_("loginDialog.password_confirm")}
                            aria-label={$_("loginDialog.password_confirm")}
                            autocapitalize="none"
                            autocorrect="off"
                            spellcheck={false}
                            disabled={isSavingSecretKey}
                            required
                            oninput={() => passwordConfirmEl?.setCustomValidity("")}
                        />
                    </SecretField>
                {/if}
            </div>
        {/if}

        {#if secretKeyErrorMessage}
            <div
                class="section-feedback error"
                aria-live="polite"
                role="alert"
            >
                {secretKeyErrorMessage}
            </div>
        {/if}

        <Button
            variant="primary"
            shape="square"
            type="submit"
            disabled={isSavingSecretKey}
            className="save-btn u-control {isSavingSecretKey
                ? 'loading'
                : ''}"
        >
            {#if isSavingSecretKey}
                <LoadingPlaceholder showLoader={true} />
            {:else}
                {$_("loginDialog.submit_login")}
            {/if}
        </Button>
    </form>
</div>

<style>
    /* A panel that matches the login method cards above it. */
    .secret-key-section,
    .public-key-section {
        display: flex;
        flex-direction: column;
        width: 100%;
        box-sizing: border-box;
        gap: 12px;
        padding: 12px;
        background: var(--dialog-bg2);
        border: 1px solid var(--border-hr);
        text-align: start;
    }

    .secret-heading-row {
        display: flex;
        gap: 12px;
        align-items: center;
        width: 100%;
    }

    .secret-heading-text {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
    }

    .secret-heading-row h3 {
        margin: 0;
        font-size: 1.05rem;
        font-weight: 600;
        line-height: 1.3;
    }

    .secret-heading-hint {
        margin: 0;
        color: var(--text-light);
        font-size: 0.85rem;
        line-height: 1.35;
        overflow-wrap: anywhere;
    }

    .public-key-icon {
        mask-image: url("/icons/account_circle_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .key-storage {
        display: flex;
        flex-direction: column;
        gap: 6px;
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
        margin: 4px 0 0;
        padding: 0;
        border: none;
        text-align: start;
    }

    .key-storage legend {
        padding: 0;
        margin-bottom: 6px;
        color: var(--text-light);
        font-size: 0.85rem;
        font-weight: 600;
    }

    /* Each storage choice is a selectable row; the chosen one is highlighted. */
    .storage-option {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 44px;
        padding: 8px 12px;
        box-sizing: border-box;
        background: var(--dialog-bg);
        border: 1px solid var(--border-hr);
        cursor: pointer;
        overflow-wrap: anywhere;
        transition:
            border-color 0.15s,
            background-color 0.15s;

        &:has(input:checked) {
            border-color: var(--theme);
            background: color-mix(in srgb, var(--dialog-bg), var(--theme) 10%);
        }

        input {
            flex: none;
            margin: 0;
            accent-color: var(--theme);
        }
    }

    .key-storage:disabled .storage-option {
        cursor: default;
        opacity: 0.6;
    }

    .storage-hint {
        margin: 2px 0 0;
        color: var(--text-light);
        font-size: 0.85rem;
    }

    .password-fields {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 100%;
    }

    .password-input {
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
        font-size: 1rem;
        padding: 0.6rem;
        background-color: var(--btn-bg);
        border: none;
    }


    .secret-icon {
        mask-image: url("/icons/key_vertical_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
    }
</style>
