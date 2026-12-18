import type {
    ReplyQuoteState,
    ReplyQuoteMode,
    NostrEvent,
    DraftReplyQuoteData,
    ReplyQuoteComposerState,
    ReplyQuoteQueryResult,
    ReplyQuoteQueryTarget,
    ReplyQuoteHydrationTarget,
    ReplyQuoteUpdateTarget,
    DraftReplyQuoteEntryData,
    ReplyNotificationRecipient,
} from '../lib/types';
import { settingsStore } from './settingsStore.svelte';
import { clearReactionTarget } from './reactionComposerStore.svelte';
import type { EmbedPreloadedProfilePresentation } from '../lib/embedProtocol';
import {
    isDraftAuthorPresentationForDisplayAuthor,
    resolveReplyQuoteDisplayAuthorPubkey,
} from '../lib/zap/zapReceipt';

// --- リプライ・引用状態管理 ---
let replyQuote = $state<ReplyQuoteComposerState>({
    reply: null,
    quotes: [],
});

const replyQuoteChangeListeners = new Set<
    (state: ReplyQuoteComposerState) => void
>();

function createReplyQuoteState(params: {
    mode: ReplyQuoteMode;
    eventId: string;
    relayHints: string[];
    authorPubkey: string | null;
}): ReplyQuoteState {
    return {
        mode: params.mode,
        eventId: params.eventId,
        relayHints: params.relayHints,
        authorPubkey: params.authorPubkey,
        quoteNotificationEnabled:
            params.mode === 'quote'
                ? settingsStore.quoteNotificationEnabled
                : false,
        replyNotificationRecipients: [],
        authorDisplayName: null,
        authorPicture: null,
        authorPreviewPresentationSource: 'none',
        referencedEvent: null,
        rootEventId: null,
        rootRelayHint: null,
        rootPubkey: null,
        loading: true,
        error: null,
        ownerToken: Symbol(`${params.mode}:${params.eventId}`),
    };
}

function createDraftEntryState(data: DraftReplyQuoteEntryData): ReplyQuoteState {
    const normalizePresentationValue = (value: unknown): string | null =>
        typeof value === 'string' && value.trim() ? value.trim() : null;
    // The presentation pubkey is a draft-only field; the live state tracks its source instead.
    const entry: DraftReplyQuoteEntryData = { ...data };
    delete entry.authorPresentationPubkey;
    const keepPresentation = isDraftAuthorPresentationForDisplayAuthor(data);
    const authorDisplayName = keepPresentation ? normalizePresentationValue(data.authorDisplayName) : null;
    const authorPicture = keepPresentation ? normalizePresentationValue(data.authorPicture) : null;

    return {
        ...entry,
        quoteNotificationEnabled: data.quoteNotificationEnabled === true,
        authorDisplayName,
        authorPicture,
        authorPreviewPresentationSource: keepPresentation ? 'draft' : 'none',
        replyNotificationRecipients: data.replyNotificationRecipients
            ? data.replyNotificationRecipients.map((recipient) => ({
                ...recipient,
                displayName: normalizePresentationValue(recipient.displayName),
                picture: normalizePresentationValue(recipient.picture),
            }))
            : createLegacyReplyNotificationRecipients(data),
        loading: false,
        error: null,
        ownerToken: Symbol(`draft:${data.mode}:${data.eventId}`),
    };
}

function createLegacyReplyNotificationRecipients(
    data: DraftReplyQuoteEntryData,
): ReplyNotificationRecipient[] {
    if (data.mode !== 'reply' || !data.referencedEvent) {
        return [];
    }

    const directPubkey = data.referencedEvent.pubkey || data.authorPubkey;
    const seen = new Set<string>();
    return data.referencedEvent.tags.flatMap((tag) => {
        const pubkey = tag[0] === 'p' ? tag[1] : undefined;
        if (!pubkey || pubkey === directPubkey || seen.has(pubkey)) {
            return [];
        }
        seen.add(pubkey);
        return [{ pubkey, displayName: null, picture: null, enabled: false }];
    });
}

function isLegacyDraftReplyQuoteData(
    data: DraftReplyQuoteData,
): data is DraftReplyQuoteEntryData {
    return 'mode' in data && 'eventId' in data;
}

function updateMatchingReferences(
    target: ReplyQuoteUpdateTarget,
    updater: (state: ReplyQuoteState) => void,
): boolean {
    let matched = false;
    const matches = (reference: ReplyQuoteState) =>
        reference.eventId === target.eventId
        && reference.mode === target.mode
        && reference.ownerToken === target.ownerToken;
    if (replyQuote.reply && matches(replyQuote.reply)) {
        matched = true;
        updater(replyQuote.reply);
    }

    replyQuote.quotes.forEach((quote) => {
        if (matches(quote)) {
            matched = true;
            updater(quote);
        }
    });
    return matched;
}

function updateMatchingReferencesByEventId(
    eventId: string,
    updater: (state: ReplyQuoteState) => void,
): void {
    if (replyQuote.reply?.eventId === eventId) updater(replyQuote.reply);
    replyQuote.quotes.forEach((quote) => {
        if (quote.eventId === eventId) updater(quote);
    });
}

function toHydrationTarget(reference: ReplyQuoteState): ReplyQuoteHydrationTarget {
    return {
        eventId: reference.eventId,
        mode: reference.mode,
        ownerToken: reference.ownerToken!,
        relayHints: [...reference.relayHints],
        authorPubkey: reference.authorPubkey,
    };
}

export const replyQuoteState = {
    get value() { return replyQuote; },
};

function notifyReplyQuoteChanged(): void {
    replyQuoteChangeListeners.forEach((listener) => {
        listener(replyQuote);
    });
}

export function onReplyQuoteChanged(
    listener: (state: ReplyQuoteComposerState) => void,
): () => void {
    replyQuoteChangeListeners.add(listener);
    return () => {
        replyQuoteChangeListeners.delete(listener);
    };
}

export function setReplyQuote(params: ReplyQuoteQueryResult): ReplyQuoteHydrationTarget[] {
    clearReactionTarget();
    replyQuote = {
        reply: params.reply
            ? createReplyQuoteState({
                mode: 'reply',
                ...params.reply,
            })
            : null,
        quotes: params.quotes.map((quote) =>
            createReplyQuoteState({
                mode: 'quote',
                ...quote,
            }),
        ),
    };
    notifyReplyQuoteChanged();
    return [
        ...(replyQuote.reply ? [toHydrationTarget(replyQuote.reply)] : []),
        ...replyQuote.quotes.map(toHydrationTarget),
    ];
}

export function updateReferencedEvent(
    target: ReplyQuoteUpdateTarget,
    event: NostrEvent,
    threadInfo?: {
        rootEventId: string | null;
        rootRelayHint: string | null;
        rootPubkey: string | null;
    }
): void {
    const matched = updateMatchingReferences(target, (reference) => {
        const previousDisplayAuthor = resolveReplyQuoteDisplayAuthorPubkey(reference);
        reference.eventId = event.id;
        reference.referencedEvent = event;
        reference.authorPubkey = event.pubkey;
        const nextDisplayAuthor = resolveReplyQuoteDisplayAuthorPubkey(reference);
        if (nextDisplayAuthor !== previousDisplayAuthor) {
            reference.authorDisplayName = null;
            reference.authorPicture = null;
            reference.authorPreviewPresentationSource = 'none';
        }
        if (target.relayHints) {
            reference.relayHints = [...target.relayHints];
        }
        reference.loading = false;
        reference.error = null;
        if (threadInfo) {
            reference.rootEventId = threadInfo.rootEventId;
            reference.rootRelayHint = threadInfo.rootRelayHint;
            reference.rootPubkey = threadInfo.rootPubkey;
        }
    });
    if (matched) notifyReplyQuoteChanged();
}

export function initializeReplyNotificationRecipients(
    target: ReplyQuoteUpdateTarget,
    event: NostrEvent,
): void {
    const matched = updateMatchingReferences(target, (reference) => {
        if (reference.mode !== 'reply') {
            return;
        }

        const seen = new Set<string>();
        reference.replyNotificationRecipients = event.tags.flatMap((tag) => {
            const pubkey = tag[0] === 'p' ? tag[1] : undefined;
            if (!pubkey || pubkey === event.pubkey || seen.has(pubkey)) {
                return [];
            }
            seen.add(pubkey);
            return [{
                pubkey,
                displayName: null,
                picture: null,
                enabled: settingsStore.replyNotificationEnabled,
            }];
        });
    });
    if (matched) notifyReplyQuoteChanged();
}

export function updateReplyNotificationRecipientProfile(
    target: ReplyQuoteUpdateTarget,
    pubkey: string,
    profile: {
        displayName: string | null;
        picture: string | null;
    },
): void {
    const displayName = profile.displayName?.trim() || null;
    const picture = profile.picture?.trim() || null;
    let changed = false;
    updateMatchingReferences(target, (reference) => {
        for (const recipient of reference.replyNotificationRecipients ?? []) {
            if (
                recipient.pubkey !== pubkey
                || (
                    recipient.displayName === displayName
                    && recipient.picture === picture
                )
            ) {
                continue;
            }
            recipient.displayName = displayName;
            recipient.picture = picture;
            changed = true;
        }
    });
    if (changed) {
        notifyReplyQuoteChanged();
    }
}

export function setReplyNotificationRecipientEnabled(
    eventId: string,
    pubkey: string,
    enabled: boolean,
): void {
    let changed = false;
    updateMatchingReferencesByEventId(eventId, (reference) => {
        const recipient = reference.replyNotificationRecipients?.find(
            (item) => item.pubkey === pubkey,
        );
        if (recipient && recipient.enabled !== enabled) {
            recipient.enabled = enabled;
            changed = true;
        }
    });
    if (changed) {
        notifyReplyQuoteChanged();
    }
}

export function setReplyQuoteError(target: ReplyQuoteUpdateTarget, error: string): void {
    const matched = updateMatchingReferences(target, (reference) => {
        reference.loading = false;
        reference.error = error;
    });
    if (matched) notifyReplyQuoteChanged();
}

/**
 * Host-owned Composer has no relay-backed hydration source. Preserve the
 * selected reference while making the preview a stable reference-only value.
 */
export function settleReplyQuoteReferencesWithoutHydration(
    targets: ReplyQuoteHydrationTarget[],
): void {
    let changed = false;
    for (const target of targets) {
        changed = updateMatchingReferences(target, (reference) => {
            // A signed host-provided preload has already been verified before
            // this reference-only fallback is applied. Keep it for the shared
            // Host-owned preview while still guaranteeing no relay hydration.
            reference.referencedEvent ??= null;
            reference.loading = false;
            reference.error = null;
        }) || changed;
    }
    if (changed) notifyReplyQuoteChanged();
}

export function updateAuthorProfile(
    target: ReplyQuoteUpdateTarget,
    pubkey: string,
    profile: {
        displayName: string | null;
        picture: string | null;
    },
    source: 'profile-sync' = 'profile-sync',
): void {
    const displayName = profile.displayName?.trim() || null;
    const picture = profile.picture?.trim() || null;
    let changed = false;
    updateMatchingReferences(target, (reference) => {
        if (
            resolveReplyQuoteDisplayAuthorPubkey(reference) !== pubkey
            || (
                reference.authorDisplayName === displayName
                && reference.authorPicture === picture
                && reference.authorPreviewPresentationSource === source
            )
        ) {
            return;
        }
        reference.authorDisplayName = displayName;
        reference.authorPicture = picture;
        reference.authorPreviewPresentationSource = source;
        changed = true;
    });
    if (changed) {
        notifyReplyQuoteChanged();
    }
}

/** Applies a detached host presentation only to its still-owned, known author. */
export function applyPreloadedAuthorPreviewPresentation(
    targets: readonly ReplyQuoteUpdateTarget[],
    profiles: Readonly<Record<string, EmbedPreloadedProfilePresentation>>,
): void {
    let changed = false;
    for (const target of targets) {
        updateMatchingReferences(target, (reference) => {
            const displayAuthorPubkey = resolveReplyQuoteDisplayAuthorPubkey(reference);
            const profile = displayAuthorPubkey
                ? profiles[displayAuthorPubkey]
                : undefined;
            if (!profile || reference.authorPreviewPresentationSource === 'profile-sync') {
                return;
            }
            if (
                reference.authorDisplayName === profile.displayName
                && reference.authorPicture === profile.picture
                && reference.authorPreviewPresentationSource === 'host-preload'
            ) {
                return;
            }
            reference.authorDisplayName = profile.displayName;
            reference.authorPicture = profile.picture;
            reference.authorPreviewPresentationSource = 'host-preload';
            changed = true;
        });
    }
    if (changed) notifyReplyQuoteChanged();
}

export function restoreReplyQuote(data: DraftReplyQuoteData): void {
    clearReactionTarget();
    if (isLegacyDraftReplyQuoteData(data)) {
        replyQuote = {
            reply: data.mode === 'reply' ? createDraftEntryState(data) : null,
            quotes: data.mode === 'quote' ? [createDraftEntryState(data)] : [],
        };
        notifyReplyQuoteChanged();
        return;
    }

    replyQuote = {
        reply: data.reply ? createDraftEntryState(data.reply) : null,
        quotes: data.quotes.map((quote) => createDraftEntryState(quote)),
    };
    notifyReplyQuoteChanged();
}

export function clearReplyReference(): void {
    replyQuote.reply = null;
    notifyReplyQuoteChanged();
}

export function removeQuoteReference(eventId: string): void {
    replyQuote.quotes = replyQuote.quotes.filter((quote) => quote.eventId !== eventId);
    notifyReplyQuoteChanged();
}

export function addQuoteReference(
    reference: ReplyQuoteQueryTarget,
): ReplyQuoteHydrationTarget | null {
    clearReactionTarget();
    if (replyQuote.quotes.some((quote) => quote.eventId === reference.eventId)) {
        return null;
    }

    const state = createReplyQuoteState({
        mode: 'quote',
        ...reference,
    });
    replyQuote.quotes = [
        ...replyQuote.quotes,
        state,
    ];
    notifyReplyQuoteChanged();
    return toHydrationTarget(state);
}

export function setQuoteNotificationEnabled(eventId: string, enabled: boolean): void {
    let changed = false;
    replyQuote.quotes.forEach((quote) => {
        if (quote.eventId === eventId && quote.quoteNotificationEnabled !== enabled) {
            quote.quoteNotificationEnabled = enabled;
            changed = true;
        }
    });

    if (changed) {
        notifyReplyQuoteChanged();
    }
}

export function clearReplyQuote(): void {
    replyQuote = {
        reply: null,
        quotes: [],
    };
    notifyReplyQuoteChanged();
}
