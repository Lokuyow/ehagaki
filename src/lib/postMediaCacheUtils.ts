export type PostMediaKind = 'image' | 'video' | 'audio' | 'unknown';

/** 投稿表示でキャッシュから再生・表示用の URL を用意するメディア種別 */
export function isPreviewablePostMediaKind(kind: PostMediaKind): kind is 'image' | 'video' | 'audio' {
    return kind === 'image' || kind === 'video' || kind === 'audio';
}

export function normalizeSafeExternalMediaUrl(url: string): string {
    const normalized = String(url ?? '').trim();
    if (!normalized) {
        return '';
    }

    try {
        const parsed = new URL(normalized);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            return '';
        }

        parsed.hash = '';
        return parsed.toString();
    } catch {
        return '';
    }
}

export function normalizePostMediaUrl(url: string): string {
    const normalized = String(url ?? '').trim();
    if (!normalized) {
        return '';
    }

    try {
        const parsed = new URL(normalized);
        parsed.hash = '';
        return parsed.toString();
    } catch {
        return normalized.replace(/#.*$/, '');
    }
}

export function inferPostMediaKind(params: {
    url: string;
    mimeType?: string;
}): PostMediaKind {
    const mimeType = params.mimeType?.toLowerCase();
    if (mimeType?.startsWith('image/')) return 'image';
    if (mimeType?.startsWith('video/')) return 'video';
    if (mimeType?.startsWith('audio/')) return 'audio';

    const pathname = (() => {
        try {
            return new URL(params.url).pathname.toLowerCase();
        } catch {
            return params.url.toLowerCase();
        }
    })();

    if (/\.(jpe?g|png|webp|gif|bmp|svg|avif)(?:$|[?#])/i.test(pathname)) {
        return 'image';
    }

    if (/\.(mp4|webm|mov|m4v|ogv)(?:$|[?#])/i.test(pathname)) {
        return 'video';
    }

    if (/\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|weba)(?:$|[?#])/i.test(pathname)) {
        return 'audio';
    }

    return 'unknown';
}