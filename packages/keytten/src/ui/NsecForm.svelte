<svelte:options css="injected" />

<script lang="ts">
    import { onDestroy } from "svelte";
    import type { LoginResult, LoginSession } from "keytten-core/loginSession";
    import { isNip49PasswordLongEnough, NIP49_MIN_PASSWORD_LENGTH } from "keytten-core/nip49";
    import type { SecretKeyStorageMode } from "keytten-core/storedSecretKey";
    import { errorMessage, format, type Messages } from "../i18n";
    import { afterPaint } from "./afterPaint";
    import { focusFirst } from "./focusFirst";
    import Icon from "./Icon.svelte";
    import { isNsecInput, isPasswordInput } from "./nsecInput";

    interface Props {
        core: LoginSession;
        messages: Messages;
        passkeySupported: boolean;
        allowPlainStorage: boolean;
        onFinish: (result: LoginResult) => void;
    }

    let { core, messages, passkeySupported, allowPlainStorage, onFinish }: Props = $props();

    let nsec = $state("");
    let password = $state("");
    let passwordConfirm = $state("");
    let showSecret = $state(false);
    /** Apart from the key: looking at the password must not show the key too. */
    let showPassword = $state(false);
    let chosen = $state<SecretKeyStorageMode | null>(null);
    let error = $state<string | null>(null);
    let busy = $state(false);
    let left = false;
    onDestroy(() => { left = true; });

    let storage = $derived(chosen ?? (passkeySupported ? "passkey" : "encrypted"));
    let choices = $derived([
        ...(passkeySupported
            ? [{ mode: "passkey" as const, label: messages.storagePasskey, hint: messages.storagePasskeyHint }]
            : []),
        { mode: "encrypted" as const, label: messages.storageEncrypted, hint: messages.storageEncryptedHint },
        { mode: "none" as const, label: messages.storageNone, hint: messages.storageNoneHint },
        ...(allowPlainStorage
            ? [{ mode: "plain" as const, label: messages.storagePlain, hint: messages.storagePlainHint }]
            : []),
    ]);
    let nsecError = $derived(error === "nsec_required" || error === "invalid_nsec" || error === "ncryptsec_unsupported");

    /** The first problem with what was typed, before anything is saved. */
    function findProblem(): string | null {
        const key = nsec.trim();
        if (!key) return "nsec_required";
        if (/^ncryptsec1/i.test(key)) return "ncryptsec_unsupported";
        if (storage !== "encrypted") return null;
        if (!password) return "password_required";
        if (!isNip49PasswordLongEnough(password)) return "password_too_short";
        return password === passwordConfirm ? null : "password_mismatch";
    }

    /** Puts the current value back when a password manager filled in what belongs in another field. */
    function keep(event: Event, current: string, accepts: typeof isNsecInput): void {
        const field = event.currentTarget as HTMLInputElement;
        if (field.value !== current && !accepts(field.value, event)) field.value = current;
    }
    const keepNsec = (event: Event) => keep(event, nsec, isNsecInput);
    const keepPassword = (event: Event) => keep(event, password, isPasswordInput);
    const keepPasswordConfirm = (event: Event) => keep(event, passwordConfirm, isPasswordInput);

    function clearField(event: MouseEvent, empty: () => void): void {
        const field = (event.currentTarget as HTMLElement).parentElement!.querySelector("input")!;
        empty();
        error = null;
        // The button goes away with the text.
        field.focus();
    }

    const togglePassword = () => { showPassword = !showPassword; };

    async function submit(event: SubmitEvent): Promise<void> {
        event.preventDefault();
        if (busy) return;
        error = findProblem();
        if (error) return;
        busy = true;
        try {
            // Encrypting blocks the page for a moment; a passkey prompt must follow the click at once.
            if (storage === "encrypted") await afterPaint();
            // Closed or left in the meantime: nothing may start any more.
            if (left) return;
            const result = await core.loginWithNsec(nsec, storage, storage === "encrypted" ? password : "");
            if (result.ok) {
                nsec = password = passwordConfirm = "";
                onFinish(result);
            } else if (result.error !== "cancelled") {
                error = result.error;
            }
        } catch {
            error = "unknown";
        } finally {
            busy = false;
        }
    }
</script>

<!-- Beside the input of a `.secret`. -->
{#snippet buttons(filled: boolean, clearLabel: string, empty: () => void, shown: boolean, showLabel: string, toggle: () => void)}
    {#if filled && !busy}
        <button class="icon-button clear" type="button" aria-label={clearLabel} onclick={(event) => clearField(event, empty)}>
            <Icon name="clear" />
        </button>
    {/if}
    <button class="icon-button" type="button" aria-label={showLabel} aria-pressed={shown} onclick={toggle}>
        <Icon name={shown ? "eyeOff" : "eye"} />
    </button>
{/snippet}

<form class="form" novalidate onsubmit={submit}>
    <div class="field secret">
        <!-- The dialog's title says what goes in here. `capture` puts the check ahead of `bind:value`. -->
        <input
            name="nsec"
            type={showSecret ? "text" : "password"}
            placeholder="nsec1…"
            bind:value={nsec}
            oninputcapture={keepNsec}
            onchange={keepNsec}
            autocomplete="off"
            autocapitalize="none"
            autocorrect="off"
            spellcheck="false"
            aria-labelledby="title"
            aria-invalid={nsecError}
            aria-describedby={error ? "error" : undefined}
            readonly={busy}
            {@attach focusFirst}
        />
        {@render buttons(!!nsec, messages.clearSecret, () => { nsec = ""; }, showSecret, messages.showSecret, () => { showSecret = !showSecret; })}
    </div>

    <fieldset disabled={busy}>
        <legend>{messages.storageLabel}</legend>
        {#each choices as choice (choice.mode)}
            <label class="choice">
                <input
                    type="radio"
                    name="storage"
                    value={choice.mode}
                    checked={storage === choice.mode}
                    onchange={() => { chosen = choice.mode; }}
                />
                <span>
                    {choice.label}
                    {#if storage === choice.mode}
                        <small>{choice.hint}</small>
                    {/if}
                </span>
            </label>
        {/each}
    </fieldset>

    {#if storage === "encrypted"}
        <!-- Both are shown at once, to compare them. -->
        <div class="field">
            <label for="new-password">{format(messages.passwordNew, { min: NIP49_MIN_PASSWORD_LENGTH })}</label>
            <div class="secret">
                <input
                    id="new-password"
                    name="new-password"
                    type={showPassword ? "text" : "password"}
                    bind:value={password}
                    oninputcapture={keepPassword}
                    onchange={keepPassword}
                    autocomplete="new-password"
                    autocapitalize="none"
                    autocorrect="off"
                    spellcheck="false"
                    readonly={busy}
                />
                {@render buttons(!!password, messages.clearPassword, () => { password = ""; }, showPassword, messages.showPassword, togglePassword)}
            </div>
        </div>
        <div class="field">
            <label for="confirm-password">{messages.passwordConfirm}</label>
            <div class="secret">
                <input
                    id="confirm-password"
                    name="confirm-password"
                    type={showPassword ? "text" : "password"}
                    bind:value={passwordConfirm}
                    oninputcapture={keepPasswordConfirm}
                    onchange={keepPasswordConfirm}
                    autocomplete="new-password"
                    autocapitalize="none"
                    autocorrect="off"
                    spellcheck="false"
                    readonly={busy}
                />
                {@render buttons(!!passwordConfirm, messages.clearPasswordConfirm, () => { passwordConfirm = ""; }, showPassword, messages.showPassword, togglePassword)}
            </div>
        </div>
    {/if}

    <p class="error" id="error" role="alert">{error ? errorMessage(messages, error) : ""}</p>

    <button class="primary" type="submit" disabled={busy} aria-busy={busy}>
        {busy ? messages.working : messages.submit}
    </button>
</form>

<style>
    .secret {
        position: relative;
    }

    /* `.form` too, to win over the shared field and button styles. */
    .form .secret input {
        padding-inline-end: 88px;
    }

    /* Edge adds its own button to show a password. */
    .form .secret input::-ms-reveal {
        display: none;
    }

    .form .secret button {
        position: absolute;
        inset-block: 0;
        inset-inline-end: 0;
        /* Keeps the focus ring inside the field, off its border. */
        outline-offset: -5px;
    }

    .form .secret .clear {
        inset-inline-end: 40px;
        --icon-size: 20px;
    }

    @media (hover: hover) {
        /* A background would cover the field's border. */
        .form .secret button:hover {
            color: var(--text);
            background: none;
        }
    }

    fieldset {
        display: grid;
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
    }

    legend {
        padding: 0 0 4px;
        font-size: 0.875rem;
        font-weight: 600;
    }

    .choice {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 6px 0;
        cursor: pointer;
    }

    .choice input {
        flex: none;
        width: 18px;
        height: 18px;
        margin: 3px 0 0;
        accent-color: var(--accent);
    }

    small {
        display: block;
        color: var(--text-soft);
        font-size: 0.8125rem;
    }
</style>
