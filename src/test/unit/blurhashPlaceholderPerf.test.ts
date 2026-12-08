import { render } from "@testing-library/svelte";
import { tick } from "svelte";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const blurhashMock = vi.hoisted(() => ({
    decode: vi.fn(),
    lastDecodedHash: "",
}));

vi.mock("blurhash", () => ({
    decode: blurhashMock.decode,
}));

import BlurhashPlaceholder, {
    BLURHASH_DATA_URL_CACHE_LIMIT,
    BLURHASH_DECODE_BATCH_SIZE,
} from "../../components/BlurhashPlaceholder.svelte";

let hashSequence = 0;

function uniqueHash(label = "perf"): string {
    hashSequence += 1;
    return `${label}-${hashSequence}`;
}

function dataUrlFor(hash: string): string {
    return `data:image/png;base64,${hash}`;
}

async function flushMicrotasks(): Promise<void> {
    for (let i = 0; i < 6; i += 1) {
        await Promise.resolve();
    }
    await tick();
}

function getPlaceholder(container: HTMLElement): HTMLElement {
    const element = container.querySelector<HTMLElement>(".blurhash-placeholder");
    if (!element) {
        throw new Error("blurhash placeholder not rendered");
    }
    return element;
}

describe("BlurhashPlaceholder パフォーマンス最適化 (#663)", () => {
    let getContextSpy: ReturnType<typeof vi.spyOn>;
    let toDataUrlSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        blurhashMock.decode.mockReset();
        blurhashMock.decode.mockImplementation(
            (hash: string, width: number, height: number) => {
                blurhashMock.lastDecodedHash = hash;
                return new Uint8ClampedArray(width * height * 4);
            },
        );

        getContextSpy = vi
            .spyOn(HTMLCanvasElement.prototype, "getContext")
            .mockImplementation(
                () =>
                    ({
                        createImageData: (width: number, height: number) => ({
                            data: new Uint8ClampedArray(width * height * 4),
                        }),
                        putImageData: vi.fn(),
                    }) as unknown as CanvasRenderingContext2D,
            );
        toDataUrlSpy = vi
            .spyOn(HTMLCanvasElement.prototype, "toDataURL")
            .mockImplementation(() => dataUrlFor(blurhashMock.lastDecodedHash));
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.unstubAllGlobals();
        getContextSpy.mockRestore();
        toDataUrlSpy.mockRestore();
    });

    it("キャッシュヒット後の再マウントではマイクロタスク待ちなしで初回描画から ready になる", async () => {
        const hash = uniqueHash("sync-remount");
        const first = render(BlurhashPlaceholder, { blurhash: hash });
        await flushMicrotasks();
        first.unmount();

        blurhashMock.decode.mockClear();
        const second = render(BlurhashPlaceholder, { blurhash: hash });
        const element = getPlaceholder(second.container);

        expect(element.classList.contains("blurhash-placeholder-ready")).toBe(true);
        expect(
            element.style.getPropertyValue("--blurhash-placeholder-image"),
        ).toBe(`url("${dataUrlFor(hash)}")`);
        expect(blurhashMock.decode).not.toHaveBeenCalled();

        second.unmount();
    });

    it("キャッシュ済みハッシュ間の prop 切替でフォールバックへのちらつきを起こさない", async () => {
        const hashA = uniqueHash("switch-a");
        const hashB = uniqueHash("switch-b");

        render(BlurhashPlaceholder, { blurhash: hashA }).unmount();
        await flushMicrotasks();
        render(BlurhashPlaceholder, { blurhash: hashB }).unmount();
        await flushMicrotasks();

        const { container, rerender, unmount } = render(BlurhashPlaceholder, {
            blurhash: hashA,
        });
        const element = getPlaceholder(container);
        expect(element.classList.contains("blurhash-placeholder-ready")).toBe(true);

        let fallbackFlashCount = 0;
        const observer = new MutationObserver(() => {
            if (
                !element.classList.contains("blurhash-placeholder-ready") ||
                element.style.getPropertyValue("--blurhash-placeholder-image") === ""
            ) {
                fallbackFlashCount += 1;
            }
        });
        observer.observe(element, {
            attributes: true,
            attributeFilter: ["class", "style"],
        });

        await rerender({ blurhash: hashB });
        await flushMicrotasks();
        observer.disconnect();

        expect(fallbackFlashCount).toBe(0);
        expect(element.classList.contains("blurhash-placeholder-ready")).toBe(true);
        expect(
            element.style.getPropertyValue("--blurhash-placeholder-image"),
        ).toBe(`url("${dataUrlFor(hashB)}")`);

        unmount();
    });

    it("20件同時マウント時に1フレームあたり BLURHASH_DECODE_BATCH_SIZE 件ずつデコードを分割する", async () => {
        const rafQueue: FrameRequestCallback[] = [];
        vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
            rafQueue.push(cb);
            return rafQueue.length;
        });

        const hashes = Array.from({ length: 20 }, () => uniqueHash("chunked"));
        const mounted = hashes.map((hash) =>
            render(BlurhashPlaceholder, { blurhash: hash }),
        );

        await flushMicrotasks();
        expect(blurhashMock.decode).toHaveBeenCalledTimes(BLURHASH_DECODE_BATCH_SIZE);
        expect(rafQueue).toHaveLength(1);

        const readyCountAfterFirstTurn = mounted.filter(({ container }) =>
            getPlaceholder(container).classList.contains("blurhash-placeholder-ready"),
        ).length;
        expect(readyCountAfterFirstTurn).toBe(BLURHASH_DECODE_BATCH_SIZE);

        let frame = 1;
        while (rafQueue.length > 0) {
            frame += 1;
            const callbacks = rafQueue.splice(0, rafQueue.length);
            for (const cb of callbacks) {
                cb(performance.now());
            }
            await flushMicrotasks();
            expect(blurhashMock.decode).toHaveBeenCalledTimes(
                Math.min(frame * BLURHASH_DECODE_BATCH_SIZE, hashes.length),
            );
        }

        expect(frame).toBe(Math.ceil(hashes.length / BLURHASH_DECODE_BATCH_SIZE));
        expect(blurhashMock.decode).toHaveBeenCalledTimes(hashes.length);
        for (const { container, unmount } of mounted) {
            expect(
                getPlaceholder(container).classList.contains("blurhash-placeholder-ready"),
            ).toBe(true);
            unmount();
        }
    });

    it("後続フレーム待機中の同一ハッシュを追加マウントしても重複デコードしない", async () => {
        const rafQueue: FrameRequestCallback[] = [];
        vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
            rafQueue.push(cb);
            return rafQueue.length;
        });

        const hashes = Array.from(
            { length: BLURHASH_DECODE_BATCH_SIZE + 2 },
            () => uniqueHash("queued-shared"),
        );
        const queuedTargetHash = hashes[hashes.length - 1];
        const mounted = hashes.map((hash) =>
            render(BlurhashPlaceholder, { blurhash: hash }),
        );

        const duplicateTarget = render(BlurhashPlaceholder, {
            blurhash: queuedTargetHash,
        });

        await flushMicrotasks();
        expect(blurhashMock.decode).toHaveBeenCalledTimes(BLURHASH_DECODE_BATCH_SIZE);
        expect(rafQueue).toHaveLength(1);

        const callbacks = rafQueue.splice(0, rafQueue.length);
        for (const cb of callbacks) {
            cb(performance.now());
        }
        await flushMicrotasks();

        expect(blurhashMock.decode).toHaveBeenCalledTimes(hashes.length);
        expect(
            blurhashMock.decode.mock.calls.filter(
                ([hash]) => hash === queuedTargetHash,
            ),
        ).toHaveLength(1);
        expect(
            getPlaceholder(duplicateTarget.container).style.getPropertyValue(
                "--blurhash-placeholder-image",
            ),
        ).toBe(`url("${dataUrlFor(queuedTargetHash)}")`);

        duplicateTarget.unmount();
        for (const m of mounted) {
            m.unmount();
        }
    });

    it("20件デコードしてもスクラッチ canvas と ImageData を再利用する", async () => {
        const rafQueue: FrameRequestCallback[] = [];
        vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
            rafQueue.push(cb);
            return rafQueue.length;
        });

        const createImageDataMock = vi.fn((width: number, height: number) => ({
            data: new Uint8ClampedArray(width * height * 4),
        }));
        const putImageDataMock = vi.fn();
        const persistentContext = {
            createImageData: createImageDataMock,
            putImageData: putImageDataMock,
        } as unknown as CanvasRenderingContext2D;
        getContextSpy.mockImplementation(() => persistentContext);

        const origCreateElement = document.createElement.bind(document);
        const createElementSpy = vi
            .spyOn(document, "createElement")
            .mockImplementation(((
                tagName: string,
                options?: ElementCreationOptions,
            ) => origCreateElement(tagName, options)) as typeof document.createElement);

        try {
            const hashes = Array.from({ length: 20 }, () => uniqueHash("scratch"));
            const mounted = hashes.map((hash) =>
                render(BlurhashPlaceholder, { blurhash: hash }),
            );

            await flushMicrotasks();
            while (rafQueue.length > 0) {
                const callbacks = rafQueue.splice(0, rafQueue.length);
                for (const cb of callbacks) {
                    cb(performance.now());
                }
                await flushMicrotasks();
            }

            const canvasCreations = createElementSpy.mock.calls.filter(
                ([tagName]) => tagName === "canvas",
            ).length;
            expect(canvasCreations).toBeLessThanOrEqual(1);
            expect(createImageDataMock).toHaveBeenCalledTimes(1);
            expect(putImageDataMock).toHaveBeenCalledTimes(20);

            for (const m of mounted) {
                m.unmount();
            }
        } finally {
            createElementSpy.mockRestore();
        }
    });

    it("LRU キャッシュにより再アクセスされた古いエントリを保持し、未アクセス最古エントリを破棄する", async () => {
        const hashes = Array.from(
            { length: BLURHASH_DATA_URL_CACHE_LIMIT },
            () => uniqueHash("lru"),
        );
        for (const hash of hashes) {
            render(BlurhashPlaceholder, { blurhash: hash }).unmount();
            await flushMicrotasks();
        }

        // 先頭 (hashes[0]) を再アクセスして MRU に昇格させる
        render(BlurhashPlaceholder, { blurhash: hashes[0] }).unmount();
        await flushMicrotasks();

        // 上限 + 1 件目を追加し、LRU である hashes[1] を追い出す
        const overflowHash = uniqueHash("lru-overflow");
        render(BlurhashPlaceholder, { blurhash: overflowHash }).unmount();
        await flushMicrotasks();

        blurhashMock.decode.mockClear();

        render(BlurhashPlaceholder, { blurhash: hashes[0] }).unmount();
        await flushMicrotasks();
        expect(blurhashMock.decode).not.toHaveBeenCalled();

        render(BlurhashPlaceholder, { blurhash: hashes[1] }).unmount();
        await flushMicrotasks();
        expect(blurhashMock.decode).toHaveBeenCalledTimes(1);
        expect(blurhashMock.decode).toHaveBeenCalledWith(hashes[1], 32, 32);
    });

    it("フレーム待機中に A→B→A と切り替えても最終的に A を表示し、A のデコードは1回だけ", async () => {
        const rafQueue: FrameRequestCallback[] = [];
        vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
            rafQueue.push(cb);
            return rafQueue.length;
        });

        const fillers = Array.from({ length: BLURHASH_DECODE_BATCH_SIZE }, () =>
            uniqueHash("switch-filler"),
        );
        const mountedFillers = fillers.map((hash) =>
            render(BlurhashPlaceholder, { blurhash: hash }),
        );
        const hashA = uniqueHash("switch-queued-a");
        const hashB = uniqueHash("switch-queued-b");
        const { container, rerender, unmount } = render(BlurhashPlaceholder, {
            blurhash: hashA,
        });
        await rerender({ blurhash: hashB });
        await rerender({ blurhash: hashA });

        await flushMicrotasks();
        const element = getPlaceholder(container);
        expect(element.classList.contains("blurhash-placeholder-ready")).toBe(false);

        while (rafQueue.length > 0) {
            for (const cb of rafQueue.splice(0, rafQueue.length)) {
                cb(performance.now());
            }
            await flushMicrotasks();
        }

        expect(
            element.style.getPropertyValue("--blurhash-placeholder-image"),
        ).toBe(`url("${dataUrlFor(hashA)}")`);
        expect(
            blurhashMock.decode.mock.calls.filter(([hash]) => hash === hashA),
        ).toHaveLength(1);

        unmount();
        for (const m of mountedFillers) {
            m.unmount();
        }
    });

    it("デコード待ちの間に LRU で破棄されても待機中インスタンスは表示され、破棄済みエントリは再登録しない", async () => {
        const rafQueue: FrameRequestCallback[] = [];
        vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
            rafQueue.push(cb);
            return rafQueue.length;
        });

        const fillers = Array.from({ length: BLURHASH_DECODE_BATCH_SIZE }, () =>
            uniqueHash("evict-filler"),
        );
        const mountedFillers = fillers.map((hash) =>
            render(BlurhashPlaceholder, { blurhash: hash }),
        );
        const evictedHash = uniqueHash("evicted-pending");
        const waiting = render(BlurhashPlaceholder, { blurhash: evictedHash });
        // evictedHash より新しいエントリで上限を埋め、デコード待ちのまま破棄させる
        const overflow = Array.from({ length: BLURHASH_DATA_URL_CACHE_LIMIT }, () =>
            uniqueHash("evict-overflow"),
        );
        const mountedOverflow = overflow.map((hash) =>
            render(BlurhashPlaceholder, { blurhash: hash }),
        );

        await flushMicrotasks();
        while (rafQueue.length > 0) {
            for (const cb of rafQueue.splice(0, rafQueue.length)) {
                cb(performance.now());
            }
            await flushMicrotasks();
        }

        expect(
            getPlaceholder(waiting.container).style.getPropertyValue(
                "--blurhash-placeholder-image",
            ),
        ).toBe(`url("${dataUrlFor(evictedHash)}")`);

        for (const m of [...mountedFillers, waiting, ...mountedOverflow]) {
            m.unmount();
        }

        blurhashMock.decode.mockClear();
        render(BlurhashPlaceholder, { blurhash: evictedHash }).unmount();
        await flushMicrotasks();
        expect(blurhashMock.decode).toHaveBeenCalledTimes(1);
        expect(blurhashMock.decode).toHaveBeenCalledWith(evictedHash, 32, 32);
    });

    it("requestAnimationFrame が利用できない環境でも setTimeout フォールバックで残りをデコードする", async () => {
        vi.stubGlobal("requestAnimationFrame", undefined);
        vi.useFakeTimers();

        const hashes = Array.from(
            { length: BLURHASH_DECODE_BATCH_SIZE + 2 },
            () => uniqueHash("no-raf"),
        );
        const mounted = hashes.map((hash) =>
            render(BlurhashPlaceholder, { blurhash: hash }),
        );

        await flushMicrotasks();
        expect(blurhashMock.decode).toHaveBeenCalledTimes(BLURHASH_DECODE_BATCH_SIZE);

        await vi.runOnlyPendingTimersAsync();
        await flushMicrotasks();

        expect(blurhashMock.decode).toHaveBeenCalledTimes(hashes.length);
        for (const { container, unmount } of mounted) {
            expect(
                getPlaceholder(container).classList.contains("blurhash-placeholder-ready"),
            ).toBe(true);
            unmount();
        }
    });
});
