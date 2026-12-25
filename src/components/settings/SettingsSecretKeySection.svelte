<script lang="ts">
    import { onMount, tick } from "svelte";
    import { _ } from "svelte-i18n";
    import { nip19 } from "nostr-tools";
    import Button from "../Button.svelte";
    import LoadingPlaceholder from "../LoadingPlaceholder.svelte";
    import SecretField from "../SecretField.svelte";
    import {
        isNip49PasswordLongEnough,
        NIP49_MIN_PASSWORD_LENGTH,
    } from "keytten-core/nip49";
    import { splitPasskeyErrorDetail } from "keytten-core/passkeyErrorDetail";
    import { appendPasskeyErrorDetail } from "../../lib/passkeyErrorMessage";
    import { tryCopyToClipboard } from "../../lib/utils/clipboardUtils";
    import { isUserEdit, keepPassword, keepSecretKey } from "../../lib/utils/secretKeyInput";
    import type {
        SettingsSecretKeyStorage,
        SettingsSecretKeyStorageChange,
    } from "../../lib/types";

    interface Props {
        /** The signed-in nsec account. */
        pubkeyHex: string;
        secretKeyStorage: SettingsSecretKeyStorage;
    }

    let { pubkeyHex, secretKeyStorage }: Props = $props();

    type Action =
        | "encrypt"
        | "change-password"
        | "decrypt"
        | "forget"
        | "save-plain"
        | "protect-passkey"
        | "passkey-only"
        | "add-password"
        | "passkey-decrypt"
        | "passkey-enable"
        | "passkey-disable"
        | "export";

    const ACTIONS: Record<Action, {
        labelKey: string;
        /** The storage to change to; absent for the passkey actions. */
        storage?: SettingsSecretKeyStorageChange["storage"];
        needsCurrentPassword: boolean;
        needsNewPassword: boolean;
        hintKey?: string;
    }> = {
        encrypt: {
            labelKey: "settingsDialog.secret_key_encrypt",
            storage: "encrypted",
            needsCurrentPassword: false,
            needsNewPassword: true,
            hintKey: "loginDialog.storage_encrypted_hint",
        },
        "change-password": {
            labelKey: "settingsDialog.secret_key_change_password",
            storage: "encrypted",
            needsCurrentPassword: true,
            needsNewPassword: true,
            hintKey: "settingsDialog.secret_key_change_password_hint",
        },
        decrypt: {
            labelKey: "settingsDialog.secret_key_decrypt",
            storage: "plain",
            needsCurrentPassword: true,
            needsNewPassword: false,
            hintKey: "settingsDialog.secret_key_decrypt_hint",
        },
        forget: {
            labelKey: "settingsDialog.secret_key_forget",
            storage: "none",
            needsCurrentPassword: false,
            needsNewPassword: false,
            hintKey: "settingsDialog.secret_key_forget_hint",
        },
        "save-plain": {
            labelKey: "settingsDialog.secret_key_save_plain",
            storage: "plain",
            needsCurrentPassword: false,
            needsNewPassword: false,
            hintKey: "settingsDialog.secret_key_save_plain_hint",
        },
        "protect-passkey": {
            labelKey: "settingsDialog.secret_key_protect_passkey",
            storage: "passkey",
            needsCurrentPassword: false,
            needsNewPassword: false,
            hintKey: "settingsDialog.secret_key_protect_passkey_hint",
        },
        "passkey-only": {
            labelKey: "settingsDialog.secret_key_passkey_only",
            storage: "passkey",
            needsCurrentPassword: true,
            needsNewPassword: false,
            hintKey: "settingsDialog.secret_key_passkey_only_hint",
        },
        "add-password": {
            labelKey: "settingsDialog.secret_key_add_password",
            storage: "encrypted",
            needsCurrentPassword: false,
            needsNewPassword: true,
            hintKey: "settingsDialog.secret_key_add_password_hint",
        },
        "passkey-decrypt": {
            labelKey: "settingsDialog.secret_key_decrypt",
            storage: "plain",
            needsCurrentPassword: false,
            needsNewPassword: false,
            hintKey: "settingsDialog.secret_key_passkey_decrypt_hint",
        },
        "passkey-enable": {
            labelKey: "settingsDialog.secret_key_passkey_enable",
            needsCurrentPassword: true,
            needsNewPassword: false,
            hintKey: "settingsDialog.secret_key_passkey_enable_hint",
        },
        "passkey-disable": {
            labelKey: "settingsDialog.secret_key_passkey_disable",
            needsCurrentPassword: false,
            needsNewPassword: false,
            hintKey: "settingsDialog.secret_key_passkey_disable_hint",
        },
        // The passwords and the hint depend on how the key is saved; see below.
        export: {
            labelKey: "settingsDialog.secret_key_export",
            needsCurrentPassword: false,
            needsNewPassword: true,
        },
    };

    /** Actions that drop a saved key or a way to unlock it. */
    const DANGER_ACTIONS = new Set<Action>(["forget", "passkey-disable"]);

    const PASSKEY_CREATE_ERROR_CODES = new Set([
        "passkey_create_cancelled",
        "passkey_create_prf_unavailable",
        "passkey_create_failed",
    ]);

    /** Errors of asking for an existing passkey to confirm a change. */
    const PASSKEY_CONFIRM_ERROR_CODES = new Set([
        "passkey_prf_unavailable",
        "passkey_failed",
        "passkey_not_registered",
        "identity_mismatch",
    ]);

    const NIP49_ERROR_CODES = new Set([
        "wrong_password",
        "invalid_ncryptsec",
        "ncryptsec_cost_too_high",
        "nip49_failed",
        "nip49_unavailable",
    ]);

    // localStorage is not reactive: bump this to read the status again.
    let statusVersion = $state(0);
    let status = $derived.by(() => {
        statusVersion;
        return secretKeyStorage.getStatus(pubkeyHex);
    });
    let hasPasskey = $derived.by(() => {
        statusVersion;
        return status?.storage === "encrypted" && (secretKeyStorage.passkey?.has(pubkeyHex) ?? false);
    });
    let passkeySupported = $state(false);
    let storageActions = $derived.by(storageChangeActions);
    // Exporting does not change the storage, so it is offered apart from the changes.
    let actions = $derived.by((): Action[] =>
        storageActions.length > 0 ? [...storageActions, "export"] : storageActions,
    );

    // Ordered from protecting the key more, through changing the protection,
    // to weakening it, with removing the saved key last.
    function storageChangeActions(): Action[] {
        const withPasskey = (item: Action): Action[] => (passkeySupported ? [item] : []);
        switch (status?.storage) {
            case "plain":
                return ["encrypt", ...withPasskey("protect-passkey"), "forget"];
            case "none":
                return ["encrypt", ...withPasskey("protect-passkey"), "save-plain"];
            case "passkey":
                return ["add-password", "passkey-decrypt", "forget"];
            case "encrypted":
                return hasPasskey
                    ? ["change-password", "passkey-only", "passkey-disable", "decrypt", "forget"]
                    : [
                        "change-password",
                        ...withPasskey("passkey-enable"),
                        ...withPasskey("passkey-only"),
                        "decrypt",
                        "forget",
                    ];
            default:
                return [];
        }
    }

    /** How long the list waits for the passkey check before showing without it. */
    const PASSKEY_CHECK_WAIT_MS = 1500;
    // The passkey rows sit between other rows, so the list waits for the check
    // rather than moving a form the user may already have opened.
    let passkeyChecked = $state(false);

    onMount(() => {
        let active = true;
        const showAnyway = setTimeout(() => {
            passkeyChecked = true;
        }, PASSKEY_CHECK_WAIT_MS);
        const finish = (supported: boolean) => {
            if (!active) return;
            clearTimeout(showAnyway);
            // A late answer is dropped instead of inserting rows under an open form.
            if (!passkeyChecked) passkeySupported = supported;
            passkeyChecked = true;
        };
        if (secretKeyStorage.passkey) {
            void secretKeyStorage.passkey.isSupported().then(finish, () => finish(false));
        } else {
            clearTimeout(showAnyway);
            passkeyChecked = true;
        }
        return () => {
            active = false;
            clearTimeout(showAnyway);
        };
    });

    let action = $state<Action | null>(null);
    let currentPassword = $state("");
    /** The nsec typed again, when saving a key that is not saved now. */
    let secretKeyInput = $state("");
    let password = $state("");
    let passwordConfirm = $state("");
    let showSecretKey = $state(false);
    let showPassword = $state(false);
    let isSaving = $state(false);
    /** What a password manager replaced in the current-password field; see `noteCurrentPassword`. */
    let replacedPassword = "";
    let errorMessage = $state("");
    /** The message shown after the last change, if any. */
    let changedKey = $state<string | null>(null);
    /** Exporting an encrypted key: encrypt it with another password instead of returning it as saved. */
    let exportWithOtherPassword = $state(false);
    /** The ncryptsec written out last; kept only while its result is shown. */
    let exportedNcryptsec = $state("");
    let showExported = $state(false);
    let copyMessageKey = $state<string | null>(null);

    let selected = $derived(action ? ACTIONS[action] : null);
    let isExport = $derived(action === "export");
    // Exporting is checked like changing the storage: the saved ncryptsec's
    // password, the passkey, or the nsec typed again for an unsaved key.
    let needsCurrentPassword = $derived(
        isExport ? status?.storage === "encrypted" : !!selected?.needsCurrentPassword,
    );
    let needsNewPassword = $derived(
        isExport ? status?.storage !== "encrypted" || exportWithOtherPassword : !!selected?.needsNewPassword,
    );
    let hintKey = $derived(
        isExport ? `settingsDialog.secret_key_export_hint_${status?.storage}` : selected?.hintKey,
    );
    // An unsaved key is saved again only with the nsec typed, so "not saved"
    // is never a way around a password or passkey that protected it.
    let needsSecretKey = $derived(
        status?.storage === "none" && (isExport || (!!selected?.storage && selected.storage !== "none")),
    );
    let needsPassword = $derived(!!selected && (needsCurrentPassword || needsNewPassword));
    let npub = $derived.by(() => {
        try {
            return nip19.npubEncode(pubkeyHex);
        } catch {
            return "";
        }
    });

    // A password or key never outlives the form it was typed into.
    function resetForm(): void {
        currentPassword = "";
        replacedPassword = "";
        secretKeyInput = "";
        password = "";
        passwordConfirm = "";
        showSecretKey = false;
        showPassword = false;
        errorMessage = "";
        exportWithOtherPassword = false;
    }

    // A password manager may write a new password into the current-password
    // field too. It also fills in the saved current password there, and the two
    // look the same until the same value reaches the new-password field. Then the
    // current password that was in the field comes back.
    function noteCurrentPassword(event: Event): void {
        const field = event.currentTarget as HTMLInputElement;
        if (isUserEdit(event)) {
            replacedPassword = "";
        } else if (currentPassword && field.value !== currentPassword) {
            if (field.value && field.value === password) field.value = currentPassword;
            else replacedPassword = currentPassword;
        }
    }

    function restoreCurrentPassword(event: Event): void {
        const { value } = event.currentTarget as HTMLInputElement;
        if (replacedPassword && value === currentPassword && !isUserEdit(event)) currentPassword = replacedPassword;
        replacedPassword = "";
    }

    function clearExported(): void {
        exportedNcryptsec = "";
        showExported = false;
        copyMessageKey = null;
    }

    function selectAction(next: Action | null): void {
        if (isSaving) return;
        resetForm();
        clearExported();
        changedKey = null;
        action = next;
    }

    let rowButtons = $state<Partial<Record<Action, HTMLButtonElement>>>({});
    let changedMessage = $state<HTMLElement | null>(null);
    let exportResult = $state<HTMLElement | null>(null);

    /** Moves focus off a control that is about to disappear, once it has. */
    async function focusAfterUpdate(target: () => HTMLElement | null | undefined): Promise<void> {
        await tick();
        target()?.focus();
    }

    function closeForm(): void {
        const closing = action;
        selectAction(null);
        if (closing) void focusAfterUpdate(() => rowButtons[closing]);
    }

    function closeExported(): void {
        clearExported();
        void focusAfterUpdate(() => rowButtons.export);
    }

    async function copyExported(): Promise<void> {
        if (!exportedNcryptsec) return;
        const copied = await tryCopyToClipboard(exportedNcryptsec, "ncryptsec");
        copyMessageKey = copied
            ? "settingsDialog.secret_key_export_copied"
            : "settingsDialog.secret_key_export_copy_failed";
    }

    function validate(): string | null {
        if (!selected) return null;
        if (needsSecretKey && !secretKeyInput.trim()) return $_("loginDialog.secret_key_required");
        if (needsCurrentPassword && !currentPassword) {
            return $_("loginDialog.password_required");
        }
        if (!needsNewPassword) return null;
        if (!password) return $_("loginDialog.password_required");
        if (!isNip49PasswordLongEnough(password)) {
            return $_("loginDialog.password_too_short", { values: { min: NIP49_MIN_PASSWORD_LENGTH } });
        }
        if (password !== passwordConfirm) return $_("loginDialog.password_mismatch");
        return null;
    }

    function resolveErrorMessage(error: string): string {
        const { code, detail } = splitPasskeyErrorDetail(error);
        return appendPasskeyErrorDetail(resolveCodeMessage(code), detail);
    }

    function resolveCodeMessage(code: string): string {
        if (NIP49_ERROR_CODES.has(code)) return $_(`loginDialog.${code}`);
        if (needsSecretKey) {
            if (code === "secret_key_required" || code === "invalid_secret") return $_(`loginDialog.${code}`);
            if (code === "identity_mismatch") return $_("unlockDialog.identity_mismatch");
        }
        // Exporting an encrypted key checks a password, not a passkey.
        if (isExport && needsCurrentPassword && code === "identity_mismatch") {
            return $_("unlockDialog.identity_mismatch");
        }
        if (PASSKEY_CREATE_ERROR_CODES.has(code)) return $_(`passkeyCreate.${code}`);
        if (code === "passkey_unsupported") return $_("passkeyCreate.passkey_unsupported");
        if (code === "passkey_cancelled") return $_("unlockDialog.passkey_cancelled");
        if (PASSKEY_CONFIRM_ERROR_CODES.has(code)) return $_("settingsDialog.secret_key_passkey_confirm_failed");
        if (code === "password_too_short") {
            return $_("loginDialog.password_too_short", { values: { min: NIP49_MIN_PASSWORD_LENGTH } });
        }
        if (code === "secret_key_unavailable") {
            return $_(isExport ? "settingsDialog.secret_key_export_unavailable" : "settingsDialog.secret_key_unavailable");
        }
        return $_(isExport ? "settingsDialog.secret_key_export_failed" : "settingsDialog.secret_key_change_failed");
    }

    async function applyAction(selection: NonNullable<typeof selected>): Promise<string | undefined> {
        if (action === "passkey-enable" || action === "passkey-disable") {
            const passkey = secretKeyStorage.passkey;
            if (!passkey) return "passkey_unsupported";
            return action === "passkey-enable"
                ? passkey.enable(pubkeyHex, currentPassword)
                : passkey.disable(pubkeyHex);
        }
        if (!selection.storage) return "error_saving";
        return secretKeyStorage.change(pubkeyHex, {
            storage: selection.storage,
            ...credentials(),
        });
    }

    function credentials(): { password?: string; currentPassword?: string; secretKey?: string } {
        return {
            ...(needsNewPassword ? { password } : {}),
            ...(needsCurrentPassword ? { currentPassword } : {}),
            ...(needsSecretKey ? { secretKey: secretKeyInput.trim() } : {}),
        };
    }

    async function exportKey(): Promise<string | undefined> {
        const result = await secretKeyStorage.exportNcryptsec(pubkeyHex, credentials());
        if ("error" in result) return result.error;
        exportedNcryptsec = result.ncryptsec;
        showExported = false;
        copyMessageKey = null;
        return undefined;
    }

    async function handleSubmit(event: Event): Promise<void> {
        event.preventDefault();
        if (isSaving || !selected) return;
        const invalid = validate();
        if (invalid) {
            errorMessage = invalid;
            return;
        }

        isSaving = true;
        errorMessage = "";
        try {
            if (isExport) {
                const error = await exportKey();
                if (error) {
                    errorMessage = resolveErrorMessage(error);
                    return;
                }
                // The saved key did not change; only the result is shown.
                resetForm();
                action = null;
                void focusAfterUpdate(() => exportResult);
                return;
            }
            const error = await applyAction(selected);
            if (error) {
                errorMessage = resolveErrorMessage(error);
                return;
            }
            changedKey = action === "passkey-enable" || action === "passkey-disable"
                ? "settingsDialog.secret_key_passkey_changed"
                : "settingsDialog.secret_key_changed";
            resetForm();
            action = null;
            statusVersion += 1;
            void focusAfterUpdate(() => changedMessage);
        } catch {
            errorMessage = $_(isExport ? "settingsDialog.secret_key_export_failed" : "settingsDialog.secret_key_change_failed");
        } finally {
            isSaving = false;
        }
    }
</script>

{#if status}
    <div class="setting-section secret-key-storage-section">
        <div class="setting-row secret-key-storage-row">
            <div class="setting-label-group">
                <div class="setting-label-with-icon">
                    <span
                        class="setting-menu-icon setting-menu-mask-icon secret-key-storage-icon"
                        aria-hidden="true"
                    ></span>
                    <span id="secret-key-storage-label" class="setting-label">
                        {$_("settingsDialog.secret_key_storage")}
                    </span>
                </div>
                <span class="setting-description secret-key-storage-status">
                    {$_(`settingsDialog.secret_key_status_${status.storage}`)}
                </span>
                {#if hasPasskey}
                    <span class="setting-description secret-key-passkey-status">
                        {$_("settingsDialog.secret_key_status_passkey_also")}
                    </span>
                {/if}
            </div>
        </div>

        {#if changedKey}
            <p class="secret-key-storage-changed" role="status" tabindex="-1" bind:this={changedMessage}>
                {$_(changedKey)}
            </p>
        {/if}

        {#snippet actionForm()}
            {#if selected}
                <form id="secret-key-storage-form" class="secret-key-storage-form" novalidate onsubmit={handleSubmit}>
                    {#if hintKey}
                        <p class="setting-description secret-key-storage-hint">{$_(hintKey)}</p>
                    {/if}
                    {#if needsSecretKey}
                        <div class="secret-key-field">
                            <label for="secretKeyNsec">{$_("unlockDialog.secret_key_label")}</label>
                            <SecretField
                                filled={secretKeyInput.length > 0}
                                clearLabel={$_("common.clearField", { values: { field: $_("unlockDialog.secret_key_label") } })}
                                onClear={() => {
                                    secretKeyInput = "";
                                    errorMessage = "";
                                }}
                                showLabel={$_("unlockDialog.show_secret_key")}
                                bind:shown={showSecretKey}
                                disabled={isSaving}
                            >
                                <input
                                    id="secretKeyNsec"
                                    name="secretKey"
                                    type={showSecretKey ? "text" : "password"}
                                    autocomplete="off"
                                    autocapitalize="none"
                                    autocorrect="off"
                                    spellcheck={false}
                                    disabled={isSaving}
                                    bind:value={secretKeyInput}
                                    oninputcapture={(event) => keepSecretKey(event, secretKeyInput)}
                                    onchange={(event) => keepSecretKey(event, secretKeyInput)}
                                    oninput={() => (errorMessage = "")}
                                />
                            </SecretField>
                        </div>
                    {/if}
                    {#if needsPassword}
                        <!-- Lets password managers keep one password per account. -->
                        <input
                            class="visually-hidden-username"
                            type="text"
                            name="username"
                            autocomplete="username"
                            value={npub}
                            readonly
                            tabindex="-1"
                            aria-hidden="true"
                        />
                    {/if}
                    {#if needsCurrentPassword}
                        <div class="secret-key-field">
                            <label for="secretKeyCurrentPassword">{$_("settingsDialog.secret_key_current_password")}</label>
                            <SecretField
                                filled={currentPassword.length > 0}
                                clearLabel={$_("common.clearField", { values: { field: $_("settingsDialog.secret_key_current_password") } })}
                                onClear={() => {
                                    currentPassword = "";
                                    replacedPassword = "";
                                    errorMessage = "";
                                }}
                                showLabel={$_("loginDialog.show_password")}
                                bind:shown={showPassword}
                                disabled={isSaving}
                            >
                                <input
                                    id="secretKeyCurrentPassword"
                                    type={showPassword ? "text" : "password"}
                                    autocomplete="current-password"
                                    autocapitalize="none"
                                    autocorrect="off"
                                    spellcheck={false}
                                    disabled={isSaving}
                                    bind:value={currentPassword}
                                    oninputcapture={noteCurrentPassword}
                                    oninput={() => (errorMessage = "")}
                                />
                            </SecretField>
                        </div>
                    {/if}
                    {#if isExport && status.storage === "encrypted"}
                        <label class="secret-key-export-option">
                            <input
                                type="checkbox"
                                class="secret-key-export-other-password"
                                disabled={isSaving}
                                bind:checked={exportWithOtherPassword}
                                onchange={() => {
                                    password = "";
                                    passwordConfirm = "";
                                    errorMessage = "";
                                }}
                            />
                            {$_("settingsDialog.secret_key_export_other_password")}
                        </label>
                    {/if}
                    {#if needsNewPassword}
                        {#if isExport}
                            <p class="setting-description">{$_("settingsDialog.secret_key_export_password_warning")}</p>
                        {/if}
                        <div class="secret-key-field">
                            <label for="secretKeyNewPassword">{$_("settingsDialog.secret_key_new_password")}</label>
                            <SecretField
                                filled={password.length > 0}
                                clearLabel={$_("common.clearField", { values: { field: $_("settingsDialog.secret_key_new_password") } })}
                                onClear={() => {
                                    password = "";
                                    errorMessage = "";
                                }}
                                showLabel={$_("loginDialog.show_password")}
                                bind:shown={showPassword}
                                disabled={isSaving}
                            >
                                <input
                                    id="secretKeyNewPassword"
                                    type={showPassword ? "text" : "password"}
                                    autocomplete="new-password"
                                    autocapitalize="none"
                                    autocorrect="off"
                                    spellcheck={false}
                                    disabled={isSaving}
                                    bind:value={password}
                                    oninputcapture={(event) => {
                                        restoreCurrentPassword(event);
                                        keepPassword(event, password);
                                    }}
                                    onchange={(event) => keepPassword(event, password)}
                                    oninput={() => (errorMessage = "")}
                                />
                            </SecretField>
                        </div>
                        <div class="secret-key-field">
                            <label for="secretKeyNewPasswordConfirm">{$_("settingsDialog.secret_key_new_password_confirm")}</label>
                            <SecretField
                                filled={passwordConfirm.length > 0}
                                clearLabel={$_("common.clearField", { values: { field: $_("settingsDialog.secret_key_new_password_confirm") } })}
                                onClear={() => {
                                    passwordConfirm = "";
                                    errorMessage = "";
                                }}
                                showLabel={$_("loginDialog.show_password")}
                                bind:shown={showPassword}
                                disabled={isSaving}
                            >
                                <input
                                    id="secretKeyNewPasswordConfirm"
                                    type={showPassword ? "text" : "password"}
                                    autocomplete="new-password"
                                    autocapitalize="none"
                                    autocorrect="off"
                                    spellcheck={false}
                                    disabled={isSaving}
                                    bind:value={passwordConfirm}
                                    oninputcapture={(event) => keepPassword(event, passwordConfirm)}
                                    onchange={(event) => keepPassword(event, passwordConfirm)}
                                    oninput={() => (errorMessage = "")}
                                />
                            </SecretField>
                        </div>
                    {/if}

                    {#if errorMessage}
                        <p class="form-error secret-key-storage-error" role="alert">{errorMessage}</p>
                    {/if}

                    <div class="secret-key-storage-buttons">
                        <Button
                            variant="default"
                            shape="rounded"
                            className="secret-key-cancel"
                            disabled={isSaving}
                            onClick={closeForm}
                        >
                            {$_("common.cancel")}
                        </Button>
                        <Button
                            variant={action && DANGER_ACTIONS.has(action) ? "danger" : "primary"}
                            shape="rounded"
                            type="submit"
                            className="secret-key-apply {isSaving ? 'loading' : ''}"
                            disabled={isSaving}
                        >
                            {#if isSaving}
                                <LoadingPlaceholder showLoader={true} />
                            {:else}
                                {$_(selected.labelKey)}
                            {/if}
                        </Button>
                    </div>
                </form>
            {/if}
        {/snippet}

        {#snippet actionRow(item: Action)}
            <li class="secret-key-action-item" class:expanded={action === item}>
                <button
                    bind:this={rowButtons[item]}
                    type="button"
                    class="secret-key-action secret-key-action-{item}"
                    class:danger={DANGER_ACTIONS.has(item)}
                    aria-expanded={action === item}
                    aria-controls={action === item ? "secret-key-storage-form" : undefined}
                    disabled={isSaving}
                    onclick={() => selectAction(action === item ? null : item)}
                >
                    <span class="secret-key-action-label">{$_(ACTIONS[item].labelKey)}</span>
                    <span class="secret-key-action-chevron setting-menu-mask-icon" aria-hidden="true"></span>
                </button>
                {#if action === item}
                    {@render actionForm()}
                {/if}
            </li>
        {/snippet}

        {#if !status.available}
            <p class="setting-description">{$_("settingsDialog.secret_key_unavailable")}</p>
        {:else if passkeyChecked}
            {#if storageActions.length > 0}
                <div class="secret-key-group">
                    <span id="secret-key-change-heading" class="secret-key-group-title">
                        {$_("settingsDialog.secret_key_change_heading")}
                    </span>
                    <ul class="secret-key-action-list" aria-labelledby="secret-key-change-heading">
                        {#each storageActions as item (item)}
                            {@render actionRow(item)}
                        {/each}
                    </ul>
                </div>
            {/if}
            {#if actions.includes("export")}
                <div class="secret-key-group">
                    <span id="secret-key-backup-heading" class="secret-key-group-title">
                        {$_("settingsDialog.secret_key_backup_heading")}
                    </span>
                    {#if exportedNcryptsec}
                        <div
                            class="secret-key-export-result"
                            role="group"
                            aria-labelledby="secret-key-exported-label"
                            tabindex="-1"
                            bind:this={exportResult}
                        >
                            <span id="secret-key-exported-label" class="setting-label">
                                {$_("settingsDialog.secret_key_exported")}
                            </span>
                            <p
                                class="secret-key-exported-value"
                                class:hidden-value={!showExported}
                            >
                                {showExported ? exportedNcryptsec : $_("settingsDialog.secret_key_exported_hidden")}
                            </p>
                            <p class="setting-description">{$_("settingsDialog.secret_key_export_password_warning")}</p>
                            <div class="secret-key-storage-buttons">
                                <Button
                                    variant="default"
                                    shape="rounded"
                                    className="secret-key-export-toggle"
                                    aria-pressed={showExported}
                                    onClick={() => (showExported = !showExported)}
                                >
                                    {$_(showExported ? "settingsDialog.secret_key_export_hide" : "settingsDialog.secret_key_export_show")}
                                </Button>
                                <Button
                                    variant="default"
                                    shape="rounded"
                                    className="secret-key-export-copy"
                                    onClick={() => void copyExported()}
                                >
                                    {$_("settingsDialog.secret_key_export_copy")}
                                </Button>
                                <Button
                                    variant="default"
                                    shape="rounded"
                                    className="secret-key-export-close"
                                    onClick={closeExported}
                                >
                                    {$_("settingsDialog.secret_key_export_close")}
                                </Button>
                            </div>
                            {#if copyMessageKey}
                                <p class="secret-key-export-copy-status" role="status">{$_(copyMessageKey)}</p>
                            {/if}
                        </div>
                    {/if}
                    <ul class="secret-key-action-list" aria-labelledby="secret-key-backup-heading">
                        {@render actionRow("export")}
                    </ul>
                </div>
            {/if}
        {/if}
    </div>
{/if}

<style>
    .secret-key-storage-section {
        gap: 10px;
    }

    .secret-key-storage-icon {
        mask-image: url("/icons/key_vertical_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
    }

    .setting-label-group {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
        margin-block: auto;
    }

    .setting-description {
        margin: 0;
        color: var(--text-muted);
        font-size: 0.875rem;
        line-height: 1.4;
        overflow-wrap: anywhere;
    }

    .secret-key-storage-changed {
        margin: 0;
        font-size: 0.875rem;
    }

    .secret-key-storage-changed:focus,
    .secret-key-export-result:focus {
        outline: none;
    }

    .secret-key-storage-buttons {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }

    .secret-key-group {
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
        margin-top: 4px;
    }

    .secret-key-group-title {
        color: var(--text-muted);
        font-size: 0.8125rem;
        font-weight: 600;
        line-height: 1.4;
    }

    .secret-key-action-list {
        margin: 0;
        padding: 0;
        list-style: none;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        overflow: hidden;
    }

    .secret-key-action-item + .secret-key-action-item {
        border-top: 1px solid var(--border);
    }

    .secret-key-action {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        width: 100%;
        min-height: 44px;
        padding: 10px 12px;
        border: 0;
        background: transparent;
        color: var(--text);
        font: inherit;
        text-align: left;
        cursor: pointer;
    }

    .secret-key-action:hover:not(:disabled) {
        background: var(--btn-hover-bg);
    }

    .secret-key-action:focus-visible {
        outline: 2px solid var(--accent-color);
        outline-offset: -2px;
    }

    .secret-key-action:disabled {
        cursor: default;
        opacity: 0.6;
    }

    .secret-key-action.danger {
        color: var(--danger);
    }

    .secret-key-action-label {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .expanded > .secret-key-action {
        font-weight: 600;
    }

    .secret-key-action-chevron {
        width: 20px;
        height: 20px;
        flex: 0 0 20px;
        mask-image: url("/icons/keyboard_arrow_down_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        transition: transform 0.15s ease;
    }

    .expanded .secret-key-action-chevron {
        transform: rotate(180deg);
    }

    @media (prefers-reduced-motion: reduce) {
        .secret-key-action-chevron {
            transition: none;
        }
    }

    .secret-key-storage-buttons {
        justify-content: flex-end;
    }

    /* Button pads only some variants (not "danger"), and caps "default" at
       100px: give every button here room for its label. */
    .secret-key-storage-buttons :global(button) {
        flex: 0 1 auto;
        min-width: 0;
        max-width: 100%;
        padding: 8px 16px;
        overflow-wrap: anywhere;
    }

    .secret-key-storage-form {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        padding: 2px 12px 12px;
    }

    .secret-key-field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
    }

    .secret-key-field input {
        width: 100%;
        min-width: 0;
        min-height: 44px;
        box-sizing: border-box;
        padding: 8px 10px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--dialog-bg);
        color: var(--text);
        font: inherit;
    }

    .secret-key-export-option {
        display: flex;
        align-items: center;
        gap: 6px;
    }

    .secret-key-export-result {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
        padding: 10px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
    }

    .secret-key-exported-value {
        margin: 0;
        font-family: monospace;
        font-size: 0.875rem;
        line-height: 1.4;
        overflow-wrap: anywhere;
        user-select: all;
    }

    .secret-key-exported-value.hidden-value {
        color: var(--text-muted);
        font-family: inherit;
        user-select: none;
    }

    .secret-key-export-copy-status {
        margin: 0;
        font-size: 0.875rem;
    }

    .visually-hidden-username {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        opacity: 0;
        pointer-events: none;
    }

    .form-error {
        margin: 0;
        color: var(--danger);
        font-size: 0.875rem;
        line-height: 1.4;
        overflow-wrap: anywhere;
    }
</style>
