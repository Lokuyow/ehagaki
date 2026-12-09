import type { EventTemplate } from "nostr-tools";
import { makeZapRequest } from "nostr-tools/nip57";
import type { RxNostr } from "rx-nostr";
import { seckeySigner } from "@rx-nostr/crypto";
import { authState } from "../../stores/authStore.svelte";
import { relayConfigStore } from "../../stores/relayStore.svelte";
import { isSameAuthSession } from "../sessionLiveness";
import { nosskeySignerForSession, nosskeyErrorMessage } from "../nosskeyBridge.svelte";
import { resolveSessionSigner } from "../auth/sessionSigner";
import { readSessionSecretKey } from "../auth/sessionSecretKey";
import { keyManager } from "../appAuthSession";
import { nip46Service } from "../appNip46Service";
import { parentClientAuthService } from "../parentClientAuthService";
import { prepareSignedEventTemplate, validateSignedEventResult } from "../signedEventResultValidator";
import { verifyRelatedEvent } from "../relatedEventVerification";
import { RelayConfigUtils } from "../relayConfigUtils";
import { getNip65RelayDirectory } from "../nip65RelayDirectory";
import { profileMetadataCache } from "../profileMetadataCache.svelte";
import type { AuthState, KeyManagerInterface, NostrEvent } from "../types";
import { extractLightningAddress, isZapTargetKind } from "./zapCapability";
import {
    ZapError,
    fetchLnurlPayParams,
    isAmountWithinRange,
    requestZapInvoiceWithVerify,
    isLnurlInvoiceSettled,
    resolveLnurlPayUrl,
    type FetchLike,
    type LnurlPayParams,
} from "./lnurlPay";

/** Relays the LNURL service is asked to publish the receipt to (NIP-57 `relays` tag). */
export const ZAP_REQUEST_RELAY_LIMIT = 8;
const NIP65_LOOKUP_DEADLINE_MS = 3_000;
export const ZAP_COMMENT_FALLBACK_MAX_LENGTH = 280;
export const ZAP_AMOUNT_PRESETS = [21, 100, 500, 1000, 5000, 10000] as const;

interface Signer { signEvent?: (event: EventTemplate) => Promise<unknown> }

export interface ZapPreparation {
    target: NostrEvent;
    recipientPubkey: string;
    /** lud16 address for display. null when the profile has only lud06. */
    lightningAddress: string | null;
    lnurlPay: LnurlPayParams;
    relays: string[];
}

export interface ZapInvoiceResult {
    invoice: string;
    amountMsat: number;
    zapRequest: NostrEvent;
    /** LUD-21 payment check, when the LNURL service offers one. */
    verifyUrl?: string | null;
}

interface Deps {
    authStateStore?: { value: AuthState };
    keyManager?: KeyManagerInterface;
    getNip07Signer?: () => Signer | null | undefined;
    getNip46Signer?: (pubkey: string) => Promise<Signer | null | undefined>;
    getParentClientSigner?: () => Signer | null | undefined;
    seckeySignerFn?: (key: string) => Signer;
    /** Raw kind 0 content of the recipient, refreshed from relays when the cache has none. */
    loadMetadataRaw?: (pubkey: string, options: { rxNostr?: RxNostr; relayHints: string[]; signal?: AbortSignal }) => Promise<string | null>;
    getOwnReadRelays?: () => string[];
    lookupRecipientReadRelays?: (pubkey: string, options: { rxNostr?: RxNostr; relayHints: string[] }) => Promise<string[]>;
    fetch?: FetchLike;
    now?: () => number;
}

async function defaultLoadMetadataRaw(
    pubkey: string,
    options: { rxNostr?: RxNostr; relayHints: string[]; signal?: AbortSignal },
): Promise<string | null> {
    const cached = profileMetadataCache.getReactiveEntry(pubkey)?.metadataRaw;
    if (cached) return cached;
    // Entries restored from IndexedDB keep no raw content. Fetch the current kind 0 again.
    await profileMetadataCache.getProfile(pubkey, {
        rxNostr: options.rxNostr,
        additionalRelays: options.relayHints,
        forceRefresh: true,
        signal: options.signal,
    });
    return profileMetadataCache.getReactiveEntry(pubkey)?.metadataRaw ?? null;
}

function defaultOwnReadRelays(): string[] {
    const config = relayConfigStore.value;
    return config ? RelayConfigUtils.extractReadRelays(config) : [];
}

async function defaultLookupRecipientReadRelays(
    pubkey: string,
    options: { rxNostr?: RxNostr; relayHints: string[] },
): Promise<string[]> {
    if (!options.rxNostr) return [];
    try {
        const entry = await getNip65RelayDirectory(options.rxNostr).lookup(pubkey, {
            discoveryRelays: options.relayHints,
            deadlineAt: Date.now() + NIP65_LOOKUP_DEADLINE_MS,
        });
        return entry.readRelays;
    } catch {
        return [];
    }
}

/** Resolves or rejects like `promise`, but rejects with `zap_aborted` as soon as `signal` aborts. */
function untilAborted<T>(promise: Promise<T>, signal: AbortSignal | undefined): Promise<T> {
    if (!signal) return promise;
    if (signal.aborted) {
        promise.catch(() => undefined);
        return Promise.reject(new ZapError("zap_aborted"));
    }
    return new Promise<T>((resolve, reject) => {
        const onAbort = () => reject(new ZapError("zap_aborted"));
        signal.addEventListener("abort", onAbort, { once: true });
        promise.then(
            (value) => { signal.removeEventListener("abort", onAbort); resolve(value); },
            (error) => { signal.removeEventListener("abort", onAbort); reject(error); },
        );
    });
}

export class ZapService {
    private pending: symbol | null = null;
    private readonly deps;

    constructor(deps: Deps = {}) {
        this.deps = {
            authStateStore: deps.authStateStore ?? authState,
            keyManager: deps.keyManager ?? keyManager,
            getNip07Signer: deps.getNip07Signer ?? (() => typeof window !== "undefined" ? window.nostr : null),
            getNip46Signer: deps.getNip46Signer ?? ((pubkey: string) => nip46Service.getSignerForSession(pubkey)),
            getParentClientSigner: deps.getParentClientSigner ?? (() => parentClientAuthService.getSigner()),
            seckeySignerFn: deps.seckeySignerFn ?? seckeySigner,
            loadMetadataRaw: deps.loadMetadataRaw ?? defaultLoadMetadataRaw,
            getOwnReadRelays: deps.getOwnReadRelays ?? defaultOwnReadRelays,
            lookupRecipientReadRelays: deps.lookupRecipientReadRelays ?? defaultLookupRecipientReadRelays,
            fetch: deps.fetch,
            now: deps.now ?? Date.now,
        };
    }

    /** Resolves the recipient's LNURL-pay service and the receipt relays. Signs nothing. */
    async prepare(params: {
        target: NostrEvent;
        relayHints: string[];
        rxNostr?: RxNostr;
        signal?: AbortSignal;
    }): Promise<ZapPreparation> {
        const verified = verifyRelatedEvent(params.target);
        if (!verified || !isZapTargetKind(verified.event.kind)) throw new ZapError("invalid_zap_target");
        const target = verified.event;
        const recipientPubkey = target.pubkey;
        const relayHints = RelayConfigUtils.sanitizeExternalRelayUrls(params.relayHints, {
            limit: RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT,
        });

        const [metadataRaw, recipientReadRelays] = await Promise.all([
            this.deps.loadMetadataRaw(recipientPubkey, { rxNostr: params.rxNostr, relayHints, signal: params.signal }),
            this.deps.lookupRecipientReadRelays(recipientPubkey, { rxNostr: params.rxNostr, relayHints }),
        ]);
        if (params.signal?.aborted) throw new ZapError("zap_aborted");
        if (!metadataRaw) throw new ZapError("profile_not_found");
        const address = extractLightningAddress(metadataRaw);
        if (!address) throw new ZapError("no_lightning_address");
        const lnurlPayUrl = resolveLnurlPayUrl(address);
        const lnurlPay = await fetchLnurlPayParams(lnurlPayUrl, { fetch: this.deps.fetch, signal: params.signal });

        const relays = RelayConfigUtils.sanitizeExternalRelayUrls([
            ...this.deps.getOwnReadRelays(),
            ...recipientReadRelays,
            ...relayHints,
        ], { limit: ZAP_REQUEST_RELAY_LIMIT });
        return {
            target,
            recipientPubkey,
            lightningAddress: address.type === "lud16" ? address.value.toLowerCase() : null,
            lnurlPay,
            relays,
        };
    }

    /** Signs the kind 9734 Zap request and asks the LNURL callback for the invoice. The request is never published. */
    async createInvoice(params: {
        preparation: ZapPreparation;
        amountSats: number;
        comment: string;
        isCurrent: () => boolean;
        signal?: AbortSignal;
    }): Promise<ZapInvoiceResult> {
        if (this.pending) throw new ZapError("zap_busy");
        const operation = Symbol("zap-request");
        this.pending = operation;
        try {
            const auth = this.deps.authStateStore.value;
            const pubkey = auth.pubkey;
            if (!auth.isAuthenticated || auth.type === "npub" || !pubkey) throw new ZapError("nostr_not_ready");
            const isCurrent = () => isSameAuthSession(this.deps.authStateStore.value, auth)
                && auth.isAuthenticated && auth.pubkey === pubkey && params.isCurrent() && !params.signal?.aborted;
            const assertCurrent = () => { if (!isCurrent()) throw new ZapError("zap_stale"); };
            assertCurrent();

            const { preparation } = params;
            const verified = verifyRelatedEvent(preparation.target);
            if (!verified || !isZapTargetKind(verified.event.kind)) throw new ZapError("invalid_zap_target");
            const amountSats = params.amountSats;
            const amountMsat = amountSats * 1000;
            if (!Number.isSafeInteger(amountSats) || amountSats <= 0
                || !isAmountWithinRange(amountMsat, preparation.lnurlPay)) {
                throw new ZapError("amount_out_of_range");
            }
            const maxCommentLength = preparation.lnurlPay.commentAllowed || ZAP_COMMENT_FALLBACK_MAX_LENGTH;
            // Cut by code point so an emoji at the limit is not split into a lone surrogate.
            const comment = Array.from(params.comment.trim()).slice(0, maxCommentLength).join("");

            const template: EventTemplate = {
                ...makeZapRequest({
                    event: verified.event,
                    amount: amountMsat,
                    comment,
                    relays: preparation.relays,
                }),
                created_at: Math.floor(this.deps.now() / 1000),
            };

            const resolving = resolveSessionSigner({
                auth,
                pubkey,
                isActive: isCurrent,
                getCurrentAuth: () => this.deps.authStateStore.value,
                providers: {
                    nip07: this.deps.getNip07Signer,
                    nip46: this.deps.getNip46Signer,
                    parentClient: this.deps.getParentClientSigner,
                    nosskey: (snapshot, isActive) => nosskeySignerForSession(this.deps.authStateStore, snapshot, isActive),
                    getSecretKey: (owner) => readSessionSecretKey(this.deps.keyManager, owner),
                    createSecretKeySigner: this.deps.seckeySignerFn,
                },
            });
            // A remote signer may never answer. Closing the dialog aborts the signal, which must
            // release this operation (and the busy lock) instead of waiting for the signer.
            const resolution = resolving instanceof Promise ? await untilAborted(resolving, params.signal) : resolving;
            assertCurrent();
            if (!resolution.ok) throw new ZapError("nostr_sign_event_not_supported");
            const prepared = prepareSignedEventTemplate(template);
            const signed = await untilAborted(resolution.signer.signEvent(prepared.signerTemplate), params.signal);
            assertCurrent();
            const zapRequest = validateSignedEventResult(prepared.expectedTemplate, signed, pubkey) as NostrEvent;

            const { invoice, verifyUrl } = await requestZapInvoiceWithVerify(preparation.lnurlPay.callback, {
                amountMsat,
                zapRequestJson: JSON.stringify(zapRequest),
                fetch: this.deps.fetch,
                signal: params.signal,
            });
            assertCurrent();
            return { invoice, amountMsat, zapRequest, verifyUrl };
        } catch (error) {
            if (error instanceof ZapError) throw error;
            const nosskeyFailure = nosskeyErrorMessage(error);
            if (nosskeyFailure) throw new ZapError("zap_error", { messageKey: nosskeyFailure });
            throw new ZapError("zap_error");
        } finally {
            if (this.pending === operation) this.pending = null;
        }
    }

    /** LUD-21 check for an invoice from `createInvoice`. False when the service has no `verify` URL. */
    async isInvoicePaid(result: Pick<ZapInvoiceResult, "invoice" | "verifyUrl">, signal?: AbortSignal): Promise<boolean> {
        if (!result.verifyUrl) return false;
        return isLnurlInvoiceSettled(result.verifyUrl, result.invoice, { fetch: this.deps.fetch, signal });
    }
}

export const zapService = new ZapService();
