<script lang="ts">
    import { _, locale } from "svelte-i18n";
    import type { PollSummaryData } from "../lib/pollQuote";

    /**
     * アンケート（NIP-88 kind 1068）の選択肢と、回答形式・締め切りの行。
     * エディター内の引用カードと、履歴・通知・宛先指定などの投稿プレビューで共通に使う。
     * 文字サイズは親に合わせる（em 指定）。結果・投票は扱わない（表示のみ）。
     */
    interface Props {
        poll: PollSummaryData;
    }

    let { poll }: Props = $props();

    let isMultiple = $derived(poll.pollType === "multiplechoice");

    let deadline = $derived.by(() => {
        if (!poll.endsAt) return $_("poll.quote.no_deadline");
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
</script>

<div class="poll-summary">
    {#if poll.options.length > 0}
        <ul class="poll-summary-options" aria-label={$_("poll.options_label")}>
            {#each poll.options as option (option.id)}
                <li class="poll-summary-option">
                    <span class="poll-summary-marker" class:multiple={isMultiple} aria-hidden="true"></span>
                    <span class="poll-summary-option-label">{option.label}</span>
                </li>
            {/each}
        </ul>
    {/if}
    <p class="poll-summary-meta">
        <span>{isMultiple ? $_("poll.type_multiple") : $_("poll.type_single")}</span>
        <span class="poll-summary-meta-separator" aria-hidden="true">·</span>
        <span class="svg-icon poll-summary-deadline-icon" aria-hidden="true"></span>
        <span>{deadline}</span>
    </p>
</div>

<style>
    .poll-summary {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
    }

    .poll-summary-options {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .poll-summary-option {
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

    .poll-summary-marker {
        flex: 0 0 auto;
        width: 0.9em;
        height: 0.9em;
        border: 2px solid var(--text-muted);
        border-radius: 50%;
        box-sizing: border-box;
    }

    .poll-summary-marker.multiple {
        border-radius: 3px;
    }

    .poll-summary-option-label {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .poll-summary-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px;
        margin: 0;
        color: var(--text-muted);
        font-size: 0.7em;
    }

    .poll-summary-meta-separator {
        margin-inline: 2px;
    }

    .poll-summary-deadline-icon {
        --svg: var(--text-muted);
        width: 1.2em;
        height: 1.2em;
        mask-image: url("/icons/calendar_today_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }
</style>
