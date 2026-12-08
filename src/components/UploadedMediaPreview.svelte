<script lang="ts">
    import { _ } from "svelte-i18n";
    import { onDestroy } from "svelte";
    import type { UploadedMediaItem } from "../lib/upload/mediaManagementTypes";
    import { resolveUploadedMediaImageSrc } from "../lib/uploadMediaImageUrl";
    import { evictUploadMediaImages } from "../lib/uploadMediaImageCacheClient";
    import { inViewportAction } from "../lib/hooks/inViewportAction.svelte";
    import { resolveAppAssetUrl } from "../lib/appAssetUrl";
    import { getAudioDisplayName } from "../lib/utils/audioDisplayName";
    import Button from "./Button.svelte";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";

    interface Props {
        item: UploadedMediaItem;
        cacheSupported: boolean | null;
        active: boolean;
        onOpenImage?: (focusOrigin: HTMLElement) => void;
        onOpenVideo: () => void;
        onCloseVideo: () => void;
    }
    let { item, cacheSupported, active, onOpenImage, onOpenVideo, onCloseVideo }: Props = $props();
    const playIconUrl = resolveAppAssetUrl("icons/play_arrow_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    let visible = $state(false);
    let failed = $state(false);
    let video: HTMLVideoElement | undefined = $state();
    let imageSrc = $derived(resolveUploadedMediaImageSrc({
        url: item.url,
        serverUrl: item.serverUrl,
        cacheSupported,
        basePath: import.meta.env.BASE_URL,
        currentOrigin: window.location.origin,
    }));
    function releaseVideo(node: HTMLVideoElement) {
        return { destroy() { node.pause(); node.removeAttribute("src"); node.load(); } };
    }
    async function imageFailed() {
        failed = true;
        if (item.url && cacheSupported) await evictUploadMediaImages([item.url]);
    }
    onDestroy(() => { video?.pause(); });
</script>

<div class="preview" class:preview-active={item.kind === "video" && active} class:preview-audio={item.kind === "audio"}
    class:preview-empty={!item.url || (item.kind === "image" && (failed || !visible || cacheSupported === null))}
    use:inViewportAction={{ enabled: true, rootMargin: "200px", onEnterView: () => { visible = true; } }}>
    {#if !item.url}
        <LoadingPlaceholder text={$_("uploadedMedia.previewUnavailable")} />
    {:else if item.kind === "image"}
        {#if failed}
            <LoadingPlaceholder text={$_("uploadedMedia.previewUnavailable")} />
            <Button onClick={() => { failed = false; }}>{$_("uploadedMedia.retry")}</Button>
        {:else if visible && cacheSupported !== null && imageSrc}
            <button type="button" class="image-open" aria-label={$_("uploadedMedia.openImage")}
                onclick={(event) => {
                    if (event.currentTarget instanceof HTMLElement) onOpenImage?.(event.currentTarget);
                }}>
                <img src={imageSrc} alt="" referrerpolicy="no-referrer" onerror={imageFailed} />
            </button>
        {/if}
    {:else if item.kind === "audio"}
        <div class="audio-preview">
            <span class="audio-name">{getAudioDisplayName(item.url)}</span>
            <audio src={item.url} controls preload="none" aria-label={getAudioDisplayName(item.url)}></audio>
        </div>
    {:else if active}
        <video bind:this={video} use:releaseVideo src={item.url} controls playsinline preload="metadata" onended={onCloseVideo}>
            <track kind="captions" />
        </video>
        <Button variant="close" shape="circle" contentLayout="icon" className="media-video-button video-close"
            ariaLabel={$_("uploadedMedia.closeVideo")} title={$_("uploadedMedia.closeVideo")} onClick={onCloseVideo}>
            <span class="svg-icon" aria-hidden="true"></span>
        </Button>
    {:else}
        <div class="video-placeholder">
            <Button variant="close" shape="circle" contentLayout="icon" className="media-video-button video-open"
                ariaLabel={$_("uploadedMedia.openVideo")} title={$_("uploadedMedia.openVideo")} onClick={onOpenVideo}>
                <span class="svg-icon" aria-hidden="true" style:mask-image={`url("${playIconUrl}")`}></span>
            </Button>
        </div>
    {/if}
</div>

<style>
    .preview { position: relative; width: 100%; min-width: 0; aspect-ratio: 1; }
    /* Reserve room for close, copy, delete and native playback controls. */
    .preview-active { min-height: 204px; }
    /* Audio spans the full row, so a short fixed height fits the name, player and overlay. */
    .preview-audio { aspect-ratio: auto; height: 172px; }
    .preview-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; }
    img, video { display: block; width: 100%; height: 100%; }
    img { object-fit: cover; }
    video { position: absolute; inset: 0; object-fit: contain; }
    video, .video-placeholder { background: #181818; }
    .video-placeholder { width: 100%; height: 100%; display: grid; place-items: center; }
    .preview :global(button.image-open) {
        display: block; width: 100%; height: 100%; min-width: 0; min-height: 0; max-width: none;
        margin: 0; padding: 0; border: 0; background: transparent; cursor: pointer;
    }
    .preview :global(button.media-video-button) { padding: 0; width: 44px; height: 44px; min-width: 44px; color: white; }
    .preview :global(button.media-video-button:hover:not(:disabled) .svg-icon) { background-color: white; }
    .preview :global(button.video-close) { position: absolute; top: 4px; right: 4px; }
    .preview :global(button.video-open) { width: 56px; height: 56px; }
    /* Keep the name clear of the copy button and the player clear of the metadata overlay. */
    .audio-preview {
        position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center;
        gap: 8px; padding: 52px 8px 64px; box-sizing: border-box; background: #181818; color: white;
    }
    .audio-name {
        position: absolute; top: 8px; left: 8px; right: 52px;
        font-size: .75rem; line-height: 1.4; overflow-wrap: anywhere;
        display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    }
    audio { display: block; width: 100%; min-width: 0; }
</style>
