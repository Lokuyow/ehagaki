<script lang="ts">
    /**
     * フッター上パネル（プロフィール・履歴・通知・設定）を開閉するフッターのボタン。
     * bits-ui の Toggle で aria-pressed と data-state="on|off" を付け、見た目は既存の Button を使う。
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
        children,
        onmouseenter = undefined,
        onfocus = undefined,
        onpointerdown = undefined,
    }: Props = $props();

    let ref = $state<HTMLElement | null>(null);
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
            {contentLayout}
            {ariaLabel}
            className={`${className} footer-panel-toggle`.trim()}
        >
            {@render children?.()}
        </Button>
    {/snippet}
</Toggle.Root>
