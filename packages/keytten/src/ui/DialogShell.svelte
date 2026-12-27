<svelte:options css="injected" />

<script lang="ts">
    import type { Snippet } from "svelte";
    import type { KeyttenLocale } from "../i18n";

    interface Props {
        open: boolean;
        locale: KeyttenLocale;
        /** The user closed it, with Escape or the browser's own way. */
        onCancel: () => void;
        onBackdropClick?: () => void;
        children: Snippet;
    }

    let { open, locale, onCancel, onBackdropClick, children }: Props = $props();

    function sync(dialog: HTMLDialogElement): void {
        if (open && !dialog.open) dialog.showModal();
        else if (!open && dialog.open) dialog.close();
    }

    function onClick(event: MouseEvent): void {
        if (event.target === event.currentTarget) onBackdropClick?.();
    }

    /** A `cancel` that cannot be stopped (Chrome, when nothing was clicked since the last Escape) is followed by `close`, which asks then. */
    function onCancelEvent(event: Event): void {
        if (!event.cancelable) return;
        event.preventDefault();
        onCancel();
    }

    /** `close` comes later than the closing: by then it may be meant, or open again. */
    function onClose({ currentTarget: dialog }: Event & { currentTarget: HTMLDialogElement }): void {
        if (!open || dialog.open) return;
        onCancel();
        // The browser closed it without asking, but the user still has a question to answer.
        if (open && dialog.isConnected) sync(dialog);
    }
</script>

<!-- The modal dialog of this package: the parts its contents share, in the colors of `theme.ts`. The contents name it with `id="title"`. -->
<!-- The keyboard closes it with Escape, which fires `cancel` below. -->
<dialog
    {@attach sync}
    lang={locale}
    aria-labelledby="title"
    onclick={onClick}
    oncancel={onCancelEvent}
    onclose={onClose}
>
    <div class="panel">
        {@render children()}
    </div>
</dialog>

<style>
    dialog {
        box-sizing: border-box;
        width: min(380px, calc(100vw - 24px));
        max-width: none;
        max-height: calc(100vh - 24px);
        max-height: calc(100dvh - 24px);
        margin: auto;
        padding: 0;
        overflow: auto;
        overscroll-behavior: contain;
        color: var(--text);
        font: 16px/1.5 var(--font);
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: var(--radius);
    }

    dialog::backdrop {
        background: rgb(0 0 0 / 55%);
    }

    .panel {
        display: grid;
        /* No wider than the dialog, whatever is in it. */
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
        padding: 12px 20px 20px;
    }

    dialog :global(header) {
        display: flex;
        align-items: center;
        gap: 4px;
    }

    dialog :global(h1) {
        flex: 1;
        min-width: 0;
        margin: 0;
        font-size: 1.125rem;
        line-height: 1.3;
    }

    dialog :global(p) {
        margin: 0;
    }

    dialog :global(.icon-button) {
        flex: none;
        display: grid;
        place-items: center;
        width: 44px;
        height: 44px;
        padding: 0;
        color: var(--text-soft);
        background: none;
        border: 0;
        border-radius: var(--radius);
        cursor: pointer;
    }

    dialog :global(header .icon-button:last-child) {
        margin-inline-end: -12px;
    }

    dialog :global(header .icon-button:first-child) {
        margin-inline-start: -12px;
    }

    /* Shared by the forms. */
    dialog :global(.form) {
        position: relative;
        display: grid;
        gap: 14px;
    }

    dialog :global(.field) {
        display: grid;
        gap: 4px;
        font-size: 0.875rem;
        font-weight: 600;
    }

    dialog :global(.field input) {
        box-sizing: border-box;
        width: 100%;
        min-height: 44px;
        padding: 8px 10px;
        color: var(--text);
        /* iOS zooms into a field with smaller text. */
        font-size: 16px;
        font-family: inherit;
        background: var(--surface);
        border: 1px solid var(--text-soft);
        border-radius: var(--radius);
    }

    dialog :global(.field input[aria-invalid="true"]) {
        border-color: var(--danger);
    }

    /* A `fieldset` of radio buttons, and each of them. */
    dialog :global(.choices) {
        display: grid;
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
    }

    dialog :global(.choices legend) {
        padding: 0 0 4px;
        font-size: 0.875rem;
        font-weight: 600;
    }

    dialog :global(.choice) {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 6px 0;
        cursor: pointer;
    }

    dialog :global(.choice input) {
        flex: none;
        width: 18px;
        height: 18px;
        margin: 3px 0 0;
        accent-color: var(--accent);
    }

    dialog :global(.choice small) {
        display: block;
        color: var(--text-soft);
        font-size: 0.8125rem;
    }

    dialog :global(.error) {
        margin: 0;
        color: var(--danger);
        font-size: 0.875rem;
    }

    /* Kept in the page while empty, so a screen reader announces the next message. */
    dialog :global(.error:empty) {
        position: absolute;
    }

    /* What to choose from: a list of wide buttons, each with an icon. */
    dialog :global(.options) {
        display: grid;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    dialog :global(.options button) {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 48px;
        padding: 8px 12px;
        color: var(--text);
        font: inherit;
        text-align: start;
        background: none;
        border: 1px solid var(--line);
        border-radius: var(--radius);
        cursor: pointer;
    }

    dialog :global(.options button:disabled) {
        color: var(--text-soft);
        cursor: default;
    }

    dialog :global(.primary) {
        box-sizing: border-box;
        min-height: 44px;
        padding: 8px 16px;
        font: inherit;
        font-weight: 600;
        border: 1px solid var(--accent-line);
        border-radius: var(--radius);
        cursor: pointer;
        display: grid;
        place-items: center;
        color: var(--on-accent);
        text-align: center;
        text-decoration: none;
        background: var(--accent);
    }

    /* The ways out of a screen, below its one main button. */
    dialog :global(.links) {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0 20px;
        margin-block: -8px -12px;
    }

    dialog :global(.link) {
        min-height: 44px;
        padding: 4px;
        color: var(--accent-text);
        font: inherit;
        font-size: 0.875rem;
        background: none;
        border: 0;
        border-radius: var(--radius);
        cursor: pointer;
    }

    dialog :global(:is(.primary, .link):disabled) {
        opacity: 0.65;
        cursor: default;
    }

    @media (hover: hover) {
        /* Not in one `:is()`: a form could not override the icon button, which would weigh as much as the list. */
        dialog :global(.icon-button:hover),
        dialog :global(.options button:not(:disabled):hover) {
            background: var(--surface-raised);
        }

        dialog :global(.link:hover:not(:disabled)) {
            text-decoration: underline;
        }
    }

    dialog :global(:focus-visible) {
        outline: 2px solid var(--accent-text);
        outline-offset: 2px;
    }

    @media (prefers-reduced-motion: reduce) {
        dialog :global(*) {
            transition: none !important;
        }
    }
</style>
