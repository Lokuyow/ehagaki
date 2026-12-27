<svelte:options css="injected" />

<script lang="ts">
    import { onDestroy } from "svelte";
    import { npubEncode } from "nostr-tools/nip19";
    import type { LoginSession } from "keytten-core/loginSession";
    import { isNip49PasswordLongEnough, NIP49_MIN_PASSWORD_LENGTH } from "keytten-core/nip49";
    import type { SecretKeyStorageMode } from "keytten-core/storedSecretKey";
    import { format, storageErrorMessage, type Messages } from "../i18n";
    import type { SavedKeyMode } from "../savedKeyMode";
    import { afterPaint } from "./afterPaint";
    import { focusFirst } from "./focusFirst";
    import { CurrentPasswordGuard, isNsecInput, isPasswordInput, keepValue } from "./nsecInput";
    import SecretBox from "./SecretBox.svelte";

    interface Props {
        core: LoginSession;
        messages: Messages;
        pubkey: string;
        passkeySupported: boolean;
        allowPlainStorage: boolean;
        savedKeyMode: (pubkey: string) => SavedKeyMode;
        /** The key is saved the new way. */
        onDone: () => void;
    }

    let { core, messages, pubkey, passkeySupported, allowPlainStorage, savedKeyMode, onDone }: Props = $props();

    /** How the key is saved, as far as the form knows. */
    let mode = $state(readMode());
    /** Asked for only when the key is not saved, so that there is nothing else to tell whose it is. */
    let nsec = $state("");
    let currentPassword = $state("");
    let password = $state("");
    let passwordConfirm = $state("");
    let showSecret = $state(false);
    /** Apart from the key: looking at the password must not show the key too. */
    let showPassword = $state(false);
    let error = $state<string | null>(null);
    let busy = $state(false);
    const guard = new CurrentPasswordGuard();
    let left = false;
    onDestroy(() => {
        left = true;
        clear();
        // Nothing is saved behind the user's back. Not for a session that has taken its place.
        if (busy && core.session.value.pubkey === pubkey) core.cancelLogin();
    });

    let npub = $derived(npubEncode(pubkey));
    let choices = $derived([
        ...(passkeySupported && mode !== "passkey"
            ? [{ mode: "passkey" as const, label: messages.storagePasskey, hint: messages.storagePasskeyHint }]
            : []),
        {
            mode: "encrypted" as const,
            label: mode === "encrypted" ? messages.storageOtherPassword : messages.storageEncrypted,
            hint: messages.storageEncryptedHint,
        },
        ...(mode !== "none"
            ? [{ mode: "none" as const, label: messages.storageNone, hint: messages.logoutKeyNotice }]
            : []),
        ...(allowPlainStorage && mode !== "plain"
            ? [{ mode: "plain" as const, label: messages.storagePlain, hint: messages.storagePlainHint }]
            : []),
    ]);
    /** Stays when a passkey turns out to be possible: the user may be typing a password by then. */
    let storage = $state<SecretKeyStorageMode>(readFirstChoice());
    let needsCurrent = $derived(mode === "encrypted");
    let needsKey = $derived(mode === "none");
    let needsNew = $derived(storage === "encrypted");

    function readFirstChoice(): SecretKeyStorageMode {
        return choices[0]!.mode;
    }

    function readMode(): SavedKeyMode {
        return savedKeyMode(pubkey);
    }

    /** Saved in another way since, as in another tab: that needs something else from the user. */
    function followOtherTab(): boolean {
        const now = readMode();
        if (now === mode) return false;
        clear();
        mode = now;
        if (!choices.some((choice) => choice.mode === storage)) storage = readFirstChoice();
        return true;
    }

    function clear(): void {
        nsec = currentPassword = password = passwordConfirm = "";
        showSecret = showPassword = false;
        guard.reset();
    }

    function choose(next: SecretKeyStorageMode): void {
        storage = next;
        error = null;
        // A password never waits behind a choice that does not show it.
        if (next !== "encrypted") password = passwordConfirm = "";
    }

    /** The first problem with what was typed, before anything is asked or saved. */
    function findProblem(): string | null {
        if (needsKey && !nsec.trim()) return "nsec_required";
        if (needsCurrent && !currentPassword) return "password_required";
        if (!needsNew) return null;
        if (!password.trim()) return "password_required";
        if (!isNip49PasswordLongEnough(password)) return "password_too_short";
        return password === passwordConfirm ? null : "password_mismatch";
    }

    // On `input` with `capture`, which puts the check ahead of `bind:value`.
    const keepNsec = (event: Event) => keepValue(event, nsec, isNsecInput);
    const keepCurrent = (event: Event) => keepValue(event, currentPassword, isPasswordInput);
    const keepPassword = (event: Event) => keepValue(event, password, isPasswordInput);
    const keepPasswordConfirm = (event: Event) => keepValue(event, passwordConfirm, isPasswordInput);
    const togglePassword = () => { showPassword = !showPassword; };

    function onCurrentPassword(event: Event): void {
        keepCurrent(event);
        guard.noteCurrent(event, currentPassword, password);
    }

    function onNewPassword(event: Event): void {
        currentPassword = guard.afterNext(event, currentPassword);
        keepPassword(event);
    }

    async function submit(event: SubmitEvent): Promise<void> {
        event.preventDefault();
        if (busy) return;
        error = followOtherTab() ? "changed_elsewhere" : findProblem();
        if (error) return;
        busy = true;
        try {
            // Encrypting and opening a key block the page for a moment; a passkey prompt must follow the click at once.
            if (needsCurrent || (needsNew && mode !== "passkey")) await afterPaint();
            // Closed or left in the meantime: nothing may start any more.
            if (left) return;
            const result = await core.changeSecretKeyStorage(storage, {
                ...(needsKey ? { nsec } : {}),
                ...(needsCurrent ? { currentPassword } : {}),
                ...(needsNew ? { password } : {}),
            });
            if (left) return;
            if (result.ok) {
                clear();
                onDone();
            } else if (result.error !== "cancelled") {
                error = result.error;
                followOtherTab();
            }
        } catch {
            error = "unknown";
        } finally {
            busy = false;
        }
    }
</script>

<form class="form" novalidate onsubmit={submit}>
    <fieldset class="choices" disabled={busy}>
        <legend>{messages.storageLabel}</legend>
        {#each choices as choice (choice.mode)}
            <label class="choice">
                <input
                    type="radio"
                    name="storage"
                    value={choice.mode}
                    checked={storage === choice.mode}
                    onchange={() => choose(choice.mode)}
                    {@attach storage === choice.mode && focusFirst}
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

    {#if needsKey}
        <div class="field">
            <label for="current-key">{messages.storageCurrentKey}</label>
            <SecretBox label={messages.showSecret} shown={showSecret} onToggle={() => { showSecret = !showSecret; }}>
                <input
                    id="current-key"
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
                    aria-describedby={error ? "error" : undefined}
                    readonly={busy}
                />
            </SecretBox>
        </div>
    {/if}

    {#if needsCurrent || needsNew}
        <!-- Tells a password manager which account the password belongs to. -->
        <input class="username" type="text" name="username" autocomplete="username" value={npub} readonly tabindex="-1" aria-hidden="true" />
    {/if}
    {#if needsCurrent}
        <div class="field">
            <label for="current-password">{messages.exportCurrentPassword}</label>
            <SecretBox label={messages.showPassword} shown={showPassword} onToggle={togglePassword}>
                <input
                    id="current-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    bind:value={currentPassword}
                    oninputcapture={onCurrentPassword}
                    onchange={keepCurrent}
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

    {#if needsNew}
        <!-- All are shown at once, to compare them. -->
        <div class="field">
            <label for="new-password">{format(messages.storageNewPassword, { min: NIP49_MIN_PASSWORD_LENGTH })}</label>
            <SecretBox label={messages.showPassword} shown={showPassword} onToggle={togglePassword}>
                <input
                    id="new-password"
                    name="new-password"
                    type={showPassword ? "text" : "password"}
                    bind:value={password}
                    oninputcapture={onNewPassword}
                    onchange={keepPassword}
                    autocomplete="new-password"
                    autocapitalize="none"
                    autocorrect="off"
                    spellcheck="false"
                    aria-describedby={error ? "error" : undefined}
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

    <p class="error" id="error" role="alert">{error ? storageErrorMessage(messages, error) : ""}</p>

    <button class="primary" type="submit" disabled={busy} aria-busy={busy}>
        {busy ? messages.working : messages.storageSubmit}
    </button>
</form>

<style>
    .username {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        border: 0;
        opacity: 0;
        pointer-events: none;
    }
</style>
