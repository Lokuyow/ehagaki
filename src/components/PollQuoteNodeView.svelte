<script lang="ts">
    import type { NodeViewProps } from "@tiptap/core";
    import { NodeViewWrapper } from "svelte-tiptap";
    import { _, locale } from "svelte-i18n";
    import Button from "./Button.svelte";
    import { normalizePollQuoteAttrs } from "../lib/pollQuote";

    let { node, editor, deleteNode }: NodeViewProps = $props();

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
</script>

<NodeViewWrapper class="poll-quote-node" data-nostr-poll={node.attrs.uri} contenteditable="false">
    <div class="poll-quote-card" data-testid="poll-quote-card">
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
        cursor: default;
        user-select: none;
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

    :global(button.poll-quote-delete.circle.close) {
        position: absolute;
        inset: 6px 6px auto auto;
        width: 32px;
        height: 32px;
        --icon-size: 22px;
    }
</style>
