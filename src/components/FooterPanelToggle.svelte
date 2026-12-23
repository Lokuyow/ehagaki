<script lang="ts">
    /**
     * フッター上パネル（プロフィール・履歴・通知・設定）を開閉するフッターのボタン。
     * bits-ui の Toggle で aria-pressed と data-state="on|off" を付け、見た目は既存の Button を使う。
     * 開いている間（pressed）は中身を閉じる（✕）SVG アイコンに差し替える。
     * 押下状態は親（App）の開閉状態だけに従う（閉じられないときに表示がずれない）。
     */
    import type { ComponentProps, Snippet } from "svelte";
    import { Toggle } from "bits-ui";
    import Button from "./Button.svelte";

    type ButtonProps = ComponentProps<typeof Button>;

    interface Props {
        /** 対応するパネルが開いているか */
        pressed: boolean;
        /** 押下時。open は押下後に望む開閉状態、trigger はこのボタン */
        onToggle: (open: boolean, trigger: HTMLElement | null) => void;
        className?: string;
        variant?: ButtonProps["variant"];
        shape?: ButtonProps["shape"];
        contentLayout?: ButtonProps["contentLayout"];
        ariaLabel?: string;
        /** true のとき pressed 中も通常の中身を破棄せず hidden で隠す（画像の状態維持など） */
        keepContentMounted?: boolean;
        children?: Snippet;
        /** 先読みなどに使うポインター・フォーカスのイベント */
        onmouseenter?: (event: MouseEvent) => void;
        onfocus?: (event: FocusEvent) => void;
        onpointerdown?: (event: PointerEvent) => void;
    }

    let {
        pressed,
        onToggle,
        className = "",
        variant = "default",
        shape = undefined,
        contentLayout = undefined,
        ariaLabel = undefined,
        keepContentMounted = false,
        children,
        onmouseenter = undefined,
        onfocus = undefined,
        onpointerdown = undefined,
    }: Props = $props();

    let ref = $state<HTMLElement | null>(null);
    // 一度開いてから閉じたときだけ、元のアイコンを逆回転で戻す（最初の表示では動かさない）
    let hasOpened = $state(false);
    $effect(() => {
        if (pressed) hasOpened = true;
    });
</script>

<Toggle.Root
    bind:ref
    bind:pressed={() => pressed, (open) => onToggle(open, ref)}
    {onmouseenter}
    {onfocus}
    {onpointerdown}
>
    {#snippet child({ props })}
        <Button
            {...props}
            {variant}
            {shape}
            contentLayout={pressed ? "icon" : contentLayout}
            {ariaLabel}
            className={`${className} footer-panel-toggle ${hasOpened && !pressed ? "panel-closed" : ""}`.trim()}
        >
            {#if keepContentMounted}
                <span class="footer-panel-toggle-content" hidden={pressed}>
                    {@render children?.()}
                </span>
                {#if pressed}
                    <div class="footer-panel-close-icon svg-icon" aria-hidden="true"></div>
                {/if}
            {:else if pressed}
                <div class="footer-panel-close-icon svg-icon" aria-hidden="true"></div>
            {:else}
                {@render children?.()}
            {/if}
        </Button>
    {/snippet}
</Toggle.Root>

<style>
    .footer-panel-close-icon {
        mask-image: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        animation: footer-panel-close-icon-enter var(--motion-base) var(--ease-out);
    }

    @keyframes footer-panel-close-icon-enter {
        from {
            transform: rotate(-90deg);
        }
    }

    /* 開くときの × と逆向きに回して、閉じたことを返す。アバターは絵が傾くので動かさない */
    :global(.footer-panel-toggle.panel-closed > .svg-icon) {
        animation: footer-panel-icon-return var(--motion-base) var(--ease-out);
    }

    @keyframes footer-panel-icon-return {
        from {
            transform: rotate(90deg);
        }
    }

    .footer-panel-toggle-content {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;
    }

    .footer-panel-toggle-content[hidden] {
        display: none;
    }
</style>
