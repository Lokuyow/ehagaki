<script lang="ts">
    import { Dialog } from "bits-ui";
    import { _ } from "svelte-i18n";
    import { readDialogOpener } from "../lib/dialogCloseFocus";
    import { nosskey, nosskeyApprovalState } from "../lib/appNosskeyService.svelte";

    let container: HTMLDivElement | undefined = $state();
    let layer: HTMLElement | null = $state(null);
    let previousFocus: HTMLElement | null = null;

    $effect(() => {
        if (container) return nosskey.attach(container);
    });

    $effect(() => {
        const root = layer;
        if (!nosskeyApprovalState.visible || !root) return;
        const doc = root.ownerDocument;
        const blocked = new Set<HTMLElement>();

        function blockBackground() {
            for (const child of doc.body.children) {
                if (!(child instanceof HTMLElement) || child.contains(root ?? null) || child.inert) continue;
                child.inert = true;
                blocked.add(child);
            }
        }

        blockBackground();
        const observer = new MutationObserver(blockBackground);
        observer.observe(doc.body, { childList: true });
        return () => {
            observer.disconnect();
            for (const child of blocked) child.inert = false;
        };
    });

    function restoreFocus(event: Event): void {
        event.preventDefault();
        const root = layer;
        const prior = previousFocus;
        previousFocus = null;
        if (!root) return;

        // Bits UI calls this before unregistering the scope. Wait until it
        // releases focus and the background is interactive again.
        requestAnimationFrame(() => {
            if (nosskeyApprovalState.visible || !root.isConnected) return;
            const doc = root.ownerDocument;
            const dialog = doc.querySelector<HTMLElement>(
                '[data-state="open"]:is([role="dialog"], [role="alertdialog"]):not([hidden])',
            );
            const candidates = [
                prior,
                dialog,
                dialog?.querySelector<HTMLElement>("button:not(:disabled)"),
                doc.querySelector<HTMLElement>(".login-btn, .profile-display"),
                doc.querySelector<HTMLElement>("main[tabindex]"),
            ];
            for (const target of candidates) {
                if (!target?.isConnected || root.contains(target)
                    || target.closest("[inert], [hidden]") || target.matches(":disabled")) continue;
                target.focus({ preventScroll: true });
                if (doc.activeElement === target) break;
            }
        });
    }
</script>

<Dialog.Root open={nosskeyApprovalState.visible}>
    <Dialog.Portal to={document.body}>
        <Dialog.Content
            forceMount
            bind:ref={layer}
            class="nosskey-approval-layer"
            hidden={!nosskeyApprovalState.visible}
            onEscapeKeydown={(event) => {
                event.preventDefault();
                nosskey.dismissApproval();
            }}
            interactOutsideBehavior="ignore"
            onOpenAutoFocus={() => { previousFocus = readDialogOpener(layer?.ownerDocument); }}
            onCloseAutoFocus={restoreFocus}
            preventScroll={false}
        >
            <Dialog.Title class="visually-hidden">Nosskey</Dialog.Title>
            <button type="button" class="nosskey-close" onclick={nosskey.dismissApproval}>
                <span class="nosskey-close-icon" aria-hidden="true"></span>
                <span>{$_("nosskey.close_approval")}</span>
            </button>
            <div bind:this={container} class="nosskey-approval-frame" class:dark={nosskeyApprovalState.theme === "neutral-dark"}></div>
            {#if nosskeyApprovalState.notice === "timeout"}
                <p class="nosskey-approval-status" role="status">{$_("nosskey.close_previous")}</p>
            {:else if nosskeyApprovalState.pending > 1}
                <p class="nosskey-approval-status" role="status">{$_("nosskey.waiting")}</p>
            {/if}
        </Dialog.Content>
    </Dialog.Portal>
</Dialog.Root>

<style>
    :global(.nosskey-approval-layer) {
        position: fixed;
        inset: 0;
        z-index: 20000;
        display: grid;
        place-content: center;
        justify-items: center;
        padding: 12px;
        background: rgb(0 0 0 / 55%);
    }
    :global(.nosskey-approval-layer[hidden]) { display: none; }
    .nosskey-approval-frame { --frame-background: #fff; }
    .nosskey-approval-frame.dark { --frame-background: #141414; }
    .nosskey-approval-frame :global(iframe) {
        width: min(420px, calc(100vw - 24px));
        height: min(560px, calc(100dvh - 100px));
        border: 0;
        border-radius: var(--radius);
        background: var(--frame-background);
    }
    .nosskey-close {
        justify-self: end;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        margin-bottom: 8px;
        min-height: 44px;
        padding: 6px 14px 6px 10px;
        font-size: 0.95rem;
        color: var(--text);
        background: var(--dialog-bg);
        border: 1px solid var(--btn-border);
        border-radius: 999px;
        cursor: pointer;
    }
    .nosskey-close:focus-visible {
        outline: 2px solid var(--theme, #1fc26f);
        outline-offset: 2px;
    }
    .nosskey-close-icon {
        width: 20px;
        height: 20px;
        background-color: currentColor;
        mask: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg") center / contain no-repeat;
    }
    .nosskey-approval-status {
        max-width: 420px;
        margin: 8px 0 0;
        color: white;
    }
</style>
