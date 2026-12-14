/**
 * useImageDrag.svelte.ts
 *
 * Svelte 5 runes フック: Tiptapエディター内の画像ノードに対する
 * タッチベースのドラッグ&ドロップ処理をカプセル化します。
 *
 * 責務:
 * - ロングプレスによるドラッグ開始
 * - タッチムーブによるドラッグプレビュー更新・ドロップゾーンのハイライト
 * - タッチエンドによるドラッグ完了・通常タップへのフォールバック
 * - タッチキャンセル（着信・OS のジェスチャー等）でのドラッグ中止
 * - コンポーネント破棄時のタイマー・プレビューのクリーンアップ
 *
 * PC の HTML5 ドラッグは createNativeBlockDragHandlers を使う。
 */

import { LONG_PRESS_DELAY, MOVE_CANCEL_THRESHOLD } from '../constants';
import {
    dispatchDragEvent,
    findNearestBlockDropZone,
    getDropZonePosition,
    highlightNearestBlockDropZone,
    createDragPreview,
    updateDragPreview,
    removeDragPreview,
    checkMoveThreshold,
    setInternalNodeDragData,
} from '../utils/mediaNodeUtils';
import { isTouchDevice, blurEditorAndBody } from '../utils/appDomUtils';
import { getEventPosition } from '../utils/appUtils';

// ============================================================
// 型定義
// ============================================================

interface DragStateRef {
    isDragging: boolean;
    longPressTimeout: ReturnType<typeof setTimeout> | null;
    startTarget: HTMLElement | null;
    startPos: { x: number; y: number };
    preview: HTMLElement | null;
}

export interface UseImageDragOptions {
    /** リアクティブな buttonElement getter（$stateバインディング）。長押しを受ける要素 */
    getButtonElement: () => HTMLElement | undefined;
    /** Tiptapノードの現在位置を返す getter */
    getPos: () => number | undefined;
    /** ドラッグ中の状態ストア（共有参照） */
    dragState: DragStateRef;
    /** isPlaceholder のリアクティブ getter */
    getIsPlaceholder: () => boolean;
    /** node.attrs のリアクティブ getter */
    getNodeAttrs: () => Record<string, unknown>;
    /**
     * タップ・クリック処理コールバック
     * タッチエンド時に短押しと判定された場合に呼び出される
     */
    handleInteraction: (event: MouseEvent | TouchEvent, isTouch: boolean) => void;
    /** ドロップ時に渡すノード種別（既定は 'image'） */
    nodeType?: string;
    /** 画像以外のノード用のドラッグプレビュー。未指定なら画像のプレビューを使う */
    createPreview?: (element: HTMLElement, x: number, y: number) => HTMLElement | null;
}

// ============================================================
// フック本体
// ============================================================

export function useImageDrag({
    getButtonElement,
    getPos,
    dragState,
    getIsPlaceholder,
    getNodeAttrs,
    handleInteraction,
    nodeType = 'image',
    createPreview,
}: UseImageDragOptions): { cleanup: () => void } {
    const isTouchCapable = isTouchDevice();

    // --------------------------------------------------------
    // ドラッグ補助関数
    // --------------------------------------------------------

    /** ドロップ先バーを探す範囲（このノードがあるエディター）。Shadow DOM 内でも探せるようにする */
    function getDropZoneRoot(): ParentNode {
        return getButtonElement()?.closest('.ProseMirror') ?? document;
    }

    function startDrag(): void {
        dragState.isDragging = true;
        dispatchDragEvent('start', {}, getPos);
        dragState.preview = createPreview
            ? createPreview(dragState.startTarget!, dragState.startPos.x, dragState.startPos.y)
            : createDragPreview(
                dragState.startTarget!,
                dragState.startPos.x,
                dragState.startPos.y,
                getIsPlaceholder(),
            );
    }

    function clearLongPress(): void {
        if (dragState.longPressTimeout) {
            clearTimeout(dragState.longPressTimeout);
            dragState.longPressTimeout = null;
        }
        dragState.startTarget = null;
    }

    function startLongPress(element: HTMLElement, x: number, y: number): void {
        clearLongPress();
        dragState.startPos = { x, y };
        dragState.startTarget = element;
        dragState.longPressTimeout = setTimeout(() => {
            startDrag();
        }, LONG_PRESS_DELAY);
    }

    // --------------------------------------------------------
    // タッチイベントハンドラー
    // --------------------------------------------------------

    function handleTouchStart(event: TouchEvent): void {
        if (event.touches.length !== 1) return;
        blurEditorAndBody();
        const pos = getEventPosition(event);
        startLongPress(event.currentTarget as HTMLElement, pos.x, pos.y);
    }

    function handleTouchMove(event: TouchEvent): void {
        if (event.touches.length !== 1) {
            clearLongPress();
            return;
        }

        const pos = getEventPosition(event);

        // ロングプレス中に移動閾値を超えたらキャンセル
        if (!dragState.isDragging && dragState.longPressTimeout) {
            if (
                checkMoveThreshold(
                    pos.x,
                    pos.y,
                    dragState.startPos.x,
                    dragState.startPos.y,
                    MOVE_CANCEL_THRESHOLD,
                )
            ) {
                clearLongPress();
                return;
            }
        }

        if (!dragState.isDragging) return;

        event.preventDefault();
        updateDragPreview(dragState.preview, pos.x, pos.y);
        highlightNearestBlockDropZone(pos.y, getDropZoneRoot());
        dispatchDragEvent('move', {
            touchX: pos.x,
            touchY: pos.y,
            nodePos: getPos(),
        });
    }

    /** ドラッグを位置を変えずに終える（ImageDragDropExtension のドラッグ状態とドロップ先バーも消える） */
    function cancelDrag(): void {
        clearLongPress();
        if (!dragState.isDragging) return;
        dispatchDragEvent('end');
        dragState.isDragging = false;
        removeDragPreview(dragState.preview);
        dragState.preview = null;
    }

    function handleTouchEnd(event: TouchEvent): void {
        if (dragState.longPressTimeout) {
            clearLongPress();
            if (!dragState.isDragging) {
                // 短押し → 通常のタップとして処理
                handleInteraction(event, true);
                return;
            }
        }

        if (!dragState.isDragging) return;

        event.preventDefault();
        const pos = getEventPosition(event);
        const elementBelow = document.elementFromPoint(pos.x, pos.y);
        // 指の位置に最も近いバー（ドラッグ中に強調していたもの）へ入れる
        const dropPosition = getDropZonePosition(findNearestBlockDropZone(pos.y, getDropZoneRoot()));

        if (dropPosition !== null || elementBelow) {
            dispatchDragEvent('end', {
                nodeData: { type: nodeType, attrs: getNodeAttrs(), pos: getPos() },
                dropX: pos.x,
                dropY: pos.y,
                target: elementBelow,
                dropPosition,
            });
        } else {
            // 画面外で指を離した場合も、ドラッグ状態とドロップ先バーを必ず片付ける
            dispatchDragEvent('end');
        }

        dragState.isDragging = false;
        removeDragPreview(dragState.preview);
        dragState.preview = null;
    }

    // --------------------------------------------------------
    // イベントリスナーのライフサイクル管理（$effect）
    // --------------------------------------------------------

    $effect(() => {
        const el = getButtonElement();
        if (!isTouchCapable || !el) return;

        el.addEventListener('touchstart', handleTouchStart, { passive: false });
        el.addEventListener('touchmove', handleTouchMove, { passive: false });
        el.addEventListener('touchend', handleTouchEnd, { passive: false });
        el.addEventListener('touchcancel', cancelDrag);

        return () => {
            el.removeEventListener('touchstart', handleTouchStart);
            el.removeEventListener('touchmove', handleTouchMove);
            el.removeEventListener('touchend', handleTouchEnd);
            el.removeEventListener('touchcancel', cancelDrag);
            // クリーンアップ（アンマウント時）
            clearLongPress();
            removeDragPreview(dragState.preview);
            dragState.preview = null;
        };
    });

    // コンポーネント外から呼べる手動クリーンアップ（onDestroy用）
    function cleanup(): void {
        clearLongPress();
        removeDragPreview(dragState.preview);
    }

    return { cleanup };
}

export interface NativeBlockDragOptions {
    /** ドロップ時に渡すノード種別 */
    nodeType: string;
    getPos: () => number | undefined;
    getNodeAttrs: () => Record<string, unknown>;
    dragState: Pick<DragStateRef, 'isDragging' | 'preview'>;
    /** false ならドラッグを始めない（読み取り専用・プレースホルダー等） */
    canDrag?: () => boolean;
}

/**
 * PC（マウス）の HTML5 ドラッグでブロックを動かすハンドラー。
 * ドロップ位置の決定と移動は ImageDragDropExtension が行う。タッチ端末では useImageDrag の長押しを使う。
 */
export function createNativeBlockDragHandlers({
    nodeType,
    getPos,
    getNodeAttrs,
    dragState,
    canDrag = () => true,
}: NativeBlockDragOptions): {
    handleDragStart: (event: DragEvent) => void;
    handleDragEnd: () => void;
} {
    const isTouchCapable = isTouchDevice();

    function handleDragStart(event: DragEvent): void {
        if (isTouchCapable || !event.dataTransfer || !canDrag()) {
            event.preventDefault();
            return;
        }
        setInternalNodeDragData(event.dataTransfer, { type: nodeType, attrs: getNodeAttrs(), pos: getPos() });
        dragState.isDragging = true;
        dispatchDragEvent('start', {}, getPos);
    }

    function handleDragEnd(): void {
        dragState.isDragging = false;
        removeDragPreview(dragState.preview);
        dragState.preview = null;
        dispatchDragEvent('end');
    }

    return { handleDragStart, handleDragEnd };
}
