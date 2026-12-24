<svelte:options css="injected" />

<script lang="ts">
    import { npubEncode } from "nostr-tools/nip19";
    import type { KeyttenButtonPosition } from "../createKeytten";
    import type { KeyttenLocale, Messages } from "../i18n";
    import type { KeyttenProfile } from "../profile";
    import type { ButtonAccount } from "./dialogTypes";
    import Icon from "./Icon.svelte";
    import Picture from "./Picture.svelte";
    import { shortNpub } from "./shortNpub";

    interface Props {
        messages: Messages;
        locale: KeyttenLocale;
        position: KeyttenButtonPosition;
        loadProfile: (pubkey: string) => Promise<KeyttenProfile>;
        onOpen: () => void;
    }

    let { messages, locale, position, loadProfile, onOpen }: Props = $props();

    let account = $state.raw<ButtonAccount | null>(null);
    let profile = $state.raw<KeyttenProfile>({});

    /** Shows the button for the account, or nothing. */
    export function show(next: ButtonAccount | null): void {
        const changed = next?.pubkey !== account?.pubkey;
        account = next;
        if (!changed) return;
        profile = {};
        if (next) {
            void loadProfile(next.pubkey).then((found) => { showProfile(next.pubkey, found); });
        }
    }

    /** Shows what was found about the account; nothing found leaves what is there. */
    export function showProfile(pubkey: string, found: KeyttenProfile): void {
        // An answer for an account that has left in the meantime is dropped.
        if (account?.pubkey === pubkey && (found.name || found.picture)) profile = found;
    }
</script>

{#if account}
    <button
        type="button"
        lang={locale}
        data-position={position}
        aria-haspopup="dialog"
        aria-label={`${account.locked ? messages.unlockTitle : messages.accountTitle}: ${profile.name ?? shortNpub(npubEncode(account.pubkey))}`}
        onclick={onOpen}
    >
        {#if account.locked}
            <Icon name="key" />
        {:else}
            <Picture picture={profile.picture} />
        {/if}
    </button>
{/if}

<style>
    button {
        --offset: var(--keytten-button-offset, 16px);
        position: fixed;
        /* Above the page. The dialogs are higher still, in the top layer. */
        z-index: 2147483647;
        box-sizing: border-box;
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        padding: 0;
        overflow: hidden;
        color: var(--text);
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: 50%;
        box-shadow: 0 1px 4px rgb(0 0 0 / 25%);
        cursor: pointer;
    }

    /* Clear of the notch and the home bar. */
    button[data-position^="top"] {
        top: calc(var(--offset) + env(safe-area-inset-top, 0px));
    }

    button[data-position^="bottom"] {
        bottom: calc(var(--offset) + env(safe-area-inset-bottom, 0px));
    }

    button[data-position$="left"] {
        left: calc(var(--offset) + env(safe-area-inset-left, 0px));
    }

    button[data-position$="right"] {
        right: calc(var(--offset) + env(safe-area-inset-right, 0px));
    }

    button:focus-visible {
        outline: 2px solid var(--accent-text);
        outline-offset: 2px;
    }

    @media (hover: hover) {
        button:hover {
            background: var(--surface-raised);
        }
    }

    @media print {
        button {
            display: none;
        }
    }
</style>
