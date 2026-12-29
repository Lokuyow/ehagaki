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
        width: 36px;
        min-width: 36px;
        padding: 0;
        box-sizing: border-box;
        white-space: nowrap;
        height: 32px;
        min-height: 32px;
        --btn-bg: transparent;
        --button-selected-bg: color-mix(in srgb, var(--dialog-bg), var(--border-hr) 28%);
        --button-hover-bg: var(--btn-hover-bg);
        --button-selected-hover-bg: var(--btn-hover-bg);
        background-color: transparent;
        border: none;
        color: var(--btn-post-preview-action);
    }

    :global(button.post-history-thread-toggle-button.selected) {
        background-color: color-mix(in srgb, var(--dialog-bg), var(--border-hr) 28%);
        color: var(--text-light);
    }

    @media (hover: hover) and (pointer: fine) {
        :global(button.post-history-thread-toggle-button:hover:not(:disabled)) {
            background-color: var(--btn-hover-bg);
            color: var(--text);
        }

        :global(button.post-history-thread-toggle-button.selected:hover:not(:disabled)) {
            background-color: var(--btn-hover-bg);
            color: var(--text);
        }
    }

    .post-history-thread-toggle-icon-wrapper {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 20px;
    }

    .post-history-thread-toggle-icon {
        --icon-size: 20px;
        --svg: currentColor;
    }

    .post-history-thread-toggle-icon-arrow-top-right {
        mask-image: url("/icons/arrow_top_right_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .post-history-thread-toggle-icon-collapse {
        --icon-size: 22px;
        mask-image: url("/icons/collapse_content_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .post-history-thread-toggle-spinner {
        width: 18px;
        height: 18px;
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
