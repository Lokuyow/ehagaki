import type { ProfileMention } from "./profileMention";
import type { NostrEvent, ProfileData } from "./types";
import type { PollType } from "./tags/pollTags";

/** NIP-88 の回答イベント */
export const POLL_RESPONSE_KIND = 1018;

const POLL_RESULTS_CACHE_TTL_MS = 60_000;
/** イベント ID・公開鍵（64 桁の小文字 16 進） */
const HEX64_PATTERN = /^[0-9a-f]{64}$/;

/** 集計の対象になるアンケート */
export interface PollResultsTarget {
    pollId: string;
    /** アンケートの relay タグや nevent のヒント。取得側で検証してから使う */
    relays: string[];
    endsAt: number | null;
    pollType: PollType;
    optionIds: string[];
}

export interface PollResults {
    /** 選択肢 ID ごとの票数 */
    counts: Record<string, number>;
    /** 有効な回答をした人数 */
    voters: number;
    /** 選択肢 ID ごとの投票者の pubkey（新しい投票が先） */
    votersByOption: Record<string, string[]>;
}

/** 投票者の名前・アイコンを読む。App がプレビュー用のプロフィール取得を登録する */
export interface PollVoterProfileSource {
    read(pubkey: string): ProfileData | null | undefined;
    load(mentions: ProfileMention[]): void;
}

/** 回答イベント（kind 1018）を取得する。App が現在のリレー接続で登録する */
export type PollVotesFetcher = (
    request: { pollId: string; relays: string[]; until: number | null },
    signal: AbortSignal,
) => Promise<NostrEvent[] | null>;

/**
 * NIP-88 の規則で集計する。
 * - 1 人 1 票: 締め切りまでの回答のうち、各 pubkey の最新のイベントだけを使う
 * - 単一選択は最初の response タグだけ、複数選択は選択肢 ID ごとに 1 回だけ数える
 * - アンケートにない選択肢 ID と、形の正しくない公開鍵の回答は数えない
 */
export function tallyPollVotes(events: readonly NostrEvent[], target: Omit<PollResultsTarget, "relays">): PollResults {
    const optionIds = new Set(target.optionIds);
    const latestByPubkey = new Map<string, NostrEvent>();
    for (const event of events) {
        if (event.kind !== POLL_RESPONSE_KIND) continue;
        // 投票者はリンク（npub）にするので、形の正しい公開鍵だけを数える
        if (!HEX64_PATTERN.test(event.pubkey)) continue;
        if (!event.tags.some((tag) => tag[0] === "e" && tag[1] === target.pollId)) continue;
        if (target.endsAt !== null && event.created_at > target.endsAt) continue;
        const current = latestByPubkey.get(event.pubkey);
        if (!current || event.created_at > current.created_at
            || (event.created_at === current.created_at && event.id < current.id)) {
            latestByPubkey.set(event.pubkey, event);
        }
    }

    const counts: Record<string, number> = Object.fromEntries(target.optionIds.map((id) => [id, 0]));
    const votersByOption: Record<string, string[]> = Object.fromEntries(target.optionIds.map((id) => [id, []]));
    let voters = 0;
    const latest = [...latestByPubkey.values()].sort((a, b) => b.created_at - a.created_at || a.id.localeCompare(b.id));
    for (const event of latest) {
        const responses = event.tags.filter((tag) => tag[0] === "response" && typeof tag[1] === "string").map((tag) => tag[1]);
        const chosen = target.pollType === "singlechoice" ? responses.slice(0, 1) : [...new Set(responses)];
        const valid = chosen.filter((id) => optionIds.has(id));
        if (valid.length === 0) continue;
        voters += 1;
        for (const id of valid) {
            counts[id] += 1;
            votersByOption[id].push(event.pubkey);
        }
    }
    return { counts, voters, votersByOption };
}

interface CacheEntry {
    fetchedAt: number;
    promise: Promise<NostrEvent[] | null>;
}

let fetcher: PollVotesFetcher | null = null;
let voterProfileSource: PollVoterProfileSource | null = null;

export function setPollVoterProfileSource(next: PollVoterProfileSource | null): void {
    voterProfileSource = next;
}

export function getPollVoterProfileSource(): PollVoterProfileSource | null {
    return voterProfileSource;
}
const cache = new Map<string, CacheEntry>();
const fetcherListeners = new Set<() => void>();

/** 取得関数を登録する（null で解除）。接続が変わったら古い集計は捨て、表示中の集計に読み直させる */
export function setPollVotesFetcher(next: PollVotesFetcher | null): void {
    if (fetcher === next) return;
    fetcher = next;
    cache.clear();
    for (const listener of [...fetcherListeners]) listener();
}

/** 取得関数が変わったら呼ばれる。起動直後やアカウント切り替えの後に集計を読み直すために使う */
export function onPollVotesFetcherChange(listener: () => void): () => void {
    fetcherListeners.add(listener);
    return () => fetcherListeners.delete(listener);
}

function pruneExpired(now: number): void {
    for (const [key, entry] of cache) {
        if (now - entry.fetchedAt > POLL_RESULTS_CACHE_TTL_MS) cache.delete(key);
    }
}

export function canLoadPollResults(): boolean {
    return fetcher !== null;
}

/**
 * 集計を読み込む。同じアンケートの取得は 60 秒間共有する（プレビューが並んでも 1 回）。
 * 取得関数が未登録（Lite など）・失敗・中止のときは null。
 */
export async function loadPollResults(
    target: PollResultsTarget,
    { signal, now = Date.now }: { signal?: AbortSignal; now?: () => number } = {},
): Promise<PollResults | null> {
    const current = fetcher;
    if (!current || !HEX64_PATTERN.test(target.pollId) || signal?.aborted) return null;
    const key = `${target.pollId}:${target.endsAt ?? ""}`;
    let entry = cache.get(key);
    if (!entry || now() - entry.fetchedAt > POLL_RESULTS_CACHE_TTL_MS) {
        pruneExpired(now());
        // 共有の取得は個々の表示の中止では止めない（取得側に時間切れがある）
        const shared = new AbortController();
        const promise = current({ pollId: target.pollId, relays: target.relays, until: target.endsAt }, shared.signal)
            .catch(() => null);
        entry = { fetchedAt: now(), promise };
        cache.set(key, entry);
        void promise.then((events) => {
            if (events === null && cache.get(key) === entry) cache.delete(key);
        });
    }
    const events = await entry.promise;
    if (signal?.aborted || fetcher !== current || events === null) return null;
    return tallyPollVotes(events, target);
}
