import type { ProfileMention } from "./profileMention";
import type { NostrEvent, ProfileData } from "./types";
import { POLL_RESPONSE_KIND, type PollType } from "./tags/pollTags";

/** NIP-88 の回答イベント */
export { POLL_RESPONSE_KIND };

const POLL_RESULTS_CACHE_TTL_MS = 60_000;
const POLL_BATCH_WINDOW_MS = 16;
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

/** 回答イベント（kind 1018）取得のリクエスト */
export interface PollVotesRequest {
    pollId: string;
    relays: string[];
    until: number | null;
}

/** 回答イベント（kind 1018）を取得する。App が現在のリレー接続で登録する */
export type PollVotesFetcher = (
    request: PollVotesRequest,
    signal: AbortSignal,
) => Promise<NostrEvent[] | null>;

/** 複数のアンケートの回答イベント（kind 1018）をまとめて取得する */
export type PollVotesBatchFetcher = (
    requests: PollVotesRequest[],
    signal: AbortSignal,
) => Promise<Map<string, NostrEvent[] | null> | null>;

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
let batchFetcher: PollVotesBatchFetcher | null = null;
let fetcherGeneration = 0;
let voterProfileSource: PollVoterProfileSource | null = null;

export function setPollVoterProfileSource(next: PollVoterProfileSource | null): void {
    voterProfileSource = next;
}

export function getPollVoterProfileSource(): PollVoterProfileSource | null {
    return voterProfileSource;
}

/** 投票の入力。relays はアンケートの relay タグや nevent のヒント（送信側で検証する） */
export interface PollVoteRequest {
    pollId: string;
    pollType: PollType;
    optionIds: string[];
    responses: string[];
    endsAt: number | null;
    relays: string[];
}

export interface PollVoting {
    /** 投票する人（ログイン中の公開鍵） */
    pubkey: string;
    submit(request: PollVoteRequest): Promise<{ success: boolean; error?: string; event?: NostrEvent }>;
}

interface PendingBatchItem {
    key: string;
    request: PollVotesRequest;
    entry: CacheEntry;
    generation: number;
    resolve: (events: NostrEvent[] | null) => void;
}

const cache = new Map<string, CacheEntry>();
const pendingBatch = new Map<string, PendingBatchItem>();
let batchTimer: ReturnType<typeof setTimeout> | null = null;
const changeListeners = new Set<() => void>();
let voting: PollVoting | null = null;

function notifyChange(): void {
    for (const listener of [...changeListeners]) listener();
}

function clearPendingBatch(): void {
    if (batchTimer !== null) {
        clearTimeout(batchTimer);
        batchTimer = null;
    }
    for (const item of pendingBatch.values()) {
        item.resolve(null);
    }
    pendingBatch.clear();
}

function partitionBatchRounds(items: PendingBatchItem[]): PendingBatchItem[][] {
    const rounds: PendingBatchItem[][] = [];
    for (const item of items) {
        let targetRound = rounds.find((round) => !round.some((existing) => existing.request.pollId === item.request.pollId));
        if (!targetRound) {
            targetRound = [];
            rounds.push(targetRound);
        }
        targetRound.push(item);
    }
    return rounds;
}

function flushBatch(): void {
    batchTimer = null;
    if (pendingBatch.size === 0) return;
    const items = [...pendingBatch.values()];
    pendingBatch.clear();
    const currentBatchFetcher = batchFetcher;
    const currentGeneration = fetcherGeneration;
    if (!currentBatchFetcher) {
        for (const item of items) item.resolve(null);
        return;
    }

    for (const round of partitionBatchRounds(items)) {
        const shared = new AbortController();
        void Promise.resolve(
            currentBatchFetcher(round.map((item) => item.request), shared.signal),
        )
            .catch(() => null)
            .then((resultsMap) => {
                const isCurrent = fetcherGeneration === currentGeneration && batchFetcher === currentBatchFetcher;
                for (const item of round) {
                    if (!isCurrent || item.generation !== currentGeneration) {
                        item.resolve(null);
                        continue;
                    }
                    const events = resultsMap?.get(item.request.pollId) ?? null;
                    if (events === null && cache.get(item.key) === item.entry) {
                        cache.delete(item.key);
                    }
                    item.resolve(events);
                }
            });
    }
}

/** 取得関数を登録する（null で解除）。接続が変わったら古い集計は捨て、表示中の集計に読み直させる */
export function setPollVotesFetcher(next: PollVotesFetcher | null): void {
    if (fetcher === next && batchFetcher === null) return;
    fetcher = next;
    batchFetcher = null;
    fetcherGeneration += 1;
    clearPendingBatch();
    cache.clear();
    notifyChange();
}

/** 一括取得関数を登録する（null で解除）。単体取得とは排他とし、切り替え時は古い集計を捨てる */
export function setPollVotesBatchFetcher(next: PollVotesBatchFetcher | null): void {
    if (batchFetcher === next && fetcher === null) return;
    batchFetcher = next;
    fetcher = null;
    fetcherGeneration += 1;
    clearPendingBatch();
    cache.clear();
    notifyChange();
}

/** 投票できる状態を登録する（null で解除）。署名できるログイン中だけ App が登録する */
export function setPollVoting(next: PollVoting | null): void {
    if (voting === next) return;
    voting = next;
    notifyChange();
}

export function getPollVoting(): PollVoting | null {
    return voting;
}

/**
 * 取得関数・投票の登録が変わったとき、または自分の投票を記録したときに呼ばれる。
 * 起動直後やアカウント切り替え、投票の後に集計を読み直すために使う。
 */
export function onPollResultsChange(listener: () => void): () => void {
    changeListeners.add(listener);
    return () => changeListeners.delete(listener);
}

/**
 * 送った自分の投票を、取得済みの集計に加えて表示中の集計を読み直させる。
 * リレーから取り直すまでの間も、投票が反映されて見えるようにする。
 */
export function recordPollVote(event: NostrEvent): void {
    const pollId = event.tags.find((tag) => tag[0] === "e")?.[1];
    if (event.kind !== POLL_RESPONSE_KIND || !pollId) return;
    for (const [key, entry] of cache) {
        if (!key.startsWith(`${pollId}:`)) continue;
        entry.promise = entry.promise.then((events) => [...(events ?? []), event]);
    }
    notifyChange();
}

function pruneExpired(now: number): void {
    for (const [key, entry] of cache) {
        if (now - entry.fetchedAt > POLL_RESULTS_CACHE_TTL_MS) cache.delete(key);
    }
}

export function hasPollVotesFetcher(): boolean {
    return fetcher !== null || batchFetcher !== null;
}

export function canLoadPollResults(): boolean {
    return hasPollVotesFetcher();
}

async function awaitWithAbort<T>(promise: Promise<T>, signal?: AbortSignal): Promise<T | null> {
    if (!signal) return promise;
    if (signal.aborted) return null;
    return new Promise<T | null>((resolve) => {
        let settled = false;
        const onAbort = () => {
            if (settled) return;
            settled = true;
            resolve(null);
        };
        signal.addEventListener("abort", onAbort, { once: true });
        void promise.then(
            (value) => {
                if (settled) return;
                settled = true;
                signal.removeEventListener("abort", onAbort);
                resolve(value);
            },
            () => {
                if (settled) return;
                settled = true;
                signal.removeEventListener("abort", onAbort);
                resolve(null);
            },
        );
    });
}

/**
 * 集計を読み込む。同じアンケートの取得は 60 秒間共有する（プレビューが並んでも 1 回）。
 * 一括取得が登録されている場合は同一ティックの要求をまとめて送る。
 * 取得関数が未登録（Lite など）・失敗・中止のときは null。
 */
export async function loadPollResults(
    target: PollResultsTarget,
    { signal, now = Date.now }: { signal?: AbortSignal; now?: () => number } = {},
): Promise<PollResults | null> {
    const currentSingle = fetcher;
    const currentBatch = batchFetcher;
    if ((!currentSingle && !currentBatch) || !HEX64_PATTERN.test(target.pollId) || signal?.aborted) return null;
    const startGeneration = fetcherGeneration;
    const key = `${target.pollId}:${target.endsAt ?? ""}`;
    let entry = cache.get(key);
    if (!entry || now() - entry.fetchedAt > POLL_RESULTS_CACHE_TTL_MS) {
        pruneExpired(now());
        if (currentBatch) {
            let resolveEvents!: (events: NostrEvent[] | null) => void;
            const promise = new Promise<NostrEvent[] | null>((resolve) => {
                resolveEvents = resolve;
            });
            entry = { fetchedAt: now(), promise };
            cache.set(key, entry);
            pendingBatch.set(key, {
                key,
                request: { pollId: target.pollId, relays: target.relays, until: target.endsAt },
                entry,
                generation: startGeneration,
                resolve: resolveEvents,
            });
            if (batchTimer === null) {
                batchTimer = setTimeout(flushBatch, POLL_BATCH_WINDOW_MS);
            }
        } else if (currentSingle) {
            // 共有の取得は個々の表示の中止では止めない（取得側に時間切れがある）
            const shared = new AbortController();
            const promise = currentSingle({ pollId: target.pollId, relays: target.relays, until: target.endsAt }, shared.signal)
                .catch(() => null);
            entry = { fetchedAt: now(), promise };
            cache.set(key, entry);
            void promise.then((events) => {
                if (events === null && cache.get(key) === entry) cache.delete(key);
            });
        }
    }
    if (!entry) return null;
    const events = await awaitWithAbort(entry.promise, signal);
    if (signal?.aborted || fetcherGeneration !== startGeneration || events === null) return null;
    return tallyPollVotes(events, target);
}
