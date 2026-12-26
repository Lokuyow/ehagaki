<svelte:options css="injected" />

<script lang="ts">
    import type { LoginResult, LoginSession } from "keytten-core/loginSession";
    import { errorMessage, type Messages } from "../i18n";
    import { hasHexKey, hasSecretKey } from "../secretKeyText";
    import { focusFirst } from "./focusFirst";

    interface Props {
        core: LoginSession;
        messages: Messages;
        onFinish: (result: LoginResult) => void;
    }

    let { core, messages, onFinish }: Props = $props();

    let error = $state<string | null>(null);

    /**
     * This field shows what is typed, so a secret key goes at once, before it
     * is painted. What is entered is kept nowhere else.
     */
    function refuseKey(field: HTMLInputElement): void {
        error = hasSecretKey(field.value) ? "npub_is_secret_key" : hasHexKey(field.value) ? "invalid_npub" : null;
        if (error) field.value = "";
    }

    async function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }): Promise<void> {
        event.preventDefault();
        const field = event.currentTarget.elements.namedItem("npub") as HTMLInputElement;
        // It may have been filled in without an event.
        refuseKey(field);
        if (error) return;
        const entered = field.value;
        error = entered.trim() ? null : "npub_required";
        if (error) return;
        try {
            const result = await core.loginWithNpub(entered);
            if (result.ok) onFinish(result);
            else if (result.error !== "cancelled") error = result.error;
        } catch {
            error = "unknown";
        }
    }
</script>

<form class="form" novalidate autocomplete="off" onsubmit={submit}>
    <p>{messages.npubNotice}</p>
    <label class="field">
        <span>{messages.npubLabel}</span>
        <input
            name="npub"
            type="text"
            placeholder="npub1…"
            autocomplete="off"
            autocapitalize="none"
            spellcheck="false"
            aria-invalid={error !== null}
            aria-describedby={error ? "error" : undefined}
            oninput={({ currentTarget }) => refuseKey(currentTarget)}
            {@attach focusFirst}
        />
    </label>

    <p class="error" id="error" role="alert">{error ? errorMessage(messages, error) : ""}</p>

    <button class="primary" type="submit">{messages.npubSubmit}</button>
</form>
