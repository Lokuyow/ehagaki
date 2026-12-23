import type { NostrEvent } from './types';
import { parsePostHistoryThreadReferences } from './postHistoryNip10Utils';
import { parsePostHistoryQuoteReferences } from './postHistoryQuoteUtils';
import { parseProfileQuotes } from './profileReference';
import { eventMentionsProfile } from './profileMention';
import { ZAP_RECEIPT_KIND, parseZapReceipt } from './zap/zapReceipt';

/** Kinds requested with `#p`. Zap receipts (9735) are requested separately but stored as notifications too. */
export const NOTIFICATION_KINDS = [1, 6, 7, 16, 42, 1111] as const;
export const NOTIFICATION_LOOKBACK_SECONDS = 7 * 24 * 60 * 60;
export function isNotificationEvent(event: NostrEvent, owner: string): boolean {
    // A receipt is signed by the LNURL service; the person who zapped is in the embedded zap request.
    if (event.kind === ZAP_RECEIPT_KIND) {
        const parsed = parseZapReceipt(event);
        return !!parsed && parsed.recipientPubkey === owner && parsed.senderPubkey !== owner;
    }
    return event.pubkey !== owner && (NOTIFICATION_KINDS as readonly number[]).includes(event.kind)
        && event.tags.some(tag => tag[0] === 'p' && tag[1] === owner);
}
export type NotificationType = 'mention' | 'reply' | 'quote' | 'reaction' | 'repost' | 'zap';
export function notificationType(event: NostrEvent, owner?: string): NotificationType {
    if (event.kind === ZAP_RECEIPT_KIND) return 'zap';
    if (event.kind === 7) return 'reaction';
    if (event.kind === 6 || event.kind === 16) return 'repost';
    const quotes = parsePostHistoryQuoteReferences(event);
    const profileQuotes = parseProfileQuotes(event);
    const thread = parsePostHistoryThreadReferences(event);
    if (owner && profileQuotes.some(profile => profile.pubkey === owner)) return 'quote';
    if (owner && eventMentionsProfile(event, owner)) {
        const parentAuthor = thread.parentPubkey ?? (thread.replyId ? thread.replyAuthorHint : thread.rootAuthorHint);
        if (quotes.some(quote => quote.authorHint === owner)) return 'quote';
        if (thread.parentId && parentAuthor === owner) return 'reply';
        return 'mention';
    }
    if (quotes.length || profileQuotes.length) return 'quote';
    return thread.parentId ? 'reply' : 'mention';
}
