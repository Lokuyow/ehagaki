<script lang="ts">
    import { _ } from "svelte-i18n";
    import {
        contentWarningStore,
        contentWarningReasonStore,
    } from "../stores/tagsStore.svelte";
    import { reasonInputVisibleStore } from "../stores/uiStore.svelte";

    interface Props {
        enabled?: boolean;
    }

    let { enabled = true }: Props = $props();

    // Content Warning状態を取得
    let contentWarningEnabled = $derived(contentWarningStore.value);
    let contentWarningReason = $derived(contentWarningReasonStore.value);

    // 表示判定
    let showReasonInput = $derived(enabled && contentWarningEnabled);

    // 表示状態をストアに反映（CSS変数の更新をトリガー）
    $effect(() => {
        reasonInputVisibleStore.set(showReasonInput);
    });

    // Reasonテキスト変更時
    function handleReasonInput(event: Event) {
        const target = event.target as HTMLInputElement;
        contentWarningReasonStore.set(target.value);
    }
</script>

{#if showReasonInput}
    <div class="reason-input-container">
        <input
            id="content-warning-reason-input"
            data-composer-keyboard-input
            type="text"
            placeholder={$_("postComponent.content_warning_reason_placeholder")}
            value={contentWarningReason}
            oninput={handleReasonInput}
            aria-label={$_("postComponent.content_warning_reason_label")}
            class="reason-input"
        />
    </div>
{/if}

<style>
    .reason-input-container {
        display: flex;
        align-items: center;
        width: 100%;
        max-width: 800px;
        height: var(--reason-input-base-height);
        padding: 0 8px;
        margin: auto;
        background: var(--bg-buttonbar);
        position: var(--app-overlay-position);
        left: 0;
        right: 0;
        bottom: 0;
        /* 開閉時はキーボードに付いてスライドし、表示中のパン・高さ変化には即座に追従する */
        translate: 0 calc(-1 * var(--reason-input-bottom));
        z-index: 97;
        transition: translate var(--keyboard-follow-duration)
            var(--keyboard-follow-easing);
        /* 手前のボタンバー（z-index: 98）の後ろからせり出す */
        animation: reason-input-enter var(--motion-enter) var(--ease-enter);
    }

    @keyframes reason-input-enter {
        from {
            transform: translateY(100%);
        }
    }

    .reason-input {
        width: 100%;
        height: 38px;
        padding: 0 10px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--bg-input);
        color: var(--text);
        font-size: 1.125rem;
        font-family: inherit;
        outline: none;
    }

    .reason-input::placeholder {
        color: var(--text-muted);
    }

    .reason-input:focus-visible {
        outline: 2px solid var(--theme);
        outline-offset: -1px;
    }

    @media (prefers-reduced-motion: reduce) {
        .reason-input-container {
            transition: none;
        }
    }
</style>
