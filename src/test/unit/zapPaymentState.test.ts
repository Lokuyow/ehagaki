import { afterEach, describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import type { RxNostr } from "rx-nostr";
import type { NostrEvent } from "../../lib/types";
import type { ZapInvoiceResult, ZapPreparation } from "../../lib/zap/zapService";
import type { WebLnProvider } from "../../lib/zap/webln";
import {
    createInitialZapPaymentState,
    reduceZapPaymentState,
    type ZapPaymentState,
} from "../../lib/zap/zapPaymentState";
import { createZapPaymentController } from "../../lib/zap/zapPaymentController";
import { ZAP_RECEIPT_WATCH_TIMEOUT_MS } from "../../lib/zap/zapReceiptWatcher";
import { createDeferred } from "../deferredTestUtils";

const SERVICE_PUBKEY = getPublicKey(generateSecretKey());
const RECIPIENT_PUBKEY = getPublicKey(generateSecretKey());
const userKey = generateSecretKey();
const target = finalizeEvent({ kind: 1, content: "hello", tags: [], created_at: 1_700_000_000 }, generateSecretKey()) as NostrEvent;

const preparation: ZapPreparation = {
    target,
    recipientPubkey: RECIPIENT_PUBKEY,
    lightningAddress: "alice@pay.example",
    lnurlPay: {
        callback: "https://pay.example/cb",
        minSendableMsat: 1_000,
        maxSendableMsat: 1_000_000_000,
        commentAllowed: 50,
        nostrPubkey: SERVICE_PUBKEY,
    },
    relays: ["wss://relay.example/"],
};

function makeInvoice(index: number, amountSats = 21, verify = true): ZapInvoiceResult {
    const zapRequest = finalizeEvent({
        kind: 9734,
        content: "",
        created_at: 1_700_000_050 + index,
        tags: [["p", RECIPIENT_PUBKEY], ["e", target.id], ["amount", String(amountSats * 1000)]],
    }, userKey) as NostrEvent;
    return {
        invoice: `lnbc${amountSats}0n1${String(index).padStart(4, "0")}${"p".repeat(60)}`,
        amountMsat: amountSats * 1000,
        zapRequest,
        verifyUrl: verify ? `https://pay.example/verify/${index}` : null,
    };
}

function enterInput(): ZapPaymentState {
    const { state } = reduceZapPaymentState(createInitialZapPaymentState(), {
        type: "prepareSucceeded",
        preparation,
        minSats: 1,
        maxSats: 1_000_000,
    });
    return state;
}

function enterInvoice(
    state: ZapPaymentState,
    invoiceResult: ZapInvoiceResult,
    options: { hasRelayRuntime?: boolean; canVerify?: boolean; webLnAvailable?: boolean } = {},
): ZapPaymentState {
    const submitting = reduceZapPaymentState(state, {
        type: "submitAmount",
        amountSats: invoiceResult.amountMsat / 1000,
        comment: "",
        validRange: true,
    }).state;
    return reduceZapPaymentState(submitting, {
        type: "invoiceCreated",
        invoiceResult,
        hasRelayRuntime: options.hasRelayRuntime ?? true,
        canVerify: options.canVerify ?? Boolean(invoiceResult.verifyUrl),
        webLnAvailable: options.webLnAvailable ?? true,
    }).state;
}

afterEach(() => {
    vi.useRealTimers();
});

describe("reduceZapPaymentState", () => {
    it("handles prepare success, out-of-range preparation, retryable vs non-retryable failures, and retry", () => {
        const initial = createInitialZapPaymentState();
        expect(initial).toEqual({ phase: "loading" });

        const start = reduceZapPaymentState(initial, { type: "prepareStarted" });
        expect(start.state).toBe(initial);
        expect(start.effects).toEqual([{ type: "stopAll" }, { type: "runPrepare" }]);

        const outOfRange = reduceZapPaymentState(initial, {
            type: "prepareSucceeded",
            preparation,
            minSats: 2,
            maxSats: 1,
        });
        expect(outOfRange.state).toEqual({
            phase: "unavailable",
            preparation,
            error: { code: "amount_out_of_range" },
            retryable: false,
        });

        const retryableFail = reduceZapPaymentState(initial, {
            type: "prepareFailed",
            error: { code: "lnurl_fetch_failed", reason: "timeout" },
        });
        expect(retryableFail.state).toEqual({
            phase: "unavailable",
            preparation: null,
            error: { code: "lnurl_fetch_failed", reason: "timeout" },
            retryable: true,
        });

        const nonRetryableFail = reduceZapPaymentState(initial, {
            type: "prepareFailed",
            error: { code: "no_lightning_address" },
        });
        expect(nonRetryableFail.state.phase).toBe("unavailable");
        if (nonRetryableFail.state.phase === "unavailable") {
            expect(nonRetryableFail.state.retryable).toBe(false);
        }

        const retried = reduceZapPaymentState(retryableFail.state, { type: "prepareStarted" });
        expect(retried.state).toEqual({ phase: "loading" });
        expect(retried.effects).toEqual([{ type: "stopAll" }, { type: "runPrepare" }]);
    });

    it("preserves reference identity on no-op events in every phase", () => {
        const loading = createInitialZapPaymentState();
        expect(reduceZapPaymentState(loading, { type: "backToInput" }).state).toBe(loading);
        expect(reduceZapPaymentState(loading, { type: "walletAction" }).state).toBe(loading);

        const input = enterInput();
        expect(reduceZapPaymentState(input, { type: "clearInputError" }).state).toBe(input);
        expect(reduceZapPaymentState(input, { type: "backToInput" }).state).toBe(input);

        const inv0 = makeInvoice(0);
        const invoice = enterInvoice(input, inv0);
        const afterWallet = reduceZapPaymentState(invoice, { type: "walletAction" }).state;
        expect(reduceZapPaymentState(afterWallet, { type: "walletAction" }).state).toBe(afterWallet);
        expect(reduceZapPaymentState(afterWallet, { type: "hintTimerFired", invoiceResult: makeInvoice(9) }).state).toBe(afterWallet);
    });

    it("handles input validation, invoicing failure, and invoice creation flags", () => {
        const input = enterInput();
        const invalid = reduceZapPaymentState(input, {
            type: "submitAmount",
            amountSats: 0,
            comment: "",
            validRange: false,
        });
        expect(invalid.state.phase).toBe("input");
        if (invalid.state.phase === "input") {
            expect(invalid.state.error).toEqual({ code: "amount_out_of_range" });
        }

        const cleared = reduceZapPaymentState(invalid.state, { type: "clearInputError" });
        expect(cleared.state.phase).toBe("input");
        if (cleared.state.phase === "input") expect(cleared.state.error).toBeNull();

        const invoicing = reduceZapPaymentState(cleared.state, {
            type: "submitAmount",
            amountSats: 21,
            comment: "hi",
            validRange: true,
        });
        expect(invoicing.state.phase).toBe("invoicing");
        expect(invoicing.effects).toEqual([
            { type: "runCreateInvoice", preparation, amountSats: 21, comment: "hi" },
        ]);

        const failed = reduceZapPaymentState(invoicing.state, {
            type: "invoiceFailed",
            error: { code: "invoice_failed" },
        });
        expect(failed.state.phase).toBe("input");
        if (failed.state.phase === "input") expect(failed.state.error).toEqual({ code: "invoice_failed" });

        const inv0 = makeInvoice(0, 21, false);
        const unwatched = reduceZapPaymentState(invoicing.state, {
            type: "invoiceCreated",
            invoiceResult: inv0,
            hasRelayRuntime: false,
            canVerify: false,
            webLnAvailable: false,
        });
        expect(unwatched.effects).toEqual([]);
        expect(unwatched.state).toMatchObject({
            phase: "invoice",
            watch: "unwatched",
            verifying: false,
            webLnAvailable: false,
            webLnPaying: false,
            showPaidElsewhereHint: false,
            hintStarted: false,
        });
    });

    it("transitions paid receipt state across receipt-first, WebLN/LUD-21 pending->done/failed, and unwatched", () => {
        const inv0 = makeInvoice(0, 21, true);
        const invoice = enterInvoice(enterInput(), inv0);

        const receiptFirst = reduceZapPaymentState(invoice, { type: "receiptMatched", invoiceResult: inv0 });
        expect(receiptFirst.state).toEqual({ phase: "paid", preparation, invoiceResult: inv0, receipt: "done" });
        expect(receiptFirst.effects).toEqual([
            { type: "stopLud21Poll", invoiceResult: inv0 },
            { type: "stopReceiptWatch", invoiceResult: inv0 },
        ]);

        const weblnStart = reduceZapPaymentState(invoice, { type: "weblnRequested" });
        expect(weblnStart.effects).toEqual([
            { type: "startHintTimer", invoiceResult: inv0 },
            { type: "runWebLnPay", invoiceResult: inv0 },
        ]);
        const weblnPaid = reduceZapPaymentState(weblnStart.state, { type: "weblnSucceeded", invoiceResult: inv0 });
        expect(weblnPaid.state).toEqual({ phase: "paid", preparation, invoiceResult: inv0, receipt: "pending" });
        expect(weblnPaid.effects).toEqual([
            { type: "stopHintTimer" },
            { type: "stopLud21Poll", invoiceResult: inv0 },
        ]);

        const lateReceipt = reduceZapPaymentState(weblnPaid.state, { type: "receiptMatched", invoiceResult: inv0 });
        expect(lateReceipt.state).toEqual({ phase: "paid", preparation, invoiceResult: inv0, receipt: "done" });
        expect(lateReceipt.effects).toEqual([{ type: "stopReceiptWatch", invoiceResult: inv0 }]);

        const timedOutLate = reduceZapPaymentState(weblnPaid.state, { type: "watchTimeout", invoiceResult: inv0 });
        expect(timedOutLate.state).toEqual({ phase: "paid", preparation, invoiceResult: inv0, receipt: "failed" });
        expect(timedOutLate.effects).toEqual([{ type: "stopReceiptWatch", invoiceResult: inv0 }]);

        const afterTimeoutInvoice = reduceZapPaymentState(invoice, { type: "watchTimeout", invoiceResult: inv0 }).state;
        expect(afterTimeoutInvoice).toMatchObject({ phase: "invoice", watch: "watchEnded", showPaidElsewhereHint: true });
        const paidAfterTimeout = reduceZapPaymentState(afterTimeoutInvoice, { type: "weblnSucceeded", invoiceResult: inv0 });
        expect(paidAfterTimeout.state).toEqual({ phase: "paid", preparation, invoiceResult: inv0, receipt: "failed" });

        const unwatchedInvoice = enterInvoice(enterInput(), inv0, { hasRelayRuntime: false, canVerify: true });
        const lud21Unwatched = reduceZapPaymentState(unwatchedInvoice, { type: "lud21Paid", invoiceResult: inv0 });
        expect(lud21Unwatched.state).toEqual({ phase: "paid", preparation, invoiceResult: inv0, receipt: "unwatched" });
        expect(lud21Unwatched.effects).toEqual([{ type: "stopLud21Poll", invoiceResult: inv0 }]);
    });

    it("isolates per-invoice WebLN state, prunes dead background invoices, and stops all other monitors on completion", () => {
        const inv0 = makeInvoice(0, 21, true);
        const inv1 = makeInvoice(1, 100, true);

        // WebLN started on inv0, then user goes back and creates inv1: inv1's WebLN must not be blocked.
        const s0 = enterInvoice(enterInput(), inv0);
        const s0Paying = reduceZapPaymentState(s0, { type: "weblnRequested" }).state;
        const backWithPaying = reduceZapPaymentState(s0Paying, { type: "backToInput" });
        expect(backWithPaying.effects).toEqual([{ type: "stopHintTimer" }]);
        expect(backWithPaying.state.phase).toBe("input");

        const s1 = enterInvoice(backWithPaying.state, inv1);
        expect(s1.phase).toBe("invoice");
        if (s1.phase === "invoice") {
            expect(s1.webLnPaying).toBe(false);
            expect(s1.backgroundInvoices).toHaveLength(1);
        }

        // inv0 WebLN failure off-screen clears inv0.webLnPaying without showing an error on inv1.
        const inv0Failed = reduceZapPaymentState(s1, { type: "weblnFailed", invoiceResult: inv0 });
        if (inv0Failed.state.phase === "invoice") {
            expect(inv0Failed.state.error).toBeNull();
            expect(inv0Failed.state.backgroundInvoices[0].webLnPaying).toBe(false);
        }

        // inv0 watch timeout + verify end prunes inv0 completely from backgroundInvoices without affecting inv1.
        const inv0WatchEnded = reduceZapPaymentState(inv0Failed.state, { type: "watchTimeout", invoiceResult: inv0 }).state;
        if (inv0WatchEnded.phase === "invoice") {
            expect(inv0WatchEnded.watch).toBe("watching");
            expect(inv0WatchEnded.showPaidElsewhereHint).toBe(false);
            expect(inv0WatchEnded.backgroundInvoices).toHaveLength(1);
        }
        const inv0Pruned = reduceZapPaymentState(inv0WatchEnded, { type: "verifyEnded", invoiceResult: inv0 }).state;
        if (inv0Pruned.phase === "invoice") {
            expect(inv0Pruned.backgroundInvoices).toHaveLength(0);
        }

        // If inv0 was still watched when user went back while inv2 is being created, paying inv0 aborts creation and stops inv2/other monitors.
        const invA = makeInvoice(2, 50, true);
        const invB = makeInvoice(3, 100, true);
        const sA = enterInvoice(enterInput(), invA);
        const backA = reduceZapPaymentState(sA, { type: "backToInput" }).state;
        const sB = enterInvoice(backA, invB);
        const paidA = reduceZapPaymentState(sB, { type: "receiptMatched", invoiceResult: invA });
        expect(paidA.state).toEqual({ phase: "paid", preparation, invoiceResult: invA, receipt: "done" });
        expect(paidA.effects).toEqual([
            { type: "stopLud21Poll", invoiceResult: invA },
            { type: "stopReceiptWatch", invoiceResult: invA },
            { type: "stopMonitor", invoiceResult: invB },
        ]);

        // Returning from an already timed-out, non-verifying invoice does not retain any background entry.
        const invC = makeInvoice(4, 21, false);
        const sC = enterInvoice(enterInput(), invC, { hasRelayRuntime: true, canVerify: false });
        const timedOutC = reduceZapPaymentState(sC, { type: "watchTimeout", invoiceResult: invC }).state;
        const backC = reduceZapPaymentState(timedOutC, { type: "backToInput" }).state;
        if (backC.phase === "input") expect(backC.backgroundInvoices).toEqual([]);
    });

    it("aborts in-flight createInvoice when a background invoice completes during invoicing", () => {
        const inv0 = makeInvoice(0, 21, true);
        const s0 = enterInvoice(enterInput(), inv0);
        const back = reduceZapPaymentState(s0, { type: "backToInput" }).state;
        const invoicing = reduceZapPaymentState(back, {
            type: "submitAmount",
            amountSats: 100,
            comment: "",
            validRange: true,
        }).state;

        const completed = reduceZapPaymentState(invoicing, { type: "lud21Paid", invoiceResult: inv0 });
        expect(completed.state).toEqual({ phase: "paid", preparation, invoiceResult: inv0, receipt: "pending" });
        expect(completed.effects).toEqual([
            { type: "abortCreateInvoice" },
            { type: "stopLud21Poll", invoiceResult: inv0 },
        ]);

        // Late invoiceCreated or another invoice event after paid is ignored.
        const ignored = reduceZapPaymentState(completed.state, {
            type: "invoiceCreated",
            invoiceResult: makeInvoice(1, 100, false),
            hasRelayRuntime: true,
            canVerify: false,
            webLnAvailable: false,
        });
        expect(ignored.state).toBe(completed.state);
        expect(ignored.effects).toEqual([]);
    });
});

describe("createZapPaymentController runtime efficiency", () => {
    it("releases monitor entries immediately on timeout and isolates WebLN across invoices", async () => {
        vi.useFakeTimers();
        const invoices = [makeInvoice(0, 21, false), makeInvoice(1, 100, false)];
        let nextIndex = 0;
        const webLnPayments = [createDeferred<{ preimage?: string }>(), createDeferred<{ preimage?: string }>()];
        let webLnCall = 0;
        const webLnProvider: WebLnProvider = {
            enable: vi.fn(async () => undefined),
            sendPayment: vi.fn(() => webLnPayments[webLnCall++].promise),
        };
        const unsubscribed: number[] = [];
        const rxNostr = {
            use: () => ({
                subscribe: () => {
                    const idx = unsubscribed.length;
                    unsubscribed.push(0);
                    return { unsubscribe: () => { unsubscribed[idx] += 1; } };
                },
            }),
        } as unknown as RxNostr;

        let currentState = createInitialZapPaymentState();
        const controller = createZapPaymentController({
            target,
            relayHints: [],
            rxNostr,
            service: {
                prepare: vi.fn(async () => preparation),
                createInvoice: vi.fn(async () => invoices[nextIndex++]),
            },
            getWebLn: () => webLnProvider,
            onStateChange: (next) => { currentState = next; },
        });

        controller.prepare();
        await vi.advanceTimersByTimeAsync(0);
        expect(currentState.phase).toBe("input");

        // Create invoice 0, start WebLN (never settles yet), go back, and create invoice 1.
        controller.submit(21, "", true);
        await vi.advanceTimersByTimeAsync(0);
        expect(controller.getActiveMonitorCount()).toBe(1);
        controller.payWithWallet();
        expect(currentState.phase === "invoice" && currentState.webLnPaying).toBe(true);

        controller.backToInput();
        controller.submit(100, "", true);
        await vi.advanceTimersByTimeAsync(0);
        expect(controller.getActiveMonitorCount()).toBe(2);
        // Invoice 1 must not inherit invoice 0's pending webLnPaying state.
        expect(currentState.phase === "invoice" && currentState.webLnPaying).toBe(false);

        // Receipt timeout expires for both watches -> active monitor count drops to 0 (no stale retention).
        await vi.advanceTimersByTimeAsync(ZAP_RECEIPT_WATCH_TIMEOUT_MS);
        expect(controller.getActiveMonitorCount()).toBe(0);
        expect(unsubscribed).toEqual([1, 1]);

        // Invoice 1 can still complete via WebLN even after its monitor was cleaned up.
        controller.payWithWallet();
        webLnPayments[1].resolve({ preimage: "ok" });
        await vi.advanceTimersByTimeAsync(0);
        expect(currentState).toEqual({
            phase: "paid",
            preparation,
            invoiceResult: invoices[1],
            receipt: "failed",
        });

        controller.dispose();
    });
});
