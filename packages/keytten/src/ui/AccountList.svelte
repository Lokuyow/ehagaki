<svelte:options css="injected" />

<script lang="ts">
    import { onDestroy } from "svelte";
    import { npubEncode } from "nostr-tools/nip19";
    import type { LoginAccount, LoginSession } from "keytten-core/loginSession";
    import { accountKind, switchErrorMessage, type Messages } from "../i18n";
    import type { KeyttenProfile } from "../profile";
    import type { SavedKeyMode } from "../savedKeyMode";
    import type { LockedAccount } from "./dialogTypes";
    import ErrorText from "./ErrorText.svelte";
    import { focusFirst } from "./focusFirst";
    import Icon from "./Icon.svelte";
    import Picture from "./Picture.svelte";
    import { shortNpub } from "./shortNpub";

    interface Props {
        core: LoginSession;
        messages: Messages;
        /** What the list is, for a screen reader. */
        label: string;
        accounts: readonly LoginAccount[];
        /** How this device keeps an account's secret key now. */
        savedKeyMode: (pubkey: string) => SavedKeyMode;
        loadProfile: (pubkey: string) => Promise<KeyttenProfile>;
        /** The account whose logout button gets the focus, back from the question about it. */
        focused: string | null;
        disabled?: boolean;
        /** The account's key waits for its password or passkey. */
        onLocked: (locked: LockedAccount) => void;
        onSwitched: (pubkey: string) => void;
        onRemove: (account: LoginAccount) => void;
    }

    let {
        core, messages, label, accounts, savedKeyMode, loadProfile, focused, disabled = false,
        onLocked, onSwitched, onRemove,
    }: Props = $props();

    /** The account that is being switched to. */
    let running = $state<string | null>(null);
    /** Counts the changes that other tabs made to what is saved. */
    let savedElsewhere = $state(0);
    let failed = $state.raw<{ account: LoginAccount; code: string } | null>(null);

    /** The same as `running`, for the teardown, where `running` still has its value from before the last change. */
    let waitingFor: string | null = null;
    // Closed while the extension or Nosskey is asked: its late answer must not switch any more.
    onDestroy(() => { if (waitingFor && core.session.value.pubkey !== waitingFor) core.cancelLogin(); });

    /** One lookup per account while the list is shown, however often the list changes. */
    const profiles = new Map<string, Promise<KeyttenProfile>>();
    function profileOf(pubkey: string): Promise<KeyttenProfile> {
        let profile = profiles.get(pubkey);
        if (!profile) {
            profile = loadProfile(pubkey);
            profiles.set(pubkey, profile);
        }
        return profile;
    }

    function note({ method, pubkey }: LoginAccount): string {
        // Read again when another tab saved something.
        void savedElsewhere;
        if (running !== pubkey) return accountKind(messages, method, () => savedKeyMode(pubkey));
        if (method === "nip07") return messages.nip07Waiting;
        return method === "nosskey" ? messages.nosskeyWaiting : messages.working;
    }

    async function choose(account: LoginAccount): Promise<void> {
        if (waitingFor) return;
        failed = null;
        running = waitingFor = account.pubkey;
        let code = "unknown";
        try {
            const result = await core.switchAccount(account.pubkey);
            running = waitingFor = null;
            if (result.status === "restored") return onSwitched(account.pubkey);
            if (result.status === "locked") return onLocked({ pubkey: result.pubkey, unlock: result.unlock });
            if (result.status !== "failed") return;
            code = result.error;
        } catch {
            running = waitingFor = null;
        }
        failed = { account, code };
    }
</script>

<svelte:window onstorage={() => { savedElsewhere += 1; }} />

{#snippet content(account: LoginAccount, { name, picture }: KeyttenProfile)}
    {@const npub = shortNpub(npubEncode(account.pubkey))}
    <button
        class="account-button"
        type="button"
        data-account={account.pubkey}
        disabled={disabled || running !== null}
        aria-busy={running === account.pubkey}
        onclick={() => choose(account)}
    >
        <span class="picture"><Picture {picture} /></span>
        <span class="names">
            <!-- Someone else's text: its direction must not turn the rest around. -->
            <span class="name"><bdi>{name ?? npub}</bdi></span>
            {#if name}<span class="soft">{npub}</span>{/if}
            <span class={["soft", { kind: running !== account.pubkey }]}>{note(account)}</span>
        </span>
    </button>
    <button
        class="icon-button"
        type="button"
        data-remove={account.pubkey}
        disabled={disabled || running !== null}
        aria-label={`${messages.logout}: ${name ?? npub}`}
        onclick={() => onRemove(account)}
        {@attach focused === account.pubkey && focusFirst}
    >
        <Icon name="logout" />
    </button>
{/snippet}

<ul class="accounts" aria-label={label}>
    {#each accounts as account (account.pubkey)}
        <li>
            {#await profileOf(account.pubkey)}
                {@render content(account, {})}
            {:then found}
                {@render content(account, found)}
            {/await}
        </li>
    {/each}
</ul>
<p class="error" role="alert">{#if failed}<ErrorText message={switchErrorMessage(messages, failed.code, failed.account.method)} />{/if}</p>

<style>
    .accounts {
        display: grid;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    /* Both buttons fill the row, so that no part of it does nothing. */
    li {
        --inner: calc(var(--radius) - 1px);
        display: flex;
        min-width: 0;
        border: 1px solid var(--line);
        border-radius: var(--radius);
    }

    .account-button {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        min-height: 48px;
        padding: 8px 12px;
        color: var(--text);
        font: inherit;
        text-align: start;
        background: none;
        border: 0;
        border-start-start-radius: var(--inner);
        border-end-start-radius: var(--inner);
        cursor: pointer;
    }

    /* `.accounts` too, to win over the shared button styles. */
    .accounts li .icon-button {
        height: auto;
        border-inline-start: 1px solid var(--line);
        border-radius: 0;
        border-start-end-radius: var(--inner);
        border-end-end-radius: var(--inner);
    }

    /* Inside the row, off its border and the other button. */
    .accounts li button:focus-visible {
        outline-offset: -3px;
    }

    button:disabled {
        color: var(--text-soft);
        cursor: default;
    }

    .picture {
        flex: none;
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        overflow: hidden;
        color: var(--text-soft);
        background: var(--surface-raised);
        border-radius: var(--keytten-button-radius, 50%);
    }

    .names {
        flex: 1;
        display: grid;
        min-width: 0;
    }

    .names > * {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* Wrapped where it is too long, rather than cut short. */
    .names > .kind {
        white-space: normal;
    }

    .soft {
        color: var(--text-soft);
        font-size: 0.8125rem;
    }

    @media (hover: hover) {
        .account-button:not(:disabled):hover {
            background: var(--surface-raised);
        }
    }
</style>
