import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushSync } from 'svelte';
import { render } from '@testing-library/svelte';
import '../../i18n';
import { locale, waitLocale } from 'svelte-i18n';

vi.mock('../../lib/hooks/useDialogHistory.svelte', () => ({
    useDialogHistory: vi.fn(),
}));

vi.mock('../../lib/utils/clipboardUtils', () => ({
    tryCopyToClipboard: vi.fn().mockResolvedValue(true),
}));

vi.mock('../../lib/profilePictureUrlUtils', async () => {
    const actual = await vi.importActual<typeof import('../../lib/profilePictureUrlUtils')>(
        '../../lib/profilePictureUrlUtils',
    );
    return {
        ...actual,
        ensureProfilePictureMarker: vi.fn((url: string) => url || ''),
        isSameOriginProfilePictureUrl: vi.fn(() => true),
    };
});

vi.mock('../../lib/keyManager.svelte', () => ({
    keyManager: { getFromStore: vi.fn(), loadFromStorage: vi.fn() },
    PublicKeyState: class {
        isValid = false;
        npub = '';
        nprofile = '';
        setNsec() {}
    },
}));

import PostComponent from '../../components/PostComponent.svelte';
import { editorState, resetEditorState } from '../../stores/editorStore.svelte';
import { mediaGalleryStore } from '../../stores/mediaGalleryStore.svelte';
import { mediaFreePlacementStore } from '../../stores/uploadStore.svelte';

class ResizeObserverMock {
    static instances: ResizeObserverMock[] = [];
    readonly observed = new Set<Element>();
    readonly everObserved = new Set<Element>();
    readonly unobserved = new Set<Element>();
    disconnected = false;

    constructor(private readonly callback: ResizeObserverCallback) {
        ResizeObserverMock.instances.push(this);
    }

    observe(target: Element): void {
        this.observed.add(target);
        this.everObserved.add(target);
        this.unobserved.delete(target);
    }

    unobserve(target: Element): void {
        this.observed.delete(target);
        this.unobserved.add(target);
    }

    disconnect(): void {
        this.disconnected = true;
        this.observed.clear();
    }
}

function readTargetHeightStyle(container: HTMLElement): string | null {
    const root = container.querySelector<HTMLElement>('[data-post-editor-root]');
    const styleAttr = root?.getAttribute('style') ?? '';
    const match = styleAttr.match(/--post-editor-target-height:\s*(\d+)px/);
    return match ? match[1] : null;
}

describe('PostComponent ResizeObserver lifecycle and height sync', () => {
    beforeEach(async () => {
        locale.set('ja');
        await waitLocale();
        resetEditorState();
        mediaGalleryStore.clearAll();
        (mediaFreePlacementStore as { value: boolean }).value = true;
        ResizeObserverMock.instances = [];
        vi.stubGlobal('ResizeObserver', ResizeObserverMock);
    });

    afterEach(() => {
        mediaGalleryStore.clearAll();
        (mediaFreePlacementStore as { value: boolean }).value = true;
        resetEditorState();
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it('reuses a single ResizeObserver across 50 availableComposerHeight and minEditorHeight updates and updates shrink height synchronously', async () => {
        const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 1);
        vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

        const { container, rerender, unmount } = render(PostComponent, {
            props: {
                hasStoredKey: false,
                availableComposerHeight: 500,
                minEditorHeight: 160,
            },
        });
        flushSync();

        const postRoot = container.querySelector<HTMLElement>('[data-post-editor-root]');
        expect(postRoot).toBeTruthy();

        const postObservers = () =>
            ResizeObserverMock.instances.filter((instance) =>
                Boolean(postRoot && instance.everObserved.has(postRoot)),
            );

        expect(postObservers()).toHaveLength(1);
        const observer = postObservers()[0]!;
        expect(observer.disconnected).toBe(false);
        expect(readTargetHeightStyle(container)).toBe('500');

        const rafCountBeforeUpdates = rafSpy.mock.calls.length;

        for (let step = 1; step <= 50; step += 1) {
            await rerender({
                hasStoredKey: false,
                availableComposerHeight: 500 - step,
                minEditorHeight: 160 + (step % 10),
            });
            flushSync();
            // 使える高さが縮んだ時も rAF を待たずに同一フレームで反映される。
            expect(readTargetHeightStyle(container)).toBe(String(500 - step));
        }

        expect(postObservers()).toHaveLength(1);
        expect(observer.disconnected).toBe(false);
        expect(rafSpy.mock.calls.length - rafCountBeforeUpdates).toBe(0);

        unmount();
        expect(observer.disconnected).toBe(true);
    });

    it('observes and unobserves dynamic child elements on the same ResizeObserver without recreating it', () => {
        (mediaFreePlacementStore as { value: boolean }).value = false;
        vi.spyOn(window, 'requestAnimationFrame').mockImplementation(() => 1);
        vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});

        const { container, unmount } = render(PostComponent, {
            props: {
                hasStoredKey: false,
                availableComposerHeight: 500,
                minEditorHeight: 160,
            },
        });
        flushSync();

        const postRoot = container.querySelector<HTMLElement>('[data-post-editor-root]')!;
        const postObservers = () =>
            ResizeObserverMock.instances.filter((instance) =>
                instance.everObserved.has(postRoot),
            );

        expect(postObservers()).toHaveLength(1);
        const observer = postObservers()[0]!;

        // ギャラリーアイテム追加で .gallery-shell が増えた場合、同じ observer で監視する。
        mediaGalleryStore.addItem({
            id: 'test-img',
            type: 'image',
            src: 'https://example.com/test.webp',
            isPlaceholder: false,
        });
        flushSync();

        const galleryShell = postRoot.querySelector('.gallery-shell');
        expect(galleryShell).toBeTruthy();
        expect(observer.observed.has(galleryShell!)).toBe(true);
        expect(postObservers()).toHaveLength(1);

        // uploadErrorMessage が表示された場合も同じ observer で監視する。
        editorState.uploadErrorMessage = 'upload failed';
        flushSync();

        const errorEl = postRoot.querySelector('.upload-error');
        expect(errorEl).toBeTruthy();
        expect(observer.observed.has(errorEl!)).toBe(true);
        expect(postObservers()).toHaveLength(1);

        // 子要素が削除されたら unobserve され、observer 自体は破棄されない。
        mediaGalleryStore.clearAll();
        editorState.uploadErrorMessage = '';
        flushSync();

        expect(observer.observed.has(galleryShell!)).toBe(false);
        expect(observer.unobserved.has(galleryShell!)).toBe(true);
        expect(observer.observed.has(errorEl!)).toBe(false);
        expect(observer.unobserved.has(errorEl!)).toBe(true);
        expect(observer.disconnected).toBe(false);
        expect(postObservers()).toHaveLength(1);

        unmount();
        expect(observer.disconnected).toBe(true);
    });
});
