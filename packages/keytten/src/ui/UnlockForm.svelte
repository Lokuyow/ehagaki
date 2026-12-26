<svelte:options css="injected" />

<script lang="ts">
    import { onDestroy } from "svelte";
    import { npubEncode } from "nostr-tools/nip19";
    import type { LoginResult, LoginSession } from "keytten-core/loginSession";
    import { errorMessage, type Messages } from "../i18n";
    import { afterPaint } from "./afterPaint";
    import type { LockedAccount } from "./dialogTypes";
    import { focusFirst } from "./focusFirst";
    import { isPasswordInput, keepValue } from "./nsecInput";
    import { shortNpub } from "./shortNpub";

    interface Props {
        core: LoginSession;
        messages: Messages;
        locked: LockedAccount;
        /** The other ways out, for a screen that has none of its own. */
        links?: { label: string; onUseAnother: () => void; onLogout: () => void };
        onFinish: (result: LoginResult) => void;
    }

    let { core, messages, locked, links, onFinish }: Props = $props();

    let password = $state("");
    let error = $state<string | null>(null);
    let busy = $state(false);
    let left = false;
    onDestroy(() => { left = true; });

    let npub = $derived(npubEncode(locked.pubkey));
    let withPassword = $derived(locked.unlock === "password");

    const keepPassword = (event: Event) => keepValue(event, password, isPasswordInput);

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
    <p class="account" title={npub}>{shortNpub(npub)}</p>

    {#if withPassword}
        <!-- Tells a password manager which account the password belongs to. -->
        <input class="username" type="text" name="username" autocomplete="username" value={npub} readonly tabindex="-1" aria-hidden="true" />
        <label class="field">
            <span>{messages.password}</span>
            <!-- `capture` puts the check ahead of `bind:value`. -->
            <input
                name="password"
                type="password"
                bind:value={password}
                oninputcapture={keepPassword}
                onchange={keepPassword}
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
    {#if links}
        <div class="links">
            <button class="link" type="button" disabled={busy} onclick={links.onUseAnother}>{links.label}</button>
            <button class="link" type="button" data-logout disabled={busy} onclick={links.onLogout}>{messages.logout}</button>
        </div>
    {/if}
</form>

<style>
    .account {
        color: var(--text-soft);
        overflow-wrap: anywhere;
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
