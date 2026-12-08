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
} from "../../components/BlurhashPlaceholder.svelte";

const RENDER_SIZE = 32;
let hashSequence = 0;

/** モジュール共有キャッシュがテスト間で残るため、テストごとに一意なハッシュを使う。 */
function uniqueHash(label = "hash"): string {
    hashSequence += 1;
    return `${label}-${hashSequence}`;
}

function dataUrlFor(hash: string): string {
    return `data:image/png;base64,${hash}`;
}

async function flushDecodes(): Promise<void> {
    for (let i = 0; i < 5; i += 1) {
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

function decodedHashes(): string[] {
    return blurhashMock.decode.mock.calls.map(([hash]) => hash as string);
}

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
    getContextSpy.mockRestore();
    toDataUrlSpy.mockRestore();
});

describe("BlurhashPlaceholder", () => {
    describe("既存仕様", () => {
        it("blurhash を 32x32 でデコードし ready クラスと CSS カスタムプロパティを設定する", async () => {
            const hash = uniqueHash();
            const { container } = render(BlurhashPlaceholder, {
                blurhash: hash,
                className: "extra-class",
            });
            const element = getPlaceholder(container);

            expect(element.getAttribute("aria-hidden")).toBe("true");
            expect(element.classList.contains("extra-class")).toBe(true);
            expect(element.classList.contains("blurhash-placeholder-ready")).toBe(false);

            await flushDecodes();

            expect(blurhashMock.decode).toHaveBeenCalledWith(hash, RENDER_SIZE, RENDER_SIZE);
            expect(element.classList.contains("blurhash-placeholder-ready")).toBe(true);
            expect(element.style.getPropertyValue("--blurhash-placeholder-image")).toBe(
                `url("${dataUrlFor(hash)}")`,
            );
        });

        it("className 未指定時は class 属性に余分な空白を含めない", () => {
            const { container } = render(BlurhashPlaceholder, {});
            expect(getPlaceholder(container).getAttribute("class")).toMatch(
                /^blurhash-placeholder( svelte-[\w-]+)?$/,
            );
        });

        it.each([
            ["undefined", undefined],
            ["空文字", ""],
            ["空白のみ", "   \t\n"],
        ])("blurhash が %s のときはデコードせずフォールバック表示のまま", async (_label, blurhash) => {
            const { container } = render(BlurhashPlaceholder, { blurhash });
            await flushDecodes();

            const element = getPlaceholder(container);
            expect(blurhashMock.decode).not.toHaveBeenCalled();
            expect(element.classList.contains("blurhash-placeholder-ready")).toBe(false);
            expect(element.getAttribute("style") ?? "").toBe("");
        });

        it("前後の空白を除いたハッシュでデコードする", async () => {
            const hash = uniqueHash();
            const { container } = render(BlurhashPlaceholder, { blurhash: `  ${hash}\n` });
            await flushDecodes();

            expect(decodedHashes()).toEqual([hash]);
            expect(getPlaceholder(container).classList.contains("blurhash-placeholder-ready")).toBe(true);
        });

        it("不正な blurhash でデコードが例外を投げてもフォールバック表示を維持し例外を送出しない", async () => {
            blurhashMock.decode.mockImplementation(() => {
                throw new Error("invalid blurhash");
            });
            const { container } = render(BlurhashPlaceholder, { blurhash: uniqueHash("invalid") });
            await flushDecodes();

            const element = getPlaceholder(container);
            expect(blurhashMock.decode).toHaveBeenCalledTimes(1);
            expect(element.classList.contains("blurhash-placeholder-ready")).toBe(false);
            expect(element.getAttribute("style") ?? "").toBe("");
        });

        it("canvas 2D コンテキストを取得できない環境ではフォールバック表示を維持する", async () => {
            getContextSpy.mockImplementation(() => null);
            const { container } = render(BlurhashPlaceholder, { blurhash: uniqueHash() });
            await flushDecodes();

            expect(getPlaceholder(container).classList.contains("blurhash-placeholder-ready")).toBe(false);
            expect(toDataUrlSpy).not.toHaveBeenCalled();
        });
    });

    describe("非同期競合・連続操作", () => {
        it("解決前に blurhash を切り替えると古い結果で上書きされない", async () => {
            const first = uniqueHash("first");
            const second = uniqueHash("second");
            const { container, rerender } = render(BlurhashPlaceholder, { blurhash: first });
            await rerender({ blurhash: second });
            await flushDecodes();

            expect(getPlaceholder(container).style.getPropertyValue("--blurhash-placeholder-image")).toBe(
                `url("${dataUrlFor(second)}")`,
            );
        });

        it("解決前に blurhash を外すと ready にならない", async () => {
            const { container, rerender } = render(BlurhashPlaceholder, { blurhash: uniqueHash() });
            await rerender({ blurhash: undefined });
            await flushDecodes();

            const element = getPlaceholder(container);
            expect(element.classList.contains("blurhash-placeholder-ready")).toBe(false);
            expect(element.getAttribute("style") ?? "").toBe("");
        });

        it("表示済みの状態から blurhash を外すとフォールバックに戻る", async () => {
            const { container, rerender } = render(BlurhashPlaceholder, { blurhash: uniqueHash() });
            await flushDecodes();
            expect(getPlaceholder(container).classList.contains("blurhash-placeholder-ready")).toBe(true);

            await rerender({ blurhash: "" });
            expect(getPlaceholder(container).classList.contains("blurhash-placeholder-ready")).toBe(false);
        });

        it("解決前にアンマウントしても例外を送出しない", async () => {
            const { unmount } = render(BlurhashPlaceholder, { blurhash: uniqueHash() });
            unmount();
            await expect(flushDecodes()).resolves.toBeUndefined();
        });
    });

    describe("インスタンス間キャッシュ (#663)", () => {
        it("同じ blurhash を持つ複数インスタンスを同時にマウントしてもデコードは1回だけ", async () => {
            const hash = uniqueHash("shared");
            const rendered = Array.from({ length: 5 }, () =>
                render(BlurhashPlaceholder, { blurhash: hash }),
            );
            await flushDecodes();

            expect(decodedHashes()).toEqual([hash]);
            for (const { container } of rendered) {
                expect(getPlaceholder(container).classList.contains("blurhash-placeholder-ready")).toBe(true);
            }
        });

        it("アンマウント後に同じ blurhash で再マウントしても再デコードしない", async () => {
            const hash = uniqueHash("remount");
            const first = render(BlurhashPlaceholder, { blurhash: hash });
            await flushDecodes();
            first.unmount();

            const second = render(BlurhashPlaceholder, { blurhash: hash });
            await flushDecodes();

            expect(decodedHashes()).toEqual([hash]);
            expect(getPlaceholder(second.container).style.getPropertyValue("--blurhash-placeholder-image")).toBe(
                `url("${dataUrlFor(hash)}")`,
            );
        });

        it("空白違いの同一ハッシュはキャッシュを共有する", async () => {
            const hash = uniqueHash("trim");
            render(BlurhashPlaceholder, { blurhash: hash });
            render(BlurhashPlaceholder, { blurhash: ` ${hash} ` });
            await flushDecodes();

            expect(decodedHashes()).toEqual([hash]);
        });

        it("デコード失敗もキャッシュし、同じ不正ハッシュを再デコードしない", async () => {
            blurhashMock.decode.mockImplementation(() => {
                throw new Error("invalid blurhash");
            });
            const hash = uniqueHash("invalid-cached");
            render(BlurhashPlaceholder, { blurhash: hash }).unmount();
            await flushDecodes();
            const { container } = render(BlurhashPlaceholder, { blurhash: hash });
            await flushDecodes();

            expect(blurhashMock.decode).toHaveBeenCalledTimes(1);
            expect(getPlaceholder(container).classList.contains("blurhash-placeholder-ready")).toBe(false);
        });

        it("キャッシュ上限を超えると最も古いエントリを破棄し、新しいエントリは保持する", async () => {
            const hashes = Array.from({ length: BLURHASH_DATA_URL_CACHE_LIMIT + 1 }, () =>
                uniqueHash("bounded"),
            );
            for (const hash of hashes) {
                render(BlurhashPlaceholder, { blurhash: hash }).unmount();
                await flushDecodes();
            }
            expect(blurhashMock.decode).toHaveBeenCalledTimes(hashes.length);

            blurhashMock.decode.mockClear();
            render(BlurhashPlaceholder, { blurhash: hashes[hashes.length - 1] }).unmount();
            await flushDecodes();
            expect(blurhashMock.decode).not.toHaveBeenCalled();

            render(BlurhashPlaceholder, { blurhash: hashes[0] }).unmount();
            await flushDecodes();
            expect(decodedHashes()).toEqual([hashes[0]]);
        });
    });
});
