import DOMPurify from 'dompurify';
import { normalizeUrl, validateAndNormalizeUrl } from './utils/editorUrlUtils';
import { parseProfileMentionUri, PROFILE_MENTION_ATTRIBUTE, profileMentionUri, shortenProfileMentionLabel } from './profileMention';
import { parsePollQuoteElement, POLL_QUOTE_ATTRIBUTE, POLL_QUOTE_DATA_ATTRIBUTE, serializePollQuoteData } from './pollQuote';

const ALLOWED_DRAFT_TAGS = ['a', 'audio', 'img', 'p', 'span', 'video'];
const ALLOWED_DRAFT_ATTR = [
    'alt',
    'blurhash',
    'class',
    'controls',
    'data-custom-emoji',
    'data-identity-key',
    PROFILE_MENTION_ATTRIBUTE,
    POLL_QUOTE_ATTRIBUTE,
    POLL_QUOTE_DATA_ATTRIBUTE,
    'data-set-address',
    'data-shortcode',
    'dim',
    'href',
    'id',
    'isplaceholder',
    'size',
    'src',
    'target',
    'uploadprotocol',
];

function unwrapElement(element: Element): void {
    const parent = element.parentNode;
    if (!parent) {
        element.remove();
        return;
    }

    while (element.firstChild) {
        parent.insertBefore(element.firstChild, element);
    }

    element.remove();
}

function validateAndNormalizeDraftMediaUrl(url: string): string | null {
    const normalizedAbsoluteUrl = validateAndNormalizeUrl(url);
    if (normalizedAbsoluteUrl) {
        return normalizedAbsoluteUrl;
    }

    const normalizedRelativeUrl = normalizeUrl(url);
    if (!normalizedRelativeUrl || normalizedRelativeUrl.startsWith('//')) {
        return null;
    }
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(normalizedRelativeUrl)) {
        return null;
    }

    return normalizedRelativeUrl;
}

function buildSanitizedDraftContainer(
    htmlContent: string,
    documentObj: Document,
): HTMLDivElement {
    const sanitizedMarkup = DOMPurify.sanitize(htmlContent, {
        ALLOWED_TAGS: ALLOWED_DRAFT_TAGS,
        ALLOWED_ATTR: ALLOWED_DRAFT_ATTR,
    });
    const container = documentObj.createElement('div');
    container.innerHTML = sanitizedMarkup;

    container.querySelectorAll('span').forEach((span) => {
        if (!container.contains(span)) return;
        if (span.hasAttribute(POLL_QUOTE_ATTRIBUTE)) {
            const poll = parsePollQuoteElement(
                span.getAttribute(POLL_QUOTE_ATTRIBUTE),
                span.getAttribute(POLL_QUOTE_DATA_ATTRIBUTE),
            );
            if (!poll) {
                unwrapElement(span);
                return;
            }
            const clean = documentObj.createElement('span');
            clean.setAttribute(POLL_QUOTE_ATTRIBUTE, poll.uri);
            clean.setAttribute(POLL_QUOTE_DATA_ATTRIBUTE, serializePollQuoteData(poll));
            clean.textContent = poll.question || poll.uri;
            span.replaceWith(clean);
            return;
        }
        const mention = parseProfileMentionUri(span.getAttribute(PROFILE_MENTION_ATTRIBUTE));
        if (!mention) {
            unwrapElement(span);
            return;
        }
        const clean = documentObj.createElement('span');
        clean.setAttribute(PROFILE_MENTION_ATTRIBUTE, profileMentionUri(mention));
        clean.textContent = `@${shortenProfileMentionLabel(span.textContent?.replace(/^@/, '') ?? '')}`;
        span.replaceWith(clean);
    });

    container.querySelectorAll('a').forEach((anchor) => {
        const href = anchor.getAttribute('href');
        const normalizedHref = href ? validateAndNormalizeUrl(href) : null;

        if (!normalizedHref) {
            unwrapElement(anchor);
            return;
        }

        anchor.setAttribute('href', normalizedHref);
        anchor.setAttribute('target', '_blank');
    });

    container.querySelectorAll('img').forEach((image) => {
        const src = image.getAttribute('src');
        const normalizedSrc = src ? validateAndNormalizeDraftMediaUrl(src) : null;

        if (!normalizedSrc) {
            image.remove();
            return;
        }

        image.setAttribute('src', normalizedSrc);
    });

    container.querySelectorAll('video, audio').forEach((media) => {
        const src = media.getAttribute('src');
        const normalizedSrc = src ? validateAndNormalizeDraftMediaUrl(src) : null;

        if (!normalizedSrc) {
            media.remove();
            return;
        }

        media.setAttribute('src', normalizedSrc);
        media.setAttribute('controls', 'true');
    });

    return container;
}

export function createSanitizedDraftContainer(
    htmlContent: string,
    documentObj: Document = document,
): HTMLDivElement {
    return buildSanitizedDraftContainer(htmlContent, documentObj);
}

export function sanitizeDraftHtml(
    htmlContent: string,
    documentObj: Document = document,
): string {
    if (!htmlContent) {
        return htmlContent;
    }

    return buildSanitizedDraftContainer(htmlContent, documentObj).innerHTML;
}
