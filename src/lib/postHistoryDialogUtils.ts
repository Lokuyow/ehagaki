import { RelayConfigUtils } from "./relayConfigUtils";
import {
    inferPostMediaKind,
    normalizePostMediaUrl,
    normalizeSafeExternalMediaUrl,
} from "./postMediaCacheUtils";
import {
    buildCustomEmojiTagMap,
    normalizeEmojiShortcodeForLookup,
} from "./customEmoji";
import type { PostHistoryRelayFetchResult } from "./postHistoryRelayFetchService";
import type { FullscreenMediaItem } from "./types";
import type {
    ChannelMetadataCache,
} from "./storage/channelMetadataRepository";
import type { PostHistoryRecord } from "./storage/ehagakiDb";
import { CHANNEL_TEMPORARY_READ_RELAY_LIMIT } from "./channelContextConstants";
import { scanHttpUrlCandidates } from "./utils/httpUrlCandidates";
import { scanProfileMentions, type ProfileMention } from "./profileMention";
import { HASHTAG_REGEX } from "./constants";

const CUSTOM_EMOJI_SHORTCODE_PATTERN = /:([^\s:]+):/g;

export type PostHistoryPreviewSegment =
    | {
        type: "text";
        text: string;
    }
    | {
        type: "media";
        url: string;
        normalizedUrl: string;
        media: PostHistoryRecord["media"][number];
    }
    | {
        type: "emoji";
        shortcode: string;
        shortcodeLower: string;
        rawShortcodeText: string;
        url: string;
    }
    | {
        type: "link";
        text: string;
        href: string;
    }
    | {
        type: "mention";
        profile: ProfileMention;
    }
    | {
        type: "hashtag";
        hashtag: string;
    };

export type PostHistoryPreviewContent = {
    segments: PostHistoryPreviewSegment[];
    emojiUrls: string[];
};

export type PostHistoryDisplayMediaKind = "image" | "video" | "audio" | "other";

export type PostHistoryResolvedMedia = PostHistoryRecord["media"][number] & {
    id: string;
    normalizedUrl: string;
    kind: PostHistoryDisplayMediaKind;
};

export type PostHistoryMediaLayout = {
    items: PostHistoryResolvedMedia[];
    images: PostHistoryResolvedMedia[];
    videos: PostHistoryResolvedMedia[];
    audios: PostHistoryResolvedMedia[];
    others: PostHistoryResolvedMedia[];
    fullscreenMediaItems: FullscreenMediaItem[];
};

export interface PostHistoryMediaDimensionHints {
    width?: number;
    height?: number;
    aspectRatio: string;
    hasExactDimensions: boolean;
}

export type PostHistoryMediaRenderState =
    | "ready"
    | "cache-materializing"
    | "placeholder"
    | "loading"
    | "error"
    | "unknown";

const IMAGE_ROW_PATTERNS: Record<number, number[]> = {
    1: [1],
    2: [2],
    3: [3],
    4: [2, 2],
    5: [3, 2],
    6: [3, 3],
    7: [3, 3, 1],
    8: [3, 3, 2],
    9: [3, 3, 3],
};

export type ChannelDisplayState = {
    status: "loading" | "resolved" | "failed";
    name: string | null;
};

export function canContinueRelayHistory(
    result: PostHistoryRelayFetchResult,
): boolean {
    if (result.nextUntil === null) {
        return false;
    }

    return result.status === "success"
        ? result.hasMore
        : result.events.length > 0;
}

export function toChannelDisplayState(
    cachedRecord: ChannelMetadataCache | null,
    canLoad: boolean,
): ChannelDisplayState {
    if (!cachedRecord) {
        return {
            status: canLoad ? "loading" : "failed",
            name: null,
        };
    }

    return {
        status: cachedRecord.name ? "resolved" : "failed",
        name: cachedRecord.name,
    };
}

export function buildChannelRelayHints(
    sourcePost: PostHistoryRecord | undefined,
    cachedRecord: ChannelMetadataCache | null,
): string[] {
    return RelayConfigUtils.sanitizeExternalRelayUrls(
        [
            ...(sourcePost?.channelRelayHints ?? []),
            ...(sourcePost?.fetchedRelays ?? []),
            ...(sourcePost?.relayHints ?? []),
            ...(sourcePost?.acceptedRelays ?? []),
            ...(cachedRecord?.relayHints ?? []),
            ...(cachedRecord?.relays ?? []),
        ],
        { limit: CHANNEL_TEMPORARY_READ_RELAY_LIMIT },
    );
}

export function resolveSafePage(
    page: number,
    totalCount: number,
    pageSize: number,
): number {
    const nextTotalPages = Math.max(1, Math.ceil(totalCount / pageSize));
    return totalCount === 0 ? 1 : Math.min(page, nextTotalPages);
}

const MINUTE_TIME_FORMAT: Intl.DateTimeFormatOptions = {
    hour: "numeric",
    minute: "2-digit",
};
const MONTH_DAY_TIME_FORMAT: Intl.DateTimeFormatOptions = {
    month: "numeric",
    day: "numeric",
    ...MINUTE_TIME_FORMAT,
};
const YEAR_MONTH_DAY_FORMAT: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "numeric",
    day: "numeric",
};
const MONTH_DAY_FORMAT: Intl.DateTimeFormatOptions = {
    month: "numeric",
    day: "numeric",
};
const YEAR_FORMAT: Intl.DateTimeFormatOptions = {
    year: "numeric",
};
const EXACT_TIMESTAMP_FORMAT: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
};

const MONTH_LABEL_CURRENT_YEAR_FORMAT: Intl.DateTimeFormatOptions = {
    month: "numeric",
    day: "numeric",
    weekday: "short",
};
const MONTH_LABEL_OTHER_YEAR_FORMAT: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "numeric",
};

// Constructing Intl.DateTimeFormat dominates the cost of formatting, and a
// history page formats two timestamps per post. Options are module constants,
// so the options object identity plus the locale identifies a formatter.
const dateTimeFormatCache = new Map<
    Intl.DateTimeFormatOptions,
    Map<string, Intl.DateTimeFormat>
>();

function getDateTimeFormat(
    localeValue: string | null | undefined,
    options: Intl.DateTimeFormatOptions,
): Intl.DateTimeFormat {
    let byLocale = dateTimeFormatCache.get(options);
    if (!byLocale) {
        byLocale = new Map();
        dateTimeFormatCache.set(options, byLocale);
    }
    const localeKey = localeValue ?? "";
    let format = byLocale.get(localeKey);
    if (!format) {
        format = new Intl.DateTimeFormat(localeValue ?? undefined, options);
        byLocale.set(localeKey, format);
    }
    return format;
}

export function formatPostedAt(
    postedAt: number,
    now: number = Date.now(),
): string {
    const postedDate = new Date(postedAt);
    const nowDate = new Date(now);

    if (isSameLocalDate(postedDate, nowDate)) {
        return getDateTimeFormat(undefined, MINUTE_TIME_FORMAT).format(
            postedDate,
        );
    }

    if (postedDate.getFullYear() === nowDate.getFullYear()) {
        return getDateTimeFormat(undefined, MONTH_DAY_TIME_FORMAT).format(
            postedDate,
        );
    }

    return getDateTimeFormat(undefined, YEAR_MONTH_DAY_FORMAT).format(
        postedDate,
    );
}

/**
 * Footer variant of {@link formatPostedAt}: the same today / this year / older
 * buckets, but each shows a single unit (time, month/day, year) so the post
 * preview footer leaves more width to its action buttons.
 */
export function formatPostedAtCompact(
    postedAt: number,
    now: number = Date.now(),
): string {
    const postedDate = new Date(postedAt);
    const nowDate = new Date(now);

    if (isSameLocalDate(postedDate, nowDate)) {
        return getDateTimeFormat(undefined, MINUTE_TIME_FORMAT).format(
            postedDate,
        );
    }

    if (postedDate.getFullYear() === nowDate.getFullYear()) {
        return getDateTimeFormat(undefined, MONTH_DAY_FORMAT).format(
            postedDate,
        );
    }

    return getDateTimeFormat(undefined, YEAR_FORMAT).format(postedDate);
}

export function formatPostedAtExact(
    postedAt: number,
    localeValue?: string | null,
): string {
    return getDateTimeFormat(localeValue, EXACT_TIMESTAMP_FORMAT).format(
        new Date(postedAt),
    );
}

export function formatPostHistoryMonthLabel(
    postedAt: number,
    localeValue: string | null | undefined,
    now: number = Date.now(),
): string {
    const postedDate = new Date(postedAt);
    const nowDate = new Date(now);

    if (isSameLocalDate(postedDate, nowDate)) {
        return formatRelativeDayLabel(0, localeValue);
    }

    if (isYesterdayLocal(postedDate, nowDate)) {
        return formatRelativeDayLabel(-1, localeValue);
    }

    if (postedDate.getFullYear() === nowDate.getFullYear()) {
        return getDateTimeFormat(localeValue, MONTH_LABEL_CURRENT_YEAR_FORMAT)
            .format(postedDate);
    }

    return getDateTimeFormat(localeValue, MONTH_LABEL_OTHER_YEAR_FORMAT)
        .format(postedDate);
}

function isSameLocalDate(date: Date, otherDate: Date): boolean {
    return date.getFullYear() === otherDate.getFullYear() &&
        date.getMonth() === otherDate.getMonth() &&
        date.getDate() === otherDate.getDate();
}

function isYesterdayLocal(date: Date, nowDate: Date): boolean {
    const yesterday = new Date(nowDate);
    yesterday.setHours(0, 0, 0, 0);
    yesterday.setDate(yesterday.getDate() - 1);
    return isSameLocalDate(date, yesterday);
}

// The month label is refreshed while the history scrolls; reuse formatters.
const relativeDayFormatCache = new Map<string, Intl.RelativeTimeFormat>();

function formatRelativeDayLabel(
    value: 0 | -1,
    localeValue: string | null | undefined,
): string {
    const localeKey = localeValue ?? "";
    let format = relativeDayFormatCache.get(localeKey);
    if (!format) {
        format = new Intl.RelativeTimeFormat(localeValue ?? undefined, {
            numeric: "auto",
        });
        relativeDayFormatCache.set(localeKey, format);
    }
    return format.format(value, "day");
}

export function buildPreview(content: string): string {
    const normalized = content.trim();
    return normalized || " ";
}

export function resolvePostHistoryMedia(
    media: PostHistoryRecord["media"],
): PostHistoryResolvedMedia[] {
    const items: PostHistoryResolvedMedia[] = [];
    const seenUrls = new Set<string>();

    for (const item of media) {
        const normalizedUrl = normalizeSafeExternalMediaUrl(item.url);
        if (!normalizedUrl || seenUrls.has(normalizedUrl)) {
            continue;
        }

        seenUrls.add(normalizedUrl);

        const inferredKind = inferPostMediaKind({
            url: item.url,
            mimeType: item.mimeType,
        });

        items.push({
            ...item,
            url: normalizedUrl,
            id: normalizedUrl,
            normalizedUrl,
            kind: inferredKind === "unknown" ? "other" : inferredKind,
        });
    }

    return items;
}

export function buildPostHistoryFullscreenMediaItems(
    images: PostHistoryResolvedMedia[],
): FullscreenMediaItem[] {
    return images.map((item) => ({
        id: item.id,
        src: item.url,
        alt: item.alt,
        type: "image",
        dim: item.dim,
    }));
}

export function resolvePostHistoryMediaAspectRatio(params: {
    dim?: string;
    kind: PostHistoryDisplayMediaKind;
    fallback?: string;
}): string {
    return resolvePostHistoryMediaDimensionHints(params).aspectRatio;
}

export function resolvePostHistoryMediaDimensionHints(params: {
    dim?: string;
    kind: PostHistoryDisplayMediaKind;
    fallback?: string;
}): PostHistoryMediaDimensionHints {
    const fallback = params.fallback ?? (
        params.kind === 'video' ? '16 / 9' : '1 / 1'
    );
    const parsed = parsePostHistoryMediaDimensions(params.dim);

    if (!parsed) {
        return {
            aspectRatio: fallback,
            hasExactDimensions: false,
        };
    }

    return {
        width: parsed.width,
        height: parsed.height,
        aspectRatio: `${parsed.width} / ${parsed.height}`,
        hasExactDimensions: true,
    };
}

export function resolvePostHistoryMediaRenderState(params: {
    hasResolvedCache: boolean;
    cached: boolean;
    previewObjectUrl?: string;
    isLoadingPreview: boolean;
    isCaching: boolean;
    hasFetchFailed: boolean;
    hasMetadataHint: boolean;
}): PostHistoryMediaRenderState {
    if (params.hasFetchFailed) {
        return "error";
    }

    if (params.previewObjectUrl) {
        return "ready";
    }

    if (params.cached || params.isLoadingPreview) {
        return "cache-materializing";
    }

    if (params.isCaching) {
        return "loading";
    }

    if (!params.hasResolvedCache) {
        return params.hasMetadataHint ? "placeholder" : "unknown";
    }

    return params.hasMetadataHint ? "placeholder" : "unknown";
}

export function buildPostHistoryMediaLayout(
    media: PostHistoryRecord["media"],
): PostHistoryMediaLayout {
    const items = resolvePostHistoryMedia(media);
    const images = items.filter((item) => item.kind === "image");
    const videos = items.filter((item) => item.kind === "video");
    const audios = items.filter((item) => item.kind === "audio");
    const others = items.filter((item) => item.kind === "other");

    return {
        items,
        images,
        videos,
        audios,
        others,
        fullscreenMediaItems: buildPostHistoryFullscreenMediaItems(images),
    };
}

export function collectPostHistoryMediaUrls(
    posts: ReadonlyArray<Pick<PostHistoryRecord, 'media'>>,
): string[] {
    const urls: string[] = [];
    const seenUrls = new Set<string>();

    for (const post of posts) {
        for (const media of post.media) {
            const normalizedUrl = normalizePostMediaUrl(media.url);
            if (!normalizedUrl || seenUrls.has(normalizedUrl)) {
                continue;
            }

            seenUrls.add(normalizedUrl);
            urls.push(media.url);
        }
    }

    return urls;
}

function parsePostHistoryMediaDimensions(
    dim?: string,
): { width: number; height: number } | null {
    const normalized = dim?.trim();
    if (!normalized) {
        return null;
    }

    const match = normalized.match(/^(\d+)\s*x\s*(\d+)$/i);
    if (!match) {
        return null;
    }

    const width = Number(match[1]);
    const height = Number(match[2]);
    if (
        !Number.isSafeInteger(width) ||
        !Number.isSafeInteger(height) ||
        width <= 0 ||
        height <= 0
    ) {
        return null;
    }

    return { width, height };
}

export function buildPreviewContent(
    post: Pick<PostHistoryRecord, "content" | "tags"> &
        Partial<Pick<PostHistoryRecord, "media">>,
): PostHistoryPreviewContent {
    const normalizedContent = buildPreview(post.content);
    const emojiMap = buildCustomEmojiTagMap(post.tags);
    const mediaMap = buildPostMediaMap(post.media ?? []);
    const segments: PostHistoryPreviewSegment[] = [];
    const emojiUrls = new Set<string>();
    const hashtags = scanPreviewHashtags(normalizedContent, buildTTagSet(post.tags), emojiMap);
    const mentions = excludeRangesOverlapping(scanProfileMentions(normalizedContent), hashtags);
    const inlineRanges = [
        ...hashtags.map((hashtag) => ({ ...hashtag, segment: { type: "hashtag", hashtag: hashtag.hashtag } as const })),
        ...mentions.map(({ start, end, pubkey, relayHints }) => ({
            start,
            end,
            segment: { type: "mention", profile: { pubkey, relayHints } } as const,
        })),
    ].sort((a, b) => a.start - b.start);
    let lastIndex = 0;

    for (const { start, end, segment } of inlineRanges) {
        pushContentWithEmoji(normalizedContent.slice(lastIndex, start), segments, emojiMap, mediaMap, emojiUrls);
        segments.push(segment);
        lastIndex = end;
    }
    pushContentWithEmoji(normalizedContent.slice(lastIndex), segments, emojiMap, mediaMap, emojiUrls);

    if (segments.length === 0) segments.push({ type: "text", text: normalizedContent });
    return { segments, emojiUrls: [...emojiUrls] };
}

const HASHTAG_TRAILING_PUNCTUATION = new Set(Array.from("。、．，,.!?！？…:;：；\"'”’」』）)]】〕〉》"));
const HASHTAG_EMBEDDED_URL_PATTERN = /https?:\/\//i;
const ASCII_WORD_CHAR_PATTERN = /^[A-Za-z0-9_]$/;
// エディターではメンションや URL が別ノード・別単位になるので、その直前で切れる t タグは採用する
const HASHTAG_FOLLOWING_REFERENCE_PATTERN = /^(?:nostr:|https?:\/\/)/i;

// どちらも開始位置順で、base 同士は重ならない前提で、base と重なる range を除く
function excludeRangesOverlapping<T extends { start: number; end: number }>(
    ranges: T[],
    base: ReadonlyArray<{ start: number; end: number }>,
): T[] {
    let baseIndex = 0;
    return ranges.filter((range) => {
        while (base[baseIndex] && base[baseIndex]!.end <= range.start) baseIndex++;
        const current = base[baseIndex];
        return !current || range.end <= current.start;
    });
}

function buildTTagSet(tags: PostHistoryRecord["tags"]): Set<string> {
    return new Set(
        tags.flatMap((tag) =>
            tag[0] === "t" && typeof tag[1] === "string" && tag[1]
                ? [tag[1].toLowerCase()]
                : [],
        ),
    );
}

// t タグに一致する最長の前方部分を返す。英数字の途中で切れる一致（#nostrich に対する nostr）は、
// 続きがメンションや URL でない限り採用しない。
// t タグの数 × タグ長で済むよう、候補ではなく t タグ側を走査する。
function findMatchingTTagPrefix(candidate: string, tTags: ReadonlySet<string>): string | null {
    let best: string | null = null;
    for (const tag of tTags) {
        if (tag.length > candidate.length || (best && tag.length <= best.length)) {
            continue;
        }
        const prefix = candidate.slice(0, tag.length);
        if (prefix.toLowerCase() !== tag) {
            continue;
        }
        const last = prefix.at(-1) ?? "";
        const next = candidate.charAt(tag.length);
        if (
            next &&
            ASCII_WORD_CHAR_PATTERN.test(last) &&
            ASCII_WORD_CHAR_PATTERN.test(next) &&
            !HASHTAG_FOLLOWING_REFERENCE_PATTERN.test(candidate.slice(tag.length, tag.length + 8))
        ) {
            continue;
        }
        best = prefix;
    }
    return best;
}

function trimTrailingHashtagPunctuation(value: string): string {
    let end = value.length;
    while (end > 0 && HASHTAG_TRAILING_PUNCTUATION.has(value.charAt(end - 1))) end--;
    return value.slice(0, end);
}

// 候補の先頭からイベントの t タグに一致する最長部分を採用する。
// 一致しなければ、登録済みカスタム絵文字や URL の手前、末尾の未登録ショートコードの手前で切り、
// 末尾の句読点を除く。
function resolveHashtagCandidate(
    candidate: string,
    tTags: ReadonlySet<string>,
    emojiMap: ReturnType<typeof buildCustomEmojiTagMap>,
): string {
    const tagged = findMatchingTTagPrefix(candidate, tTags);
    if (tagged) {
        return tagged;
    }

    let resolved = candidate;
    for (const match of candidate.matchAll(CUSTOM_EMOJI_SHORTCODE_PATTERN)) {
        const shortcodeLower = normalizeEmojiShortcodeForLookup(match[1] ?? "");
        if (shortcodeLower && emojiMap.has(shortcodeLower)) {
            resolved = candidate.slice(0, match.index);
            break;
        }
    }

    const urlIndex = resolved.search(HASHTAG_EMBEDDED_URL_PATTERN);
    if (urlIndex >= 0) {
        resolved = resolved.slice(0, urlIndex);
    }

    // 末尾の :shortcode: は、末尾の : だけを削らずにまとめて本文側に残す
    if (resolved.endsWith(":")) {
        const openIndex = resolved.lastIndexOf(":", resolved.length - 2);
        if (openIndex >= 0 && openIndex < resolved.length - 2) {
            resolved = resolved.slice(0, openIndex);
        }
    }

    return trimTrailingHashtagPunctuation(resolved);
}

// エディターのハイライトと同じ規則（行頭・空白の直後の #）で本文全体からハッシュタグを探す。
// URL やメンションより先に範囲を決め、t タグと同じ単位でリンクにする。
function scanPreviewHashtags(
    content: string,
    tTags: ReadonlySet<string>,
    emojiMap: ReturnType<typeof buildCustomEmojiTagMap>,
): Array<{ start: number; end: number; hashtag: string }> {
    const ranges: Array<{ start: number; end: number; hashtag: string }> = [];
    for (const match of content.matchAll(new RegExp(HASHTAG_REGEX.source, "g"))) {
        const hashtag = resolveHashtagCandidate(match[1] ?? "", tTags, emojiMap);
        if (!hashtag) {
            continue;
        }
        const start = (match.index ?? 0) + match[0].indexOf("#");
        ranges.push({ start, end: start + 1 + hashtag.length, hashtag });
    }
    return ranges;
}

function pushContentWithEmoji(
    content: string,
    segments: PostHistoryPreviewSegment[],
    emojiMap: ReturnType<typeof buildCustomEmojiTagMap>,
    mediaMap: Map<string, PostHistoryRecord["media"][number]>,
    emojiUrls: Set<string>,
): void {
    let lastIndex = 0;
    for (const match of content.matchAll(CUSTOM_EMOJI_SHORTCODE_PATTERN)) {
        const matchIndex = match.index ?? -1;
        const rawShortcode = match[1] ?? "";
        const rawShortcodeText = match[0] ?? "";

        if (matchIndex < 0 || !rawShortcodeText) {
            continue;
        }

        const shortcodeLower = normalizeEmojiShortcodeForLookup(rawShortcode);
        const emoji = shortcodeLower ? emojiMap.get(shortcodeLower) : undefined;
        if (!emoji) {
            continue;
        }

        if (matchIndex > lastIndex) {
            pushTextSegment(
                segments,
                content.slice(lastIndex, matchIndex),
                mediaMap,
            );
        }

        segments.push({
            type: "emoji",
            shortcode: emoji.shortcode,
            shortcodeLower,
            rawShortcodeText,
            url: emoji.url,
        });
        emojiUrls.add(emoji.url);

        lastIndex = matchIndex + rawShortcodeText.length;
    }

    pushTextSegment(segments, content.slice(lastIndex), mediaMap);
}

function buildPostMediaMap(
    media: PostHistoryRecord["media"],
): Map<string, PostHistoryRecord["media"][number]> {
    const mediaMap = new Map<string, PostHistoryRecord["media"][number]>();

    for (const item of media) {
        const normalizedUrl = normalizePostMediaUrl(item.url);
        if (!normalizedUrl || mediaMap.has(normalizedUrl)) {
            continue;
        }

        mediaMap.set(normalizedUrl, item);
    }

    return mediaMap;
}

function pushTextSegment(
    segments: PostHistoryPreviewSegment[],
    text: string,
    mediaMap: Map<string, PostHistoryRecord["media"][number]>,
): void {
    if (!text) {
        return;
    }

    let lastIndex = 0;
    for (const candidate of scanHttpUrlCandidates(text)) {
        if (!candidate.isValidHttpUrl || !candidate.href) {
            continue;
        }

        const normalizedUrl = normalizePostMediaUrl(candidate.displayText);
        const media = mediaMap.get(normalizedUrl);

        pushPlainTextSegment(
            segments,
            text.slice(lastIndex, candidate.candidateStart),
        );
        if (media) {
            segments.push({
                type: "media",
                url: candidate.displayText,
                normalizedUrl,
                media,
            });
        } else {
            segments.push({
                type: "link",
                text: candidate.displayText,
                href: candidate.href,
            });
        }
        pushPlainTextSegment(segments, candidate.trailingText);
        lastIndex = candidate.candidateEnd;
    }

    if (lastIndex < text.length) {
        pushPlainTextSegment(segments, text.slice(lastIndex));
    }
}

function pushPlainTextSegment(
    segments: PostHistoryPreviewSegment[],
    text: string,
): void {
    if (!text) {
        return;
    }

    const lastSegment = segments[segments.length - 1];
    if (lastSegment?.type === "text") {
        lastSegment.text += text;
        return;
    }

    segments.push({ type: "text", text });
}
