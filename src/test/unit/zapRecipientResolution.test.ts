/**
 * Issue #693: behavior locked before the Zap recipient resolution (kind 0 → Lightning address → LNURL-pay)
 * is shared and cached between `ZapService.prepare` and `zapSignerDirectory`.
 *
 * Communication counts that the optimization is expected to reduce are deliberately not pinned here.
 * What is pinned: error results, the newest kind 0 deciding the address, abort isolation,
 * retries after failures, and the signer directory's status contract.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/svelte";
import { bech32 } from "@scure/base";
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools";
import type { RxNostr } from "rx-nostr";
import "../../i18n";
import { locale, waitLocale } from "svelte-i18n";
import type { ProfileMetadataCacheEntry } from "../../lib/profileMetadataCache.svelte";
import type { NostrEvent } from "../../lib/types";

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

import { ZapService } from "../../lib/zap/zapService";
import { ZapError, type FetchLike } from "../../lib/zap/lnurlPay";
import { planZapRecipientMetadataLoad } from "../../lib/zap/zapRecipientMetadata";
import { ZAP_RECIPIENT_LNURL_CACHE_TTL_MS, createZapRecipientResolver } from "../../lib/zap/zapRecipientResolver";
import { createZapSignerDirectory } from "../../lib/zap/zapSignerDirectory.svelte";
import PostZapActionButton from "../../components/PostZapActionButton.svelte";

const authorKey = generateSecretKey();
const RECIPIENT = getPublicKey(authorKey);
const serviceKey = generateSecretKey();
const SERVICE_PUBKEY = getPublicKey(serviceKey);
const ALICE_URL = "https://pay.example/.well-known/lnurlp/alice";
const BOB_URL = "https://other.example/.well-known/lnurlp/bob";

function jsonResponse(body: unknown, init: ResponseInit = {}): Response {
    return new Response(JSON.stringify(body), { status: 200, headers: { "Content-Type": "application/json" }, ...init });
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

function encodeLnurl(url: string): string {
    return bech32.encode("lnurl", bech32.toWords(new TextEncoder().encode(url)), 2_000);
}

function targetNote(): NostrEvent {
    return finalizeEvent({ kind: 1, content: "hello", created_at: 1_700_000_000, tags: [] }, authorKey) as NostrEvent;
}

async function expectZapError(promise: Promise<unknown>, code: string) {
    const error = await promise.then(() => null, (caught: unknown) => caught);
    expect(error).toBeInstanceOf(ZapError);
    expect((error as ZapError).code).toBe(code);
}

type MetadataRawSource = () => Promise<string | null> | string | null;

function createService(options: { metadataRaw?: MetadataRawSource; fetch: FetchLike }) {
    const loadMetadataRaw = vi.fn(async () => (options.metadataRaw ? options.metadataRaw() : metadata({ lud16: "alice@pay.example" })));
    const service = new ZapService({
        authStateStore: { value: { type: "nip07", isAuthenticated: true, isValid: true, pubkey: "c".repeat(64) } as never },
        loadMetadataRaw,
        lookupRecipientReadRelays: async () => [],
        getOwnReadRelays: () => [],
        fetch: options.fetch,
    });
    return { service, loadMetadataRaw };
}

function hangingFetch(): FetchLike {
    return (_url, init) => new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError")));
    });
}

beforeEach(() => {
    cacheMock.entries.clear();
    cacheMock.getProfile.mockReset();
    cacheMock.getProfile.mockResolvedValue(null);
});

afterEach(() => {
    cleanup();
});

describe("planZapRecipientMetadataLoad", () => {
    const NOW = 1_000_000;
    const rxNostr = {} as RxNostr;

    it("uses the fresh kind 0 content received in this session without asking relays", async () => {
        cacheMock.entries.set(RECIPIENT, { metadataRaw: metadata({ lud16: "alice@pay.example" }), staleAtMs: NOW + 1 });
        const plan = planZapRecipientMetadataLoad(RECIPIENT, { rxNostr, relayHints: [] }, () => NOW);
        expect(plan.initialMetadataRaw).toBe(metadata({ lud16: "alice@pay.example" }));
        await expect(plan.metadataRawPromise).resolves.toBe(metadata({ lud16: "alice@pay.example" }));
        expect(cacheMock.getProfile).not.toHaveBeenCalled();
    });

    it("offers stale session content early and refreshes the kind 0 from relays", async () => {
        cacheMock.entries.set(RECIPIENT, { metadataRaw: metadata({ lud16: "alice@pay.example" }), staleAtMs: NOW });
        cacheMock.getProfile.mockImplementation(async () => {
            cacheMock.entries.set(RECIPIENT, { metadataRaw: metadata({ lud16: "bob@other.example" }) });
            return {};
        });

        const plan = planZapRecipientMetadataLoad(RECIPIENT, { rxNostr, relayHints: [] }, () => NOW);

        expect(plan.initialMetadataRaw).toBe(metadata({ lud16: "alice@pay.example" }));
        await expect(plan.metadataRawPromise).resolves.toBe(metadata({ lud16: "bob@other.example" }));
        expect(cacheMock.getProfile).toHaveBeenCalledWith(RECIPIENT, expect.objectContaining({ forceRefresh: true }));
    });

    it("uses stale session content as is when there is no relay session to refresh with", async () => {
        cacheMock.entries.set(RECIPIENT, { metadataRaw: metadata({ lud16: "alice@pay.example" }), staleAtMs: NOW });
        const plan = planZapRecipientMetadataLoad(RECIPIENT, { relayHints: [] }, () => NOW);
        await expect(plan.metadataRawPromise).resolves.toBe(metadata({ lud16: "alice@pay.example" }));
        expect(cacheMock.getProfile).not.toHaveBeenCalled();
    });

    it("refetches from relays when the entry was restored from IndexedDB without raw content", async () => {
        const controller = new AbortController();
        cacheMock.entries.set(RECIPIENT, { metadataRaw: null });
        cacheMock.getProfile.mockImplementation(async () => {
            cacheMock.entries.set(RECIPIENT, { metadataRaw: metadata({ lud16: "bob@other.example" }) });
            return {};
        });

        const plan = planZapRecipientMetadataLoad(RECIPIENT, { relayHints: ["wss://hint.example/"], signal: controller.signal });

        expect(plan.initialMetadataRaw).toBeNull();
        await expect(plan.metadataRawPromise).resolves.toBe(metadata({ lud16: "bob@other.example" }));
        expect(cacheMock.getProfile).toHaveBeenCalledWith(RECIPIENT, expect.objectContaining({
            additionalRelays: ["wss://hint.example/"],
            forceRefresh: true,
            signal: controller.signal,
        }));
    });

    it("returns null when the relay refresh finds no kind 0 (timeout or failure)", async () => {
        cacheMock.entries.set(RECIPIENT, { metadataRaw: null });
        await expect(planZapRecipientMetadataLoad(RECIPIENT, { relayHints: [] }).metadataRawPromise).resolves.toBeNull();
        expect(cacheMock.getProfile).toHaveBeenCalledTimes(1);
    });
});

describe("zapRecipientResolver with the session profile cache", () => {
    const NOW = 1_000_000;
    const rxNostr = {} as RxNostr;

    function staleEntry(raw: string) {
        cacheMock.entries.set(RECIPIENT, { metadataRaw: raw, staleAtMs: NOW });
    }

    it("aborts the early LNURL-pay request with the caller while the stale kind 0 refreshes", async () => {
        staleEntry(metadata({ lud16: "alice@pay.example" }));
        cacheMock.getProfile.mockImplementation(() => new Promise(() => undefined));
        let fetchAborted = false;
        const fetch = vi.fn<FetchLike>((_url, init) => new Promise<Response>((_resolve, reject) => {
            init?.signal?.addEventListener("abort", () => {
                fetchAborted = true;
                reject(new DOMException("aborted", "AbortError"));
            });
        }));
        const resolver = createZapRecipientResolver({ fetch, now: () => NOW });
        const controller = new AbortController();

        const pending = resolver.resolve(RECIPIENT, { rxNostr, signal: controller.signal });
        await vi.waitFor(() => expect(fetch).toHaveBeenCalledWith(ALICE_URL, expect.anything()));
        controller.abort();

        await expectZapError(pending, "zap_aborted");
        expect(fetchAborted).toBe(true);
    });

    it("fails with the refreshed kind 0's error even when the early LNURL-pay request succeeded", async () => {
        staleEntry(metadata({ lud16: "alice@pay.example" }));
        cacheMock.getProfile.mockImplementation(async () => {
            cacheMock.entries.set(RECIPIENT, { metadataRaw: metadata({ lud16: "alice" }) });
            return {};
        });
        const resolver = createZapRecipientResolver({ fetch: async () => jsonResponse(payRequest()), now: () => NOW });

        await expectZapError(resolver.resolve(RECIPIENT, { rxNostr }), "invalid_lightning_address");
    });

    it("does not cache a result that arrives after clear()", async () => {
        cacheMock.entries.set(RECIPIENT, { metadataRaw: metadata({ lud16: "alice@pay.example" }) });
        const responders: Array<(response: Response) => void> = [];
        const fetch = vi.fn<FetchLike>(() => new Promise<Response>((resolve) => { responders.push(resolve); }));
        const resolver = createZapRecipientResolver({ fetch, now: () => NOW });

        // A service that answers even though clear() aborted the request.
        const before = resolver.resolve(RECIPIENT, {});
        await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
        resolver.clear();
        responders[0](jsonResponse(payRequest()));
        await before.catch(() => undefined);

        const after = resolver.resolve(RECIPIENT, {});
        await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(2));
        responders[1](jsonResponse(payRequest()));
        await expect(after).resolves.toMatchObject({ lightningAddress: "alice@pay.example" });
    });

    it("reuses a cached service when the recipient switches back to an earlier address within the TTL", async () => {
        let time = NOW;
        const fetch = vi.fn<FetchLike>(async (url) => jsonResponse(payRequest({
            callback: url === BOB_URL ? "https://other.example/callback" : "https://pay.example/callback",
        })));
        const resolver = createZapRecipientResolver({ fetch, now: () => time });
        const resolveWith = (lud16: string) => {
            cacheMock.entries.set(RECIPIENT, { metadataRaw: metadata({ lud16 }) });
            return resolver.resolve(RECIPIENT, {});
        };

        await resolveWith("alice@pay.example");
        await expect(resolveWith("bob@other.example")).resolves.toMatchObject({ lnurlPay: { callback: "https://other.example/callback" } });
        await expect(resolveWith("alice@pay.example")).resolves.toMatchObject({ lnurlPay: { callback: "https://pay.example/callback" } });
        expect(fetch).toHaveBeenCalledTimes(2);

        time += ZAP_RECIPIENT_LNURL_CACHE_TTL_MS;
        await resolveWith("alice@pay.example");
        expect(fetch).toHaveBeenCalledTimes(3);
    });
});

describe("ZapService.prepare: recipient resolution edge cases", () => {
    it("resolves a lud06-only profile without a display address", async () => {
        const fetch = vi.fn<FetchLike>(async () => jsonResponse(payRequest()));
        const { service } = createService({ metadataRaw: () => metadata({ lud06: encodeLnurl(ALICE_URL) }), fetch });

        const preparation = await service.prepare({ target: targetNote(), relayHints: [] });

        expect(preparation.lightningAddress).toBeNull();
        expect(fetch).toHaveBeenCalledWith(ALICE_URL, expect.anything());
    });

    it("lowercases a lud16 address for display and the well-known URL", async () => {
        const fetch = vi.fn<FetchLike>(async () => jsonResponse(payRequest()));
        const { service } = createService({ metadataRaw: () => metadata({ lud16: " Alice@Pay.Example " }), fetch });

        const preparation = await service.prepare({ target: targetNote(), relayHints: [] });

        expect(preparation.lightningAddress).toBe("alice@pay.example");
        expect(fetch).toHaveBeenCalledWith(ALICE_URL, expect.anything());
    });

    it.each([
        ["no kind 0 (relay timeout)", null, "profile_not_found"],
        ["kind 0 that is not JSON", "{", "no_lightning_address"],
        ["an empty lud16 and no lud06", metadata({ lud16: "  " }), "no_lightning_address"],
        ["a lud06 that is not an LNURL", metadata({ lud06: "lnurl1invalid" }), "invalid_lightning_address"],
        ["a lud06 pointing to http", metadata({ lud06: encodeLnurl("http://pay.example/x") }), "invalid_lightning_address"],
    ])("fails before any LNURL request with %s", async (_label, raw, code) => {
        const fetch = vi.fn<FetchLike>(async () => jsonResponse(payRequest()));
        const { service } = createService({ metadataRaw: () => raw, fetch });
        await expectZapError(service.prepare({ target: targetNote(), relayHints: [] }), code);
        expect(fetch).not.toHaveBeenCalled();
    });

    it.each([
        ["an HTTP error", () => new Response("down", { status: 503 }), "lnurl_fetch_failed"],
        ["a body that is not JSON", () => new Response("<html>", { status: 200 }), "lnurl_invalid_response"],
        ["a JSON array", () => jsonResponse([]), "lnurl_invalid_response"],
        ["missing allowsNostr", () => jsonResponse(payRequest({ allowsNostr: undefined })), "nostr_not_supported"],
        ["missing nostrPubkey", () => jsonResponse(payRequest({ nostrPubkey: undefined })), "nostr_not_supported"],
        ["a zero minSendable", () => jsonResponse(payRequest({ minSendable: 0 })), "lnurl_invalid_response"],
    ])("reports %s from the LNURL service", async (_label, respond, code) => {
        const { service } = createService({ fetch: async () => respond() });
        await expectZapError(service.prepare({ target: targetNote(), relayHints: [] }), code);
    });

    it("accepts a service whose minimum equals its maximum", async () => {
        const { service } = createService({ fetch: async () => jsonResponse(payRequest({ minSendable: 21_000, maxSendable: 21_000 })) });
        const preparation = await service.prepare({ target: targetNote(), relayHints: [] });
        expect(preparation.lnurlPay).toMatchObject({ minSendableMsat: 21_000, maxSendableMsat: 21_000 });
    });

    it("lets the retry button succeed after a failed LNURL request", async () => {
        const fetch = vi.fn<FetchLike>()
            .mockResolvedValueOnce(new Response("down", { status: 503 }))
            .mockImplementation(async () => jsonResponse(payRequest()));
        const { service } = createService({ fetch });

        await expectZapError(service.prepare({ target: targetNote(), relayHints: [] }), "lnurl_fetch_failed");
        await expect(service.prepare({ target: targetNote(), relayHints: [] })).resolves.toMatchObject({
            lnurlPay: { nostrPubkey: SERVICE_PUBKEY },
        });
    });

    it("lets the retry button succeed after the kind 0 was not found", async () => {
        const raws = [null, metadata({ lud16: "alice@pay.example" })];
        const { service } = createService({ metadataRaw: () => raws.shift() ?? null, fetch: async () => jsonResponse(payRequest()) });

        await expectZapError(service.prepare({ target: targetNote(), relayHints: [] }), "profile_not_found");
        await expect(service.prepare({ target: targetNote(), relayHints: [] })).resolves.toMatchObject({
            lightningAddress: "alice@pay.example",
        });
    });

    it("uses the newest kind 0 address after the recipient changes it", async () => {
        let raw = metadata({ lud16: "alice@pay.example" });
        const fetch = vi.fn<FetchLike>(async (url) => jsonResponse(payRequest({
            callback: url === BOB_URL ? "https://other.example/callback" : "https://pay.example/callback",
        })));
        const { service } = createService({ metadataRaw: () => raw, fetch });

        const first = await service.prepare({ target: targetNote(), relayHints: [] });
        raw = metadata({ lud16: "bob@other.example" });
        const second = await service.prepare({ target: targetNote(), relayHints: [] });

        expect(first.lnurlPay.callback).toBe("https://pay.example/callback");
        expect(second.lightningAddress).toBe("bob@other.example");
        expect(second.lnurlPay.callback).toBe("https://other.example/callback");
        expect(fetch).toHaveBeenLastCalledWith(BOB_URL, expect.anything());
    });

    it("fails instead of reusing the old address after the recipient removes it", async () => {
        let raw = metadata({ lud16: "alice@pay.example" });
        const { service } = createService({ metadataRaw: () => raw, fetch: async () => jsonResponse(payRequest()) });

        await service.prepare({ target: targetNote(), relayHints: [] });
        raw = metadata({});
        await expectZapError(service.prepare({ target: targetNote(), relayHints: [] }), "no_lightning_address");
    });

    it("aborts while the kind 0 is loading without starting the LNURL request", async () => {
        const controller = new AbortController();
        let resolveRaw!: (value: string) => void;
        const fetch = vi.fn<FetchLike>(async () => jsonResponse(payRequest()));
        const { service, loadMetadataRaw } = createService({
            metadataRaw: () => new Promise<string>((resolve) => { resolveRaw = resolve; }),
            fetch,
        });

        const pending = service.prepare({ target: targetNote(), relayHints: [], signal: controller.signal });
        await vi.waitFor(() => expect(loadMetadataRaw).toHaveBeenCalled());
        controller.abort();
        resolveRaw(metadata({ lud16: "alice@pay.example" }));

        await expectZapError(pending, "zap_aborted");
        expect(fetch).not.toHaveBeenCalled();
    });

    it("aborts while the LNURL service is loading", async () => {
        const controller = new AbortController();
        const fetch = vi.fn<FetchLike>(hangingFetch());
        const { service } = createService({ fetch });

        const pending = service.prepare({ target: targetNote(), relayHints: [], signal: controller.signal });
        await vi.waitFor(() => expect(fetch).toHaveBeenCalled());
        controller.abort();
        await expectZapError(pending, "zap_aborted");
    });

    it("keeps a concurrent dialog's preparation when another dialog for the same recipient is closed", async () => {
        const responders: Array<(response: Response) => void> = [];
        const fetch = vi.fn<FetchLike>((_url, init) => new Promise<Response>((resolve, reject) => {
            responders.push(resolve);
            init?.signal?.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError")));
        }));
        const { service } = createService({ fetch });
        const closed = new AbortController();

        const aborted = service.prepare({ target: targetNote(), relayHints: [], signal: closed.signal });
        const kept = service.prepare({ target: targetNote(), relayHints: [] });
        await vi.waitFor(() => expect(fetch).toHaveBeenCalled());
        closed.abort();
        await expectZapError(aborted, "zap_aborted");
        await vi.waitFor(() => expect(responders.length).toBeGreaterThan(0));
        for (const respond of responders) respond(jsonResponse(payRequest()));

        await expect(kept).resolves.toMatchObject({ lnurlPay: { nostrPubkey: SERVICE_PUBKEY } });
    });
});

describe("zapSignerDirectory", () => {
    const sender = generateSecretKey();

    function receipt(signer: Uint8Array = serviceKey): NostrEvent {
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
            tags: [["p", RECIPIENT], ["bolt11", `lnbc210n1${"p".repeat(60)}`], ["description", JSON.stringify(request)]],
        }, signer) as NostrEvent;
    }

    function createDirectory(options: { metadataRaw?: MetadataRawSource; fetch?: FetchLike; now?: () => number } = {}) {
        const loadMetadataRaw = vi.fn(async () => (options.metadataRaw ? options.metadataRaw() : metadata({ lud16: "alice@pay.example" })));
        const fetch = vi.fn<FetchLike>(options.fetch ?? (async () => jsonResponse(payRequest())));
        const directory = createZapSignerDirectory({ loadMetadataRaw, fetch, now: options.now });
        return { directory, loadMetadataRaw, fetch };
    }

    it("reports unknown while looking up, then verifies the recipient's LNURL service signer", async () => {
        const { directory, fetch } = createDirectory();
        const valid = receipt();
        const forged = receipt(generateSecretKey());

        directory.ensure(RECIPIENT, { relayHints: ["wss://hint.example/"] });
        expect(directory.status(valid)).toBe("unknown");
        expect(directory.status(forged)).toBe("unknown");

        await vi.waitFor(() => expect(directory.status(valid)).toBe("verified"));
        expect(directory.status(forged)).toBe("mismatch");
        expect(fetch).toHaveBeenCalledWith(ALICE_URL, expect.anything());
    });

    it("passes relay hints to the kind 0 load", async () => {
        const { directory, loadMetadataRaw } = createDirectory();
        directory.ensure(RECIPIENT, { relayHints: ["wss://hint.example/"] });
        await vi.waitFor(() => expect(loadMetadataRaw).toHaveBeenCalledWith(RECIPIENT, expect.objectContaining({
            relayHints: ["wss://hint.example/"],
        })));
    });

    it("treats a receipt that does not parse as a mismatch", () => {
        const { directory } = createDirectory();
        expect(directory.status({ ...receipt(), tags: [] })).toBe("mismatch");
    });

    it("looks a recipient up once while pending and after it resolved", async () => {
        const { directory, loadMetadataRaw, fetch } = createDirectory();
        directory.ensure(RECIPIENT);
        directory.ensure(RECIPIENT);
        await vi.waitFor(() => expect(directory.status(receipt())).toBe("verified"));
        directory.ensure(RECIPIENT);

        expect(loadMetadataRaw).toHaveBeenCalledTimes(1);
        expect(fetch).toHaveBeenCalledTimes(1);
    });

    it.each<[string, MetadataRawSource | undefined, FetchLike | undefined]>([
        ["no kind 0", () => null, undefined],
        ["no Lightning address", () => metadata({}), undefined],
        ["an invalid Lightning address", () => metadata({ lud16: "alice" }), undefined],
        ["an LNURL HTTP failure", undefined, async () => new Response("down", { status: 503 })],
        ["an LNURL without Nostr support", undefined, async () => jsonResponse(payRequest({ allowsNostr: false }))],
        ["a kind 0 load that throws", () => Promise.reject(new Error("relay")), undefined],
    ])("leaves receipts unknown (shown) after %s", async (_label, metadataRaw, fetch) => {
        const { directory, loadMetadataRaw } = createDirectory({ metadataRaw, fetch });
        directory.ensure(RECIPIENT);
        await vi.waitFor(() => expect(loadMetadataRaw).toHaveBeenCalled());
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(directory.status(receipt())).toBe("unknown");
        expect(directory.status(receipt(generateSecretKey()))).toBe("unknown");
    });

    it("retries a failed lookup only after ten minutes", async () => {
        let time = 1_000_000;
        let fail = true;
        const { directory, fetch } = createDirectory({
            now: () => time,
            fetch: async () => (fail ? new Response("down", { status: 503 }) : jsonResponse(payRequest())),
        });

        directory.ensure(RECIPIENT);
        await vi.waitFor(() => expect(fetch).toHaveBeenCalledTimes(1));
        await new Promise((resolve) => setTimeout(resolve, 0));
        fail = false;
        time += 10 * 60_000 - 1;
        directory.ensure(RECIPIENT);
        expect(fetch).toHaveBeenCalledTimes(1);

        time += 1;
        directory.ensure(RECIPIENT);
        await vi.waitFor(() => expect(directory.status(receipt())).toBe("verified"));
        expect(fetch).toHaveBeenCalledTimes(2);
    });

    it("forgets every result on clear and looks the recipient up again", async () => {
        const { directory, fetch } = createDirectory();
        directory.ensure(RECIPIENT);
        await vi.waitFor(() => expect(directory.status(receipt())).toBe("verified"));

        directory.clear();
        expect(directory.status(receipt())).toBe("unknown");
        directory.ensure(RECIPIENT);
        await vi.waitFor(() => expect(directory.status(receipt())).toBe("verified"));
        expect(fetch).toHaveBeenCalledTimes(2);
    });

    it("verifies against the same LNURL service that prepare resolves for the recipient", async () => {
        const fetch: FetchLike = async () => jsonResponse(payRequest());
        const { directory } = createDirectory({ fetch });
        const { service } = createService({ fetch });

        const [preparation] = await Promise.all([
            service.prepare({ target: targetNote(), relayHints: [] }),
            Promise.resolve(directory.ensure(RECIPIENT)),
        ]);
        await vi.waitFor(() => expect(directory.status(receipt())).toBe("verified"));
        expect(preparation.lnurlPay.nostrPubkey).toBe(SERVICE_PUBKEY);
    });
});

describe("PostZapActionButton", () => {
    beforeEach(async () => {
        locale.set("en");
        await waitLocale();
    });

    function renderButton(entry: Pick<ProfileMetadataCacheEntry, "metadataRaw"> | null) {
        if (entry) cacheMock.entries.set(RECIPIENT, entry);
        render(PostZapActionButton, { props: { recipientPubkey: RECIPIENT, onZap: () => undefined } });
        return screen.getByRole<HTMLButtonElement>("button");
    }

    it("stays enabled when the profile is unknown", () => {
        expect(renderButton(null).disabled).toBe(false);
    });

    it("stays enabled for a profile restored from IndexedDB without raw kind 0 content", () => {
        expect(renderButton({ metadataRaw: null }).disabled).toBe(false);
    });

    it("is disabled when the received kind 0 has no Lightning address", () => {
        expect(renderButton({ metadataRaw: metadata({}) }).disabled).toBe(true);
    });

    it("is enabled when the received kind 0 has a Lightning address", () => {
        expect(renderButton({ metadataRaw: metadata({ lud06: encodeLnurl(ALICE_URL) }) }).disabled).toBe(false);
    });
});
