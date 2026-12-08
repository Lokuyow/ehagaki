import { render } from "@testing-library/svelte";
import { tick } from "svelte";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { PreloadedCustomEmojiImageResult } from "../../lib/customEmoji";
import type { usePostHistoryEmojiState } from "../../lib/hooks/usePostHistoryEmojiState.svelte";
import PostHistoryEmojiStateHarness from "../helpers/PostHistoryEmojiStateHarness.svelte";

const mocks = vi.hoisted(() => ({
    getMany: vi.fn(),
    touchMany: vi.fn(),
    upsert: vi.fn(),
    preload: vi.fn(),
}));

vi.mock("../../lib/storage/customEmojiImageMetaRepository", () => ({
    customEmojiImageMetaRepository: {
        getMany: mocks.getMany,
        touchMany: mocks.touchMany,
        upsert: mocks.upsert,
    },
}));

vi.mock(import("../../lib/customEmoji"), async (importOriginal) => ({
    ...(await importOriginal()),
    preloadCustomEmojiImageWithMeta: mocks.preload,
}));

type EmojiState = ReturnType<typeof usePostHistoryEmojiState>;

const URL_A = "https://example.com/a.png";
const URL_B = "https://example.com/b.png";

function deferred<T>() {
    let resolve!: (value: T) => void;
    const promise = new Promise<T>((done) => {
        resolve = done;
    });
    return { promise, resolve };
}

async function settle(): Promise<void> {
    for (let i = 0; i < 5; i++) {
        await Promise.resolve();
        await tick();
    }
}

describe("usePostHistoryEmojiState", () => {
    beforeEach(() => {
        vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
        mocks.getMany.mockReset().mockResolvedValue({});
        mocks.touchMany.mockReset().mockResolvedValue(undefined);
        mocks.upsert.mockReset().mockResolvedValue(undefined);
        mocks.preload.mockReset();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    function runBatch(): void {
        vi.runOnlyPendingTimers();
    }

    it("同じ URL 集合の新しい配列では保存済みメタデータを読み直さない", async () => {
        mocks.preload.mockResolvedValue({ ready: true, width: 10, height: 20, aspectRatio: 0.5 });
        mocks.getMany.mockImplementation(async (urls: string[]) => Object.fromEntries(urls
            .filter((url) => url === URL_A)
            .map((url) => [url, { url, width: 10, height: 20, aspectRatio: 0.5 }])));
        let emojiState: EmojiState | undefined;
        const view = render(PostHistoryEmojiStateHarness, {
            props: { urls: [URL_A], onReady: (state: EmojiState) => { emojiState = state; } },
        });
        await settle();

        expect(mocks.getMany).toHaveBeenCalledTimes(1);
        expect(mocks.getMany).toHaveBeenLastCalledWith([URL_A]);
        expect(mocks.touchMany).toHaveBeenCalledTimes(1);
        expect(emojiState?.emojiImageMetaByUrl[URL_A]?.aspectRatio).toBe(0.5);

        await view.rerender({ urls: [URL_A] });
        await settle();
        expect(mocks.getMany).toHaveBeenCalledTimes(1);
        expect(mocks.touchMany).toHaveBeenCalledTimes(1);
        expect(mocks.preload).toHaveBeenCalledTimes(1);

        // Only the URL that was not requested yet is read.
        await view.rerender({ urls: [URL_A, URL_B] });
        await settle();
        expect(mocks.getMany).toHaveBeenCalledTimes(2);
        expect(mocks.getMany).toHaveBeenLastCalledWith([URL_B]);
    });

    it("読み込み完了をまとめて1回で反映する", async () => {
        const loadA = deferred<PreloadedCustomEmojiImageResult>();
        const loadB = deferred<PreloadedCustomEmojiImageResult>();
        mocks.preload.mockImplementation((url: string) => url === URL_A ? loadA.promise : loadB.promise);
        const onStateChanged = vi.fn();
        let emojiState: EmojiState | undefined;
        render(PostHistoryEmojiStateHarness, {
            props: {
                urls: [URL_A, URL_B],
                onStateChanged,
                onReady: (state: EmojiState) => { emojiState = state; },
            },
        });
        await settle();
        expect(emojiState?.emojiLoadStateByUrl).toEqual({ [URL_A]: "loading", [URL_B]: "loading" });
        const changesBeforeLoad = onStateChanged.mock.calls.length;

        loadA.resolve({ ready: true, width: 10, height: 10, aspectRatio: 1 });
        await settle();
        loadB.resolve({ ready: false });
        await settle();

        // Results wait for the batch task.
        expect(emojiState?.emojiLoadStateByUrl[URL_A]).toBe("loading");
        expect(vi.getTimerCount()).toBe(1);
        expect(mocks.upsert).toHaveBeenCalledTimes(1);

        runBatch();
        await settle();
        expect(emojiState?.emojiLoadStateByUrl).toEqual({ [URL_A]: "ready", [URL_B]: "failed" });
        expect(emojiState?.emojiImageMetaByUrl[URL_A]?.aspectRatio).toBe(1);
        expect(onStateChanged.mock.calls.length - changesBeforeLoad).toBe(1);
        expect(mocks.preload).toHaveBeenCalledTimes(2);
    });

    it("非表示中は読み込みも onStateChanged も行わない", async () => {
        const onStateChanged = vi.fn();
        render(PostHistoryEmojiStateHarness, {
            props: { urls: [URL_A], show: false, onStateChanged, onReady: () => undefined },
        });
        await settle();

        expect(mocks.preload).not.toHaveBeenCalled();
        expect(mocks.getMany).not.toHaveBeenCalled();
        expect(onStateChanged).not.toHaveBeenCalled();
    });

    it("URL が空なら読み込みもメタデータ読み出しもしない", async () => {
        let emojiState: EmojiState | undefined;
        render(PostHistoryEmojiStateHarness, {
            props: { urls: [], onReady: (state: EmojiState) => { emojiState = state; } },
        });
        await settle();

        expect(mocks.preload).not.toHaveBeenCalled();
        expect(mocks.getMany).not.toHaveBeenCalled();
        expect(emojiState?.emojiLoadStateByUrl).toEqual({});
    });

    it("保存済みメタデータの到着だけでも onStateChanged を呼ぶ", async () => {
        const stored = deferred<Record<string, { url: string; width: number; height: number; aspectRatio: number }>>();
        mocks.getMany.mockReturnValue(stored.promise);
        mocks.preload.mockReturnValue(new Promise(() => undefined));
        const onStateChanged = vi.fn();
        let emojiState: EmojiState | undefined;
        render(PostHistoryEmojiStateHarness, {
            props: { urls: [URL_A], onStateChanged, onReady: (state: EmojiState) => { emojiState = state; } },
        });
        await settle();
        const callsBeforeHydration = onStateChanged.mock.calls.length;

        stored.resolve({ [URL_A]: { url: URL_A, width: 40, height: 10, aspectRatio: 4 } });
        await settle();

        expect(emojiState?.emojiLoadStateByUrl[URL_A]).toBe("loading");
        expect(emojiState?.emojiImageMetaByUrl[URL_A]?.aspectRatio).toBe(4);
        expect(onStateChanged.mock.calls.length - callsBeforeHydration).toBe(1);
    });

    it("保存済みと同じメタデータの読み込み完了は状態変化 1 回だけで通知する", async () => {
        const load = deferred<PreloadedCustomEmojiImageResult>();
        mocks.getMany.mockResolvedValue({ [URL_A]: { url: URL_A, width: 20, height: 10, aspectRatio: 2 } });
        mocks.preload.mockReturnValue(load.promise);
        const onStateChanged = vi.fn();
        let emojiState: EmojiState | undefined;
        render(PostHistoryEmojiStateHarness, {
            props: { urls: [URL_A], onStateChanged, onReady: (state: EmojiState) => { emojiState = state; } },
        });
        await settle();
        const metaBefore = emojiState?.emojiImageMetaByUrl;
        const callsBeforeLoad = onStateChanged.mock.calls.length;

        load.resolve({ ready: true, width: 20, height: 10, aspectRatio: 2 });
        await settle();
        runBatch();
        await settle();

        expect(emojiState?.emojiLoadStateByUrl[URL_A]).toBe("ready");
        expect(emojiState?.emojiImageMetaByUrl).toBe(metaBefore);
        expect(onStateChanged.mock.calls.length - callsBeforeLoad).toBe(1);
    });

    it("寸法が不正な読み込み結果はメタデータに反映しない", async () => {
        mocks.preload.mockResolvedValue({ ready: true, width: 0, height: 10, aspectRatio: 0 });
        let emojiState: EmojiState | undefined;
        render(PostHistoryEmojiStateHarness, {
            props: { urls: [URL_A], onReady: (state: EmojiState) => { emojiState = state; } },
        });
        await settle();
        runBatch();
        await settle();

        expect(emojiState?.emojiLoadStateByUrl[URL_A]).toBe("ready");
        expect(emojiState?.emojiImageMetaByUrl[URL_A]).toBeUndefined();
        expect(mocks.upsert).not.toHaveBeenCalled();
    });

    it("読み込み中に外れて戻った URL は二重に読み込まない", async () => {
        const load = deferred<PreloadedCustomEmojiImageResult>();
        mocks.preload.mockReturnValue(load.promise);
        let emojiState: EmojiState | undefined;
        const view = render(PostHistoryEmojiStateHarness, {
            props: { urls: [URL_A], onReady: (state: EmojiState) => { emojiState = state; } },
        });
        await settle();

        await view.rerender({ urls: [URL_B] });
        await settle();
        await view.rerender({ urls: [URL_A, URL_B] });
        await settle();
        expect(mocks.preload.mock.calls.filter(([url]) => url === URL_A)).toHaveLength(1);

        load.resolve({ ready: true, width: 10, height: 10, aspectRatio: 1 });
        await settle();
        runBatch();
        await settle();
        expect(emojiState?.emojiLoadStateByUrl[URL_A]).toBe("ready");
    });

    it("破棄後に完了した読み込みは反映を予約しない", async () => {
        const loadA = deferred<PreloadedCustomEmojiImageResult>();
        mocks.preload.mockReturnValue(loadA.promise);
        const view = render(PostHistoryEmojiStateHarness, {
            props: { urls: [URL_A], onReady: () => undefined },
        });
        await settle();

        view.unmount();
        loadA.resolve({ ready: false });
        await settle();
        expect(vi.getTimerCount()).toBe(0);
    });

    it("表示を保ったままの suspend 後も読み込み中だった URL を再同期する", async () => {
        mocks.preload.mockReturnValue(new Promise(() => undefined));
        let emojiState: EmojiState | undefined;
        render(PostHistoryEmojiStateHarness, {
            props: { urls: [URL_A], onReady: (state: EmojiState) => { emojiState = state; } },
        });
        await settle();
        expect(mocks.preload).toHaveBeenCalledTimes(1);

        emojiState?.suspend();
        await settle();

        expect(emojiState?.emojiLoadStateByUrl[URL_A]).toBe("loading");
        expect(mocks.preload).toHaveBeenCalledTimes(2);
    });

    it("表示を保ったままの resetState 後も URL を読み込み直す", async () => {
        mocks.preload.mockResolvedValue({ ready: true, width: 10, height: 10, aspectRatio: 1 });
        let emojiState: EmojiState | undefined;
        render(PostHistoryEmojiStateHarness, {
            props: { urls: [URL_A], onReady: (state: EmojiState) => { emojiState = state; } },
        });
        await settle();
        runBatch();
        await settle();
        expect(emojiState?.emojiLoadStateByUrl[URL_A]).toBe("ready");

        emojiState?.resetState();
        await settle();

        expect(emojiState?.emojiLoadStateByUrl[URL_A]).toBe("loading");
        expect(mocks.preload).toHaveBeenCalledTimes(2);
    });

    it("保留中の結果は suspend で破棄する", async () => {
        const loadA = deferred<PreloadedCustomEmojiImageResult>();
        mocks.preload.mockReturnValue(loadA.promise);
        let emojiState: EmojiState | undefined;
        const view = render(PostHistoryEmojiStateHarness, {
            props: { urls: [URL_A], onReady: (state: EmojiState) => { emojiState = state; } },
        });
        await settle();

        loadA.resolve({ ready: true, width: 10, height: 10, aspectRatio: 1 });
        await settle();
        expect(vi.getTimerCount()).toBe(1);

        emojiState?.suspend();
        await view.rerender({ urls: [URL_A], show: false });
        expect(vi.getTimerCount()).toBe(0);
        runBatch();
        await settle();
        expect(emojiState?.emojiLoadStateByUrl[URL_A]).toBeUndefined();
        expect(emojiState?.emojiImageMetaByUrl[URL_A]).toBeUndefined();
    });

    it("onStateChanged に更新された URL のみを渡し、他 URL の購読者を再評価しない", async () => {
        const stored = deferred<Record<string, { url: string; width: number; height: number; aspectRatio: number }>>();
        const loadA = deferred<PreloadedCustomEmojiImageResult>();
        const loadB = deferred<PreloadedCustomEmojiImageResult>();
        mocks.getMany.mockReturnValue(stored.promise);
        mocks.preload.mockImplementation((url: string) => url === URL_A ? loadA.promise : loadB.promise);
        const onStateChanged = vi.fn();
        const onObservedUrlRead = vi.fn();
        render(PostHistoryEmojiStateHarness, {
            props: {
                urls: [URL_A, URL_B],
                observeUrl: URL_B,
                onObservedUrlRead,
                onStateChanged,
                onReady: () => undefined,
            },
        });
        await settle();
        expect(onStateChanged).toHaveBeenCalledTimes(1);
        expect(onStateChanged).toHaveBeenLastCalledWith([URL_A, URL_B]);
        expect(onObservedUrlRead).toHaveBeenCalledTimes(1);

        // Hydration for URL_A only notifies URL_A and does not re-evaluate URL_B subscriber.
        stored.resolve({ [URL_A]: { url: URL_A, width: 40, height: 20, aspectRatio: 2 } });
        await settle();
        expect(onStateChanged).toHaveBeenCalledTimes(2);
        expect(onStateChanged).toHaveBeenLastCalledWith([URL_A]);
        expect(onObservedUrlRead).toHaveBeenCalledTimes(1);

        // Load completion for URL_A only notifies URL_A and does not re-evaluate URL_B subscriber.
        loadA.resolve({ ready: true, width: 40, height: 20, aspectRatio: 2 });
        await settle();
        runBatch();
        await settle();
        expect(onStateChanged).toHaveBeenCalledTimes(3);
        expect(onStateChanged).toHaveBeenLastCalledWith([URL_A]);
        expect(onObservedUrlRead).toHaveBeenCalledTimes(1);

        // Load completion for URL_B notifies URL_B and updates URL_B subscriber.
        loadB.resolve({ ready: true, width: 30, height: 10, aspectRatio: 3 });
        await settle();
        runBatch();
        await settle();
        expect(onStateChanged).toHaveBeenCalledTimes(4);
        expect(onStateChanged).toHaveBeenLastCalledWith([URL_B]);
        expect(onObservedUrlRead).toHaveBeenCalledTimes(2);
        expect(onObservedUrlRead).toHaveBeenLastCalledWith({ state: "ready", aspectRatio: 3 });
    });
});
