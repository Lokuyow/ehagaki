import { describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey, verifyEvent, type EventTemplate } from "nostr-tools";
import { ZapService, type ZapPreparation } from "../../lib/zap/zapService";
import { ZapError, type FetchLike } from "../../lib/zap/lnurlPay";
import type { AuthState, NostrEvent } from "../../lib/types";

const NOSTR_PUBKEY = "b".repeat(64);
const INVOICE_21_SATS = `lnbc210n1${"p".repeat(60)}`;
const LNURL = "https://pay.example/.well-known/lnurlp/alice";
const CALLBACK = "https://pay.example/callback";

function jsonResponse(body: unknown): Response {
    return new Response(JSON.stringify(body), { status: 200, headers: { "Content-Type": "application/json" } });
}

function setup(options: { metadataRaw?: string | null; authType?: AuthState["type"]; signer?: (template: EventTemplate) => Promise<unknown> } = {}) {
    const userKey = generateSecretKey();
    const authorKey = generateSecretKey();
    const authStateStore = {
        value: { type: options.authType ?? "nip07", isAuthenticated: true, isValid: true, pubkey: getPublicKey(userKey) } as AuthState,
    };
    const target = finalizeEvent({ kind: 1, content: "hello", created_at: 1_700_000_000, tags: [] }, authorKey) as NostrEvent;
    const fetch = vi.fn<FetchLike>(async (url) => {
        if (url === LNURL) {
            return jsonResponse({ tag: "payRequest", callback: CALLBACK, minSendable: 1_000, maxSendable: 100_000_000,
                allowsNostr: true, nostrPubkey: NOSTR_PUBKEY, commentAllowed: 10, metadata: "[]" });
        }
        return jsonResponse({ pr: INVOICE_21_SATS });
    });
    const signEvent = vi.fn(options.signer ?? (async (template: EventTemplate) => finalizeEvent(template, userKey)));
    const loadMetadataRaw = vi.fn(async () => options.metadataRaw === undefined
        ? JSON.stringify({ name: "alice", lud16: "alice@pay.example" })
        : options.metadataRaw);
    const lookupRecipientReadRelays = vi.fn(async () => ["wss://recipient-read.example/"]);
    const service = new ZapService({
        authStateStore,
        getNip07Signer: () => ({ signEvent }),
        loadMetadataRaw,
        lookupRecipientReadRelays,
        getOwnReadRelays: () => ["wss://own-read.example/", "wss://own-read.example"],
        fetch,
        now: () => 1_700_000_100_000,
    });
    return { service, target, fetch, signEvent, loadMetadataRaw, lookupRecipientReadRelays, authStateStore, userKey };
}

async function expectZapError(promise: Promise<unknown>, code: string) {
    await expect(promise).rejects.toBeInstanceOf(ZapError);
    await promise.catch((error: ZapError) => expect(error.code).toBe(code));
}

describe("ZapService.prepare", () => {
    it("resolves the LNURL service and the receipt relays without signing", async () => {
        const { service, target, fetch, signEvent, loadMetadataRaw, lookupRecipientReadRelays } = setup();
        const preparation = await service.prepare({ target, relayHints: ["wss://hint.example"] });

        expect(preparation.recipientPubkey).toBe(target.pubkey);
        expect(preparation.lightningAddress).toBe("alice@pay.example");
        expect(preparation.lnurlPay).toMatchObject({ callback: CALLBACK, nostrPubkey: NOSTR_PUBKEY, commentAllowed: 10 });
        expect(preparation.relays).toEqual([
            "wss://own-read.example/",
            "wss://recipient-read.example/",
            "wss://hint.example/",
        ]);
        expect(loadMetadataRaw).toHaveBeenCalledWith(target.pubkey, expect.objectContaining({ relayHints: ["wss://hint.example/"] }));
        expect(lookupRecipientReadRelays).toHaveBeenCalledWith(target.pubkey, expect.anything());
        expect(fetch).toHaveBeenCalledTimes(1);
        expect(signEvent).not.toHaveBeenCalled();
    });

    it.each([
        ["no profile", null, "profile_not_found"],
        ["no address", JSON.stringify({ name: "alice" }), "no_lightning_address"],
        ["a bad address", JSON.stringify({ lud16: "alice" }), "invalid_lightning_address"],
    ])("fails with %s", async (_label, metadataRaw, code) => {
        const { service, target, fetch } = setup({ metadataRaw });
        await expectZapError(service.prepare({ target, relayHints: [] }), code);
        expect(fetch).not.toHaveBeenCalled();
    });

    it("rejects targets that are not signed or not zappable", async () => {
        const { service, target } = setup();
        await expectZapError(service.prepare({ target: { ...target, content: "tampered" }, relayHints: [] }), "invalid_zap_target");
        const reaction = finalizeEvent({ kind: 7, content: "+", created_at: 1, tags: [] }, generateSecretKey()) as NostrEvent;
        await expectZapError(service.prepare({ target: reaction, relayHints: [] }), "invalid_zap_target");
    });
});

describe("ZapService.createInvoice", () => {
    async function prepared(context: ReturnType<typeof setup>): Promise<ZapPreparation> {
        return context.service.prepare({ target: context.target, relayHints: [] });
    }

    it("signs a NIP-57 zap request and sends it only to the LNURL callback", async () => {
        const context = setup();
        const preparation = await prepared(context);
        const result = await context.service.createInvoice({
            preparation, amountSats: 21, comment: "  thanks for the post  ", isCurrent: () => true,
        });

        expect(result.invoice).toBe(INVOICE_21_SATS);
        expect(result.amountMsat).toBe(21_000);
        const zapRequest = result.zapRequest;
        expect(verifyEvent(zapRequest)).toBe(true);
        expect(zapRequest.kind).toBe(9734);
        expect(zapRequest.pubkey).toBe(getPublicKey(context.userKey));
        expect(zapRequest.created_at).toBe(1_700_000_100);
        // commentAllowed is 10, so the comment is trimmed and cut.
        expect(zapRequest.content).toBe("thanks for");
        expect(zapRequest.tags).toEqual([
            ["p", context.target.pubkey],
            ["amount", "21000"],
            ["relays", ...preparation.relays],
            ["e", context.target.id],
            ["k", "1"],
        ]);

        const callback = new URL(context.fetch.mock.calls[1][0]);
        expect(callback.origin + callback.pathname).toBe(CALLBACK);
        expect(callback.searchParams.get("amount")).toBe("21000");
        expect(JSON.parse(callback.searchParams.get("nostr")!)).toEqual(JSON.parse(JSON.stringify(zapRequest)));
    });

    it("zaps a NIP-88 poll with its k tag and no a tag", async () => {
        const context = setup();
        const poll = finalizeEvent({ kind: 1068, content: "Which one?", created_at: 1_700_000_000,
            tags: [["option", "a1", "A"], ["option", "b2", "B"], ["polltype", "singlechoice"]] }, generateSecretKey()) as NostrEvent;
        const preparation = await context.service.prepare({ target: poll, relayHints: [] });
        const { zapRequest } = await context.service.createInvoice({
            preparation, amountSats: 21, comment: "", isCurrent: () => true,
        });

        expect(verifyEvent(zapRequest)).toBe(true);
        expect(zapRequest.tags).toContainEqual(["e", poll.id]);
        expect(zapRequest.tags).toContainEqual(["p", poll.pubkey]);
        expect(zapRequest.tags).toContainEqual(["k", "1068"]);
        expect(zapRequest.tags.some((tag) => tag[0] === "a")).toBe(false);
    });

    it("zaps a profile (kind 0) by its public key, without an e tag", async () => {
        const context = setup();
        const profile = finalizeEvent({ kind: 0, content: "{}", created_at: 1_700_000_000, tags: [] }, generateSecretKey()) as NostrEvent;
        const preparation = await context.service.prepare({ target: profile, relayHints: [] });
        const { zapRequest } = await context.service.createInvoice({
            preparation, amountSats: 21, comment: "", isCurrent: () => true,
        });

        expect(verifyEvent(zapRequest)).toBe(true);
        expect(zapRequest.tags).toEqual([["p", profile.pubkey], ["amount", "21000"], ["relays", ...preparation.relays]]);
    });

    it("releases the busy lock when the dialog aborts while the signer never answers", async () => {
        const context = setup({ signer: () => new Promise<never>(() => undefined) });
        const preparation = await prepared(context);
        const controller = new AbortController();
        const hung = context.service.createInvoice({
            preparation, amountSats: 21, comment: "", isCurrent: () => true, signal: controller.signal,
        });
        await vi.waitFor(() => expect(context.signEvent).toHaveBeenCalledTimes(1));
        await expectZapError(context.service.createInvoice({ preparation, amountSats: 21, comment: "", isCurrent: () => true }),
            "zap_busy");
        controller.abort();
        await expectZapError(hung, "zap_aborted");

        context.signEvent.mockImplementation(async (template: EventTemplate) => finalizeEvent(template, context.userKey));
        const result = await context.service.createInvoice({ preparation, amountSats: 21, comment: "", isCurrent: () => true });
        expect(result.invoice).toBe(INVOICE_21_SATS);
    });

    it("cuts the comment by code point, never inside an emoji", async () => {
        const context = setup();
        const preparation = await prepared(context);
        // commentAllowed is 10: nine characters then two emoji (each two UTF-16 units).
        const result = await context.service.createInvoice({
            preparation, amountSats: 21, comment: "あいうえおかきくけ🎉🎉", isCurrent: () => true,
        });
        expect(result.zapRequest.content).toBe("あいうえおかきくけ🎉");
        expect(result.zapRequest.content.isWellFormed()).toBe(true);
    });

    it("rejects amounts outside the service range before signing", async () => {
        const context = setup();
        const preparation = await prepared(context);
        for (const amountSats of [0, 1.5, 100_001, Number.NaN]) {
            await expectZapError(context.service.createInvoice({ preparation, amountSats, comment: "", isCurrent: () => true }),
                "amount_out_of_range");
        }
        expect(context.signEvent).not.toHaveBeenCalled();
    });

    it("refuses public-key-only logins", async () => {
        const context = setup({ authType: "npub" });
        const preparation = await prepared(context);
        await expectZapError(context.service.createInvoice({ preparation, amountSats: 21, comment: "", isCurrent: () => true }),
            "nostr_not_ready");
    });

    it("stops when the session changes while signing", async () => {
        let release!: () => void;
        const context = setup({
            signer: async (template) => {
                await new Promise<void>((resolve) => { release = resolve; });
                return finalizeEvent(template, generateSecretKey());
            },
        });
        const preparation = await prepared(context);
        const pending = context.service.createInvoice({ preparation, amountSats: 21, comment: "", isCurrent: () => true });
        await vi.waitFor(() => expect(context.signEvent).toHaveBeenCalled());
        context.authStateStore.value = { ...context.authStateStore.value, pubkey: "c".repeat(64) };
        release();
        await expectZapError(pending, "zap_stale");
        expect(context.fetch).toHaveBeenCalledTimes(1);
    });

    it("rejects a signature from another key", async () => {
        const context = setup({ signer: async (template) => finalizeEvent(template, generateSecretKey()) });
        const preparation = await prepared(context);
        await expectZapError(context.service.createInvoice({ preparation, amountSats: 21, comment: "", isCurrent: () => true }),
            "zap_error");
        expect(context.fetch).toHaveBeenCalledTimes(1);
    });

    it("runs one request at a time", async () => {
        let release!: () => void;
        const context = setup({
            signer: async (template) => {
                await new Promise<void>((resolve) => { release = resolve; });
                return finalizeEvent(template, context.userKey);
            },
        });
        const preparation = await prepared(context);
        const first = context.service.createInvoice({ preparation, amountSats: 21, comment: "", isCurrent: () => true });
        await vi.waitFor(() => expect(context.signEvent).toHaveBeenCalled());
        await expectZapError(context.service.createInvoice({ preparation, amountSats: 21, comment: "", isCurrent: () => true }),
            "zap_busy");
        release();
        await expect(first).resolves.toMatchObject({ invoice: INVOICE_21_SATS });
    });
});
