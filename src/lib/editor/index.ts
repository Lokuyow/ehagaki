// 各機能を分割したExtensionファイルから再エクスポート
export { ContentTrackingExtension } from './contentTracking';
export { MediaPasteExtension } from './mediaPaste';
export { ImageDragDropExtension } from './imageDragDrop';
export { SmartBackspaceExtension } from './smartBackspace';
export { Video } from './videoExtension';
export { Audio } from './audioExtension';
export { ClipboardExtension } from './clipboardExtension';
export { AndroidCompositionFix } from './androidCompositionFix';
export { HashtagSuggestion } from './hashtagSuggestion';
export { CustomEmoji } from './customEmojiExtension';
export { CustomEmojiDragDropExtension } from './customEmojiDragDrop';
export { CustomEmojiSuggestion, findCustomEmojiSuggestionMatch } from './customEmojiSuggestion';
export { ToolbarCaretExtension, showToolbarCaret } from './toolbarCaretExtension';
export type { CustomEmojiAttrs } from './customEmojiExtension';
export { SubmittedCompositionController } from './submittedComposition';
export type {
    CompositionObserverState,
    CompositionTransactionContext,
    CompositionTransactionDecision,
    SubmittedCompositionPhase,
} from './submittedComposition';

// エディター設定
export { createEditorStore, updateEditorPlaceholder } from './editorConfig';
export type { EditorConfigOptions } from './editorConfig';

// プレースホルダー管理
export {
    insertPlaceholdersIntoEditor,
    generateBlurhashes,
    replacePlaceholdersWithResults,
    insertPlaceholdersIntoGallery,
    replacePlaceholdersInGallery,
    removeAllGalleryPlaceholders,
} from './placeholderManager';
