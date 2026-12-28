<script lang="ts">
    import { DropdownMenu, Tooltip } from "bits-ui";
    import { tick, type Snippet } from "svelte";
    import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";
    import { useLazyTooltipActivation } from "../lib/hooks/useLazyTooltipActivation.svelte";

    interface Props {
        open?: boolean;
        onOpenChange?: (open: boolean) => void;
        triggerAriaLabel: string;
        triggerClassName?: string;
        align?: "start" | "center" | "end";
        timestamp?: string;
        items?: Snippet;
        tooltipContent?: string;
        enableTooltip?: boolean;
        lazy?: boolean;
        restoreFocusOnClose?: boolean;
    }

    let {
        open = false,
        onOpenChange = undefined,
        triggerAriaLabel,
        triggerClassName = "",
        align = "start",
        timestamp = undefined,
        items = undefined,
        tooltipContent = undefined,
        enableTooltip = false,
        lazy = false,
        restoreFocusOnClose = false,
    }: Props = $props();
    const overlayTarget = getAppRuntimeEnvironment().overlayTarget;
    let menuInitialized = $state(false);
    let menuOpen = $state(false);
    let tooltipOpen = $state(false);
    let triggerElement = $state<HTMLElement | null>(null);
    let shouldRenderMenu = $derived(!lazy || menuInitialized || open);
    // The deferred trigger also defers its tooltip until first hover or focus.
    let deferredTriggerElement = $state<HTMLButtonElement | null>(null);
    const deferredTooltip = useLazyTooltipActivation(() => deferredTriggerElement);
    let hasTooltip = $derived(enableTooltip && Boolean(tooltipContent));
    let previousOpenProp = false;

    $effect(() => {
        if (open === previousOpenProp) {
            return;
        }

        previousOpenProp = open;
        menuOpen = open;
        if (open) {
            tooltipOpen = false;
        }
    });

    function handleOpenChange(nextOpen: boolean): void {
        menuOpen = nextOpen;
        if (nextOpen) {
            tooltipOpen = false;
        }
        onOpenChange?.(nextOpen);
    }

    function getTooltipOpen(): boolean {
        return tooltipOpen && !menuOpen;
    }

    function setTooltipOpen(nextOpen: boolean): void {
        tooltipOpen = nextOpen && !menuOpen;
    }

    async function initializeAndOpenMenu(
        event: MouseEvent | KeyboardEvent,
        tooltipOnclick?: unknown,
    ): Promise<void> {
        if (typeof tooltipOnclick === "function") {
            tooltipOnclick(event);
        }

        const controlled = typeof onOpenChange === "function";
        tooltipOpen = false;
        menuInitialized = true;
        await tick();

        if (controlled) {
            menuOpen = true;
            tooltipOpen = false;
            onOpenChange(true);
        }

        if (!triggerElement) {
            return;
        }

        triggerElement.focus({ preventScroll: true });
        if (!controlled) {
            triggerElement.click();
        }
    }

    /** Closing by pressing another control, such as an input, leaves the focus there. */
    function hasFocusMovedElsewhere(): boolean {
        const root = triggerElement?.getRootNode();
        const active = root instanceof Document || root instanceof ShadowRoot ? root.activeElement : null;
        return !!active && active !== active.ownerDocument.body && !active.closest(".post-history-menu-content");
    }

    function handleDeferredTriggerKeydown(event: KeyboardEvent): void {
        if (event.key !== "ArrowDown") {
            return;
        }

        event.preventDefault();
        void initializeAndOpenMenu(event);
    }
</script>

{#if shouldRenderMenu}
    <DropdownMenu.Root open={menuOpen} onOpenChange={handleOpenChange}>
        {#if enableTooltip && tooltipContent}
            <Tooltip.Provider>
                <Tooltip.Root
                    bind:open={getTooltipOpen, setTooltipOpen}
                    delayDuration={500}
                    disabled={menuOpen}
                >
                    <Tooltip.Trigger>
                        {#snippet child({ props })}
                            {@const { onclick: tooltipOnclick, ...restProps } = props}
                            <DropdownMenu.Trigger
                                bind:ref={triggerElement}
                                class={`menu-trigger post-history-menu-trigger ${triggerClassName} ${menuOpen ? "is-open" : ""}`.trim()}
                                aria-label={triggerAriaLabel}
                                {...restProps}
                                onclick={(event) => {
                                    if (typeof tooltipOnclick === "function") {
                                        tooltipOnclick(event);
                                    }
                                }}
                            >
                                <div class="more-icon svg-icon"></div>
                            </DropdownMenu.Trigger>
                        {/snippet}
                    </Tooltip.Trigger>
                    <Tooltip.Portal to={overlayTarget}>
                        <Tooltip.Content
                            sideOffset={8}
                            class="tooltip-content post-preview-tooltip-content"
                        >
                            {tooltipContent}
                        </Tooltip.Content>
                    </Tooltip.Portal>
                </Tooltip.Root>
            </Tooltip.Provider>
        {:else}
            <DropdownMenu.Trigger
                bind:ref={triggerElement}
                class={`menu-trigger post-history-menu-trigger ${triggerClassName} ${menuOpen ? "is-open" : ""}`.trim()}
                aria-label={triggerAriaLabel}
            >
                <div class="more-icon svg-icon"></div>
            </DropdownMenu.Trigger>
        {/if}
        <DropdownMenu.Portal to={overlayTarget}>
            <DropdownMenu.Content
                side="bottom"
                {align}
                sideOffset={8}
                class="post-history-menu-content"
                trapFocus={false}
                preventScroll={false}
                onCloseAutoFocus={(event: Event) => {
                    event.preventDefault();
                    if (restoreFocusOnClose && !hasFocusMovedElsewhere()) triggerElement?.focus({ preventScroll: true });
                }}
            >
                <div class="post-history-menu-body">
                    {#if timestamp}
                        <div class="post-history-menu-timestamp">{timestamp}</div>
                        <DropdownMenu.Separator
                            class="post-history-menu-separator"
                        />
                    {/if}
                    {@render items?.()}
                </div>
            </DropdownMenu.Content>
        </DropdownMenu.Portal>
    </DropdownMenu.Root>
{:else if hasTooltip && deferredTooltip.active}
    <Tooltip.Provider>
        <Tooltip.Root
            bind:open={getTooltipOpen, setTooltipOpen}
            delayDuration={500}
            disabled={menuOpen}
        >
            <Tooltip.Trigger>
                {#snippet child({ props })}
                    {@const { onclick: tooltipOnclick, ...restProps } = props}
                    <button
                        bind:this={deferredTriggerElement}
                        type="button"
                        class={`menu-trigger post-history-menu-trigger ${triggerClassName}`.trim()}
                        aria-label={triggerAriaLabel}
                        aria-haspopup="menu"
                        aria-expanded={menuOpen}
                        {...restProps}
                        onclick={(event) =>
                            void initializeAndOpenMenu(event, tooltipOnclick)}
                        onkeydown={handleDeferredTriggerKeydown}
                    >
                        <div class="more-icon svg-icon"></div>
                    </button>
                {/snippet}
            </Tooltip.Trigger>
            <Tooltip.Portal to={overlayTarget}>
                <Tooltip.Content
                    sideOffset={8}
                    class="tooltip-content post-preview-tooltip-content"
                >
                    {tooltipContent}
                </Tooltip.Content>
            </Tooltip.Portal>
        </Tooltip.Root>
    </Tooltip.Provider>
{:else}
    <button
        bind:this={deferredTriggerElement}
        type="button"
        class={`menu-trigger post-history-menu-trigger ${triggerClassName}`.trim()}
        aria-label={triggerAriaLabel}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        onclick={(event) => void initializeAndOpenMenu(event)}
        onkeydown={handleDeferredTriggerKeydown}
        onpointerenter={hasTooltip ? deferredTooltip.onpointerenter : undefined}
        onpointerdown={hasTooltip ? deferredTooltip.onpointerdown : undefined}
        onfocus={hasTooltip ? deferredTooltip.onfocus : undefined}
    >
        <div class="more-icon svg-icon"></div>
    </button>
{/if}

<style>
    :global(.post-history-menu-trigger) {
        aspect-ratio: 1;
        border-radius: var(--radius);
        color: var(--btn-post-preview-action);
        --btn-bg: var(--post-history-preview-footer-surface, var(--dialog-bg));
        background-color: var(
            --post-history-preview-footer-surface,
            var(--dialog-bg)
        );
    }

    :global(.post-history-menu-trigger .more-icon) {
        width: 22px;
        height: 22px;
        mask-image: url("/icons/more_vert_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        --svg: currentColor;
    }

    :global(.post-history-menu-trigger.post-history-heading-menu-trigger) {
        min-height: 50px;
        padding: 0;
        border-radius: 0;
        --btn-bg: var(--dialog-bg);
        background-color: var(--dialog-bg);
        color: var(--text-muted);
    }

    :global(
            .post-history-menu-trigger.post-history-heading-menu-trigger
                .more-icon
        ) {
        width: 28px;
        height: 28px;
    }

    :global(.post-history-menu-content) {
        background: var(--dialog-bg, #fff);
        color: var(--text, #000);
        border: 1px solid var(--border, #ccc);
        border-radius: var(--radius);
        padding: 8px;
        min-width: 180px;
        z-index: 102;
        outline: none;
        --post-history-menu-action-hover-bg: light-dark(
            color-mix(in srgb, var(--dialog-bg), black 6%),
            color-mix(in srgb, var(--dialog-bg), white 10%)
        );
        --post-history-menu-action-hover-color: light-dark(
            color-mix(in srgb, var(--text), black 6%),
            color-mix(in srgb, var(--text), white 10%)
        );
        --post-history-menu-action-danger-hover-bg: color-mix(
            in srgb,
            var(--dialog-bg),
            var(--danger) 12%
        );
    }

    :global(.post-history-menu-body) {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 2px;
    }

    :global(.post-history-menu-timestamp) {
        width: fit-content;
        margin-inline: auto;
        color: var(--text-muted);
        font-size: 0.875rem;
        line-height: 1.35;
        user-select: text;
        white-space: nowrap;
    }

    :global(.post-history-menu-content[data-state="open"]) {
        animation: post-history-menu-popover-in var(--motion-enter) var(--ease-enter);
    }

    :global(.post-history-menu-content[data-state="closed"]) {
        animation: post-history-menu-popover-out 60ms ease-in;
    }

    @media (prefers-reduced-motion: reduce) {
        :global(.post-history-menu-content[data-state="open"]),
        :global(.post-history-menu-content[data-state="closed"]) {
            animation: none;
        }
    }

    :global(.post-history-menu-content .post-history-menu-separator) {
        height: 1px;
        margin: 4px 0;
        background: var(--border-hr);
    }

    :global(.post-history-menu-content .menu-action-button) {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 10px;
        width: 100%;
        min-height: 44px;
        padding: 10px 12px;
        border: none;
        border-radius: var(--radius);
        background-color: transparent;
        color: inherit;
        font: inherit;
        text-align: start;
        cursor: pointer;
    }

    :global(.post-history-menu-content .menu-action-button-danger) {
        color: var(--danger);
        --svg: currentColor;
    }

    :global(
            .post-history-menu-content
                .menu-action-button[data-highlighted]:not([data-disabled])
        ) {
        background-color: var(--post-history-menu-action-hover-bg);
        color: var(--post-history-menu-action-hover-color);
        --svg: currentColor;
    }

    :global(
            .post-history-menu-content
                .menu-action-button-danger[data-highlighted]:not(
                    [data-disabled]
                )
        ) {
        background-color: var(--post-history-menu-action-danger-hover-bg);
        color: var(--danger);
        --svg: currentColor;
    }

    @media (hover: hover) and (pointer: fine) {
        :global(
                .post-history-menu-content
                    .menu-action-button:hover:not([data-disabled])
            ) {
            background-color: var(--post-history-menu-action-hover-bg);
            color: var(--post-history-menu-action-hover-color);
            --svg: currentColor;
        }

        :global(
                .post-history-menu-content
                    .menu-action-button-danger:hover:not([data-disabled])
            ) {
            background-color: var(--post-history-menu-action-danger-hover-bg);
            color: var(--danger);
            --svg: currentColor;
        }
    }

    :global(.post-history-menu-content .menu-action-button[data-disabled]) {
        opacity: 0.55;
        cursor: not-allowed;
    }

    :global(.post-history-menu-content .menu-action-button .svg-icon) {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        --icon-size: 20px;
    }

    @keyframes post-history-menu-popover-in {
        from {
            translate: 0 -8px;
        }
        to {
            translate: 0 0;
        }
    }

    @keyframes post-history-menu-popover-out {
        from {
            opacity: 1;
            translate: 0 0;
        }
        to {
            opacity: 0;
            translate: 0 -4px;
        }
    }
</style>
