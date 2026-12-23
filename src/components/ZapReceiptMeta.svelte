<script lang="ts">
    import { _ } from "svelte-i18n";
    import { msatToSats } from "../lib/zap/zapReceipt";
    import type { ZapSignerStatus } from "../lib/zap/zapSignerDirectory.svelte";

    interface Props {
        amountMsat: number;
        /** Recipient label; omit to hide the "to" part. */
        recipientName?: string | null;
        signerStatus?: ZapSignerStatus;
    }

    let { amountMsat, recipientName = null, signerStatus = "unknown" }: Props = $props();
</script>

<!-- Inline items only: the parent row owns the flex layout and wrapping. -->
<span class="zap-receipt-amount">
    <span class="zap-receipt-icon svg-icon" aria-hidden="true"></span>
    <span>{$_("zap.receipt.amount", { values: { amount: msatToSats(amountMsat).toLocaleString() } })}</span>
</span>
{#if recipientName != null}
    <span class="zap-receipt-to" title={recipientName}>{$_("zap.receipt.to", { values: { name: recipientName } })}</span>
{/if}
{#if signerStatus === "mismatch"}
    <span class="zap-receipt-unverified" title={$_("zap.receipt.unverifiedTitle")}>{$_("zap.receipt.unverified")}</span>
{/if}

<style>
    .zap-receipt-amount {
        display: inline-flex;
        flex: none;
        align-items: center;
        gap: 2px;
        color: var(--text);
        font-weight: 600;
        white-space: nowrap;
    }

    .zap-receipt-icon {
        --icon-size: var(--zap-receipt-icon-size, 18px);
        --svg: currentColor;
        mask-image: url("/icons/bolt_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .zap-receipt-to {
        flex: 0 1 auto;
        max-width: 100%;
        min-width: 0;
        overflow: hidden;
        color: var(--text-muted);
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .zap-receipt-unverified {
        flex: none;
        padding: 0 6px;
        border: 1px solid currentColor;
        border-radius: var(--radius);
        color: var(--text-muted);
        font-size: 0.75rem;
    }
</style>
