import { afterEach, describe, expect, it, vi } from "vitest";
import { Subject } from "rxjs";
import type { RxNostr } from "rx-nostr";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import { isMatchingZapReceipt, watchZapReceipt } from "../../lib/zap/zapReceiptWatcher";
import type { NostrEvent } from "../../lib/types";

const serviceKey = generateSecretKey();
const SERVICE_PUBKEY = getPublicKey(serviceKey);
const RECIPIENT = "a".repeat(64);
const TARGET_ID = "e".repeat(64);
const INVOICE = `lnbc210n1${"p".repeat(60)}`;
const ZAP_REQUEST_ID = "d".repeat(64);

function receipt(overrides: { key?: Uint8Array; bolt11?: string; description?: string; e?: string; p?: string; kind?: number } = {}) {
    return finalizeEvent({
        kind: overrides.kind ?? 9735,
        created_at: 1_700_000_000,
        content: "",
        tags: [
            ["p", overrides.p ?? RECIPIENT],
            ["e", overrides.e ?? TARGET_ID],
            ["bolt11", overrides.bolt11 ?? INVOICE.toUpperCase()],
            ["description", overrides.description ?? JSON.stringify({ id: ZAP_REQUEST_ID, kind: 9734 })],
        ],
    }, overrides.key ?? serviceKey) as NostrEvent;
}

const match = {
    invoice: INVOICE,
    zapRequestId: ZAP_REQUEST_ID,
    receiptSignerPubkey: SERVICE_PUBKEY,
    targetEventId: TARGET_ID,
    recipientPubkey: RECIPIENT,
};

afterEach(() => vi.useRealTimers());

describe("isMatchingZapReceipt", () => {
    it("accepts the receipt of our invoice signed by the LNURL service", () => {
        expect(isMatchingZapReceipt(receipt(), match)).toBe(true);
    });

    it.each([
        ["another signer", { key: generateSecretKey() }],
        ["another invoice", { bolt11: `lnbc100n1${"q".repeat(60)}` }],
        ["another zap request", { description: JSON.stringify({ id: "f".repeat(64) }) }],
        ["a malformed description", { description: "{" }],
        ["another target", { e: "1".repeat(64) }],
        ["another recipient", { p: "2".repeat(64) }],
        ["another kind", { kind: 9734 }],
    ])("rejects %s", (_label, overrides) => {
        expect(isMatchingZapReceipt(receipt(overrides), match)).toBe(false);
    });
});

describe("watchZapReceipt", () => {
    function createRx() {
        const packets = new Subject<{ event: NostrEvent; from: string }>();
        const emitted: unknown[] = [];
        let unsubscribed = 0;
        const use = vi.fn((rxReq: { emit: (filters: unknown) => void; getReqObservable?: unknown }, _options: unknown) => {
            const originalEmit = rxReq.emit.bind(rxReq);
            rxReq.emit = (filters: unknown) => { emitted.push(filters); originalEmit(filters); };
            return {
                subscribe: (observer: { next: (packet: { event: NostrEvent; from: string }) => void }) => {
                    const subscription = packets.subscribe(observer);
                    return { unsubscribe: () => { unsubscribed += 1; subscription.unsubscribe(); } };
                },
            };
        });
        return { rxNostr: { use } as unknown as Pick<RxNostr, "use">, packets, emitted, use, unsubscribedCount: () => unsubscribed };
    }

    it("subscribes on the zap relays and reports the first matching receipt once", () => {
        const rx = createRx();
        const onPaid = vi.fn();
        watchZapReceipt({ ...match, rxNostr: rx.rxNostr, relays: ["wss://relay.example/"], sinceSec: 1_700_000_100, onPaid });

        expect(rx.use).toHaveBeenCalledWith(expect.anything(), { on: { relays: ["wss://relay.example/"] } });
        expect(rx.emitted).toEqual([{ kinds: [9735], "#e": [TARGET_ID], "#p": [RECIPIENT], since: 1_700_000_040 }]);

        rx.packets.next({ event: receipt({ key: generateSecretKey() }), from: "wss://relay.example/" });
        expect(onPaid).not.toHaveBeenCalled();
        const paid = receipt();
        rx.packets.next({ event: paid, from: "wss://relay.example/" });
        rx.packets.next({ event: paid, from: "wss://relay.example/" });
        expect(onPaid).toHaveBeenCalledOnce();
        expect(onPaid).toHaveBeenCalledWith(paid);
        expect(rx.unsubscribedCount()).toBe(1);
    });

    it("watches a profile zap without an event and ignores receipts that name one", () => {
        const rx = createRx();
        const onPaid = vi.fn();
        watchZapReceipt({ ...match, targetEventId: null, rxNostr: rx.rxNostr, relays: ["wss://relay.example/"], sinceSec: 100, onPaid });
        expect(rx.emitted).toEqual([{ kinds: [9735], "#p": [RECIPIENT], since: 40 }]);
        rx.packets.next({ event: receipt(), from: "wss://relay.example/" });
        expect(onPaid).not.toHaveBeenCalled();
        const profileReceipt = finalizeEvent({ kind: 9735, created_at: 1, content: "", tags: receipt().tags.filter(([name]) => name !== "e") },
            serviceKey) as NostrEvent;
        rx.packets.next({ event: profileReceipt, from: "wss://relay.example/" });
        expect(onPaid).toHaveBeenCalledOnce();
    });

    it("stops on request and on timeout", () => {
        vi.useFakeTimers();
        const rx = createRx();
        const onPaid = vi.fn();
        const onTimeout = vi.fn();
        const stop = watchZapReceipt({ ...match, rxNostr: rx.rxNostr, relays: [], sinceSec: 100, timeoutMs: 1_000, onPaid, onTimeout });
        expect(rx.use).toHaveBeenCalledWith(expect.anything(), { on: { defaultReadRelays: true } });
        vi.advanceTimersByTime(1_000);
        expect(onTimeout).toHaveBeenCalledOnce();
        expect(rx.unsubscribedCount()).toBe(1);
        rx.packets.next({ event: receipt(), from: "wss://relay.example/" });
        expect(onPaid).not.toHaveBeenCalled();

        const rx2 = createRx();
        const stop2 = watchZapReceipt({ ...match, rxNostr: rx2.rxNostr, relays: [], sinceSec: 100, timeoutMs: 1_000, onPaid, onTimeout });
        stop2();
        stop2();
        vi.advanceTimersByTime(1_000);
        expect(rx2.unsubscribedCount()).toBe(1);
        expect(onTimeout).toHaveBeenCalledOnce();
        stop();
    });
});
