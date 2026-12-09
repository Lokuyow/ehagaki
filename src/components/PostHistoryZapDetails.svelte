<script lang="ts">
    import { _ } from "svelte-i18n";
    import type { RxNostr } from "rx-nostr";
    import type { PostHistoryZapReadModel } from "../lib/postHistoryZapReadModel";
    import { msatToSats } from "../lib/zap/zapReceipt";
    import ZapReceiptSummary from "./ZapReceiptSummary.svelte";

    interface Props {
        readModel: PostHistoryZapReadModel;
        rxNostr?: RxNostr;
    }

    let { readModel, rxNostr }: Props = $props();
</script>

{#if readModel.count > 0}
    <section class="post-preview-zaps-panel" aria-label={$_("zap.receipt.detailsTitle")}>
        <p class="post-preview-zaps-total">
            {$_("zap.receipt.total", { values: { amount: msatToSats(readModel.totalMsat).toLocaleString() } })}
            <span class="post-preview-zaps-count">{$_("zap.receipt.count", { values: { count: readModel.count } })}</span>
        </p>
        <ul class="post-preview-zaps-list">
            {#each readModel.items as item (item.event.id)}
                <li>
                    <ZapReceiptSummary event={item.event} {rxNostr} showRecipient={false} verifySigner={false} />
                </li>
            {/each}
        </ul>
    </section>
{/if}

<style>
    .post-preview-zaps-panel {
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
        padding: 4px 1rem 8px;
    }

    .post-preview-zaps-total {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 8px;
        margin: 0;
        color: var(--text);
        font-size: 0.875rem;
        font-weight: 600;
    }

    .post-preview-zaps-count {
        color: var(--text-muted);
        font-weight: 400;
    }

    .post-preview-zaps-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
    }
</style>
