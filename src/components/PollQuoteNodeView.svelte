<script lang="ts">
    import type { NodeViewProps } from "@tiptap/core";
    import { NodeViewWrapper } from "svelte-tiptap";
    import { _, locale } from "svelte-i18n";
    import { onDestroy } from "svelte";
    import Button from "./Button.svelte";
    import { normalizePollQuoteAttrs, POLL_QUOTE_NODE } from "../lib/pollQuote";
    import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";
    import { isTouchDevice } from "../lib/utils/appDomUtils";
    import { dispatchDragEvent, removeDragPreview } from "../lib/utils/mediaNodeUtils";
    import { useImageDrag } from "../lib/hooks/useImageDrag.svelte";

    let { node, editor, getPos, deleteNode }: NodeViewProps = $props();

    const isTouchCapable = isTouchDevice();
    let cardElement: HTMLDivElement | undefined = $state();
    // 画像ノードと同じドラッグ移動の仕組み（ImageDragDropExtension）を使う。状態はカードごとに持つ
    const dragState = $state({
        isDragging: false,
        longPressTimeout: null as ReturnType<typeof setTimeout> | null,
        startTarget: null as HTMLElement | null,
        startPos: { x: 0, y: 0 },
        preview: null as HTMLElement | null,
    });

    let poll = $derived(normalizePollQuoteAttrs(node.attrs));
    let hasContent = $derived(!!poll && (!!poll.question || poll.options.length > 0));
    let isMultiple = $derived(poll?.pollType === "multiplechoice");

    let deadline = $derived.by(() => {
        if (!poll?.endsAt) return $_("poll.quote.no_deadline");
        const date = new Date(poll.endsAt * 1000);
        let formatted: string;
        try {
            formatted = new Intl.DateTimeFormat($locale ?? undefined, {
                dateStyle: "medium",
                timeStyle: "short",
            }).format(date);
        } catch {
            formatted = date.toLocaleString();
        }
        return poll.endsAt * 1000 <= Date.now()
            ? $_("poll.quote.ended", { values: { date: formatted } })
            : $_("poll.quote.ends_at", { values: { date: formatted } });
    });

    function handleDelete(event: MouseEvent) {
        event.stopPropagation();
        if (!editor.isEditable) return;
        deleteNode();
    }

    function selectCard() {
        const pos = getPos();
        if (typeof pos === "number") editor.commands.setNodeSelection(pos);
    }

    // タッチの短押し: 削除ボタン以外ならカードを選択する
    function handleInteraction(event: MouseEvent | TouchEvent, isTouch: boolean) {
        if (!isTouch || dragState.isDragging) return;
        if ((event.target as Element | null)?.closest(".poll-quote-delete")) return;
        selectCard();
    }

    // タッチで長押ししたときに指へ追従するプレビュー（アイコンと質問だけの小さな札）
    function createCardPreview(_element: HTMLElement, x: number, y: number): HTMLElement {
        const preview = document.createElement("div");
        preview.className = "drag-preview poll-quote-drag-preview";
        const icon = document.createElement("span");
        icon.className = "svg-icon poll-quote-drag-preview-icon";
        const text = document.createElement("span");
        text.className = "poll-quote-drag-preview-text";
        text.textContent = poll?.question || $_("poll.quote.label");
        preview.append(icon, text);
        getAppRuntimeEnvironment().overlayTarget.appendChild(preview);
        const rect = preview.getBoundingClientRect();
        preview.style.left = `${x - rect.width / 2}px`;
        preview.style.top = `${y - rect.height / 2}px`;
        return preview;
    }

    const { cleanup: cleanupDrag } = useImageDrag({
        getButtonElement: () => (editor.isEditable ? cardElement : undefined),
        getPos: () => getPos(),
        dragState,
        getIsPlaceholder: () => false,
        getNodeAttrs: () => node.attrs,
        handleInteraction,
        nodeType: POLL_QUOTE_NODE,
        createPreview: createCardPreview,
    });

    // PC: HTML5 ドラッグで移動する（ドロップ位置は ImageDragDropExtension が処理する）
    function handleDragStart(event: DragEvent) {
        if (isTouchCapable || !editor.isEditable || !event.dataTransfer) {
            event.preventDefault();
            return;
        }
        event.dataTransfer.setData(
            "application/x-tiptap-node",
            JSON.stringify({ type: POLL_QUOTE_NODE, attrs: node.attrs, pos: getPos() }),
        );
        event.dataTransfer.effectAllowed = "move";
        dragState.isDragging = true;
        dispatchDragEvent("start", {}, () => getPos());
    }

    function handleDragEnd() {
        dragState.isDragging = false;
        dispatchDragEvent("end");
    }

    onDestroy(() => {
        cleanupDrag();
        removeDragPreview(dragState.preview);
        dragState.preview = null;
    });
</script>

<NodeViewWrapper class="poll-quote-node" data-nostr-poll={node.attrs.uri} contenteditable="false">
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
        bind:this={cardElement}
        class="poll-quote-card"
        class:dragging={dragState.isDragging}
        data-testid="poll-quote-card"
        draggable={!isTouchCapable && editor.isEditable}
        ondragstart={handleDragStart}
        ondragend={handleDragEnd}
    >
        <div class="poll-quote-header">
            <span class="svg-icon poll-quote-icon" aria-hidden="true"></span>
            <span class="poll-quote-label">{$_("poll.quote.label")}</span>
        </div>

        {#if hasContent && poll}
            {#if poll.question}
                <p class="poll-quote-question">{poll.question}</p>
            {/if}
            {#if poll.options.length > 0}
                <ul class="poll-quote-options" aria-label={$_("poll.options_label")}>
                    {#each poll.options as option (option.id)}
                        <li class="poll-quote-option">
                            <span class="poll-quote-marker" class:multiple={isMultiple} aria-hidden="true"></span>
                            <span class="poll-quote-option-label">{option.label}</span>
                        </li>
                    {/each}
                </ul>
            {/if}
            <p class="poll-quote-meta">
                <span>{isMultiple ? $_("poll.type_multiple") : $_("poll.type_single")}</span>
                <span class="poll-quote-meta-separator" aria-hidden="true">·</span>
                <span class="svg-icon poll-quote-deadline-icon" aria-hidden="true"></span>
                <span>{deadline}</span>
            </p>
        {:else}
            <p class="poll-quote-unavailable">{$_("poll.quote.unavailable")}</p>
        {/if}

        <Button
            variant="close"
            shape="circle"
            className="poll-quote-delete"
            ariaLabel={$_("poll.quote.delete")}
            disabled={!editor.isEditable}
            onClick={handleDelete}
        >
            <div class="svg-icon"></div>
        </Button>
    </div>
</NodeViewWrapper>

<style>
    :global(.poll-quote-node[data-node-view-wrapper]) {
        display: block;
        margin: 6px 0;
    }

    .poll-quote-card {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
        padding: 12px 14px;
        border: 1px solid var(--border);
        border-inline-start: 4px solid var(--theme);
        border-radius: 8px;
        background: var(--bg-input);
        box-sizing: border-box;
        cursor: grab;
        user-select: none;
        -webkit-touch-callout: none;
        -webkit-user-select: none;
    }

    /* NodeView の外側要素（.node-pollQuote）が選択状態の class を受け取る */
    :global(.node-pollQuote.ProseMirror-selectednode) .poll-quote-card {
        outline: 2px solid var(--theme);
        outline-offset: 1px;
    }

    .poll-quote-header {
        display: flex;
        align-items: center;
        gap: 6px;
        /* 削除ボタンと重ならないように右側を空ける */
        padding-inline-end: 36px;
        color: var(--theme);
        /* エディターの文字サイズ設定に追従させる */
        font-size: 0.7em;
        font-weight: 600;
    }

    .poll-quote-icon {
        --svg: var(--theme);
        width: 1.5em;
        height: 1.5em;
        mask-image: url("/icons/insert_chart_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .poll-quote-question {
        margin: 0;
        font-size: 1em;
        font-weight: 600;
        line-height: 1.45;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
    }

    .poll-quote-options {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .poll-quote-option {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
        min-height: 38px;
        padding: 6px 12px;
        border: 1px solid var(--border);
        border-radius: 6px;
        background: var(--bg);
        box-sizing: border-box;
        font-size: 0.85em;
        line-height: 1.35;
    }

    .poll-quote-marker {
        flex: 0 0 auto;
        width: 0.9em;
        height: 0.9em;
        border: 2px solid var(--text-muted);
        border-radius: 50%;
        box-sizing: border-box;
    }

    .poll-quote-marker.multiple {
        border-radius: 3px;
    }

    .poll-quote-option-label {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .poll-quote-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px;
        margin: 0;
        color: var(--text-muted);
        font-size: 0.7em;
    }

    .poll-quote-meta-separator {
        margin-inline: 2px;
    }

    .poll-quote-deadline-icon {
        --svg: var(--text-muted);
        width: 1.2em;
        height: 1.2em;
        mask-image: url("/icons/calendar_today_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .poll-quote-unavailable {
        margin: 0;
        color: var(--text-muted);
        font-size: 0.75em;
    }

    .poll-quote-card.dragging {
        opacity: 0.5;
    }

    :global(.drag-preview.poll-quote-drag-preview) {
        display: flex;
        align-items: center;
        gap: 6px;
        max-width: 220px;
        padding: 8px 12px;
        border: 1px solid var(--border);
        border-inline-start: 4px solid var(--theme);
        border-radius: 8px;
        background: var(--bg-input);
        color: var(--text);
        font-size: 0.875rem;
        font-weight: 600;
        opacity: 0.95;
        box-sizing: border-box;
    }

    :global(.poll-quote-drag-preview-icon) {
        --svg: var(--theme);
        flex: 0 0 auto;
        width: 18px;
        height: 18px;
        mask-image: url("/icons/insert_chart_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.poll-quote-drag-preview-text) {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    :global(button.poll-quote-delete.circle.close) {
        position: absolute;
        inset: 6px 6px auto auto;
        width: 32px;
        height: 32px;
        --icon-size: 22px;
    }
</style>
