import { nip19 } from "nostr-tools";
import {
    normalizePollOptions,
    normalizePollQuestion,
    POLL_KIND,
    type PollOption,
    type PollType,
} from "./tags/pollTags";

/**
 * エディター内のアンケート引用カード（NIP-88 kind 1068 を指す nostr:nevent）。
 * document 上は 1 つの block atom node で、投稿本文には URI の 1 行として書き出す。
 * 表示用の質問・選択肢は作成時のイベントから写した値で、投稿内容には影響しない。
 */
export const POLL_QUOTE_NODE = "pollQuote";
export const POLL_QUOTE_ATTRIBUTE = "data-nostr-poll";
export const POLL_QUOTE_DATA_ATTRIBUTE = "data-poll";
const POLL_QUOTE_URI_MAX_LENGTH = 2_000;

/** アンケートの表示用データ（質問・選択肢・回答形式・締め切り） */
export interface PollSummaryData {
    question: string;
    options: PollOption[];
    pollType: PollType;
    /** 締め切り（UNIX 秒）。null なら期限なし */
    endsAt: number | null;
}

export interface PollQuoteAttrs {
    uri: string;
    question: string;
    options: PollOption[];
    pollType: PollType;
    /** 締め切り（UNIX 秒）。null なら期限なし */
    endsAt: number | null;
}

interface PollEventLike {
    kind?: number;
    content: string;
    tags: string[][];
}

/** `nostr:nevent1…` / `nostr:note1…` のうち、イベントを指す有効な URI だけを正規化して返す。 */
export function normalizePollQuoteUri(value: unknown): string | null {
    if (typeof value !== "string" || value.length > POLL_QUOTE_URI_MAX_LENGTH) return null;
    const match = /^nostr:(nevent1[a-z0-9]+|note1[a-z0-9]+)$/i.exec(value.trim());
    if (!match) return null;
    const pointer = match[1]!.toLowerCase();
    try {
        const decoded = nip19.decode(pointer);
        if (decoded.type === "nevent" || decoded.type === "note") return `nostr:${pointer}`;
    } catch {
        // 壊れた bech32 はカードにしない
    }
    return null;
}

/** 貼り付けたアンケートの参照（取得に使う id・relay ヒント・作者・kind） */
export interface PollQuotePointer {
    uri: string;
    id: string;
    relays: string[];
    author?: string;
    kind?: number;
}

/**
 * 1 行のテキストが `nostr:nevent1…` / `nevent1…`（note も可）だけなら、その参照を返す。
 * kind が書かれていて kind 1068 以外なら、アンケートではないので null を返す（取得しない）。
 */
export function parsePollQuotePointer(text: string): PollQuotePointer | null {
    const trimmed = text.trim();
    const uri = normalizePollQuoteUri(/^nostr:/i.test(trimmed) ? trimmed : `nostr:${trimmed}`);
    if (!uri) return null;
    const decoded = nip19.decode(uri.slice("nostr:".length));
    if (decoded.type === "note") return { uri, id: decoded.data, relays: [] };
    if (decoded.type !== "nevent") return null;
    const { id, relays, author, kind } = decoded.data;
    if (typeof kind === "number" && kind !== POLL_KIND) return null;
    return {
        uri,
        id,
        relays: relays ?? [],
        ...(author ? { author } : {}),
        ...(typeof kind === "number" ? { kind } : {}),
    };
}

function normalizePollType(value: unknown): PollType {
    return value === "multiplechoice" ? "multiplechoice" : "singlechoice";
}

function normalizeEndsAt(value: unknown): number | null {
    const number = typeof value === "string" ? Number(value) : value;
    return typeof number === "number" && Number.isFinite(number) && number > 0 ? Math.floor(number) : null;
}

function normalizeOptions(value: unknown): PollOption[] {
    if (!Array.isArray(value)) return [];
    return normalizePollOptions(value.flatMap((option) =>
        option && typeof option === "object"
            && typeof (option as PollOption).id === "string"
            && typeof (option as PollOption).label === "string"
            ? [{ id: (option as PollOption).id, label: (option as PollOption).label }]
            : []));
}

function normalizePollSummary(value: Partial<Record<keyof PollSummaryData, unknown>>): PollSummaryData {
    return {
        question: typeof value.question === "string" ? normalizePollQuestion(value.question) : "",
        options: normalizeOptions(value.options),
        pollType: normalizePollType(value.pollType),
        endsAt: normalizeEndsAt(value.endsAt),
    };
}

/** 外部（下書き HTML・node attrs）から来た値を表示用に正規化する。URI が無効なら null。 */
export function normalizePollQuoteAttrs(value: Partial<Record<keyof PollQuoteAttrs, unknown>>): PollQuoteAttrs | null {
    const uri = normalizePollQuoteUri(value.uri);
    if (!uri) return null;
    return { uri, ...normalizePollSummary(value) };
}

/**
 * kind 1068（NIP-88 アンケート）のイベントから表示用データを読む。それ以外の kind は null。
 * 投稿プレビュー（履歴・通知・宛先指定など）とエディターの引用カードで共通に使う。
 */
export function parsePollEvent(event: PollEventLike): PollSummaryData | null {
    if (event.kind !== POLL_KIND) return null;
    const tagValue = (name: string) => event.tags.find((tag) => tag[0] === name)?.[1];
    return normalizePollSummary({
        question: event.content,
        options: event.tags
            .filter((tag) => tag[0] === "option" && tag.length >= 3)
            .map((tag) => ({ id: tag[1], label: tag[2] })),
        pollType: tagValue("polltype"),
        endsAt: tagValue("endsAt"),
    });
}

/** 発行・取得した kind 1068 から引用カードの attrs を作る。 */
export function pollQuoteAttrsFromEvent(event: PollEventLike, uri: string): PollQuoteAttrs | null {
    const poll = parsePollEvent(event);
    return poll ? normalizePollQuoteAttrs({ uri, ...poll }) : null;
}

/** 下書き HTML に載せる表示用データ（URI 以外）。 */
export function serializePollQuoteData(attrs: PollQuoteAttrs): string {
    return JSON.stringify({
        question: attrs.question,
        options: attrs.options,
        pollType: attrs.pollType,
        endsAt: attrs.endsAt,
    });
}

export function parsePollQuoteElement(uri: string | null, data: string | null): PollQuoteAttrs | null {
    let parsed: unknown = null;
    if (data) {
        try {
            parsed = JSON.parse(data);
        } catch {
            parsed = null;
        }
    }
    const fields = parsed && typeof parsed === "object" ? parsed as Record<string, unknown> : {};
    return normalizePollQuoteAttrs({ ...fields, uri });
}
