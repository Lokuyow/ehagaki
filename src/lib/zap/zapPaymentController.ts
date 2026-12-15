import type { RxNostr } from "rx-nostr";
import { getSendableSatsRange } from "./lnurlPay";
import { payWithWebLn, type WebLnProvider } from "./webln";
import { ZAP_RECEIPT_WATCH_TIMEOUT_MS, watchZapReceipt } from "./zapReceiptWatcher";
import {
    ZAP_AMOUNT_PRESETS,
    type ZapInvoiceResult,
    type ZapPreparation,
    type ZapService,
} from "./zapService";
import {
    ZAP_INVOICE_VERIFY_INTERVAL_MS,
    ZAP_PAID_ELSEWHERE_HINT_DELAY_MS,
    createInitialZapPaymentState,
    reduceZapPaymentState,
    toZapDisplayError,
    type ZapPaymentEffect,
    type ZapPaymentEvent,
    type ZapPaymentState,
} from "./zapPaymentState";
import type { NostrEvent } from "../types";

export type ZapPaymentService = Pick<ZapService, "prepare" | "createInvoice">
    & Partial<Pick<ZapService, "isInvoicePaid">>;

export interface ZapPaymentControllerOptions {
    target: NostrEvent;
    relayHints: string[];
    rxNostr?: RxNostr;
    service: ZapPaymentService;
    getWebLn: () => WebLnProvider | null;
    isAlive?: () => boolean;
    onStateChange: (state: ZapPaymentState) => void;
    onPreparedAmount?: (amountSats: number) => void;
    payWithWebLnFn?: typeof payWithWebLn;
    watchZapReceiptFn?: typeof watchZapReceipt;
    now?: () => number;
    hintDelayMs?: number;
    verifyIntervalMs?: number;
    receiptWatchTimeoutMs?: number;
}

interface ActiveMonitor {
    stopReceipt: (() => void) | null;
    verifyTimer?: ReturnType<typeof setTimeout>;
    verifyController: AbortController | null;
}

export interface ZapPaymentController {
    getState(): ZapPaymentState;
    getActiveMonitorCount(): number;
    prepare(): void;
    submit(amountSats: number, comment: string, validRange: boolean): void;
    clearInputError(): void;
    backToInput(): void;
    noteWalletAction(): void;
    payWithWallet(): void;
    stop(): void;
    dispose(): void;
}

/**
 * Coordinates timers, AbortControllers, receipt watchers, LUD-21 polling, and WebLN calls
 * for `reduceZapPaymentState`.
 */
export function createZapPaymentController(options: ZapPaymentControllerOptions): ZapPaymentController {
    const payWithWebLnFn = options.payWithWebLnFn ?? payWithWebLn;
    const watchZapReceiptFn = options.watchZapReceiptFn ?? watchZapReceipt;
    const now = options.now ?? Date.now;
    const hintDelayMs = options.hintDelayMs ?? ZAP_PAID_ELSEWHERE_HINT_DELAY_MS;
    const verifyIntervalMs = options.verifyIntervalMs ?? ZAP_INVOICE_VERIFY_INTERVAL_MS;
    const receiptWatchTimeoutMs = options.receiptWatchTimeoutMs ?? ZAP_RECEIPT_WATCH_TIMEOUT_MS;

    let state: ZapPaymentState = createInitialZapPaymentState();
    let disposed = false;
    let epoch = 0;
    let operationController: AbortController | null = null;
    let hintTimer: ReturnType<typeof setTimeout> | undefined;

    const monitors = new Map<ZapInvoiceResult, ActiveMonitor>();
    const webLnProviders = new WeakMap<ZapInvoiceResult, WebLnProvider>();

    function isRunActive(expectedEpoch: number): boolean {
        return !disposed && epoch === expectedEpoch && (options.isAlive ? options.isAlive() : true);
    }

    function stopHintTimer(): void {
        if (hintTimer !== undefined) clearTimeout(hintTimer);
        hintTimer = undefined;
    }

    function pruneMonitor(invoiceResult: ZapInvoiceResult): void {
        const monitor = monitors.get(invoiceResult);
        if (!monitor) return;
        if (monitor.stopReceipt === null && monitor.verifyTimer === undefined && monitor.verifyController === null) {
            monitors.delete(invoiceResult);
        }
    }

    function getOrCreateMonitor(invoiceResult: ZapInvoiceResult): ActiveMonitor {
        let monitor = monitors.get(invoiceResult);
        if (!monitor) {
            monitor = { stopReceipt: null, verifyController: null };
            monitors.set(invoiceResult, monitor);
        }
        return monitor;
    }

    function stopReceiptWatch(invoiceResult: ZapInvoiceResult): void {
        const monitor = monitors.get(invoiceResult);
        if (!monitor) return;
        const stopReceipt = monitor.stopReceipt;
        monitor.stopReceipt = null;
        stopReceipt?.();
        pruneMonitor(invoiceResult);
    }

    function stopLud21Poll(invoiceResult: ZapInvoiceResult): void {
        const monitor = monitors.get(invoiceResult);
        if (!monitor) return;
        if (monitor.verifyTimer !== undefined) clearTimeout(monitor.verifyTimer);
        monitor.verifyTimer = undefined;
        monitor.verifyController?.abort();
        monitor.verifyController = null;
        pruneMonitor(invoiceResult);
    }

    function stopMonitor(invoiceResult: ZapInvoiceResult): void {
        const monitor = monitors.get(invoiceResult);
        if (!monitor) return;
        if (monitor.verifyTimer !== undefined) clearTimeout(monitor.verifyTimer);
        monitor.verifyTimer = undefined;
        monitor.verifyController?.abort();
        monitor.verifyController = null;
        const stopReceipt = monitor.stopReceipt;
        monitor.stopReceipt = null;
        stopReceipt?.();
        monitors.delete(invoiceResult);
    }

    function abortOperation(): void {
        operationController?.abort();
        operationController = null;
    }

    function stopOperations(): void {
        abortOperation();
        stopHintTimer();
        for (const invoiceResult of [...monitors.keys()]) {
            stopMonitor(invoiceResult);
        }
    }

    function dispatch(event: ZapPaymentEvent): void {
        if (disposed) return;
        const currentEpoch = epoch;
        const prevState = state;
        const { state: nextState, effects } = reduceZapPaymentState(prevState, event);
        if (nextState !== prevState) {
            state = nextState;
            options.onStateChange(nextState);
        }
        for (const effect of effects) {
            if (!isRunActive(currentEpoch)) break;
            runEffect(effect, currentEpoch);
        }
    }

    async function runPrepare(expectedEpoch: number): Promise<void> {
        abortOperation();
        const controller = new AbortController();
        operationController = controller;
        try {
            const preparation = await options.service.prepare({
                target: options.target,
                relayHints: options.relayHints,
                rxNostr: options.rxNostr,
                signal: controller.signal,
            });
            if (controller.signal.aborted || !isRunActive(expectedEpoch)) return;
            if (operationController === controller) operationController = null;
            const { minSats, maxSats } = getSendableSatsRange(preparation.lnurlPay);
            dispatch({ type: "prepareSucceeded", preparation, minSats, maxSats });
            if (minSats <= maxSats && isRunActive(expectedEpoch)) {
                const preset = ZAP_AMOUNT_PRESETS.find((value) => value >= minSats && value <= maxSats);
                options.onPreparedAmount?.(preset ?? minSats);
            }
        } catch (caught) {
            if (controller.signal.aborted || !isRunActive(expectedEpoch)) return;
            if (operationController === controller) operationController = null;
            dispatch({ type: "prepareFailed", error: toZapDisplayError(caught) });
        } finally {
            if (operationController === controller) operationController = null;
        }
    }

    async function runCreateInvoice(
        expectedEpoch: number,
        preparation: ZapPreparation,
        amountSats: number,
        comment: string,
    ): Promise<void> {
        abortOperation();
        const controller = new AbortController();
        operationController = controller;
        try {
            const invoiceResult = await options.service.createInvoice({
                preparation,
                amountSats,
                comment,
                isCurrent: () => isRunActive(expectedEpoch) && !controller.signal.aborted,
                signal: controller.signal,
            });
            if (controller.signal.aborted || !isRunActive(expectedEpoch)) return;
            if (operationController === controller) operationController = null;
            const webLn = options.getWebLn();
            if (webLn) webLnProviders.set(invoiceResult, webLn);
            dispatch({
                type: "invoiceCreated",
                invoiceResult,
                hasRelayRuntime: Boolean(options.rxNostr),
                canVerify: Boolean(options.service.isInvoicePaid),
                webLnAvailable: Boolean(webLn),
            });
        } catch (caught) {
            if (controller.signal.aborted || !isRunActive(expectedEpoch)) return;
            if (operationController === controller) operationController = null;
            dispatch({ type: "invoiceFailed", error: toZapDisplayError(caught) });
        } finally {
            if (operationController === controller) operationController = null;
        }
    }

    function startReceiptWatch(
        expectedEpoch: number,
        preparation: ZapPreparation,
        invoiceResult: ZapInvoiceResult,
    ): void {
        if (!options.rxNostr) return;
        const monitor = getOrCreateMonitor(invoiceResult);
        monitor.stopReceipt?.();
        let finished = false;
        const stop = watchZapReceiptFn({
            rxNostr: options.rxNostr,
            relays: preparation.relays,
            invoice: invoiceResult.invoice,
            zapRequestId: invoiceResult.zapRequest.id,
            receiptSignerPubkey: preparation.lnurlPay.nostrPubkey,
            targetEventId: preparation.target.id,
            recipientPubkey: preparation.recipientPubkey,
            sinceSec: invoiceResult.zapRequest.created_at,
            timeoutMs: receiptWatchTimeoutMs,
            onPaid: () => {
                finished = true;
                if (monitors.get(invoiceResult) === monitor) {
                    monitor.stopReceipt = null;
                    pruneMonitor(invoiceResult);
                }
                if (!isRunActive(expectedEpoch)) return;
                dispatch({ type: "receiptMatched", invoiceResult });
            },
            onTimeout: () => {
                finished = true;
                if (monitors.get(invoiceResult) === monitor) {
                    monitor.stopReceipt = null;
                    pruneMonitor(invoiceResult);
                }
                if (!isRunActive(expectedEpoch)) return;
                dispatch({ type: "watchTimeout", invoiceResult });
            },
        });
        if (!finished && monitors.get(invoiceResult) === monitor && isRunActive(expectedEpoch)) {
            monitor.stopReceipt = stop;
        } else {
            stop();
        }
    }

    function startLud21Poll(expectedEpoch: number, invoiceResult: ZapInvoiceResult): void {
        if (!invoiceResult.verifyUrl || !options.service.isInvoicePaid) return;
        const monitor = getOrCreateMonitor(invoiceResult);
        const deadline = now() + receiptWatchTimeoutMs;
        const poll = async () => {
            monitor.verifyTimer = undefined;
            if (!isRunActive(expectedEpoch) || monitors.get(invoiceResult) !== monitor) return;
            const controller = new AbortController();
            monitor.verifyController = controller;
            const paid = await options.service.isInvoicePaid!(invoiceResult, controller.signal).catch(() => false);
            if (controller.signal.aborted || !isRunActive(expectedEpoch) || monitors.get(invoiceResult) !== monitor) return;
            monitor.verifyController = null;
            if (paid) {
                dispatch({ type: "lud21Paid", invoiceResult });
                return;
            }
            if (now() < deadline) {
                monitor.verifyTimer = setTimeout(poll, verifyIntervalMs);
            } else {
                pruneMonitor(invoiceResult);
                dispatch({ type: "verifyEnded", invoiceResult });
            }
        };
        monitor.verifyTimer = setTimeout(poll, verifyIntervalMs);
    }

    function startHintTimer(expectedEpoch: number, invoiceResult: ZapInvoiceResult): void {
        stopHintTimer();
        hintTimer = setTimeout(() => {
            hintTimer = undefined;
            if (!isRunActive(expectedEpoch)) return;
            dispatch({ type: "hintTimerFired", invoiceResult });
        }, hintDelayMs);
    }

    async function runWebLnPay(expectedEpoch: number, invoiceResult: ZapInvoiceResult): Promise<void> {
        const provider = webLnProviders.get(invoiceResult);
        if (!provider) {
            if (isRunActive(expectedEpoch)) dispatch({ type: "weblnFailed", invoiceResult });
            return;
        }
        try {
            await payWithWebLnFn(provider, invoiceResult.invoice);
            if (!isRunActive(expectedEpoch)) return;
            dispatch({ type: "weblnSucceeded", invoiceResult });
        } catch {
            if (!isRunActive(expectedEpoch)) return;
            dispatch({ type: "weblnFailed", invoiceResult });
        }
    }

    function runEffect(effect: ZapPaymentEffect, expectedEpoch: number): void {
        switch (effect.type) {
            case "stopAll":
                stopOperations();
                return;
            case "runPrepare":
                void runPrepare(expectedEpoch);
                return;
            case "runCreateInvoice":
                void runCreateInvoice(expectedEpoch, effect.preparation, effect.amountSats, effect.comment);
                return;
            case "startReceiptWatch":
                startReceiptWatch(expectedEpoch, effect.preparation, effect.invoiceResult);
                return;
            case "startLud21Poll":
                startLud21Poll(expectedEpoch, effect.invoiceResult);
                return;
            case "stopReceiptWatch":
                stopReceiptWatch(effect.invoiceResult);
                return;
            case "stopLud21Poll":
                stopLud21Poll(effect.invoiceResult);
                return;
            case "stopMonitor":
                stopMonitor(effect.invoiceResult);
                return;
            case "startHintTimer":
                startHintTimer(expectedEpoch, effect.invoiceResult);
                return;
            case "stopHintTimer":
                stopHintTimer();
                return;
            case "abortCreateInvoice":
                abortOperation();
                return;
            case "runWebLnPay":
                void runWebLnPay(expectedEpoch, effect.invoiceResult);
                return;
        }
    }

    return {
        getState: () => state,
        getActiveMonitorCount: () => monitors.size,
        prepare: () => {
            if (disposed || (options.isAlive && !options.isAlive())) return;
            dispatch({ type: "prepareStarted" });
        },
        submit: (amountSats, comment, validRange) => {
            if (disposed || (options.isAlive && !options.isAlive())) return;
            dispatch({ type: "submitAmount", amountSats, comment, validRange });
        },
        clearInputError: () => {
            dispatch({ type: "clearInputError" });
        },
        backToInput: () => {
            dispatch({ type: "backToInput" });
        },
        noteWalletAction: () => {
            dispatch({ type: "walletAction" });
        },
        payWithWallet: () => {
            if (disposed || (options.isAlive && !options.isAlive())) return;
            dispatch({ type: "weblnRequested" });
        },
        stop: () => {
            epoch += 1;
            stopOperations();
        },
        dispose: () => {
            disposed = true;
            epoch += 1;
            stopOperations();
        },
    };
}
