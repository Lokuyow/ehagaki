<svelte:options css="injected" />

<script lang="ts">
    import { onDestroy } from "svelte";
    import type { LoginResult, LoginSession } from "keytten-core/loginSession";
    import { isNcryptsec, isNip49PasswordLongEnough, NIP49_MIN_PASSWORD_LENGTH, readNcryptsecParams } from "keytten-core/nip49";
    import type { SecretKeyStorageMode } from "keytten-core/storedSecretKey";
    import { errorMessage, format, type Messages } from "../i18n";
    import { afterPaint } from "./afterPaint";
    import { focusFirst } from "./focusFirst";
    import { isNsecInput, isPasswordInput, keepValue } from "./nsecInput";
    import SecretBox from "./SecretBox.svelte";

    interface Props {
        core: LoginSession;
        messages: Messages;
        passkeySupported: boolean;
        allowPlainStorage: boolean;
        /** A key made here, to be saved. The form then asks only where. */
        newKey?: string;
        /** The user is asked whether to leave: nothing is saved behind the question. */
        held?: boolean;
        onFinish: (result: LoginResult) => void;
    }

    let { core, messages, passkeySupported, allowPlainStorage, newKey, held = false, onFinish }: Props = $props();

    /** The key as typed: an nsec, or an ncryptsec, which needs its password. */
    let nsec = $state("");
    let ncryptsecPassword = $state("");
    let password = $state("");
    let passwordConfirm = $state("");
    let showSecret = $state(false);
    /** Apart from the key: looking at the password must not show the key too. */
    let showPassword = $state(false);
    let chosen = $state<SecretKeyStorageMode | null>(null);
    let error = $state<string | null>(null);
    let busy = $state(false);
    /** What is wrong with the ncryptsec that was typed. The same codes speak of the saved one in an unlock. */
    const NCRYPTSEC_ERRORS: Partial<Record<string, string>> = {
        "invalid-ncryptsec": "invalid_ncryptsec",
        "cost-too-high": "ncryptsec_too_costly",
    };
    let left = false;
    onDestroy(() => { left = true; });
    /** The user was asked whether to leave after the last submit, which that gave up. */
    let interrupted = false;
    $effect.pre(() => { if (held) interrupted = true; });

    let isEncrypted = $derived(newKey === undefined && isNcryptsec(nsec));
    // A password never outlives the key it was typed for, and starts hidden.
    $effect.pre(() => {
        if (!isEncrypted) ncryptsecPassword = "";
        showPassword = false;
    });

    let choices = $derived([
        ...(passkeySupported
            ? [{ mode: "passkey" as const, label: messages.storagePasskey, hint: messages.storagePasskeyHint }]
            : []),
        isEncrypted
            ? { mode: "encrypted" as const, label: messages.storageNcryptsec, hint: "" }
            : { mode: "encrypted" as const, label: messages.storageEncrypted, hint: messages.storageEncryptedHint },
        { mode: "none" as const, label: messages.storageNone, hint: messages.storageNoneHint },
        // Not for a key that the user keeps encrypted.
        ...(allowPlainStorage && !isEncrypted
            ? [{ mode: "plain" as const, label: messages.storagePlain, hint: messages.storagePlainHint }]
            : []),
    ]);
    let storage = $derived(
        choices.some(({ mode }) => mode === chosen) ? chosen! : passkeySupported && !isEncrypted ? "passkey" : "encrypted",
    );
    let needsNew = $derived(storage === "encrypted" && !isEncrypted);
    let nsecError = $derived(["nsec_required", "invalid_nsec", "invalid_ncryptsec", "ncryptsec_too_costly"].includes(error ?? ""));

    /** The first problem with what was typed, before anything is saved. */
    function findProblem(): string | null {
        const key = newKey ?? nsec.trim();
        if (!key) return "nsec_required";
        if (isEncrypted) return !readNcryptsecParams(key) ? "invalid_ncryptsec" : ncryptsecPassword ? null : "password_required";
        if (!needsNew) return null;
        if (!password.trim()) return "password_required";
        if (!isNip49PasswordLongEnough(password)) return "password_too_short";
        return password === passwordConfirm ? null : "password_mismatch";
    }

    const keepNsec = (event: Event) => keepValue(event, nsec, isNsecInput);
    const keepNcryptsecPassword = (event: Event) => keepValue(event, ncryptsecPassword, isPasswordInput);
    /** A passkey may turn out to be possible only now: the choice stays with the password that is being typed. */
    function keepChoice(): void {
        chosen ??= storage;
    }

    function keepPassword(event: Event): void {
        keepChoice();
        keepValue(event, password, isPasswordInput);
    }

    function keepPasswordConfirm(event: Event): void {
        keepChoice();
        keepValue(event, passwordConfirm, isPasswordInput);
    }

    const togglePassword = () => { showPassword = !showPassword; };

    async function submit(event: SubmitEvent): Promise<void> {
        event.preventDefault();
        if (busy) return;
        error = findProblem();
        if (error) return;
        busy = true;
        interrupted = false;
        try {
            // Encrypting and opening a key block the page for a moment; a passkey prompt must follow the click at once.
            if (needsNew || isEncrypted) await afterPaint();
            // Closed or left in the meantime, or asked about it: nothing may start any more.
            if (left || held || interrupted) return;
            const result = isEncrypted
                ? await core.loginWithNcryptsec(nsec, ncryptsecPassword, storage)
                : await core.loginWithNsec(newKey ?? nsec, storage, needsNew ? password : "");
            if (result.ok) {
                nsec = ncryptsecPassword = password = passwordConfirm = "";
                onFinish(result);
            } else if (result.error !== "cancelled") {
                error = NCRYPTSEC_ERRORS[result.error] ?? result.error;
            }
        } catch {
            error = "unknown";
        } finally {
            busy = false;
        }
    }
</script>

<form class="form" novalidate onsubmit={submit}>
    {#if newKey === undefined}
        <div class="field">
            <SecretBox label={messages.showSecret} shown={showSecret} onToggle={() => { showSecret = !showSecret; }}>
                <!-- The dialog's title says what goes in here. `capture` puts the check ahead of `bind:value`. -->
                <input
                    name="nsec"
                    type={showSecret ? "text" : "password"}
                    placeholder="nsec1… / ncryptsec1…"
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
            </SecretBox>
        </div>
    {/if}

    {#if isEncrypted}
        <div class="field">
            <label for="ncryptsec-password">{messages.ncryptsecPassword}</label>
            <SecretBox label={messages.showPassword} shown={showPassword} onToggle={togglePassword}>
                <input
                    id="ncryptsec-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    bind:value={ncryptsecPassword}
                    oninputcapture={keepNcryptsecPassword}
                    onchange={keepNcryptsecPassword}
                    autocomplete="current-password"
                    autocapitalize="none"
                    autocorrect="off"
                    spellcheck="false"
                    aria-describedby={error ? "error" : undefined}
                    readonly={busy}
                />
            </SecretBox>
        </div>
    {/if}

    <fieldset class="choices" disabled={busy}>
        <legend>{messages.storageLabel}</legend>
        {#each choices as choice (choice.mode)}
            <label class="choice">
                <input
                    type="radio"
                    name="storage"
                    value={choice.mode}
                    checked={storage === choice.mode}
                    onchange={() => { chosen = choice.mode; }}
                    {@attach newKey !== undefined && storage === choice.mode && focusFirst}
                />
                <span>
                    {choice.label}
                    {#if storage === choice.mode && choice.hint}
                        <small>{choice.hint}</small>
                    {/if}
                </span>
            </label>
        {/each}
    </fieldset>

    {#if needsNew}
        <!-- Both are shown at once, to compare them. -->
        <div class="field">
            <label for="new-password">{format(messages.passwordNew, { min: NIP49_MIN_PASSWORD_LENGTH })}</label>
            <SecretBox label={messages.showPassword} shown={showPassword} onToggle={togglePassword}>
                <input
                    id="new-password"
                    name="new-password"
                    type={showPassword ? "text" : "password"}
                    bind:value={password}
                    onfocus={keepChoice}
                    oninputcapture={keepPassword}
                    onchange={keepPassword}
                    autocomplete="new-password"
                    autocapitalize="none"
                    autocorrect="off"
                    spellcheck="false"
                    readonly={busy}
                />
            </SecretBox>
        </div>
        <div class="field">
            <label for="confirm-password">{messages.passwordConfirm}</label>
            <SecretBox label={messages.showPassword} shown={showPassword} onToggle={togglePassword}>
                <input
                    id="confirm-password"
                    name="confirm-password"
                    type={showPassword ? "text" : "password"}
                    bind:value={passwordConfirm}
                    onfocus={keepChoice}
                    oninputcapture={keepPasswordConfirm}
                    onchange={keepPasswordConfirm}
                    autocomplete="new-password"
                    autocapitalize="none"
                    autocorrect="off"
                    spellcheck="false"
                    readonly={busy}
                />
            </SecretBox>
        </div>
    {/if}

    <p class="error" id="error" role="alert">{error ? errorMessage(messages, error) : ""}</p>

    <button class="primary" type="submit" disabled={busy} aria-busy={busy}>
        {busy ? messages.working : newKey === undefined ? messages.submit : messages.createSubmit}
    </button>
</form>
