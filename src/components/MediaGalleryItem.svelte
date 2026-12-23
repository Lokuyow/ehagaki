<script lang="ts">
    import type { MediaGalleryItem } from "../lib/types";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import MediaActionButtons from "./MediaActionButtons.svelte";
    import MediaGalleryImage from "./MediaGalleryImage.svelte";
    import { postComponentUIStore } from "../stores/postUIStore.svelte";
    import { _ } from "svelte-i18n";
    import { useLongPress } from "../lib/hooks/useLongPress.svelte";
    import { useMediaLoadState } from "../lib/hooks/useMediaLoadState.svelte";
    import { getAudioDisplayName } from "../lib/utils/audioDisplayName";

    interface Props {
        item: MediaGalleryItem;
        index: number;
        onDelete: (id: string) => void;
        onDragStart: (index: number, event: DragEvent) => void;
        onDragOver: (index: number, event: DragEvent) => void;
        onDragEnd: () => void;
        onDrop: (toIndex: number) => void;
        onTouchDragStart?: (index: number, x: number, y: number) => void;
        disabled?: boolean;
    }

    let {
        item,
        index,
        onDelete,
        onDragStart,
        onDragOver,
        onDragEnd,
        onDrop,
        onTouchDragStart,
        disabled = false,
    }: Props = $props();

    let cardEl: HTMLDivElement | undefined = $state();
    let videoEl: HTMLVideoElement | undefined = $state();

    const mediaLoad = useMediaLoadState();

    // タッチ長押しドラッグ（親コンポーネントに委譲）
    useLongPress(() => cardEl, {
        onLongPress: (x, y) => {
            if (disabled) return;
            onTouchDragStart?.(index, x, y);
        },
    });

    let showActualImage = $derived(
        !item.isPlaceholder && item.type === "image" && !!item.src,
    );

    let showActualVideo = $derived(
        !item.isPlaceholder && item.type === "video" && !!item.src,
    );

    let showActualAudio = $derived(
        !item.isPlaceholder && item.type === "audio" && !!item.src,
    );

    let contextMenuKey = $derived(
        item.type === "audio" ? "audioContextMenu" : "imageContextMenu",
    );

    let placeholderAspectRatio = $derived.by(() => {
        const dims = item.dimensions;
        if (item.isPlaceholder && dims && dims.width > 0 && dims.height > 0) {
            return dims.width / dims.height;
        }
        return undefined;
    });

    function handleImageClick() {
        if (item.isPlaceholder || item.type !== "image") return;
        postComponentUIStore.showImageFullscreen(
            item.src,
            item.alt || "",
            item.id,
        );
    }

    // PC ドラッグ＆ドロップ
    function handleDragStartEvent(event: DragEvent) {
        if (disabled) {
            event.preventDefault();
            return;
        }
        // オーバーレイからのドラッグ時はカード全体をゴースト画像に使用
        if (cardEl && event.dataTransfer) {
            const rect = cardEl.getBoundingClientRect();
            const offsetX = event.clientX - rect.left;
            const offsetY = event.clientY - rect.top;
            event.dataTransfer.setDragImage(cardEl, offsetX, offsetY);
        }
        onDragStart(index, event);
    }

    // オーバーレイクリック時にビデオの再生/停止をトグル
    function handleOverlayClick(event: MouseEvent) {
        event.stopPropagation();
        if (!videoEl) return;
        if (videoEl.paused) {
            videoEl.play();
        } else {
            videoEl.pause();
        }
    }

    function handleDragOverEvent(event: DragEvent) {
        event.preventDefault();
        if (disabled) return;
        onDragOver(index, event);
    }

    function handleDropEvent(event: DragEvent) {
        event.preventDefault();
        if (disabled) return;
        onDrop(index);
    }

    function handleImageKeyDown(event: KeyboardEvent) {
        if (item.type !== "image" || item.isPlaceholder) return;

        if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
            event.preventDefault();
            handleImageClick();
        }
    }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
    bind:this={cardEl}
    class="gallery-item"
    class:is-placeholder={item.isPlaceholder}
    class:is-disabled={disabled}
    draggable={!disabled &&
        ((item.type !== "video" && item.type !== "audio") || item.isPlaceholder)}
    ondragstart={handleDragStartEvent}
    ondragover={handleDragOverEvent}
    ondrop={handleDropEvent}
    ondragend={() => onDragEnd()}
    role="group"
>
    <!-- メディア表示エリア -->
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div
        class={[
            "gallery-item-media",
            { "has-placeholder-dimensions": placeholderAspectRatio !== undefined },
        ]}
        style:--gallery-placeholder-aspect-ratio={placeholderAspectRatio}
        onclick={item.type === "image" && !item.isPlaceholder
            ? handleImageClick
            : undefined}
        role={item.type === "image" && !item.isPlaceholder
            ? "button"
            : undefined}
        tabindex={item.type === "image" && !item.isPlaceholder ? 0 : undefined}
        aria-label={item.alt || item.src}
        onkeydown={handleImageKeyDown}
    >
        {#if item.isPlaceholder}
            <!-- プレースホルダー（アップロード中） -->
            <LoadingPlaceholder
                text={item.type === "video"
                    ? $_("videoNode.uploading")
                    : item.type === "audio"
                      ? $_("audioNode.uploading")
                      : $_("imageNode.uploading")}
                showLoader={true}
            />
        {/if}

        {#if showActualImage}
            <MediaGalleryImage
                src={item.src}
                alt={item.alt || ""}
                class={["gallery-image", { "image-loading": !mediaLoad.isLoaded }]}
                onload={mediaLoad.handleLoad}
                onerror={mediaLoad.handleError}
                oncontextmenu={(e) => e.preventDefault()}
            />
        {/if}

        {#if showActualVideo}
            <div class="video-wrapper">
                <video
                    bind:this={videoEl}
                    src={item.src}
                    controls
                    playsinline
                    autoplay
                    muted
                    loop
                    preload="metadata"
                    class="gallery-video"
                    draggable="false"
                    oncontextmenu={(e) => e.preventDefault()}
                >
                    <track kind="captions" />
                </video>
                <!-- ビデオ上部のドラッグハンドル（コントロール領域を除く） -->
                <!-- svelte-ignore a11y_no_static_element_interactions -->
                <div
                    class="video-drag-overlay"
                    draggable={!disabled}
                    ondragstart={handleDragStartEvent}
                    onclick={handleOverlayClick}
                    aria-hidden="true"
                ></div>
            </div>
        {/if}

        {#if showActualAudio}
            <div class="audio-card">
                <!-- 音声コントロール以外の領域をドラッグハンドルにする -->
                <!-- svelte-ignore a11y_no_static_element_interactions -->
                <div
                    class="audio-drag-handle"
                    draggable={!disabled}
                    ondragstart={handleDragStartEvent}
                >
                    <span class="audio-badge">{$_("audioNode.label")}</span>
                    <span class="audio-name" title={item.src}
                        >{getAudioDisplayName(item.src)}</span
                    >
                </div>
                <audio
                    src={item.src}
                    controls
                    preload="metadata"
                    class="gallery-audio"
                    draggable="false"
                >
                    {$_("audioNode.not_supported")}
                </audio>
            </div>
        {/if}
    </div>

    <!-- 削除・コピーボタン（プレースホルダー以外） -->
    {#if !item.isPlaceholder}
        <MediaActionButtons
            src={item.src}
            onDelete={() => onDelete(item.id)}
            deleteAriaLabel={$_(`${contextMenuKey}.delete`)}
            copyAriaLabel={$_(`${contextMenuKey}.copyUrl`)}
            copySuccessMessage={$_(`${contextMenuKey}.copySuccess`)}
            layout="gallery"
            deleteDisabled={disabled}
        />
    {/if}
</div>

<style>
    .gallery-item,
    .gallery-item-media,
    .video-wrapper {
        position: relative;
    }

    .gallery-item,
    .gallery-item-media,
    .gallery-item-media :global(.gallery-image),
    .gallery-video {
        -webkit-touch-callout: none;
    }

    .gallery-item,
    .gallery-item-media :global(.gallery-image),
    .gallery-video {
        -webkit-user-select: none;
        user-select: none;
    }

    .gallery-item,
    .video-drag-overlay {
        cursor: grab;
    }

    .gallery-item:active,
    .video-drag-overlay:active {
        cursor: grabbing;
    }

    .gallery-item.is-disabled,
    .gallery-item.is-disabled .gallery-item-media,
    .gallery-item.is-disabled .video-drag-overlay {
        cursor: not-allowed;
    }

    .gallery-item.is-disabled {
        opacity: 0.72;
    }

    .gallery-item {
        display: inline-flex;
        flex-shrink: 0;
        height: var(--media-gallery-item-height, 180px);
        overflow: visible;
        transition:
            transform 0.15s ease,
            opacity 0.15s ease;

        :global(.circle) {
            width: 40px;
            height: 40px;
        }
    }

    .gallery-item-media {
        height: 100%;
        border-radius: var(--radius);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .gallery-item-media[role="button"] {
        cursor: pointer;
        background-color: transparent;
    }

    .gallery-video {
        object-fit: cover;
        display: block;
        height: 100%;
    }

    .gallery-item-media :global(.gallery-image),
    .is-placeholder .gallery-item-media {
        min-width: 100px;
        max-width: var(--media-gallery-max-width, 180px);
    }

    .is-placeholder .gallery-item-media {
        aspect-ratio: var(--gallery-placeholder-aspect-ratio, auto);
    }

    .is-placeholder .gallery-item-media:not(.has-placeholder-dimensions) {
        width: var(--media-gallery-max-width, 180px);
    }

    .gallery-item-media :global(.gallery-image) {
        -webkit-drag: none;
    }

    .gallery-item-media :global(.gallery-image.image-loading) {
        opacity: 0;
    }

    .video-wrapper {
        width: var(--media-gallery-max-width, 180px);
        height: 100%;
    }

    .gallery-video {
        width: 100%;
    }

    .video-drag-overlay {
        position: absolute;
        inset: 0 0 50px;
        z-index: 1;
    }

    .audio-card {
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 8px;
        width: var(--media-gallery-max-width, 180px);
        height: 100%;
        padding: 8px;
        background-color: light-dark(rgba(0, 0, 0, 0.06), rgba(255, 255, 255, 0.08));
    }

    .audio-drag-handle {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
        min-width: 0;
        min-height: 0;
        /* 右上の削除ボタン・コピーボタンを避ける */
        padding-right: 44px;
        overflow: hidden;
    }

    .audio-badge {
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 0.75rem;
        line-height: 1.5;
        background-color: light-dark(rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.15));
    }

    .audio-name {
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 0.8125rem;
    }

    .gallery-audio {
        display: block;
        width: 100%;
        min-width: 0;
    }

    @media (hover: none) and (pointer: coarse) {
        .video-drag-overlay {
            display: none;
        }
    }
</style>
