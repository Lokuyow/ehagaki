// tags専用のSvelteランストア

import type { HashtagData } from '../lib/types';

// --- ハッシュタグデータストア ---

// ストアの宣言（$stateを直接使用）
let svelteHashtagDataStore = $state<HashtagData>({
    content: '',
    hashtags: [],
    tags: []
});

export const hashtagDataStore = svelteHashtagDataStore;

export function getHashtagDataSnapshot(): HashtagData {
    return $state.snapshot(svelteHashtagDataStore);
}

// 画像サイズ情報マップストア
export interface ImageSizeMap {
    [url: string]: {
        width: number;
        height: number;
        displayWidth: number;
        displayHeight: number;
    };
}

// 画像ストアの実装（$stateを直接使用）
let svelteImageSizeMap = $state<ImageSizeMap>({});

export const imageSizeMapStore = {
    get value() { return svelteImageSizeMap; },
    set: (value: ImageSizeMap) => { Object.assign(svelteImageSizeMap, value); },
    update: (updater: (value: ImageSizeMap) => ImageSizeMap) => {
        const newValue = updater(svelteImageSizeMap);
        Object.assign(svelteImageSizeMap, newValue);
    }
};

// --- ハッシュタグピン留めストア ---
// ハッシュタグごとの固定。キーは投稿用 t タグと同じく小文字化したタグ名。
let sveltePinnedHashtags = $state<string[]>([]);

export function normalizePinnedHashtag(hashtag: string): string {
    return hashtag.replace(/^#/, '').toLowerCase();
}

export interface HashtagPinStore {
    readonly values: readonly string[];
    has(hashtag: string): boolean;
}

export const hashtagPinStore = {
    get values(): readonly string[] { return sveltePinnedHashtags; },
    has: (hashtag: string): boolean => sveltePinnedHashtags.includes(normalizePinnedHashtag(hashtag)),
    toggle: (hashtag: string): boolean => {
        const key = normalizePinnedHashtag(hashtag);
        if (!key) return false;
        if (sveltePinnedHashtags.includes(key)) {
            sveltePinnedHashtags = sveltePinnedHashtags.filter((value) => value !== key);
            return false;
        }
        sveltePinnedHashtags = [...sveltePinnedHashtags, key];
        return true;
    },
    replace: (hashtags: readonly string[]) => {
        sveltePinnedHashtags = [...new Set(hashtags.map(normalizePinnedHashtag).filter(Boolean))];
    },
    reset: () => { sveltePinnedHashtags = []; }
};

/**
 * 投稿したハッシュタグのうち固定中のものを返す（投稿時の表記・初出順を保持）。
 */
export function selectPinnedHashtags(
    postedHashtags: readonly string[],
    store: Pick<HashtagPinStore, 'has'> = hashtagPinStore,
): string[] {
    const seen = new Set<string>();
    const result: string[] = [];
    for (const hashtag of postedHashtags) {
        const key = normalizePinnedHashtag(hashtag);
        if (!key || seen.has(key) || !store.has(key)) continue;
        seen.add(key);
        result.push(hashtag);
    }
    return result;
}

// --- Content Warning (NIP-36) ストア ---
let svelteContentWarningEnabled = $state<boolean>(false);
let svelteContentWarningReason = $state<string>('');

export const contentWarningStore = {
    get value() { return svelteContentWarningEnabled; },
    set: (value: boolean) => { svelteContentWarningEnabled = value; },
    toggle: () => { svelteContentWarningEnabled = !svelteContentWarningEnabled; },
    reset: () => { svelteContentWarningEnabled = false; }
};

export const contentWarningReasonStore = {
    get value() { return svelteContentWarningReason; },
    set: (value: string) => { svelteContentWarningReason = value; },
    reset: () => { svelteContentWarningReason = ''; }
};
