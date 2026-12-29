<script lang="ts">
    import { _ } from "svelte-i18n";
    import Button from "./Button.svelte";

    interface Props {
        /** Stick to the bottom of the scrolling dialog, as the last child of the content it scrolls. */
        sticky?: boolean;
        onCollapse: () => void;
    }

    let { sticky = false, onCollapse }: Props = $props();
</script>

<div class="floating-collapse" class:sticky>
    <Button
        type="button"
        variant="default"
        shape="rounded"
        className="post-history-floating-collapse-button"
        contentLayout="icon"
        ariaLabel={$_("postHistory.collapse")}
        title={$_("postHistory.collapse")}
        onClick={onCollapse}
    >
        <div class="collapse-content-icon svg-icon" aria-hidden="true"></div>
    </Button>
</div>

<style>
    /* Takes no height, so showing it never moves the content; the button extends upward from it. */
    .sticky {
        position: sticky;
        /* Sticky counts from inside the dialog's 16px padding; this leaves 12px to its edge. */
        bottom: -4px;
        z-index: 3;
        width: 100%;
        height: 0;
    }

    .sticky :global(button.post-history-floating-collapse-button) {
        position: absolute;
        inset: auto auto 0 50%;
        translate: -50% 0;
    }

    .floating-collapse :global(button.post-history-floating-collapse-button) {
        width: 50px;
        height: 50px;
        min-width: 50px;
        min-height: 50px;
        padding: 0;
        --btn-bg: color-mix(in srgb, color-mix(in srgb, var(--text) 14%, var(--dialog-bg)) 75%, transparent);
        --button-hover-bg: color-mix(in srgb, color-mix(in srgb, var(--text) 22%, var(--dialog-bg)) 85%, transparent);
        background-color: var(--btn-bg);
        backdrop-filter: blur(1px);
    }

    .collapse-content-icon {
        mask-image: url("/icons/collapse_content_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        width: 26px;
        height: 26px;
        opacity: 0.8;
    }
</style>
