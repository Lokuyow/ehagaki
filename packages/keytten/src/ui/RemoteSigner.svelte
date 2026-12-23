<svelte:options css="injected" />

<script lang="ts">
    import type { LoginResult, LoginSession } from "keytten-core/loginSession";
    import type { Messages } from "../i18n";
    import BunkerForm from "./BunkerForm.svelte";
    import NostrConnect from "./NostrConnect.svelte";

    interface Props {
        core: LoginSession;
        messages: Messages;
        relays: readonly string[];
        onFinish: (result: LoginResult) => void;
    }

    let { core, messages, relays, onFinish }: Props = $props();

    let way = $state<"code" | "bunker">("code");
    let ways = $derived([
        { value: "code" as const, label: messages.nostrConnectWay },
        { value: "bunker" as const, label: messages.bunkerWay },
    ]);

    function choose(next: typeof way): void {
        if (next === way) return;
        // The way that is left stops waiting for its signer.
        core.cancelLogin();
        way = next;
    }
</script>

<div class="ways" role="group" aria-label={messages.nip46Ways}>
    {#each ways as { value, label } (value)}
        <button type="button" data-way={value} aria-pressed={way === value} onclick={() => choose(value)}>{label}</button>
    {/each}
</div>

{#if way === "code"}
    <NostrConnect {core} {messages} {relays} {onFinish} />
{:else}
    <BunkerForm {core} {messages} {onFinish} />
{/if}

<style>
    .ways {
        display: grid;
        grid-template-columns: 1fr 1fr;
        border: 1px solid var(--line);
        border-radius: var(--radius);
        overflow: hidden;
    }

    button {
        min-height: 44px;
        padding: 6px 8px;
        color: var(--text-soft);
        font: inherit;
        font-size: 0.875rem;
        background: none;
        border: 0;
        cursor: pointer;
    }

    button[aria-pressed="true"] {
        color: var(--text);
        font-weight: 600;
        background: var(--accent-soft);
        box-shadow: inset 0 -2px var(--accent-text);
    }

    button:focus-visible {
        outline-offset: -3px;
    }
</style>
