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

/** 登録中の取得関数。単体取得と一括取得のどちらか 1 つだけを持つ */
type PollVotesSource =
    | { mode: "single"; fetch: PollVotesFetcher }
    | { mode: "batch"; fetch: PollVotesBatchFetcher };

let source: PollVotesSource | null = null;
/** 取得関数の登録が変わるたびに進める。古い接続で始めた読み込みの結果を捨てるのに使う */
let sourceGeneration = 0;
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
    request: PollVotesRequest;
    resolve: (events: NostrEvent[] | null) => void;
}

/**
 * 変更の種類。受け取った側は種類に応じて必要な分だけ更新する。
 * - fetcher: 取得関数が変わり集計キャッシュを捨てた。表示中の集計をすべて読み直す
 * - voting: 投票の登録（署名する人）が変わった。集計は読み直さず getPollVoting() だけを見直す
 * - vote: 自分の投票を記録した。そのアンケートを表示しているものだけが読み直す
 */
export type PollResultsChange =
    | { type: "fetcher" }
    | { type: "voting" }
    | { type: "vote"; pollId: string };

const cache = new Map<string, CacheEntry>();
/** 一括取得の待ち行列。POLL_BATCH_WINDOW_MS の間に来た要求を 1 回の取得にまとめる */
let pendingBatch: PendingBatchItem[] = [];
let batchTimer: ReturnType<typeof setTimeout> | null = null;
const changeListeners = new Set<(change: PollResultsChange) => void>();
let voting: PollVoting | null = null;

function notifyChange(change: PollResultsChange): void {
    for (const listener of [...changeListeners]) listener(change);
}

/** 取得関数の同期的な例外も失敗（null）として扱う */
function runFetch<T>(run: () => Promise<T | null>): Promise<T | null> {
    try {
        return run().catch(() => null);
    } catch {
        return Promise.resolve(null);
    }
}

function clearPendingBatch(): void {
    if (batchTimer !== null) clearTimeout(batchTimer);
    batchTimer = null;
    const items = pendingBatch;
    pendingBatch = [];
    for (const item of items) item.resolve(null);
}

/**
 * 一括取得の結果はアンケート ID ごとに返るので、同じアンケートを締め切り違いで
 * 同時に要求したときは別々の取得に分ける。
 */
function splitByDuplicatePollId(items: readonly PendingBatchItem[]): PendingBatchItem[][] {
    const rounds: { pollIds: Set<string>; items: PendingBatchItem[] }[] = [];
    for (const item of items) {
        let round = rounds.find((candidate) => !candidate.pollIds.has(item.request.pollId));
        if (!round) {
            round = { pollIds: new Set(), items: [] };
            rounds.push(round);
        }
        round.pollIds.add(item.request.pollId);
        round.items.push(item);
    }
    return rounds.map((round) => round.items);
}

function flushBatch(fetch: PollVotesBatchFetcher): void {
    batchTimer = null;
    const items = pendingBatch;
    pendingBatch = [];
    for (const round of splitByDuplicatePollId(items)) {
        // 共有の取得は個々の表示の中止では止めない（取得側に時間切れがある）
        const shared = new AbortController();
        void runFetch(() => fetch(round.map((item) => item.request), shared.signal)).then((results) => {
            for (const item of round) item.resolve(results?.get(item.request.pollId) ?? null);
        });
    }
}

/** 一括取得の待ち行列に入れる。最初の要求から POLL_BATCH_WINDOW_MS 後にまとめて送る */
function enqueueBatch(fetch: PollVotesBatchFetcher, request: PollVotesRequest): Promise<NostrEvent[] | null> {
    return new Promise((resolve) => {
        pendingBatch.push({ request, resolve });
        batchTimer ??= setTimeout(() => flushBatch(fetch), POLL_BATCH_WINDOW_MS);
    });
}

function fetchVotes(current: PollVotesSource, request: PollVotesRequest): Promise<NostrEvent[] | null> {
    if (current.mode === "batch") return enqueueBatch(current.fetch, request);
    // 共有の取得は個々の表示の中止では止めない（取得側に時間切れがある）
    const shared = new AbortController();
    return runFetch(() => current.fetch(request, shared.signal));
}

function setPollVotesSource(next: PollVotesSource | null): void {
    if (next?.mode === source?.mode && next?.fetch === source?.fetch) return;
    source = next;
    sourceGeneration += 1;
    clearPendingBatch();
    cache.clear();
    notifyChange({ type: "fetcher" });
}

/** 1 件ずつ取得する関数を登録する（null で解除）。接続が変わったら古い集計は捨て、表示中の集計に読み直させる */
export function setPollVotesFetcher(next: PollVotesFetcher | null): void {
    setPollVotesSource(next ? { mode: "single", fetch: next } : null);
}

/** まとめて取得する関数を登録する（null で解除）。登録できる取得関数は単体・一括のどちらか 1 つ */
export function setPollVotesBatchFetcher(next: PollVotesBatchFetcher | null): void {
    setPollVotesSource(next ? { mode: "batch", fetch: next } : null);
}

/** 投票できる状態を登録する（null で解除）。署名できるログイン中だけ App が登録する */
export function setPollVoting(next: PollVoting | null): void {
    if (voting === next) return;
    voting = next;
    // 集計は署名者に依存しないので、受け取った側は voting だけを更新する（読み直さない）
    notifyChange({ type: "voting" });
}

export function getPollVoting(): PollVoting | null {
    return voting;
}

/**
 * 取得関数・投票の登録が変わったとき、または自分の投票を記録したときに呼ばれる。
 * 起動直後やアカウント切り替え、投票の後に必要な更新だけを行うために使う。
 */
export function onPollResultsChange(listener: (change: PollResultsChange) => void): () => void {
    changeListeners.add(listener);
    return () => changeListeners.delete(listener);
}

/**
 * 送った自分の投票を、取得済みの集計に加えて対象アンケートの集計だけを読み直させる。
 * リレーから取り直すまでの間も、投票が反映されて見えるようにする。
 */
export function recordPollVote(event: NostrEvent): void {
    const pollId = event.tags.find((tag) => tag[0] === "e")?.[1];
    if (event.kind !== POLL_RESPONSE_KIND || !pollId) return;
    for (const [key, entry] of cache) {
        if (!key.startsWith(`${pollId}:`)) continue;
        entry.promise = entry.promise.then((events) => [...(events ?? []), event]);
    }
    notifyChange({ type: "vote", pollId });
}

function pruneExpired(now: number): void {
    for (const [key, entry] of cache) {
        if (now - entry.fetchedAt > POLL_RESULTS_CACHE_TTL_MS) cache.delete(key);
    }
}

export function canLoadPollResults(): boolean {
    return source !== null;
}

/** 呼び出し側が中止したら、共有の取得を待たずに null を返す（共有の取得は止めない） */
function untilAborted<T>(promise: Promise<T>, signal?: AbortSignal): Promise<T | null> {
    if (!signal) return promise;
    return new Promise((resolve) => {
        const handleAbort = () => resolve(null);
        signal.addEventListener("abort", handleAbort, { once: true });
        void promise.then((value) => {
            signal.removeEventListener("abort", handleAbort);
            resolve(value);
        });
    });
}

/**
 * 集計を読み込む。同じアンケートの取得は 60 秒間共有する（プレビューが並んでも 1 回）。
 * 一括取得が登録されているときは、短い間に来た別々のアンケートの要求を 1 回の取得にまとめる。
 * 取得関数が未登録（Lite など）・失敗・中止のときは null。
 */
export async function loadPollResults(
    target: PollResultsTarget,
    { signal, now = Date.now }: { signal?: AbortSignal; now?: () => number } = {},
): Promise<PollResults | null> {
    const current = source;
    if (!current || !HEX64_PATTERN.test(target.pollId) || signal?.aborted) return null;
    const generation = sourceGeneration;
    const key = `${target.pollId}:${target.endsAt ?? ""}`;
    let entry = cache.get(key);
    if (!entry || now() - entry.fetchedAt > POLL_RESULTS_CACHE_TTL_MS) {
        pruneExpired(now());
        const promise = fetchVotes(current, { pollId: target.pollId, relays: target.relays, until: target.endsAt });
        const created: CacheEntry = { fetchedAt: now(), promise };
        entry = created;
        cache.set(key, created);
        void promise.then((events) => {
            if (events === null && cache.get(key) === created) cache.delete(key);
        });
    }
    const events = await untilAborted(entry.promise, signal);
    if (signal?.aborted || sourceGeneration !== generation || events === null) return null;
    return tallyPollVotes(events, target);
}
