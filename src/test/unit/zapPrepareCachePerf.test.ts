import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import type { RxNostr } from "rx-nostr";
import type { NostrEvent } from "../../lib/types";
import { ZapError, type FetchLike } from "../../lib/zap/lnurlPay";

const cacheMock = vi.hoisted(() => ({
    entries: new Map<string, { metadataRaw: string | null; staleAtMs?: number }>(),
    getProfile: vi.fn(),
}));

vi.mock("../../lib/profileMetadataCache.svelte", () => ({
    profileMetadataCache: {
        getReactiveEntry: (pubkey: string) => cacheMock.entries.get(pubkey) ?? null,
        getProfile: cacheMock.getProfile,
    },
}));

import { ZapService, zapService } from "../../lib/zap/zapService";
import {
    ZAP_RECIPIENT_LNURL_CACHE_TTL_MS,
    createZapRecipientResolver,
} from "../../lib/zap/zapRecipientResolver";
import { createZapSignerDirectory, zapSignerDirectory } from "../../lib/zap/zapSignerDirectory.svelte";

const authorKey = generateSecretKey();
const RECIPIENT = getPublicKey(authorKey);
const serviceKey = generateSecretKey();
const SERVICE_PUBKEY = getPublicKey(serviceKey);
const otherServiceKey = generateSecretKey();
const OTHER_SERVICE_PUBKEY = getPublicKey(otherServiceKey);

const ALICE_URL = "https://pay.example/.well-known/lnurlp/alice";
const BOB_URL = "https://other.example/.well-known/lnurlp/bob";

function jsonResponse(body: unknown, init: ResponseInit = {}): Response {
    return new Response(JSON.stringify(body), {
        status: 200,
        headers: { "Content-Type": "application/json" },
        ...init,
    });
}

function payRequest(overrides: Record<string, unknown> = {}) {
    return {
        tag: "payRequest",
        callback: "https://pay.example/callback",
        minSendable: 1_000,
        maxSendable: 100_000_000,
        metadata: "[]",
        allowsNostr: true,
        nostrPubkey: SERVICE_PUBKEY,
        commentAllowed: 0,
        ...overrides,
    };
}

function metadata(fields: Record<string, unknown>): string {
    return JSON.stringify({ name: "alice", ...fields });
}

function targetNote(): NostrEvent {
    return finalizeEvent({
        kind: 1,
        content: "perf test",
        created_at: 1_700_000_000,
        tags: [],
    }, authorKey) as NostrEvent;
}

function receipt(signer: Uint8Array = serviceKey): NostrEvent {
    const sender = generateSecretKey();
    const request = finalizeEvent({
        kind: 9734,
        created_at: 1_700_000_000,
        content: "",
        tags: [["relays", "wss://relay.example"], ["p", RECIPIENT], ["amount", "21000"]],
    }, sender);
    return finalizeEvent({
        kind: 9735,
        created_at: 1_700_000_100,
        content: "",
        tags: [
            ["p", RECIPIENT],
            ["bolt11", `lnbc210n1${"p".repeat(60)}`],
            ["description", JSON.stringify(request)],
        ],
    }, signer) as NostrEvent;
}

function fakeRxNostr(): RxNostr {
    return {} as RxNostr;
}

async function expectZapError(promise: Promise<unknown>, code: string) {
    const error = await promise.then(() => null, (caught: unknown) => caught);
    expect(error).toBeInstanceOf(ZapError);
    expect((error as ZapError).code).toBe(code);
}

beforeEach(() => {
    cacheMock.entries.clear();
    cacheMock.getProfile.mockReset();
    cacheMock.getProfile.mockResolvedValue(null);
    zapSignerDirectory.clear();
});

afterEach(() => {
    vi.restoreAllMocks();
    zapSignerDirectory.clear();
});

describe("Zap prepare cache and shared recipient resolution (Step 2)", () => {
    it("reuses cached LNURL-pay on repeated ZapService.prepare calls for the same recipient (fetch 2 -> 1) and refreshes after TTL", async () => {
        let time = 1_000_000;
        const fetch = vi.fn<FetchLike>(async () => jsonResponse(payRequest()));
        const loadMetadataRaw = vi.fn(async () => metadata({ lud16: "alice@pay.example" }));
        const service = new ZapService({
            loadMetadataRaw,
            lookupRecipientReadRelays: async () => [],
            getOwnReadRelays: () => [],
            fetch,
            now: () => time,
        });

        const first = await service.prepare({ target: targetNote(), relayHints: [] });
        const second = await service.prepare({ target: targetNote(), relayHints: [] });

        expect(first.lnurlPay.callback).toBe("https://pay.example/callback");
        expect(second.lnurlPay.callback).toBe("https://pay.example/callback");
        expect(fetch).toHaveBeenCalledTimes(1);

        time += ZAP_RECIPIENT_LNURL_CACHE_TTL_MS;
        await service.prepare({ target: targetNote(), relayHints: [] });
        expect(fetch).toHaveBeenCalledTimes(2);
    });

    it("deduplicates concurrent ZapService.prepare and zapSignerDirectory.ensure into one fetch (2 -> 1)", async () => {
        let resolveFetch!: (res: Response) => void;
        const fetch = vi.fn<FetchLike>(() => new Promise<Response>((resolve) => {
            resolveFetch = resolve;
        }));
        const loadMetadataRaw = vi.fn(async () => metadata({ lud16: "alice@pay.example" }));
        const resolver = createZapRecipientResolver({ loadMetadataRaw, fetch });
        const service = new ZapService({
            recipientResolver: resolver,
            lookupRecipientReadRelays: async () => [],
            getOwnReadRelays: () => [],
        });
        const directory = createZapSignerDirectory({ recipientResolver: resolver });

        const preparePromise = service.prepare({ target: targetNote(), relayHints: [] });
        directory.ensure(RECIPIENT);

        await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
        resolveFetch(jsonResponse(payRequest()));

        const preparation = await preparePromise;
        await vi.waitFor(() => expect(directory.status(receipt())).toBe("verified"));

        expect(preparation.lnurlPay.nostrPubkey).toBe(SERVICE_PUBKEY);
        expect(loadMetadataRaw).toHaveBeenCalledTimes(1);
        expect(fetch).toHaveBeenCalledTimes(1);
    });

    it("shares the default singleton resolver between zapService and zapSignerDirectory", async () => {
        cacheMock.entries.set(RECIPIENT, { metadataRaw: metadata({ lud16: "alice@pay.example" }) });
        const fetchSpy = vi.fn<FetchLike>(async () => jsonResponse(payRequest()));
        vi.stubGlobal("fetch", fetchSpy);

        const preparationPromise = zapService.prepare({ target: targetNote(), relayHints: [] });
        zapSignerDirectory.ensure(RECIPIENT);

        const preparation = await preparationPromise;
        await vi.waitFor(() => expect(zapSignerDirectory.status(receipt())).toBe("verified"));

        expect(preparation.lnurlPay.callback).toBe("https://pay.example/callback");
        expect(fetchSpy).toHaveBeenCalledTimes(1);
    });

    it("isolates AbortSignal across shared in-flight requests and aborts underlying fetch only when all callers abort", async () => {
        let abortCount = 0;
        let resolveFetch!: (res: Response) => void;
        const fetch = vi.fn<FetchLike>((_url, init) => new Promise<Response>((resolve, reject) => {
            resolveFetch = resolve;
            init?.signal?.addEventListener("abort", () => {
                abortCount += 1;
                reject(new DOMException("aborted", "AbortError"));
            });
        }));
        const resolver = createZapRecipientResolver({
            loadMetadataRaw: async () => metadata({ lud16: "alice@pay.example" }),
            fetch,
        });
        const service = new ZapService({
            recipientResolver: resolver,
            lookupRecipientReadRelays: async () => [],
            getOwnReadRelays: () => [],
        });
        const directory = createZapSignerDirectory({ recipientResolver: resolver });

        const callerA = new AbortController();
        const abortedPromise = service.prepare({ target: targetNote(), relayHints: [], signal: callerA.signal });
        directory.ensure(RECIPIENT);

        await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
        callerA.abort();

        await expectZapError(abortedPromise, "zap_aborted");
        expect(abortCount).toBe(0);

        resolveFetch(jsonResponse(payRequest()));
        await vi.waitFor(() => expect(directory.status(receipt())).toBe("verified"));

        // Now verify single-caller abort actually cancels the underlying fetch.
        resolver.clear();
        const singleAbort = new AbortController();
        const singlePromise = service.prepare({ target: targetNote(), relayHints: [], signal: singleAbort.signal });
        await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
        singleAbort.abort();
        await expectZapError(singlePromise, "zap_aborted");
        expect(abortCount).toBe(1);
    });

    it("starts LNURL fetch immediately for stale session kind 0 in parallel with kind 0 refresh, and re-resolves if address changes", async () => {
        const time = 1_000_000;
        cacheMock.entries.set(RECIPIENT, {
            metadataRaw: metadata({ lud16: "alice@pay.example" }),
            staleAtMs: time - 1,
        });

        let resolveProfile!: () => void;
        let nextRaw = metadata({ lud16: "alice@pay.example" });
        cacheMock.getProfile.mockImplementation(() => new Promise<null>((resolve) => {
            resolveProfile = () => {
                cacheMock.entries.set(RECIPIENT, {
                    metadataRaw: nextRaw,
                    staleAtMs: time + 300_000,
                });
                resolve(null);
            };
        }));

        const fetchSpy = vi.fn<FetchLike>(async (url) => jsonResponse(payRequest({
            callback: url === BOB_URL ? "https://other.example/callback" : "https://pay.example/callback",
            nostrPubkey: url === BOB_URL ? OTHER_SERVICE_PUBKEY : SERVICE_PUBKEY,
        })));
        const resolver = createZapRecipientResolver({ fetch: fetchSpy, now: () => time });
        const service = new ZapService({
            recipientResolver: resolver,
            lookupRecipientReadRelays: async () => [],
            getOwnReadRelays: () => [],
        });

        // 1) Same address after refresh: LNURL fetch already started before getProfile resolves.
        const firstPromise = service.prepare({ target: targetNote(), relayHints: [], rxNostr: fakeRxNostr() });
        await vi.waitFor(() => expect(fetchSpy).toHaveBeenCalledWith(ALICE_URL, expect.anything()));
        expect(cacheMock.getProfile).toHaveBeenCalledTimes(1);
        resolveProfile();

        const first = await firstPromise;
        expect(first.lightningAddress).toBe("alice@pay.example");
        expect(first.lnurlPay.callback).toBe("https://pay.example/callback");
        expect(fetchSpy).toHaveBeenCalledTimes(1);

        // 2) Stale kind 0 later updates to a new address: invalidates old cache and resolves Bob's LNURL.
        cacheMock.entries.set(RECIPIENT, {
            metadataRaw: metadata({ lud16: "alice@pay.example" }),
            staleAtMs: time - 1,
        });
        nextRaw = metadata({ lud16: "bob@other.example" });
        const secondPromise = service.prepare({ target: targetNote(), relayHints: [], rxNostr: fakeRxNostr() });
        await vi.waitFor(() => expect(cacheMock.getProfile).toHaveBeenCalledTimes(2));
        resolveProfile();

        const second = await secondPromise;
        expect(second.lightningAddress).toBe("bob@other.example");
        expect(second.lnurlPay.callback).toBe("https://other.example/callback");
        expect(fetchSpy).toHaveBeenLastCalledWith(BOB_URL, expect.anything());

        // 3) Stale kind 0 later removes Lightning address: fails with no_lightning_address.
        cacheMock.entries.set(RECIPIENT, {
            metadataRaw: metadata({ lud16: "bob@other.example" }),
            staleAtMs: time - 1,
        });
        nextRaw = metadata({});
        const thirdPromise = service.prepare({ target: targetNote(), relayHints: [], rxNostr: fakeRxNostr() });
        await vi.waitFor(() => expect(cacheMock.getProfile).toHaveBeenCalledTimes(3));
        resolveProfile();

        await expectZapError(thirdPromise, "no_lightning_address");
    });

    it("parallelizes recipient LNURL resolution with NIP-65 read relay lookup in ZapService.prepare", async () => {
        let resolveRelays!: (relays: string[]) => void;
        const lookupRecipientReadRelays = vi.fn(() => new Promise<string[]>((resolve) => {
            resolveRelays = resolve;
        }));
        const fetch = vi.fn<FetchLike>(async () => jsonResponse(payRequest()));
        const service = new ZapService({
            loadMetadataRaw: async () => metadata({ lud16: "alice@pay.example" }),
            lookupRecipientReadRelays,
            getOwnReadRelays: () => [],
            fetch,
        });

        const preparePromise = service.prepare({ target: targetNote(), relayHints: [] });
        // LNURL fetch starts even while lookupRecipientReadRelays is still pending.
        await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
        resolveRelays(["wss://recipient-read.example/"]);

        const preparation = await preparePromise;
        expect(preparation.relays).toEqual(["wss://recipient-read.example/"]);
    });

    it("discards pre-clear in-flight lookups in zapSignerDirectory (generation safety)", async () => {
        let resolveFirstFetch!: (res: Response) => void;
        let call = 0;
        const fetch = vi.fn<FetchLike>(() => {
            call += 1;
            if (call === 1) {
                return new Promise<Response>((resolve) => {
                    resolveFirstFetch = resolve;
                });
            }
            return Promise.resolve(jsonResponse(payRequest({ nostrPubkey: OTHER_SERVICE_PUBKEY })));
        });
        const directory = createZapSignerDirectory({
            loadMetadataRaw: async () => metadata({ lud16: "alice@pay.example" }),
            fetch,
        });

        directory.ensure(RECIPIENT);
        await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));

        directory.clear();
        expect(directory.status(receipt())).toBe("unknown");

        // Complete stale pre-clear request; it must not write back into the directory.
        resolveFirstFetch(jsonResponse(payRequest({ nostrPubkey: SERVICE_PUBKEY })));
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(directory.status(receipt(serviceKey))).toBe("unknown");

        // Fresh lookup after clear reflects the new account/session state.
        directory.ensure(RECIPIENT);
        await vi.waitFor(() => expect(directory.status(receipt(otherServiceKey))).toBe("verified"));
        expect(directory.status(receipt(serviceKey))).toBe("mismatch");
    });

    it("refreshes zapSignerDirectory resolved entry after TTL without flickering to unknown", async () => {
        let time = 1_000_000;
        let currentSigner = serviceKey;
        let currentAddress = "alice@pay.example";
        let resolveSecondFetch!: (res: Response) => void;
        let fetchCount = 0;
        const fetch = vi.fn<FetchLike>(() => {
            fetchCount += 1;
            if (fetchCount === 1) {
                return Promise.resolve(jsonResponse(payRequest({ nostrPubkey: getPublicKey(currentSigner) })));
            }
            return new Promise<Response>((resolve) => {
                resolveSecondFetch = resolve;
            });
        });
        const directory = createZapSignerDirectory({
            loadMetadataRaw: async () => metadata({ lud16: currentAddress }),
            fetch,
            now: () => time,
        });

        directory.ensure(RECIPIENT);
        await vi.waitFor(() => expect(directory.status(receipt(serviceKey))).toBe("verified"));

        time += ZAP_RECIPIENT_LNURL_CACHE_TTL_MS;
        currentAddress = "bob@other.example";
        currentSigner = otherServiceKey;
        directory.ensure(RECIPIENT);

        // Keeps existing resolved status while refreshing in the background.
        expect(directory.status(receipt(serviceKey))).toBe("verified");
        await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
        resolveSecondFetch(jsonResponse(payRequest({ nostrPubkey: OTHER_SERVICE_PUBKEY })));

        await vi.waitFor(() => expect(directory.status(receipt(otherServiceKey))).toBe("verified"));
        expect(directory.status(receipt(serviceKey))).toBe("mismatch");
    });

    it("preserves LNURL security validations and never caches rejected responses", async () => {
        const responses = [
            jsonResponse(payRequest({ callback: "http://pay.example/callback" })),
            jsonResponse(payRequest({ allowsNostr: false })),
            jsonResponse(payRequest({ nostrPubkey: "not-hex" })),
            jsonResponse(payRequest({ minSendable: 10_000, maxSendable: 1_000 })),
            jsonResponse(payRequest()),
        ];
        const fetch = vi.fn<FetchLike>(async () => responses.shift()!);
        const service = new ZapService({
            loadMetadataRaw: async () => metadata({ lud16: "alice@pay.example" }),
            lookupRecipientReadRelays: async () => [],
            getOwnReadRelays: () => [],
            fetch,
        });

        await expectZapError(service.prepare({ target: targetNote(), relayHints: [] }), "lnurl_invalid_response");
        await expectZapError(service.prepare({ target: targetNote(), relayHints: [] }), "nostr_not_supported");
        await expectZapError(service.prepare({ target: targetNote(), relayHints: [] }), "nostr_not_supported");
        await expectZapError(service.prepare({ target: targetNote(), relayHints: [] }), "lnurl_invalid_response");

        const ok = await service.prepare({ target: targetNote(), relayHints: [] });
        expect(ok.lnurlPay.callback).toBe("https://pay.example/callback");
        expect(fetch).toHaveBeenCalledTimes(5);

        // Cached only after a valid response succeeds.
        await service.prepare({ target: targetNote(), relayHints: [] });
        expect(fetch).toHaveBeenCalledTimes(5);
    });
});
