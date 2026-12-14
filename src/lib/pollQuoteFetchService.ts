import { createRxBackwardReq, type EventPacket, type RxNostr } from "rx-nostr";
import { useRelayQuery } from "./relay/query";
import { RelayConfigUtils } from "./relayConfigUtils";
import { POLL_KIND } from "./tags/pollTags";
import { pollQuoteAttrsFromEvent, type PollQuoteAttrs, type PollQuotePointer } from "./pollQuote";

const POLL_QUOTE_FETCH_TIMEOUT_MS = 5_000;

export interface FetchPollQuoteOptions {
    signal?: AbortSignal;
    timeoutMs?: number;
    createRxBackwardReqFn?: typeof createRxBackwardReq;
}

/**
 * 貼り付けた nevent / note が指す kind 1068 を 1 回だけ取得し、引用カードの attrs を返す。
 * 読み込みリレーと nevent の relay ヒント（外部入力として上限つきで検証）に問い合わせる。
 * id・kind・作者（nevent に書かれている場合）が一致するイベントだけを使う。
 * 見つからない・アンケートではない・時間切れ・中止のときは null。
 */
export function fetchPollQuoteAttrs(
    rxNostr: RxNostr,
    pointer: PollQuotePointer,
    { signal, timeoutMs = POLL_QUOTE_FETCH_TIMEOUT_MS, createRxBackwardReqFn = createRxBackwardReq }: FetchPollQuoteOptions = {},
): Promise<PollQuoteAttrs | null> {
    return new Promise((resolve) => {
        if (signal?.aborted) {
            resolve(null);
            return;
        }
        let settled = false;
        let subscription: { unsubscribe(): void } | undefined;
        const finish = (attrs: PollQuoteAttrs | null) => {
            if (settled) return;
            settled = true;
            signal?.removeEventListener("abort", handleAbort);
            subscription?.unsubscribe();
            resolve(attrs);
        };
        const handleAbort = () => finish(null);
        signal?.addEventListener("abort", handleAbort, { once: true });

        const relayHints = RelayConfigUtils.sanitizeExternalRelayUrls(pointer.relays, {
            limit: RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT,
        });
        try {
            const rxReq = createRxBackwardReqFn();
            subscription = useRelayQuery<EventPacket>(rxNostr, rxReq, {
                on: { defaultReadRelays: true, ...(relayHints.length > 0 ? { relays: relayHints } : {}) },
            }, { timeoutMs, quorum: false, signal }).subscribe({
                next: ({ event }) => {
                    if (event.id !== pointer.id || event.kind !== POLL_KIND) return;
                    if (pointer.author && event.pubkey !== pointer.author) return;
                    const attrs = pollQuoteAttrsFromEvent(event, pointer.uri);
                    if (attrs) finish(attrs);
                },
                complete: () => finish(null),
                error: () => finish(null),
            });
            if (settled) {
                subscription.unsubscribe();
                return;
            }
            rxReq.emit({ ids: [pointer.id], kinds: [POLL_KIND] });
            rxReq.over();
        } catch {
            finish(null);
        }
    });
}
