import { Extension } from '@tiptap/core';
import { Plugin, PluginKey } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';
import { isDraggableBlockNodeType, moveImageNode, setDraggingFalse } from '../utils/editorNodeActions';
import { isTouchDevice } from '../utils/appDomUtils';
import {
    clearAllDropZoneHighlights,
    findNearestBlockDropZone,
    getDropZonePosition,
    highlightNearestBlockDropZone,
    INTERNAL_NODE_MIME,
} from '../utils/mediaNodeUtils';
import { SCROLL_THRESHOLD, SCROLL_BASE_SPEED, SCROLL_MAX_SPEED } from '../constants';

/** ブロックのドラッグ中にエディターの外側要素へ付ける class（テキスト用のドロップカーソルを隠す） */
const BLOCK_NODE_DRAGGING_CLASS = 'block-node-dragging';

export const ImageDragDropExtension = Extension.create({
    name: 'imageDragDrop',

    addProseMirrorPlugins() {
        const imageDragDropKey = new PluginKey('image-drag-drop');
        const dropZoneKey = new PluginKey('drop-zone-indicator');

        // PC（マウス操作）では Tiptap の Dropcursor extension を使用
        // タッチデバイスでは独自のドロップゾーン表示（視覚的なバー）を使用
        return [
            new Plugin({
                key: imageDragDropKey,
                state: {
                    init: () => ({
                        isDragging: false,
                        draggedNodePos: null,
                        autoScrollInterval: null as ReturnType<typeof setInterval> | null
                    }),
                    apply: (tr, value) => {
                        const meta = tr.getMeta('imageDrag');
                        if (meta) {
                            // 自動スクロール制御
                            if (meta.isDragging === false && value.autoScrollInterval) {
                                clearInterval(value.autoScrollInterval);
                                return { ...value, ...meta, autoScrollInterval: null };
                            }
                            return { ...value, ...meta };
                        }
                        return value;
                    }
                },
                props: {
                    handleDrop: (view, event, _slice, moved) => {
                        if (view.editable === false) {
                            event.preventDefault();
                            return true;
                        }

                        const dragData = event.dataTransfer?.getData(INTERNAL_NODE_MIME);
                        if (!moved && dragData) {
                            try {
                                const nodeData = JSON.parse(dragData);
                                if (isDraggableBlockNodeType(nodeData.type)) {
                                    event.preventDefault();
                                    // 強調表示していた（最も近い）ドロップ先バーの位置へ入れる
                                    const zonePos = getDropZonePosition(
                                        findNearestBlockDropZone(event.clientY, view.dom),
                                    );
                                    const coords = zonePos === null
                                        ? view.posAtCoords({ left: event.clientX, top: event.clientY })
                                        : null;
                                    const dropPos = zonePos ?? coords?.pos;
                                    clearAllDropZoneHighlights();
                                    if (typeof dropPos === 'number' && typeof nodeData.pos === 'number') {
                                        setDraggingFalse(view);
                                        moveImageNode(view, nodeData, dropPos);
                                        return true;
                                    }
                                }
                            } catch (e) {
                                console.warn('Failed to parse drag data:', e);
                            }
                        }
                        // 外部ファイルドロップ（ブラウザやOSから画像をドラッグ）の場合、
                        // ProseMirrorのデフォルトHTML解析による挿入を抑制し、
                        // DOM層のfileDropActionに処理を委譲する
                        const dt = event.dataTransfer;
                        if (!moved && dt && dt.files && dt.files.length > 0 && !dragData) {
                            return true;
                        }
                        return false;
                    },
                    handleDOMEvents: {
                        dragstart: (view, event) => {
                            if (view.editable === false) {
                                event.preventDefault();
                                return true;
                            }

                            if (isTouchDevice()) {
                                event.preventDefault();
                                return true;
                            }
                            return false;
                        },
                        dragover: (view, event) => {
                            if (view.editable === false) {
                                event.preventDefault();
                                return true;
                            }

                            if (isTouchDevice()) {
                                event.preventDefault();
                                return true;
                            }

                            // PC でブロックをドラッグ中: 最も近いドロップ先バーを強調する
                            const dragEvent = event as DragEvent;
                            if (
                                imageDragDropKey.getState(view.state)?.isDragging &&
                                dragEvent.dataTransfer?.types?.includes(INTERNAL_NODE_MIME)
                            ) {
                                event.preventDefault();
                                dragEvent.dataTransfer.dropEffect = 'move';
                                highlightNearestBlockDropZone(dragEvent.clientY, view.dom);
                            }
                            return false;
                        },
                        drop: (view, event) => {
                            if (view.editable === false) {
                                event.preventDefault();
                                return true;
                            }

                            if (isTouchDevice()) {
                                event.preventDefault();
                                return true;
                            }
                            return false;
                        }
                    }
                },
                view: (editorView) => {
                    let currentAutoScrollFrame: number | null = null;

                    const startAutoScroll = (direction: 'up' | 'down', touchY: number) => {
                        // 既存のスクロールを停止
                        if (currentAutoScrollFrame) {
                            cancelAnimationFrame(currentAutoScrollFrame);
                            currentAutoScrollFrame = null;
                        }

                        const tiptapEditor = editorView.dom as HTMLElement;
                        if (!tiptapEditor) return;

                        const rect = tiptapEditor.getBoundingClientRect();
                        const scrollThreshold = SCROLL_THRESHOLD; // 定数化

                        // 境界からの距離に応じて速度を調整（より滑らかに）
                        let distance = 0;
                        if (direction === 'up') {
                            distance = touchY - rect.top;
                        } else {
                            distance = rect.bottom - touchY;
                        }

                        // 距離に応じた速度計算（より滑らかな範囲）
                        const normalizedDistance = Math.max(0, Math.min(1, distance / scrollThreshold));
                        const scrollSpeed = SCROLL_BASE_SPEED + (SCROLL_MAX_SPEED - SCROLL_BASE_SPEED) * (1 - normalizedDistance);

                        const animateScroll = () => {
                            const currentScrollTop = tiptapEditor.scrollTop;
                            const scrollHeight = tiptapEditor.scrollHeight;
                            const clientHeight = tiptapEditor.clientHeight;

                            if (direction === 'up' && currentScrollTop > 0) {
                                const newScrollTop = Math.max(0, currentScrollTop - scrollSpeed);
                                tiptapEditor.scrollTop = newScrollTop;

                                if (newScrollTop > 0) {
                                    currentAutoScrollFrame = requestAnimationFrame(animateScroll);
                                }
                            } else if (direction === 'down' && currentScrollTop < scrollHeight - clientHeight) {
                                const newScrollTop = Math.min(scrollHeight - clientHeight, currentScrollTop + scrollSpeed);
                                tiptapEditor.scrollTop = newScrollTop;

                                if (newScrollTop < scrollHeight - clientHeight) {
                                    currentAutoScrollFrame = requestAnimationFrame(animateScroll);
                                }
                            }
                        };

                        currentAutoScrollFrame = requestAnimationFrame(animateScroll);
                    };

                    const stopAutoScroll = () => {
                        if (currentAutoScrollFrame) {
                            cancelAnimationFrame(currentAutoScrollFrame);
                            currentAutoScrollFrame = null;
                        }
                    };

                    const handleTouchDrop = (event: CustomEvent) => {
                        if (editorView.editable === false) {
                            stopAutoScroll();
                            return;
                        }

                        const { nodeData, dropPosition, dropX, dropY } = event.detail;
                        stopAutoScroll();

                        // ドラッグ状態を解除
                        editorView.dispatch(
                            editorView.state.tr.setMeta('imageDrag', {
                                isDragging: false,
                                draggedNodePos: null
                            })
                        );

                        if (nodeData && isDraggableBlockNodeType(nodeData.type)) {
                            let targetPos: number;
                            if (typeof dropPosition === 'number') {
                                targetPos = dropPosition;
                            } else {
                                const coords = editorView.posAtCoords({
                                    left: dropX,
                                    top: dropY
                                });
                                // 先頭（位置 0）も有効な位置なので ?? で判定する
                                targetPos = coords?.pos ?? nodeData.pos;
                            }
                            if (typeof nodeData.pos === 'number') {
                                moveImageNode(editorView, nodeData, targetPos);
                            }
                        }
                    };

                    const handleTouchDragStart = (event: CustomEvent) => {
                        if (editorView.editable === false) return;

                        const { nodePos } = event.detail;
                        editorView.dispatch(
                            editorView.state.tr.setMeta('imageDrag', {
                                isDragging: true,
                                draggedNodePos: nodePos
                            })
                        );
                    };

                    const handleTouchMove = (event: CustomEvent) => {
                        if (editorView.editable === false) {
                            stopAutoScroll();
                            return;
                        }

                        const { touchY } = event.detail;
                        if (typeof touchY !== 'number') return;

                        const state = imageDragDropKey.getState(editorView.state);
                        if (!state?.isDragging) return;

                        // .tiptap-editor要素を直接取得
                        const tiptapEditor = editorView.dom as HTMLElement;
                        if (!tiptapEditor) return;

                        const rect = tiptapEditor.getBoundingClientRect();
                        const scrollThreshold = SCROLL_THRESHOLD;

                        // 上端近くでスクロールアップ
                        if (touchY < rect.top + scrollThreshold) {
                            startAutoScroll('up', touchY);
                        }
                        // 下端近くでスクロールダウン
                        else if (touchY > rect.bottom - scrollThreshold) {
                            startAutoScroll('down', touchY);
                        }
                        // 中間位置では自動スクロール停止
                        else {
                            stopAutoScroll();
                        }
                    };

                    // テキスト用のドロップカーソルはブロックの入る位置と一致しないため、ブロックのドラッグ中は隠す
                    // ドラッグの開始・終了のときだけ処理する（入力のたびに文書全体を走査しない。
                    // 終了時の強調解除がカスタム絵文字のドラッグ中の強調を消さないようにする）
                    let wasDragging = false;
                    const syncDraggingClass = () => {
                        const isDragging = !!imageDragDropKey.getState(editorView.state)?.isDragging;
                        if (isDragging === wasDragging) return;
                        wasDragging = isDragging;
                        const host = (editorView.dom.offsetParent ?? editorView.dom.parentElement) as HTMLElement | null;
                        host?.classList.toggle(BLOCK_NODE_DRAGGING_CLASS, isDragging);
                        if (!isDragging) clearAllDropZoneHighlights();
                    };

                    window.addEventListener('touch-image-drop', handleTouchDrop as EventListener);
                    window.addEventListener('touch-image-drag-start', handleTouchDragStart as EventListener);
                    window.addEventListener('touch-image-drag-move', handleTouchMove as EventListener);

                    return {
                        update() {
                            syncDraggingClass();
                        },
                        destroy() {
                            stopAutoScroll();
                            const host = (editorView.dom.offsetParent ?? editorView.dom.parentElement) as HTMLElement | null;
                            host?.classList.remove(BLOCK_NODE_DRAGGING_CLASS);
                            window.removeEventListener('touch-image-drop', handleTouchDrop as EventListener);
                            window.removeEventListener('touch-image-drag-start', handleTouchDragStart as EventListener);
                            window.removeEventListener('touch-image-drag-move', handleTouchMove as EventListener);
                        }
                    };
                }
            }),
            // ドロップゾーン表示プラグイン
            new Plugin({
                key: dropZoneKey,
                state: {
                    init() {
                        return DecorationSet.empty;
                    },
                    apply(_tr, _prev, _oldState, newState) {
                        // PC・タッチとも、ブロックのドラッグ中は行間にドロップ先バーを出す
                        // imageDragDropKey を使用して状態を取得
                        const imageDragState = imageDragDropKey.getState(newState);

                        if (!imageDragState?.isDragging) {
                            return DecorationSet.empty;
                        }

                        const decorations: Decoration[] = [];
                        const doc = newState.doc;

                        // ドラッグ中のブロック（画像・アンケートカード）が一番上にある場合は先頭バーを非表示
                        let skipTopDropZone = false;
                        if (typeof imageDragState.draggedNodePos === "number") {
                            const firstNode = doc.firstChild;
                            if (
                                firstNode &&
                                isDraggableBlockNodeType(firstNode.type.name) &&
                                firstNode.attrs &&
                                imageDragState.draggedNodePos === 0
                            ) {
                                skipTopDropZone = true;
                            }
                        }

                        // ドキュメントの最初にドロップゾーン
                        if (!skipTopDropZone) {
                            decorations.push(
                                Decoration.widget(0, () => {
                                    const dropZone = document.createElement('div');
                                    dropZone.className = 'drop-zone-indicator drop-zone-top';
                                    dropZone.setAttribute('data-drop-pos', '0');
                                    const bar = document.createElement('div');
                                    bar.className = 'drop-zone-bar';
                                    dropZone.appendChild(bar);
                                    return dropZone;
                                }, { side: -1 })
                            );
                        }

                        // 各ノードの間と後にドロップゾーンを追加
                        doc.descendants((node, pos) => {
                            if (node.type.name === 'paragraph' || isDraggableBlockNodeType(node.type.name)) {
                                const afterPos = pos + node.nodeSize;

                                // ドラッグ中の画像自身の直前にはバーを表示しない
                                if (
                                    typeof imageDragState.draggedNodePos === "number" &&
                                    afterPos === imageDragState.draggedNodePos
                                ) {
                                    return;
                                }

                                // ドラッグ中のノードの後ろには挿入ポイントを表示しない
                                if (imageDragState.draggedNodePos !== pos) {
                                    decorations.push(
                                        Decoration.widget(afterPos, () => {
                                            const dropZone = document.createElement('div');
                                            dropZone.className = 'drop-zone-indicator drop-zone-between';
                                            dropZone.setAttribute('data-drop-pos', afterPos.toString());
                                            const bar = document.createElement('div');
                                            bar.className = 'drop-zone-bar';
                                            dropZone.appendChild(bar);
                                            return dropZone;
                                        }, { side: 1 })
                                    );
                                }
                            }
                        });

                        return DecorationSet.create(doc, decorations);
                    }
                },
                props: {
                    decorations(state) {
                        return this.getState(state);
                    }
                }
            })
        ];
    },

    addStorage() {
        return {
            moveImageNode: (
                view: Parameters<typeof moveImageNode>[0],
                nodeData: Parameters<typeof moveImageNode>[1],
                dropPos: number,
            ) => {
                setDraggingFalse(view);
                // フォーカスを奪わずに画像ノードを移動
                return moveImageNode(view, nodeData, dropPos);
            }
        };
    }
});
