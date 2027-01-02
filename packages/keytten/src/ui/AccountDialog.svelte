<svelte:options css="injected" />

<script lang="ts">
    import { onDestroy, onMount } from "svelte";
    import { npubEncode } from "nostr-tools/nip19";
    import type { LoginAccount, LoginSession } from "keytten-core/loginSession";
    import type { KeyttenMethod } from "../createKeytten";
    import { accountKind, type KeyttenLocale, type Messages } from "../i18n";
    import type { KeyExport } from "../keyExport";
    import type { KeyttenProfile } from "../profile";
    import type { SavedKeyMode } from "../savedKeyMode";
    import AccountList from "./AccountList.svelte";
    import ChangeStorage from "./ChangeStorage.svelte";
    import { copyText } from "./copyText";
    import DialogShell from "./DialogShell.svelte";
    import type { LockedAccount, ReturnReason } from "./dialogTypes";
    import ExportKey from "./ExportKey.svelte";
    import { focusFirst } from "./focusFirst";
    import Icon from "./Icon.svelte";
    import Picture from "./Picture.svelte";
    import RemovalConfirm from "./RemovalConfirm.svelte";
    import { shortNpub } from "./shortNpub";
    import Skeleton from "./Skeleton.svelte";
    import UnlockForm from "./UnlockForm.svelte";
    import Version from "./Version.svelte";
    import { waitForLookup } from "./waitForLookup";

    interface Props {
        messages: Messages;
        locale: KeyttenLocale;
        core: LoginSession;
        /** Whether other accounts stay on this device, to switch to. */
        multipleAccounts: boolean;
        method: KeyttenMethod;
        /** Who is signed in. When that changes, the screen goes away. */
        pubkey: string;
        /** What was found before, to show unless `profile` finds something. */
        known: KeyttenProfile;
        profile: Promise<KeyttenProfile>;
        loadProfile: (pubkey: string) => Promise<KeyttenProfile>;
        /** How this device keeps an account's secret key now. */
        savedKeyMode: (pubkey: string) => SavedKeyMode;
        /** Writes the account's saved secret key out. Null for an account without a secret key. */
        keyExport: KeyExport | null;
        passkeySupported: Promise<boolean>;
        allowPlainStorage: boolean;
        /** Set when a login with another account led back here. */
        returned: ReturnReason | null;
        onRemove: (pubkey: string) => void;
        onUseAnotherAccount: () => void;
        onClose: () => void;
    }

    let {
        messages, locale, core, multipleAccounts, method, pubkey, known, profile, loadProfile, savedKeyMode,
        keyExport, passkeySupported: passkeyCheck, allowPlainStorage, returned, onRemove, onUseAnotherAccount, onClose,
    }: Props = $props();

    let accounts = $state.raw<readonly LoginAccount[]>([]);
    /** The account whose logout is asked about: its secret key goes with it. */
    let removing = $state<string | null>(null);
    /** The account to switch to, whose key waits for an unlock. */
    let locked = $state.raw<LockedAccount | null>(null);
    /** The secret key is being written out. */
    let exporting = $state(false);
    /** The user is choosing another way to save the secret key. */
    let changing = $state(false);
    /** It was just saved another way. */
    let changed = $state(false);
    let passkeySupported = $state(false);
    /** The button that gets the focus when the account is shown again. */
    let focused = $state<string | null>(null);
    /** What is known until the first answer, which later ones may replace. */
    let shown = $state.raw<KeyttenProfile>(readKnown());
    /** The account is being looked up, for as long as that is worth showing. */
    let looking = $state(true);
    let loading = $derived(looking && !shown.name && !shown.picture);
    let keyMode = $state(readKeyMode());
    let kind = $derived(accountKind(messages, method, () => keyMode));
    let canExport = $state(readCanExport());
    let copied = $state(false);
    let copyFailed = $state(false);
    let npub = $derived(npubEncode(pubkey));
    let others = $derived(multipleAccounts ? accounts.filter((account) => account.pubkey !== pubkey) : []);
    /** Its key is in memory only, so leaving the account ends its login. */
    let endsWhenLeft = $derived(multipleAccounts && accounts.some((account) => account.pubkey === pubkey && !account.kept));
    let title = $derived(
        removing ? messages.logout
            : locked ? messages.unlockTitle
            : exporting ? messages.exportTitle
            : changing ? messages.changeStorageTitle
            : messages.accountTitle,
    );

    onMount(() => core.accounts.subscribe((next) => {
        accounts = next;
        // It was logged out elsewhere, so there is nothing to unlock.
        if (locked && !next.some((account) => account.pubkey === locked?.pubkey)) giveUpSwitch();
    }));
    // Not before the dialog is open, which moves the focus itself.
    onMount(() => { if (returned) focused = "switch"; });
    onMount(() => {
        void profile.then((found) => { if (found.name || found.picture) showProfile(pubkey, found); });
        return waitForLookup(profile, () => { looking = false; });
    });
    onMount(() => { void passkeyCheck.then((supported) => { passkeySupported = supported; }); });
    // Closed while a key waited: the switch is given up.
    onDestroy(() => { if (locked && core.session.value.pubkey === pubkey) core.cancelLogin(); });

    function readKeyMode(): SavedKeyMode {
        return method === "nsec" ? savedKeyMode(pubkey) : "none";
    }

    /**
     * Only a saved key can be exported. A storage that cannot be read just now
     * still offers it, and the export says what went wrong.
     */
    function readCanExport(): boolean {
        return keyExport !== null && keyExport.mode !== "none";
    }

    /** Another tab may have saved the key in another way, or removed it. */
    function readSavedKey(): void {
        keyMode = readKeyMode();
        canExport = readCanExport();
    }

    function readKnown(): KeyttenProfile {
        return known;
    }

    export function showProfile(of: string, found: KeyttenProfile): void {
        if (of === pubkey) shown = found;
    }

    async function copy(): Promise<void> {
        copied = await copyText(npub);
        copyFailed = !copied;
    }

    /** Asks first when a secret key goes, which only its owner can bring back. */
    function remove(account: { pubkey: string; method: KeyttenMethod }): void {
        focused = null;
        if (account.method === "nsec") removing = account.pubkey;
        else confirmRemoval(account.pubkey);
    }

    function confirmRemoval(removed: string): void {
        removing = null;
        // The pressed button is gone with its account.
        focused = "switch";
        onRemove(removed);
    }

    function keep(): void {
        focused = removing;
        removing = null;
    }

    function giveUpSwitch(): void {
        core.cancelLogin();
        focused = "switch";
        locked = null;
    }

    function leaveChange(isDone: boolean): void {
        readSavedKey();
        changed = isDone;
        focused = "storage";
        changing = false;
    }

    function goBack(): void {
        if (locked) giveUpSwitch();
        else if (exporting) leaveExport();
        else leaveChange(false);
    }

    function leaveExport(): void {
        readSavedKey();
        focused = canExport ? "export" : "switch";
        exporting = false;
    }
</script>

<svelte:window onstorage={readSavedKey} />

{#snippet account({ name, picture }: KeyttenProfile)}
    <div class="account">
        <span class="picture">
            {#if loading}
                <Skeleton />
            {:else}
                <Picture {picture} />
            {/if}
        </span>
        <div class="names">
            {#if loading}
                <p class="name bar"><Skeleton /></p>
            {:else if name}
                <!-- Someone else's text: its direction must not turn the rest around. -->
                <p class="name"><bdi>{name}</bdi></p>
            {/if}
            <p class={name || loading ? "soft" : "name"} title={npub}>{shortNpub(npub)}</p>
            <p class="soft kind">{kind}</p>
        </div>
    </div>
{/snippet}

<DialogShell open {locale} onCancel={onClose} onBackdropClick={locked || exporting || changing ? undefined : onClose}>
    <header>
        {#if locked || exporting || changing}
            <button class="icon-button" type="button" aria-label={messages.back} onclick={goBack}>
                <Icon name="back" />
            </button>
        {/if}
        <h1 id="title">{title}</h1>
        <button class="icon-button" type="button" aria-label={messages.close} onclick={onClose}>
            <Icon name="close" />
        </button>
    </header>

    {#if removing}
        {@const removed = removing}
        <RemovalConfirm {messages} pubkey={removed} reason="logout" onConfirm={() => confirmRemoval(removed)} onBack={keep} />
    {:else if locked}
        <!-- An unlock changes the session, which closes this screen. -->
        <UnlockForm {core} {messages} {locked} onFinish={() => {}} />
    {:else if exporting && keyExport}
        <ExportKey {messages} {pubkey} {keyExport} onDone={leaveExport} />
    {:else if changing}
        <ChangeStorage
            {core}
            {messages}
            {pubkey}
            {passkeySupported}
            {allowPlainStorage}
            {savedKeyMode}
            onDone={() => leaveChange(true)}
        />
    {:else}
        {@render account(shown)}
        {#if changed}
            <p class="soft" role="status">{messages.storageChanged}</p>
        {/if}
        {#if endsWhenLeft}
            <p class="soft">{messages.unsavedKeyNotice}</p>
        {/if}
        {#if copyFailed}
            <label class="field">
                <span>{messages.copyByHand}</span>
                <input name="npub" type="text" value={npub} readonly onfocus={(event) => event.currentTarget.select()} />
            </label>
        {/if}
        <ul class="options">
            <li>
                <button type="button" data-copy onclick={copy}>
                    <Icon name="copy" />
                    <span role="status">{copied ? messages.copied : messages.copyNpub}</span>
                </button>
            </li>
            {#if canExport}
                <li>
                    <button type="button" data-export onclick={() => { changed = false; exporting = true; }} {@attach focused === "export" && focusFirst}>
                        <Icon name="export" />
                        <span>{messages.exportKey}</span>
                    </button>
                </li>
            {/if}
            {#if method === "nsec"}
                <li>
                    <button type="button" data-change-storage onclick={() => { changed = false; changing = true; }} {@attach focused === "storage" && focusFirst}>
                        <Icon name="lock" />
                        <span>{messages.changeStorage}</span>
                    </button>
                </li>
            {/if}
            <li>
                <button type="button" data-logout onclick={() => remove({ pubkey, method })} {@attach focused === pubkey && focusFirst}>
                    <Icon name="logout" />
                    <span>{messages.logout}</span>
                </button>
            </li>
        </ul>
        {#if others.length > 0}
            <h2>{messages.otherAccounts}</h2>
            <AccountList
                {core}
                {messages}
                label={messages.otherAccounts}
                accounts={others}
                {savedKeyMode}
                {loadProfile}
                {focused}
                onLocked={(waiting) => { locked = waiting; }}
                onSwitched={() => {}}
                onRemove={remove}
            />
        {/if}
        <ul class="options">
            <li>
                <button type="button" data-switch onclick={onUseAnotherAccount} {@attach focused === "switch" && focusFirst}>
                    <Icon name={multipleAccounts ? "add" : "switch"} />
                    <span>{multipleAccounts ? messages.addAccount : messages.useAnotherAccount}</span>
                </button>
            </li>
        </ul>
        {#if returned === "failed"}
            <p class="error" role="alert">{messages.errorUnknown}</p>
        {/if}
        <Version />
    {/if}
</DialogShell>

<style>
    .account {
        display: flex;
        align-items: center;
        gap: 12px;
        /* The three lines with a name, so that nothing below moves when it comes or does not. */
        min-height: 4.125rem;
    }

    .picture {
        flex: none;
        display: grid;
        place-items: center;
        width: 56px;
        height: 56px;
        overflow: hidden;
        color: var(--text-soft);
        background: var(--surface-raised);
        border-radius: var(--keytten-button-radius, 50%);
    }

    .names {
        flex: 1;
        min-width: 0;
    }

    .names p {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* Wrapped where it is too long, rather than cut short. */
    .names .kind {
        white-space: normal;
    }

    h2 {
        margin: 0 0 -8px;
        font-size: 0.875rem;
    }

    .name {
        font-weight: 600;
    }

    /* As high as the line of the name, with a lower shape in it. */
    .bar {
        box-sizing: border-box;
        display: grid;
        width: min(10em, 100%);
        height: 1.5em;
        padding-block: 0.3em;
        border-radius: var(--radius);
    }

    .soft {
        color: var(--text-soft);
        font-size: 0.875rem;
    }
</style>
