<script lang="ts">
    import type { Snippet } from "svelte";

    interface Props {
        formattedDate: string;
        density?: "regular" | "compact";
        dimmed?: boolean;
        leading?: Snippet;
        wideLeading?: boolean;
        leftExtras?: Snippet;
        actions?: Snippet;
        trailing?: Snippet;
    }

    let {
        formattedDate,
        density = "regular",
        dimmed = false,
        leading = undefined,
        wideLeading = false,
        leftExtras = undefined,
        actions = undefined,
        trailing = undefined,
    }: Props = $props();
</script>

<div class="post-preview-footer-container">
<div
    class={`post-preview-footer post-preview-footer-${density} ${dimmed ? "is-dimmed" : ""}`.trim()}
    class:has-leading={!!leading}
    class:has-wide-leading={!!leading && wideLeading}
>
    <div class="post-preview-footer-left">
        {#if leading}
            <div class="post-preview-footer-leading">{@render leading()}</div>
        {/if}
        <span class="post-preview-date">{formattedDate}</span>
        {@render leftExtras?.()}
    </div>
    <div class="post-preview-footer-actions">
        {@render actions?.()}
    </div>
    <div class="post-preview-footer-right">
        {@render trailing?.()}
    </div>
</div>

</div>
<style>
    .post-preview-footer-container {
        container: post-footer / inline-size;
        width: 100%;
        min-width: 0;
    }

    .post-preview-footer {
        display: grid;
        /* The actions keep their intrinsic width (reply+count, quote, react+count, Zap); the short date shrinks first. */
        grid-template-columns: minmax(0, 80px) minmax(min-content, 1fr) 36px;
        align-items: stretch;
        height: 36px;
        --post-history-preview-action-icon-size: 20px;
        --post-history-preview-footer-surface: var(--dialog-bg);
        --btn-post-preview-action: light-dark(
            color-mix(in srgb, var(--text) 26%, var(--post-history-preview-footer-surface)),
            color-mix(in srgb, var(--text) 23%, var(--post-history-preview-footer-surface))
        );
        color: var(--btn-post-preview-action);
    }

    /* Without action buttons only the date and menu remain, so they stay on one row at any width. */
    .post-preview-footer:has(> .post-preview-footer-actions:empty) {
        grid-template-columns: minmax(0, 1fr) 0 36px;
    }

    .post-preview-footer-regular {
        padding-inline-start: 1rem;
    }

    .post-preview-footer-compact {
        padding-inline-start: 1rem;
        --post-history-preview-footer-surface: var(--post-history-related-card-bg, var(--dialog-bg));
    }

    .post-preview-footer.is-dimmed {
        opacity: 0.65;
    }

    .post-preview-footer.has-leading .post-preview-footer-left {
        gap: 4px;
        overflow: hidden;
    }

    .post-preview-footer.post-preview-footer-regular.has-leading:not(.has-wide-leading) {
        padding-inline-start: 4px;
        grid-template-columns: minmax(0, 92px) minmax(min-content, 1fr) 36px;
    }

    .post-preview-footer.has-leading:not(.has-wide-leading) .post-preview-footer-left {
        gap: 10px;
    }

    .post-preview-footer-leading {
        display: flex;
        align-items: center;
        min-width: 0;
        flex: 0 1 auto;
    }

    .post-preview-footer.has-wide-leading {
        grid-template-columns: minmax(0, auto) minmax(min-content, 1fr) 36px;
        padding-inline-start: 6px;
    }

    .post-preview-footer.has-wide-leading .post-preview-footer-left {
        gap: 8px;
    }

    .post-preview-footer.has-wide-leading .post-preview-date {
        flex-shrink: 0;
    }

    .post-preview-footer-left,
    .post-preview-footer-actions,
    .post-preview-footer-right {
        display: flex;
        align-items: stretch;
        min-width: 0;
    }

    .post-preview-footer-left {
        align-items: center;
        justify-content: flex-start;
    }

    .post-preview-footer-actions {
        justify-content: stretch;
    }

    .post-preview-footer-right {
        align-items: center;
        justify-content: flex-end;
    }

    .post-preview-date {
        overflow: hidden;
        /* Slightly stronger than icons to compensate for thin regular-weight text strokes. */
        color: color-mix(in srgb, var(--text) 8%, var(--btn-post-preview-action));
        font-size: 0.875rem;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .post-preview-footer-regular .post-preview-date {
        font-size: 0.9375rem;
    }

    :global(.post-preview-action-buttons-group) {
        display: grid;
        grid-template-columns: minmax(var(--post-preview-reply-column, 64px), 1fr) minmax(36px, 1fr) minmax(var(--post-preview-reaction-column, 36px), 1fr);
        align-items: stretch;
        width: 100%;
        min-width: 0;
    }

    :global(.post-preview-action-buttons-group:has(.reaction-compose-button)) {
        grid-template-columns: minmax(var(--post-preview-reply-column, 64px), 1fr) minmax(36px, 1fr) minmax(var(--post-preview-reaction-column, 64px), 1fr);
    }

    /* The Zap cell is a fourth column. It is rendered, possibly empty, on every card of a signed-in view so columns line up. */
    :global(.post-preview-action-buttons-group:has(> .post-preview-zap-action-cell)) {
        grid-template-columns: minmax(var(--post-preview-reply-column, 64px), 1fr) minmax(36px, 1fr) minmax(var(--post-preview-reaction-column, 36px), 1fr) minmax(36px, 1fr);
    }

    :global(.post-preview-action-buttons-group:has(.reaction-compose-button):has(> .post-preview-zap-action-cell)) {
        grid-template-columns: minmax(var(--post-preview-reply-column, 64px), 1fr) minmax(36px, 1fr) minmax(var(--post-preview-reaction-column, 64px), 1fr) minmax(36px, 1fr);
    }

    :global(.post-preview-action-cell) {
        display: flex;
        align-items: stretch;
        justify-content: center;
        min-width: 0;
    }

    :global(.post-preview-reply-action-cell),
    :global(.post-preview-reaction-action-cell:has(.reaction-compose-button)) {
        display: grid;
        grid-template-columns: 36px var(--post-preview-count-column, 28px);
        justify-content: center;
    }

    :global(.post-preview-footer-replies-slot),
    :global(.post-preview-reply-button-slot),
    :global(.post-preview-footer-reaction-slot) {
        display: flex;
        align-items: stretch;
        justify-content: center;
    }

    :global(.post-preview-reply-button-slot) {
        flex: 0 0 36px;
        min-width: 36px;
    }

    :global(.post-preview-footer-replies-slot),
    :global(.post-preview-footer-reaction-slot) {
        flex: 0 0 28px;
        min-width: 28px;
        max-width: 100%;
    }

    /* A count of four or more digits takes its own width. Shorter ones keep the fixed columns. */
    :global(.post-preview-action-buttons-group:has(> .post-preview-reply-action-cell .has-long-count)) {
        --post-preview-reply-column: max-content;
    }

    :global(.post-preview-action-buttons-group:has(> .post-preview-reaction-action-cell .has-long-count)) {
        --post-preview-reaction-column: max-content;
    }

    /* The empty place of a reply count gives way before the date is cut. */
    :global(.post-preview-action-buttons-group:has(> .post-preview-reaction-action-cell .has-long-count):not(:has(> .post-preview-reply-action-cell .post-preview-replies-badge-button))) {
        --post-preview-reply-column: 36px;
    }

    :global(.post-preview-action-buttons-group:has(> .post-preview-reaction-action-cell .has-long-count) > .post-preview-reply-action-cell:not(:has(.post-preview-replies-badge-button))) {
        --post-preview-count-column: minmax(0, 28px);
    }

    :global(.post-preview-action-cell:has(.has-long-count)) {
        --post-preview-count-column: max-content;
    }

    :global(.post-preview-footer-replies-slot:has(> .has-long-count)),
    :global(.post-preview-footer-reaction-slot:has(> .has-long-count)) {
        flex-basis: auto;
    }

    :global(.post-history-action-button),
    :global(.post-preview-reactions-button) {
        min-height: auto;
        color: var(--btn-post-preview-action);
        --btn-bg: var(--post-history-preview-footer-surface);
        background-color: var(--post-history-preview-footer-surface);
    }

    :global(.post-history-action-button) {
        width: 36px;
        min-width: 36px;
    }

    :global(.post-preview-action-button) {
        position: relative;
    }

    :global(.post-history-action-button .svg-icon) {
        --svg: currentColor;
    }

    :global(.post-preview-footer :is(.reply-icon, .quote-icon, .reaction-compose-icon, .zap-action-icon).svg-icon) {
        width: var(--post-history-preview-action-icon-size);
        height: var(--post-history-preview-action-icon-size);
    }

    :global(.post-preview-footer .reply-icon.svg-icon) {
        mask-image: url("/icons/chat_bubble_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.post-preview-footer .quote-icon.svg-icon) {
        mask-image: url("/icons/format_quote_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    /* One row fits the 4-column actions (216px) plus the menu and a short date such as "2025年" down to 316px; below that the date takes its own row. */
    @container post-footer (width < 316px) {
        .post-preview-footer:is(.post-preview-footer-compact, .post-preview-footer-regular):has(> .post-preview-footer-actions:not(:empty)) {
            height: 72px;
            padding-inline-start: 0;
            grid-template-columns: minmax(0, 1fr) 36px;
            grid-template-rows: 36px 36px;
        }
        .post-preview-footer:has(> .post-preview-footer-actions:not(:empty)) .post-preview-footer-left { grid-column: 1 / -1; }
        .post-preview-footer:has(> .post-preview-footer-actions:not(:empty)) .post-preview-footer-actions { grid-column: 1; min-width: 0; }
        .post-preview-footer:has(> .post-preview-footer-actions:not(:empty)) .post-preview-footer-right { grid-column: 2; }
        .post-preview-footer.has-leading:not(.has-wide-leading):has(> .post-preview-footer-actions:not(:empty)) { grid-template-columns: minmax(0, 1fr) 36px; }
        .post-preview-footer.has-leading:not(.has-wide-leading):has(> .post-preview-footer-actions:not(:empty)) .post-preview-footer-left { padding-inline-start: 4px; }
        .post-preview-footer :global(.post-preview-action-buttons-group) { grid-template-columns: minmax(var(--post-preview-reply-column, 0px), 1fr) 36px minmax(var(--post-preview-reaction-column, 0px), 1fr); }
        .post-preview-footer :global(.post-preview-reply-action-cell),
        .post-preview-footer :global(.post-preview-reaction-action-cell:has(.reaction-compose-button)) { grid-template-columns: 36px var(--post-preview-count-column, minmax(0, 28px)); }
        .post-preview-footer :global(.post-preview-action-buttons-group:has(> .post-preview-zap-action-cell)) { grid-template-columns: minmax(var(--post-preview-reply-column, 0px), 1fr) 36px minmax(var(--post-preview-reaction-column, 0px), 1fr) 36px; }
    }

    @container post-footer (width < 440px) {
        .post-preview-footer.has-wide-leading:has(> .post-preview-footer-actions:not(:empty)) {
            height: 72px;
            padding-inline-start: 0;
            grid-template-columns: minmax(0, 1fr) 36px;
            grid-template-rows: 36px 36px;
        }
        .post-preview-footer.has-wide-leading:has(> .post-preview-footer-actions:not(:empty)) .post-preview-footer-left { grid-column: 1 / -1; padding-inline-start: 6px; }
        .post-preview-footer.has-wide-leading:has(> .post-preview-footer-actions:not(:empty)) .post-preview-footer-actions { grid-column: 1; min-width: 0; }
        .post-preview-footer.has-wide-leading:has(> .post-preview-footer-actions:not(:empty)) .post-preview-footer-right { grid-column: 2; }
        .post-preview-footer.has-wide-leading :global(.post-preview-action-buttons-group) { grid-template-columns: minmax(var(--post-preview-reply-column, 0px), 1fr) 36px minmax(var(--post-preview-reaction-column, 0px), 1fr); }
        .post-preview-footer.has-wide-leading :global(.post-preview-reply-action-cell),
        .post-preview-footer.has-wide-leading :global(.post-preview-reaction-action-cell:has(.reaction-compose-button)) { grid-template-columns: 36px var(--post-preview-count-column, minmax(0, 28px)); }
        .post-preview-footer.has-wide-leading :global(.post-preview-action-buttons-group:has(> .post-preview-zap-action-cell)) { grid-template-columns: minmax(var(--post-preview-reply-column, 0px), 1fr) 36px minmax(var(--post-preview-reaction-column, 0px), 1fr) 36px; }
    }
</style>
