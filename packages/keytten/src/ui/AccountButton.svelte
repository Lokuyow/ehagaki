<svelte:options css="injected" />

<script lang="ts">
    import { onDestroy } from "svelte";
    import { npubEncode } from "nostr-tools/nip19";
    import type { KeyttenButtonPosition } from "../accountButton";
    import type { KeyttenLocale, Messages } from "../i18n";
    import type { KeyttenProfile } from "../profile";
    import type { ButtonAccount } from "./dialogTypes";
    import Icon from "./Icon.svelte";
    import Picture from "./Picture.svelte";
    import { shortNpub } from "./shortNpub";
    import Skeleton from "./Skeleton.svelte";
    import { waitForLookup } from "./waitForLookup";

    interface Props {
        messages: Messages;
        locale: KeyttenLocale;
        /** The corner of the page. Null inside an element of the page. */
        position: KeyttenButtonPosition | null;
        /** Also shows whose account it is, not only as the accessible name. */
        showName: boolean;
        loadProfile: (pubkey: string) => Promise<KeyttenProfile>;
        onOpen: () => void;
    }

    let { messages, locale, position, showName, loadProfile, onOpen }: Props = $props();

    let account = $state.raw<ButtonAccount | null>(null);
    let profile = $state.raw<KeyttenProfile>({});
    /** The account is being looked up, for as long as that is worth showing. */
    let looking = $state(false);
    let loading = $derived(looking && !account?.locked && !profile.name && !profile.picture);
    let name = $derived(account && (profile.name ?? shortNpub(npubEncode(account.pubkey))));

    let stopWaiting = (): void => {};
    onDestroy(() => stopWaiting());

    /** Shows the button for the account, or nothing. */
    export function show(next: ButtonAccount | null): void {
        const changed = next?.pubkey !== account?.pubkey;
        account = next;
        if (!changed) return;
        profile = {};
        stopWaiting();
        looking = false;
        if (next) follow(next.pubkey, loadProfile(next.pubkey));
    }

    /** Shows what the lookup finds, also when that comes late, and until then that it goes on. */
    export function follow(pubkey: string, lookup: Promise<KeyttenProfile>): void {
        if (account?.pubkey !== pubkey) return;
        stopWaiting();
        looking = true;
        stopWaiting = waitForLookup(lookup, () => { looking = false; });
        void lookup.then((found) => { showProfile(pubkey, found); });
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
        class={{ named: showName }}
        lang={locale}
        data-position={position}
        aria-haspopup="dialog"
        aria-label={`${account.locked ? messages.unlockTitle : messages.accountTitle}: ${name}`}
        onclick={onOpen}
    >
        <span class="picture">
            {#if account.locked}
                <Icon name="key" />
            {:else if loading}
                <Skeleton />
            {:else}
                <Picture picture={profile.picture} />
            {/if}
        </span>
        {#if showName}
            <!-- Someone else's text: its direction must not turn the rest around. -->
            <bdi class={["name", { loading }]}>
                {#if loading}<span class="bar"><Skeleton /></span>{/if}{name}
            </bdi>
        {/if}
    </button>
{/if}

<style>
    button {
        box-sizing: border-box;
        display: flex;
        align-items: center;
        width: var(--keytten-button-size, 44px);
        height: var(--keytten-button-size, 44px);
        padding: 0;
        overflow: hidden;
        color: var(--text);
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: var(--keytten-button-radius, var(--keytten-icon-radius, 50%));
        cursor: pointer;
    }

    .picture {
        display: grid;
        flex: none;
        place-items: center;
        width: 100%;
        height: 100%;
    }

    /* Whole in a small button too. */
    .picture :global(svg) {
        max-width: 70%;
        max-height: 70%;
    }

    .named {
        gap: 8px;
        width: auto;
        max-width: 100%;
        padding-inline-end: 12px;
        font: 0.875rem/1.5 var(--font);
        /* A percentage would make an ellipse of a wide button. */
        border-radius: var(--keytten-button-radius, var(--keytten-icon-radius, 999px));
    }

    .named .picture {
        width: auto;
        aspect-ratio: 1;
        overflow: hidden;
        border-radius: inherit;
    }

    .name {
        min-width: 0;
        max-width: 12em;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* The bar covers the npub, which keeps its room for when nothing is found. */
    .loading {
        position: relative;
        color: transparent;
    }

    .bar {
        position: absolute;
        inset: 0.25em 0;
        display: grid;
        border-radius: var(--radius);
    }

    button[data-position] {
        --offset: var(--keytten-button-offset, 16px);
        --offset-x: var(--keytten-button-offset-x, var(--offset));
        --offset-y: var(--keytten-button-offset-y, var(--offset));
        position: fixed;
        /* Above the page. The dialogs are higher still, in the top layer. */
        z-index: 2147483647;
        box-shadow: 0 1px 4px rgb(0 0 0 / 25%);
    }

    /* Clear of the notch and the home bar. */
    button[data-position^="top"] {
        top: calc(var(--offset-y) + env(safe-area-inset-top, 0px));
    }

    button[data-position^="bottom"] {
        bottom: calc(var(--offset-y) + env(safe-area-inset-bottom, 0px));
    }

    button[data-position$="left"] {
        left: calc(var(--offset-x) + env(safe-area-inset-left, 0px));
    }

    button[data-position$="right"] {
        right: calc(var(--offset-x) + env(safe-area-inset-right, 0px));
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
        button[data-position] {
            display: none;
        }
    }
</style>
