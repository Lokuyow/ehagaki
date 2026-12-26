<svelte:options css="injected" />

<script lang="ts">
    import { onMount } from "svelte";
    import { MAX_NAME_LENGTH } from "../accountName";
    import { errorMessage, type Messages } from "../i18n";
    import { hasHexKey, hasSecretKey } from "../secretKeyText";
    import { focusFirst } from "./focusFirst";

    interface Props {
        messages: Messages;
        /** Publishes the name, unless it is empty, and the account's relays. Rejects when that failed. */
        publish: (name: string) => Promise<void>;
        /** Published, or not wanted. The account is logged in either way. */
        onDone: () => void;
    }

    /** What is published stays public, so a press that was meant for the form before must not do it. */
    const READY_MS = 700;

    let { messages, publish, onDone }: Props = $props();

    let ready = $state(false);
    let busy = $state(false);
    let error = $state<string | null>(null);

    onMount(() => {
        const timer = setTimeout(() => { ready = true; }, READY_MS);
        return () => clearTimeout(timer);
    });

    /** A secret key goes from the field at once, before it is painted. */
    function onInput({ currentTarget: field }: Event & { currentTarget: HTMLInputElement }): void {
        error = hasSecretKey(field.value) || hasHexKey(field.value) ? "name_is_key" : null;
        if (error) field.value = "";
    }

    async function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }): Promise<void> {
        event.preventDefault();
        if (busy || !ready) return;
        const name = String(new FormData(event.currentTarget).get("name") ?? "");
        busy = true;
        error = null;
        try {
            await publish(name);
            onDone();
        } catch {
            error = "publish_failed";
        } finally {
            busy = false;
        }
    }
</script>

<form class="form" novalidate autocomplete="off" onsubmit={submit}>
    <!-- Where the focus starts: it is read out, and a second Enter publishes nothing. -->
    <p tabindex="-1" data-publish-notice {@attach focusFirst}>{messages.publishNotice}</p>
    <p class="public">{messages.publishPublic}</p>
    <label class="field">
        <span>{messages.accountName}</span>
        <input
            name="name"
            type="text"
            maxlength={MAX_NAME_LENGTH}
            autocomplete="off"
            autocapitalize="none"
            spellcheck="false"
            readonly={busy}
            aria-describedby={error ? "error" : undefined}
            oninput={onInput}
        />
    </label>

    <p class="error" id="error" role="alert">{error ? errorMessage(messages, error) : ""}</p>

    <button class="primary" type="submit" data-publish disabled={busy || !ready} aria-busy={busy}>
        {busy ? messages.publishing : messages.publishSubmit}
    </button>
    <div class="links">
        <button class="link" type="button" data-skip-publish disabled={busy} onclick={onDone}>{messages.publishSkip}</button>
    </div>
</form>

<style>
    p:focus {
        outline: none;
    }

    .public {
        padding: 8px 12px;
        font-size: 0.875rem;
        background: var(--surface-raised);
        border-inline-start: 3px solid var(--accent);
    }
</style>
