<script module lang="ts">
    import { decode } from "blurhash";

    const BLURHASH_RENDER_SIZE = 32;

    /** 全インスタンスで共有するデコード結果キャッシュの上限件数（超過時は LRU で破棄）。 */
    export const BLURHASH_DATA_URL_CACHE_LIMIT = 256;

    /** 1 タスク / 1 フレームあたりに実行する未キャッシュデコードの上限件数。 */
    export const BLURHASH_DECODE_BATCH_SIZE = 4;

    interface PendingDecodeJob {
        hash: string;
        pending: Promise<string | null>;
        resolve: (value: string | null) => void;
    }

    const blurhashDataUrlCache = new Map<
        string,
        Promise<string | null> | string | null
    >();

    const pendingDecodeQueue: Array<PendingDecodeJob | undefined> = [];
    let queueHead = 0;
    let schedulerState: "idle" | "microtask" | "frame" = "idle";

    let scratchCanvas: HTMLCanvasElement | null = null;
    let scratchImageData: ImageData | null = null;
    let scratchImageDataContext: CanvasRenderingContext2D | null = null;

    function touchCachedBlurhashEntry(
        hash: string,
        value: Promise<string | null> | string | null,
    ): void {
        blurhashDataUrlCache.delete(hash);
        blurhashDataUrlCache.set(hash, value);
    }

    function setCachedBlurhashDataUrl(
        hash: string,
        value: Promise<string | null> | string | null,
    ): void {
        blurhashDataUrlCache.delete(hash);
        blurhashDataUrlCache.set(hash, value);
        while (blurhashDataUrlCache.size > BLURHASH_DATA_URL_CACHE_LIMIT) {
            const oldestHash = blurhashDataUrlCache.keys().next().value;
            if (oldestHash === undefined) {
                break;
            }
            blurhashDataUrlCache.delete(oldestHash);
        }
    }

    function peekResolvedBlurhashDataUrl(
        hash: string,
    ): string | null | undefined {
        if (!hash) {
            return undefined;
        }
        const cached = blurhashDataUrlCache.get(hash);
        if (cached === undefined || cached instanceof Promise) {
            return undefined;
        }
        return cached;
    }

    function getScratchCanvas(): HTMLCanvasElement | null {
        if (typeof document === "undefined") {
            return null;
        }
        if (!scratchCanvas || scratchCanvas.ownerDocument !== document) {
            const canvas = document.createElement("canvas");
            canvas.width = BLURHASH_RENDER_SIZE;
            canvas.height = BLURHASH_RENDER_SIZE;
            scratchCanvas = canvas;
            scratchImageData = null;
            scratchImageDataContext = null;
        }
        return scratchCanvas;
    }

    function decodeBlurhashToDataUrl(normalizedHash: string): string | null {
        try {
            const canvas = getScratchCanvas();
            if (!canvas) {
                return null;
            }
            const context = canvas.getContext("2d");
            if (!context) {
                return null;
            }
            if (!scratchImageData || scratchImageDataContext !== context) {
                scratchImageData = context.createImageData(
                    BLURHASH_RENDER_SIZE,
                    BLURHASH_RENDER_SIZE,
                );
                scratchImageDataContext = context;
            }

            scratchImageData.data.set(
                decode(
                    normalizedHash,
                    BLURHASH_RENDER_SIZE,
                    BLURHASH_RENDER_SIZE,
                ),
            );
            context.putImageData(scratchImageData, 0, 0);
            return canvas.toDataURL("image/png");
        } catch {
            return null;
        }
    }

    function scheduleNextFrameFlush(): void {
        if (typeof requestAnimationFrame === "function") {
            requestAnimationFrame(flushDecodeQueue);
        } else {
            setTimeout(flushDecodeQueue, 0);
        }
    }

    function flushDecodeQueue(): void {
        schedulerState = "idle";
        let processed = 0;

        while (
            processed < BLURHASH_DECODE_BATCH_SIZE &&
            queueHead < pendingDecodeQueue.length
        ) {
            const job = pendingDecodeQueue[queueHead];
            pendingDecodeQueue[queueHead] = undefined;
            queueHead += 1;
            if (!job) {
                continue;
            }
            processed += 1;

            const dataUrl = decodeBlurhashToDataUrl(job.hash);
            // 解決前に上限超過で破棄されたエントリは再登録しない。
            if (blurhashDataUrlCache.get(job.hash) === job.pending) {
                blurhashDataUrlCache.set(job.hash, dataUrl);
            }
            job.resolve(dataUrl);
        }

        if (queueHead < pendingDecodeQueue.length) {
            if (queueHead >= 64 && queueHead * 2 >= pendingDecodeQueue.length) {
                pendingDecodeQueue.splice(0, queueHead);
                queueHead = 0;
            }
            schedulerState = "frame";
            scheduleNextFrameFlush();
        } else {
            pendingDecodeQueue.length = 0;
            queueHead = 0;
        }
    }

    function resolveBlurhashDataUrl(
        normalizedHash: string,
    ): Promise<string | null> {
        if (!normalizedHash || typeof document === "undefined") {
            return Promise.resolve(null);
        }

        const cached = blurhashDataUrlCache.get(normalizedHash);
        if (cached !== undefined) {
            touchCachedBlurhashEntry(normalizedHash, cached);
            return cached instanceof Promise ? cached : Promise.resolve(cached);
        }

        let resolveJob!: (value: string | null) => void;
        const pending = new Promise<string | null>((resolve) => {
            resolveJob = resolve;
        });

        setCachedBlurhashDataUrl(normalizedHash, pending);
        pendingDecodeQueue.push({
            hash: normalizedHash,
            pending,
            resolve: resolveJob,
        });

        if (schedulerState === "idle") {
            schedulerState = "microtask";
            queueMicrotask(flushDecodeQueue);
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

        const cached = blurhashDataUrlCache.get(nextBlurhash);
        if (cached !== undefined && !(cached instanceof Promise)) {
            touchCachedBlurhashEntry(nextBlurhash, cached);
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
