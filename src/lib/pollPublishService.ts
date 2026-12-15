import { nosskeySignerForSession, nosskeyErrorMessage } from "./nosskeyBridge.svelte";
import { resolveSessionSigner } from "./auth/sessionSigner";
import { readSessionSecretKey } from "./auth/sessionSecretKey";
import { seckeySigner } from "@rx-nostr/crypto";
import type { EventTemplate } from "nostr-tools";
import { ehagakiDb } from "./storage/ehagakiDb";
import { EventRepository } from "./storage/eventRepository";
import { authState } from "../stores/authStore.svelte";
import { settingsStore } from "../stores/settingsStore.svelte";
import { keyManager } from "./appAuthSession";
import { nip46Service } from "./appNip46Service";
import { parentClientAuthService } from "./parentClientAuthService";
import { buildClientTag } from "./tags/clientTag";
import { buildPollEventTemplate, buildPollVoteEventTemplate, type PollDraft, type PollVoteDraft } from "./tags/pollTags";
import { RelayConfigUtils } from "./relayConfigUtils";
import { prepareSignedEventTemplate, validateSignedEventResult } from "./signedEventResultValidator";
import { isSameAuthSession } from "./sessionLiveness";
import type { AuthState, KeyManagerInterface, NostrEvent, PostResult } from "./types";
import type { PostManager } from "./postManager";

const MAX_LAST_VOTE_CREATED_AT_ENTRIES = 200;

type PollPublisher = Pick<PostManager, "captureAuthorWriteRelays" | "publishSignedEvent">;
interface Signer { signEvent?: (event: EventTemplate) => Promise<unknown> }
export type PollPublishError = "poll_busy" | "poll_vote_busy" | "nostr_not_ready" | "poll_invalid"
    | "poll_vote_invalid" | "no_write_relays"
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
    /** 発行したアンケートを端末 DB（events 表）へ保存する。引用プレビューがリレーから取り直さずに表示できる */
    saveEvent?: (event: NostrEvent, relays: string[], isActive: () => boolean) => Promise<void>;
}

let defaultEventRepository: EventRepository | undefined;
function saveToEventStore(event: NostrEvent, relays: string[], isActive: () => boolean): Promise<void> {
    defaultEventRepository ??= new EventRepository(ehagakiDb);
    return defaultEventRepository.save(event, relays, isActive);
}

/**
 * NIP-88 アンケート (kind 1068) を単独のイベントとして署名・発行し、回答 (kind 1018) で投票する。
 * 本文 (kind 1) への引用挿入は呼び出し側が担う。投稿履歴の一覧には入れないが、
 * 引用プレビュー用に端末 DB の events 表へ保存する（失敗しても発行結果は変えない）。
 */
export class PollPublishService {
    private pending = false;
    /** 送信中のアンケート ID。同じアンケートの二重送信だけを防ぐ */
    private readonly votePending = new Set<string>();
    /** 投票者とアンケートごとの、最後に署名した投票の created_at（メモリ内だけ） */
    private readonly lastVoteCreatedAt = new Map<string, number>();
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
            saveEvent: deps.saveEvent ?? saveToEventStore,
        };
    }

    async publish(params: { draft: PollDraft;
        publisher: PollPublisher;
        isCurrent: () => boolean }): Promise<PostResult & { error?: PollPublishError }> {
        if (this.pending) return { success: false, error: "poll_busy" };
        this.pending = true;
        try {
            return await this.signAndPublish({
                publisher: params.publisher,
                isCurrent: params.isCurrent,
                invalidError: "poll_invalid",
                build: ({ pubkey, authorWriteRelays, createdAt, clientTag }) => buildPollEventTemplate({
                    draft: params.draft, pubkey, relays: authorWriteRelays, createdAt, clientTag }),
                onPublished: (event, published, authorWriteRelays, isCurrent) => this.saveBestEffort(event,
                    published.acceptedRelays?.length ? published.acceptedRelays : [...authorWriteRelays], isCurrent),
            });
        } finally { this.pending = false; }
    }

    /**
     * アンケートに投票する（NIP-88 kind 1018）。自分の書き込みリレーに加え、NIP-88 どおり
     * アンケートの relay タグ（外部入力として上限つきで検証）にも送る。同じアンケートへは同時に 1 件まで。
     * 投票し直しが同じ秒でも新しい投票として数えられるよう、created_at は前の投票より必ず大きくする。
     * 履歴・端末 DB には保存しない。
     */
    async vote(params: { vote: PollVoteDraft; pollRelays: readonly string[];
        publisher: PollPublisher;
        isCurrent: () => boolean }): Promise<PostResult & { error?: PollPublishError }> {
        const pollId = params.vote.pollId;
        if (this.votePending.has(pollId)) return { success: false, error: "poll_vote_busy" };
        this.votePending.add(pollId);
        try {
            const pollRelays = RelayConfigUtils.sanitizeExternalRelayUrls([...params.pollRelays], {
                limit: RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT,
            });
            return await this.signAndPublish({
                publisher: params.publisher,
                isCurrent: params.isCurrent,
                invalidError: "poll_vote_invalid",
                additionalWriteRelays: pollRelays,
                build: ({ pubkey, createdAt, clientTag }) => {
                    const key = `${pubkey}:${pollId}`;
                    const previous = this.lastVoteCreatedAt.get(key);
                    const template = buildPollVoteEventTemplate({ vote: params.vote, pubkey, clientTag,
                        createdAt: previous === undefined ? createdAt : Math.max(createdAt, previous + 1) });
                    if (template) {
                        this.lastVoteCreatedAt.delete(key);
                        this.lastVoteCreatedAt.set(key, template.created_at);
                        if (this.lastVoteCreatedAt.size > MAX_LAST_VOTE_CREATED_AT_ENTRIES) {
                            const oldestKey = this.lastVoteCreatedAt.keys().next().value;
                            if (oldestKey !== undefined) this.lastVoteCreatedAt.delete(oldestKey);
                        }
                    }
                    return template;
                },
            });
        } finally { this.votePending.delete(pollId); }
    }

    /** 署名者の解決・署名・検証・発行の共通部分。発行の途中でセッションが変わったら止める */
    private async signAndPublish(params: {
        publisher: PollPublisher;
        isCurrent: () => boolean;
        invalidError: PollPublishError;
        additionalWriteRelays?: readonly string[];
        build: (input: { pubkey: string; authorWriteRelays: readonly string[]; createdAt: number;
            clientTag: string[] | null }) => EventTemplate & { pubkey: string } | null;
        onPublished?: (event: NostrEvent, published: PostResult, authorWriteRelays: readonly string[],
            isCurrent: () => boolean) => void;
    }): Promise<PostResult & { error?: PollPublishError }> {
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
            const template = params.build({ pubkey, authorWriteRelays: authorWriteRelaySnapshot,
                createdAt: Math.floor(this.deps.now() / 1000), clientTag: this.deps.getClientTag() });
            if (!template) return { success: false, error: params.invalidError };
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
                authorWriteRelaySnapshot, isCurrent,
                ...(params.additionalWriteRelays?.length ? { additionalWriteRelays: params.additionalWriteRelays } : {}) });
            if (!published.success) return published;
            params.onPublished?.(event, published, authorWriteRelaySnapshot, isCurrent);
            return { ...published, eventId: event.id, event };
        } catch (error) {
            const nosskeyFailure = nosskeyErrorMessage(error);
            if (nosskeyFailure) return { success: false, error: nosskeyFailure };
            return { success: false, error: error instanceof Error
                && ["poll_stale", "nostr_sign_event_not_supported"].includes(error.message) ? error.message : "post_error" };
        }
    }

    /** 端末 DB への保存は待たない。失敗しても発行の成否には影響させない */
    private saveBestEffort(event: NostrEvent, relays: string[], isCurrent: () => boolean): void {
        if (!isCurrent()) return;
        try {
            void Promise.resolve(this.deps.saveEvent(event, relays, isCurrent)).catch(() => undefined);
        } catch { /* 保存できなくても発行は成功している */ }
    }
}
export const pollPublishService = new PollPublishService();
