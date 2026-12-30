import { useRelayQuery, type RelayQuerySummary } from "./relay/query";
import { createRxBackwardReq } from "rx-nostr";
import type { RxNostr } from "rx-nostr";
import { nip19 } from "nostr-tools";
import type { NostrEvent, ReplyQuoteState, RelayConfig } from "./types";
import { RelayConfigUtils } from "./relayConfigUtils";
import { FALLBACK_RELAYS } from "./relayLists";
import { isHostRelayConfigActive } from "./hostRelayRuntime";
import { parsePostHistoryThreadReferences } from "./postHistoryNip10Utils";
import { parseProfileNaddr, profileAddress, profileQuoteUri } from "./profileReference";
import { decodeEventPointerValue } from "./eventPointerUtils";
import { toEncodableRelayHints } from "./utils/nostrUtils";

/** `q` tag value of a quote: the event ID, or the address of a profile (kind 0). */
export function getQuoteTagValue(quote: Pick<ReplyQuoteState, "eventId" | "referencedEvent">): string {
    const event = quote.referencedEvent;
    return event?.kind === 0 ? profileAddress(event.pubkey) : quote.eventId;
}

/** `nostr:naddr` of a quoted profile, or null for any other event. */
export function getProfileQuoteUri(quote: Pick<ReplyQuoteState, "relayHints" | "referencedEvent">): string | null {
    const event = quote.referencedEvent;
    return event?.kind === 0 ? profileQuoteUri({ pubkey: event.pubkey, relayHints: quote.relayHints }) : null;
}

export interface ReplyQuoteServiceDeps {
    console?: Console;
    setTimeoutFn?: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>;
    clearTimeoutFn?: (id: ReturnType<typeof setTimeout>) => void;
}

export type ReferencedEventFetchResult =
    | { status: 'found'; event: NostrEvent; relayUrl: string | null }
    | { status: 'not-found' }
    | { status: 'timeout' }
    | { status: 'error' }
    | { status: 'cancelled' };

export interface ReferencedEventFetchTask {
    promise: Promise<ReferencedEventFetchResult>;
    cancel(): void;
}

export class ReplyQuoteService {
    private console: Console;
    private setTimeoutFn: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>;
    private clearTimeoutFn: (id: ReturnType<typeof setTimeout>) => void;

    constructor(deps: ReplyQuoteServiceDeps = {}) {
        this.console = deps.console || (typeof console !== 'undefined' ? console : { log: () => { }, warn: () => { }, error: () => { } } as Console);
        this.setTimeoutFn = deps.setTimeoutFn || ((fn: () => void, ms: number) => setTimeout(fn, ms));
        this.clearTimeoutFn = deps.clearTimeoutFn || ((id: ReturnType<typeof setTimeout>) => clearTimeout(id));
    }

    /**
     * イベントIDからイベントを取得する
     */
    fetchReferencedEvent(
        eventId: string,
        relayHints: string[],
        rxNostr?: RxNostr,
        relayConfig?: RelayConfig | null,
        timeoutMs: number = 5000
    ): Promise<NostrEvent | null> {
        if (!rxNostr) return Promise.resolve(null);
        return this.fetchReferencedEventTask(
            eventId,
            relayHints,
            rxNostr,
            relayConfig,
            timeoutMs,
        ).promise.then((result) =>
            result.status === 'found' ? result.event : null,
        );
    }

    fetchReferencedEventTask(
        eventId: string,
        relayHints: string[],
        rxNostr: RxNostr,
        relayConfig?: RelayConfig | null,
        timeoutMs: number = 5000,
        authorWriteRelays: string[] = [],
    ): ReferencedEventFetchTask {
        let cancelTask: (() => void) | undefined;
        const promise = new Promise<ReferencedEventFetchResult>((resolve) => {
            const rxReq = createRxBackwardReq();
            let resolved = false;
            let subscription: { unsubscribe(): void } | undefined;
            let querySummary: RelayQuerySummary | undefined;

            const cleanup = () => {
                if (subscription && typeof subscription.unsubscribe === 'function') {
                    subscription.unsubscribe();
                    subscription = undefined;
                }
            };

            const safeResolve = (result: ReferencedEventFetchResult) => {
                if (!resolved) {
                    resolved = true;
                    cleanup();
                    resolve(result);
                }
            };
            cancelTask = () => safeResolve({ status: 'cancelled' });

            // readリレーが0件の場合はFALLBACK_RELAYSを使用
            const normalizedHints = RelayConfigUtils.sanitizeExternalRelayUrls(relayHints, {
                limit: RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT,
            });
            const normalizedAuthorWriteRelays = RelayConfigUtils.sanitizeExternalRelayUrls(authorWriteRelays);
            const hasReadRelays = !!relayConfig && RelayConfigUtils.extractReadRelays(relayConfig).length > 0;
            const temporaryRelays = new Set<string>([
                ...normalizedHints,
                ...normalizedAuthorWriteRelays,
            ]);
            if (!hasReadRelays && !isHostRelayConfigActive()) {
                RelayConfigUtils.sanitizeExternalRelayUrls(FALLBACK_RELAYS)
                    .forEach(r => temporaryRelays.add(r));
            }

            const onParams: { defaultReadRelays: boolean; relays?: string[] } = {
                defaultReadRelays: hasReadRelays,
            };
            if (temporaryRelays.size > 0) {
                onParams.relays = Array.from(temporaryRelays);
            }

            try {
                const nextSubscription = useRelayQuery(rxNostr, rxReq, { on: onParams }, { quorum: false, timeoutMs, setTimeoutFn: this.setTimeoutFn, clearTimeoutFn: this.clearTimeoutFn, onEnd: result => { querySummary = result; } }).subscribe({
                    next: (packet) => {
                        if (resolved) return;
                        if (packet.event?.id === eventId) {
                            this.console.log('参照イベントを取得:', packet.event.id);
                            safeResolve({
                                status: 'found',
                                event: packet.event,
                                relayUrl: typeof packet.from === 'string'
                                    ? packet.from
                                    : null,
                            });
                        }
                    },
                    complete: () => {
                        if (!resolved) {
                            this.console.log('参照イベント取得: EOSE受信、イベントなし');
                            safeResolve({ status: querySummary && !querySummary.complete ? 'timeout' : 'not-found' });
                        }
                    },
                    error: (error) => {
                        this.console.error('参照イベント取得エラー:', error);
                        safeResolve({ status: 'error' });
                    }
                });
                subscription = nextSubscription;
                if (resolved) {
                    cleanup();
                    return;
                }

                rxReq.emit({ ids: [eventId] });
                rxReq.over();



            } catch (error) {
                this.console.error('参照イベントリクエスト作成エラー:', error);
                safeResolve({ status: 'error' });
            }
        });

        return {
            promise,
            cancel: () => cancelTask?.(),
        };
    }

    /**
     * 参照イベントからスレッド情報（root/reply）を抽出する（NIP-10）
     */
    extractThreadInfo(event: NostrEvent): {
        rootEventId: string | null;
        rootRelayHint: string | null;
        rootPubkey: string | null;
    } {
        const references = parsePostHistoryThreadReferences(event);
        return {
            rootEventId: references.rootId,
            rootRelayHint: references.rootRelayHint,
            rootPubkey: references.rootAuthorHint,
        };
    }

    /**
     * リプライ用のe/pタグを構築する（NIP-10）
     */
    buildReplyTags(state: ReplyQuoteState): string[][] {
        const tags: string[][] = [];
        const referencedEvent = state.referencedEvent;
        const relayHint = state.relayHints[0] || '';

        // root eタグの決定
        if (state.rootEventId && state.rootEventId !== state.eventId) {
            // 参照イベントがスレッド内のリプライ: 元のrootを引き継ぎ
            tags.push(['e', state.rootEventId, state.rootRelayHint || '', 'root', ...(state.rootPubkey ? [state.rootPubkey] : [])]);
            // 参照イベントへのreplyタグ
            tags.push(['e', state.eventId, relayHint, 'reply', ...(state.authorPubkey ? [state.authorPubkey] : [])]);
        } else {
            // 参照イベントがスレッドのroot、または単独ノート
            tags.push(['e', state.eventId, relayHint, 'root', ...(state.authorPubkey ? [state.authorPubkey] : [])]);
        }

        // pタグの構築: 直接のリプライ先は必須、継承先は個別設定を尊重する。
        const pubkeys = new Set<string>();
        if (state.authorPubkey) {
            pubkeys.add(state.authorPubkey);
        }
        const recipients = state.replyNotificationRecipients
            ?? referencedEvent?.tags
                .filter((tag) => tag[0] === 'p' && !!tag[1] && tag[1] !== state.authorPubkey)
                .map((tag) => ({ pubkey: tag[1], enabled: true }))
            ?? [];
        recipients
            .filter((recipient) => recipient.enabled)
            .forEach((recipient) => pubkeys.add(recipient.pubkey));
        pubkeys.forEach(pk => tags.push(['p', pk]));

        return tags;
    }

    /**
     * 引用用のq/pタグを構築する（NIP-18, NIP-21）
     */
    buildQuoteTags(state: ReplyQuoteState, includePTags = false): string[][] {
        const tags: string[][] = [];
        const relayHint = state.relayHints[0] || '';

        // qタグ
        // NIP-18: 作者はイベントIDで引用するときだけ付ける（アドレスには公開鍵が入っている）
        const isProfile = state.referencedEvent?.kind === 0;
        tags.push(['q', getQuoteTagValue(state), relayHint, ...(state.authorPubkey && !isProfile ? [state.authorPubkey] : [])]);

        // pタグ
        if (includePTags && state.authorPubkey) {
            tags.push(['p', state.authorPubkey]);
        }

        return tags;
    }

    /**
     * nostr: URI を生成する（NIP-21）
     */
    generateNostrUri(eventId: string, relayHints: string[], authorPubkey?: string | null): string {
        const nevent = nip19.neventEncode({
            id: eventId,
            relays: toEncodableRelayHints(relayHints).slice(0, 3),
            author: authorPubkey || undefined,
        });
        return `nostr:${nevent}`;
    }

    /**
     * コンテンツ内のnostr:nevent1.../nostr:note1...とプロフィールを指すnostr:naddr1... URIを検出し、引用用のq/pタグを構築する
     * 複数URIがある場合は出現順に処理する
     */
    extractInlineQuoteTags(content: string, includePTags = false): string[][] {
        const regex = /nostr:(nevent1[a-z0-9]+|note1[a-z0-9]+|naddr1[a-z0-9]+)/gi;
        const tags: string[][] = [];
        const seenEventIds = new Set<string>();
        const pPubkeys = new Set<string>();
        let match;

        while ((match = regex.exec(content)) !== null) {
            try {
                const profile = parseProfileNaddr(match[1]);
                if (profile) {
                    const address = profileAddress(profile.pubkey);
                    if (seenEventIds.has(address)) continue;
                    seenEventIds.add(address);
                    tags.push(['q', address, profile.relayHints[0] || '']);
                    if (includePTags) pPubkeys.add(profile.pubkey);
                    continue;
                }
                const pointer = decodeEventPointerValue(match[1]);
                if (!pointer) continue;

                const eventId = pointer.eventId;
                const relayHint = pointer.relayHints[0] || '';
                const authorPubkey = pointer.authorPubkey ?? undefined;

                // 同一イベントIDの重複qタグを防ぐ
                if (seenEventIds.has(eventId)) continue;
                seenEventIds.add(eventId);

                tags.push(['q', eventId, relayHint, ...(authorPubkey ? [authorPubkey] : [])]);
                if (includePTags && authorPubkey) {
                    pPubkeys.add(authorPubkey);
                }
            } catch {
                continue;
            }
        }

        // pタグを末尾にまとめて追加（重複排除済み）
        pPubkeys.forEach(pk => tags.push(['p', pk]));

        return tags;
    }
}
