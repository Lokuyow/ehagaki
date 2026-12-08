import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readable } from 'svelte/store';
import { Editor } from '@tiptap/core';
import Document from '@tiptap/extension-document';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';

import { Audio } from '../../lib/editor/audioExtension';
import {
    insertPlaceholdersIntoEditor,
    insertPlaceholdersIntoGallery,
    replacePlaceholdersInGallery,
    replacePlaceholdersWithResults,
} from '../../lib/editor/placeholderManager';
import { mediaGalleryStore } from '../../stores/mediaGalleryStore.svelte';
import { extractPostContentWithEmojiTags } from '../../lib/utils/editorDocumentUtils';
import type { FileUploadManagerInterface, FileValidationResult } from '../../lib/types';

vi.mock('svelte-i18n', () => ({
    _: readable((key: string) => key),
}));

class AcceptingUploadManager {
    validateMediaFile(): FileValidationResult {
        return { isValid: true };
    }
}

const FileUploadManager = AcceptingUploadManager as unknown as new () => FileUploadManagerInterface;
const imageSizeMapStore = { update: vi.fn() };

describe('音声ファイルのプレースホルダー', () => {
    let editor: Editor;

    beforeEach(() => {
        editor = new Editor({
            extensions: [Document, Paragraph, Text, Audio],
            content: '<p></p>',
        });
        mediaGalleryStore.clearAll();
    });

    afterEach(() => {
        editor.destroy();
        mediaGalleryStore.clearAll();
    });

    it('エディターに audio ノードを挿入し、アップロード結果の URL に置き換える', async () => {
        const file = new File([new Uint8Array([1])], 'voice.mp3', { type: 'audio/mpeg' });
        const showUploadError = vi.fn();

        const placeholderMap = insertPlaceholdersIntoEditor(
            [file],
            [{ file, index: 0 }],
            editor,
            showUploadError,
            imageSizeMapStore,
            FileUploadManager,
        );

        expect(showUploadError).not.toHaveBeenCalled();
        expect(placeholderMap).toHaveLength(1);
        const placeholderNode = editor.state.doc.firstChild;
        expect(placeholderNode?.type.name).toBe('audio');
        expect(placeholderNode?.attrs.isPlaceholder).toBe(true);

        const { failedResults } = await replacePlaceholdersWithResults(
            [{ success: true, url: 'https://example.com/voice.mp3', placeholderId: placeholderMap[0].placeholderId }],
            placeholderMap,
            editor,
            {},
            {},
            imageSizeMapStore,
            vi.fn(),
        );

        expect(failedResults).toEqual([]);
        const audioNode = editor.state.doc.firstChild;
        expect(audioNode?.type.name).toBe('audio');
        expect(audioNode?.attrs.src).toBe('https://example.com/voice.mp3');
        expect(audioNode?.attrs.isPlaceholder).toBe(false);
        expect(extractPostContentWithEmojiTags(editor).content).toBe('https://example.com/voice.mp3');
    });

    it('アップロード失敗時は audio プレースホルダーを削除する', async () => {
        const file = new File([new Uint8Array([1])], 'voice.wav', { type: 'audio/wav' });
        const placeholderMap = insertPlaceholdersIntoEditor(
            [file],
            [{ file, index: 0 }],
            editor,
            vi.fn(),
            imageSizeMapStore,
            FileUploadManager,
        );

        await replacePlaceholdersWithResults(
            [{ success: false, error: 'failed', placeholderId: placeholderMap[0].placeholderId }],
            placeholderMap,
            editor,
            {},
            {},
            imageSizeMapStore,
            vi.fn(),
        );

        let hasAudio = false;
        editor.state.doc.descendants((node) => {
            if (node.type.name === 'audio') hasAudio = true;
        });
        expect(hasAudio).toBe(false);
    });

    it('ギャラリーに audio アイテムを追加し、元ファイルの MIME type を保持する', async () => {
        const file = new File([new Uint8Array([1])], 'voice.m4a', { type: 'audio/mp4' });
        const placeholderMap = insertPlaceholdersIntoGallery(
            [file],
            [{ file, index: 0 }],
            vi.fn(),
            imageSizeMapStore,
            FileUploadManager,
        );

        expect(mediaGalleryStore.getItems()[0]).toMatchObject({ type: 'audio', isPlaceholder: true });

        await replacePlaceholdersInGallery(
            [{ success: true, url: 'https://example.com/voice.m4a', placeholderId: placeholderMap[0].placeholderId }],
            placeholderMap,
            {},
            {},
            imageSizeMapStore,
            vi.fn(),
            () => 'image/jpeg',
        );

        expect(mediaGalleryStore.getItems()[0]).toMatchObject({
            type: 'audio',
            src: 'https://example.com/voice.m4a',
            isPlaceholder: false,
            mimeType: 'audio/mp4',
        });
        expect(mediaGalleryStore.getContentUrls()).toEqual(['https://example.com/voice.m4a']);
    });
});
