import { ZapError, type ZapErrorCode } from "./lnurlPay";
import type { ZapInvoiceResult, ZapPreparation } from "./zapService";

/** After this, explain that a payment made in a wallet may not be confirmed here. */
export const ZAP_PAID_ELSEWHERE_HINT_DELAY_MS = 20_000;
export const ZAP_INVOICE_VERIFY_INTERVAL_MS = 4_000;

export type ZapInvoiceWatchStatus = "watching" | "watchEnded" | "unwatched";
export type ZapReceiptStatus = "pending" | "done" | "failed" | "unwatched";

export interface ZapDisplayError {
    readonly code: ZapErrorCode | "webln_failed";
    readonly reason?: string;
    readonly messageKey?: string;
}

export interface BackgroundInvoiceState {
    readonly result: ZapInvoiceResult;
    readonly watch: ZapInvoiceWatchStatus;
    readonly verifying: boolean;
    readonly webLnPaying: boolean;
}

export type ZapPaymentState =
    | {
        readonly phase: "loading";
    }
    | {
        readonly phase: "unavailable";
        readonly preparation: ZapPreparation | null;
        readonly error: ZapDisplayError;
        readonly retryable: boolean;
    }
    | {
        readonly phase: "input";
        readonly preparation: ZapPreparation;
        readonly error: ZapDisplayError | null;
        readonly backgroundInvoices: readonly BackgroundInvoiceState[];
    }
    | {
        readonly phase: "invoicing";
        readonly preparation: ZapPreparation;
        readonly error: null;
        readonly backgroundInvoices: readonly BackgroundInvoiceState[];
    }
    | {
        readonly phase: "invoice";
        readonly preparation: ZapPreparation;
        readonly invoiceResult: ZapInvoiceResult;
        readonly watch: ZapInvoiceWatchStatus;
        readonly verifying: boolean;
        readonly webLnAvailable: boolean;
        readonly webLnPaying: boolean;
        readonly showPaidElsewhereHint: boolean;
        readonly hintStarted: boolean;
        readonly error: ZapDisplayError | null;
        readonly backgroundInvoices: readonly BackgroundInvoiceState[];
    }
    | {
        readonly phase: "paid";
        readonly preparation: ZapPreparation;
        readonly invoiceResult: ZapInvoiceResult;
        readonly receipt: ZapReceiptStatus;
    };

export type ZapPaymentEvent =
    | { readonly type: "prepareStarted" }
    | {
        readonly type: "prepareSucceeded";
        readonly preparation: ZapPreparation;
        readonly minSats: number;
        readonly maxSats: number;
    }
    | { readonly type: "prepareFailed"; readonly error: ZapDisplayError }
    | { readonly type: "clearInputError" }
    | {
        readonly type: "submitAmount";
        readonly amountSats: number;
        readonly comment: string;
        readonly validRange: boolean;
    }
    | {
        readonly type: "invoiceCreated";
        readonly invoiceResult: ZapInvoiceResult;
        readonly hasRelayRuntime: boolean;
        readonly canVerify: boolean;
        readonly webLnAvailable: boolean;
    }
    | { readonly type: "invoiceFailed"; readonly error: ZapDisplayError }
    | { readonly type: "backToInput" }
    | { readonly type: "walletAction" }
    | { readonly type: "hintTimerFired"; readonly invoiceResult: ZapInvoiceResult }
    | { readonly type: "weblnRequested" }
    | { readonly type: "weblnSucceeded"; readonly invoiceResult: ZapInvoiceResult }
    | { readonly type: "weblnFailed"; readonly invoiceResult: ZapInvoiceResult }
    | { readonly type: "lud21Paid"; readonly invoiceResult: ZapInvoiceResult }
    | { readonly type: "receiptMatched"; readonly invoiceResult: ZapInvoiceResult }
    | { readonly type: "watchTimeout"; readonly invoiceResult: ZapInvoiceResult }
    | { readonly type: "verifyEnded"; readonly invoiceResult: ZapInvoiceResult };

export type ZapPaymentEffect =
    | { readonly type: "stopAll" }
    | { readonly type: "runPrepare" }
    | {
        readonly type: "runCreateInvoice";
        readonly preparation: ZapPreparation;
        readonly amountSats: number;
        readonly comment: string;
    }
    | {
        readonly type: "startReceiptWatch";
        readonly preparation: ZapPreparation;
        readonly invoiceResult: ZapInvoiceResult;
    }
    | { readonly type: "startLud21Poll"; readonly invoiceResult: ZapInvoiceResult }
    | { readonly type: "stopReceiptWatch"; readonly invoiceResult: ZapInvoiceResult }
    | { readonly type: "stopLud21Poll"; readonly invoiceResult: ZapInvoiceResult }
    | { readonly type: "stopMonitor"; readonly invoiceResult: ZapInvoiceResult }
    | { readonly type: "startHintTimer"; readonly invoiceResult: ZapInvoiceResult }
    | { readonly type: "stopHintTimer" }
    | { readonly type: "abortCreateInvoice" }
    | { readonly type: "runWebLnPay"; readonly invoiceResult: ZapInvoiceResult };

export interface ZapPaymentTransition {
    readonly state: ZapPaymentState;
    readonly effects: readonly ZapPaymentEffect[];
}

const RETRYABLE_PREPARE_ERRORS: ReadonlySet<string> = new Set([
    "profile_not_found",
    "lnurl_fetch_failed",
    "lnurl_invalid_response",
    "zap_error",
]);

export function createInitialZapPaymentState(): ZapPaymentState {
    return { phase: "loading" };
}

export function isRetryableZapPrepareError(code: ZapDisplayError["code"]): boolean {
    return RETRYABLE_PREPARE_ERRORS.has(code);
}

export function toZapDisplayError(caught: unknown): ZapDisplayError {
    if (caught instanceof ZapError) {
        return { code: caught.code, reason: caught.reason, messageKey: caught.messageKey };
    }
    return { code: "zap_error" };
}

function noOp(state: ZapPaymentState): ZapPaymentTransition {
    return { state, effects: [] };
}

function watchToReceiptStatus(watch: ZapInvoiceWatchStatus): Exclude<ZapReceiptStatus, "done"> {
    if (watch === "watching") return "pending";
    if (watch === "watchEnded") return "failed";
    return "unwatched";
}

function isInvoiceWorthTracking(entry: BackgroundInvoiceState): boolean {
    return entry.watch === "watching" || entry.verifying || entry.webLnPaying;
}

function updateBackgroundInvoice(
    list: readonly BackgroundInvoiceState[],
    invoiceResult: ZapInvoiceResult,
    updater: (entry: BackgroundInvoiceState) => BackgroundInvoiceState,
): readonly BackgroundInvoiceState[] | null {
    const index = list.findIndex((entry) => entry.result === invoiceResult);
    if (index === -1) return null;
    const nextEntry = updater(list[index]);
    if (isInvoiceWorthTracking(nextEntry)) {
        return list.map((entry, idx) => (idx === index ? nextEntry : entry));
    }
    return list.filter((_, idx) => idx !== index);
}

type InvoiceTrackingPhase = Extract<ZapPaymentState, { phase: "input" | "invoicing" | "invoice" }>;

function isInvoiceTrackingPhase(state: ZapPaymentState): state is InvoiceTrackingPhase {
    return state.phase === "input" || state.phase === "invoicing" || state.phase === "invoice";
}

function completePayment(
    state: InvoiceTrackingPhase,
    invoiceResult: ZapInvoiceResult,
    via: "receipt" | "webln" | "lud21",
): ZapPaymentTransition {
    const isDisplayed = state.phase === "invoice" && state.invoiceResult === invoiceResult;
    const bgEntry = isDisplayed ? undefined : state.backgroundInvoices.find((entry) => entry.result === invoiceResult);
    if (!isDisplayed && !bgEntry) return noOp(state);

    const targetWatch = isDisplayed ? state.watch : bgEntry!.watch;
    const targetVerifying = isDisplayed ? state.verifying : bgEntry!.verifying;
    const receipt: ZapReceiptStatus = via === "receipt" ? "done" : watchToReceiptStatus(targetWatch);

    const effects: ZapPaymentEffect[] = [];
    if (state.phase === "invoice" && state.hintStarted) {
        effects.push({ type: "stopHintTimer" });
    }
    if (state.phase === "invoicing") {
        effects.push({ type: "abortCreateInvoice" });
    }
    if (targetVerifying) {
        effects.push({ type: "stopLud21Poll", invoiceResult });
    }
    if (receipt !== "pending" && targetWatch === "watching") {
        effects.push({ type: "stopReceiptWatch", invoiceResult });
    }

    if (state.phase === "invoice" && !isDisplayed && (state.watch === "watching" || state.verifying)) {
        effects.push({ type: "stopMonitor", invoiceResult: state.invoiceResult });
    }
    for (const other of state.backgroundInvoices) {
        if (other.result !== invoiceResult && (other.watch === "watching" || other.verifying)) {
            effects.push({ type: "stopMonitor", invoiceResult: other.result });
        }
    }

    return {
        state: {
            phase: "paid",
            preparation: state.preparation,
            invoiceResult,
            receipt,
        },
        effects,
    };
}

/**
 * Pure state transition reducer for the Zap dialog payment flow.
 * Side effects are returned as declarative effect descriptors for the controller to execute.
 */
export function reduceZapPaymentState(state: ZapPaymentState, event: ZapPaymentEvent): ZapPaymentTransition {
    switch (event.type) {
        case "prepareStarted": {
            if (state.phase !== "loading" && state.phase !== "unavailable") return noOp(state);
            return {
                state: state.phase === "loading" ? state : { phase: "loading" },
                effects: [{ type: "stopAll" }, { type: "runPrepare" }],
            };
        }

        case "prepareSucceeded": {
            if (state.phase !== "loading") return noOp(state);
            if (event.minSats > event.maxSats) {
                return {
                    state: {
                        phase: "unavailable",
                        preparation: event.preparation,
                        error: { code: "amount_out_of_range" },
                        retryable: false,
                    },
                    effects: [],
                };
            }
            return {
                state: {
                    phase: "input",
                    preparation: event.preparation,
                    error: null,
                    backgroundInvoices: [],
                },
                effects: [],
            };
        }

        case "prepareFailed": {
            if (state.phase !== "loading") return noOp(state);
            return {
                state: {
                    phase: "unavailable",
                    preparation: null,
                    error: event.error,
                    retryable: isRetryableZapPrepareError(event.error.code),
                },
                effects: [],
            };
        }

        case "clearInputError": {
            if (state.phase !== "input" || state.error === null) return noOp(state);
            return {
                state: { ...state, error: null },
                effects: [],
            };
        }

        case "submitAmount": {
            if (state.phase !== "input") return noOp(state);
            if (!event.validRange) {
                return {
                    state: { ...state, error: { code: "amount_out_of_range" } },
                    effects: [],
                };
            }
            return {
                state: {
                    phase: "invoicing",
                    preparation: state.preparation,
                    error: null,
                    backgroundInvoices: state.backgroundInvoices,
                },
                effects: [{
                    type: "runCreateInvoice",
                    preparation: state.preparation,
                    amountSats: event.amountSats,
                    comment: event.comment,
                }],
            };
        }

        case "invoiceCreated": {
            if (state.phase !== "invoicing") return noOp(state);
            const watch: ZapInvoiceWatchStatus = event.hasRelayRuntime ? "watching" : "unwatched";
            const verifying = Boolean(event.invoiceResult.verifyUrl && event.canVerify);
            const effects: ZapPaymentEffect[] = [];
            if (watch === "watching") {
                effects.push({
                    type: "startReceiptWatch",
                    preparation: state.preparation,
                    invoiceResult: event.invoiceResult,
                });
            }
            if (verifying) {
                effects.push({ type: "startLud21Poll", invoiceResult: event.invoiceResult });
            }
            return {
                state: {
                    phase: "invoice",
                    preparation: state.preparation,
                    invoiceResult: event.invoiceResult,
                    watch,
                    verifying,
                    webLnAvailable: event.webLnAvailable,
                    webLnPaying: false,
                    showPaidElsewhereHint: false,
                    hintStarted: false,
                    error: null,
                    backgroundInvoices: state.backgroundInvoices,
                },
                effects,
            };
        }

        case "invoiceFailed": {
            if (state.phase !== "invoicing") return noOp(state);
            return {
                state: {
                    phase: "input",
                    preparation: state.preparation,
                    error: event.error,
                    backgroundInvoices: state.backgroundInvoices,
                },
                effects: [],
            };
        }

        case "backToInput": {
            if (state.phase !== "invoice") return noOp(state);
            const currentBg: BackgroundInvoiceState = {
                result: state.invoiceResult,
                watch: state.watch,
                verifying: state.verifying,
                webLnPaying: state.webLnPaying,
            };
            const backgroundInvoices = isInvoiceWorthTracking(currentBg)
                ? [...state.backgroundInvoices, currentBg]
                : state.backgroundInvoices;
            return {
                state: {
                    phase: "input",
                    preparation: state.preparation,
                    error: null,
                    backgroundInvoices,
                },
                effects: state.hintStarted ? [{ type: "stopHintTimer" }] : [],
            };
        }

        case "walletAction": {
            if (state.phase !== "invoice" || state.hintStarted) return noOp(state);
            return {
                state: { ...state, hintStarted: true },
                effects: [{ type: "startHintTimer", invoiceResult: state.invoiceResult }],
            };
        }

        case "hintTimerFired": {
            if (state.phase !== "invoice" || state.invoiceResult !== event.invoiceResult || state.showPaidElsewhereHint) {
                return noOp(state);
            }
            return {
                state: { ...state, showPaidElsewhereHint: true },
                effects: [],
            };
        }

        case "weblnRequested": {
            if (state.phase !== "invoice" || !state.webLnAvailable || state.webLnPaying) return noOp(state);
            const effects: ZapPaymentEffect[] = [];
            if (!state.hintStarted) {
                effects.push({ type: "startHintTimer", invoiceResult: state.invoiceResult });
            }
            effects.push({ type: "runWebLnPay", invoiceResult: state.invoiceResult });
            return {
                state: {
                    ...state,
                    webLnPaying: true,
                    hintStarted: true,
                    error: null,
                },
                effects,
            };
        }

        case "weblnSucceeded": {
            if (!isInvoiceTrackingPhase(state)) return noOp(state);
            return completePayment(state, event.invoiceResult, "webln");
        }

        case "weblnFailed": {
            if (!isInvoiceTrackingPhase(state)) return noOp(state);
            if (state.phase === "invoice" && state.invoiceResult === event.invoiceResult) {
                return {
                    state: { ...state, webLnPaying: false, error: { code: "webln_failed" } },
                    effects: [],
                };
            }
            const nextBackground = updateBackgroundInvoice(
                state.backgroundInvoices,
                event.invoiceResult,
                (entry) => ({ ...entry, webLnPaying: false }),
            );
            if (!nextBackground) return noOp(state);
            return {
                state: { ...state, backgroundInvoices: nextBackground },
                effects: [],
            };
        }

        case "lud21Paid": {
            if (!isInvoiceTrackingPhase(state)) return noOp(state);
            return completePayment(state, event.invoiceResult, "lud21");
        }

        case "receiptMatched": {
            if (state.phase === "paid") {
                if (state.invoiceResult !== event.invoiceResult || state.receipt !== "pending") return noOp(state);
                return {
                    state: { ...state, receipt: "done" },
                    effects: [{ type: "stopReceiptWatch", invoiceResult: event.invoiceResult }],
                };
            }
            if (!isInvoiceTrackingPhase(state)) return noOp(state);
            return completePayment(state, event.invoiceResult, "receipt");
        }

        case "watchTimeout": {
            if (state.phase === "paid") {
                if (state.invoiceResult !== event.invoiceResult || state.receipt !== "pending") return noOp(state);
                return {
                    state: { ...state, receipt: "failed" },
                    effects: [{ type: "stopReceiptWatch", invoiceResult: event.invoiceResult }],
                };
            }
            if (!isInvoiceTrackingPhase(state)) return noOp(state);
            if (state.phase === "invoice" && state.invoiceResult === event.invoiceResult) {
                return {
                    state: {
                        ...state,
                        watch: "watchEnded",
                        showPaidElsewhereHint: true,
                    },
                    effects: [{ type: "stopReceiptWatch", invoiceResult: event.invoiceResult }],
                };
            }
            const nextBackground = updateBackgroundInvoice(
                state.backgroundInvoices,
                event.invoiceResult,
                (entry) => ({ ...entry, watch: "watchEnded" }),
            );
            if (!nextBackground) return noOp(state);
            return {
                state: { ...state, backgroundInvoices: nextBackground },
                effects: [{ type: "stopReceiptWatch", invoiceResult: event.invoiceResult }],
            };
        }

        case "verifyEnded": {
            if (!isInvoiceTrackingPhase(state)) return noOp(state);
            if (state.phase === "invoice" && state.invoiceResult === event.invoiceResult) {
                return {
                    state: { ...state, verifying: false },
                    effects: [{ type: "stopLud21Poll", invoiceResult: event.invoiceResult }],
                };
            }
            const nextBackground = updateBackgroundInvoice(
                state.backgroundInvoices,
                event.invoiceResult,
                (entry) => ({ ...entry, verifying: false }),
            );
            if (!nextBackground) return noOp(state);
            return {
                state: { ...state, backgroundInvoices: nextBackground },
                effects: [{ type: "stopLud21Poll", invoiceResult: event.invoiceResult }],
            };
        }
    }
}
