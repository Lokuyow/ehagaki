<script lang="ts">
    import { _ } from "svelte-i18n";
    import { readDialogOpener } from "../lib/dialogCloseFocus";
    import { nosskey, nosskeyApprovalState } from "../lib/appNosskeyService.svelte";

    let container: HTMLDivElement | undefined = $state();
    let layer: HTMLDialogElement | null = $state(null);
    let previousFocus: HTMLElement | null = null;
    let wasOpen = false;

    $effect(() => {
        if (container) return nosskey.attach(container);
    });

    function restoreFocus(root: HTMLDialogElement): void {
        const prior = previousFocus;
        previousFocus = null;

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
                const targetRoot = target.getRootNode();
                const active = targetRoot instanceof ShadowRoot
                    ? targetRoot.activeElement
                    : doc.activeElement;
                if (active === target) break;
            }
        });
    }

    $effect(() => {
        const dialog = layer;
        const visible = nosskeyApprovalState.visible;
        if (!dialog) return;

        if (visible) {
            if (!wasOpen) {
                previousFocus = readDialogOpener(dialog.ownerDocument);
                wasOpen = true;
            }
            if (!dialog.open) dialog.showModal();
        } else if (wasOpen) {
            wasOpen = false;
            if (dialog.open) dialog.close();
            restoreFocus(dialog);
        }
    });

    function handleCancel(event: Event): void {
        if (!event.cancelable) return;
        event.preventDefault();
        nosskey.dismissApproval();
    }

    function handleClose(): void {
        if (nosskeyApprovalState.visible) {
            nosskey.dismissApproval();
        }
    }
</script>

<!-- Native modal <dialog> places the approval iframe in the Top Layer above any open <dialog> (e.g. anyzap). -->
<dialog
    bind:this={layer}
    class="nosskey-approval-layer"
    aria-label="Nosskey"
    onpointerdown={(event) => event.stopPropagation()}
    onkeydown={(event) => {
        if (event.key === "Escape") event.stopPropagation();
    }}
    oncancel={handleCancel}
    onclose={handleClose}
>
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
</dialog>

<style>
    .nosskey-approval-layer:not([open]) {
        display: none;
    }
    .nosskey-approval-layer[open] {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        max-width: none;
        max-height: none;
        margin: 0;
        padding: 12px;
        border: 0;
        display: grid;
        place-content: center;
        justify-items: center;
        background: rgb(0 0 0 / 55%);
        color: inherit;
    }
    .nosskey-approval-layer::backdrop {
        background: transparent;
    }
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
