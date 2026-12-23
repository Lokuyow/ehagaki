<script lang="ts">
    /**
     * 一覧が空のときの表示。切手を貼る前の枠のように、破線の四角の中にアイコンを置く。
     */
    import type { Snippet } from "svelte";

    interface Props {
        /** 枠の中のアイコン。mask-image を当てた .svg-icon を渡す */
        icon: Snippet;
        children: Snippet;
    }

    let { icon, children }: Props = $props();
</script>

<div class="empty-stamp">
    <span class="empty-stamp-frame" aria-hidden="true">{@render icon()}</span>
    <div class="empty-stamp-text">{@render children()}</div>
</div>

<style>
    .empty-stamp {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 14px;
        padding: 32px 16px;
        color: var(--text-light);
        text-align: center;
        animation: empty-stamp-enter var(--motion-slow) var(--ease-out);
    }

    .empty-stamp-frame {
        --svg: var(--text-muted);
        --icon-size: 30px;
        display: grid;
        place-items: center;
        width: 64px;
        height: 72px;
        border: 2px dashed var(--border);
    }

    @keyframes empty-stamp-enter {
        from {
            opacity: 0;
            transform: translateY(6px);
        }
    }
</style>
