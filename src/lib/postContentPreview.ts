import {
    buildPostHistoryMediaLayout,
    buildPreviewContent,
    type PostHistoryMediaLayout,
    type PostHistoryPreviewContent,
} from "./postHistoryDialogUtils";
import { extractPostHistoryMedia } from "./postHistoryMediaUtils";
import { parseEventMetadata, type EventMetadata } from "./eventMetadataPreview";
import type { PostHistoryMediaRecord } from "./storage/ehagakiDb";
import type { ProfileMention } from "./profileMention";
import { parseProfileQuotes, scanProfileNaddrs } from "./profileReference";
import { parsePollEvent, type PollSummaryData } from "./pollQuote";

export interface PostContentRenderInput {
    sourceContent: string;
    displayContent?: string;
    tags: string[][];
    media?: PostHistoryMediaRecord[];
    kind?: number;
    resolvedBody?: boolean;
    /** 表示するイベントの ID。アンケート（kind 1068）の集計の取得に使う */
    eventId?: string;
}

/** プレビューに出すアンケート。eventId があれば集計（途中経過・結果）も読み込む */
export interface PostContentPoll extends PollSummaryData {
    eventId: string | null;
    /** アンケートの relay タグ（回答の取得先。取得側で検証する） */
    relays: string[];
}

export type SensitiveBodyCacheStatus = "available" | "missing" | "invalid" | "deleted";
export interface SensitiveBodyLoader {
    (signal?: AbortSignal): Promise<string | null>;
    scope?: { runtime: unknown; ownerPubkey?: string | null };
    observe?: (onChange: (status: SensitiveBodyCacheStatus) => void) => () => void;
    loadEmoji?: (url: string) => Promise<{ ready: boolean; aspectRatio?: number }>;
}

export interface PostContentRenderModel {
    previewContent: PostHistoryPreviewContent;
    media: PostHistoryMediaRecord[];
    mediaLayout: PostHistoryMediaLayout;
    hasRenderableText: boolean;
    hasRenderableMedia: boolean;
    contentWarning: { reason: string } | null;
    sourceTags: string[][];
    kind?: number;
    /** kind 1068（アンケート）なら選択肢・回答形式・期限。それ以外は null */
    poll: PostContentPoll | null;
    /** kind 0（プロフィール）・kind 40（チャンネル）の内容。本文には JSON の代わりに about を使う */
    metadata: EventMetadata | null;
    /** Quoted profiles shown as cards. Those whose URI is still in the text are left out. */
    profileQuotes?: ProfileMention[];
}

export function resolveEventContentBody(
    content: string,
    tags: string[][],
): string {
    const contentWarningTag = tags.find((tag) => tag[0] === "content-warning");
    return contentWarningTag && contentWarningTag.length > 2
        ? contentWarningTag[2]!
        : content;
}

export type PostContentEmojiLoadState = "loading" | "ready" | "failed";

export interface PostContentEmojiImageMeta {
    aspectRatio: number;
}

export function buildPostContentRenderModel(
    input: PostContentRenderInput,
): PostContentRenderModel {
    const contentWarningTag = input.tags.find(
        (tag) => tag[0] === "content-warning",
    );
    const hasTaggedBody = contentWarningTag !== undefined && contentWarningTag.length > 2;
    const resolvedSourceContent = input.resolvedBody ? input.sourceContent : resolveEventContentBody(
        input.sourceContent,
        input.tags,
    );
    const metadata = parseEventMetadata({ kind: input.kind, content: resolvedSourceContent, eventId: input.eventId });
    if (metadata) return buildMetadataRenderModel(input, metadata);
    const resolvedDisplayContent = input.displayContent ?? resolvedSourceContent;
    const extractedMedia = extractPostHistoryMedia({
        content: resolvedSourceContent,
        tags: input.tags,
    });
    const media = input.media === undefined
        ? extractedMedia
        : hasTaggedBody
          ? [
                ...input.media,
                ...extractedMedia.filter(
                    (item) => !input.media!.some((existing) => existing.url === item.url),
                ),
            ]
          : input.media;
    const previewContent = buildPreviewContent({
        content: resolvedDisplayContent,
        tags: input.tags,
        media,
    });
    const mediaSegments = resolvedDisplayContent === resolvedSourceContent
        ? previewContent.segments
        : buildPreviewContent({ content: resolvedSourceContent, tags: input.tags, media }).segments;
    const quotedProfiles = parseProfileQuotes({ content: resolvedSourceContent, tags: input.tags });
    const inlineProfiles = new Set(quotedProfiles.length > 0
        ? scanProfileNaddrs(resolvedDisplayContent).map((profile) => profile.pubkey) : []);
    const profileQuotes = quotedProfiles.filter((profile) => !inlineProfiles.has(profile.pubkey));
    const mediaLayout = buildPostHistoryMediaLayout([
        ...mediaSegments.flatMap((segment) =>
            segment.type === "media" ? [segment.media] : [],
        ),
        ...media,
    ]);

    return {
        previewContent,
        media,
        mediaLayout,
        hasRenderableText: previewContent.segments.some(
            (segment) =>
                segment.type === "emoji" ||
                segment.type === "link" ||
                segment.type === "mention" ||
                segment.type === "hashtag" ||
                (segment.type === "text" && segment.text.trim().length > 0),
        ),
        hasRenderableMedia: mediaLayout.items.length > 0,
        contentWarning: contentWarningTag
            ? { reason: contentWarningTag?.[1] ?? "" }
            : null,
        sourceTags: input.tags.map((tag) => [...tag]),
        kind: input.kind,
        poll: buildPostContentPoll(input, resolvedSourceContent),
        metadata: null,
        ...(profileQuotes.length > 0 ? { profileQuotes } : {}),
    };
}

function buildMetadataRenderModel(input: PostContentRenderInput, metadata: EventMetadata): PostContentRenderModel {
    // Only emoji tags apply to the description; the JSON's image URLs are not attachments.
    const { kind: _kind, ...text } = input;
    const model = buildPostContentRenderModel({ ...text, sourceContent: metadata.about, displayContent: undefined,
        resolvedBody: true, media: [], tags: input.tags.filter((tag) => tag[0] === "emoji" || tag[0] === "content-warning") });
    return { ...model, kind: input.kind, metadata, sourceTags: input.tags.map((tag) => [...tag]) };
}

function buildPostContentPoll(input: PostContentRenderInput, content: string): PostContentPoll | null {
    const poll = parsePollEvent({ kind: input.kind, content, tags: input.tags });
    // 選択肢のないもの（削除済みの表示や壊れたイベント）はアンケートとして出さない
    if (!poll || poll.options.length === 0) return null;
    return {
        ...poll,
        eventId: input.eventId ?? null,
        relays: input.tags.flatMap((tag) => tag[0] === "relay" && typeof tag[1] === "string" ? [tag[1]] : []),
    };
}

export function buildPostContentRenderModelWithBody(
    model: PostContentRenderModel,
    body: string,
    displayContent: string = body,
): PostContentRenderModel {
    return buildPostContentRenderModel({
        kind: model.kind,
        sourceContent: body,
        displayContent,
        tags: model.sourceTags,
        resolvedBody: true,
        eventId: model.poll?.eventId ?? model.metadata?.eventId ?? undefined,
    });
}
