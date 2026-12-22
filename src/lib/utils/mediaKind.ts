/**
 * アップロード・エディター・ギャラリーで共通に扱うメディア種別。
 * 副作用のない小さなモジュールとして、worker やテストからも参照できるようにする。
 */

export type MediaKind = 'image' | 'video' | 'audio';

/** エディター内でメディアとして扱うノード名（ノード名はメディア種別と一致する） */
export const EDITOR_MEDIA_NODE_TYPES: readonly MediaKind[] = ['image', 'video', 'audio'];

/** 通常のメディアボタンで受け付ける画像・動画の MIME type / 拡張子（audio/* を含めると Android で Photo Picker が開かないため分離する） */
export const VISUAL_MEDIA_FILE_ACCEPT_TYPES: readonly string[] = ['image/*', 'video/*', '.avif'];

/** ファイル添付・共有ターゲットで受け付ける全メディアの MIME type / 拡張子 */
export const MEDIA_FILE_ACCEPT_TYPES: readonly string[] = ['image/*', 'video/*', 'audio/*', '.avif'];

export function isEditorMediaNodeType(name: string | null | undefined): name is MediaKind {
    return !!name && (EDITOR_MEDIA_NODE_TYPES as readonly string[]).includes(name);
}

/** MIME type からメディア種別を判定する。未対応の場合は null */
export function getMediaKindFromMimeType(mimeType: string | null | undefined): MediaKind | null {
    if (!mimeType) return null;
    const normalized = mimeType.toLowerCase();
    if (normalized.startsWith('image/')) return 'image';
    if (normalized.startsWith('video/')) return 'video';
    if (normalized.startsWith('audio/')) return 'audio';
    return null;
}

export function getFileMediaKind(file: Pick<File, 'type'>): MediaKind | null {
    return getMediaKindFromMimeType(file.type);
}
