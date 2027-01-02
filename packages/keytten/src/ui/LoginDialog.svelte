<svelte:options css="injected" />

<script lang="ts">
    import { onMount } from "svelte";
    import { generateNsec } from "keytten-core/keys";
    import type { LoginAccount, LoginResult } from "keytten-core/loginSession";
    import type { KeyttenMethod } from "../createKeytten";
    import { errorMessage } from "../i18n";
    import AccountList from "./AccountList.svelte";
    import CreateAccount from "./CreateAccount.svelte";
    import type { DialogProps, LockedAccount } from "./dialogTypes";
    import DialogShell from "./DialogShell.svelte";
    import ErrorText from "./ErrorText.svelte";
    import Icon from "./Icon.svelte";
    import MethodList from "./MethodList.svelte";
    import NpubForm from "./NpubForm.svelte";
    import NsecForm from "./NsecForm.svelte";
    import PublishAccount from "./PublishAccount.svelte";
    import RemovalConfirm from "./RemovalConfirm.svelte";
    import RemoteSigner from "./RemoteSigner.svelte";
    import UnlockForm from "./UnlockForm.svelte";
    import Version from "./Version.svelte";

    let {
        methods, messages, locale, allowPlainStorage, createsAccount,
        ready, core, multipleAccounts, hasSavedKey, savedKeyMode, loadProfile, nip07, nosskeySupported, nostrConnectRelays, passkeySupported: passkeyCheck,
        setKeyQuestion, onRemove, onCreated, publish, onBackToAccount, onFinish,
    }: DialogProps = $props();

    let view = $state<"restoring" | "methods" | "nsec" | "nip46" | "npub" | "unlock" | "create" | "save" | "publish">("restoring");
    let locked = $state.raw<LockedAccount | null>(null);
    let nip07Available = $state(false);
    let passkeySupported = $state(false);
    let savedKeyAtRisk = $state(false);
    let running = $state<KeyttenMethod | null>(null);
    let error = $state<{ code: string; method?: KeyttenMethod } | null>(null);
    let accounts = $state.raw<readonly LoginAccount[]>([]);
    let isSignedIn = $state(false);
    /** The account whose logout is asked about: its secret key goes with it. */
    let removing = $state<string | null>(null);
    /** The account whose logout button gets the focus, back from that question. */
    let focused = $state<string | null>(null);
    /** A login that waits to hear whether it may remove the account's saved key. */
    let replacing = $state<string | null>(null);
    let answerQuestion: ((mayRemove: boolean) => void) | null = null;

    /** A new account is a secret key. */
    let canCreate = $derived(methods.includes("nsec"));
    /** A key made here. It is nowhere else until its login, so it is not left without a question. */
    let newKey = $state<string | null>(null);
    /** Whether that key was ever shown or copied. Until then nobody has it, and going back loses nothing. */
    let keyTaken = $state(false);
    /** What asked to leave the new key. */
    let leaving = $state<"back" | "close" | null>(null);

    /** Someone is signed in already, and stays on this device. */
    let adding = $derived(multipleAccounts && accounts.some(({ pubkey }) => pubkey === core.session.value.pubkey));
    /** Whom to come back to. While someone is signed in, the account screen shows them. */
    let known = $derived(multipleAccounts && !adding ? accounts : []);
    /** The list leads back only to the account screen, which needs someone to show. */
    let hasBack = $derived(!replacing && !leaving && (view === "methods"
        ? onBackToAccount !== null && isSignedIn && !removing
        : ["nsec", "nip46", "npub", "create", "save"].includes(view)));
    let start = $derived(adding ? messages.addAccount : messages.title);
    let title = $derived(leaving ? messages.discardKeyTitle : replacing ? messages.replaceKeyTitle : removing ? messages.logout : {
        restoring: messages.title,
        methods: start,
        nsec: messages.nsecTitle,
        nip46: messages.nip46Title,
        npub: messages.npubTitle,
        unlock: messages.unlockTitle,
        create: messages.createAccount,
        save: messages.createAccount,
        publish: messages.publishTitle,
    }[view]);

    onMount(() => {
        let mounted = true;
        const closed = new AbortController();
        const unsubscribe = core.accounts.subscribe((next) => {
            accounts = next;
            // Its account was logged out elsewhere, so there is nothing to unlock.
            if (view === "unlock" && !removing && !next.some(({ pubkey }) => pubkey === locked?.pubkey)) goBack();
        });
        const unsubscribeSession = core.session.subscribe(({ isAuthenticated }) => { isSignedIn = isAuthenticated; });
        setKeyQuestion((pubkey) => new Promise((resolve) => {
            replacing = pubkey;
            answerQuestion = resolve;
        }));
        nip07Available = nip07?.isAvailable() ?? false;
        // Some extensions appear only after the page has loaded.
        if (nip07 && !nip07Available) {
            void nip07.waitForExtension(undefined, { signal: closed.signal }).then((found) => { if (mounted) nip07Available = found; });
        }
        void Promise.all([ready.catch(() => null), passkeyCheck]).then(([waiting, supported]) => {
            if (!mounted) return;
            passkeySupported = supported;
            locked = waiting;
            savedKeyAtRisk = !multipleAccounts && hasSavedKey();
            view = waiting ? "unlock" : "methods";
            // The list says what happens to a saved key, so that one is not skipped.
            if (createsAccount && canCreate && !waiting && !savedKeyAtRisk) create();
        });
        return () => {
            mounted = false;
            closed.abort();
            unsubscribe();
            unsubscribeSession();
            setKeyQuestion(null);
            // Whoever closes it has not agreed.
            answerQuestion?.(false);
        };
    });

    function cancel(): void {
        onFinish({ ok: false, error: "cancelled" });
    }

    /** The user closes the dialog. At the question about the new key, that keeps the key. */
    function close(): void {
        if (leaving) {
            leaving = null;
        } else if (newKey) {
            leaving = "close";
            // Its login must not end behind the question. The form stays, to try again.
            core.cancelLogin();
        } else {
            cancel();
        }
    }

    function create(): void {
        error = null;
        newKey = generateNsec();
        keyTaken = false;
        view = "create";
    }

    function discardNewKey(): void {
        const closes = leaving === "close";
        leaving = newKey = null;
        if (closes) cancel();
        else goBack();
    }

    /** The new key is saved as the user chose, and logged in. Only this way leads to publishing. */
    function finishCreating(result: LoginResult): void {
        if (result.ok) onCreated(result.pubkey);
        if (!result.ok || !publish) return onFinish(result);
        newKey = null;
        view = "publish";
    }

    function onBack(): void {
        if (view === "methods") {
            onBackToAccount?.();
            return;
        }
        if (view === "create") {
            if (keyTaken) leaving = "back";
            else discardNewKey();
            return;
        }
        goBack();
        // From where to save the key, back to the key.
        if (newKey) view = "create";
    }

    /** Asks first when a secret key goes, which only its owner can bring back. */
    function remove({ pubkey, method }: { pubkey: string; method: KeyttenMethod }): void {
        focused = null;
        if (method === "nsec") removing = pubkey;
        else onRemove(pubkey);
    }

    function confirmRemoval(pubkey: string): void {
        onRemove(pubkey);
        removing = null;
        // The key that waited for an unlock is gone, and nobody asked for another login.
        if (view === "unlock") cancel();
    }

    async function keep(): Promise<void> {
        focused = removing;
        // The question gave the unlock up, so the key has to wait for one again.
        if (view === "unlock" && locked) {
            const { status } = await core.switchAccount(locked.pubkey);
            if (status !== "locked") view = "methods";
        }
        removing = null;
    }

    function waitForUnlock(waiting: LockedAccount): void {
        error = null;
        locked = waiting;
        view = "unlock";
    }

    function answer(mayRemove: boolean): void {
        replacing = null;
        answerQuestion?.(mayRemove);
        answerQuestion = null;
    }

    /** Keeps the saved key: the login that would have replaced it ends. */
    function keepKey(): void {
        answer(false);
        goBack();
    }

    function goBack(): void {
        error = null;
        // Leaving a form gives up what it was doing, such as a passkey prompt.
        core.cancelLogin();
        view = "methods";
    }

    async function select(method: KeyttenMethod): Promise<void> {
        error = null;
        if (method === "nsec" || method === "nip46" || method === "npub") {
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
        if (view === "methods" && !running && !replacing && !removing) cancel();
    }
</script>

<DialogShell open {locale} onCancel={close} {onBackdropClick}>
    <header>
        {#if hasBack}
            <button class="icon-button" type="button" aria-label={messages.back} onclick={onBack}>
                <Icon name="back" />
            </button>
        {/if}
        <h1 id="title">{title}</h1>
        {#if !leaving}
            <button class="icon-button" type="button" aria-label={messages.close} onclick={close}>
                <Icon name="close" />
            </button>
        {/if}
    </header>

    {#if leaving}
        <RemovalConfirm {messages} reason="discard" onConfirm={discardNewKey} onBack={() => { leaving = null; }} />
    {:else if replacing}
        <RemovalConfirm {messages} pubkey={replacing} reason="replace" onConfirm={() => answer(true)} onBack={keepKey} />
    {/if}
    <!-- Stays in the page behind the question: leaving a form would give up its login. -->
    <div class="view" hidden={replacing !== null || leaving !== null}>
        {#if removing}
            {@const pubkey = removing}
            <RemovalConfirm {messages} {pubkey} reason="logout" onConfirm={() => confirmRemoval(pubkey)} onBack={keep} />
        {:else if view === "restoring"}
            <p role="status">{messages.restoring}</p>
        {:else if view === "methods"}
            {#if savedKeyAtRisk}
                <p class="notice">{messages.savedKeyNotice}</p>
            {/if}
            {#if known.length > 0}
                <AccountList
                    {core}
                    {messages}
                    label={messages.savedAccounts}
                    accounts={known}
                    {savedKeyMode}
                    {loadProfile}
                    {focused}
                    disabled={running !== null}
                    onLocked={waitForUnlock}
                    onSwitched={(pubkey) => onFinish({ ok: true, pubkey })}
                    onRemove={remove}
                />
                <h2>{messages.addAccount}</h2>
            {/if}
            <MethodList {methods} {messages} {nip07Available} {nosskeySupported} {running} onSelect={select} />
            <p class="error" role="alert">{#if error}<ErrorText message={errorMessage(messages, error.code, error.method)} />{/if}</p>
            {#if canCreate}
                <div class="links">
                    <button class="link" type="button" data-create disabled={running !== null} onclick={create}>{messages.createAccount}</button>
                </div>
            {/if}
            <Version />
        {:else if view === "create" && newKey}
            <CreateAccount {messages} nsec={newKey} taken={keyTaken} onTake={() => { keyTaken = true; }} onNext={() => { view = "save"; }} />
        {:else if view === "save" && newKey}
            <NsecForm {core} {messages} {passkeySupported} {allowPlainStorage} {newKey} held={leaving !== null} onFinish={finishCreating} />
        {:else if view === "publish" && publish}
            <!-- Closing ends with the login's result here. -->
            <PublishAccount {messages} {publish} onDone={cancel} />
        {:else if view === "nsec"}
            <NsecForm {core} {messages} {passkeySupported} {allowPlainStorage} {onFinish} />
        {:else if view === "nip46"}
            <RemoteSigner {core} {messages} relays={nostrConnectRelays} {onFinish} />
        {:else if view === "npub"}
            <NpubForm {core} {messages} {onFinish} />
        {:else if locked}
            {@const { pubkey } = locked}
            <UnlockForm
                {core}
                {messages}
                {locked}
                links={{
                    label: adding || known.length > 1 ? messages.useAnotherAccount : messages.useAnotherMethod,
                    onUseAnother: goBack,
                    onLogout: () => { core.cancelLogin(); removing = pubkey; },
                }}
                {onFinish}
            />
        {/if}
    </div>
</DialogShell>

<style>
    /* Its contents are laid out by the dialog's own grid. */
    .view:not([hidden]) {
        display: contents;
    }

    h2 {
        margin: 0 0 -8px;
        font-size: 0.875rem;
    }

    .notice {
        padding: 8px 12px;
        font-size: 0.875rem;
        background: var(--surface-raised);
        border-inline-start: 3px solid var(--danger);
    }
</style>
