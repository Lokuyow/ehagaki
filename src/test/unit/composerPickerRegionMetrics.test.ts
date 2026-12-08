import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushSync } from 'svelte';
import { render, screen } from '@testing-library/svelte';

import ComposerPickerRegionMetricsHook from './fixtures/ComposerPickerRegionMetricsHook.svelte';

class ResizeObserverMock {
    static instances: ResizeObserverMock[] = [];
    readonly observed = new Set<Element>();
    disconnected = false;

    constructor(private readonly callback: ResizeObserverCallback) {
        ResizeObserverMock.instances.push(this);
    }

    observe(target: Element): void {
        this.observed.add(target);
    }

    unobserve(target: Element): void {
        this.observed.delete(target);
    }

    disconnect(): void {
        this.disconnected = true;
        this.observed.clear();
    }

    trigger(): void {
        this.callback([], this as unknown as ResizeObserver);
    }
}

function createPickerRegion(initialHeight: number) {
    const element = document.createElement('div');
    let height = initialHeight;
    element.getBoundingClientRect = () => ({
        x: 0,
        y: 0,
        top: 0,
        left: 0,
        right: 0,
        bottom: height,
        width: 0,
        height,
        toJSON: () => ({}),
    });
    return {
        element,
        setHeight(nextHeight: number) {
            height = nextHeight;
        },
    };
}

function activeObservers(): ResizeObserverMock[] {
    return ResizeObserverMock.instances.filter((instance) => !instance.disconnected);
}

function renderedHeight(): string | null {
    return screen.getByTestId('picker-height').textContent;
}

beforeEach(() => {
    ResizeObserverMock.instances = [];
    vi.stubGlobal('ResizeObserver', ResizeObserverMock);
});

afterEach(() => {
    vi.unstubAllGlobals();
});

describe('useComposerLayoutMetrics custom emoji picker region', () => {
    it('reports 0 and creates no observer while the picker is closed', () => {
        const region = createPickerRegion(240);
        render(ComposerPickerRegionMetricsHook, {
            pickerOpen: false,
            pickerRegionEl: region.element,
        });
        flushSync();

        expect(renderedHeight()).toBe('0');
        expect(ResizeObserverMock.instances).toHaveLength(0);
    });

    it('reports 0 when the picker is open but its region element is not mounted yet', () => {
        render(ComposerPickerRegionMetricsHook, {
            pickerOpen: true,
            pickerRegionEl: null,
        });
        flushSync();

        expect(renderedHeight()).toBe('0');
        expect(ResizeObserverMock.instances).toHaveLength(0);
    });

    it('measures the region synchronously on open and rounds fractional heights up', () => {
        const region = createPickerRegion(240.2);
        render(ComposerPickerRegionMetricsHook, {
            pickerOpen: true,
            pickerRegionEl: region.element,
        });
        flushSync();

        expect(renderedHeight()).toBe('241');
        expect(activeObservers()).toHaveLength(1);
        expect(activeObservers()[0]?.observed.has(region.element)).toBe(true);
    });

    it('follows repeated region resizes (drag resize) with a single observer instance', () => {
        const region = createPickerRegion(200);
        render(ComposerPickerRegionMetricsHook, {
            pickerOpen: true,
            pickerRegionEl: region.element,
        });
        flushSync();
        const [observer] = activeObservers();

        for (let height = 201; height <= 250; height++) {
            region.setHeight(height);
            observer?.trigger();
            flushSync();
        }

        expect(renderedHeight()).toBe('250');
        expect(ResizeObserverMock.instances).toHaveLength(1);
        expect(observer?.disconnected).toBe(false);
    });

    it('resets to 0 and disconnects the observer when the picker closes, then re-measures on reopen', async () => {
        const region = createPickerRegion(220);
        const { rerender } = render(ComposerPickerRegionMetricsHook, {
            pickerOpen: true,
            pickerRegionEl: region.element,
        });
        flushSync();
        const [firstObserver] = activeObservers();

        await rerender({ pickerOpen: false, pickerRegionEl: region.element });
        flushSync();

        expect(renderedHeight()).toBe('0');
        expect(firstObserver?.disconnected).toBe(true);
        expect(activeObservers()).toHaveLength(0);

        region.setHeight(260);
        await rerender({ pickerOpen: true, pickerRegionEl: region.element });
        flushSync();

        expect(renderedHeight()).toBe('260');
        expect(activeObservers()).toHaveLength(1);
    });

    it('disconnects the observer on unmount', () => {
        const region = createPickerRegion(220);
        const { unmount } = render(ComposerPickerRegionMetricsHook, {
            pickerOpen: true,
            pickerRegionEl: region.element,
        });
        flushSync();

        unmount();

        expect(activeObservers()).toHaveLength(0);
    });
});
