import { describe, expect, it } from 'vitest';

import {
    getFileMediaKind,
    getMediaKindFromMimeType,
    isEditorMediaNodeType,
    MEDIA_FILE_ACCEPT_TYPES,
    VISUAL_MEDIA_FILE_ACCEPT_TYPES,
} from '../../lib/utils/mediaKind';
import { getAudioDisplayName } from '../../lib/utils/audioDisplayName';

describe('mediaKind', () => {
    it.each([
        ['image/png', 'image'],
        ['video/mp4', 'video'],
        ['audio/mpeg', 'audio'],
        ['AUDIO/OGG', 'audio'],
        ['application/pdf', null],
        ['', null],
        [undefined, null],
    ])('%s を %s と判定する', (mimeType, expected) => {
        expect(getMediaKindFromMimeType(mimeType)).toBe(expected);
    });

    it('File の MIME type から判定する', () => {
        expect(getFileMediaKind(new File([], 'voice.wav', { type: 'audio/wav' }))).toBe('audio');
        expect(getFileMediaKind(new File([], 'note.txt', { type: 'text/plain' }))).toBeNull();
    });

    it('エディターのメディアノード名を判定する', () => {
        expect(isEditorMediaNodeType('image')).toBe(true);
        expect(isEditorMediaNodeType('video')).toBe(true);
        expect(isEditorMediaNodeType('audio')).toBe(true);
        expect(isEditorMediaNodeType('paragraph')).toBe(false);
        expect(isEditorMediaNodeType(undefined)).toBe(false);
    });

    it('通常メディア選択は画像・動画のみにし、ファイル添付では音声を受け付ける', () => {
        expect(VISUAL_MEDIA_FILE_ACCEPT_TYPES).toEqual(['image/*', 'video/*', '.avif']);
        expect(VISUAL_MEDIA_FILE_ACCEPT_TYPES).not.toContain('audio/*');
        expect(MEDIA_FILE_ACCEPT_TYPES).toContain('audio/*');
    });
});

describe('getAudioDisplayName', () => {
    it('URL の末尾のファイル名をデコードして返す', () => {
        expect(getAudioDisplayName('https://example.com/a/%E5%A3%B0.mp3?x=1')).toBe('声.mp3');
    });

    it('ファイル名が取れない場合は URL を返す', () => {
        expect(getAudioDisplayName('https://example.com/')).toBe('https://example.com/');
        expect(getAudioDisplayName(null)).toBe('');
    });
});
