<script lang="ts">
    import Button from "./Button.svelte";
    import { tryCopyToClipboard } from "../lib/utils/clipboardUtils";

    interface Props {
        src: string;
        onDelete: () => void;
        deleteAriaLabel: string;
        copyAriaLabel: string;
        copySuccessMessage: string;
        deleteDisabled?: boolean;
        /**
         * レイアウト種別: 各コンテナに応じたボタン配置・サイズを制御する
         * - editor-image: 画像エディタノード (40x40px, copy=bottom-right, delete=top-right)
         * - editor-video: 動画エディタノード (40x40px, copy=top:52px-right, delete=top-right)
         * - editor-audio: 音声エディタノード (copy=delete の左, delete=top-right)
         * - editor-poll: アンケート引用カード (画像と同じ配置。copy はアンケートの nostr:nevent をコピーする)
         * - gallery: ギャラリーアイテム (28x28px, copy=bottom-right, delete=top-right)
         */
        layout?: "editor-image" | "editor-video" | "editor-audio" | "editor-poll" | "gallery";
    }

    let {
        src,
        onDelete,
        deleteAriaLabel,
        copyAriaLabel,
        copySuccessMessage,
        deleteDisabled = false,
        layout = "editor-image",
    }: Props = $props();

    async function handleCopy(event: MouseEvent): Promise<boolean> {
        event.stopPropagation();
        return tryCopyToClipboard(src, "URL", navigator, window);
    }

    function handleDelete(event: MouseEvent) {
        event.stopPropagation();
        if (deleteDisabled) return;
        onDelete();
    }
</script>

<Button
    variant="copy"
    shape="circle"
    className="media-copy-btn media-copy-btn--{layout}"
    ariaLabel={copyAriaLabel}
    onClick={handleCopy}
    floatingMessage={copySuccessMessage}
>
    <div class="copy-icon svg-icon"></div>
</Button>
<Button
    variant="close"
    shape="circle"
    className="media-delete-btn media-delete-btn--{layout}"
    ariaLabel={deleteAriaLabel}
    disabled={deleteDisabled}
    onClick={handleDelete}
>
    <div class="close-icon svg-icon"></div>
</Button>

<style>
    :global(button.media-delete-btn.circle.close) {
        position: absolute;
        inset: 6px 6px auto auto;
        z-index: 10;
        width: 50px;
        height: 50px;
    }

    :global(button.media-copy-btn.circle.copy) {
        position: absolute;
        inset: 62px 6px auto auto;
        z-index: 10;
        width: 50px;
        height: 50px;
    }

    /* 音声ノードは高さが低いため、コピーボタンを削除ボタンの左に並べる */
    :global(button.media-copy-btn.media-copy-btn--editor-audio.circle.copy) {
        inset: 6px 62px auto auto;
    }
</style>
