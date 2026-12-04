<script lang="ts" module>
    /** Input that starts like an nsec; never kept where only public keys are accepted. */
    export const SECRET_KEY_INPUT_PATTERN = /^\s*nsec1/i;
</script>

<script lang="ts">
    import { _ } from "svelte-i18n";
    import { isPublicKeyLoginInput } from "../../lib/utils/nostrUtils";
    import { preventKeyboardFocusChange } from "../../lib/utils/keyboardFocusUtils";
    import { useOnDialogOpen } from "../../lib/hooks/useOnDialogOpen.svelte";
    import Button from "../Button.svelte";
    import LoadingPlaceholder from "../LoadingPlaceholder.svelte";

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
        onSave: () => Promise<string | undefined> | void;
        /** Runs before the key is validated and saved. */
        onBeforeSubmit?: () => void;
    }

    let {
        open,
        secretKey = $bindable(),
        isValid,
        publicKeyOnly,
        isSavingSecretKey = $bindable(false),
        onSave,
        onBeforeSubmit,
    }: Props = $props();

    let inputEl: HTMLInputElement | null = $state(null);
    let secretKeyErrorMessage = $state("");
    let clearInputLabel = $derived(
        $_("clearInput") === "clearInput"
            ? "入力内容を消去"
            : $_("clearInput"),
    );

    useOnDialogOpen(
        () => open,
        () => {
            secretKeyErrorMessage = "";
        },
    );

    $effect(() => {
        if (secretKey !== undefined && inputEl && !secretKey) {
            inputEl.setCustomValidity("");
        }
    });

    function handleClearSecretKey(): void {
        if (!secretKey) {
            return;
        }
        secretKey = "";
        secretKeyErrorMessage = "";
        inputEl?.setCustomValidity("");
        inputEl?.focus({ preventScroll: true });
    }

    function resolveSecretKeyErrorMessage(errorMessage: string): string {
        if (errorMessage === "invalid_public_key" || errorMessage === "public_key_account_already_registered") {
            return $_(`loginDialog.${errorMessage}`);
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
        }

        isSavingSecretKey = true;
        try {
            const errorMessage = await onSave?.();
            if (errorMessage) {
                secretKeyErrorMessage =
                    resolveSecretKeyErrorMessage(errorMessage);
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
        <div class={publicKeyOnly ? "public-key-icon svg-icon" : "secret-icon svg-icon"}></div>
        <h3>{publicKeyOnly ? $_("loginDialog.input_public_key") : $_("loginDialog.input_secret")}</h3>
    </div>
    {#if publicKeyOnly}
        <p class="public-key-hint">{$_("loginDialog.hint_input_public_key")}</p>
    {/if}

    <form novalidate onsubmit={handleFormSubmit}>
        <div class="secret-input-row">
            <div class="input-shell">
                <input
                    bind:value={secretKey}
                    type={publicKeyOnly ? "text" : "password"}
                    placeholder={publicKeyOnly ? "npub1... / nprofile1..." : "nsec1..."}
                    class="secret-input u-control"
                    id={publicKeyOnly ? "publicKeyLogin" : "secretKey"}
                    name={publicKeyOnly ? "publicKeyLogin" : "secretKey"}
                    autocomplete={publicKeyOnly ? "off" : "current-password"}
                    spellcheck={publicKeyOnly ? false : undefined}
                    required
                    minlength="63"
                    bind:this={inputEl}
                    title={publicKeyOnly
                        ? $_("loginDialog.hint_input_public_key")
                        : $_("loginDialog.hint_input_secret")}
                    oninput={() => {
                        secretKeyErrorMessage = "";
                        inputEl?.setCustomValidity("");
                        if (publicKeyOnly && SECRET_KEY_INPUT_PATTERN.test(inputEl?.value ?? "")) {
                            // Never keep a pasted secret key in this runtime.
                            secretKey = "";
                            if (inputEl) inputEl.value = "";
                            secretKeyErrorMessage = $_("loginDialog.public_key_only");
                        }
                    }}
                />
                {#if secretKey.length > 0}
                    <Button
                        variant="secondary"
                        type="button"
                        className="clear-input-btn"
                        ariaLabel={clearInputLabel}
                        onClick={handleClearSecretKey}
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
                    {$_("loginDialog.save")}
                {/if}
            </Button>
        </div>

        {#if secretKeyErrorMessage}
            <div
                class="section-feedback error"
                aria-live="polite"
                role="alert"
            >
                {secretKeyErrorMessage}
            </div>
        {/if}
    </form>
</div>

<style>
    .secret-key-section,
    .public-key-section {
        display: flex;
        flex-direction: column;
        width: 100%;
        gap: 10px;
    }

    .secret-heading-row {
        display: flex;
        gap: 6px;
        justify-content: center;
        align-items: center;
        width: 100%;
    }

    .secret-heading-row h3 {
        margin: 0;
    }

    .public-key-icon {
        mask-image: url("/icons/account_circle_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        width: 28px;
        height: 28px;
        flex: 0 0 28px;
        display: inline-block;
        vertical-align: middle;
    }

    .public-key-hint {
        margin: 0;
        font-size: 0.85rem;
        opacity: 0.8;
    }

    .secret-icon {
        mask-image: url("/icons/key_vertical_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
        width: 28px;
        height: 28px;
        flex: 0 0 28px;
        display: inline-block;
        vertical-align: middle;
    }
</style>
