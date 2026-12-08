/**
 * 音声ノード・ギャラリーで表示するファイル名を URL から求める。
 * 取得できない場合は URL をそのまま返す。
 */
export function getAudioDisplayName(src: string | null | undefined): string {
    if (!src) return '';
    let pathname = src;
    try {
        pathname = new URL(src).pathname;
    } catch {
        pathname = src.split(/[?#]/)[0];
    }
    const lastSegment = pathname.split('/').filter(Boolean).pop();
    if (!lastSegment) return src;
    try {
        return decodeURIComponent(lastSegment);
    } catch {
        return lastSegment;
    }
}
