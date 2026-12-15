import { createRxBackwardReq, type EventPacket, type RxNostr } from "rx-nostr";
import { useRelayQuery } from "./relay/query";
import { RelayConfigUtils } from "./relayConfigUtils";
import { POLL_RESPONSE_KIND, type PollVotesRequest } from "./pollResults";
import { chunkArray } from "./utils/arrayUtils";
import type { NostrEvent } from "./types";

const POLL_VOTES_FETCH_TIMEOUT_MS = 6_000;
export const POLL_VOTES_FETCH_LIMIT = 500;
/**
 * 1 REQ にまとめるアンケート数の上限。limit はアンケート数 × POLL_VOTES_FETCH_LIMIT（最大 5,000）にするが、
 * リレー側の limit 上限がそれより小さいと、回答の多いアンケートがほかのアンケートの回答を押し出しうる。
 */
export const POLL_VOTES_BATCH_CHUNK_SIZE = 10;

export interface FetchPollVotesOptions {
    signal?: AbortSignal;
    timeoutMs?: number;
    createRxBackwardReqFn?: typeof createRxBackwardReq;
    chunkSize?: number;
}

function executePollVotesChunkQuery(
    rxNostr: RxNostr,
    chunk: readonly PollVotesRequest[],
    until: number | null,
    { signal, timeoutMs = POLL_VOTES_FETCH_TIMEOUT_MS, createRxBackwardReqFn = createRxBackwardReq }: FetchPollVotesOptions = {},
): Promise<Map<string, NostrEvent[] | null>> {
    const pollIds = chunk.map((item) => item.pollId);
    const emptyResult = (value: NostrEvent[] | null) =>
        new Map<string, NostrEvent[] | null>(pollIds.map((pollId) => [pollId, value]));

    return new Promise((resolve) => {
        if (signal?.aborted || pollIds.length === 0) {
            resolve(emptyResult(null));
            return;
        }
        const eventsByPollId = new Map<string, Map<string, NostrEvent>>(
            pollIds.map((pollId) => [pollId, new Map()]),
        );
        let settled = false;
        let subscription: { unsubscribe(): void } | undefined;
        const finish = (buildResult: () => Map<string, NostrEvent[] | null>) => {
            if (settled) return;
            settled = true;
            signal?.removeEventListener("abort", handleAbort);
            subscription?.unsubscribe();
            resolve(buildResult());
        };
        const handleAbort = () => finish(() => emptyResult(null));
        signal?.addEventListener("abort", handleAbort, { once: true });

        // relay タグの上限はアンケートごと。まとめた後でも各アンケートの relay タグが落ちないよう、
        // 1 件ずつ検証してから和集合にする（1 件ずつ取得していたときと同じリレーに問い合わせる）
        const relays = RelayConfigUtils.sanitizeExternalRelayUrls(chunk.flatMap((item) =>
            RelayConfigUtils.sanitizeExternalRelayUrls(item.relays, { limit: RelayConfigUtils.EXTERNAL_INPUT_RELAY_LIMIT })));
        try {
            const rxReq = createRxBackwardReqFn();
            subscription = useRelayQuery<EventPacket>(rxNostr, rxReq, {
                on: { defaultReadRelays: true, ...(relays.length > 0 ? { relays } : {}) },
            }, { timeoutMs, signal }).subscribe({
                next: ({ event }) => {
                    if (event.kind !== POLL_RESPONSE_KIND) return;
                    for (const tag of event.tags) {
                        if (tag[0] !== "e" || typeof tag[1] !== "string") continue;
                        const bucket = eventsByPollId.get(tag[1]);
                        if (bucket) bucket.set(event.id, event as NostrEvent);
                    }
                },
                complete: () => finish(() => new Map(
                    pollIds.map((pollId) => [pollId, [...eventsByPollId.get(pollId)!.values()]]),
                )),
                error: () => finish(() => new Map(
                    pollIds.map((pollId) => {
                        const bucket = eventsByPollId.get(pollId)!;
                        return [pollId, bucket.size > 0 ? [...bucket.values()] : null];
                    }),
                )),
            });
            if (settled) {
                subscription.unsubscribe();
                return;
            }
            rxReq.emit({
                kinds: [POLL_RESPONSE_KIND],
                "#e": pollIds,
                limit: pollIds.length * POLL_VOTES_FETCH_LIMIT,
                ...(until !== null ? { until } : {}),
            });
            rxReq.over();
        } catch {
            finish(() => emptyResult(null));
        }
    });
}

/**
 * アンケートへの回答（kind 1018, `#e` = アンケート ID）を 1 回だけ取得する。
 * NIP-88 どおりアンケートの relay タグ（外部入力として上限つきで検証）と読み込みリレーに問い合わせ、
 * 締め切りがあれば `until` で絞る。時間切れでもそれまでに届いた回答を返す。失敗・中止は null。
 * 集計（1 人 1 票など）は呼び出し側の tallyPollVotes が行う。
 */
export async function fetchPollVotes(
    rxNostr: RxNostr,
    request: PollVotesRequest,
    options: FetchPollVotesOptions = {},
): Promise<NostrEvent[] | null> {
    const result = await executePollVotesChunkQuery(rxNostr, [request], request.until, options);
    return result.get(request.pollId) ?? null;
}

/**
 * 複数のアンケートへの回答（kind 1018）を `until` ごとにグループ化・チャンク分割して一括取得する。
 * チャンク単位で `#e` 配列と `limit = チャンク件数 * POLL_VOTES_FETCH_LIMIT` を組み、
 * 各アンケートの relay タグ（アンケートごとに上限つきで検証）の和集合と読み込みリレーへ問い合わせて `e` タグで振り分ける。
 * 結果はアンケート ID ごと。同じアンケートを違う `until` で同時に渡すと後の結果で上書きされるので、呼び出し側で分けること。
 */
export async function fetchPollVotesBatch(
    rxNostr: RxNostr,
    requests: readonly PollVotesRequest[],
    options: FetchPollVotesOptions = {},
): Promise<Map<string, NostrEvent[] | null> | null> {
    if (options.signal?.aborted) return null;
    if (requests.length === 0) return new Map();

    const groupsByUntil = new Map<number | null, Map<string, PollVotesRequest>>();
    for (const request of requests) {
        let group = groupsByUntil.get(request.until);
        if (!group) {
            group = new Map();
            groupsByUntil.set(request.until, group);
        }
        const existing = group.get(request.pollId);
        if (existing) {
            existing.relays.push(...request.relays);
        } else {
            group.set(request.pollId, {
                pollId: request.pollId,
                relays: [...request.relays],
                until: request.until,
            });
        }
    }

    const chunkSize = Math.max(1, Math.floor(options.chunkSize ?? POLL_VOTES_BATCH_CHUNK_SIZE));
    const chunkPromises: Promise<Map<string, NostrEvent[] | null>>[] = [];
    for (const [until, group] of groupsByUntil) {
        const chunks = chunkArray([...group.values()], chunkSize);
        for (const chunk of chunks) {
            chunkPromises.push(executePollVotesChunkQuery(rxNostr, chunk, until, options));
        }
    }

    const chunkResults = await Promise.all(chunkPromises);
    if (options.signal?.aborted) return null;

    const merged = new Map<string, NostrEvent[] | null>();
    for (const chunkResult of chunkResults) {
        for (const [pollId, events] of chunkResult) {
            merged.set(pollId, events);
        }
    }
    return merged;
}
