import { createRxBackwardReq, type EventPacket, type RxNostr } from "rx-nostr";
import { useRelayQuery } from "./relay/query";
import { RelayConfigUtils } from "./relayConfigUtils";
import { POLL_RESPONSE_KIND } from "./pollResults";
import type { NostrEvent } from "./types";

const POLL_VOTES_FETCH_TIMEOUT_MS = 6_000;
const POLL_VOTES_FETCH_LIMIT = 500;

export interface FetchPollVotesOptions {
    signal?: AbortSignal;
    timeoutMs?: number;
    createRxBackwardReqFn?: typeof createRxBackwardReq;
}

/**
 * アンケートへの回答（kind 1018, `#e` = アンケート ID）を 1 回だけ取得する。
 * NIP-88 どおりアンケートの relay タグ（外部入力として上限つきで検証）と読み込みリレーに問い合わせ、
 * 締め切りがあれば `until` で絞る。時間切れでもそれまでに届いた回答を返す。失敗・中止は null。
 * 集計（1 人 1 票など）は呼び出し側の tallyPollVotes が行う。
 */
export function fetchPollVotes(
    rxNostr: RxNostr,
    request: { pollId: string; relays: string[]; until: number | null },
    { signal, timeoutMs = POLL_VOTES_FETCH_TIMEOUT_MS, createRxBackwardReqFn = createRxBackwardReq }: FetchPollVotesOptions = {},
): Promise<NostrEvent[] | null> {
    return new Promise((resolve) => {
        if (signal?.aborted) {
            resolve(null);
            return;
        }
        const events = new Map<string, NostrEvent>();
        let settled = false;
        let subscription: { unsubscribe(): void } | undefined;
        const finish = (result: NostrEvent[] | null) => {
            if (settled) return;
            settled = true;
            signal?.removeEventListener("abort", handleAbort);
            subscription?.unsubscribe();
            resolve(result);
        };
        const handleAbort = () => finish(null);
        signal?.addEventListener("abort", handleAbort, { once: true });

        const relays = RelayConfigUtils.sanitizeExternalRelayUrls(request.relays, {
            limit: RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT,
        });
        try {
            const rxReq = createRxBackwardReqFn();
            subscription = useRelayQuery<EventPacket>(rxNostr, rxReq, {
                on: { defaultReadRelays: true, ...(relays.length > 0 ? { relays } : {}) },
            }, { timeoutMs, signal }).subscribe({
                next: ({ event }) => {
                    if (event.kind !== POLL_RESPONSE_KIND) return;
                    if (!event.tags.some((tag) => tag[0] === "e" && tag[1] === request.pollId)) return;
                    events.set(event.id, event as NostrEvent);
                },
                complete: () => finish([...events.values()]),
                error: () => finish(events.size > 0 ? [...events.values()] : null),
            });
            if (settled) {
                subscription.unsubscribe();
                return;
            }
            rxReq.emit({
                kinds: [POLL_RESPONSE_KIND],
                "#e": [request.pollId],
                limit: POLL_VOTES_FETCH_LIMIT,
                ...(request.until !== null ? { until: request.until } : {}),
            });
            rxReq.over();
        } catch {
            finish(null);
        }
    });
}
