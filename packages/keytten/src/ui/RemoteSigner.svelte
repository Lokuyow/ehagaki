<svelte:options css="injected" />

<script lang="ts">
    import { tick } from "svelte";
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
    let nostrConnect = $state<NostrConnect>();

    async function choose(next: typeof way): Promise<void> {
        // The way that is left stops waiting for its signer.
        core.cancelLogin();
        way = next;
        // The pressed button is gone; the bunker form takes the focus by itself.
        await tick();
        nostrConnect?.focus();
    }
</script>

{#if way === "code"}
    <NostrConnect bind:this={nostrConnect} {core} {messages} {relays} onUseBunker={() => choose("bunker")} {onFinish} />
{:else}
    <BunkerForm {core} {messages} onUseCode={() => choose("code")} {onFinish} />
{/if}
