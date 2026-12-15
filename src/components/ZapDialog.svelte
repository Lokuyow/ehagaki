<script lang="ts">
    import { onDestroy, onMount } from "svelte";
    import { Dialog } from "bits-ui";
    import { _ } from "svelte-i18n";
    import type { RxNostr } from "rx-nostr";
    import { nip19 } from "nostr-tools";
    import Button from "./Button.svelte";
    import DialogWrapper from "./DialogWrapper.svelte";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import QrCodeDisplay from "./QrCodeDisplay.svelte";
    import { authState } from "../stores/authStore.svelte";
    import { profileMetadataCache } from "../lib/profileMetadataCache.svelte";
    import { tryCopyToClipboard } from "../lib/utils/clipboardUtils";
    import { getSendableSatsRange } from "../lib/zap/lnurlPay";
    import {
        ZAP_AMOUNT_PRESETS,
        ZAP_COMMENT_FALLBACK_MAX_LENGTH,
        zapService as defaultZapService,
        type ZapService,
    } from "../lib/zap/zapService";
    import { getWebLnProvider, type WebLnProvider } from "../lib/zap/webln";
    import {
        createInitialZapPaymentState,
        type ZapDisplayError,
        type ZapPaymentState,
        type ZapReceiptStatus,
    } from "../lib/zap/zapPaymentState";
    import { createZapPaymentController } from "../lib/zap/zapPaymentController";
    import type { NostrEvent } from "../lib/types";

    interface Props {
        open?: boolean;
        target: NostrEvent;
        relayHints: string[];
        rxNostr?: RxNostr;
        service?: Pick<ZapService, "prepare" | "createInvoice"> & Partial<Pick<ZapService, "isInvoicePaid">>;
        getWebLn?: () => WebLnProvider | null;
        onOpenChange?: (open: boolean) => void;
    }

    let {
        open = $bindable(false),
        target,
        relayHints,
        rxNostr = undefined,
        service = defaultZapService,
        getWebLn = () => getWebLnProvider(),
        onOpenChange = undefined,
    }: Props = $props();

    let paymentState = $state.raw<ZapPaymentState>(createInitialZapPaymentState());
    let amountText = $state(String(ZAP_AMOUNT_PRESETS[0]));
    let comment = $state("");

    const ownerPubkey = authState.value.pubkey;
    const controller = createZapPaymentController({
        get target() { return target; },
        get relayHints() { return relayHints; },
        get rxNostr() { return rxNostr; },
        get service() { return service; },
        getWebLn: () => getWebLn(),
        isAlive: () => authState.value.pubkey === ownerPubkey,
        onStateChange: (next) => { paymentState = next; },
        onPreparedAmount: (amountSats) => { amountText = String(amountSats); },
    });

    const recipientName = $derived.by(() => {
        const profile = profileMetadataCache.getReactiveEntry(target.pubkey)?.profile;
        const name = profile?.displayName || profile?.name;
        if (name) return name;
        try {
            const npub = nip19.npubEncode(target.pubkey);
            return `${npub.slice(0, 12)}…${npub.slice(-4)}`;
        } catch {
            return target.pubkey.slice(0, 12);
        }
    });
    const preparation = $derived(paymentState.phase !== "loading" ? paymentState.preparation : null);
    const range = $derived(preparation ? getSendableSatsRange(preparation.lnurlPay) : null);
    const parsedAmount = $derived(/^\d{1,10}$/.test(amountText.trim()) ? Number(amountText.trim()) : NaN);
    const amountInRange = $derived(
        !!range && Number.isSafeInteger(parsedAmount) && parsedAmount >= range.minSats && parsedAmount <= range.maxSats,
    );
    const commentMaxLength = $derived(preparation?.lnurlPay.commentAllowed || ZAP_COMMENT_FALLBACK_MAX_LENGTH);
    const activeInvoice = $derived(
        paymentState.phase === "invoice" || paymentState.phase === "paid" ? paymentState.invoiceResult : null,
    );
    const lightningUri = $derived(activeInvoice ? `lightning:${activeInvoice.invoice}` : "");
    /** Second step of the completion view. The payment itself is always done there. */
    const receiptState = $derived<ZapReceiptStatus>(
        paymentState.phase === "paid" ? paymentState.receipt : "pending",
    );
    const receiptStateLabel = $derived({
        pending: $_("zap.progress.statePending"),
        done: $_("zap.progress.stateDone"),
        failed: $_("zap.progress.stateFailed"),
        unwatched: $_("zap.progress.stateUnwatched"),
    }[receiptState]);
    const formattedAmount = $derived(
        activeInvoice ? (activeInvoice.amountMsat / 1000).toLocaleString() : "",
    );

    function errorMessage(value: ZapDisplayError): string {
        return $_(value.messageKey ?? `zap.errors.${value.code}`);
    }

    function submit(event?: SubmitEvent): void {
        event?.preventDefault();
        controller.submit(parsedAmount, comment, amountInRange);
    }

    async function copyInvoice(): Promise<boolean> {
        if (paymentState.phase !== "invoice") return false;
        controller.noteWalletAction();
        return tryCopyToClipboard(paymentState.invoiceResult.invoice, "zap invoice");
    }

    function closeAfterPaying(): void {
        open = false;
        handleOpenChange(false);
    }

    function handleOpenChange(nextOpen: boolean): void {
        if (!nextOpen) {
            controller.stop();
            onOpenChange?.(false);
        }
    }

    onMount(() => {
        controller.prepare();
    });

    $effect(() => {
        // A different account must not keep paying or watching for the previous one.
        if (authState.value.pubkey !== ownerPubkey) {
            controller.stop();
            open = false;
            onOpenChange?.(false);
        }
    });

    onDestroy(() => {
        controller.dispose();
    });
</script>

<DialogWrapper
    bind:open
    onOpenChange={handleOpenChange}
    title={$_("zap.title")}
    description={$_("zap.description")}
    contentClass="zap-dialog"
    overlayClass="zap-dialog-overlay"
    footerVariant="close-button"
>
    <div class="zap-dialog-body" data-testid="zap-dialog" data-phase={paymentState.phase}>
        <div class="zap-heading">
            <h2>{$_("zap.title")}</h2>
            <p class="zap-recipient">
                <span class="zap-recipient-name">{recipientName}</span>
                {#if preparation?.lightningAddress}
                    <span class="zap-recipient-address">{preparation.lightningAddress}</span>
                {/if}
            </p>
        </div>

        {#if paymentState.phase === "loading"}
            <div class="zap-status" role="status">
                <LoadingPlaceholder text={$_("zap.loading")} showLoader={true} />
            </div>
        {:else if paymentState.phase === "unavailable"}
            <div class="zap-error" role="alert" data-testid="zap-error">
                <p>{errorMessage(paymentState.error)}</p>
                {#if paymentState.error.reason}<p class="zap-error-reason">{paymentState.error.reason}</p>{/if}
            </div>
            {#if paymentState.retryable}
                <Button type="button" variant="secondary" shape="rounded" className="zap-retry-button" onClick={() => controller.prepare()}>
                    {$_("zap.retry")}
                </Button>
            {/if}
        {:else if paymentState.phase === "input" || paymentState.phase === "invoicing"}
            <form class="zap-form" onsubmit={submit} novalidate>
                <fieldset class="zap-amount-fieldset" disabled={paymentState.phase === "invoicing"}>
                    <legend>{$_("zap.amount")}</legend>
                    <div class="zap-presets">
                        {#each ZAP_AMOUNT_PRESETS as preset (preset)}
                            {@const outOfRange = !!range && (preset < range.minSats || preset > range.maxSats)}
                            <button
                                type="button"
                                class="zap-preset"
                                class:selected={parsedAmount === preset}
                                aria-pressed={parsedAmount === preset}
                                disabled={outOfRange}
                                onclick={() => { amountText = String(preset); controller.clearInputError(); }}
                            >{preset.toLocaleString()}</button>
                        {/each}
                    </div>
                    <label class="zap-field">
                        <span>{$_("zap.customAmount")}</span>
                        <span class="zap-amount-input">
                            <input
                                type="text"
                                inputmode="numeric"
                                pattern="[0-9]*"
                                autocomplete="off"
                                bind:value={amountText}
                                aria-invalid={!amountInRange}
                                aria-describedby="zap-amount-range"
                                data-testid="zap-amount-input"
                            />
                            <span aria-hidden="true">sats</span>
                        </span>
                    </label>
                    {#if range}
                        <p id="zap-amount-range" class="zap-hint" class:invalid={!amountInRange}>
                            {$_("zap.amountRange", { values: { min: range.minSats.toLocaleString(), max: range.maxSats.toLocaleString() } })}
                        </p>
                    {/if}
                    <label class="zap-field">
                        <span>{$_("zap.comment")}</span>
                        <textarea
                            rows="2"
                            maxlength={commentMaxLength}
                            bind:value={comment}
                            placeholder={$_("zap.commentPlaceholder")}
                            data-testid="zap-comment-input"
                        ></textarea>
                    </label>
                </fieldset>
                {#if paymentState.error}
                    <div class="zap-error" role="alert" data-testid="zap-error">
                        <p>{errorMessage(paymentState.error)}</p>
                        {#if paymentState.error.reason}<p class="zap-error-reason">{paymentState.error.reason}</p>{/if}
                    </div>
                {/if}
                <Button
                    type="submit"
                    variant="primary"
                    shape="rounded"
                    className="zap-submit-button"
                    disabled={paymentState.phase === "invoicing" || !amountInRange}
                    data-testid="zap-submit"
                >
                    {#if paymentState.phase === "invoicing"}
                        {$_("zap.creatingInvoice")}
                    {:else}
                        {$_("zap.send", { values: { amount: Number.isFinite(parsedAmount) ? parsedAmount.toLocaleString() : "-" } })}
                    {/if}
                </Button>
            </form>
        {:else if paymentState.phase === "invoice"}
            <div class="zap-invoice" data-testid="zap-invoice">
                <p class="zap-invoice-amount">{$_("zap.invoiceAmount", { values: { amount: formattedAmount } })}</p>
                <a class="zap-qr-link" href={lightningUri} aria-label={$_("zap.openWallet")} onclick={() => controller.noteWalletAction()} data-testid="zap-qr-link">
                    <QrCodeDisplay value={lightningUri} label={$_("zap.qrLabel")} />
                </a>
                <div class="zap-invoice-row">
                    <input
                        type="text"
                        readonly
                        value={paymentState.invoiceResult.invoice}
                        spellcheck="false"
                        autocomplete="off"
                        aria-label={$_("zap.invoice")}
                        data-testid="zap-invoice-text"
                    />
                    <Button
                        type="button"
                        variant="copy"
                        shape="square"
                        contentLayout="icon"
                        className="zap-copy-button"
                        ariaLabel={$_("zap.copyInvoice")}
                        floatingMessage={$_("common.copySuccess")}
                        onClick={copyInvoice}
                        data-testid="zap-copy-invoice"
                    >
                        <div class="zap-copy-icon svg-icon" aria-hidden="true"></div>
                    </Button>
                </div>
                <div class="zap-invoice-actions">
                    {#if paymentState.webLnAvailable}
                        <Button
                            type="button"
                            variant="primary"
                            shape="rounded"
                            disabled={paymentState.webLnPaying}
                            onClick={() => controller.payWithWallet()}
                            data-testid="zap-webln-pay"
                        >
                            {paymentState.webLnPaying ? $_("zap.paying") : $_("zap.payWithWebln")}
                        </Button>
                    {/if}
                    <a class="zap-open-wallet" href={lightningUri} data-testid="zap-open-wallet" onclick={() => controller.noteWalletAction()}>{$_("zap.openWallet")}</a>
                </div>
                {#if paymentState.error}
                    <div class="zap-error" role="alert" data-testid="zap-error"><p>{errorMessage(paymentState.error)}</p></div>
                {/if}
                <div class="zap-status" role="status">
                    {#if paymentState.watch === "watchEnded"}
                        {$_("zap.receiptNotConfirmed")}
                    {:else if paymentState.watch === "watching"}
                        <LoadingPlaceholder text={$_("zap.waitingPayment")} showLoader={true} variant="spinner" loaderSize={18} />
                    {:else}
                        {$_("zap.payInWallet")}
                    {/if}
                </div>
                {#if paymentState.showPaidElsewhereHint}
                    <div class="zap-paid-elsewhere" data-testid="zap-paid-elsewhere">
                        <p>{$_("zap.paidElsewhereHint")}</p>
                        <Button type="button" variant="primary" shape="rounded" onClick={closeAfterPaying} data-testid="zap-close-after-paying">
                            {$_("zap.closeAfterPaying")}
                        </Button>
                    </div>
                {/if}
                <Button type="button" variant="secondary" shape="rounded" className="zap-back-button" onClick={() => controller.backToInput()}>
                    {$_("zap.changeAmount")}
                </Button>
            </div>
        {:else if paymentState.phase === "paid"}
            <!-- One layout for every receipt state, so a late receipt only updates the second row in place. -->
            <div class="zap-paid" data-testid="zap-paid" data-receipt-state={receiptState}>
                <div class="zap-paid-icon svg-icon" aria-hidden="true"></div>
                <p class="zap-paid-amount">{$_("zap.progress.sent", { values: { amount: formattedAmount } })}</p>
                <ol class="zap-steps" aria-live="polite">
                    <li class="zap-step" data-step="payment" data-state="done">
                        <span class="zap-step-mark" aria-hidden="true"><span class="zap-step-check svg-icon"></span></span>
                        <span class="zap-step-label">{$_("zap.progress.payment")}</span>
                        <span class="zap-step-state">{$_("zap.progress.stateDone")}</span>
                    </li>
                    <li class="zap-step" data-step="receipt" data-state={receiptState} data-testid="zap-step-receipt">
                        <span class="zap-step-mark" aria-hidden="true">
                            {#if receiptState === "pending"}
                                <LoadingPlaceholder text={false} showLoader={true} variant="spinner" loaderSize={14} ariaHidden={true} />
                            {:else if receiptState === "done"}
                                <span class="zap-step-check svg-icon"></span>
                            {:else}
                                <span class="zap-step-dash"></span>
                            {/if}
                        </span>
                        <span class="zap-step-label">{$_("zap.progress.receipt")}</span>
                        <span class="zap-step-state">{receiptStateLabel}</span>
                    </li>
                </ol>
                <p class="zap-steps-note">{$_(`zap.progress.note.${receiptState}`)}</p>
            </div>
        {/if}
    </div>

    {#snippet footer()}
        <Dialog.Close>
            {#snippet child({ props })}
                <Button {...props} className="modal-close" shape="square" ariaLabel={$_("global.close")}>
                    <div class="xmark-icon svg-icon" aria-label={$_("global.close")}></div>
                </Button>
            {/snippet}
        </Dialog.Close>
    {/snippet}
</DialogWrapper>

<style>
    .xmark-icon {
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    /* Zap opens from the history, notification and target dialogs, which are
       separate dialog roots on the same base layer. Raise it above them so its
       overlay dims the dialog underneath. */
    :global(.dialog-overlay.zap-dialog-overlay) {
        z-index: 120;
    }

    :global(.dialog.zap-dialog) {
        max-width: min(420px, calc(100% - 10px));
        z-index: 121;
    }

    .zap-dialog-body {
        display: flex;
        flex-direction: column;
        gap: 12px;
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
        text-align: start;
    }

    .zap-heading h2 {
        margin: 0;
        font-size: 1.1rem;
    }

    .zap-recipient {
        display: flex;
        flex-wrap: wrap;
        gap: 0 8px;
        margin: 4px 0 0;
        min-width: 0;
        color: var(--text-muted);
        font-size: 0.9rem;
    }

    .zap-recipient-name {
        color: var(--text);
        font-weight: 600;
        overflow-wrap: anywhere;
    }

    .zap-recipient-address {
        overflow-wrap: anywhere;
    }

    .zap-form,
    .zap-invoice {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
    }

    .zap-amount-fieldset {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
    }

    .zap-amount-fieldset legend {
        padding: 0;
        margin-bottom: 6px;
        font-weight: 600;
    }

    .zap-presets {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
    }

    .zap-preset {
        min-width: 0;
        min-height: 40px;
        padding: 6px 4px;
        border: 1px solid var(--border-hr);
        border-radius: 6px;
        background: transparent;
        color: var(--text);
        font: inherit;
        cursor: pointer;
    }

    .zap-preset.selected {
        border-color: var(--accent-color);
        background: color-mix(in srgb, var(--accent-color) 16%, transparent);
        font-weight: 600;
    }

    .zap-preset:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }

    .zap-field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
        font-size: 0.9rem;
    }

    .zap-amount-input {
        display: flex;
        align-items: center;
        gap: 6px;
    }

    .zap-field input,
    .zap-field textarea,
    .zap-invoice-row input {
        flex: 1 1 auto;
        min-width: 0;
        box-sizing: border-box;
        padding: 8px;
        border: 1px solid var(--border-hr);
        border-radius: 6px;
        background: var(--dialog-bg);
        color: var(--text);
        font: inherit;
        font-size: 1rem;
    }

    .zap-field textarea {
        resize: vertical;
    }

    .zap-field input[aria-invalid="true"] {
        border-color: var(--danger);
    }

    .zap-hint {
        margin: 0;
        color: var(--text-muted);
        font-size: 0.82rem;
    }

    .zap-hint.invalid {
        color: var(--danger);
    }

    .zap-error {
        color: var(--danger);
        font-size: 0.9rem;
        overflow-wrap: anywhere;
    }

    .zap-error p {
        margin: 0;
    }

    .zap-error-reason {
        margin-top: 4px;
        color: var(--text-muted);
    }

    .zap-invoice-amount {
        margin: 0;
        font-weight: 600;
        text-align: center;
    }

    .zap-qr-link {
        display: block;
        width: 100%;
    }

    .zap-invoice-row {
        display: flex;
        align-items: stretch;
        gap: 6px;
        min-width: 0;
    }

    .zap-invoice-row input {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
        font-size: 0.82rem;
    }

    .zap-copy-icon {
        width: 18px;
        height: 18px;
        mask-image: url("/icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .zap-invoice-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 8px 16px;
    }

    .zap-open-wallet {
        color: var(--accent-color);
    }

    .zap-status {
        display: flex;
        justify-content: center;
        color: var(--text-muted);
        font-size: 0.9rem;
    }

    .zap-paid {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        padding: 16px 0;
    }

    .zap-paid-amount {
        margin: 0;
        font-weight: 600;
        text-align: center;
    }

    .zap-steps {
        display: flex;
        flex-direction: column;
        gap: 6px;
        width: min(100%, 280px);
        margin: 4px 0 0;
        padding: 0;
        list-style: none;
    }

    .zap-step {
        display: grid;
        grid-template-columns: 20px minmax(0, 1fr) auto;
        align-items: center;
        gap: 8px;
        min-height: 24px;
    }

    .zap-step-mark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
    }

    .zap-step-check {
        width: 20px;
        height: 20px;
        --svg: var(--accent-color);
        mask-image: url("/icons/check_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .zap-step-dash {
        width: 10px;
        height: 2px;
        border-radius: 1px;
        background: var(--text-muted);
    }

    .zap-step-state {
        color: var(--text-muted);
        font-size: 0.875rem;
        white-space: nowrap;
    }

    .zap-step[data-state="done"] .zap-step-state {
        color: var(--accent-color);
    }

    /* Room for the longest note, so switching states does not move the dialog. */
    .zap-steps-note {
        width: min(100%, 280px);
        min-height: calc(3 * 1.5em);
        margin: 0;
        color: var(--text-muted);
        font-size: 0.8125rem;
        line-height: 1.5;
    }

    .zap-paid-elsewhere {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 8px;
    }

    .zap-paid-elsewhere p {
        margin: 0;
        color: var(--text-muted);
        font-size: 0.875rem;
        text-align: center;
    }

    .zap-paid-icon {
        width: 48px;
        height: 48px;
        --svg: var(--accent-color);
        mask-image: url("/icons/bolt_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
    }
</style>
