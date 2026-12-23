<svelte:options css="injected" />

<script lang="ts">
    import { onMount } from "svelte";
    import type { LoginResult, LoginSession } from "keytten-core/loginSession";
    import { errorMessage, type Messages } from "../i18n";
    import { createQrPath, type QrPath } from "./qrPath";

    interface Props {
        core: LoginSession;
        messages: Messages;
        relays: readonly string[];
        onFinish: (result: LoginResult) => void;
    }

    let { core, messages, relays, onFinish }: Props = $props();

    /** The nostrconnect:// URI; it carries a one-time secret, so it is never logged. */
    let uri = $state<string | null>(null);
    let qr = $state.raw<QrPath | null>(null);
    let error = $state<string | null>(null);
    let copied = $state(false);
    let copyFailed = $state(false);
    let left = false;

    onMount(() => {
        void start();
        return () => {
            left = true;
            void core.cancelNostrConnect();
        };
    });

    async function start(): Promise<void> {
        uri = qr = error = null;
        copied = copyFailed = false;
        let result: LoginResult;
        try {
            const started = await core.startNostrConnect([...relays]);
            if (left) return;
            if ("ok" in started) {
                result = started;
            } else {
                uri = started.uri;
                // Without the picture the link and the copy button still work.
                createQrPath(started.uri).then((path) => { if (uri === started.uri) qr = path; }, () => {});
                result = await started.completion;
            }
        } catch {
            result = { ok: false, error: "unknown" };
        }
        if (left) return;
        uri = qr = null;
        if (result.ok) onFinish(result);
        else error = result.error;
    }

    async function copy(): Promise<void> {
        if (!uri) return;
        try {
            await navigator.clipboard.writeText(uri);
            copied = true;
        } catch {
            // No permission, or a page without https: the text is shown to copy by hand.
            copyFailed = true;
        }
    }
</script>

{#if error}
    <p class="error" role="alert">{errorMessage(messages, error, "nip46")}</p>
    <button class="primary" type="button" onclick={start}>{messages.nostrConnectRetry}</button>
{:else}
    <p>{messages.nostrConnectIntro}</p>
    <div class="code">
        {#if qr}
            <!-- Four units of white around the code, as readers need. -->
            <svg viewBox="-4 -4 {qr.size + 8} {qr.size + 8}" role="img" aria-label={messages.nostrConnectQr} shape-rendering="crispEdges">
                <path d={qr.d} />
            </svg>
        {/if}
    </div>
    <p class="status" role="status">{uri ? messages.nostrConnectWaiting : messages.nostrConnectPreparing}</p>
    {#if uri}
        <a class="primary" href={uri}>{messages.nostrConnectOpen}</a>
        <button class="secondary" type="button" onclick={copy}>
            {copied ? messages.nostrConnectCopied : messages.nostrConnectCopy}
        </button>
        {#if copyFailed}
            <label class="field">
                <span>{messages.nostrConnectCopyByHand}</span>
                <input name="nostrconnect" type="text" value={uri} readonly onfocus={(event) => event.currentTarget.select()} />
            </label>
        {/if}
    {/if}
{/if}

<style>
    .code {
        justify-self: center;
        width: min(240px, 100%);
        aspect-ratio: 1;
        background: #fff;
        border: 1px solid var(--line);
        border-radius: var(--radius);
        overflow: hidden;
    }

    svg {
        display: block;
        width: 100%;
        height: 100%;
    }

    path {
        fill: #111;
    }

    .status {
        color: var(--text-soft);
        font-size: 0.875rem;
        text-align: center;
    }
</style>
