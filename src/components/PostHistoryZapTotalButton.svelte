<script lang="ts">
    import { Tooltip } from "bits-ui";
    import { _ } from "svelte-i18n";
    import Button from "./Button.svelte";
    import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";
    import { formatCompactSats, msatToSats } from "../lib/zap/zapReceipt";

    interface Props {
        totalMsat: number;
        count: number;
        expanded: boolean;
        onToggle: () => void;
    }

    let { totalMsat, count, expanded, onToggle }: Props = $props();
    const overlayTarget = getAppRuntimeEnvironment().overlayTarget;
    const sats = $derived(msatToSats(totalMsat));
    const label = $derived(
        `${$_("zap.receipt.total", { values: { amount: sats.toLocaleString() } })} (${$_("zap.receipt.count", { values: { count } })})`,
    );
    const actionLabel = $derived($_(expanded ? "zap.receipt.hideDetails" : "zap.receipt.showDetails"));
</script>

<Tooltip.Provider>
    <Tooltip.Root delayDuration={500}>
        <Tooltip.Trigger>
            {#snippet child({ props })}
                {@const { onclick: tooltipOnclick, ...restProps } = props}
                <Button
                    type="button"
                    class="post-preview-zap-total-button"
                    ariaLabel={`${actionLabel}: ${label}`}
                    contentLayout="icon"
                    shape="rounded"
                    selected={expanded}
                    onClick={(event) => {
                        onToggle();
                        if (typeof tooltipOnclick === "function") tooltipOnclick(event);
                    }}
                    {...restProps}
                >
                    <span class="post-preview-zap-total" aria-hidden="true">
                        <span class="post-preview-zap-total-icon svg-icon"></span>
                        <span class="post-preview-zap-total-amount">{formatCompactSats(sats)}</span>
                    </span>
                </Button>
            {/snippet}
        </Tooltip.Trigger>
        <Tooltip.Portal to={overlayTarget}>
            <Tooltip.Content sideOffset={8} class="tooltip-content post-preview-tooltip-content">
                {label}
            </Tooltip.Content>
        </Tooltip.Portal>
    </Tooltip.Root>
</Tooltip.Provider>

<style>
    :global(.post-preview-zap-total-button) {
        width: 36px;
        min-width: 36px;
        min-height: auto;
        padding: 0;
        color: var(--btn-post-preview-action);
        --btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));
        background-color: var(--post-history-preview-footer-surface, var(--dialog-bg));
    }

    .post-preview-zap-total {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0;
        line-height: 1;
    }

    .post-preview-zap-total-icon {
        width: 16px;
        height: 16px;
        --svg: currentColor;
        mask-image: url("/icons/bolt_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .post-preview-zap-total-amount {
        max-width: 34px;
        overflow: hidden;
        font-size: 0.625rem;
        font-weight: 700;
        white-space: nowrap;
    }

    :global(.post-preview-zap-total-button.selected) {
        color: var(--text);
    }
</style>
