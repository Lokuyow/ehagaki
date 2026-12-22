import { getEventReadableText } from './eventMetadataPreview';
import { formatShortNpub } from './utils/nostrUtils';
import { DRAFT_PREVIEW_LENGTH } from './constants';
import { extractDraftPreviewParts } from './draftPreviewUtils';
import { sanitizePlainText } from './utils/domSanitizer';
import { shortenMiddle } from './utils/textDisplayUtils';
import type {
    Draft,
    DraftChannelData,
    DraftReplyQuoteData,
    DraftReplyQuoteEntryData,
} from './types';
import { getDraftEffectiveChannelContext } from './draftChannelContext';
import {
    isDraftAuthorPresentationForDisplayAuthor,
    isZapReceiptKind,
    parseZapReceipt,
    resolveReplyQuoteDisplayAuthorPubkey,
} from './zap/zapReceipt';

export type DraftContextKind = 'channel' | 'reply' | 'quote';

export interface DraftContextLabels {
    channel: string;
    reply: string;
    quote: string;
    image: string;
    video: string;
    audio: string;
}

export interface DraftContextDisplayItem {
    kind: DraftContextKind;
    label: string;
    name: string;
    detail: string;
}

export interface DraftListDisplay {
    title: string;
    bodyPreview: string;
    contexts: DraftContextDisplayItem[];
}

function sanitizeText(value: string | null | undefined): string {
    if (!value) {
        return '';
    }

    return sanitizePlainText(value).trim();
}

function shortenIdentifier(value: string): string {
    if (value.length <= 16) {
        return value;
    }

    return shortenMiddle(value, 10, 4);
}

function formatPubkey(pubkey: string | null): string {
    if (!pubkey) {
        return '';
    }

    return formatShortNpub(pubkey);
}

function getReplyQuoteName(entry: DraftReplyQuoteEntryData): string {
    if (isZapReceiptKind(entry.referencedEvent?.kind) && !parseZapReceipt(entry.referencedEvent)) {
        return shortenIdentifier(entry.eventId);
    }
    const savedName = isDraftAuthorPresentationForDisplayAuthor(entry)
        ? entry.authorDisplayName?.trim()
        : null;
    return savedName
        || formatPubkey(resolveReplyQuoteDisplayAuthorPubkey(entry))
        || shortenIdentifier(entry.eventId);
}

function getReplyQuoteDetail(entry: DraftReplyQuoteEntryData): string {
    if (isZapReceiptKind(entry.referencedEvent?.kind)) {
        return sanitizeText(parseZapReceipt(entry.referencedEvent)?.comment);
    }
    return sanitizeText(entry.referencedEvent && getEventReadableText(entry.referencedEvent));
}

function getChannelName(channel: DraftChannelData): string {
    const context = getDraftEffectiveChannelContext(channel);
    return context.name?.trim() || `ID: ${shortenIdentifier(context.eventId)}`;
}

function isSelectionReplyQuoteData(
    data: DraftReplyQuoteData,
): data is { reply: DraftReplyQuoteEntryData | null; quotes: DraftReplyQuoteEntryData[] } {
    return 'reply' in data || 'quotes' in data;
}

function getReplyEntry(data?: DraftReplyQuoteData): DraftReplyQuoteEntryData | null {
    if (!data) {
        return null;
    }

    if (isSelectionReplyQuoteData(data)) {
        return data.reply ?? null;
    }

    return data.mode === 'reply' ? data : null;
}

function getQuoteEntries(data?: DraftReplyQuoteData): DraftReplyQuoteEntryData[] {
    if (!data) {
        return [];
    }

    if (isSelectionReplyQuoteData(data)) {
        return data.quotes;
    }

    return data.mode === 'quote' ? [data] : [];
}

function createBodyPreview(
    draft: Draft,
    labels: DraftContextLabels,
    documentObj: Document,
): string {
    const previewParts = extractDraftPreviewParts(
        draft.content,
        draft.galleryItems,
        documentObj,
    );
    const firstLine = previewParts.firstLine.trim();
    const mediaLabels: string[] = [];

    if (previewParts.hasImage) {
        mediaLabels.push(labels.image);
    }
    if (previewParts.hasVideo) {
        mediaLabels.push(labels.video);
    }
    if (previewParts.hasAudio) {
        mediaLabels.push(labels.audio);
    }

    const mediaText = mediaLabels.join('');

    if (!firstLine) {
        return mediaText;
    }

    if (!mediaText) {
        return firstLine.length > DRAFT_PREVIEW_LENGTH
            ? `${firstLine.substring(0, DRAFT_PREVIEW_LENGTH)}...`
            : firstLine;
    }

    const combined = `${firstLine} ${mediaText}`;
    if (combined.length <= DRAFT_PREVIEW_LENGTH) {
        return combined;
    }

    const maxTextLength = DRAFT_PREVIEW_LENGTH - mediaText.length - 4;
    return maxTextLength > 0
        ? `${firstLine.substring(0, maxTextLength)}... ${mediaText}`
        : mediaText;
}

export function createDraftListDisplay(
    draft: Draft,
    labels: DraftContextLabels,
    documentObj: Document = document,
): DraftListDisplay {
    const contexts: DraftContextDisplayItem[] = [];

    if (draft.channelData) {
        const channel = getDraftEffectiveChannelContext(draft.channelData);
        contexts.push({
            kind: 'channel',
            label: labels.channel,
            name: getChannelName(draft.channelData),
            detail: sanitizeText(channel.about),
        });
    }

    const reply = getReplyEntry(draft.replyQuoteData);
    if (reply) {
        contexts.push({
            kind: 'reply',
            label: labels.reply,
            name: getReplyQuoteName(reply),
            detail: getReplyQuoteDetail(reply),
        });
    }

    getQuoteEntries(draft.replyQuoteData).forEach((quote) => {
        contexts.push({
            kind: 'quote',
            label: labels.quote,
            name: getReplyQuoteName(quote),
            detail: getReplyQuoteDetail(quote),
        });
    });

    const bodyPreview = createBodyPreview(draft, labels, documentObj);
    const title = contexts.length > 0
        ? contexts.map((context) => `${context.label}: ${context.name}`).join(' / ')
        : bodyPreview || draft.preview;

    return {
        title,
        bodyPreview,
        contexts,
    };
}
