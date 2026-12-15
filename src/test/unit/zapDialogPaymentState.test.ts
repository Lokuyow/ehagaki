/**
 * Payment state of the Zap dialog: invoice monitoring, completion and the "paid elsewhere" hint.
 * Only observable behavior is checked (rendered phase/receipt state, relay subscriptions,
 * LUD-21 checks and callbacks), so the same tests hold when the state moves out of the component.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/svelte";
import { tick } from "svelte";
import { readable } from "svelte/store";
import { Subject } from "rxjs";
import type { RxNostr } from "rx-nostr";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import type { NostrEvent } from "../../lib/types";
import type { ZapInvoiceResult, ZapPreparation } from "../../lib/zap/zapService";
import type { WebLnProvider } from "../../lib/zap/webln";
import { createDeferred, type Deferred } from "../deferredTestUtils";

vi.mock("svelte-i18n", () => ({
    _: readable((key: string, options?: { values?: Record<string, unknown> }) =>
        options?.values ? `${key} ${JSON.stringify(options.values)}` : key),
}));
vi.mock("../../stores/authStore.svelte", async () => {
    const { zapDialogAuthState } = await import("../helpers/zapDialogAuthHarness.svelte");
    return { authState: zapDialogAuthState };
});

import ZapDialog from "../../components/ZapDialog.svelte";
import { setZapDialogTestPubkey } from "../helpers/zapDialogAuthHarness.svelte";

const RECEIPT_TIMEOUT_MS = 10 * 60_000;
const HINT_DELAY_MS = 20_000;
const VERIFY_INTERVAL_MS = 4_000;

const serviceKey = generateSecretKey();
const SERVICE_PUBKEY = getPublicKey(serviceKey);
const RECIPIENT = getPublicKey(generateSecretKey());
const target = finalizeEvent({ kind: 1, content: "target", tags: [], created_at: 1_700_000_000 }, generateSecretKey()) as NostrEvent;
const preparation: ZapPreparation = {
    target,
    recipientPubkey: RECIPIENT,
    lightningAddress: "alice@pay.example",
    lnurlPay: { callback: "https://pay.example/cb", minSendableMsat: 1_000, maxSendableMsat: 1_000_000_000, commentAllowed: 50, nostrPubkey: SERVICE_PUBKEY },
    relays: ["wss://relay.example/"],
};

function createRelay() {
    const packets = new Subject<{ event: NostrEvent; from: string }>();
    let active = 0;
    const rxNostr = {
        use: () => ({
            subscribe: (observer: { next: (packet: { event: NostrEvent; from: string }) => void }) => {
                active += 1;
                const subscription = packets.subscribe(observer);
                let closed = false;
                return { unsubscribe: () => { if (!closed) { closed = true; active -= 1; } subscription.unsubscribe(); } };
            },
        }),
    } as unknown as RxNostr;
    return {
        rxNostr,
        active: () => active,
        emitReceipt(result: ZapInvoiceResult) {
            const event = finalizeEvent({ kind: 9735, created_at: 1_700_000_100, content: "", tags: [
                ["p", RECIPIENT], ["e", target.id], ["P", result.zapRequest.pubkey], ["bolt11", result.invoice],
                ["description", JSON.stringify(result.zapRequest)],
            ] }, serviceKey) as NostrEvent;
            packets.next({ event, from: "wss://relay.example/" });
        },
    };
}

interface ServiceOptions { verify?: boolean; deferInvoices?: boolean }

function createService(options: ServiceOptions = {}) {
    const invoices: ZapInvoiceResult[] = [];
    const pendingInvoices: Deferred<ZapInvoiceResult>[] = [];
    const invoiceSignals: AbortSignal[] = [];
    const settled = new Set<ZapInvoiceResult>();
    const verifySignals: AbortSignal[] = [];
    const userKey = generateSecretKey();
    let paidChecks: Deferred<boolean> | null = null;
    const service = {
        prepare: vi.fn(async () => preparation),
        createInvoice: vi.fn(async ({ amountSats, signal }: { amountSats: number; signal?: AbortSignal }) => {
            const zapRequest = finalizeEvent({ kind: 9734, content: "", created_at: 1_700_000_050 + invoices.length, tags: [
                ["p", RECIPIENT], ["e", target.id], ["amount", String(amountSats * 1000)],
            ] }, userKey) as NostrEvent;
            const result: ZapInvoiceResult = {
                invoice: `lnbc${amountSats}0n1${String(invoices.length).padStart(4, "0")}${"p".repeat(60)}`,
                amountMsat: amountSats * 1000,
                zapRequest,
                verifyUrl: options.verify ? "https://pay.example/verify" : null,
            };
            invoices.push(result);
            if (signal) invoiceSignals.push(signal);
            if (!options.deferInvoices) return result;
            const deferred = createDeferred<ZapInvoiceResult>();
            pendingInvoices.push(deferred);
            await deferred.promise;
            return result;
        }),
        isInvoicePaid: vi.fn(async (result: ZapInvoiceResult, signal?: AbortSignal) => {
            if (signal) verifySignals.push(signal);
            if (paidChecks) return paidChecks.promise;
            return settled.has(result);
        }),
    };
    return {
        service,
        invoices,
        invoiceSignals,
        verifySignals,
        settle: (result: ZapInvoiceResult) => settled.add(result),
        releaseInvoice: (index: number) => pendingInvoices[index].resolve(),
        /** Holds the next LUD-21 checks open until the returned deferred settles. */
        holdChecks: () => { paidChecks = createDeferred<boolean>(); return paidChecks; },
    };
}

function createWebLn() {
    const payments: Deferred<{ preimage?: string }>[] = [];
    const provider: WebLnProvider = {
        enable: vi.fn(async () => undefined),
        sendPayment: vi.fn(() => {
            const deferred = createDeferred<{ preimage?: string }>();
            payments.push(deferred);
            return deferred.promise;
        }),
    };
    return { provider, payments };
}

async function flush(): Promise<void> {
    for (let i = 0; i < 5; i += 1) {
        await vi.advanceTimersByTimeAsync(0);
        await tick();
    }
}

async function advance(ms: number): Promise<void> {
    await vi.advanceTimersByTimeAsync(ms);
    await flush();
}

interface SetupOptions extends ServiceOptions { relay?: boolean; webLn?: boolean }

async function setup(options: SetupOptions = {}) {
    const relay = createRelay();
    const svc = createService(options);
    const webLn = createWebLn();
    const onOpenChange = vi.fn();
    const view = render(ZapDialog, {
        props: {
            open: true,
            target,
            relayHints: [],
            rxNostr: options.relay === false ? undefined : relay.rxNostr,
            service: svc.service,
            getWebLn: () => (options.webLn ? webLn.provider : null),
            onOpenChange,
        },
    });
    await flush();
    expect(phase()).toBe("input");
    return { ...svc, relay, webLn, onOpenChange, view };
}

const dialogBody = () => document.querySelector<HTMLElement>('[data-testid="zap-dialog"]');
const phase = () => dialogBody()?.dataset.phase ?? null;
const receiptState = () => document.querySelector<HTMLElement>('[data-testid="zap-paid"]')?.dataset.receiptState ?? null;
const paidText = () => document.querySelector('[data-testid="zap-paid"]')?.textContent ?? "";
const statusText = () => document.querySelector('[data-testid="zap-invoice"] [role="status"]')?.textContent ?? "";
const hintShown = () => !!document.querySelector('[data-testid="zap-paid-elsewhere"]');
const byTestId = (id: string) => screen.getByTestId(id);

async function setAmount(amount: number): Promise<void> {
    await fireEvent.input(byTestId("zap-amount-input"), { target: { value: String(amount) } });
}

async function submitInvoice(amount?: number): Promise<void> {
    if (amount !== undefined) await setAmount(amount);
    await fireEvent.click(byTestId("zap-submit"));
    await flush();
}

async function backToInput(): Promise<void> {
    await fireEvent.click(screen.getByRole("button", { name: "zap.changeAmount" }));
    await flush();
}

async function closeDialog(): Promise<void> {
    await fireEvent.click(screen.getByRole("button", { name: "global.close" }));
    await flush();
}

/** jsdom cannot follow lightning: links; the dialog's own click handlers still run. */
const preventLinkNavigation = (event: MouseEvent) => {
    if ((event.target as Element | null)?.closest?.("a[href]")) event.preventDefault();
};

beforeEach(() => {
    vi.useFakeTimers();
    document.addEventListener("click", preventLinkNavigation);
    setZapDialogTestPubkey("owner-pubkey");
});

afterEach(() => {
    document.removeEventListener("click", preventLinkNavigation);
    vi.useRealTimers();
    document.body.innerHTML = "";
});

describe("ZapDialog payment state: completion", () => {
    it("completes with both steps done when the receipt arrives first, and stops watching", async () => {
        const t = await setup({ verify: true });
        await submitInvoice();
        expect(phase()).toBe("invoice");
        expect(t.relay.active()).toBe(1);

        t.relay.emitReceipt(t.invoices[0]);
        await flush();
        expect(phase()).toBe("paid");
        expect(receiptState()).toBe("done");
        expect(t.relay.active()).toBe(0);

        const checks = t.service.isInvoicePaid.mock.calls.length;
        await advance(RECEIPT_TIMEOUT_MS);
        expect(t.service.isInvoicePaid.mock.calls.length).toBe(checks);
        expect(receiptState()).toBe("done");
    });

    it("WebLN payment waits for the receipt, and a late receipt completes the second step in place", async () => {
        const t = await setup({ webLn: true });
        await submitInvoice();
        await fireEvent.click(byTestId("zap-webln-pay"));
        await flush();
        expect(t.webLn.provider.sendPayment).toHaveBeenCalledWith(t.invoices[0].invoice);
        t.webLn.payments[0].resolve({ preimage: "00" });
        await flush();
        expect(phase()).toBe("paid");
        expect(receiptState()).toBe("pending");
        expect(t.relay.active()).toBe(1);

        const paidNode = byTestId("zap-paid");
        t.relay.emitReceipt(t.invoices[0]);
        await flush();
        expect(receiptState()).toBe("done");
        // The same node is updated: the completion view does not switch.
        expect(byTestId("zap-paid")).toBe(paidNode);
        expect(t.relay.active()).toBe(0);
    });

    it("a receipt that arrives while WebLN is still paying completes once and stays done", async () => {
        const t = await setup({ webLn: true });
        await submitInvoice();
        await fireEvent.click(byTestId("zap-webln-pay"));
        await flush();
        t.relay.emitReceipt(t.invoices[0]);
        await flush();
        expect(receiptState()).toBe("done");

        t.webLn.payments[0].resolve({ preimage: "00" });
        await flush();
        expect(receiptState()).toBe("done");
        expect(screen.queryByTestId("zap-error")).toBeNull();
    });

    it("the receipt watch timing out after a WebLN payment marks the receipt step failed", async () => {
        const t = await setup({ webLn: true });
        await submitInvoice();
        await fireEvent.click(byTestId("zap-webln-pay"));
        t.webLn.payments[0].resolve({});
        await flush();
        expect(receiptState()).toBe("pending");

        await advance(RECEIPT_TIMEOUT_MS);
        expect(receiptState()).toBe("failed");
        expect(t.relay.active()).toBe(0);
        expect(hintShown()).toBe(false);
    });

    it("a WebLN payment after the receipt watch timed out still completes, with the receipt failed", async () => {
        const t = await setup({ webLn: true });
        await submitInvoice();
        await advance(RECEIPT_TIMEOUT_MS);
        expect(statusText()).toContain("zap.receiptNotConfirmed");
        expect(t.relay.active()).toBe(0);

        await fireEvent.click(byTestId("zap-webln-pay"));
        t.webLn.payments[0].resolve({});
        await flush();
        expect(phase()).toBe("paid");
        expect(receiptState()).toBe("failed");
    });

    it("without a relay runtime, a WebLN payment shows the receipt as not checked", async () => {
        const t = await setup({ relay: false, webLn: true });
        await submitInvoice();
        expect(statusText()).toContain("zap.payInWallet");
        await fireEvent.click(byTestId("zap-webln-pay"));
        t.webLn.payments[0].resolve({});
        await flush();
        expect(receiptState()).toBe("unwatched");
    });

    it("a failed WebLN payment keeps the invoice and shows an error", async () => {
        const t = await setup({ webLn: true });
        await submitInvoice();
        await fireEvent.click(byTestId("zap-webln-pay"));
        t.webLn.payments[0].reject(new Error("rejected"));
        await flush();
        expect(phase()).toBe("invoice");
        expect(byTestId("zap-error").textContent).toContain("zap.errors.webln_failed");
        expect(t.relay.active()).toBe(1);
    });
});

describe("ZapDialog payment state: LUD-21 verification", () => {
    it("polls every 4 seconds and completes with the receipt pending; the receipt watch continues", async () => {
        const t = await setup({ verify: true });
        await submitInvoice();
        expect(t.service.isInvoicePaid).not.toHaveBeenCalled();
        await advance(VERIFY_INTERVAL_MS);
        expect(t.service.isInvoicePaid).toHaveBeenCalledTimes(1);
        expect(phase()).toBe("invoice");

        t.settle(t.invoices[0]);
        await advance(VERIFY_INTERVAL_MS);
        expect(t.service.isInvoicePaid).toHaveBeenCalledTimes(2);
        expect(phase()).toBe("paid");
        expect(receiptState()).toBe("pending");
        expect(t.relay.active()).toBe(1);

        await advance(VERIFY_INTERVAL_MS * 3);
        expect(t.service.isInvoicePaid).toHaveBeenCalledTimes(2);
        t.relay.emitReceipt(t.invoices[0]);
        await flush();
        expect(receiptState()).toBe("done");
    });

    it("keeps polling after a failed check and stops at the receipt watch deadline", async () => {
        const t = await setup({ verify: true });
        t.service.isInvoicePaid.mockRejectedValueOnce(new Error("network"));
        await submitInvoice();
        await advance(VERIFY_INTERVAL_MS * 2);
        expect(t.service.isInvoicePaid).toHaveBeenCalledTimes(2);

        await advance(RECEIPT_TIMEOUT_MS);
        const calls = t.service.isInvoicePaid.mock.calls.length;
        expect(calls).toBeGreaterThan(100);
        expect(calls).toBeLessThanOrEqual(RECEIPT_TIMEOUT_MS / VERIFY_INTERVAL_MS + 1);
        await advance(VERIFY_INTERVAL_MS * 5);
        expect(t.service.isInvoicePaid).toHaveBeenCalledTimes(calls);
        expect(phase()).toBe("invoice");
    });

    it("without a relay runtime, a LUD-21 completion shows the receipt as not checked", async () => {
        const t = await setup({ relay: false, verify: true });
        await submitInvoice();
        t.settle(t.invoices[0]);
        await advance(VERIFY_INTERVAL_MS);
        expect(phase()).toBe("paid");
        expect(receiptState()).toBe("unwatched");
    });

    it("WebLN completing while a LUD-21 check is in flight completes once; the late check result is ignored", async () => {
        const t = await setup({ verify: true, webLn: true });
        await submitInvoice();
        const check = t.holdChecks();
        await advance(VERIFY_INTERVAL_MS);
        expect(t.service.isInvoicePaid).toHaveBeenCalledTimes(1);

        await fireEvent.click(byTestId("zap-webln-pay"));
        t.webLn.payments[0].resolve({});
        await flush();
        expect(receiptState()).toBe("pending");
        expect(t.verifySignals[0].aborted).toBe(true);

        check.resolve(true);
        await advance(VERIFY_INTERVAL_MS * 3);
        expect(t.service.isInvoicePaid).toHaveBeenCalledTimes(1);
        expect(receiptState()).toBe("pending");
        t.relay.emitReceipt(t.invoices[0]);
        await flush();
        expect(receiptState()).toBe("done");
    });
});

describe("ZapDialog payment state: paid-elsewhere hint", () => {
    it("is not shown without a wallet action, even after the hint delay", async () => {
        await setup();
        await submitInvoice();
        await advance(HINT_DELAY_MS + 1_000);
        expect(hintShown()).toBe(false);
    });

    it.each([
        ["copying the invoice", "zap-copy-invoice"],
        ["opening the wallet link", "zap-open-wallet"],
        ["tapping the QR code", "zap-qr-link"],
    ])("appears 20 seconds after %s", async (_label, testId) => {
        await setup();
        await submitInvoice();
        await fireEvent.click(byTestId(testId));
        await advance(HINT_DELAY_MS - 1_000);
        expect(hintShown()).toBe(false);
        await advance(1_000);
        expect(hintShown()).toBe(true);
        expect(statusText()).toContain("zap.waitingPayment");
    });

    it("appears 20 seconds after a WebLN attempt that failed", async () => {
        const t = await setup({ webLn: true });
        await submitInvoice();
        await fireEvent.click(byTestId("zap-webln-pay"));
        t.webLn.payments[0].reject(new Error("rejected"));
        await advance(HINT_DELAY_MS);
        expect(hintShown()).toBe(true);
    });

    it("repeated wallet actions do not restart the delay", async () => {
        await setup();
        await submitInvoice();
        await fireEvent.click(byTestId("zap-copy-invoice"));
        await advance(15_000);
        await fireEvent.click(byTestId("zap-open-wallet"));
        await advance(5_000);
        expect(hintShown()).toBe(true);
    });

    it("appears when the receipt watch times out, without a wallet action", async () => {
        await setup();
        await submitInvoice();
        await advance(RECEIPT_TIMEOUT_MS);
        expect(hintShown()).toBe(true);
        expect(statusText()).toContain("zap.receiptNotConfirmed");
    });

    it("closes the dialog from the hint's button", async () => {
        const t = await setup();
        await submitInvoice();
        await fireEvent.click(byTestId("zap-copy-invoice"));
        await advance(HINT_DELAY_MS);
        await fireEvent.click(byTestId("zap-close-after-paying"));
        await flush();
        expect(t.onOpenChange).toHaveBeenCalledTimes(1);
        expect(t.onOpenChange).toHaveBeenCalledWith(false);
        expect(t.relay.active()).toBe(0);
    });

    it("going back to the amount clears the hint and cancels a pending one; a new invoice needs a new wallet action", async () => {
        await setup();
        await submitInvoice();
        await fireEvent.click(byTestId("zap-copy-invoice"));
        await advance(HINT_DELAY_MS - 5_000);
        await backToInput();
        await submitInvoice(100);
        await advance(HINT_DELAY_MS);
        expect(hintShown()).toBe(false);

        await fireEvent.click(byTestId("zap-copy-invoice"));
        await advance(HINT_DELAY_MS);
        expect(hintShown()).toBe(true);
        await backToInput();
        await submitInvoice(500);
        expect(hintShown()).toBe(false);
    });

    it("a timed-out invoice shows the not-confirmed status, and the next invoice starts waiting again", async () => {
        await setup();
        await submitInvoice();
        await advance(RECEIPT_TIMEOUT_MS);
        expect(statusText()).toContain("zap.receiptNotConfirmed");
        await backToInput();
        await submitInvoice(100);
        expect(statusText()).toContain("zap.waitingPayment");
        expect(hintShown()).toBe(false);
    });
});

describe("ZapDialog payment state: changing the amount", () => {
    it("keeps watching the previous invoice and completes with its amount when it is paid", async () => {
        const t = await setup({ verify: true });
        await submitInvoice();
        await backToInput();
        expect(phase()).toBe("input");
        expect(t.relay.active()).toBe(1);

        await submitInvoice(100);
        expect(t.relay.active()).toBe(2);
        t.relay.emitReceipt(t.invoices[0]);
        await flush();
        expect(phase()).toBe("paid");
        expect(receiptState()).toBe("done");
        expect(paidText()).toContain('"amount":"21"');
        // Paying one invoice stops watching and checking every other one.
        expect(t.relay.active()).toBe(0);
        const checks = t.service.isInvoicePaid.mock.calls.length;
        await advance(VERIFY_INTERVAL_MS * 3);
        expect(t.service.isInvoicePaid).toHaveBeenCalledTimes(checks);
    });

    it("completes from the amount input when the previous invoice is confirmed by LUD-21", async () => {
        const t = await setup({ verify: true });
        await submitInvoice();
        await backToInput();
        t.settle(t.invoices[0]);
        await advance(VERIFY_INTERVAL_MS);
        expect(phase()).toBe("paid");
        expect(receiptState()).toBe("pending");
        expect(paidText()).toContain('"amount":"21"');
    });

    it("completes when the previous invoice is paid while the next one is being created", async () => {
        const t = await setup({ deferInvoices: true });
        await fireEvent.click(byTestId("zap-submit"));
        await flush();
        t.releaseInvoice(0);
        await flush();
        expect(phase()).toBe("invoice");
        await backToInput();

        await submitInvoice(100);
        expect(phase()).toBe("invoicing");
        t.relay.emitReceipt(t.invoices[0]);
        await flush();
        expect(phase()).toBe("paid");
        expect(t.invoiceSignals[1].aborted).toBe(true);

        // The invoice that was being created arrives late: the completion view stays.
        t.releaseInvoice(1);
        await flush();
        expect(phase()).toBe("paid");
        expect(paidText()).toContain('"amount":"21"');
        expect(t.relay.active()).toBe(0);
    });

    it("a late receipt or LUD-21 result for another invoice does not change a completed payment", async () => {
        const t = await setup({ verify: true, webLn: true });
        await submitInvoice();
        await backToInput();
        await submitInvoice(100);
        await fireEvent.click(byTestId("zap-webln-pay"));
        t.webLn.payments[0].resolve({});
        await flush();
        expect(paidText()).toContain('"amount":"100"');
        expect(receiptState()).toBe("pending");

        t.relay.emitReceipt(t.invoices[0]);
        t.settle(t.invoices[0]);
        await advance(VERIFY_INTERVAL_MS * 2);
        expect(paidText()).toContain('"amount":"100"');
        expect(receiptState()).toBe("pending");
        t.relay.emitReceipt(t.invoices[1]);
        await flush();
        expect(receiptState()).toBe("done");
    });

    it("a previous invoice whose watch times out off screen does not mark the shown invoice as timed out", async () => {
        const t = await setup();
        await submitInvoice();
        await backToInput();
        await advance(RECEIPT_TIMEOUT_MS / 2);
        await submitInvoice(100);
        await advance(RECEIPT_TIMEOUT_MS / 2);
        expect(t.relay.active()).toBe(1);
        expect(statusText()).toContain("zap.waitingPayment");
        expect(hintShown()).toBe(false);
    });

    it("a WebLN payment that finishes after going back still completes the invoice it paid", async () => {
        const t = await setup({ webLn: true });
        await submitInvoice();
        await fireEvent.click(byTestId("zap-webln-pay"));
        await flush();
        await backToInput();
        t.webLn.payments[0].resolve({});
        await flush();
        expect(phase()).toBe("paid");
        expect(paidText()).toContain('"amount":"21"');
    });

    it("the next invoice can be paid with WebLN while the previous WebLN payment is still pending", async () => {
        const t = await setup({ webLn: true });
        await submitInvoice();
        await fireEvent.click(byTestId("zap-webln-pay"));
        await flush();
        expect((byTestId("zap-webln-pay") as HTMLButtonElement).disabled).toBe(true);
        await backToInput();
        await submitInvoice(100);
        expect((byTestId("zap-webln-pay") as HTMLButtonElement).disabled).toBe(false);

        await fireEvent.click(byTestId("zap-webln-pay"));
        await flush();
        expect(t.webLn.provider.sendPayment).toHaveBeenLastCalledWith(t.invoices[1].invoice);
        t.webLn.payments[1].resolve({});
        await flush();
        expect(paidText()).toContain('"amount":"100"');

        // The earlier payment settling afterwards does not replace the completed one.
        t.webLn.payments[0].resolve({});
        await flush();
        expect(paidText()).toContain('"amount":"100"');
        expect(receiptState()).toBe("pending");
    });

    it("a failed WebLN payment of the previous invoice does not show an error on the next invoice", async () => {
        const t = await setup({ webLn: true });
        await submitInvoice();
        await fireEvent.click(byTestId("zap-webln-pay"));
        await flush();
        await backToInput();
        await submitInvoice(100);
        t.webLn.payments[0].reject(new Error("rejected"));
        await flush();
        expect(phase()).toBe("invoice");
        expect(screen.queryByTestId("zap-error")).toBeNull();
        // The previous invoice is still watched for a receipt.
        t.relay.emitReceipt(t.invoices[0]);
        await flush();
        expect(paidText()).toContain('"amount":"21"');
    });
});

describe("ZapDialog payment state: teardown", () => {
    async function expectEverythingStopped(t: Awaited<ReturnType<typeof setup>>, checksBefore: number) {
        expect(t.relay.active()).toBe(0);
        await advance(RECEIPT_TIMEOUT_MS + HINT_DELAY_MS);
        expect(t.service.isInvoicePaid).toHaveBeenCalledTimes(checksBefore);
        expect(t.relay.active()).toBe(0);
    }

    it("closing the dialog stops every watch, check and pending request", async () => {
        const t = await setup({ verify: true, deferInvoices: true });
        await fireEvent.click(byTestId("zap-submit"));
        t.releaseInvoice(0);
        await flush();
        await backToInput();
        await submitInvoice(100);
        expect(phase()).toBe("invoicing");
        const check = t.holdChecks();
        await advance(VERIFY_INTERVAL_MS);
        const checks = t.service.isInvoicePaid.mock.calls.length;
        expect(checks).toBeGreaterThan(0);

        await closeDialog();
        expect(t.onOpenChange).toHaveBeenCalledTimes(1);
        expect(t.onOpenChange).toHaveBeenCalledWith(false);
        expect(t.invoiceSignals[1].aborted).toBe(true);
        expect(t.verifySignals.every((signal) => signal.aborted)).toBe(true);
        check.resolve(true);
        await expectEverythingStopped(t, checks);
    });

    it("a WebLN payment or receipt that finishes after closing does nothing", async () => {
        const t = await setup({ webLn: true });
        await submitInvoice();
        await fireEvent.click(byTestId("zap-webln-pay"));
        await fireEvent.click(byTestId("zap-copy-invoice"));
        await closeDialog();
        t.webLn.payments[0].resolve({});
        t.relay.emitReceipt(t.invoices[0]);
        await advance(HINT_DELAY_MS);
        expect(receiptState()).toBeNull();
        expect(hintShown()).toBe(false);
        expect(t.onOpenChange).toHaveBeenCalledTimes(1);
    });

    it("closing on the completion view stops waiting for the receipt", async () => {
        const t = await setup({ webLn: true });
        await submitInvoice();
        await fireEvent.click(byTestId("zap-webln-pay"));
        t.webLn.payments[0].resolve({});
        await flush();
        expect(t.relay.active()).toBe(1);
        await closeDialog();
        expect(t.relay.active()).toBe(0);
    });

    it("switching the account closes the dialog and stops everything", async () => {
        const t = await setup({ verify: true });
        await submitInvoice();
        await backToInput();
        await submitInvoice(100);
        await fireEvent.click(byTestId("zap-copy-invoice"));
        await advance(VERIFY_INTERVAL_MS);
        const checks = t.service.isInvoicePaid.mock.calls.length;
        expect(t.relay.active()).toBe(2);

        setZapDialogTestPubkey("another-pubkey");
        await flush();
        expect(t.onOpenChange).toHaveBeenCalledWith(false);
        t.relay.emitReceipt(t.invoices[0]);
        t.settle(t.invoices[1]);
        await expectEverythingStopped(t, checks);
    });

    it("destroying the component stops everything", async () => {
        const t = await setup({ verify: true });
        await submitInvoice();
        await fireEvent.click(byTestId("zap-copy-invoice"));
        await advance(VERIFY_INTERVAL_MS);
        const checks = t.service.isInvoicePaid.mock.calls.length;
        t.view.unmount();
        await flush();
        await expectEverythingStopped(t, checks);
    });
});
