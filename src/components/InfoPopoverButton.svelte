<script lang="ts">
    import { Popover } from "bits-ui";
    import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";
    import { usePopoverTriggerPress } from "../lib/hooks/usePopoverTriggerPress";

    interface Props {
        /** ポップオーバーの表示位置 */
        side?: "top" | "bottom" | "left" | "right";
        /** トリガーからの距離（px） */
        sideOffset?: number;
        /** アクセシビリティ用ラベル */
        ariaLabel?: string;
        /** ポップオーバーのコンテンツ */
        children?: import("svelte").Snippet;
    }

    let {
        side = "top",
        sideOffset = 0,
        ariaLabel = "情報を表示",
        children,
    }: Props = $props();
    const overlayTarget = getAppRuntimeEnvironment().overlayTarget;
    let triggerElement = $state<HTMLButtonElement | null>(null);
    const triggerPress = usePopoverTriggerPress(() => triggerElement);
</script>

<svelte:document onpointerdowncapture={triggerPress.rememberPressedTarget} />

<Popover.Root>
    <Popover.Trigger bind:ref={triggerElement} class="info-trigger" aria-label={ariaLabel}>
        <div class="info-icon svg-icon"></div>
    </Popover.Trigger>
    <Popover.Portal to={overlayTarget}>
        <Popover.Content
            {side}
            {sideOffset}
            class="popover-content"
            trapFocus={false}
            onInteractOutside={triggerPress.ignoreTriggerPress}
            onCloseAutoFocus={(e) => e.preventDefault()}
        >
            <div class="popover-body">
                <div class="popover-children">
                    {@render children?.()}
                </div>
            </div>
        </Popover.Content>
    </Popover.Portal>
</Popover.Root>

<style>
    :global(button.info-trigger) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        min-width: 44px;
        min-height: 44px;
        padding: 0;
        box-sizing: border-box;
        flex-shrink: 0;
        --btn-bg: transparent;
        border-radius: 50%;
    }

    .info-icon {
        display: block;
        mask-image: url("/icons/info_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
        width: 24px;
        height: 24px;
    }

    :global(.popover-content) {
        background: var(--dialog-bg, #fff);
        color: var(--text, #000);
        border: 1px solid var(--border, #ccc);
        border-radius: var(--radius);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
        padding: 10px 12px;
        max-width: 320px;
        z-index: 100001;
        outline: none;
    }

    :global(.popover-content[data-state="open"]) {
        animation: popover-in 150ms ease-out;
    }

    :global(.popover-content[data-state="closed"]) {
        animation: popover-out 100ms ease-in;
    }

    @keyframes popover-in {
        from {
            opacity: 0;
            translate: 0 -4px;
        }
        to {
            opacity: 1;
            translate: 0 0;
        }
    }

    @keyframes popover-out {
        from {
            opacity: 1;
            translate: 0 0;
        }
        to {
            opacity: 0;
            translate: 0 -4px;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        :global(.popover-content[data-state="open"]),
        :global(.popover-content[data-state="closed"]) {
            animation: none;
        }
    }

    .popover-body {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        width: 100%;
    }

    .popover-children {
        padding: 0 2px;
        line-height: 1.4;
    }
</style>
