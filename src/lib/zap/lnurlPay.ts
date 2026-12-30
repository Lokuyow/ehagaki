import { bech32 } from "@scure/base";
import { getSatoshisAmountFromBolt11 } from "nostr-tools/nip57";
import type { LightningAddress } from "./zapCapability";

export { extractLightningAddress, type LightningAddress } from "./zapCapability";

/**
 * LNURL-pay (LUD-06/LUD-16) resolution for NIP-57 Zaps.
 * Every external value is validated here before it reaches the dialog or a signer.
 */

export type ZapErrorCode =
    | "profile_not_found"
    | "no_lightning_address"
    | "invalid_lightning_address"
    | "lnurl_fetch_failed"
    | "lnurl_invalid_response"
    | "nostr_not_supported"
    | "amount_out_of_range"
    | "invoice_failed"
    | "invoice_mismatch"
    | "invalid_zap_target"
    | "nostr_not_ready"
    | "nostr_sign_event_not_supported"
    | "zap_stale"
    | "zap_busy"
    | "zap_aborted"
    | "zap_error";

export class ZapError extends Error {
    readonly code: ZapErrorCode;
    /** Message returned by the LNURL service. External plain text, render as text only. */
    readonly reason?: string;
    /** i18n key that describes the failure better than the code, such as a Nosskey notice. */
    readonly messageKey?: string;

    constructor(code: ZapErrorCode, options: { reason?: string; messageKey?: string } = {}) {
        super(code);
        this.name = "ZapError";
        this.code = code;
        if (options.reason) this.reason = options.reason;
        if (options.messageKey) this.messageKey = options.messageKey;
    }
}

export interface LnurlPayParams {
    callback: string;
    minSendableMsat: number;
    maxSendableMsat: number;
    /** LUD-12 comment length. 0 when the service does not accept comments. */
    commentAllowed: number;
    /** Pubkey that signs kind 9735 receipts. */
    nostrPubkey: string;
}

export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

export const LNURL_FETCH_TIMEOUT_MS = 15_000;
const LUD06_MAX_LENGTH = 2_000;
const EXTERNAL_REASON_MAX_LENGTH = 200;
const LUD16_PATTERN = /^([a-z0-9._+-]+)@((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63})$/;
const HEX_PUBKEY_PATTERN = /^[0-9a-f]{64}$/;

function toSafeHttpsUrl(value: string): URL | null {
    let url: URL;
    try {
        url = new URL(value);
    } catch {
        return null;
    }
    if (url.protocol !== "https:" || url.username || url.password || !url.hostname) return null;
    return url;
}

export function resolveLnurlPayUrl(address: LightningAddress): string {
    if (address.type === "lud16") {
        const match = LUD16_PATTERN.exec(address.value.toLowerCase());
        if (!match) throw new ZapError("invalid_lightning_address");
        const [, name, domain] = match;
        const url = toSafeHttpsUrl(`https://${domain}/.well-known/lnurlp/${encodeURIComponent(name)}`);
        if (!url) throw new ZapError("invalid_lightning_address");
        return url.toString();
    }

    const encoded = address.value.toLowerCase().replace(/^lightning:/, "");
    let decodedUrl: string;
    try {
        // LNURLs exceed the 90-character BIP-173 limit, so the length limit is set explicitly.
        const { prefix, words } = bech32.decode(encoded, LUD06_MAX_LENGTH);
        if (prefix !== "lnurl") throw new Error("unexpected prefix");
        decodedUrl = new TextDecoder("utf-8", { fatal: true }).decode(bech32.fromWords(words));
    } catch {
        throw new ZapError("invalid_lightning_address");
    }
    const url = toSafeHttpsUrl(decodedUrl);
    if (!url) throw new ZapError("invalid_lightning_address");
    return url.toString();
}

function createLinkedAbort(signal: AbortSignal | undefined, timeoutMs: number) {
    const controller = new AbortController();
    const abort = () => controller.abort();
    if (signal?.aborted) controller.abort();
    else signal?.addEventListener("abort", abort, { once: true });
    const timer = setTimeout(abort, timeoutMs);
    return {
        signal: controller.signal,
        dispose: () => {
            clearTimeout(timer);
            signal?.removeEventListener("abort", abort);
        },
    };
}

async function fetchLnurlJson(
    url: string,
    options: { fetch?: FetchLike; signal?: AbortSignal; timeoutMs?: number },
    failureCode: ZapErrorCode,
): Promise<Record<string, unknown>> {
    const fetchFn: FetchLike = options.fetch ?? ((input, init) => fetch(input, init));
    const linked = createLinkedAbort(options.signal, options.timeoutMs ?? LNURL_FETCH_TIMEOUT_MS);
    try {
        let response: Response;
        try {
            response = await fetchFn(url, {
                method: "GET",
                credentials: "omit",
                referrerPolicy: "no-referrer",
                headers: { Accept: "application/json" },
                signal: linked.signal,
            });
        } catch {
            if (options.signal?.aborted) throw new ZapError("zap_aborted");
            throw new ZapError(failureCode);
        }
        let body: unknown;
        try {
            body = await response.json();
        } catch {
            if (options.signal?.aborted) throw new ZapError("zap_aborted");
            throw new ZapError(response.ok ? "lnurl_invalid_response" : failureCode);
        }
        if (!body || typeof body !== "object" || Array.isArray(body)) {
            throw new ZapError("lnurl_invalid_response");
        }
        const record = body as Record<string, unknown>;
        if (typeof record.status === "string" && record.status.toUpperCase() === "ERROR") {
            throw new ZapError(failureCode, { reason: sanitizeExternalReason(record.reason) });
        }
        if (!response.ok) throw new ZapError(failureCode);
        return record;
    } finally {
        linked.dispose();
    }
}

function sanitizeExternalReason(reason: unknown): string | undefined {
    if (typeof reason !== "string") return undefined;
    // eslint-disable-next-line no-control-regex
    const text = reason.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
    return text ? text.slice(0, EXTERNAL_REASON_MAX_LENGTH) : undefined;
}

function isPositiveSafeInteger(value: unknown): value is number {
    return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

export function parseLnurlPayParams(body: Record<string, unknown>): LnurlPayParams {
    if (body.tag !== "payRequest" || typeof body.callback !== "string") {
        throw new ZapError("lnurl_invalid_response");
    }
    const callback = toSafeHttpsUrl(body.callback);
    if (!callback) throw new ZapError("lnurl_invalid_response");
    const { minSendable, maxSendable } = body;
    if (!isPositiveSafeInteger(minSendable) || !isPositiveSafeInteger(maxSendable) || minSendable > maxSendable) {
        throw new ZapError("lnurl_invalid_response");
    }
    if (body.allowsNostr !== true || typeof body.nostrPubkey !== "string"
        || !HEX_PUBKEY_PATTERN.test(body.nostrPubkey.toLowerCase())) {
        throw new ZapError("nostr_not_supported");
    }
    const commentAllowed = typeof body.commentAllowed === "number"
        && Number.isSafeInteger(body.commentAllowed) && body.commentAllowed > 0
        ? body.commentAllowed
        : 0;
    return {
        callback: callback.toString(),
        minSendableMsat: minSendable,
        maxSendableMsat: maxSendable,
        commentAllowed,
        nostrPubkey: body.nostrPubkey.toLowerCase(),
    };
}

export async function fetchLnurlPayParams(
    lnurlPayUrl: string,
    options: { fetch?: FetchLike; signal?: AbortSignal; timeoutMs?: number } = {},
): Promise<LnurlPayParams> {
    const body = await fetchLnurlJson(lnurlPayUrl, options, "lnurl_fetch_failed");
    return parseLnurlPayParams(body);
}

/** Smallest and largest whole-sat amounts the service accepts. */
export function getSendableSatsRange(params: Pick<LnurlPayParams, "minSendableMsat" | "maxSendableMsat">) {
    return {
        minSats: Math.ceil(params.minSendableMsat / 1000),
        maxSats: Math.floor(params.maxSendableMsat / 1000),
    };
}

export function isAmountWithinRange(amountMsat: number, params: Pick<LnurlPayParams, "minSendableMsat" | "maxSendableMsat">) {
    return Number.isSafeInteger(amountMsat) && amountMsat >= params.minSendableMsat && amountMsat <= params.maxSendableMsat;
}

export function buildZapCallbackUrl(callback: string, amountMsat: number, zapRequestJson: string): string {
    const url = toSafeHttpsUrl(callback);
    if (!url) throw new ZapError("lnurl_invalid_response");
    url.searchParams.set("amount", String(amountMsat));
    url.searchParams.set("nostr", zapRequestJson);
    return url.toString();
}

export function getBolt11AmountMsat(invoice: string): number {
    return Math.round(getSatoshisAmountFromBolt11(invoice) * 1000);
}

export interface ZapInvoiceResponse {
    invoice: string;
    /** LUD-21 `verify` URL, when the service offers one. https only. */
    verifyUrl: string | null;
}

export async function requestZapInvoiceWithVerify(
    callback: string,
    params: { amountMsat: number; zapRequestJson: string; fetch?: FetchLike; signal?: AbortSignal; timeoutMs?: number },
): Promise<ZapInvoiceResponse> {
    const url = buildZapCallbackUrl(callback, params.amountMsat, params.zapRequestJson);
    const body = await fetchLnurlJson(url, params, "invoice_failed");
    if (typeof body.pr !== "string") throw new ZapError("invoice_failed");
    const invoice = body.pr.trim().toLowerCase();
    if (!/^lnbc[0-9][0-9a-z]+$/.test(invoice)) throw new ZapError("invoice_failed");
    if (getBolt11AmountMsat(invoice) !== params.amountMsat) throw new ZapError("invoice_mismatch");
    const verify = typeof body.verify === "string" ? toSafeHttpsUrl(body.verify.trim()) : null;
    return { invoice, verifyUrl: verify ? verify.toString() : null };
}

export async function requestZapInvoice(
    callback: string,
    params: { amountMsat: number; zapRequestJson: string; fetch?: FetchLike; signal?: AbortSignal; timeoutMs?: number },
): Promise<string> {
    return (await requestZapInvoiceWithVerify(callback, params)).invoice;
}

/**
 * LUD-21: asks the LNURL service whether the invoice was paid. This confirms
 * payments made outside eHagaki (a wallet extension handling the QR link, a
 * phone wallet) when the service is slow or fails to publish the zap receipt.
 * Returns false for "not yet", a mismatching invoice or any failure.
 */
export async function isLnurlInvoiceSettled(
    verifyUrl: string,
    invoice: string,
    options: { fetch?: FetchLike; signal?: AbortSignal; timeoutMs?: number } = {},
): Promise<boolean> {
    const url = toSafeHttpsUrl(verifyUrl);
    if (!url) return false;
    try {
        const body = await fetchLnurlJson(url.toString(), options, "lnurl_fetch_failed");
        if (body.settled !== true) return false;
        return typeof body.pr !== "string" || body.pr.trim().toLowerCase() === invoice;
    } catch {
        return false;
    }
}
