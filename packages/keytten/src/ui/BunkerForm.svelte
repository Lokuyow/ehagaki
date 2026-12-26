<svelte:options css="injected" />

<script lang="ts">
    import type { LoginResult, LoginSession } from "keytten-core/loginSession";
    import { bunkerErrorMessage, hasBunkerSecret, type Messages } from "../i18n";
    import { focusFirst } from "./focusFirst";

    interface Props {
        core: LoginSession;
        messages: Messages;
        onUseCode: () => void;
        onFinish: (result: LoginResult) => void;
    }

    let { core, messages, onUseCode, onFinish }: Props = $props();

    let bunkerUrl = $state("");
    let error = $state<string | null>(null);
    /** Whether the URL that failed had a secret; the field may hold another one by now. */
    let hadSecret = $state(false);
    let busy = $state(false);

    async function submit(event: SubmitEvent): Promise<void> {
        event.preventDefault();
        if (busy) return;
        error = bunkerUrl.trim() ? null : "bunker_required";
        if (error) return;
        busy = true;
        hadSecret = hasBunkerSecret(bunkerUrl);
        try {
            const result = await core.loginWithBunker(bunkerUrl);
            if (result.ok) onFinish(result);
            else if (result.error !== "cancelled") error = result.error;
        } catch {
            error = "unknown";
        } finally {
            busy = false;
        }
    }
</script>

<form class="form" novalidate onsubmit={submit}>
    <label class="field">
        <span>{messages.bunkerLabel}</span>
        <input
            name="bunker"
            type="text"
            inputmode="url"
            placeholder="bunker://"
            bind:value={bunkerUrl}
            autocomplete="off"
            autocapitalize="none"
            spellcheck="false"
            aria-invalid={error !== null}
            aria-describedby={error ? "error" : undefined}
            readonly={busy}
            {@attach focusFirst}
        />
    </label>
    <p class="hint" role="status">{busy ? messages.bunkerWaiting : ""}</p>

    <p class="error" id="error" role="alert">{error ? bunkerErrorMessage(messages, error, hadSecret) : ""}</p>

    <button class="primary" type="submit" disabled={busy} aria-busy={busy}>
        {busy ? messages.bunkerConnecting : messages.bunkerConnect}
    </button>
    <div class="links">
        <button class="link" type="button" data-way="code" onclick={onUseCode}>{messages.nostrConnectWay}</button>
    </div>
</form>

<style>
    .hint {
        color: var(--text-soft);
        font-size: 0.875rem;
    }

    .hint:empty {
        position: absolute;
    }
</style>
