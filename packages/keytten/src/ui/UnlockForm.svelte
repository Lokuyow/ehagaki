<svelte:options css="injected" />

<script lang="ts">
    import { onDestroy } from "svelte";
    import { npubEncode } from "nostr-tools/nip19";
    import type { LoginResult, LoginSession } from "keytten-core/loginSession";
    import { errorMessage, type Messages } from "../i18n";
    import { afterPaint } from "./afterPaint";
    import type { LockedAccount } from "./dialogTypes";
    import { focusFirst } from "./focusFirst";
    import Icon from "./Icon.svelte";

    interface Props {
        core: LoginSession;
        messages: Messages;
        locked: LockedAccount;
        onUseAnotherMethod: () => void;
        onFinish: (result: LoginResult) => void;
    }

    let { core, messages, locked, onUseAnotherMethod, onFinish }: Props = $props();

    let password = $state("");
    let error = $state<string | null>(null);
    let busy = $state(false);
    let left = false;
    onDestroy(() => { left = true; });

    let npub = $derived(npubEncode(locked.pubkey));
    let shortNpub = $derived(`${npub.slice(0, 12)}…${npub.slice(-6)}`);
    let withPassword = $derived(locked.unlock === "password");

    async function submit(event: SubmitEvent): Promise<void> {
        event.preventDefault();
        if (busy) return;
        error = withPassword && !password ? "password_required" : null;
        if (error) return;
        busy = true;
        try {
            // Decrypting blocks the page for a moment; a passkey prompt must follow the click at once.
            if (withPassword) await afterPaint();
            // Closed or left in the meantime: nothing may start any more.
            if (left) return;
            const result = withPassword ? await core.unlockWithPassword(password) : await core.unlockWithPasskey();
            if (result.ok) {
                password = "";
                onFinish(result);
            } else if (result.error !== "cancelled") {
                error = result.error;
            }
        } catch {
            error = "unknown";
        } finally {
            busy = false;
        }
    }
</script>

<form class="form" novalidate onsubmit={submit}>
    <div class="account">
        <span class="tile"><Icon name={withPassword ? "lock" : "passkey"} /></span>
        <span title={npub}>{shortNpub}</span>
    </div>
    <p>{withPassword ? messages.unlockPassword : messages.unlockPasskey}</p>

    {#if withPassword}
        <!-- Tells a password manager which account the password belongs to. -->
        <input class="username" type="text" name="username" autocomplete="username" value={npub} readonly tabindex="-1" aria-hidden="true" />
        <label class="field">
            <span>{messages.password}</span>
            <input
                name="password"
                type="password"
                bind:value={password}
                autocomplete="current-password"
                aria-invalid={error !== null}
                aria-describedby={error ? "error" : undefined}
                readonly={busy}
                {@attach focusFirst}
            />
        </label>
    {/if}

    <p class="error" id="error" role="alert">{error ? errorMessage(messages, error) : ""}</p>

    <button class="primary" type="submit" disabled={busy} aria-busy={busy}>
        {busy ? messages.working : withPassword ? messages.unlock : messages.unlockWithPasskey}
    </button>
    <button class="secondary" type="button" disabled={busy} onclick={onUseAnotherMethod}>
        {messages.useAnotherMethod}
    </button>
</form>

<style>
    .account {
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 600;
        overflow-wrap: anywhere;
    }

    .tile {
        flex: none;
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        color: var(--accent-text);
        background: var(--accent-soft);
        border-radius: var(--radius);
    }

    p {
        margin: 0;
    }

    .username {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        border: 0;
        opacity: 0;
        pointer-events: none;
    }
</style>
