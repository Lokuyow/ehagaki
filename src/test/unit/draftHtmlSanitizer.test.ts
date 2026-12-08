import { describe, expect, it } from 'vitest';

import {
    createSanitizedDraftContainer,
    sanitizeDraftHtml,
} from '../../lib/draftHtmlSanitizer';

describe('draftHtmlSanitizer', () => {
    it('script と unsafe href/src を除去し valid URL のみ残す', () => {
        const sanitized = sanitizeDraftHtml([
            '<p>Hello</p>',
            '<script>alert(1)</script>',
            '<a href="javascript:alert(1)">bad-link</a>',
            '<a href="https://example.com/path">good-link</a>',
            '<img src="javascript:alert(2)">',
            '<img src="https://example.com/media">',
            '<video src="data:text/html,<svg></svg>"></video>',
            '<video src="https://example.com/video"></video>',
        ].join(''));

        expect(sanitized).toContain('<p>Hello</p>');
        expect(sanitized).toContain('bad-link');
        expect(sanitized).toContain('href="https://example.com/path"');
        expect(sanitized).toContain('src="https://example.com/media"');
        expect(sanitized).toContain('src="https://example.com/video"');
        expect(sanitized).not.toContain('<script');
        expect(sanitized).not.toContain('javascript:');
        expect(sanitized).not.toContain('data:text/html');
    });

    it('container では invalid media node が除去される', () => {
        const container = createSanitizedDraftContainer([
            '<img src="javascript:alert(1)">',
            '<img src="https://example.com/image">',
            '<video src="data:text/html,<svg></svg>"></video>',
            '<video src="https://example.com/video"></video>',
        ].join(''));

        expect(container.querySelectorAll('img')).toHaveLength(1);
        expect(container.querySelectorAll('video')).toHaveLength(1);
        expect(container.querySelector('img')?.getAttribute('src')).toBe('https://example.com/image');
        expect(container.querySelector('video')?.getAttribute('src')).toBe('https://example.com/video');
    });

    it('audio は安全な src のみ残し controls を付与する', () => {
        const container = createSanitizedDraftContainer([
            '<audio src="javascript:alert(1)"></audio>',
            '<audio src="https://example.com/voice.mp3" onplay="alert(1)"></audio>',
        ].join(''));

        const audios = container.querySelectorAll('audio');
        expect(audios).toHaveLength(1);
        expect(audios[0].getAttribute('src')).toBe('https://example.com/voice.mp3');
        expect(audios[0].getAttribute('controls')).toBe('true');
        expect(audios[0].hasAttribute('onplay')).toBe(false);
    });

    it('カスタム絵文字の復元に必要な属性を保持する', () => {
        const sanitized = sanitizeDraftHtml([
            '<p>',
            '<img src="https://example.com/emoji.webp" data-custom-emoji="true" data-identity-key="blobcat%7Cemoji%7Cset" data-shortcode="blobcat" data-set-address="30023:pubkey:set" alt=":blobcat:" class="custom-emoji-inline">',
            '</p>',
        ].join(''));

        expect(sanitized).toContain('data-custom-emoji="true"');
        expect(sanitized).toContain('data-identity-key="blobcat%7Cemoji%7Cset"');
        expect(sanitized).toContain('data-shortcode="blobcat"');
        expect(sanitized).toContain('data-set-address="30023:pubkey:set"');
        expect(sanitized).toContain('class="custom-emoji-inline"');
        expect(sanitized).toContain('alt=":blobcat:"');
    });
});
