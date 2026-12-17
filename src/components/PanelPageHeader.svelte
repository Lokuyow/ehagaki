<script lang="ts">
    /**
     * フッター上パネルをページとして見せるときの見出し行（設定のカテゴリ見出しと同じ形）。
     * onBack を渡すと左端に戻るボタンを置く。
     */
    import { _ } from "svelte-i18n";
    import Button from "./Button.svelte";

    interface Props {
        title: string;
        onBack?: () => void;
        backLabel?: string;
    }

    let { title, onBack, backLabel }: Props = $props();
</script>

<header class="panel-page-header" class:has-back={!!onBack}>
    {#if onBack}
        <Button
            variant="default"
            shape="square"
            contentLayout="icon"
            className="panel-page-back-button"
            ariaLabel={backLabel ?? $_("global.back")}
            onClick={onBack}
        >
            <span class="panel-page-back-icon svg-icon" aria-hidden="true"></span>
        </Button>
    {/if}
    <!-- 支援技術には DialogWrapper の Dialog.Title が同じ名前で伝わるので、見出しを重ねない -->
    <div class="panel-page-title" aria-hidden="true">{title}</div>
</header>

<style>
    .panel-page-header {
        display: flex;
        flex: none;
        align-items: center;
        gap: 4px;
        width: 100%;
        min-height: 50px;
        padding: 0 12px;
        border-bottom: 1px solid var(--border-hr);
    }

    .panel-page-header.has-back {
        padding-inline-start: 0;
    }

    .panel-page-title {
        flex: 1 1 auto;
        min-width: 0;
        margin: 0;
        overflow: hidden;
        color: var(--text);
        font-size: 1.125rem;
        font-weight: 600;
        line-height: 1.3;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    :global(.ehagaki-app-root button.panel-page-back-button) {
        width: 50px;
        min-width: 50px;
        height: 50px;
        flex: 0 0 50px;
        padding: 0;
        border: none;
        border-radius: 0;
        --btn-bg: transparent;
        background-color: transparent;
    }

    .panel-page-back-icon {
        width: 24px;
        height: 24px;
        mask-image: url("/icons/arrow_back_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }
</style>
