<script lang="ts">
    import { _ } from "svelte-i18n";
    import Button from "./Button.svelte";
    import type { PollDraft } from "../stores/pollStore.svelte";

    interface Props {
        poll: PollDraft;
        disabled?: boolean;
        onEdit: () => void;
        onRemove: () => void;
    }

    let { poll, disabled = false, onEdit, onRemove }: Props = $props();

    let summary = $derived(
        $_("poll.chip_summary", {
            values: {
                count: poll.options.length,
                type: poll.pollType === "multiplechoice"
                    ? $_("poll.type_multiple")
                    : $_("poll.type_single"),
            },
        }),
    );
</script>

<div class="poll-chip" data-testid="poll-attachment-chip">
    <span class="svg-icon poll-chip-icon" aria-hidden="true"></span>
    <button
        type="button"
        class="poll-chip-body"
        {disabled}
        onclick={onEdit}
        aria-label={$_("poll.edit")}
    >
        <span class="poll-chip-title">{$_("poll.chip_title")}</span>
        <span class="poll-chip-summary">{summary}</span>
        <span class="poll-chip-options">
            {poll.options.map((option) => option.label).join(" / ")}
        </span>
    </button>
    <Button
        className="poll-chip-remove"
        shape="square"
        contentLayout="icon"
        {disabled}
        ariaLabel={$_("poll.detach")}
        onClick={onRemove}
    >
        <span class="svg-icon poll-chip-remove-icon" aria-hidden="true"></span>
    </Button>
</div>

<style>
    .poll-chip {
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
        min-width: 0;
        padding: 6px 6px 6px 10px;
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--bg-input);
        box-sizing: border-box;
    }

    .poll-chip-icon {
        flex: 0 0 auto;
        width: 24px;
        height: 24px;
        --svg: var(--theme);
        mask-image: url("/icons/insert_chart_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .poll-chip-body {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        column-gap: 8px;
        flex: 1 1 auto;
        min-width: 0;
        padding: 0;
        border: none;
        background: none;
        color: var(--text);
        font: inherit;
        text-align: start;
        cursor: pointer;
    }

    .poll-chip-body:disabled {
        cursor: default;
    }

    .poll-chip-title {
        font-weight: 600;
    }

    .poll-chip-summary {
        color: var(--text-muted);
        font-size: 0.875rem;
        align-self: center;
    }

    .poll-chip-options {
        grid-column: 1 / -1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 0.875rem;
    }

    :global(.poll-chip-remove) {
        flex: 0 0 auto;
        width: 36px;
        height: 36px;
    }

    .poll-chip-remove-icon {
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }
</style>
