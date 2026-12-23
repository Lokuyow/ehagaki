<script lang="ts">
    import type { NodeViewProps } from "@tiptap/core";
    import { NodeViewWrapper } from "svelte-tiptap";
    import { _ } from "svelte-i18n";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import MediaActionButtons from "./MediaActionButtons.svelte";
    import {
        requestNodeSelection,
        isMediaPlaceholder,
    } from "../lib/utils/mediaNodeUtils";
    import { getAudioDisplayName } from "../lib/utils/audioDisplayName";

    interface Props {
        node: NodeViewProps["node"];
        selected: boolean;
        getPos: NodeViewProps["getPos"];
        deleteNode: NodeViewProps["deleteNode"];
    }

    let { node, getPos, deleteNode }: Props = $props();

    let isPlaceholder = $derived(isMediaPlaceholder(node.attrs));
    let displayName = $derived(getAudioDisplayName(node.attrs.src));

    // 音声コントロール以外（ファイル名の行）をクリックしたときだけノードを選択する
    function handleHeaderClick(event: MouseEvent) {
        if (isPlaceholder) return;
        event.stopPropagation();
        event.preventDefault();
        requestNodeSelection(getPos);
    }

    function handleHeaderKeydown(event: KeyboardEvent) {
        if (isPlaceholder) return;
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            requestNodeSelection(getPos);
        }
    }
</script>

<NodeViewWrapper>
    <div class="audio-node-container" class:is-placeholder={isPlaceholder}>
        {#if isPlaceholder}
            <div class="audio-placeholder">
                <LoadingPlaceholder
                    text={$_("audioNode.uploading")}
                    showLoader={true}
                />
            </div>
        {:else}
            <div
                class="audio-header"
                data-audio-node
                onclick={handleHeaderClick}
                onkeydown={handleHeaderKeydown}
                role="button"
                tabindex="0"
                aria-label={$_("audioNode.select")}
            >
                <span class="audio-badge">{$_("audioNode.label")}</span>
                <span class="audio-name" title={node.attrs.src}>{displayName}</span>
            </div>
            <audio
                src={node.attrs.src}
                controls
                preload="metadata"
                class="editor-audio"
            >
                {$_("audioNode.not_supported")}
            </audio>
            <MediaActionButtons
                src={node.attrs.src}
                onDelete={deleteNode}
                deleteAriaLabel={$_("audioContextMenu.delete")}
                copyAriaLabel={$_("audioContextMenu.copyUrl")}
                copySuccessMessage={$_("audioContextMenu.copySuccess")}
                layout="editor-audio"
            />
        {/if}
    </div>
</NodeViewWrapper>

<style>
    :global(.node-audio[data-node-view-wrapper]) {
        display: block;
        margin: 0;
    }

    .audio-node-container {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 8px;
        box-sizing: border-box;
        width: 100%;
        max-width: 100%;
        min-width: 0;
        padding: 8px;
        border-radius: var(--radius);
        background-color: light-dark(rgba(0, 0, 0, 0.06), rgba(255, 255, 255, 0.08));
    }

    .audio-node-container.is-placeholder {
        padding: 0;
    }

    .audio-placeholder {
        position: relative;
        width: 100%;
        height: 96px;
        border-radius: var(--radius);
        overflow: hidden;
    }

    :global(.node-audio.is-node-focused .audio-node-container) {
        outline: 2px solid var(--theme);
    }

    /* グローバルの [role="button"] スタイル（中央寄せ・背景継承）を打ち消す */
    .audio-header {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        height: auto;
        background-color: transparent;
        font-weight: normal;
        gap: 8px;
        min-width: 0;
        min-height: 50px;
        /* 右上の削除・コピーボタン (50px x 2 + 間隔) と重ならないようにする */
        padding-right: 116px;
        cursor: pointer;
    }

    .audio-badge {
        flex: none;
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 0.8125rem;
        line-height: 1.5;
        color: var(--text-light, inherit);
        background-color: light-dark(rgba(0, 0, 0, 0.1), rgba(255, 255, 255, 0.15));
    }

    .audio-name {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 0.875rem;
    }

    .editor-audio {
        display: block;
        width: 100%;
        min-width: 0;
    }
</style>
