<script lang="ts">
    import { _ } from "svelte-i18n";
    import Button from "./Button.svelte";

    interface Props {
        expanded: boolean;
        controls: string;
        visible?: boolean;
        placement?: "inline" | "overlay";
        onToggle: () => void;
    }

    let {
        expanded,
        controls,
        visible = true,
        placement = "inline",
        onToggle,
    }: Props = $props();
</script>

<div
    class="post-preview-toggle-row"
    class:post-preview-toggle-overlay={placement === "overlay" && (!expanded || !visible)}
    class:post-preview-toggle-flow={placement === "overlay" && expanded && visible}
    class:post-preview-toggle-hidden={!visible}
>
    <Button
        type="button"
        class="post-preview-action-button post-preview-toggle-button"
        aria-expanded={expanded}
        aria-controls={controls}
        disabled={!visible}
        onClick={onToggle}
    >
        {expanded ? $_("postHistory.collapse") : $_("postHistory.expand")}
    </Button>
</div>

<style>
    .post-preview-toggle-row {
        display: flex;
        --toggle-surface: var(
            --post-history-related-card-bg,
            var(--post-history-focused-bg, var(--post-preview-toggle-surface, var(--dialog-bg)))
        );

        &.post-preview-toggle-hidden {
            visibility: hidden;
            pointer-events: none;
        }

        &.post-preview-toggle-overlay {
            position: absolute;
            inset-inline-end: 0;
            inset-block-end: 0;
            z-index: 1;
            padding-inline-start: 16px;
            background: linear-gradient(
                90deg,
                transparent,
                var(--toggle-surface) 18%
            );
        }

        &.post-preview-toggle-flow {
            position: static;
            align-self: flex-end;
            padding: 0;
            background: none;
        }

        :global(button.post-preview-toggle-button) {
            min-height: 34px;
            padding: 0 14px;
            border-radius: var(--radius);
            color: var(--text-light);
            font-size: 0.875rem;
            font-weight: 500;
            --btn-bg: color-mix(in srgb, var(--toggle-surface), var(--text) 10%);
            --button-hover-bg: color-mix(in srgb, var(--toggle-surface), var(--text) 16%);
            --button-hover-color: var(--text);
            background-color: var(--btn-bg);
        }

        @media (hover: hover) and (pointer: fine) {
            :global(button.post-preview-toggle-button:hover:not(:disabled)) {
                background-color: var(--button-hover-bg);
                color: var(--text);
            }
        }
    }
</style>
