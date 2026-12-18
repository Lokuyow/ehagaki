import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { readable } from 'svelte/store';
import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest';

const pickerMocks = vi.hoisted(() => ({
    cacheCustomEmojiImages: vi.fn(),
    fetchCustomEmojiList: vi.fn(),
    readCachedCustomEmojiItems: vi.fn(),
    writeCachedCustomEmojiItems: vi.fn(),
}));

vi.mock('../../lib/customEmoji', async (importOriginal) => ({
    ...await importOriginal<typeof import('../../lib/customEmoji')>(),
    cacheCustomEmojiImages: pickerMocks.cacheCustomEmojiImages,
    fetchCustomEmojiList: pickerMocks.fetchCustomEmojiList,
    readCachedCustomEmojiItems: pickerMocks.readCachedCustomEmojiItems,
    writeCachedCustomEmojiItems: pickerMocks.writeCachedCustomEmojiItems,
}));

vi.mock('svelte-i18n', () => ({
    _: readable((key: string) => key),
}));

import CustomEmojiPicker from '../../components/CustomEmojiPicker.svelte';
import type { CustomEmojiUsageItem } from '../../lib/customEmojiUsage';
import { CUSTOM_EMOJI_PICKER_MIN_HEIGHT } from '../../lib/customEmoji';
import { customEmojiStore } from '../../stores/customEmojiStore.svelte';

const cachedEmoji = {
    shortcode: 'inukoukaijidai',
    shortcodeLower: 'inukoukaijidai',
    src: 'https://images.kinoko.pw/drive/b18ca0e4-6c64-48ab-b766-e83070f119ba.webp',
    identityKey: 'inukoukaijidai\u0000https://images.kinoko.pw/drive/b18ca0e4-6c64-48ab-b766-e83070f119ba.webp',
    setAddress: null,
    sortIndex: 0,
    sourceType: 'kind10030',
    sourceAddress: null,
};

const freshEmoji = (shortcode: string) => ({
    ...cachedEmoji,
    shortcode,
    shortcodeLower: shortcode,
    src: `https://example.com/${shortcode}.webp`,
    identityKey: `${shortcode}\u0000https://example.com/${shortcode}.webp`,
});

const originalScrollTo = HTMLElement.prototype.scrollTo;
const originalScrollIntoView = Element.prototype.scrollIntoView;

function installAnimationFrameHarness() {
    const callbacks = new Map<number, FrameRequestCallback>();
    let nextId = 1;

    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
        const id = nextId++;
        callbacks.set(id, callback);
        return id;
    });
    vi.stubGlobal('cancelAnimationFrame', (id: number) => {
        callbacks.delete(id);
    });

    return {
        get pendingCount() {
            return callbacks.size;
        },
        flush(): void {
            const pending = [...callbacks.values()];
            callbacks.clear();
            for (const callback of pending) {
                callback(0);
            }
        },
    };
}

beforeEach(() => {
    window.localStorage.clear();
    customEmojiStore.reset();
    pickerMocks.readCachedCustomEmojiItems.mockResolvedValue([cachedEmoji]);
    pickerMocks.fetchCustomEmojiList.mockResolvedValue([cachedEmoji]);
    pickerMocks.writeCachedCustomEmojiItems.mockResolvedValue(undefined);
    vi.stubGlobal('ResizeObserver', class {
        observe(): void {}
        unobserve(): void {}
        disconnect(): void {}
    });
    Object.defineProperty(HTMLElement.prototype, 'scrollTo', {
        configurable: true,
        value: vi.fn(),
    });
    Object.defineProperty(Element.prototype, 'scrollIntoView', {
        configurable: true,
        value: vi.fn(),
    });
});

afterEach(() => {
    if (originalScrollTo) {
        Object.defineProperty(HTMLElement.prototype, 'scrollTo', {
            configurable: true,
            value: originalScrollTo,
        });
    } else {
        Reflect.deleteProperty(HTMLElement.prototype, 'scrollTo');
    }
    if (originalScrollIntoView) {
        Object.defineProperty(Element.prototype, 'scrollIntoView', {
            configurable: true,
            value: originalScrollIntoView,
        });
    } else {
        Reflect.deleteProperty(Element.prototype, 'scrollIntoView');
    }
    vi.unstubAllGlobals();
    vi.clearAllMocks();
});

describe('CustomEmojiPicker resize handle', () => {
    it('makes the resize handle focusable with keyboard accessible semantics', () => {
        render(CustomEmojiPicker, {
            props: {
                open: true,
                rxNostr: {} as never,
                pubkey: 'pubkey',
            },
        });

        const handle = screen.getByRole('separator', { name: 'customEmoji.resize' });
        expect(handle.getAttribute('tabindex')).toBe('0');
        expect(handle.getAttribute('aria-valuemin')).toBe(String(CUSTOM_EMOJI_PICKER_MIN_HEIGHT));
        expect(handle.getAttribute('aria-valuenow')).toBeTruthy();
        expect(handle.getAttribute('aria-valuemax')).toBeTruthy();

        handle.focus();
        expect(document.activeElement).toBe(handle);
    });

    it('changes the picker height with ArrowUp and ArrowDown and saves it to storage', async () => {
        render(CustomEmojiPicker, {
            props: {
                open: true,
                rxNostr: {} as never,
                pubkey: 'pubkey',
            },
        });

        const handle = screen.getByRole('separator', { name: 'customEmoji.resize' });
        const initialHeight = Number(handle.getAttribute('aria-valuenow'));

        const upEvent = new KeyboardEvent('keydown', {
            key: 'ArrowUp',
            bubbles: true,
            cancelable: true,
        });
        handle.dispatchEvent(upEvent);
        expect(upEvent.defaultPrevented).toBe(true);

        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight + 24));
        });
        expect(window.localStorage.getItem('customEmojiPickerHeight')).toBe(String(initialHeight + 24));

        const downEvent = new KeyboardEvent('keydown', {
            key: 'ArrowDown',
            bubbles: true,
            cancelable: true,
        });
        handle.dispatchEvent(downEvent);
        expect(downEvent.defaultPrevented).toBe(true);

        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight));
        });
        expect(window.localStorage.getItem('customEmojiPickerHeight')).toBe(String(initialHeight));
    });

    it('does not reduce the picker below the minimum height with ArrowDown', async () => {
        window.localStorage.setItem('customEmojiPickerHeight', String(CUSTOM_EMOJI_PICKER_MIN_HEIGHT));

        render(CustomEmojiPicker, {
            props: {
                open: true,
                rxNostr: {} as never,
                pubkey: 'pubkey',
            },
        });

        const handle = screen.getByRole('separator', { name: 'customEmoji.resize' });

        handle.dispatchEvent(new KeyboardEvent('keydown', {
            key: 'ArrowDown',
            bubbles: true,
            cancelable: true,
        }));

        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe(String(CUSTOM_EMOJI_PICKER_MIN_HEIGHT));
        });
        expect(window.localStorage.getItem('customEmojiPickerHeight')).toBe(String(CUSTOM_EMOJI_PICKER_MIN_HEIGHT));
    });

    it('does not exceed maxHeight when resized with the keyboard', async () => {
        render(CustomEmojiPicker, {
            props: {
                open: true,
                maxHeight: 200,
                rxNostr: {} as never,
                pubkey: 'pubkey',
            },
        });

        const handle = screen.getByRole('separator', { name: 'customEmoji.resize' });
        handle.dispatchEvent(new KeyboardEvent('keydown', {
            key: 'ArrowUp',
            bubbles: true,
            cancelable: true,
        }));

        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe('200');
        });
        expect(handle.getAttribute('aria-valuemax')).toBe('200');
        expect(window.localStorage.getItem('customEmojiPickerHeight')).toBe('200');
    });

    it('ignores unrelated keys and keeps the current height unchanged', async () => {
        render(CustomEmojiPicker, {
            props: {
                open: true,
                rxNostr: {} as never,
                pubkey: 'pubkey',
            },
        });

        const handle = screen.getByRole('separator', { name: 'customEmoji.resize' });
        const initialHeight = Number(handle.getAttribute('aria-valuenow'));
        const event = new KeyboardEvent('keydown', {
            key: 'Enter',
            bubbles: true,
            cancelable: true,
        });
        handle.dispatchEvent(event);

        expect(event.defaultPrevented).toBe(false);
        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight));
        });
        expect(window.localStorage.getItem('customEmojiPickerHeight')).toBeNull();
    });

    it('keeps pointer resizing working through the shared height update path', async () => {
        render(CustomEmojiPicker, {
            props: {
                open: true,
                rxNostr: {} as never,
                pubkey: 'pubkey',
            },
        });

        const handle = screen.getByRole('separator', { name: 'customEmoji.resize' });
        const initialHeight = Number(handle.getAttribute('aria-valuenow'));

        const pointerDownEvent = new Event('pointerdown', {
            bubbles: true,
            cancelable: true,
        }) as Event & { clientY: number };
        Object.defineProperty(pointerDownEvent, 'clientY', { value: 300 });
        handle.dispatchEvent(pointerDownEvent);

        const pointerMoveEvent = new Event('pointermove', {
            bubbles: true,
            cancelable: true,
        }) as Event & { clientY: number };
        Object.defineProperty(pointerMoveEvent, 'clientY', { value: 260 });
        window.dispatchEvent(pointerMoveEvent);
        window.dispatchEvent(new Event('pointerup', {
            bubbles: true,
            cancelable: true,
        }));

        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight + 40));
        });
        expect(window.localStorage.getItem('customEmojiPickerHeight')).toBe(String(initialHeight + 40));
    });
});

function dispatchPointer(target: EventTarget, type: string, clientY = 0): void {
    const event = new Event(type, {
        bubbles: true,
        cancelable: true,
    }) as Event & { clientY: number };
    Object.defineProperty(event, 'clientY', { value: clientY });
    target.dispatchEvent(event);
}

function renderOpenPicker(props: Record<string, unknown> = {}) {
    const result = render(CustomEmojiPicker, {
        props: {
            open: true,
            rxNostr: {} as never,
            pubkey: 'pubkey',
            ...props,
        },
    });
    const handle = screen.getByRole('separator', { name: 'customEmoji.resize' });
    return { ...result, handle };
}

const PICKER_HEIGHT_KEY = 'customEmojiPickerHeight';

describe('CustomEmojiPicker pointer resize edge cases', () => {
    it('follows the latest pointer position during a multi-step drag and persists the final height on pointerup', async () => {
        const { handle } = renderOpenPicker();
        const initialHeight = Number(handle.getAttribute('aria-valuenow'));

        dispatchPointer(handle, 'pointerdown', 400);
        for (let step = 1; step <= 50; step++) {
            dispatchPointer(window, 'pointermove', 400 - step);
        }

        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight + 50));
        });
        expect(handle.closest('.custom-emoji-picker')?.getAttribute('data-resizing')).toBe('true');

        dispatchPointer(window, 'pointerup', 350);

        await vi.waitFor(() => {
            expect(handle.closest('.custom-emoji-picker')?.getAttribute('data-resizing')).toBe('false');
        });
        expect(window.localStorage.getItem(PICKER_HEIGHT_KEY)).toBe(String(initialHeight + 50));
    });

    it('clamps a drag past the minimum and maximum heights and persists the clamped value', async () => {
        const { handle } = renderOpenPicker({ maxHeight: 300 });

        dispatchPointer(handle, 'pointerdown', 400);
        dispatchPointer(window, 'pointermove', 2000);
        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe(String(CUSTOM_EMOJI_PICKER_MIN_HEIGHT));
        });

        dispatchPointer(window, 'pointermove', -2000);
        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe('300');
        });

        dispatchPointer(window, 'pointerup', -2000);
        expect(window.localStorage.getItem(PICKER_HEIGHT_KEY)).toBe('300');
    });

    it('ends the drag on pointercancel, keeps the last height and ignores later moves', async () => {
        const { handle } = renderOpenPicker();
        const initialHeight = Number(handle.getAttribute('aria-valuenow'));

        dispatchPointer(handle, 'pointerdown', 300);
        dispatchPointer(window, 'pointermove', 270);
        dispatchPointer(window, 'pointercancel', 270);

        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight + 30));
        });
        expect(window.localStorage.getItem(PICKER_HEIGHT_KEY)).toBe(String(initialHeight + 30));

        dispatchPointer(window, 'pointermove', 100);
        await Promise.resolve();
        expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight + 30));
        expect(window.localStorage.getItem(PICKER_HEIGHT_KEY)).toBe(String(initialHeight + 30));
    });

    it('does not change or persist the height for pointer moves after pointerup', async () => {
        const { handle } = renderOpenPicker();
        const initialHeight = Number(handle.getAttribute('aria-valuenow'));

        dispatchPointer(handle, 'pointerdown', 300);
        dispatchPointer(window, 'pointermove', 290);
        dispatchPointer(window, 'pointerup', 290);
        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight + 10));
        });

        const setItem = vi.spyOn(Storage.prototype, 'setItem');
        dispatchPointer(window, 'pointermove', 100);
        await Promise.resolve();

        expect(setItem).not.toHaveBeenCalledWith(PICKER_HEIGHT_KEY, expect.anything());
        expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight + 10));
        setItem.mockRestore();
    });

    it('releases window pointer listeners when unmounted in the middle of a drag', async () => {
        const { handle, unmount } = renderOpenPicker();
        const initialHeight = Number(handle.getAttribute('aria-valuenow'));

        dispatchPointer(handle, 'pointerdown', 300);
        dispatchPointer(window, 'pointermove', 280);
        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight + 20));
        });

        const removeEventListener = vi.spyOn(window, 'removeEventListener');
        unmount();

        const removedTypes = removeEventListener.mock.calls.map(([type]) => type);
        expect(removedTypes).toEqual(expect.arrayContaining(['pointermove', 'pointerup', 'pointercancel']));
        removeEventListener.mockRestore();
        // 閉じられた時点で表示していた高さは保存され、次に開いた時に復元される
        expect(window.localStorage.getItem(PICKER_HEIGHT_KEY)).toBe(String(initialHeight + 20));

        const setItem = vi.spyOn(Storage.prototype, 'setItem');
        dispatchPointer(window, 'pointermove', 100);
        dispatchPointer(window, 'pointerup', 100);

        expect(setItem).not.toHaveBeenCalledWith(PICKER_HEIGHT_KEY, expect.anything());
        setItem.mockRestore();
    });

    it('does not stack listeners when a new drag starts before the previous one received pointerup', async () => {
        const { handle } = renderOpenPicker();
        const initialHeight = Number(handle.getAttribute('aria-valuenow'));
        const activeMoveListeners = new Set<EventListenerOrEventListenerObject>();
        const originalAdd = window.addEventListener.bind(window);
        const originalRemove = window.removeEventListener.bind(window);
        const addEventListener = vi.spyOn(window, 'addEventListener')
            .mockImplementation(((type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions) => {
                if (type === 'pointermove') activeMoveListeners.add(listener);
                originalAdd(type, listener, options);
            }) as typeof window.addEventListener);
        const removeEventListener = vi.spyOn(window, 'removeEventListener')
            .mockImplementation(((type: string, listener: EventListenerOrEventListenerObject, options?: boolean | EventListenerOptions) => {
                if (type === 'pointermove') activeMoveListeners.delete(listener);
                originalRemove(type, listener, options);
            }) as typeof window.removeEventListener);
        onTestFinished(() => {
            addEventListener.mockRestore();
            removeEventListener.mockRestore();
        });

        dispatchPointer(handle, 'pointerdown', 300);
        dispatchPointer(window, 'pointermove', 290);
        // pointerup を取りこぼしたまま次のドラッグが始まるケース
        dispatchPointer(handle, 'pointerdown', 500);
        expect(activeMoveListeners.size).toBe(1);
        // 取りこぼした前回のドラッグ結果は次のドラッグ開始時に保存される
        expect(window.localStorage.getItem(PICKER_HEIGHT_KEY)).toBe(String(initialHeight + 10));
        dispatchPointer(window, 'pointermove', 480);

        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight + 10 + 20));
        });

        dispatchPointer(window, 'pointerup', 480);
        await vi.waitFor(() => {
            expect(handle.closest('.custom-emoji-picker')?.getAttribute('data-resizing')).toBe('false');
        });
        expect(activeMoveListeners.size).toBe(0);

        dispatchPointer(window, 'pointermove', 100);
        await Promise.resolve();

        expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight + 30));
        expect(window.localStorage.getItem(PICKER_HEIGHT_KEY)).toBe(String(initialHeight + 30));
    });

    it('starts a drag from the current height after a keyboard resize', async () => {
        const { handle } = renderOpenPicker();
        const initialHeight = Number(handle.getAttribute('aria-valuenow'));

        await fireEvent.keyDown(handle, { key: 'ArrowUp' });
        expect(window.localStorage.getItem(PICKER_HEIGHT_KEY)).toBe(String(initialHeight + 24));

        dispatchPointer(handle, 'pointerdown', 300);
        dispatchPointer(window, 'pointermove', 290);
        dispatchPointer(window, 'pointerup', 290);

        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight + 34));
        });
        expect(window.localStorage.getItem(PICKER_HEIGHT_KEY)).toBe(String(initialHeight + 34));
    });
});

describe('CustomEmojiPicker image cache', () => {
    it('does not request service worker caching for host-provided emoji items', async () => {
        render(CustomEmojiPicker, {
            props: {
                open: true,
                rxNostr: {} as never,
                pubkey: 'pubkey',
                hostCustomEmojiItems: [freshEmoji('hostonly')] as never,
            },
        });

        const image = await screen.findByAltText(':hostonly:');
        pickerMocks.cacheCustomEmojiImages.mockClear();
        await fireEvent.load(image);

        expect(pickerMocks.cacheCustomEmojiImages).not.toHaveBeenCalled();
    });

    it('requests each distinct loaded image once with a single-url array', async () => {
        pickerMocks.readCachedCustomEmojiItems.mockResolvedValue([
            freshEmoji('alpha'),
            freshEmoji('beta'),
        ]);
        pickerMocks.fetchCustomEmojiList.mockResolvedValue([
            freshEmoji('alpha'),
            freshEmoji('beta'),
        ]);
        render(CustomEmojiPicker, {
            props: {
                open: true,
                rxNostr: {} as never,
                pubkey: 'pubkey',
            },
        });

        const alpha = await screen.findByAltText(':alpha:');
        const beta = await screen.findByAltText(':beta:');
        pickerMocks.cacheCustomEmojiImages.mockClear();
        await fireEvent.load(alpha);
        await fireEvent.load(beta);
        await fireEvent.load(alpha);

        expect(pickerMocks.cacheCustomEmojiImages.mock.calls).toEqual([
            [['https://example.com/alpha.webp']],
            [['https://example.com/beta.webp']],
        ]);
    });

    it('requests on-demand caching after an emoji image is displayed and deduplicates repeated load events', async () => {
        render(CustomEmojiPicker, {
            props: {
                open: true,
                rxNostr: {} as never,
                pubkey: 'pubkey',
            },
        });

        const image = await screen.findByAltText(':inukoukaijidai:');
        pickerMocks.cacheCustomEmojiImages.mockClear();
        await fireEvent.load(image);
        await fireEvent.load(image);

        expect(pickerMocks.cacheCustomEmojiImages).toHaveBeenCalledTimes(1);
        expect(pickerMocks.cacheCustomEmojiImages).toHaveBeenCalledWith([
            'https://images.kinoko.pw/drive/b18ca0e4-6c64-48ab-b766-e83070f119ba.webp',
        ]);
    });

    it('does not reset the viewport when the loaded emoji list changes', async () => {
        let resolveFetch!: (items: Array<typeof cachedEmoji>) => void;
        pickerMocks.fetchCustomEmojiList.mockReturnValue(
            new Promise((resolve) => {
                resolveFetch = resolve;
            }),
        );

        render(CustomEmojiPicker, {
            props: {
                open: true,
                rxNostr: {} as never,
                pubkey: 'pubkey',
            },
        });

        await screen.findByAltText(':inukoukaijidai:');
        const scrollViewport = document.querySelector<HTMLElement>(
            '.custom-emoji-scroll-viewport',
        )!;
        scrollViewport.scrollTop = 120;
        await fireEvent.scroll(scrollViewport);
        (HTMLElement.prototype.scrollTo as ReturnType<typeof vi.fn>).mockClear();

        resolveFetch([cachedEmoji, freshEmoji('fresh')]);
        await vi.waitFor(() => {
            expect(screen.getByAltText(':fresh:')).toBeTruthy();
        });

        expect(scrollViewport.scrollTop).toBe(120);
        expect(HTMLElement.prototype.scrollTo).not.toHaveBeenCalledWith({ top: 0 });
    });

    it('keeps cached picker content rendered while the first relay result replaces it', async () => {
        const animationFrames = installAnimationFrameHarness();
        let resolveFetch!: (items: Array<typeof cachedEmoji>) => void;
        pickerMocks.fetchCustomEmojiList.mockReturnValue(
            new Promise((resolve) => {
                resolveFetch = resolve;
            }),
        );

        await customEmojiStore.prefetchCache({ pubkey: 'pubkey' });
        expect(customEmojiStore.items).toEqual([cachedEmoji]);

        render(CustomEmojiPicker, {
            props: {
                open: true,
                rxNostr: {} as never,
                pubkey: 'pubkey',
            },
        });

        await vi.waitFor(() => {
            expect(animationFrames.pendingCount).toBeGreaterThan(0);
        });
        animationFrames.flush();

        await screen.findByAltText(':inukoukaijidai:');
        const viewport = document.querySelector<HTMLElement>(
            '.custom-emoji-scroll-viewport',
        )!;
        viewport.scrollTop = 120;
        await fireEvent.scroll(viewport);
        (HTMLElement.prototype.scrollTo as ReturnType<typeof vi.fn>).mockClear();
        (Element.prototype.scrollIntoView as ReturnType<typeof vi.fn>).mockClear();

        resolveFetch([cachedEmoji, freshEmoji('fresh')]);

        await vi.waitFor(() => {
            expect(customEmojiStore.items).toHaveLength(2);
        });

        expect(document.querySelector('.custom-emoji-loading')).toBeNull();
        expect(document.querySelector('.custom-emoji-scroll-viewport')).toBe(viewport);
        expect(viewport.scrollTop).toBe(120);
        expect(HTMLElement.prototype.scrollTo).not.toHaveBeenCalled();
        expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
        expect(pickerMocks.fetchCustomEmojiList).toHaveBeenCalledTimes(1);
    });

    it('resets the viewport when search changes and when the picker reopens', async () => {
        const { rerender } = render(CustomEmojiPicker, {
            props: {
                open: true,
                rxNostr: {} as never,
                pubkey: 'pubkey',
            },
        });

        const searchInput = await screen.findByPlaceholderText('customEmoji.search_placeholder');
        const viewport = document.querySelector<HTMLElement>('.custom-emoji-scroll-viewport')!;
        viewport.scrollTop = 120;
        await fireEvent.scroll(viewport);
        (HTMLElement.prototype.scrollTo as ReturnType<typeof vi.fn>).mockClear();

        await fireEvent.input(searchInput, { target: { value: 'fresh' } });
        await vi.waitFor(() => {
            expect(HTMLElement.prototype.scrollTo).toHaveBeenCalledWith({ top: 0 });
        });

        (HTMLElement.prototype.scrollTo as ReturnType<typeof vi.fn>).mockClear();
        await fireEvent.input(searchInput, { target: { value: '' } });
        await fireEvent.scroll(viewport);
        viewport.scrollTop = 120;
        await rerender({ open: false, rxNostr: {} as never, pubkey: 'pubkey' });
        (HTMLElement.prototype.scrollTo as ReturnType<typeof vi.fn>).mockClear();
        await rerender({ open: true, rxNostr: {} as never, pubkey: 'pubkey' });

        await vi.waitFor(() => {
            expect(HTMLElement.prototype.scrollTo).toHaveBeenCalledWith({ top: 0 });
        });
    });
});

describe('CustomEmojiPicker pointer resize persistence batching', () => {
    it('skips localStorage writes during 50 pointermove events and persists once on pointerup', async () => {
        const { handle } = renderOpenPicker();
        const initialHeight = Number(handle.getAttribute('aria-valuenow'));
        const setItem = vi.spyOn(Storage.prototype, 'setItem');
        onTestFinished(() => {
            setItem.mockRestore();
        });
        setItem.mockClear();

        dispatchPointer(handle, 'pointerdown', 400);
        for (let step = 1; step <= 50; step += 1) {
            dispatchPointer(window, 'pointermove', 400 - step);
        }

        const writesDuringDrag = setItem.mock.calls.filter(
            ([key]) => key === PICKER_HEIGHT_KEY,
        );
        expect(writesDuringDrag).toHaveLength(0);

        await vi.waitFor(() => {
            expect(handle.getAttribute('aria-valuenow')).toBe(String(initialHeight + 50));
        });

        dispatchPointer(window, 'pointerup', 350);

        const writesAfterUp = setItem.mock.calls.filter(
            ([key]) => key === PICKER_HEIGHT_KEY,
        );
        expect(writesAfterUp).toHaveLength(1);
        expect(window.localStorage.getItem(PICKER_HEIGHT_KEY)).toBe(String(initialHeight + 50));
    });

    it('persists once on pointercancel after multiple pointermove events', async () => {
        const { handle } = renderOpenPicker();
        const initialHeight = Number(handle.getAttribute('aria-valuenow'));
        const setItem = vi.spyOn(Storage.prototype, 'setItem');
        onTestFinished(() => {
            setItem.mockRestore();
        });
        setItem.mockClear();

        dispatchPointer(handle, 'pointerdown', 400);
        for (let step = 1; step <= 10; step += 1) {
            dispatchPointer(window, 'pointermove', 400 - step * 3);
        }

        expect(
            setItem.mock.calls.filter(([key]) => key === PICKER_HEIGHT_KEY),
        ).toHaveLength(0);

        dispatchPointer(window, 'pointercancel', 370);

        expect(
            setItem.mock.calls.filter(([key]) => key === PICKER_HEIGHT_KEY),
        ).toHaveLength(1);
        expect(window.localStorage.getItem(PICKER_HEIGHT_KEY)).toBe(String(initialHeight + 30));
    });

    it('does not write to localStorage on pointerdown followed by pointerup without pointermove', () => {
        const { handle } = renderOpenPicker();
        const setItem = vi.spyOn(Storage.prototype, 'setItem');
        onTestFinished(() => {
            setItem.mockRestore();
        });
        setItem.mockClear();

        dispatchPointer(handle, 'pointerdown', 400);
        dispatchPointer(window, 'pointerup', 400);

        expect(
            setItem.mock.calls.filter(([key]) => key === PICKER_HEIGHT_KEY),
        ).toHaveLength(0);
    });
});

const usageItem = (
    shortcode: string,
    lastUsedAt: number,
    count: number,
): CustomEmojiUsageItem => ({
    identityKey: `${shortcode}\u0000https://example.com/usage/${shortcode}.webp`,
    shortcode,
    shortcodeLower: shortcode,
    src: `https://example.com/usage/${shortcode}.webp`,
    setAddress: null,
    lastUsedAt,
    count,
});

async function readUsageSectionOrder(name: string): Promise<string[]> {
    const section = await screen.findByRole('region', { name });
    return within(section)
        .getAllByRole('img')
        .map((image) => image.getAttribute('alt') ?? '');
}

describe('CustomEmojiPicker usage sections', () => {
    const alpha = usageItem('alpha', 300, 1);
    const beta = usageItem('beta', 200, 3);
    const gamma = usageItem('gamma', 100, 2);
    const usedGamma = { ...gamma, lastUsedAt: 400, count: 4 };

    it('keeps the recent and frequent order while open and applies new usage on reopen', async () => {
        const baseProps = { rxNostr: {} as never, pubkey: 'pubkey' };
        const { rerender } = render(CustomEmojiPicker, {
            props: {
                ...baseProps,
                open: true,
                customEmojiUsageItems: [alpha, beta, gamma],
            },
        });

        expect(await readUsageSectionOrder('customEmoji.recent')).toEqual([
            ':alpha:',
            ':beta:',
            ':gamma:',
        ]);
        expect(await readUsageSectionOrder('customEmoji.frequent')).toEqual([
            ':beta:',
            ':gamma:',
            ':alpha:',
        ]);

        await rerender({
            ...baseProps,
            open: true,
            customEmojiUsageItems: [usedGamma, alpha, beta],
        });

        expect(await readUsageSectionOrder('customEmoji.recent')).toEqual([
            ':alpha:',
            ':beta:',
            ':gamma:',
        ]);
        expect(await readUsageSectionOrder('customEmoji.frequent')).toEqual([
            ':beta:',
            ':gamma:',
            ':alpha:',
        ]);

        await rerender({
            ...baseProps,
            open: false,
            customEmojiUsageItems: [usedGamma, alpha, beta],
        });
        await rerender({
            ...baseProps,
            open: true,
            customEmojiUsageItems: [usedGamma, alpha, beta],
        });

        await vi.waitFor(async () => {
            expect(await readUsageSectionOrder('customEmoji.recent')).toEqual([
                ':gamma:',
                ':alpha:',
                ':beta:',
            ]);
        });
        expect(await readUsageSectionOrder('customEmoji.frequent')).toEqual([
            ':gamma:',
            ':beta:',
            ':alpha:',
        ]);
    });

    it('follows the usage history while it is loading and keeps it fixed afterwards', async () => {
        const baseProps = { rxNostr: {} as never, pubkey: 'pubkey' };
        const { rerender } = render(CustomEmojiPicker, {
            props: {
                ...baseProps,
                open: true,
                customEmojiUsageItems: [],
                customEmojiUsageReady: false,
            },
        });

        await screen.findByAltText(':inukoukaijidai:');
        expect(screen.queryByRole('region', { name: 'customEmoji.recent' })).toBeNull();

        await rerender({
            ...baseProps,
            open: true,
            customEmojiUsageItems: [alpha, beta],
            customEmojiUsageReady: true,
        });

        expect(await readUsageSectionOrder('customEmoji.recent')).toEqual([
            ':alpha:',
            ':beta:',
        ]);

        await rerender({
            ...baseProps,
            open: true,
            customEmojiUsageItems: [usedGamma, alpha, beta],
            customEmojiUsageReady: true,
        });

        expect(await readUsageSectionOrder('customEmoji.recent')).toEqual([
            ':alpha:',
            ':beta:',
        ]);

        await rerender({
            ...baseProps,
            open: false,
            customEmojiUsageItems: [usedGamma, alpha, beta],
            customEmojiUsageReady: true,
        });
        await rerender({
            ...baseProps,
            open: true,
            customEmojiUsageItems: [usedGamma, alpha, beta],
            customEmojiUsageReady: true,
        });

        await vi.waitFor(async () => {
            expect(await readUsageSectionOrder('customEmoji.recent')).toEqual([
                ':gamma:',
                ':alpha:',
                ':beta:',
            ]);
        });
    });

    it('stays fixed when the usage history is reloaded while the picker is open', async () => {
        const baseProps = { rxNostr: {} as never, pubkey: 'pubkey' };
        const { rerender } = render(CustomEmojiPicker, {
            props: {
                ...baseProps,
                open: true,
                customEmojiUsageItems: [alpha, beta],
                customEmojiUsageReady: true,
            },
        });

        expect(await readUsageSectionOrder('customEmoji.recent')).toEqual([
            ':alpha:',
            ':beta:',
        ]);

        await rerender({
            ...baseProps,
            open: true,
            customEmojiUsageItems: [usedGamma, alpha, beta],
            customEmojiUsageReady: false,
        });
        await rerender({
            ...baseProps,
            open: true,
            customEmojiUsageItems: [usedGamma, alpha, beta],
            customEmojiUsageReady: true,
        });

        expect(await readUsageSectionOrder('customEmoji.recent')).toEqual([
            ':alpha:',
            ':beta:',
        ]);
    });

    it('shows the new account history when the account changes while open', async () => {
        const { rerender } = render(CustomEmojiPicker, {
            props: {
                rxNostr: {} as never,
                pubkey: 'pubkey',
                open: true,
                customEmojiUsageItems: [alpha, beta],
            },
        });

        expect(await readUsageSectionOrder('customEmoji.recent')).toEqual([
            ':alpha:',
            ':beta:',
        ]);

        // The account changes first; its history arrives on a later update.
        // App passes no items until the history belongs to the new account.
        await rerender({
            rxNostr: {} as never,
            pubkey: 'other-pubkey',
            open: true,
            customEmojiUsageItems: [],
            customEmojiUsageReady: false,
        });
        await vi.waitFor(() => {
            expect(screen.queryByRole('region', { name: 'customEmoji.recent' })).toBeNull();
        });
        await rerender({
            rxNostr: {} as never,
            pubkey: 'other-pubkey',
            open: true,
            customEmojiUsageItems: [gamma],
            customEmojiUsageReady: true,
        });

        await vi.waitFor(async () => {
            expect(await readUsageSectionOrder('customEmoji.recent')).toEqual([
                ':gamma:',
            ]);
        });
    });

    it('stops following a loading history once an emoji is selected in the picker', async () => {
        const onSelect = vi.fn();
        const baseProps = { rxNostr: {} as never, pubkey: 'pubkey', onSelect };
        const { rerender } = render(CustomEmojiPicker, {
            props: {
                ...baseProps,
                open: true,
                customEmojiUsageItems: [alpha, beta],
                customEmojiUsageReady: false,
            },
        });

        const recent = await screen.findByRole('region', { name: 'customEmoji.recent' });
        await fireEvent.click(within(recent).getByAltText(':beta:'));
        expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ shortcode: 'beta' }));

        await rerender({
            ...baseProps,
            open: true,
            customEmojiUsageItems: [{ ...beta, lastUsedAt: 500, count: 4 }, alpha],
            customEmojiUsageReady: false,
        });

        expect(await readUsageSectionOrder('customEmoji.recent')).toEqual([
            ':alpha:',
            ':beta:',
        ]);
    });
});
