import { nosskeySignerForSession, nosskeyErrorMessage } from "./nosskeyBridge.svelte";
import { resolveSessionSigner } from "./auth/sessionSigner";
import { readSessionSecretKey } from "./auth/sessionSecretKey";
import { seckeySigner } from "@rx-nostr/crypto";
import type { EventTemplate } from "nostr-tools";
import { authState } from "../stores/authStore.svelte";
import { settingsStore } from "../stores/settingsStore.svelte";
import { keyManager } from "./appAuthSession";
import { nip46Service } from "./appNip46Service";
import { parentClientAuthService } from "./parentClientAuthService";
import { buildClientTag } from "./tags/clientTag";
import { buildPollEventTemplate, type PollDraft } from "./tags/pollTags";
import { prepareSignedEventTemplate, validateSignedEventResult } from "./signedEventResultValidator";
import { isSameAuthSession } from "./sessionLiveness";
import type { AuthState, KeyManagerInterface, PostResult } from "./types";
import type { PostManager } from "./postManager";

interface Signer { signEvent?: (event: EventTemplate) => Promise<unknown> }
export type PollPublishError = "poll_busy" | "nostr_not_ready" | "poll_invalid" | "no_write_relays"
    | "poll_stale" | "nostr_sign_event_not_supported" | "post_error" | string;
export interface PollPublishServiceDeps {
    authStateStore?: { value: AuthState };
    keyManager?: KeyManagerInterface;
    getNip07Signer?: () => Signer | null | undefined;
    getNip46Signer?: (pubkey: string) => Promise<Signer | null | undefined>;
    getParentClientSigner?: () => Signer | null | undefined;
    seckeySignerFn?: (key: string) => Signer;
    getClientTag?: () => string[] | null;
    now?: () => number;
}

/**
 * NIP-88 アンケート (kind 1068) を単独のイベントとして署名・発行する。
 * 本文 (kind 1) への引用挿入は呼び出し側が担う。投稿履歴には保存しない。
 */
export class PollPublishService {
    private pending = false;
    private readonly deps;
    constructor(deps: PollPublishServiceDeps = {}) {
        this.deps = {
            authStateStore: deps.authStateStore ?? authState,
            keyManager: deps.keyManager ?? keyManager,
            getNip07Signer: deps.getNip07Signer ?? (() => typeof window !== "undefined" ? window.nostr : null),
            getNip46Signer: deps.getNip46Signer ?? ((pubkey: string) => nip46Service.getSignerForSession(pubkey)),
            getParentClientSigner: deps.getParentClientSigner ?? (() => parentClientAuthService.getSigner()),
            seckeySignerFn: deps.seckeySignerFn ?? seckeySigner,
            getClientTag: deps.getClientTag ?? (() => buildClientTag(settingsStore.clientTagEnabled)),
            now: deps.now ?? Date.now,
        };
    }

    async publish(params: { draft: PollDraft;
        publisher: Pick<PostManager, "captureAuthorWriteRelays" | "publishSignedEvent">;
        isCurrent: () => boolean }): Promise<PostResult & { error?: PollPublishError }> {
        if (this.pending) return { success: false, error: "poll_busy" };
        this.pending = true;
        try {
            const auth = this.deps.authStateStore.value;
            const pubkey = auth.pubkey;
            if (!auth.isAuthenticated || auth.type === "npub" || !pubkey) return { success: false, error: "nostr_not_ready" };
            const isCurrent = () => isSameAuthSession(this.deps.authStateStore.value, auth) && auth.isAuthenticated
                && auth.pubkey === pubkey && params.isCurrent();
            const assertCurrent = () => { if (!isCurrent()) throw new Error("poll_stale"); };
            assertCurrent();
            const authorWriteRelaySnapshot = Object.freeze([...params.publisher.captureAuthorWriteRelays()]);
            if (authorWriteRelaySnapshot.length === 0) return { success: false, error: "no_write_relays" };
            const template = buildPollEventTemplate({ draft: params.draft, pubkey,
                relays: authorWriteRelaySnapshot, createdAt: Math.floor(this.deps.now() / 1000),
                clientTag: this.deps.getClientTag() });
            if (!template) return { success: false, error: "poll_invalid" };
            const resolving = resolveSessionSigner({ auth, pubkey, isActive: isCurrent,
                getCurrentAuth: () => this.deps.authStateStore.value,
                providers: { nip07: this.deps.getNip07Signer, nip46: this.deps.getNip46Signer,
                    parentClient: this.deps.getParentClientSigner,
                    nosskey: (snapshot, isActive) => nosskeySignerForSession(this.deps.authStateStore, snapshot, isActive),
                    getSecretKey: (owner) => readSessionSecretKey(this.deps.keyManager, owner),
                    createSecretKeySigner: this.deps.seckeySignerFn } });
            const resolution = resolving instanceof Promise ? await resolving : resolving;
            assertCurrent();
            if (!resolution.ok) throw new Error("nostr_sign_event_not_supported");
            const prepared = prepareSignedEventTemplate(template);
            const signed = await resolution.signer.signEvent(prepared.signerTemplate);
            assertCurrent();
            const event = validateSignedEventResult(prepared.expectedTemplate, signed, pubkey);
            assertCurrent();
            const published = await params.publisher.publishSignedEvent({ event, sessionPubkey: pubkey,
                authorWriteRelaySnapshot, isCurrent });
            if (!published.success) return published;
            return { ...published, eventId: event.id, event };
        } catch (error) {
            const nosskeyFailure = nosskeyErrorMessage(error);
            if (nosskeyFailure) return { success: false, error: nosskeyFailure };
            return { success: false, error: error instanceof Error
                && ["poll_stale", "nostr_sign_event_not_supported"].includes(error.message) ? error.message : "post_error" };
        } finally { this.pending = false; }
    }
}
export const pollPublishService = new PollPublishService();
