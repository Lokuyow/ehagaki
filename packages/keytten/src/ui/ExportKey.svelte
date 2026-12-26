<svelte:options css="injected" />

<script lang="ts">
    import { onDestroy } from "svelte";
    import { npubEncode } from "nostr-tools/nip19";
    import { isNip49PasswordLongEnough, NIP49_MIN_PASSWORD_LENGTH } from "keytten-core/nip49";
    import { exportErrorMessage, format, type Messages } from "../i18n";
    import type { KeyExport } from "../keyExport";
    import { afterPaint } from "./afterPaint";
    import { focusFirst } from "./focusFirst";
    import KeyText from "./KeyText.svelte";
    import { CurrentPasswordGuard, isNsecInput, isPasswordInput, keepValue } from "./nsecInput";
    import SecretBox from "./SecretBox.svelte";

    interface Props {
        messages: Messages;
        pubkey: string;
        keyExport: KeyExport;
        /** The user is done with what was written out. */
        onDone: () => void;
    }

    let { messages, pubkey, keyExport, onDone }: Props = $props();

    type Kind = "ncryptsec" | "nsec";

    /** How the key is saved, as far as the form knows. */
    let mode = $state(readMode());
    let chosen = $state<Kind>("ncryptsec");
    let nsec = $state("");
    let currentPassword = $state("");
    /** An encrypted key is written out as saved, unless it gets another password. */
    let withOtherPassword = $state(false);
    let password = $state("");
    let passwordConfirm = $state("");
    let showSecret = $state(false);
    let showPassword = $state(false);
    let error = $state<string | null>(null);
    let busy = $state(false);
    /** What was written out. It is kept nowhere else, and only while it is offered here. */
    let exported = $state.raw<{ kind: Kind; key: string } | null>(null);
    const guard = new CurrentPasswordGuard();
    let left = false;
    onDestroy(() => {
        left = true;
        clear();
        exported = null;
    });

    let npub = $derived(npubEncode(pubkey));
    let needsNsec = $derived(mode === "none");
    /** Not for a key that is not saved: the user would have to type it first. */
    let offersNsec = $derived(mode !== "none" && mode !== "unavailable");
    let kind = $derived<Kind>(offersNsec ? chosen : "ncryptsec");
    let needsCurrent = $derived(mode === "encrypted");
    let needsNew = $derived(kind === "ncryptsec" && (!needsCurrent || withOtherPassword));
    let hint = $derived((kind === "nsec" ? {
        encrypted: messages.exportNsecHintEncrypted,
        passkey: messages.exportNsecHintPasskey,
        plain: messages.exportNsecHintPlain,
        none: "",
        unavailable: "",
    } : {
        encrypted: messages.exportHintEncrypted,
        passkey: messages.exportHintPasskey,
        none: messages.exportHintNone,
        plain: messages.exportHintPlain,
        unavailable: messages.exportHintPlain,
    })[mode]);

    function readMode(): KeyExport["mode"] {
        return keyExport.mode;
    }

    function choose(next: Kind): void {
        clear();
        error = null;
        chosen = next;
    }

    function clear(): void {
        nsec = currentPassword = password = passwordConfirm = "";
        withOtherPassword = showSecret = showPassword = false;
        guard.reset();
    }

    /** The first problem with what was typed, before anything is asked or encrypted. */
    function findProblem(): string | null {
        if (needsNsec && !nsec.trim()) return "nsec_required";
        if (needsCurrent && !currentPassword) return "password_required";
        if (!needsNew) return null;
        if (!password.trim()) return "password_required";
        if (!isNip49PasswordLongEnough(password)) return "password_too_short";
        return password === passwordConfirm ? null : "password_mismatch";
    }

    const keepNsec = (event: Event) => keepValue(event, nsec, isNsecInput);
    const keepPassword = (event: Event) => keepValue(event, password, isPasswordInput);
    const keepPasswordConfirm = (event: Event) => keepValue(event, passwordConfirm, isPasswordInput);
    const keepCurrent = (event: Event) => keepValue(event, currentPassword, isPasswordInput);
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
        // Saved in another way since, as in another tab: that needs something else from the user.
        if (readMode() !== mode) {
            clear();
            error = null;
            mode = readMode();
            return;
        }
        error = findProblem();
        if (error) return;
        busy = true;
        try {
            // Encrypting blocks the page for a moment; a passkey prompt must follow the click at once.
            if (mode !== "passkey") await afterPaint();
            // Closed or left in the meantime: nothing may start any more.
            if (left) return;
            const current = needsCurrent ? { currentPassword } : {};
            const result = kind === "nsec"
                ? await keyExport.runNsec(current)
                : await keyExport.run({ ...current, ...(needsNsec ? { nsec } : {}), ...(needsNew ? { password } : {}) });
            if (left) return;
            if (result.ok) {
                clear();
                exported = "nsec" in result ? { kind: "nsec", key: result.nsec } : { kind: "ncryptsec", key: result.ncryptsec };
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

{#if exported}
    <p>{messages.exportDone}</p>
    {#if exported.kind === "nsec"}
        <p class="danger">{messages.exportNsecWarning}</p>
        <div data-exported-key="nsec">
            <KeyText {messages} value={exported.key} showLabel={messages.showNewKey} copyLabel={messages.copyNewKey} />
        </div>
    {:else}
        <div data-exported-key="ncryptsec">
            <KeyText {messages} value={exported.key} showLabel={messages.showExported} copyLabel={messages.copyExported} />
        </div>
        <p class="soft">{messages.exportWarning}</p>
    {/if}
    <button class="primary" type="button" data-export-done onclick={onDone}>{messages.exportClose}</button>
{:else}
    <form class="form" novalidate onsubmit={submit}>
        {#if offersNsec}
            <fieldset class="choices" disabled={busy}>
                <legend>{messages.exportFormat}</legend>
                {#each [["ncryptsec", messages.exportAsNcryptsec], ["nsec", messages.exportAsNsec]] as const as [value, label] (value)}
                    <label class="choice">
                        <input
                            type="radio"
                            name="kind"
                            {value}
                            checked={chosen === value}
                            onchange={() => choose(value)}
                            {@attach value === "ncryptsec" && focusFirst}
                        />
                        <span>{label}</span>
                    </label>
                {/each}
            </fieldset>
        {/if}
        <p>{hint}</p>

        {#if needsNsec}
            <div class="field">
                <label for="export-nsec">{messages.nsecTitle}</label>
                <SecretBox label={messages.showSecret} shown={showSecret} onToggle={() => { showSecret = !showSecret; }}>
                    <!-- `capture` puts the check ahead of `bind:value`. -->
                    <input
                        id="export-nsec"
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
                        {@attach focusFirst}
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
            {#if kind === "ncryptsec"}
                <label class="choice">
                    <input
                        type="checkbox"
                        name="other-password"
                        disabled={busy}
                        bind:checked={withOtherPassword}
                        onchange={() => { password = passwordConfirm = ""; error = null; }}
                    />
                    <span>{messages.exportOtherPassword}</span>
                </label>
            {/if}
        {/if}

        {#if needsNew}
            <!-- Both are shown at once, to compare them. -->
            <div class="field">
                <label for="new-password">{format(messages.exportNewPassword, { min: NIP49_MIN_PASSWORD_LENGTH })}</label>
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
        {#if kind === "nsec"}
            <p class="danger">{messages.exportNsecWarning}</p>
        {:else}
            <p class="soft">{messages.exportWarning}</p>
        {/if}

        <p class="error" id="error" role="alert">{error ? exportErrorMessage(messages, error) : ""}</p>

        <button class="primary" type="submit" disabled={busy} aria-busy={busy}>
            {busy ? messages.working : messages.exportSubmit}
        </button>
    </form>
{/if}

<style>
    .soft {
        color: var(--text-soft);
        font-size: 0.875rem;
    }

    .danger {
        padding: 8px 12px;
        font-size: 0.875rem;
        background: var(--surface-raised);
        border-inline-start: 3px solid var(--danger);
    }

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
