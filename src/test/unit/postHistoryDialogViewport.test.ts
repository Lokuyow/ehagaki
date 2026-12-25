import { cleanup, render, waitFor } from '@testing-library/svelte';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { usePostHistoryDialogViewport } from '../../lib/hooks/usePostHistoryDialogViewport.svelte';
import {
    clearPostHistoryDialogScrollState,
    writePostHistoryDialogScrollState,
} from '../../lib/postHistoryDialogScrollState';
import Harness from './fixtures/PostHistoryViewportHarness.svelte';

const pubkeyHex = 'a'.repeat(64);
const ROW_HEIGHT = 100;
const LIST_HEIGHT = 400;
const posts = Array.from({ length: 10 }, (_, index) => ({ eventId: `post-${index}`, postedAt: 1_700_000_000_000 - index }));

/** Screen geometry of a panel that is still sliding: every rect inside it carries the same offset. */
const layout = { slide: 0, listTop: 0, rowShift: 0 };

function openPanel() {
    let api!: ReturnType<typeof usePostHistoryDialogViewport>, container!: HTMLDivElement;
    render(Harness, { pubkeyHex, posts, ready: (value, element) => { api = value; container = element; } });
    return { api, container };
}

describe('post history viewport while the panel slides', () => {
    beforeEach(() => {
        Object.assign(layout, { slide: 28, listTop: 48, rowShift: 0 });
        vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(LIST_HEIGHT);
        vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
            if (this.classList.contains('dialog')) return new DOMRect(0, layout.slide, 360, 700);
            const listTop = layout.slide + layout.listTop;
            if (this.classList.contains('post-history-container')) return new DOMRect(0, listTop, 360, LIST_HEIGHT);
            const index = posts.findIndex(post => post.eventId === this.dataset.postHistoryEventId);
            const scrollTop = this.closest('.post-history-container')?.scrollTop ?? 0;
            return new DOMRect(0, listTop + index * ROW_HEIGHT + layout.rowShift - scrollTop, 360, ROW_HEIGHT);
        });
    });
    afterEach(() => {
        cleanup();
        vi.restoreAllMocks();
        clearPostHistoryDialogScrollState({ pubkeyHex });
    });

    it('restores the previous scroll position and keeps it after the slide ends', async () => {
        const anchor = { eventId: 'post-3', offsetTop: -20 };
        writePostHistoryDialogScrollState({ pubkeyHex, mode: 'normal', searchQuery: '', anchor });
        const { api, container } = openPanel();
        await waitFor(() => expect(container.scrollTop).toBe(320));
        layout.slide = 0;
        expect(api.captureHistoryScrollAnchor()).toEqual(anchor);
    });

    it('returns a post to its place in the panel although the slide moved it on the screen', async () => {
        const { api, container } = openPanel();
        await tick();
        layout.listTop = 96;
        const top = api.captureHistoryEventPanelTop('post-2');
        // The jump replaces the rows and closes the search bar while the slide finishes.
        Object.assign(layout, { slide: 0, listTop: 48, rowShift: 150 });
        api.scrollHistoryEventToPanelTopSoon('post-2', top);
        // 48 + 200 + 150 in the panel, back to 96 + 200.
        await waitFor(() => expect(container.scrollTop).toBe(102));
    });

    it('compensates only for the rows when a thread parent opens during the slide', async () => {
        const { api, container } = openPanel();
        await tick();
        container.scrollTop = 100;
        await api.preserveThreadParentToggleScroll('post-2', 'post-2', () => {
            Object.assign(layout, { slide: 4, rowShift: 60 });
        });
        expect(container.scrollTop).toBe(160);
    });
});
