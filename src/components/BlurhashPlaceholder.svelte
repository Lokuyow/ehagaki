<script module lang="ts">
    import { decode } from "blurhash";

    const BLURHASH_RENDER_SIZE = 32;

    /** 全インスタンスで共有するデコード結果キャッシュの上限件数（超過時は LRU で破棄）。 */
    export const BLURHASH_DATA_URL_CACHE_LIMIT = 256;

    /** 1 タスク / 1 フレームあたりに実行する未キャッシュデコードの上限件数。 */
    export const BLURHASH_DECODE_BATCH_SIZE = 4;

    /** 解決済みは data URL（失敗時は `null`）、デコード待ちは `Promise`。 */
    type BlurhashCacheEntry = Promise<string | null> | string | null;

    interface DecodeJob {
        hash: string;
        pending: Promise<string | null>;
        resolve: (dataUrl: string | null) => void;
    }

    /** Map の挿入順を LRU 順として使う（先頭が最も古い）。 */
    const blurhashDataUrlCache = new Map<string, BlurhashCacheEntry>();

    const decodeQueue: DecodeJob[] = [];
    let isDecodeFlushScheduled = false;

    let scratchCanvas: HTMLCanvasElement | null = null;
    let scratchImageData: ImageData | null = null;
    let scratchImageDataContext: CanvasRenderingContext2D | null = null;

    function markCacheEntryRecentlyUsed(
        hash: string,
        entry: BlurhashCacheEntry,
    ): void {
        blurhashDataUrlCache.delete(hash);
        blurhashDataUrlCache.set(hash, entry);
    }

    function setCacheEntry(hash: string, entry: BlurhashCacheEntry): void {
        markCacheEntryRecentlyUsed(hash, entry);
        while (blurhashDataUrlCache.size > BLURHASH_DATA_URL_CACHE_LIMIT) {
            const oldestHash = blurhashDataUrlCache.keys().next().value;
            if (oldestHash === undefined) {
                break;
            }
            blurhashDataUrlCache.delete(oldestHash);
        }
    }

    /** 解決済みのキャッシュ値を同期的に返す。未登録・デコード待ちは `undefined`。 */
    function peekResolvedBlurhashDataUrl(
        hash: string,
    ): string | null | undefined {
        if (!hash) {
            return undefined;
        }
        const cached = blurhashDataUrlCache.get(hash);
        return cached instanceof Promise ? undefined : cached;
    }

    function getScratchCanvas(): HTMLCanvasElement | null {
        if (typeof document === "undefined") {
            return null;
        }
        if (!scratchCanvas || scratchCanvas.ownerDocument !== document) {
            scratchCanvas = document.createElement("canvas");
            scratchCanvas.width = BLURHASH_RENDER_SIZE;
            scratchCanvas.height = BLURHASH_RENDER_SIZE;
            scratchImageData = null;
            scratchImageDataContext = null;
        }
        return scratchCanvas;
    }

    function getScratchImageData(
        context: CanvasRenderingContext2D,
    ): ImageData {
        if (!scratchImageData || scratchImageDataContext !== context) {
            scratchImageData = context.createImageData(
                BLURHASH_RENDER_SIZE,
                BLURHASH_RENDER_SIZE,
            );
            scratchImageDataContext = context;
        }
        return scratchImageData;
    }

    /** 不正なハッシュや canvas 非対応環境では例外を投げずに `null` を返す。 */
    function decodeBlurhashToDataUrl(hash: string): string | null {
        try {
            const canvas = getScratchCanvas();
            const context = canvas?.getContext("2d");
            if (!canvas || !context) {
                return null;
            }
            const imageData = getScratchImageData(context);
            imageData.data.set(
                decode(hash, BLURHASH_RENDER_SIZE, BLURHASH_RENDER_SIZE),
            );
            context.putImageData(imageData, 0, 0);
            return canvas.toDataURL("image/png");
        } catch {
            return null;
        }
    }

    function scheduleDecodeFlush(nextFrame: boolean): void {
        isDecodeFlushScheduled = true;
        if (!nextFrame) {
            queueMicrotask(flushDecodeQueue);
        } else if (typeof requestAnimationFrame === "function") {
            requestAnimationFrame(flushDecodeQueue);
        } else {
            setTimeout(flushDecodeQueue, 0);
        }
    }

    /**
     * キューの先頭から最大 BLURHASH_DECODE_BATCH_SIZE 件をデコードする。
     * 残りがあれば次フレームに回し、1 タスクでメインスレッドを占有しないようにする。
     */
    function flushDecodeQueue(): void {
        isDecodeFlushScheduled = false;

        for (const job of decodeQueue.splice(0, BLURHASH_DECODE_BATCH_SIZE)) {
            const dataUrl = decodeBlurhashToDataUrl(job.hash);
            // デコード待ちの間に LRU で破棄されたエントリは再登録しない。
            if (blurhashDataUrlCache.get(job.hash) === job.pending) {
                blurhashDataUrlCache.set(job.hash, dataUrl);
            }
            job.resolve(dataUrl);
        }

        if (decodeQueue.length > 0) {
            scheduleDecodeFlush(true);
        }
    }

    /** 同一ハッシュのデコード待ちは同じ Promise を共有する。 */
    function resolveBlurhashDataUrl(hash: string): Promise<string | null> {
        if (!hash || typeof document === "undefined") {
            return Promise.resolve(null);
        }

        const cached = blurhashDataUrlCache.get(hash);
        if (cached !== undefined) {
            markCacheEntryRecentlyUsed(hash, cached);
            return Promise.resolve(cached);
        }

        let resolve!: (dataUrl: string | null) => void;
        const pending = new Promise<string | null>((resolvePending) => {
            resolve = resolvePending;
        });
        setCacheEntry(hash, pending);
        decodeQueue.push({ hash, pending, resolve });

        // 最初のバッチは描画前に処理し、少数マウント時の表示遅延を増やさない。
        if (!isDecodeFlushScheduled) {
            scheduleDecodeFlush(false);
        }
        return pending;
    }
</script>

<script lang="ts">
    interface Props {
        blurhash?: string;
        className?: string;
    }

    let { blurhash = undefined, className = "" }: Props = $props();

    const normalizedBlurhash = $derived(blurhash?.trim() ?? "");
    const syncCachedDataUrl = $derived(
        peekResolvedBlurhashDataUrl(normalizedBlurhash),
    );
    let asyncDecoded = $state<{ hash: string; dataUrl: string | null } | null>(
        null,
    );

    const previewDataUrl = $derived.by(() => {
        if (!normalizedBlurhash) {
            return null;
        }
        if (syncCachedDataUrl !== undefined) {
            return syncCachedDataUrl;
        }
        return asyncDecoded?.hash === normalizedBlurhash
            ? asyncDecoded.dataUrl
            : null;
    });

    const backgroundStyle = $derived.by(() =>
        previewDataUrl
            ? `--blurhash-placeholder-image: url("${previewDataUrl}");`
            : "",
    );

    $effect(() => {
        const nextBlurhash = normalizedBlurhash;
        if (!nextBlurhash) {
            asyncDecoded = null;
            return;
        }

        const cachedDataUrl = peekResolvedBlurhashDataUrl(nextBlurhash);
        if (cachedDataUrl !== undefined) {
            // 表示は syncCachedDataUrl が同期的に担うため、LRU 順の更新だけ行う。
            markCacheEntryRecentlyUsed(nextBlurhash, cachedDataUrl);
            asyncDecoded = null;
            return;
        }

        if (typeof document === "undefined") {
            return;
        }

        let isActive = true;

        void resolveBlurhashDataUrl(nextBlurhash).then((dataUrl) => {
            if (!isActive) {
                return;
            }

            asyncDecoded = { hash: nextBlurhash, dataUrl };
        });

        return () => {
            isActive = false;
        };
    });
</script>

<div
    class={`blurhash-placeholder ${className}`.trim()}
    class:blurhash-placeholder-ready={Boolean(previewDataUrl)}
    style={backgroundStyle}
    aria-hidden="true"
></div>

<style>
    .blurhash-placeholder {
        position: absolute;
        inset: 0;
        z-index: 0;
        border-radius: inherit;
        overflow: hidden;
        background: radial-gradient(
                circle at top left,
                rgba(255, 255, 255, 0.2),
                transparent 48%
            ),
            linear-gradient(
                135deg,
                color-mix(in srgb, var(--background-color, #fff) 24%, #000 76%),
                color-mix(in srgb, var(--background-color, #fff) 8%, #000 92%)
            );
        background-position: center;
        background-repeat: no-repeat;
        background-size: cover;
    }

    .blurhash-placeholder-ready {
        background-image: var(--blurhash-placeholder-image);
    }

    .blurhash-placeholder::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.08),
            rgba(0, 0, 0, 0.28)
        );
    }

    :global(:root.dark .ehagaki-app-root) .blurhash-placeholder::after,
    :global(:host(.dark) .ehagaki-app-root) .blurhash-placeholder::after {
        background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.14),
            rgba(0, 0, 0, 0.38)
        );
    }
</style>
