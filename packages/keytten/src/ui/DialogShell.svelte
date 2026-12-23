<svelte:options css="injected" />

<script lang="ts">
    import type { Snippet } from "svelte";
    import type { KeyttenTheme } from "../createKeytten";
    import type { KeyttenLocale } from "../i18n";

    interface Props {
        open: boolean;
        theme: KeyttenTheme;
        locale: KeyttenLocale;
        /** The user closed it, with Escape or the browser's own way. */
        onCancel: () => void;
        onBackdropClick?: () => void;
        children: Snippet;
    }

    let { open, theme, locale, onCancel, onBackdropClick, children }: Props = $props();

    function sync(dialog: HTMLDialogElement): void {
        if (open && !dialog.open) dialog.showModal();
        else if (!open && dialog.open) dialog.close();
    }

    function onClick(event: MouseEvent): void {
        if (event.target === event.currentTarget) onBackdropClick?.();
    }

    /** `close` comes later than the closing: by then it may be meant, or open again. */
    function onClose(event: Event & { currentTarget: HTMLDialogElement }): void {
        if (open && !event.currentTarget.open) onCancel();
    }
</script>

<!-- The modal dialog of this package: its colors, and the parts its contents share. The contents name it with `id="title"`. -->
<!-- The keyboard closes it with Escape, which fires `cancel` below. -->
<dialog
    {@attach sync}
    class="theme-{theme}"
    lang={locale}
    aria-labelledby="title"
    onclick={onClick}
    oncancel={(event) => { event.preventDefault(); onCancel(); }}
    onclose={onClose}
>
    <div class="panel">
        {@render children()}
    </div>
</dialog>

<style>
    dialog {
        --accent: var(--keytten-accent, #1f7a55);
        --on-accent: var(--keytten-on-accent, #fff);
        --accent-text: var(--keytten-accent-text, #1f7a55);
        --surface: var(--keytten-surface, #fff);
        --surface-raised: var(--keytten-surface-raised, #f5f7f6);
        --text: var(--keytten-text, #26302c);
        --text-soft: var(--keytten-text-soft, #5b6862);
        --line: var(--keytten-line, #ccd5d0);
        --danger: var(--keytten-danger, #b3261e);
        --radius: var(--keytten-radius, 4px);

        color-scheme: light;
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
        font: 16px/1.5 var(--keytten-font, system-ui, sans-serif);
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: var(--radius);
    }

    dialog.theme-dark {
        --accent: var(--keytten-accent, #5cc998);
        --on-accent: var(--keytten-on-accent, #0e2219);
        --accent-text: var(--keytten-accent-text, #7ad9ae);
        --surface: var(--keytten-surface, #1d2220);
        --surface-raised: var(--keytten-surface-raised, #272e2b);
        --text: var(--keytten-text, #e8eeeb);
        --text-soft: var(--keytten-text-soft, #a7b4ae);
        --line: var(--keytten-line, #46514c);
        --danger: var(--keytten-danger, #ffb4ab);
        color-scheme: dark;
    }

    @media (prefers-color-scheme: dark) {
        dialog.theme-auto {
            --accent: var(--keytten-accent, #5cc998);
            --on-accent: var(--keytten-on-accent, #0e2219);
            --accent-text: var(--keytten-accent-text, #7ad9ae);
            --surface: var(--keytten-surface, #1d2220);
            --surface-raised: var(--keytten-surface-raised, #272e2b);
            --text: var(--keytten-text, #e8eeeb);
            --text-soft: var(--keytten-text-soft, #a7b4ae);
            --line: var(--keytten-line, #46514c);
            --danger: var(--keytten-danger, #ffb4ab);
            color-scheme: dark;
        }
    }

    dialog::backdrop {
        background: rgb(0 0 0 / 55%);
    }

    .panel {
        display: grid;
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

    dialog :global(.error) {
        margin: 0;
        color: var(--danger);
        font-size: 0.875rem;
    }

    /* Kept in the page while empty, so a screen reader announces the next message. */
    dialog :global(.error:empty) {
        position: absolute;
    }

    dialog :global(.primary) {
        box-sizing: border-box;
        min-height: 44px;
        padding: 8px 16px;
        font: inherit;
        font-weight: 600;
        border: 1px solid transparent;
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
        dialog :global(.icon-button:hover) {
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
