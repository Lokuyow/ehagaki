<svelte:options css="injected" />

<script lang="ts">
    import { onMount } from "svelte";
    import type { KeyttenMethod } from "../createKeytten";
    import { errorMessage } from "../i18n";
    import type { DialogProps, LockedAccount } from "./dialogTypes";
    import DialogShell from "./DialogShell.svelte";
    import Icon from "./Icon.svelte";
    import LogoutConfirm from "./LogoutConfirm.svelte";
    import MethodList from "./MethodList.svelte";
    import NsecForm from "./NsecForm.svelte";
    import RemoteSigner from "./RemoteSigner.svelte";
    import UnlockForm from "./UnlockForm.svelte";

    let {
        methods, messages, locale, allowPlainStorage,
        ready, core, hasSavedKey, nip07, nosskeySupported, nostrConnectRelays, isPasskeySupported, onLogout, onFinish,
    }: DialogProps = $props();

    let view = $state<"restoring" | "methods" | "nsec" | "nip46" | "unlock" | "logout">("restoring");
    let locked = $state.raw<LockedAccount | null>(null);
    let nip07Available = $state(false);
    let passkeySupported = $state(false);
    let savedKeyAtRisk = $state(false);
    let running = $state<KeyttenMethod | null>(null);
    let error = $state<{ code: string; method?: KeyttenMethod } | null>(null);

    let title = $derived({
        restoring: messages.title,
        methods: messages.title,
        nsec: messages.nsecTitle,
        nip46: messages.nip46Title,
        unlock: messages.unlockTitle,
        logout: messages.logout,
    }[view]);

    onMount(() => {
        let mounted = true;
        const closed = new AbortController();
        nip07Available = nip07?.isAvailable() ?? false;
        // Some extensions appear only after the page has loaded.
        if (nip07 && !nip07Available) {
            void nip07.waitForExtension(undefined, { signal: closed.signal }).then((found) => { if (mounted) nip07Available = found; });
        }
        const passkey = isPasskeySupported().catch(() => false);
        void Promise.all([ready.catch(() => null), passkey]).then(([waiting, supported]) => {
            if (!mounted) return;
            passkeySupported = supported;
            locked = waiting;
            savedKeyAtRisk = hasSavedKey();
            view = waiting ? "unlock" : "methods";
        });
        return () => {
            mounted = false;
            closed.abort();
        };
    });

    function cancel(): void {
        onFinish({ ok: false, error: "cancelled" });
    }

    function logout(): void {
        onLogout();
        cancel();
    }

    function goBack(): void {
        error = null;
        // Leaving a form gives up what it was doing, such as a passkey prompt.
        core.cancelLogin();
        view = "methods";
    }

    async function select(method: KeyttenMethod): Promise<void> {
        error = null;
        if (method === "nsec" || method === "nip46") {
            view = method;
            return;
        }
        running = method;
        try {
            const result = await (method === "nosskey" ? core.loginWithNosskey() : core.loginWithNip07());
            if (result.ok) onFinish(result);
            else if (result.error !== "cancelled") error = { code: result.error, method };
        } catch {
            error = { code: "unknown" };
        } finally {
            running = null;
        }
    }

    /** A click on the backdrop closes only the list, where nothing typed is lost. */
    function onBackdropClick(): void {
        if (view === "methods" && !running) cancel();
    }
</script>

<DialogShell open {locale} onCancel={cancel} {onBackdropClick}>
    <header>
        {#if view === "nsec" || view === "nip46"}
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
        {#if savedKeyAtRisk}
            <p class="notice">{messages.savedKeyNotice}</p>
        {/if}
        <MethodList {methods} {messages} {nip07Available} {nosskeySupported} {running} onSelect={select} />
        <p class="error" role="alert">{error ? errorMessage(messages, error.code, error.method) : ""}</p>
    {:else if view === "nsec"}
        <NsecForm {core} {messages} {passkeySupported} {allowPlainStorage} {onFinish} />
    {:else if view === "nip46"}
        <RemoteSigner {core} {messages} relays={nostrConnectRelays} {onFinish} />
    {:else if view === "logout"}
        <LogoutConfirm {messages} onLogout={logout} onBack={() => { view = "unlock"; }} />
    {:else if locked}
        <UnlockForm
            {core}
            {messages}
            {locked}
            onUseAnotherMethod={goBack}
            onLogout={() => { core.cancelLogin(); view = "logout"; }}
            {onFinish}
        />
    {/if}
</DialogShell>

<style>
    .notice {
        padding: 8px 12px;
        font-size: 0.875rem;
        background: var(--surface-raised);
        border-inline-start: 3px solid var(--danger);
    }
</style>
