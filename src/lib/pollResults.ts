import type { ProfileMention } from "./profileMention";
import type { NostrEvent, ProfileData } from "./types";
import { POLL_RESPONSE_KIND, type PollType } from "./tags/pollTags";
import { getLruEntry, setLruEntry } from "./boundedLruMap";

/** NIP-88 の回答イベント */
export { POLL_RESPONSE_KIND };

const POLL_RESULTS_CACHE_TTL_MS = 60_000;
/** 長く開いたままでもメモリが増え続けないようにする上限（表示に使ったものほど残る） */
const MAX_POLL_RESULTS_CACHE_ENTRIES = 200;
const MAX_OWN_VOTES_ENTRIES = 200;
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
export function tallyPollVotes(events: readonly NostrEvent[], target: PollTallyTarget): PollResults {
    return tallyWithOwnVote(events, target, undefined).results;
}

type PollTallyTarget = Omit<PollResultsTarget, "relays">;

/** 集計に数える回答か（このアンケートへの、締め切りまでの、形の正しい公開鍵の kind 1018） */
function isCountableResponse(event: NostrEvent, target: PollTallyTarget): boolean {
    return event.kind === POLL_RESPONSE_KIND
        // 投票者はリンク（npub）にするので、形の正しい公開鍵だけを数える
        && HEX64_PATTERN.test(event.pubkey)
        && (target.endsAt === null || event.created_at <= target.endsAt)
        && event.tags.some((tag) => tag[0] === "e" && tag[1] === target.pollId);
}

/**
 * 取得した回答と、保持した自分の投票（投票者の pubkey → 投票）を 1 回の走査で集計する。配列は複製しない。
 * リレーの回答に保持した投票と同じイベントか、同じ投票者のより新しい有効な回答があれば、その投票は重ねず、
 * superseded で呼び出し側に保持を外してよい投票者を伝える。
 */
function tallyWithOwnVote(
    events: readonly NostrEvent[],
    target: PollTallyTarget,
    ownByPubkey: ReadonlyMap<string, NostrEvent> | undefined,
): { results: PollResults; superseded: string[] } {
    const optionIds = new Set(target.optionIds);
    const latestByPubkey = new Map<string, NostrEvent>();
    const superseded: string[] = [];

    const keepIfLatest = (event: NostrEvent): void => {
        const current = latestByPubkey.get(event.pubkey);
        if (!current || event.created_at > current.created_at
            || (event.created_at === current.created_at && event.id < current.id)) {
            latestByPubkey.set(event.pubkey, event);
        }
    };

    for (const event of events) {
        const own = ownByPubkey?.get(event.pubkey);
        if (own && event.id === own.id) superseded.push(event.pubkey);
        if (!isCountableResponse(event, target)) continue;
        if (own && event.id !== own.id && event.created_at > own.created_at) superseded.push(event.pubkey);
        keepIfLatest(event);
    }
    if (ownByPubkey) {
        for (const own of ownByPubkey.values()) {
            if (!superseded.includes(own.pubkey) && isCountableResponse(own, target)) keepIfLatest(own);
        }
    }

    const counts: Record<string, number> = Object.fromEntries(target.optionIds.map((id) => [id, 0]));
    const votersByOption: Record<string, string[]> = Object.fromEntries(target.optionIds.map((id) => [id, []]));
    let voters = 0;
    const latest = [...latestByPubkey.values()].sort(
        (a, b) => b.created_at - a.created_at || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0),
    );
    if (target.pollType === "singlechoice") {
        for (const event of latest) {
            let firstResponse: string | undefined;
            for (const tag of event.tags) {
                if (tag[0] === "response" && typeof tag[1] === "string") {
                    firstResponse = tag[1];
                    break;
                }
            }
            if (firstResponse === undefined || !optionIds.has(firstResponse)) continue;
            voters += 1;
            counts[firstResponse] += 1;
            votersByOption[firstResponse].push(event.pubkey);
        }
    } else {
        const voterSeen = new Set<string>();
        for (const event of latest) {
            voterSeen.clear();
            for (const tag of event.tags) {
                if (tag[0] === "response" && typeof tag[1] === "string" && optionIds.has(tag[1])) {
                    voterSeen.add(tag[1]);
                }
            }
            if (voterSeen.size === 0) continue;
            voters += 1;
            for (const id of voterSeen) {
                counts[id] += 1;
                votersByOption[id].push(event.pubkey);
            }
        }
    }
    return { results: { counts, voters, votersByOption }, superseded };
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
const changeListeners = new Set<(change: PollResultsChange) => void>();
let voting: PollVoting | null = null;

function notifyChange(change: PollResultsChange): void {
    for (const listener of [...changeListeners]) listener(change);
}

/** 取得関数を登録する（null で解除）。接続が変わったら古い集計は捨て、表示中の集計に読み直させる */
export function setPollVotesFetcher(next: PollVotesFetcher | null): void {
    if (fetcher === next) return;
    fetcher = next;
    cache.clear();
    notifyChange({ type: "fetcher" });
}

/** 投票できる状態を登録する（null で解除）。署名できるログイン中だけ App が登録する */
export function setPollVoting(next: PollVoting | null): void {
    if (voting === next) return;
    voting = next;
    // 集計は署名者に依存しないので、受け取った側は voting だけを更新する（読み直さない）。
    // 保持した投票はどのアカウントの分も票数に重ね、「投票済み」は表示側がアカウントごとに出し分ける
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
 * この端末から送った投票（アンケート ID → 投票者の pubkey → 最新の 1 件、アンケート単位の LRU 上限付き）。
 * メモリ内だけに持ち、保存しない。リレーから取り直した結果に含まれなくても（読み込みリレーに届いていないなど）、
 * 集計に重ねて票数と「投票済み」を保つ。どれも実際に送った投票なので、票数にはどのアカウントの分も重ねる。
 * 「投票済み」や選択状態は、表示側がいま投票できるアカウントの pubkey だけで判断する。
 */
const ownVotes = new Map<string, Map<string, NostrEvent>>();

/**
 * 送った自分の投票を保持し、対象アンケートの集計だけを読み直させる。
 * リレーから取り直すまでの間や、取り直した結果に含まれないときも、投票が反映されて見えるようにする。
 */
export function recordPollVote(event: NostrEvent): void {
    const pollId = event.tags.find((tag) => tag[0] === "e")?.[1];
    if (event.kind !== POLL_RESPONSE_KIND || !pollId || !HEX64_PATTERN.test(event.pubkey)) return;
    const byPubkey = ownVotes.get(pollId) ?? new Map<string, NostrEvent>();
    const previous = byPubkey.get(event.pubkey);
    // 後から送った投票を新しいものとして扱う（同じ秒でも置き換える）
    if (!previous || event.created_at >= previous.created_at) byPubkey.set(event.pubkey, event);
    setLruEntry(ownVotes, pollId, byPubkey, MAX_OWN_VOTES_ENTRIES);
    notifyChange({ type: "vote", pollId });
}

/** テスト用: 取得キャッシュと保持した自分の投票を捨てる（モジュールの状態がテスト間で混ざらないようにする） */
export function resetPollResultsForTests(): void {
    cache.clear();
    ownVotes.clear();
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
        const created: CacheEntry = { fetchedAt: now(), promise };
        entry = created;
        setLruEntry(cache, key, created, MAX_POLL_RESULTS_CACHE_ENTRIES);
        void promise.then((events) => {
            if (events === null && cache.get(key) === created) cache.delete(key);
        });
    } else {
        // 表示中のアンケートの取得結果を、上限で先に捨てられないようにする
        setLruEntry(cache, key, entry, MAX_POLL_RESULTS_CACHE_ENTRIES);
    }
    const events = await entry.promise;
    if (signal?.aborted || fetcher !== current || events === null) return null;
    // 保持した投票を重ねる（表示に使ったアンケートは LRU で残す）
    const ownByPubkey = getLruEntry(ownVotes, target.pollId);
    const { results, superseded } = tallyWithOwnVote(events, target, ownByPubkey);
    if (ownByPubkey && superseded.length > 0) {
        for (const pubkey of superseded) ownByPubkey.delete(pubkey);
        if (ownByPubkey.size === 0) ownVotes.delete(target.pollId);
    }
    return results;
}
