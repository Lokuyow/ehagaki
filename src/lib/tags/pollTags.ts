/**
 * NIP-88 Polls (kind 1068) のタグ構築。
 * https://github.com/nostr-protocol/nips/blob/master/88.md
 */

export const POLL_KIND = 1068;
export const POLL_MIN_OPTIONS = 2;
export const POLL_MAX_OPTIONS = 10;
export const POLL_OPTION_MAX_LENGTH = 100;
export const POLL_OPTION_ID_LENGTH = 9;

export type PollType = "singlechoice" | "multiplechoice";

export interface PollOption {
    id: string;
    label: string;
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
    const relays = [...new Set(params.relays)];
    if (options.length < POLL_MIN_OPTIONS || relays.length === 0) return null;

    const tags: string[][] = options.map((option) => ["option", option.id, option.label]);
    tags.push(...relays.map((relay) => ["relay", relay]));
    tags.push(["polltype", params.pollType]);
    if (typeof params.endsAt === "number" && Number.isFinite(params.endsAt) && params.endsAt > 0) {
        tags.push(["endsAt", String(Math.floor(params.endsAt))]);
    }
    return tags;
}
