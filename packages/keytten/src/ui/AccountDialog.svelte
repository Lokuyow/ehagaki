<svelte:options css="injected" />

<script lang="ts">
    import { npubEncode } from "nostr-tools/nip19";
    import type { KeyttenMethod } from "../createKeytten";
    import type { KeyttenLocale, Messages } from "../i18n";
    import type { KeyttenProfile } from "../profile";
    import { copyText } from "./copyText";
    import DialogShell from "./DialogShell.svelte";
    import { focusFirst } from "./focusFirst";
    import Icon from "./Icon.svelte";
    import LogoutConfirm from "./LogoutConfirm.svelte";
    import { shortNpub } from "./shortNpub";

    interface Props {
        messages: Messages;
        locale: KeyttenLocale;
        method: KeyttenMethod;
        pubkey: string;
        profile: Promise<KeyttenProfile>;
        /** Whether a logout removes a secret key, which only its owner can bring back. */
        losesKey: boolean;
        onLogout: () => void;
        onUseAnotherAccount: () => void;
        onClose: () => void;
    }

    let { messages, locale, method, pubkey, profile, losesKey, onLogout, onUseAnotherAccount, onClose }: Props = $props();

    let confirming = $state(false);
    /** Came back from the question about the key: its button gets the focus again. */
    let asked = $state(false);
    let copied = $state(false);
    let copyFailed = $state(false);
    let pictureFailed = $state(false);
    let npub = $derived(npubEncode(pubkey));

    async function copy(): Promise<void> {
        copied = await copyText(npub);
        copyFailed = !copied;
    }

    function logout(): void {
        if (losesKey) confirming = true;
        else onLogout();
    }

    function goBack(): void {
        asked = true;
        confirming = false;
    }
</script>

{#snippet account({ name, picture }: KeyttenProfile)}
    <div class="account">
        <span class="picture">
            {#if picture && !pictureFailed}
                <img src={picture} alt="" referrerpolicy="no-referrer" onerror={() => { pictureFailed = true; }} />
            {:else}
                <Icon name="user" />
            {/if}
        </span>
        <div class="names">
            {#if name}
                <!-- Someone else's text: its direction must not turn the rest around. -->
                <p class="name"><bdi>{name}</bdi></p>
            {/if}
            <p class={name ? "soft" : "name"} title={npub}>{shortNpub(npub)}</p>
            <p class="soft">{messages[`${method}Title`]}</p>
        </div>
    </div>
{/snippet}

<DialogShell open {locale} onCancel={onClose} onBackdropClick={onClose}>
    <header>
        <h1 id="title">{confirming ? messages.logout : messages.accountTitle}</h1>
        <button class="icon-button" type="button" aria-label={messages.close} onclick={onClose}>
            <Icon name="close" />
        </button>
    </header>

    {#if confirming}
        <LogoutConfirm {messages} {onLogout} onBack={goBack} />
    {:else}
        {#await profile}
            {@render account({})}
        {:then found}
            {@render account(found)}
        {/await}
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
            <li>
                <button type="button" data-switch onclick={onUseAnotherAccount}>
                    <Icon name="switch" />
                    <span>{messages.useAnotherAccount}</span>
                </button>
            </li>
            <li>
                <button type="button" data-logout onclick={logout} {@attach asked && focusFirst}>
                    <Icon name="logout" />
                    <span>{messages.logout}</span>
                </button>
            </li>
        </ul>
    {/if}
</DialogShell>

<style>
    .account {
        display: flex;
        align-items: center;
        gap: 12px;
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
        border-radius: 50%;
    }

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .names {
        min-width: 0;
    }

    p {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .name {
        font-weight: 600;
    }

    .soft {
        color: var(--text-soft);
        font-size: 0.875rem;
    }
</style>
