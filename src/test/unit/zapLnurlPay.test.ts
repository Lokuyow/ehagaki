import { describe, expect, it, vi } from "vitest";
import { bech32 } from "@scure/base";
import {
    ZapError,
    buildZapCallbackUrl,
    extractLightningAddress,
    fetchLnurlPayParams,
    getSendableSatsRange,
    requestZapInvoice,
    requestZapInvoiceWithVerify,
    isLnurlInvoiceSettled,
    resolveLnurlPayUrl,
    type FetchLike,
} from "../../lib/zap/lnurlPay";

const NOSTR_PUBKEY = "b".repeat(64);
// 210 sats (2100n) mainnet invoice prefix; the decoder only reads the amount part.
const INVOICE_210_SATS = `lnbc2100n1${"p".repeat(60)}`;

function encodeLnurl(url: string): string {
    return bech32.encode("lnurl", bech32.toWords(new TextEncoder().encode(url)), 2_000);
}

function jsonResponse(body: unknown, init: ResponseInit = {}): Response {
    return new Response(JSON.stringify(body), { status: 200, headers: { "Content-Type": "application/json" }, ...init });
}

function payRequest(overrides: Record<string, unknown> = {}) {
    return {
        tag: "payRequest",
        callback: "https://pay.example/callback?id=1",
        minSendable: 1_000,
        maxSendable: 1_000_000_000,
        metadata: "[]",
        allowsNostr: true,
        nostrPubkey: NOSTR_PUBKEY,
        commentAllowed: 120,
        ...overrides,
    };
}

async function expectZapError(promise: Promise<unknown> | (() => unknown), code: string) {
    try {
        await (typeof promise === "function" ? promise() : promise);
    } catch (error) {
        expect(error).toBeInstanceOf(ZapError);
        expect((error as ZapError).code).toBe(code);
        return error as ZapError;
    }
    throw new Error(`expected ZapError ${code}`);
}

describe("extractLightningAddress", () => {
    it("prefers lud16 over lud06 and trims values", () => {
        expect(extractLightningAddress(JSON.stringify({ lud16: " alice@pay.example ", lud06: "lnurl1x" })))
            .toEqual({ type: "lud16", value: "alice@pay.example" });
        expect(extractLightningAddress(JSON.stringify({ lud06: "LNURL1ABC" }))).toEqual({ type: "lud06", value: "LNURL1ABC" });
    });

    it.each([null, "", "not json", "[]", JSON.stringify({ name: "alice" }), JSON.stringify({ lud16: "  ", lud06: 3 })])(
        "returns null for %s",
        (raw) => {
            expect(extractLightningAddress(raw)).toBeNull();
        },
    );
});

describe("resolveLnurlPayUrl", () => {
    it("builds the well-known URL for a lud16 address", () => {
        expect(resolveLnurlPayUrl({ type: "lud16", value: "Alice@Pay.Example" }))
            .toBe("https://pay.example/.well-known/lnurlp/alice");
    });

    it.each(["alice", "alice@", "@pay.example", "alice@localhost", "alice@127.0.0.1", "a/b@pay.example", "alice@pay.example/x"])(
        "rejects the lud16 value %s",
        async (value) => {
            await expectZapError(() => resolveLnurlPayUrl({ type: "lud16", value }), "invalid_lightning_address");
        },
    );

    it("decodes a bech32 lud06 LNURL longer than the BIP-173 limit", () => {
        const url = `https://pay.example/lnurlp/${"x".repeat(80)}`;
        expect(resolveLnurlPayUrl({ type: "lud06", value: encodeLnurl(url).toUpperCase() })).toBe(url);
        expect(resolveLnurlPayUrl({ type: "lud06", value: `lightning:${encodeLnurl(url)}` })).toBe(url);
    });

    it.each([
        ["http URL", encodeLnurl("http://pay.example/lnurlp/alice")],
        ["credentials", encodeLnurl("https://user:pw@pay.example/lnurlp/alice")],
        ["wrong prefix", bech32.encode("lnbc", bech32.toWords(new TextEncoder().encode("https://pay.example")), 2_000)],
        ["garbage", "lnurl1qqqq"],
    ])("rejects a lud06 with %s", async (_label, value) => {
        await expectZapError(() => resolveLnurlPayUrl({ type: "lud06", value }), "invalid_lightning_address");
    });
});

describe("fetchLnurlPayParams", () => {
    it("fetches without credentials or referrer and returns validated params", async () => {
        const fetch = vi.fn<FetchLike>(async () => jsonResponse(payRequest({ nostrPubkey: NOSTR_PUBKEY.toUpperCase() })));
        const params = await fetchLnurlPayParams("https://pay.example/.well-known/lnurlp/alice", { fetch });
        expect(params).toEqual({
            callback: "https://pay.example/callback?id=1",
            minSendableMsat: 1_000,
            maxSendableMsat: 1_000_000_000,
            commentAllowed: 120,
            nostrPubkey: NOSTR_PUBKEY,
        });
        expect(fetch).toHaveBeenCalledWith("https://pay.example/.well-known/lnurlp/alice",
            expect.objectContaining({ credentials: "omit", referrerPolicy: "no-referrer", method: "GET" }));
        expect(getSendableSatsRange(params)).toEqual({ minSats: 1, maxSats: 1_000_000 });
    });

    it.each([
        ["no allowsNostr", { allowsNostr: false }, "nostr_not_supported"],
        ["a bad nostrPubkey", { nostrPubkey: "xyz" }, "nostr_not_supported"],
        ["a withdraw tag", { tag: "withdrawRequest" }, "lnurl_invalid_response"],
        ["an http callback", { callback: "http://pay.example/cb" }, "lnurl_invalid_response"],
        ["min above max", { minSendable: 10_000, maxSendable: 1_000 }, "lnurl_invalid_response"],
        ["a fractional amount", { minSendable: 1.5 }, "lnurl_invalid_response"],
    ])("rejects a payRequest with %s", async (_label, overrides, code) => {
        const fetch: FetchLike = async () => jsonResponse(payRequest(overrides));
        await expectZapError(fetchLnurlPayParams("https://pay.example/x", { fetch }), code);
    });

    it("treats a missing commentAllowed as no comment support", async () => {
        const fetch: FetchLike = async () => jsonResponse(payRequest({ commentAllowed: undefined }));
        expect((await fetchLnurlPayParams("https://pay.example/x", { fetch })).commentAllowed).toBe(0);
    });

    it("keeps a sanitized LNURL error reason", async () => {
        const fetch: FetchLike = async () => jsonResponse({ status: "ERROR", reason: "user\nnot found" }, { status: 404 });
        const error = await expectZapError(fetchLnurlPayParams("https://pay.example/x", { fetch }), "lnurl_fetch_failed");
        expect(error.reason).toBe("user not found");
    });

    it("reports network failures and aborts separately", async () => {
        await expectZapError(fetchLnurlPayParams("https://pay.example/x", { fetch: async () => { throw new TypeError("offline"); } }),
            "lnurl_fetch_failed");
        const controller = new AbortController();
        const pending = fetchLnurlPayParams("https://pay.example/x", {
            signal: controller.signal,
            fetch: (_url, init) => new Promise((_resolve, reject) => {
                init?.signal?.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError")));
            }),
        });
        controller.abort();
        await expectZapError(pending, "zap_aborted");
    });

    it("times out a slow service", async () => {
        vi.useFakeTimers();
        try {
            const pending = fetchLnurlPayParams("https://pay.example/x", {
                timeoutMs: 1_000,
                fetch: (_url, init) => new Promise((_resolve, reject) => {
                    init?.signal?.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError")));
                }),
            });
            const settled = expectZapError(pending, "lnurl_fetch_failed");
            await vi.advanceTimersByTimeAsync(1_000);
            await settled;
        } finally {
            vi.useRealTimers();
        }
    });
});

describe("requestZapInvoice", () => {
    it("sends amount and the zap request, and accepts an invoice for the same amount", async () => {
        const fetch = vi.fn<FetchLike>(async () => jsonResponse({ pr: INVOICE_210_SATS.toUpperCase(), routes: [] }));
        const zapRequestJson = JSON.stringify({ kind: 9734, content: "hi & bye" });
        const invoice = await requestZapInvoice("https://pay.example/callback?id=1", { amountMsat: 210_000, zapRequestJson, fetch });
        expect(invoice).toBe(INVOICE_210_SATS);
        const url = new URL(fetch.mock.calls[0][0]);
        expect(url.origin + url.pathname).toBe("https://pay.example/callback");
        expect(url.searchParams.get("id")).toBe("1");
        expect(url.searchParams.get("amount")).toBe("210000");
        expect(url.searchParams.get("nostr")).toBe(zapRequestJson);
    });

    it("rejects an invoice for a different amount", async () => {
        const fetch: FetchLike = async () => jsonResponse({ pr: INVOICE_210_SATS });
        await expectZapError(requestZapInvoice("https://pay.example/cb", { amountMsat: 21_000, zapRequestJson: "{}", fetch }),
            "invoice_mismatch");
    });

    it.each([
        ["no pr", {}],
        ["a testnet invoice", { pr: `lntb2100n1${"p".repeat(60)}` }],
        ["a regtest invoice", { pr: `lnbcrt2100n1${"p".repeat(60)}` }],
        ["a non-invoice", { pr: "javascript:alert(1)" }],
    ])("rejects a response with %s", async (_label, body) => {
        const fetch: FetchLike = async () => jsonResponse(body);
        await expectZapError(requestZapInvoice("https://pay.example/cb", { amountMsat: 210_000, zapRequestJson: "{}", fetch }),
            "invoice_failed");
    });

    it("returns the service reason for an ERROR response", async () => {
        const fetch: FetchLike = async () => jsonResponse({ status: "ERROR", reason: "Amount too small" });
        const error = await expectZapError(
            requestZapInvoice("https://pay.example/cb", { amountMsat: 210_000, zapRequestJson: "{}", fetch }),
            "invoice_failed",
        );
        expect(error.reason).toBe("Amount too small");
    });

    it("returns an https LUD-21 verify URL and drops any other", async () => {
        const withVerify: FetchLike = async () => jsonResponse({ pr: INVOICE_210_SATS, verify: "https://pay.example/verify/1" });
        await expect(requestZapInvoiceWithVerify("https://pay.example/cb", { amountMsat: 210_000, zapRequestJson: "{}", fetch: withVerify }))
            .resolves.toEqual({ invoice: INVOICE_210_SATS, verifyUrl: "https://pay.example/verify/1" });
        for (const verify of ["http://pay.example/verify/1", "javascript:alert(1)", 42]) {
            const fetch: FetchLike = async () => jsonResponse({ pr: INVOICE_210_SATS, verify });
            await expect(requestZapInvoiceWithVerify("https://pay.example/cb", { amountMsat: 210_000, zapRequestJson: "{}", fetch }))
                .resolves.toEqual({ invoice: INVOICE_210_SATS, verifyUrl: null });
        }
    });

    it("reports an invoice as settled only for settled: true and the same invoice", async () => {
        const check = (body: unknown) => isLnurlInvoiceSettled("https://pay.example/verify/1", INVOICE_210_SATS,
            { fetch: async () => jsonResponse(body as Record<string, unknown>) });
        await expect(check({ status: "OK", settled: true, pr: INVOICE_210_SATS.toUpperCase() })).resolves.toBe(true);
        await expect(check({ status: "OK", settled: true })).resolves.toBe(true);
        await expect(check({ status: "OK", settled: false })).resolves.toBe(false);
        await expect(check({ status: "OK", settled: "true" })).resolves.toBe(false);
        await expect(check({ status: "OK", settled: true, pr: `lnbc10n1${"q".repeat(60)}` })).resolves.toBe(false);
        await expect(check({ status: "ERROR", reason: "not found" })).resolves.toBe(false);
        await expect(isLnurlInvoiceSettled("https://pay.example/verify/1", INVOICE_210_SATS,
            { fetch: async () => { throw new Error("offline"); } })).resolves.toBe(false);
        await expect(isLnurlInvoiceSettled("http://pay.example/verify/1", INVOICE_210_SATS,
            { fetch: async () => jsonResponse({ settled: true }) })).resolves.toBe(false);
    });

    it("refuses a non-https callback", () => {
        expect(() => buildZapCallbackUrl("http://pay.example/cb", 1_000, "{}")).toThrow(ZapError);
    });
});
