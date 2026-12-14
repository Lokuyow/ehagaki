import type { EditorState } from '@tiptap/pm/state';
import type { EditorView } from '@tiptap/pm/view';
import { getHashtagRangesFromDoc, type HashtagRange } from '../tags/hashtagManager';
import { HASHTAG_PIN_CHANGED_META } from './contentTracking';

/**
 * 折りたたまれた選択（キャレット）がハッシュタグの内側または直後にあるとき、
 * そのハッシュタグの範囲を返す。範囲選択中や IME 変換中の判定は呼び出し側が行う。
 */
export function getHashtagAtSelection(state: EditorState): HashtagRange | null {
    const { selection } = state;
    if (!selection.empty) return null;
    const $pos = selection.$from;
    const parent = $pos.parent;
    if (!parent.isTextblock) return null;

    const blockStart = $pos.start();
    const caret = $pos.pos;
    for (const range of getHashtagRangesFromDoc(parent)) {
        const from = blockStart + range.from;
        const to = blockStart + range.to;
        // '#' の直前は対象外、本文中〜直後は対象
        if (caret > from && caret <= to) {
            return { from, to, hashtag: range.hashtag };
        }
    }
    return null;
}

/** ハッシュタグ固定の変更を装飾へ反映する（doc・undo 履歴は変えない）。 */
export function refreshHashtagPinDecorations(view: EditorView | null | undefined): void {
    if (!view || (view as { isDestroyed?: boolean }).isDestroyed) return;
    const tr = view.state.tr
        .setMeta(HASHTAG_PIN_CHANGED_META, true)
        .setMeta('addToHistory', false);
    view.dispatch(tr);
}

/**
 * ハッシュタグを本文から削除する。前後が空白なら空白が2つ並ばないよう直後の空白を1つ一緒に消す。
 * 1回の undo で戻せる単一 transaction として適用する。
 */
export function deleteHashtagRange(view: EditorView | null | undefined, range: Pick<HashtagRange, 'from' | 'to'>): void {
    if (!view || (view as { isDestroyed?: boolean }).isDestroyed) return;
    const { doc } = view.state;
    if (range.from < 0 || range.to > doc.content.size || range.from >= range.to) return;
    const before = range.from > 0 ? doc.textBetween(range.from - 1, range.from) : '';
    const after = range.to < doc.content.size ? doc.textBetween(range.to, range.to + 1) : '';
    const isSpace = (text: string) => text === ' ' || text === '\u3000';
    let from = range.from;
    let to = range.to;
    if (isSpace(after)) {
        to += 1;
    } else if (isSpace(before)) {
        from -= 1;
    }
    view.dispatch(view.state.tr.delete(from, to).scrollIntoView());
}
