import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
    createUrlComposerTargetLaunchController,
    URL_COMPOSER_TARGET_HISTORY_WAIT_MS,
    URL_COMPOSER_TARGET_OPEN_DELAY_MS,
} from '../../lib/urlComposerTargetLaunchController';

function createHarness() {
    const state = {
        blocked: false,
        composerContext: false,
        historyEntry: false,
    };
    const popCallbacks = new Set<() => void>();
    const open = vi.fn();
    const controller = createUrlComposerTargetLaunchController({
        isBlocked: () => state.blocked,
        hasComposerContext: () => state.composerContext,
        hasPendingDialogHistoryEntry: () => state.historyEntry,
        onceHistoryPop: (callback) => {
            popCallbacks.add(callback);
            return () => popCallbacks.delete(callback);
        },
        open,
    });
    const pop = () => {
        const callbacks = [...popCallbacks];
        popCallbacks.clear();
        callbacks.forEach((callback) => callback());
    };
    return { state, open, controller, pop, popCallbacks };
}

describe('urlComposerTargetLaunchController', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('待つ条件がなければ少し待ってから開く', () => {
        const { open, controller } = createHarness();

        controller.setPending('nostr:note1a');
        vi.advanceTimersByTime(URL_COMPOSER_TARGET_OPEN_DELAY_MS - 1);
        expect(open).not.toHaveBeenCalled();

        vi.advanceTimersByTime(1);
        expect(open).toHaveBeenCalledExactlyOnceWith('nostr:note1a');
        expect(controller.hasPending()).toBe(false);
    });

    it('起動処理中・モーダル表示中は開かず、解除後に evaluate で開く', () => {
        const { state, open, controller } = createHarness();
        state.blocked = true;

        controller.setPending('note1a');
        vi.advanceTimersByTime(URL_COMPOSER_TARGET_OPEN_DELAY_MS * 10);
        expect(open).not.toHaveBeenCalled();
        expect(controller.hasPending()).toBe(true);

        state.blocked = false;
        controller.evaluate();
        vi.advanceTimersByTime(URL_COMPOSER_TARGET_OPEN_DELAY_MS);
        expect(open).toHaveBeenCalledExactlyOnceWith('note1a');
    });

    it('待っている間にほかのダイアログが開けば開かず、閉じたあと待ち直す', () => {
        const { state, open, controller } = createHarness();
        controller.setPending('note1a');

        vi.advanceTimersByTime(50);
        // 50ms の受け渡しでログインダイアログが開く
        state.blocked = true;
        controller.evaluate();
        vi.advanceTimersByTime(URL_COMPOSER_TARGET_OPEN_DELAY_MS * 10);
        expect(open).not.toHaveBeenCalled();

        state.blocked = false;
        controller.evaluate();
        vi.advanceTimersByTime(URL_COMPOSER_TARGET_OPEN_DELAY_MS);
        expect(open).toHaveBeenCalledOnce();
    });

    it('開く時点で条件がふさがっていれば開かない', () => {
        const { state, open, controller } = createHarness();
        controller.setPending('note1a');
        state.blocked = true;

        vi.advanceTimersByTime(URL_COMPOSER_TARGET_OPEN_DELAY_MS);
        expect(open).not.toHaveBeenCalled();
        expect(controller.hasPending()).toBe(true);
    });

    it('返信・引用などの宛先がすでに決まっていれば開かずに捨てる', () => {
        const { state, open, controller } = createHarness();
        controller.setPending('note1a');
        state.composerContext = true;

        vi.advanceTimersByTime(URL_COMPOSER_TARGET_OPEN_DELAY_MS);
        expect(open).not.toHaveBeenCalled();
        expect(controller.hasPending()).toBe(false);
    });

    it('閉じたダイアログの履歴の戻りを待ってから開く', () => {
        const { state, open, controller, pop } = createHarness();
        state.historyEntry = true;
        controller.setPending('note1a');

        vi.advanceTimersByTime(URL_COMPOSER_TARGET_OPEN_DELAY_MS);
        expect(open).not.toHaveBeenCalled();

        state.historyEntry = false;
        pop();
        vi.advanceTimersByTime(URL_COMPOSER_TARGET_OPEN_DELAY_MS);
        expect(open).toHaveBeenCalledExactlyOnceWith('note1a');
    });

    it('履歴の戻りが来なくても上限の時間で開く', () => {
        const { state, open, controller } = createHarness();
        state.historyEntry = true;
        controller.setPending('note1a');

        vi.advanceTimersByTime(URL_COMPOSER_TARGET_OPEN_DELAY_MS + URL_COMPOSER_TARGET_HISTORY_WAIT_MS - 1);
        expect(open).not.toHaveBeenCalled();
        vi.advanceTimersByTime(1);
        expect(open).toHaveBeenCalledExactlyOnceWith('note1a');
    });

    it('cancel で保留を捨て、履歴の待ちも解除する', () => {
        const { state, open, controller, popCallbacks } = createHarness();
        state.historyEntry = true;
        controller.setPending('note1a');
        vi.advanceTimersByTime(URL_COMPOSER_TARGET_OPEN_DELAY_MS);
        expect(popCallbacks.size).toBe(1);

        controller.cancel();
        expect(popCallbacks.size).toBe(0);
        vi.advanceTimersByTime(URL_COMPOSER_TARGET_HISTORY_WAIT_MS * 2);
        controller.evaluate();
        vi.advanceTimersByTime(URL_COMPOSER_TARGET_OPEN_DELAY_MS);
        expect(open).not.toHaveBeenCalled();
    });
});
