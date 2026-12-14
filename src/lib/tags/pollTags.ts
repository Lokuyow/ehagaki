/**
 * NIP-88 Polls (kind 1068) のイベント構築。
 * https://github.com/nostr-protocol/nips/blob/master/88.md
 *
 * アンケートは単独の kind 1068 として発行し、kind 1 の本文から nostr:nevent で引用する。
 */

export const POLL_KIND = 1068;
export const POLL_MIN_OPTIONS = 2;
export const POLL_MAX_OPTIONS = 10;
export const POLL_OPTION_MAX_LENGTH = 100;
export const POLL_OPTION_ID_LENGTH = 9;
export const POLL_QUESTION_MAX_LENGTH = 200;
/** 回答先として載せる relay タグの上限 */
export const POLL_MAX_RELAYS = 10;

export type PollType = "singlechoice" | "multiplechoice";

export interface PollOption {
    id: string;
    label: string;
}

/** アンケート作成ダイアログの入力内容 */
export interface PollDraft {
    question: string;
    options: PollOption[];
    pollType: PollType;
    /** 締め切りまでの秒数。null なら期限なし */
    durationSeconds: number | null;
}

const OPTION_ID_ALPHABET = "abcdefghijklmnopqrstuvwxyz0123456789";

/** NIP-88 の OptionId（英数字）を生成する。 */
export function generatePollOptionId(
    getRandomValues: (array: Uint8Array<ArrayBuffer>) => Uint8Array<ArrayBuffer> = (array) => crypto.getRandomValues(array),
): string {
    const bytes = getRandomValues(new Uint8Array(POLL_OPTION_ID_LENGTH));
    let id = "";
    for (const byte of bytes) {
        // ID は投票内の識別子で秘匿性は不要なため、剰余によるわずかな偏りは許容する
        id += OPTION_ID_ALPHABET[byte % OPTION_ID_ALPHABET.length];
    }
    return id;
}

/** 前後空白を除き、空の選択肢と重複 ID を除外して上限までに揃える。 */
export function normalizePollOptions(options: readonly PollOption[]): PollOption[] {
    const seenIds = new Set<string>();
    const result: PollOption[] = [];
    for (const option of options) {
        const label = option.label.trim().slice(0, POLL_OPTION_MAX_LENGTH);
        const id = option.id;
        if (!label || !/^[a-z0-9]+$/i.test(id) || seenIds.has(id)) continue;
        seenIds.add(id);
        result.push({ id, label });
        if (result.length >= POLL_MAX_OPTIONS) break;
    }
    return result;
}

export function isPollOptionsValid(options: readonly PollOption[]): boolean {
    return normalizePollOptions(options).length >= POLL_MIN_OPTIONS;
}

/**
 * kind 1068 の option / relay / polltype / endsAt タグを構築する。
 * 有効な選択肢が足りない、または回答先リレーが無い場合は null。
 */
export function buildPollTags(params: {
    options: readonly PollOption[];
    pollType: PollType;
    relays: readonly string[];
    endsAt?: number | null;
}): string[][] | null {
    const options = normalizePollOptions(params.options);
    const relays = [...new Set(params.relays)].slice(0, POLL_MAX_RELAYS);
    if (options.length < POLL_MIN_OPTIONS || relays.length === 0) return null;

    const tags: string[][] = options.map((option) => ["option", option.id, option.label]);
    tags.push(...relays.map((relay) => ["relay", relay]));
    tags.push(["polltype", params.pollType]);
    if (typeof params.endsAt === "number" && Number.isFinite(params.endsAt) && params.endsAt > 0) {
        tags.push(["endsAt", String(Math.floor(params.endsAt))]);
    }
    return tags;
}

export function normalizePollQuestion(question: string): string {
    return question.trim().slice(0, POLL_QUESTION_MAX_LENGTH);
}

/**
 * 署名前の kind 1068 テンプレートを構築する。
 * 質問が空、有効な選択肢が足りない、または回答先リレーが無い場合は null。
 */
export function buildPollEventTemplate(params: {
    draft: PollDraft;
    pubkey: string;
    relays: readonly string[];
    createdAt: number;
    clientTag?: readonly string[] | null;
}): { kind: number; pubkey: string; content: string; tags: string[][]; created_at: number } | null {
    const content = normalizePollQuestion(params.draft.question);
    if (!content) return null;
    const tags = buildPollTags({
        options: params.draft.options,
        pollType: params.draft.pollType,
        relays: params.relays,
        endsAt: params.draft.durationSeconds !== null
            ? params.createdAt + params.draft.durationSeconds
            : null,
    });
    if (!tags) return null;
    if (params.clientTag) tags.push([...params.clientTag]);
    return { kind: POLL_KIND, pubkey: params.pubkey, content, tags, created_at: params.createdAt };
}

/** NIP-88 の回答（投票）イベント */
export const POLL_RESPONSE_KIND = 1018;

/** 投票の入力。選んだ選択肢はアンケートの選択肢 ID に限る */
export interface PollVoteDraft {
    pollId: string;
    pollType: PollType;
    /** アンケートの全選択肢 ID */
    optionIds: readonly string[];
    /** 選んだ選択肢 ID */
    responses: readonly string[];
    /** 締め切り（UNIX 秒）。過ぎていたら投票しない */
    endsAt: number | null;
}

/**
 * kind 1018 の回答イベントを組み立てる。
 * タグは `["e", アンケート ID]` と、選んだ選択肢ごとの `["response", ID]`（選択肢の並び順）。
 * 単一選択は 1 つだけ、複数選択は 1 つ以上。締め切り後・不正な入力は null。
 */
export function buildPollVoteEventTemplate(params: {
    vote: PollVoteDraft;
    pubkey: string;
    createdAt: number;
    clientTag?: readonly string[] | null;
}): { kind: number; pubkey: string; content: string; tags: string[][]; created_at: number } | null {
    const { vote } = params;
    if (!/^[0-9a-f]{64}$/.test(vote.pollId)) return null;
    if (vote.endsAt !== null && params.createdAt > vote.endsAt) return null;
    const chosen = new Set(vote.responses);
    const responses = vote.optionIds.filter((id) => chosen.has(id));
    if (responses.length !== chosen.size || responses.length === 0) return null;
    if (vote.pollType === "singlechoice" && responses.length !== 1) return null;
    const tags = [["e", vote.pollId], ...responses.map((id) => ["response", id])];
    if (params.clientTag) tags.push([...params.clientTag]);
    return { kind: POLL_RESPONSE_KIND, pubkey: params.pubkey, content: "", tags, created_at: params.createdAt };
}
