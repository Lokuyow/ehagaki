import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from 'vitest';

vi.mock('../../lib/utils/appDomUtils', () => ({
    blurEditorAndBody: vi.fn(),
    domUtils: {
        querySelectorAll: vi.fn(() => []),
    },
    isTouchDevice: vi.fn(() => false),
}));

import {
    findNearestBlockDropZone,
    highlightNearestBlockDropZone,
    requestImageFullscreen,
} from '../../lib/utils/mediaNodeUtils';

describe('mediaNodeUtils', () => {
    let dispatchEventSpy: MockInstance;

    beforeEach(() => {
        dispatchEventSpy = vi.spyOn(window, 'dispatchEvent');
    });

    afterEach(() => {
        dispatchEventSpy.mockRestore();
    });

    it('should dispatch fullscreen event', () => {
        requestImageFullscreen('test.jpg', 'Test image', 'node-1');

        expect(dispatchEventSpy).toHaveBeenCalledWith(
            expect.objectContaining({
                type: 'image-fullscreen-request',
                detail: { src: 'test.jpg', alt: 'Test image', mediaId: 'node-1' },
            }),
        );
    });
});

describe('nearest block drop zone', () => {
    function createZone(root: HTMLElement, pos: number, centerY: number, className = ''): HTMLElement {
        const zone = document.createElement('div');
        zone.className = `drop-zone-indicator ${className}`.trim();
        zone.setAttribute('data-drop-pos', String(pos));
        zone.getBoundingClientRect = () => new DOMRect(0, centerY - 10, 100, 20);
        root.appendChild(zone);
        return zone;
    }

    it('highlights only the bar closest to the pointer, even when the pointer is not on it', () => {
        const root = document.createElement('div');
        const top = createZone(root, 0, 50);
        const middle = createZone(root, 11, 400);
        const bottom = createZone(root, 16, 470);

        expect(highlightNearestBlockDropZone(420, root)).toBe(11);
        expect(middle.classList.contains('drop-zone-hover')).toBe(true);
        expect(top.classList.contains('drop-zone-hover')).toBe(false);

        expect(highlightNearestBlockDropZone(460, root)).toBe(16);
        expect(bottom.classList.contains('drop-zone-hover')).toBe(true);
        expect(middle.classList.contains('drop-zone-hover')).toBe(false);
    });

    it('ignores custom emoji drop zones and returns null without bars', () => {
        const root = document.createElement('div');
        createZone(root, 3, 100, 'custom-emoji-drop-zone');
        expect(findNearestBlockDropZone(100, root)).toBeNull();
        expect(highlightNearestBlockDropZone(100, root)).toBeNull();
    });
});
