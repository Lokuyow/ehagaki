<script lang="ts">
    import { Tooltip } from "bits-ui";
    import Button from "./Button.svelte";
    import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";

    interface Props {
        count: number;
        selected: boolean;
        ariaLabel: string;
        onClick: () => void;
        tooltipContent?: string;
        className?: string;
    }

    let { count, selected, ariaLabel, onClick, tooltipContent = ariaLabel, className = "" }: Props = $props();
    const overlayTarget = getAppRuntimeEnvironment().overlayTarget;
</script>

<Tooltip.Provider>
    <Tooltip.Root delayDuration={500}>
        <Tooltip.Trigger>
            {#snippet child({ props })}
                {@const { onclick: tooltipOnclick, ...restProps } = props}
                <Button
                    type="button"
                    class={`post-preview-replies-badge-button ${className}`}
                    {ariaLabel}
                    contentLayout="icon"
                    shape="rounded"
                    {selected}
                    onClick={(event) => {
                        onClick();
                        if (typeof tooltipOnclick === "function") {
                            tooltipOnclick(event);
                        }
                    }}
                    {...restProps}
                >
                    <span class="post-preview-replies-badge" aria-hidden="true">{count}</span>
                </Button>
            {/snippet}
        </Tooltip.Trigger>
        <Tooltip.Portal to={overlayTarget}>
            <Tooltip.Content sideOffset={8} class="tooltip-content post-preview-tooltip-content">
                {tooltipContent}
            </Tooltip.Content>
        </Tooltip.Portal>
    </Tooltip.Root>
</Tooltip.Provider>

<style>
    :global(.post-preview-replies-badge-button) {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        width: 28px;
        min-width: 28px;
        min-height: auto;
        padding: 0;
        color: var(--btn-post-preview-action);
        --btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));
        --button-selected-bg: var(
            --post-history-preview-footer-surface,
            var(--dialog-bg)
        );
        --button-hover-bg: var(
            --post-history-preview-footer-surface,
            var(--dialog-bg)
        );
        --button-selected-hover-bg: var(
            --post-history-preview-footer-surface,
            var(--dialog-bg)
        );
        background-color: var(
            --post-history-preview-footer-surface,
            var(--dialog-bg)
        );
    }

    .post-preview-replies-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 18px;
        height: 22px;
        padding: 0 3px;
        box-sizing: border-box;
        border-radius: var(--radius);
        background: transparent;
        color: var(--btn-post-preview-action);
        font-size: 0.8125rem;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        line-height: 22px;
        text-align: center;
    }

    :global(
            .post-preview-replies-badge-button.selected
                .post-preview-replies-badge
        ) {
        background-color: color-mix(
            in srgb,
            var(--post-history-preview-footer-surface, var(--dialog-bg)),
            var(--border-hr) 42%
        );
        color: var(--text);
    }

    @media (hover: hover) and (pointer: fine) {
        :global(
                .post-preview-replies-badge-button:hover:not(:disabled)
                    .post-preview-replies-badge
            ) {
            background-color: var(--btn-hover-bg);
            color: var(--text);
        }
    }
</style>
