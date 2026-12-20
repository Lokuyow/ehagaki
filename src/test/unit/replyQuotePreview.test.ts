import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/svelte';
import { readable } from 'svelte/store';
import type { NostrEvent, ReplyQuoteState } from '../../lib/types';

const mockTranslate = vi.hoisted(() => (key: string, options?: { values?: Record<string, unknown> }) => {
    const translations: Record<string, string> = {
        'replyQuote.reply_label': 'リプライ',
        'replyQuote.quote_label': '引用',
        'replyQuote.expand': '展開する',
        'replyQuote.collapse': '折りたたむ',
        'replyQuote.cancel': 'リプライ/引用を取り消す',
        'replyQuote.loading': '読み込み中...',
        'replyQuote.fetch_error': '取得に失敗しました',
        'replyQuote.quote_notification_on_tooltip': '引用先に通知します',
        'replyQuote.quote_notification_off_tooltip': '引用先に通知しません',
        'replyQuote.enable_quote_notification': '引用先への通知をオン',
        'replyQuote.disable_quote_notification': '引用先への通知をオフ',
        'replyQuote.reply_notification_on_tooltip': 'この相手に通知します',
        'replyQuote.reply_notification_off_tooltip': 'この相手に通知しません',
        'replyQuote.enable_reply_notification': 'リプライ通知をオン',
        'replyQuote.disable_reply_notification': 'リプライ通知をオフ',
    };

    if (options?.values) {
        if (key === 'zap.receipt.amount') return `${options.values.amount} sats`;
        if (key === 'zap.receipt.to') return `→ ${options.values.name}`;
    }

    return translations[key] || key;
});

vi.mock('svelte-i18n', () => ({
    _: readable(mockTranslate),
}));

import ReplyQuotePreview from '../../components/ReplyQuotePreview.svelte';

function createReferencedEvent(content: string): NostrEvent {
    return {
        id: '11'.repeat(32),
        pubkey: '22'.repeat(32),
        created_at: 1,
        kind: 1,
        tags: [],
        content,
        sig: '33'.repeat(32),
    };
}

function createReference(overrides: Partial<ReplyQuoteState> = {}): ReplyQuoteState {
    return {
        mode: 'quote',
        eventId: '44'.repeat(32),
        relayHints: ['wss://relay.example.com'],
        authorPubkey: '55'.repeat(32),
        quoteNotificationEnabled: false,
        authorDisplayName: null,
        authorPicture: null,
        referencedEvent: null,
        rootEventId: null,
        rootRelayHint: null,
        rootPubkey: null,
        loading: false,
        error: null,
        ...overrides,
    };
}

describe('ReplyQuotePreview', () => {
    it.each(['reply', 'quote'] as const)('text-only Sensitive %s can expand and reach explicit reveal', async (mode) => {
        const event = { ...createReferencedEvent(''), tags: [['content-warning', 'Sensitive text']] };
        const loadSensitiveBody = vi.fn(async () => 'protected text-only payload');
        render(ReplyQuotePreview, { reference: createReference({ mode, referencedEvent: event }), mode, onClear: vi.fn(), loadSensitiveBody });
        const expand = screen.getByRole('button', { name: '展開する' });
        expect(expand.hasAttribute('disabled')).toBe(false);
        expect(loadSensitiveBody).not.toHaveBeenCalled();
        await fireEvent.click(expand);
        await fireEvent.click(screen.getByRole('button', { name: 'postContent.showContentWarningBody' }));
        expect(screen.getByText('protected text-only payload')).toBeTruthy();
    });
    afterEach(() => {
        vi.useRealTimers();
    });

    it('loading は少し遅れて header 内に表示する', async () => {
        vi.useFakeTimers();

        const { container } = render(ReplyQuotePreview, {
            props: {
                reference: createReference({ loading: true }),
                mode: 'quote',
                onClear: vi.fn(),
            },
        });

        expect(container.querySelector('.preview-header .preview-status')).toBeNull();

        await vi.advanceTimersByTimeAsync(299);
        expect(container.querySelector('.preview-header .preview-status')).toBeNull();

        await vi.advanceTimersByTimeAsync(1);

        expect(container.querySelector('.preview-header .loading-status')).toBeTruthy();
        expect(screen.getByText('読み込み中...')).toBeTruthy();
    });

    it('error は header 内に即時表示する', () => {
        const { container } = render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    loading: false,
                    error: 'Event not found',
                }),
                mode: 'quote',
                onClear: vi.fn(),
            },
        });

        expect(container.querySelector('.preview-header .error-status')).toBeTruthy();
        expect(screen.getByText('取得に失敗しました')).toBeTruthy();
    });

    it('本文は展開後にだけ表示する', async () => {
        render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    authorDisplayName: 'Alice',
                    referencedEvent: createReferencedEvent('hello <b>nostr</b> world'),
                }),
                mode: 'quote',
                onClear: vi.fn(),
            },
        });

        expect(screen.queryByText('hello <b>nostr</b> world')).toBeNull();

        await fireEvent.click(screen.getByRole('button', { name: '展開する' }));

        expect(screen.getByText('hello <b>nostr</b> world')).toBeTruthy();
        expect(document.querySelector('b')).toBeNull();
        expect(document.querySelector('script')).toBeNull();
    });

    it.each(['reply', 'quote'] as const)('本文が空のアンケート（kind 1068）も%sで展開して選択肢を表示する', async (mode) => {
        const poll = { ...createReferencedEvent(''), kind: 1068,
            tags: [['option', 'red', '赤'], ['option', 'blue', '青'], ['polltype', 'singlechoice']] };
        render(ReplyQuotePreview, {
            props: { reference: createReference({ mode, referencedEvent: poll }), mode, onClear: vi.fn() },
        });

        const expand = screen.getByRole('button', { name: '展開する' });
        expect(expand.hasAttribute('disabled')).toBe(false);
        await fireEvent.click(expand);
        expect(document.querySelector('.post-preview-poll')?.textContent).toContain('赤');
    });

    it('展開後の本文URLをnative linkとして描画し、クリックしても展開・取消状態を変えない', async () => {
        const onClear = vi.fn();
        render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    authorDisplayName: 'Alice',
                    referencedEvent: createReferencedEvent(
                        'before https://example.com/パス?q=値#場所）。 after',
                    ),
                }),
                mode: 'quote',
                onClear,
            },
        });

        await fireEvent.click(screen.getByRole('button', { name: '展開する' }));
        const link = screen.getByRole('link', {
            name: 'https://example.com/パス?q=値#場所',
        });
        expect(link.getAttribute('href')).toBe(
            'https://example.com/%E3%83%91%E3%82%B9?q=%E5%80%A4#%E5%A0%B4%E6%89%80',
        );
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toBe('noopener noreferrer');

        await fireEvent.click(link);

        expect(screen.getByRole('button', { name: '折りたたむ' })).toBeTruthy();
        expect(onClear).not.toHaveBeenCalled();
    });

    it('共通ギャラリーで4画像と動画を表示する', async () => {
        const imageUrls = Array.from(
            { length: 4 },
            (_, index) => `https://example.com/${index + 1}.jpg`,
        );
        const videoUrl = 'https://example.com/movie.mp4';
        render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    referencedEvent: createReferencedEvent(
                        [...imageUrls, videoUrl].join('\n'),
                    ),
                }),
                mode: 'quote',
                onClear: vi.fn(),
            },
        });

        await fireEvent.click(screen.getByRole('button', { name: '展開する' }));

        const gallery = document.querySelector('.media-gallery');
        expect(gallery?.querySelectorAll('.media-gallery-cell')).toHaveLength(5);
        expect(gallery?.querySelectorAll('.post-history-image-cell')).toHaveLength(4);
        expect(gallery?.querySelectorAll('.post-history-video-media-frame')).toHaveLength(1);
        expect(document.querySelector('video')?.hasAttribute('autoplay') ?? false)
            .toBe(false);
    });

    it('共通表示でcustom emojiのready画像と失敗時shortcodeを切り替える', async () => {
        const emojiUrl = 'https://example.com/blobcat.webp';
        const reference = createReference({
            referencedEvent: {
                ...createReferencedEvent(':blobcat:'),
                tags: [['emoji', 'blobcat', emojiUrl]],
            },
        });
        const { rerender } = render(ReplyQuotePreview, {
            props: {
                reference,
                mode: 'quote',
                emojiLoadStateByUrl: { [emojiUrl]: 'ready' },
                emojiImageMetaByUrl: { [emojiUrl]: { aspectRatio: 1.5 } },
                onClear: vi.fn(),
            },
        });

        await fireEvent.click(screen.getByRole('button', { name: '展開する' }));
        expect(screen.getByRole('img', { name: ':blobcat:' })).toBeTruthy();
        expect(document.querySelector('.post-history-custom-emoji-slot')
            ?.getAttribute('style')).toContain('45px');

        await rerender({
            reference,
            mode: 'quote',
            emojiLoadStateByUrl: { [emojiUrl]: 'failed' },
            onClear: vi.fn(),
        });
        expect(screen.getByText(':blobcat:')).toBeTruthy();
        const failedEmoji = document.querySelector('.post-history-custom-emoji-failed');
        expect(failedEmoji).toBeTruthy();
        expect(failedEmoji?.getAttribute('style')).toContain('45px');
    });

    it('quote では preview-label と author-name の間に通知ボタンを表示する', () => {
        const { container } = render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    authorDisplayName: 'Alice',
                    quoteNotificationEnabled: false,
                }),
                mode: 'quote',
                quoteNotificationEnabled: false,
                onClear: vi.fn(),
            },
        });

        const metaChildren = Array.from(container.querySelector('.preview-meta')!.children);
        const labelIndex = metaChildren.findIndex((element) =>
            element.classList.contains('preview-label'),
        );
        const buttonIndex = metaChildren.findIndex((element) =>
            element.classList.contains('quote-notification-button'),
        );
        const authorIndex = metaChildren.findIndex((element) =>
            element.classList.contains('author-profile'),
        );

        expect(labelIndex).toBeGreaterThanOrEqual(0);
        expect(buttonIndex).toBe(labelIndex + 1);
        expect(authorIndex).toBe(buttonIndex + 1);
        expect(container.querySelector('.bell-regular-icon')).toBeTruthy();
        expect(container.querySelector('.bell-solid-icon')).toBeNull();
    });

    it('引用と返信の作者名左に装飾avatarを表示しpicture変更へ追従する', async () => {
        const initialReference = createReference({
            authorDisplayName: 'Alice',
            authorPicture: 'https://example.com/alice.png',
        });
        const { container, rerender } = render(ReplyQuotePreview, {
            props: {
                reference: initialReference,
                mode: 'quote',
                onClear: vi.fn(),
            },
        });

        const author = container.querySelector('.author-profile')!;
        const image = author.querySelector('img')!;
        expect(Array.from(author.children)[0].classList).toContain('reply-quote-profile-avatar');
        expect(image.getAttribute('src')).toBe('https://example.com/alice.png?profile=true');
        expect(image.getAttribute('alt')).toBe('');
        expect(author.querySelector('.profile-avatar-initial')?.getAttribute('aria-hidden')).toBe('true');

        await rerender({
            reference: createReference({
                mode: 'reply',
                authorDisplayName: 'Alice',
                authorPicture: 'https://example.com/alice.png?profile=true',
            }),
            mode: 'reply',
            onClear: vi.fn(),
        });
        expect(container.querySelector('.author-profile img')?.getAttribute('src')).toBe(
            'https://example.com/alice.png?profile=true',
        );
    });

    it('pictureなしでも作者fallback領域と短縮npubを表示する', () => {
        const { container } = render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    authorDisplayName: null,
                    authorPicture: null,
                }),
                mode: 'reply',
                onClear: vi.fn(),
            },
        });

        expect(container.querySelector('.author-profile [data-avatar-image]')).toBeNull();
        expect(container.querySelector('.author-profile .profile-avatar-initial')).toBeTruthy();
        expect(container.querySelector('.author-profile .profile-avatar-fallback')).toBeTruthy();
        expect(container.querySelector('.author-name')?.textContent).toMatch(/^npub1/);
    });

    it('loaded状態ではプロフィール画像のみが公開され、fallbackは非公開になる', async () => {
        const { container } = render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    authorDisplayName: 'Alice',
                    authorPicture: 'https://example.com/alice.png',
                }),
                mode: 'quote',
                onClear: vi.fn(),
            },
        });

        const fallback = container.querySelector('.profile-avatar-fallback');
        expect(fallback?.getAttribute('role')).toBeNull();
        expect(fallback?.getAttribute('aria-label')).toBeNull();
    });

    it('通知ON状態ではsolid bellを表示し、クリックで反転値を返す', async () => {
        const onToggleQuoteNotification = vi.fn();
        const { container } = render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    quoteNotificationEnabled: true,
                }),
                mode: 'quote',
                quoteNotificationEnabled: true,
                onToggleQuoteNotification,
                onClear: vi.fn(),
            },
        });

        expect(container.querySelector('.bell-solid-icon')).toBeTruthy();
        expect(container.querySelector('.bell-regular-icon')).toBeNull();

        await fireEvent.click(screen.getByRole('button', { name: '引用先への通知をオフ' }));

        expect(onToggleQuoteNotification).toHaveBeenCalledWith(false);
    });

    it('reply では通知ボタンを表示しない', () => {
        const { container } = render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    mode: 'reply',
                    quoteNotificationEnabled: false,
                }),
                mode: 'reply',
                onClear: vi.fn(),
            },
        });

        expect(container.querySelector('.quote-notification-button')).toBeNull();
    });

    it('reply の継承通知先は名前を含むベル型トグル全体を押せる', async () => {
        const onToggleReplyNotification = vi.fn();
        const recipient = '66'.repeat(32);
        const { container } = render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    mode: 'reply',
                    replyNotificationRecipients: [{
                        pubkey: recipient,
                        displayName: 'Bob',
                        picture: 'https://example.com/bob.png',
                        enabled: false,
                    }],
                }),
                mode: 'reply',
                onToggleReplyNotification,
                onClear: vi.fn(),
            },
        });

        expect(container.querySelector('.reply-notification-recipients')).toBeTruthy();
        const button = screen.getByRole('button', { name: 'Bob: リプライ通知をオン' });
        expect(button.classList.contains('reply-notification-recipient')).toBe(true);
        expect(button.textContent).toContain('Bob');
        const children = Array.from(button.children);
        expect(children[0].classList).toContain('reply-quote-profile-avatar');
        expect(children[1].classList).toContain('reply-notification-recipient-name');
        expect(children[2].classList).toContain('reply-notification-icon');
        expect(button.querySelector('img')?.getAttribute('src')).toBe(
            'https://example.com/bob.png?profile=true',
        );
        expect(button.querySelector('img')?.getAttribute('alt')).toBe('');
        await fireEvent.click(button);
        expect(onToggleReplyNotification).toHaveBeenCalledWith(recipient, true);
    });

    it('button 押下前に focus 移動を抑止し、キーボード表示中の activeElement を維持する', () => {
        const editor = document.createElement('textarea');
        document.body.append(editor);
        editor.focus();

        render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    referencedEvent: createReferencedEvent('hello'),
                }),
                mode: 'quote',
                onClear: vi.fn(),
            },
        });

        const button = screen.getByRole('button', { name: '展開する' });
        const event = new MouseEvent('mousedown', { bubbles: true, cancelable: true });

        expect(button.dispatchEvent(event)).toBe(false);
        expect(event.defaultPrevented).toBe(true);
        expect(document.activeElement).toBe(editor);
    });
});

import { finalizeEvent, generateSecretKey, getPublicKey } from 'nostr-tools';
import { formatShortNpub } from '../../lib/utils/nostrUtils';
import { signedZapReceipt, ZAP_SERVICE_PUBKEY, zapServiceKey } from './fixtures/zapReceiptFixture';

describe('ReplyQuotePreview kind 9735 zap receipts', () => {
    it.each(['reply', 'quote'] as const)('displays zap sender, expands even with empty comment, and shows zap metadata in %s mode', async (mode) => {
        const senderKey = generateSecretKey();
        const senderPubkey = getPublicKey(senderKey);
        const recipientPubkey = 'b'.repeat(64);
        const zapEvent = {
            ...signedZapReceipt({
                senderKey,
                recipient: recipientPubkey,
                targetEventId: null,
                amountSats: 21,
                comment: '',
            }),
        };
        const untrustedEvent = finalizeEvent({
            kind: 9735,
            created_at: zapEvent.created_at,
            content: 'UNTRUSTED RECEIPT CONTENT',
            tags: zapEvent.tags,
        }, zapServiceKey) as NostrEvent;

        const { container } = render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    mode,
                    eventId: untrustedEvent.id,
                    authorPubkey: ZAP_SERVICE_PUBKEY,
                    authorDisplayName: null,
                    referencedEvent: untrustedEvent,
                }),
                mode,
                zapRecipientName: 'Recipient Bob',
                zapSignerStatus: 'mismatch',
                onClear: vi.fn(),
            },
        });

        expect(container.querySelector('.author-name')?.textContent).toBe(formatShortNpub(senderPubkey));
        expect(container.textContent).not.toContain(formatShortNpub(ZAP_SERVICE_PUBKEY));

        const expand = screen.getByRole('button', { name: '展開する' });
        expect(expand.hasAttribute('disabled')).toBe(false);
        await fireEvent.click(expand);

        expect(screen.getByText('21 sats')).toBeTruthy();
        expect(screen.getByText('→ Recipient Bob')).toBeTruthy();
        expect(screen.getByText('zap.receipt.unverified')).toBeTruthy();
        expect(screen.getByText('zap.receipt.profileZap')).toBeTruthy();
        expect(container.textContent).not.toContain('UNTRUSTED RECEIPT CONTENT');
    });

    it('falls back to recipient short npub and displays verified comment', async () => {
        const senderKey = generateSecretKey();
        const senderPubkey = getPublicKey(senderKey);
        const recipientPubkey = 'c'.repeat(64);
        const receiptEvent = signedZapReceipt({
            senderKey,
            recipient: recipientPubkey,
            amountSats: 50,
            comment: 'Great quote!',
        });

        render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    mode: 'quote',
                    eventId: receiptEvent.id,
                    authorPubkey: senderPubkey,
                    authorDisplayName: 'Alice Sender',
                    referencedEvent: receiptEvent,
                }),
                mode: 'quote',
                zapRecipientName: null,
                zapSignerStatus: 'verified',
                onClear: vi.fn(),
            },
        });

        expect(screen.getByText('Alice Sender')).toBeTruthy();
        await fireEvent.click(screen.getByRole('button', { name: '展開する' }));
        expect(screen.getByText('50 sats')).toBeTruthy();
        expect(screen.getByText(`→ ${formatShortNpub(recipientPubkey)}`)).toBeTruthy();
        expect(screen.getByText('Great quote!')).toBeTruthy();
        expect(screen.queryByText('zap.receipt.unverified')).toBeNull();
    });

    it('hides LNURL signer identity and content for invalid kind 9735 receipts', async () => {
        const invalidEvent = finalizeEvent({
            kind: 9735,
            created_at: 1_700_000_000,
            content: 'UNTRUSTED INVALID CONTENT',
            tags: [['p', 'd'.repeat(64)], ['description', '{invalid']],
        }, zapServiceKey) as NostrEvent;

        const { container } = render(ReplyQuotePreview, {
            props: {
                reference: createReference({
                    mode: 'quote',
                    eventId: invalidEvent.id,
                    authorPubkey: ZAP_SERVICE_PUBKEY,
                    authorDisplayName: null,
                    authorPicture: null,
                    referencedEvent: invalidEvent,
                }),
                mode: 'quote',
                onClear: vi.fn(),
            },
        });

        expect(container.textContent).not.toContain(formatShortNpub(ZAP_SERVICE_PUBKEY));
        await fireEvent.click(screen.getByRole('button', { name: '展開する' }));
        expect(screen.getByRole('status').textContent).toBe('zap.receipt.invalid');
        expect(container.textContent).not.toContain('UNTRUSTED INVALID CONTENT');
    });
});
