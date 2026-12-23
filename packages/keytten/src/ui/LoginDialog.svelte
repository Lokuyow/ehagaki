<svelte:options css="injected" />

<script lang="ts">
    import { onMount } from "svelte";
    import type { KeyttenMethod } from "../createKeytten";
    import { errorMessage, format } from "../i18n";
    import type { DialogProps, LockedAccount } from "./dialogTypes";
    import Icon from "./Icon.svelte";
    import MethodList from "./MethodList.svelte";
    import NsecForm from "./NsecForm.svelte";
    import UnlockForm from "./UnlockForm.svelte";

    let {
        appName, methods, messages, locale, theme, allowPlainStorage,
        ready, core, hasSavedKey, nip07, isPasskeySupported, onFinish,
    }: DialogProps = $props();

    let view = $state<"restoring" | "methods" | "nsec" | "unlock">("restoring");
    let locked = $state.raw<LockedAccount | null>(null);
    let nip07Available = $state(false);
    let passkeySupported = $state(false);
    let savedKeyAtRisk = $state(false);
    let running = $state<KeyttenMethod | null>(null);
    let error = $state<string | null>(null);

    let title = $derived(view === "unlock" ? messages.unlockTitle : view === "nsec" ? messages.nsecTitle : messages.title);

    onMount(() => {
        let mounted = true;
        nip07Available = nip07?.isAvailable() ?? false;
        // Some extensions appear only after the page has loaded.
        if (nip07 && !nip07Available) {
            void nip07.waitForExtension().then((found) => { if (mounted) nip07Available = found; });
        }
        const passkey = isPasskeySupported().catch(() => false);
        void Promise.all([ready.catch(() => null), passkey]).then(([waiting, supported]) => {
            if (!mounted) return;
            passkeySupported = supported;
            locked = waiting;
            savedKeyAtRisk = hasSavedKey();
            view = waiting ? "unlock" : "methods";
        });
        return () => { mounted = false; };
    });

    function show(dialog: HTMLDialogElement): void {
        dialog.showModal();
    }

    function cancel(): void {
        onFinish({ ok: false, error: "cancelled" });
    }

    function goBack(): void {
        error = null;
        // Leaving a form gives up what it was doing, such as a passkey prompt.
        core.cancelLogin();
        view = "methods";
    }

    async function select(method: KeyttenMethod): Promise<void> {
        error = null;
        if (method === "nsec") {
            view = "nsec";
            return;
        }
        running = method;
        try {
            const result = await core.loginWithNip07();
            if (result.ok) onFinish(result);
            else if (result.error !== "cancelled") error = result.error;
        } catch {
            error = "unknown";
        } finally {
            running = null;
        }
    }

    /** A click on the backdrop closes only the list, where nothing typed is lost. */
    function onBackdropClick(event: MouseEvent): void {
        if (event.target === event.currentTarget && view === "methods" && !running) cancel();
    }
</script>

<!-- The keyboard closes it with Escape, which fires `cancel` below. -->
<dialog
    {@attach show}
    class="theme-{theme}"
    lang={locale}
    aria-labelledby="title"
    onclick={onBackdropClick}
    oncancel={(event) => { event.preventDefault(); cancel(); }}
    onclose={cancel}
>
    <div class="panel">
        <header>
            {#if view === "nsec"}
                <button class="icon-button" type="button" aria-label={messages.back} onclick={goBack}>
                    <Icon name="back" />
                </button>
            {/if}
            <h1 id="title">{title}</h1>
            <button class="icon-button" type="button" aria-label={messages.close} onclick={cancel}>
                <Icon name="close" />
            </button>
        </header>

        {#if view === "restoring"}
            <p role="status">{messages.restoring}</p>
        {:else if view === "methods"}
            <p>{format(messages.intro, { app: appName })}</p>
            {#if savedKeyAtRisk}
                <p class="notice">{messages.savedKeyNotice}</p>
            {/if}
            <MethodList {methods} {messages} {nip07Available} {running} onSelect={select} />
            <p class="error" role="alert">{error ? errorMessage(messages, error) : ""}</p>
        {:else if view === "nsec"}
            <NsecForm {core} {messages} {passkeySupported} {allowPlainStorage} {onFinish} />
        {:else if locked}
            <UnlockForm {core} {messages} {locked} onUseAnotherMethod={goBack} {onFinish} />
        {/if}
    </div>
</dialog>

<style>
    dialog {
        --accent: var(--keytten-accent, #1f7a55);
        --on-accent: var(--keytten-on-accent, #fff);
        --accent-text: var(--keytten-accent-text, #1f7a55);
        --accent-soft: var(--keytten-accent-soft, #e2f4eb);
        --surface: var(--keytten-surface, #fff);
        --surface-raised: var(--keytten-surface-raised, #f5f7f6);
        --text: var(--keytten-text, #26302c);
        --text-soft: var(--keytten-text-soft, #5b6862);
        --line: var(--keytten-line, #ccd5d0);
        --danger: var(--keytten-danger, #b3261e);
        --radius: var(--keytten-radius, 4px);

        color-scheme: light;
        box-sizing: border-box;
        width: min(420px, calc(100vw - 24px));
        max-width: none;
        max-height: calc(100vh - 24px);
        max-height: calc(100dvh - 24px);
        margin: auto;
        padding: 0;
        overflow: auto;
        overscroll-behavior: contain;
        color: var(--text);
        font: 16px/1.5 var(--keytten-font, system-ui, sans-serif);
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: var(--radius);
    }

    dialog.theme-dark {
        --accent: var(--keytten-accent, #5cc998);
        --on-accent: var(--keytten-on-accent, #0e2219);
        --accent-text: var(--keytten-accent-text, #7ad9ae);
        --accent-soft: var(--keytten-accent-soft, #22382f);
        --surface: var(--keytten-surface, #1d2220);
        --surface-raised: var(--keytten-surface-raised, #272e2b);
        --text: var(--keytten-text, #e8eeeb);
        --text-soft: var(--keytten-text-soft, #a7b4ae);
        --line: var(--keytten-line, #46514c);
        --danger: var(--keytten-danger, #ffb4ab);
        color-scheme: dark;
    }

    @media (prefers-color-scheme: dark) {
        dialog.theme-auto {
            --accent: var(--keytten-accent, #5cc998);
            --on-accent: var(--keytten-on-accent, #0e2219);
            --accent-text: var(--keytten-accent-text, #7ad9ae);
            --accent-soft: var(--keytten-accent-soft, #22382f);
            --surface: var(--keytten-surface, #1d2220);
            --surface-raised: var(--keytten-surface-raised, #272e2b);
            --text: var(--keytten-text, #e8eeeb);
            --text-soft: var(--keytten-text-soft, #a7b4ae);
            --line: var(--keytten-line, #46514c);
            --danger: var(--keytten-danger, #ffb4ab);
            color-scheme: dark;
        }
    }

    dialog::backdrop {
        background: rgb(0 0 0 / 55%);
    }

    .panel {
        display: grid;
        gap: 14px;
        padding: 16px;
    }

    header {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    h1 {
        flex: 1;
        min-width: 0;
        margin: 0;
        font-size: 1.25rem;
        line-height: 1.3;
    }

    p {
        margin: 0;
    }

    .notice {
        padding: 8px 12px;
        font-size: 0.875rem;
        background: var(--surface-raised);
        border-inline-start: 3px solid var(--danger);
    }

    .icon-button {
        flex: none;
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        padding: 0;
        color: var(--text-soft);
        background: none;
        border: 0;
        border-radius: var(--radius);
        cursor: pointer;
    }

    .icon-button:last-child {
        margin-inline-end: -8px;
    }

    .icon-button:first-child {
        margin-inline-start: -8px;
    }

    /* Shared by the forms in this shadow root. */
    dialog :global(.form) {
        position: relative;
        display: grid;
        gap: 14px;
    }

    dialog :global(.field) {
        display: grid;
        gap: 4px;
        font-size: 0.875rem;
        font-weight: 600;
    }

    dialog :global(.field input) {
        box-sizing: border-box;
        width: 100%;
        min-height: 44px;
        padding: 8px 10px;
        color: var(--text);
        /* iOS zooms into a field with smaller text. */
        font-size: 16px;
        font-family: inherit;
        background: var(--surface);
        border: 1px solid var(--text-soft);
        border-radius: var(--radius);
    }

    dialog :global(.field input[aria-invalid="true"]) {
        border-color: var(--danger);
    }

    dialog :global(.error) {
        margin: 0;
        color: var(--danger);
        font-size: 0.875rem;
    }

    /* Kept in the page while empty, so a screen reader announces the next message. */
    dialog :global(.error:empty) {
        position: absolute;
    }

    dialog :global(.primary),
    dialog :global(.secondary) {
        min-height: 48px;
        padding: 8px 16px;
        font: inherit;
        font-weight: 600;
        border: 1px solid transparent;
        border-radius: var(--radius);
        cursor: pointer;
    }

    dialog :global(.primary) {
        color: var(--on-accent);
        background: var(--accent);
    }

    dialog :global(.secondary) {
        color: var(--text);
        background: none;
        border-color: var(--line);
    }

    dialog :global(:is(.primary, .secondary):disabled) {
        opacity: 0.65;
        cursor: default;
    }

    @media (hover: hover) {
        .icon-button:hover,
        dialog :global(.secondary:hover:not(:disabled)) {
            background: var(--surface-raised);
        }
    }

    dialog :global(:focus-visible) {
        outline: 2px solid var(--accent-text);
        outline-offset: 2px;
    }

    @media (prefers-reduced-motion: reduce) {
        dialog :global(*) {
            transition: none !important;
        }
    }
</style>
