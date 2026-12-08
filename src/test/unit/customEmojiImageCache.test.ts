import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
    cacheCustomEmojiImages,
    CUSTOM_EMOJI_CACHE_BATCH_SIZE,
    CUSTOM_EMOJI_CACHE_URL_LIMIT,
} from '../../lib/customEmoji';
import {
    configureAppRuntimeEnvironment,
    getAppRuntimeEnvironment,
} from '../../lib/appRuntimeEnvironment';

type CacheMessage = { action: string; urls: string[] };

const originalServiceWorkerDescriptor = Object.getOwnPropertyDescriptor(
    navigator,
    'serviceWorker',
);
const previousEnvironment = getAppRuntimeEnvironment();

function emojiUrls(count: number, prefix = 'emoji'): string[] {
    return Array.from(
        { length: count },
        (_, index) => `https://example.com/${prefix}-${index}.webp`,
    );
}

function installController(
    postMessage: (message: CacheMessage) => void = () => {},
) {
    const controller = { postMessage: vi.fn(postMessage) };
    Object.defineProperty(navigator, 'serviceWorker', {
        value: { controller },
        configurable: true,
        writable: true,
    });
    return controller;
}

function postedMessages(controller: ReturnType<typeof installController>): CacheMessage[] {
    return controller.postMessage.mock.calls.map(([message]) => message as CacheMessage);
}

beforeEach(() => {
    vi.useFakeTimers();
    configureAppRuntimeEnvironment({ serviceWorkerEnabled: true });
});

afterEach(() => {
    vi.useRealTimers();
    configureAppRuntimeEnvironment(previousEnvironment);
    if (originalServiceWorkerDescriptor) {
        Object.defineProperty(navigator, 'serviceWorker', originalServiceWorkerDescriptor);
    } else {
        Reflect.deleteProperty(navigator, 'serviceWorker');
    }
});

describe('cacheCustomEmojiImages', () => {
    it('does not send messages synchronously from the caller (image load handlers stay cheap)', () => {
        const controller = installController();

        cacheCustomEmojiImages(['https://example.com/a.webp']);

        expect(controller.postMessage).not.toHaveBeenCalled();
        vi.runAllTimers();
        expect(postedMessages(controller)).toEqual([
            { action: 'cacheCustomEmojiImages', urls: ['https://example.com/a.webp'] },
        ]);
    });

    it(`splits a large request into batches of at most ${CUSTOM_EMOJI_CACHE_BATCH_SIZE} urls without losing any url`, () => {
        const controller = installController();
        const urls = emojiUrls(50);

        cacheCustomEmojiImages(urls);
        vi.runAllTimers();

        const messages = postedMessages(controller);
        expect(messages).toHaveLength(Math.ceil(50 / CUSTOM_EMOJI_CACHE_BATCH_SIZE));
        for (const message of messages) {
            expect(message.action).toBe('cacheCustomEmojiImages');
            expect(message.urls.length).toBeGreaterThan(0);
            expect(message.urls.length).toBeLessThanOrEqual(CUSTOM_EMOJI_CACHE_BATCH_SIZE);
        }
        expect(messages.flatMap((message) => message.urls)).toEqual(urls);
    });

    it('drops duplicate, invalid and empty urls and does nothing for an empty list', () => {
        const controller = installController();

        cacheCustomEmojiImages([]);
        cacheCustomEmojiImages(['', 'notaurl', 'javascript:alert(1)']);
        vi.runAllTimers();
        expect(controller.postMessage).not.toHaveBeenCalled();

        cacheCustomEmojiImages([
            'https://example.com/a.webp',
            'https://example.com/a.webp',
            'notaurl',
            'https://example.com/b.webp',
        ]);
        vi.runAllTimers();

        expect(postedMessages(controller).flatMap((message) => message.urls)).toEqual([
            'https://example.com/a.webp',
            'https://example.com/b.webp',
        ]);
    });

    it(`caps one request at ${CUSTOM_EMOJI_CACHE_URL_LIMIT} unique urls`, () => {
        const controller = installController();

        cacheCustomEmojiImages(emojiUrls(CUSTOM_EMOJI_CACHE_URL_LIMIT + 20));
        vi.runAllTimers();

        const sentUrls = postedMessages(controller).flatMap((message) => message.urls);
        expect(sentUrls).toHaveLength(CUSTOM_EMOJI_CACHE_URL_LIMIT);
        expect(new Set(sentUrls).size).toBe(CUSTOM_EMOJI_CACHE_URL_LIMIT);
    });

    it('is a no-op when the service worker runtime is disabled', () => {
        const controller = installController();
        configureAppRuntimeEnvironment({ serviceWorkerEnabled: false });

        cacheCustomEmojiImages(emojiUrls(3));
        vi.runAllTimers();

        expect(controller.postMessage).not.toHaveBeenCalled();
    });

    it('is a no-op when there is no controlling service worker', () => {
        Object.defineProperty(navigator, 'serviceWorker', {
            value: { controller: null },
            configurable: true,
            writable: true,
        });

        expect(() => {
            cacheCustomEmojiImages(emojiUrls(3));
            vi.runAllTimers();
        }).not.toThrow();
    });

    it('keeps sending the remaining batches when one postMessage throws', () => {
        let callCount = 0;
        const controller = installController(() => {
            callCount++;
            if (callCount === 1) {
                throw new Error('DataCloneError');
            }
        });

        expect(() => {
            cacheCustomEmojiImages(emojiUrls(CUSTOM_EMOJI_CACHE_BATCH_SIZE * 2 + 1));
            vi.runAllTimers();
        }).not.toThrow();

        expect(controller.postMessage).toHaveBeenCalledTimes(3);
    });

    it('stops quietly when the controller disappears between batches', () => {
        const controller = installController(() => {
            Object.defineProperty(navigator, 'serviceWorker', {
                value: { controller: null },
                configurable: true,
                writable: true,
            });
        });

        expect(() => {
            cacheCustomEmojiImages(emojiUrls(CUSTOM_EMOJI_CACHE_BATCH_SIZE * 2));
            vi.runAllTimers();
        }).not.toThrow();

        expect(controller.postMessage).toHaveBeenCalledTimes(1);
    });

    it('delivers every url when many single-url requests arrive in a burst (picker image onload)', () => {
        const controller = installController();
        const urls = emojiUrls(50, 'onload');

        for (const url of urls) {
            cacheCustomEmojiImages([url]);
        }
        vi.runAllTimers();

        const sentUrls = postedMessages(controller).flatMap((message) => message.urls);
        expect([...sentUrls].sort()).toEqual([...urls].sort());
        for (const message of postedMessages(controller)) {
            expect(message.urls.length).toBeLessThanOrEqual(CUSTOM_EMOJI_CACHE_BATCH_SIZE);
        }
    });

    // Issue #666 の最適化目標（Step 2 で実装）: 1 URL ずつの連続呼び出しを
    // CUSTOM_EMOJI_CACHE_BATCH_SIZE 単位に集約し、50 件で postMessage 3 回にする。
    it('coalesces 50 single-url requests into ceil(50 / CUSTOM_EMOJI_CACHE_BATCH_SIZE) service worker messages', () => {
        const controller = installController();
        const urls = emojiUrls(50, 'coalesce');

        for (const url of urls) {
            cacheCustomEmojiImages([url]);
        }
        vi.runAllTimers();

        const messages = postedMessages(controller);
        expect(messages).toHaveLength(Math.ceil(50 / CUSTOM_EMOJI_CACHE_BATCH_SIZE));
        for (const message of messages) {
            expect(message.action).toBe('cacheCustomEmojiImages');
            expect(message.urls.length).toBeGreaterThan(0);
            expect(message.urls.length).toBeLessThanOrEqual(CUSTOM_EMOJI_CACHE_BATCH_SIZE);
        }
        expect(messages.flatMap((message) => message.urls)).toEqual(urls);
    });

    it('coalesces staggered single-url image loads within the batching window into ceil(50 / CUSTOM_EMOJI_CACHE_BATCH_SIZE) messages', () => {
        const controller = installController();
        const urls = emojiUrls(50, 'staggered');

        urls.forEach((url, index) => {
            setTimeout(() => {
                cacheCustomEmojiImages([url]);
            }, Math.floor(index / 5) * 5);
        });
        vi.runAllTimers();

        const messages = postedMessages(controller);
        expect(messages).toHaveLength(Math.ceil(50 / CUSTOM_EMOJI_CACHE_BATCH_SIZE));
        for (const message of messages) {
            expect(message.urls.length).toBeLessThanOrEqual(CUSTOM_EMOJI_CACHE_BATCH_SIZE);
        }
        expect(messages.flatMap((message) => message.urls)).toEqual(urls);
    });

    it('deduplicates pending urls queued across separate calls before flushing', () => {
        const controller = installController();

        cacheCustomEmojiImages(['https://example.com/dup-1.webp']);
        cacheCustomEmojiImages(['https://example.com/dup-1.webp']);
        cacheCustomEmojiImages(['https://example.com/dup-2.webp']);
        cacheCustomEmojiImages(['https://example.com/dup-1.webp']);
        vi.runAllTimers();

        expect(postedMessages(controller)).toEqual([
            {
                action: 'cacheCustomEmojiImages',
                urls: [
                    'https://example.com/dup-1.webp',
                    'https://example.com/dup-2.webp',
                ],
            },
        ]);
    });

    it('drops the pending queue when the controller is gone at flush time and starts fresh afterwards', () => {
        installController();
        cacheCustomEmojiImages(['https://example.com/stale.webp']);
        Object.defineProperty(navigator, 'serviceWorker', {
            value: { controller: null },
            configurable: true,
            writable: true,
        });
        vi.runAllTimers();

        const controller = installController();
        cacheCustomEmojiImages(['https://example.com/fresh.webp']);
        vi.runAllTimers();

        expect(postedMessages(controller)).toEqual([
            { action: 'cacheCustomEmojiImages', urls: ['https://example.com/fresh.webp'] },
        ]);
    });
});
