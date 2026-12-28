<script lang="ts">
    import { _ } from "svelte-i18n";
    import Button from "./Button.svelte";

    interface Props {
        expanded: boolean;
        controls?: string;
        loading?: boolean;
        onClick: () => void;
    }

    let {
        expanded,
        controls,
        loading = false,
        onClick,
    }: Props = $props();

    const label = $derived(
        $_(expanded ? "postHistory.hideReplyTarget" : "postHistory.showReplyTarget"),
    );
</script>

<Button
    type="button"
    className={loading ? "post-history-thread-toggle-button is-loading" : "post-history-thread-toggle-button"}
    ariaLabel={label}
    title={label}
    aria-expanded={expanded}
    aria-controls={controls}
    contentLayout="icon"
    shape="rounded"
    selected={expanded}
    disabled={loading}
    {onClick}
>
    {#if loading}
        <span
            class="post-history-thread-toggle-spinner post-history-thread-action-spinner"
            aria-hidden="true"
        ></span>
    {:else}
        <span
            class="post-history-thread-toggle-icon-wrapper"
            aria-hidden="true"
        >
            <span
                class={`post-history-thread-toggle-icon ${
                    expanded
                        ? "post-history-thread-toggle-icon-collapse"
                        : "post-history-thread-toggle-icon-arrow-top-right"
                } svg-icon`}
            ></span>
        </span>
    {/if}
</Button>

<style>
    :global(button.post-history-thread-toggle-button) {
        position: relative;
        justify-self: start;
        width: auto;
        min-width: 52px;
        padding: 0 8px;
        box-sizing: border-box;
        white-space: nowrap;
        height: 28px;
        min-height: 28px;
        background-color: var(--btn-bg);
        border: 1px solid var(--btn-border);
        color: var(--btn-post-preview-action);
    }

    :global(button.post-history-thread-toggle-button.selected) {
        background-color: var(--button-selected-bg);
        border-color: var(--btn-border);
        color: var(--text);
    }

    @media (hover: hover) and (pointer: fine) {
        :global(button.post-history-thread-toggle-button:hover:not(:disabled)) {
            background-color: var(--button-hover-bg);
            color: var(--text);
        }

        :global(button.post-history-thread-toggle-button.selected:hover:not(:disabled)) {
            background-color: var(--button-selected-hover-bg);
            color: var(--text);
        }
    }

    .post-history-thread-toggle-icon-wrapper {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 22px;
    }

    .post-history-thread-toggle-icon {
        --icon-size: 24px;
        --svg: currentColor;
    }

    .post-history-thread-toggle-icon-arrow-top-right {
        mask-image: url("/icons/arrow_top_right_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .post-history-thread-toggle-icon-collapse {
        --icon-size: 28px;
        mask-image: url("/icons/collapse_content_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .post-history-thread-toggle-spinner {
        width: 22px;
        height: 22px;
        border: 2px solid currentColor;
        border-right-color: transparent;
        border-radius: 50%;
        animation: post-history-thread-toggle-spinner 0.8s linear infinite;
    }

    @media (prefers-reduced-motion: reduce) {
        .post-history-thread-toggle-spinner {
            animation: none;
        }
    }

    @keyframes post-history-thread-toggle-spinner {
        to {
            rotate: 360deg;
        }
    }
</style>
