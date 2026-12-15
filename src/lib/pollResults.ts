import type { ProfileMention } from "./profileMention";
import type { NostrEvent, ProfileData } from "./types";
import { POLL_RESPONSE_KIND, type PollType } from "./tags/pollTags";

/** NIP-88 の回答イベント */
export { POLL_RESPONSE_KIND };

const POLL_RESULTS_CACHE_TTL_MS = 60_000;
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
export function tallyPollVotes(events: readonly NostrEvent[], target: Omit<PollResultsTarget, "relays">): PollResults {
    return tallyPollVotesInternal(events, target).results;
}

function tallyPollVotesInternal(
    events: readonly NostrEvent[],
    target: Omit<PollResultsTarget, "relays">,
    own?: NostrEvent,
): { results: PollResults; ownSuperseded: boolean } {
    const optionIds = new Set(target.optionIds);
    const latestByPubkey = new Map<string, NostrEvent>();
    let ownSuperseded = false;

    const applyVoteToLatest = (event: NostrEvent): void => {
        const current = latestByPubkey.get(event.pubkey);
        if (!current || event.created_at > current.created_at
            || (event.created_at === current.created_at && event.id < current.id)) {
            latestByPubkey.set(event.pubkey, event);
        }
    };

    for (const event of events) {
        if (own && !ownSuperseded && event.id === own.id) {
            ownSuperseded = true;
        }
        if (event.kind !== POLL_RESPONSE_KIND) continue;
        // 投票者はリンク（npub）にするので、形の正しい公開鍵だけを数える
        if (!HEX64_PATTERN.test(event.pubkey)) continue;
        if (!event.tags.some((tag) => tag[0] === "e" && tag[1] === target.pollId)) continue;
        if (target.endsAt !== null && event.created_at > target.endsAt) continue;
        if (own && !ownSuperseded && event.pubkey === own.pubkey && event.created_at > own.created_at) {
            ownSuperseded = true;
        }
        applyVoteToLatest(event);
    }

    if (own && !ownSuperseded
        && own.kind === POLL_RESPONSE_KIND
        && HEX64_PATTERN.test(own.pubkey)
        && (target.endsAt === null || own.created_at <= target.endsAt)
        && own.tags.some((tag) => tag[0] === "e" && tag[1] === target.pollId)) {
        applyVoteToLatest(own);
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
    return { results: { counts, voters, votersByOption }, ownSuperseded };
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

const cache = new Map<string, CacheEntry>();
const changeListeners = new Set<() => void>();
let voting: PollVoting | null = null;

function notifyChange(): void {
    for (const listener of [...changeListeners]) listener();
}

/** 取得関数を登録する（null で解除）。接続が変わったら古い集計は捨て、表示中の集計に読み直させる */
export function setPollVotesFetcher(next: PollVotesFetcher | null): void {
    if (fetcher === next) return;
    fetcher = next;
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
 * 送った自分の投票（`${pubkey}:${pollId}` → 最新の 1 件、LRU 上限付き）。メモリ内だけに持ち、保存しない。
 * リレーから取り直した結果に自分の投票が含まれなくても（読み込みリレーに届いていないなど）、
 * 集計に重ねて「投票済み」を保つ。
 */
const ownVotes = new Map<string, NostrEvent>();

function ownVoteKey(pubkey: string, pollId: string): string {
    return `${pubkey}:${pollId}`;
}

/**
 * 送った自分の投票を保持し、表示中の集計を読み直させる。
 * リレーから取り直すまでの間や、取り直した結果に含まれないときも、投票が反映されて見えるようにする。
 */
export function recordPollVote(event: NostrEvent): void {
    const pollId = event.tags.find((tag) => tag[0] === "e")?.[1];
    if (event.kind !== POLL_RESPONSE_KIND || !pollId || !HEX64_PATTERN.test(event.pubkey)) return;
    const key = ownVoteKey(event.pubkey, pollId);
    const previous = ownVotes.get(key);
    // 後から送った投票を新しいものとして扱う（同じ秒でも置き換える）
    if (!previous || event.created_at >= previous.created_at) {
        ownVotes.delete(key);
        ownVotes.set(key, event);
        if (ownVotes.size > MAX_OWN_VOTES_ENTRIES) {
            const oldestKey = ownVotes.keys().next().value;
            if (oldestKey !== undefined) ownVotes.delete(oldestKey);
        }
    }
    notifyChange();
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
        while (cache.size >= MAX_POLL_RESULTS_CACHE_ENTRIES) {
            const oldestKey = cache.keys().next().value;
            if (oldestKey === undefined) break;
            cache.delete(oldestKey);
        }
        // 共有の取得は個々の表示の中止では止めない（取得側に時間切れがある）
        const shared = new AbortController();
        const promise = current({ pollId: target.pollId, relays: target.relays, until: target.endsAt }, shared.signal)
            .catch(() => null);
        entry = { fetchedAt: now(), promise };
        cache.delete(key);
        cache.set(key, entry);
        void promise.then((events) => {
            if (events === null && cache.get(key) === entry) cache.delete(key);
        });
    } else {
        cache.delete(key);
        cache.set(key, entry);
    }
    const events = await entry.promise;
    if (signal?.aborted || fetcher !== current || events === null) return null;
    const pubkey = voting?.pubkey;
    const keyForOwnVote = pubkey ? ownVoteKey(pubkey, target.pollId) : null;
    const own = keyForOwnVote ? ownVotes.get(keyForOwnVote) : undefined;
    if (keyForOwnVote && own) {
        ownVotes.delete(keyForOwnVote);
        ownVotes.set(keyForOwnVote, own);
    }
    const { results, ownSuperseded } = tallyPollVotesInternal(events, target, own);
    if (ownSuperseded && keyForOwnVote) ownVotes.delete(keyForOwnVote);
    return results;
}
