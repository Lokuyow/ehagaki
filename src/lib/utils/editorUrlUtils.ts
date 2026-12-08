import type { CleanUrlResult } from '../types';
import {
    ALLOWED_PROTOCOLS,
    ALLOWED_IMAGE_EXTENSIONS,
    ALLOWED_VIDEO_EXTENSIONS,
    ALLOWED_AUDIO_EXTENSIONS,
} from '../constants';
import {
    isHttpUrlOuterOpeningBracket,
    splitHttpUrlTrailingText,
} from './httpUrlCandidates';

export function normalizeUrl(url: string): string {
    return encodeURI(url.trim());
}

export function isValidProtocol(protocol: string): boolean {
    return ALLOWED_PROTOCOLS.includes(protocol);
}

export function isValidImageExtension(pathname: string): boolean {
    const lower = pathname.toLowerCase();
    return ALLOWED_IMAGE_EXTENSIONS.some(ext => lower.endsWith(ext));
}

export function isValidVideoExtension(pathname: string): boolean {
    const lower = pathname.toLowerCase();
    return ALLOWED_VIDEO_EXTENSIONS.some(ext => lower.endsWith(ext));
}

export function isValidAudioExtension(pathname: string): boolean {
    const lower = pathname.toLowerCase();
    return ALLOWED_AUDIO_EXTENSIONS.some(ext => lower.endsWith(ext));
}

export function validateAndNormalizeUrl(url: string): string | null {
    try {
        const normalized = normalizeUrl(url);
        const u = new URL(normalized);
        if (!isValidProtocol(u.protocol)) return null;
        return u.href;
    } catch {
        return null;
    }
}

export function validateAndNormalizeImageUrl(url: string): string | null {
    const baseUrl = validateAndNormalizeUrl(url);
    if (!baseUrl) return null;

    try {
        const u = new URL(baseUrl);
        if (!isValidImageExtension(u.pathname)) return null;
        return baseUrl;
    } catch {
        return null;
    }
}

export function validateAndNormalizeVideoUrl(url: string): string | null {
    const baseUrl = validateAndNormalizeUrl(url);
    if (!baseUrl) return null;

    try {
        const u = new URL(baseUrl);
        if (!isValidVideoExtension(u.pathname)) return null;
        return baseUrl;
    } catch {
        return null;
    }
}

export function validateAndNormalizeAudioUrl(url: string): string | null {
    const baseUrl = validateAndNormalizeUrl(url);
    if (!baseUrl) return null;

    try {
        const u = new URL(baseUrl);
        if (!isValidAudioExtension(u.pathname)) return null;
        return baseUrl;
    } catch {
        return null;
    }
}

export function normalizeLineBreaks(text: string): string {
    return text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
}

export function isWordBoundary(char: string | undefined): boolean {
    return !char || /[\s\n\u3000]/.test(char) ||
        isHttpUrlOuterOpeningBracket(char);
}

export function extractTrailingPunctuation(url: string): {
    cleanUrl: string;
    trailingChars: string;
} {
    const { displayText, trailingText } = splitHttpUrlTrailingText(url);
    return {
        cleanUrl: displayText,
        trailingChars: trailingText,
    };
}

export function cleanUrlEnd(url: string): CleanUrlResult {
    const { cleanUrl } = extractTrailingPunctuation(url);
    return { cleanUrl, actualLength: cleanUrl.length };
}
