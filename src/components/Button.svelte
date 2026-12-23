<script lang="ts">
    import { onDestroy } from "svelte";
    import type { HTMLButtonAttributes } from "svelte/elements";
    import FloatingMessage from "./FloatingMessage.svelte";

    interface Props extends HTMLButtonAttributes {
        className?: string;
        disabled?: boolean;
        type?: "button" | "submit" | "reset";
        ariaLabel?: string;
        style?: string;
        variant?:
            | "default"
            | "primary"
            | "danger"
            | "secondary"
            | "outline"
            | "warning"
            | "header"
            | "footer"
            | "close"
            | "copy";
        shape?: "square" | "rounded" | "pill" | "circle";
        contentLayout?: "text" | "icon" | "iconText";
        children?: import("svelte").Snippet;
        ref?: HTMLButtonElement | null;
        onClick?: (event: MouseEvent) => unknown | Promise<unknown>;
        selected?: boolean;
        floatingMessage?: string;
        floatingMessageDuration?: number;
        floatingMessageVariant?: "pointer" | "top-right" | "container-top-right";
    }

    let {
        className = "",
        class: classAttr = "",
        disabled = false,
        type = "button",
        ariaLabel = undefined,
        style = "",
        variant = undefined,
        shape = undefined,
        contentLayout = undefined,
        children,
        ref = $bindable(null),
        onClick = undefined,
        selected = false,
        floatingMessage = "",
        floatingMessageDuration = 1800,
        floatingMessageVariant = "pointer",
        ...restProps
    }: Props = $props();

    let showFloatingMessage = $state(false);
    let floatingMessageX = $state(0);
    let floatingMessageY = $state(0);
    let floatingMessageTimeout: ReturnType<typeof setTimeout> | undefined;

    let variantClass = $derived(variant ?? "");
    let contentLayoutClass = $derived(
        contentLayout ? `content-${contentLayout}` : "",
    );
    let computedClassName = $derived(`${classAttr} ${className}`.trim());
    let shapeClass = $derived(shape ?? "");

    function clearFloatingMessageTimeout() {
        if (floatingMessageTimeout !== undefined) {
            clearTimeout(floatingMessageTimeout);
            floatingMessageTimeout = undefined;
        }
    }

    function resolveFloatingMessagePosition(event: MouseEvent): {
        x: number;
        y: number;
    } {
        if (event.detail !== 0) {
            return {
                x: event.clientX,
                y: event.clientY,
            };
        }

        const rect = (
            event.currentTarget as HTMLElement
        ).getBoundingClientRect();
        return {
            x: rect.left + rect.width / 2,
            y: rect.bottom + 8,
        };
    }

    function showClickFloatingMessage(position: { x: number; y: number }) {
        if (!floatingMessage) {
            return;
        }

        clearFloatingMessageTimeout();
        floatingMessageX = position.x;
        floatingMessageY = position.y;
        showFloatingMessage = true;
        floatingMessageTimeout = setTimeout(() => {
            showFloatingMessage = false;
            floatingMessageTimeout = undefined;
        }, floatingMessageDuration);
    }

    async function handleClick(event: MouseEvent) {
        const floatingMessagePosition = floatingMessage
            ? resolveFloatingMessagePosition(event)
            : null;
        const result = onClick ? await onClick(event) : undefined;
        if (result !== false && floatingMessagePosition) {
            showClickFloatingMessage(floatingMessagePosition);
        }
    }

    onDestroy(clearFloatingMessageTimeout);
</script>

<button
    bind:this={ref}
    {type}
    class={`${computedClassName} ${variantClass} ${shapeClass} ${contentLayoutClass} ${selected ? "selected" : ""}`}
    {disabled}
    aria-label={ariaLabel || undefined}
    {style}
    onclick={handleClick}
    {...restProps}
>
    {@render children?.()}
</button>

<!-- Most buttons never show a message; skip the instance and its effects. -->
{#if floatingMessage}
    <FloatingMessage
        show={showFloatingMessage}
        x={floatingMessageX}
        y={floatingMessageY}
        variant={floatingMessageVariant}
    >
        <div>{floatingMessage}</div>
    </FloatingMessage>
{/if}

<style>
    button {
        background-color: var(--btn-bg);
    }
    /* --- Variant Styles --- */
    :global(.ehagaki-app-root :where(.default, .primary, .secondary, .outline)) {
        padding: 8px 12px;
    }

    :global(.ehagaki-app-root :where(.default)) {
        :global(:where(.svg-icon)) {
            width: 24px;
            height: 24px;
        }

        :global(.btn-text) {
            font-size: 1rem;
            font-weight: 500;
        }
    }

    :global(.ehagaki-app-root :where(.primary)) {
        --btn-bg: var(--theme);
        --text: white;
        font-weight: 500;
        gap: 8px;
        border: none;

        :global(.svg-icon) {
            --svg: white;
            width: 28px;
            height: 28px;
        }

        :global(.btn-text) {
            color: white;
            font-size: 1rem;
            font-weight: 500;
        }

        :global(
                .loading-placeholder.post-button-loading
                    .loader-container
                    .square
            ) {
            background-color: white;
        }

        @media (hover: hover) and (pointer: fine) {
            &:hover:not(:disabled) {
                color: light-dark(
                    color-mix(in srgb, white, black 6%),
                    color-mix(in srgb, white, black 10%)
                );
                background-color: light-dark(
                    color-mix(in srgb, var(--btn-bg), black 4%),
                    color-mix(in srgb, var(--btn-bg), black 7%)
                );

                :global(.btn-text) {
                    color: currentColor;
                }
            }
        }
    }

    :global(:root.light .ehagaki-app-root) button.primary:hover:not(:disabled) :global(.svg-icon),
    :global(:root.dark .ehagaki-app-root) button.primary:hover:not(:disabled) :global(.svg-icon),
    :global(:host(.light) .ehagaki-app-root) button.primary:hover:not(:disabled) :global(.svg-icon),
    :global(:host(.dark) .ehagaki-app-root) button.primary:hover:not(:disabled) :global(.svg-icon) {
        background-color: currentColor;
    }

    :global(.ehagaki-app-root :where(.secondary)) {
        border: 1px solid var(--btn-border);
        --btn-bg: white;
        --text: var(--text-black);
        --border: var(--light-gray);

        @media (hover: hover) and (pointer: fine) {
            &:hover:not(:disabled) {
                background: light-dark(
                    color-mix(in srgb, var(--btn-bg), black 3%),
                    color-mix(in srgb, var(--btn-bg), black 8%)
                );
                color: light-dark(
                    color-mix(in srgb, var(--text), black 6%),
                    black
                );
            }
        }
    }

    /* A quiet bordered button, so a filled primary action next to it stays the main one. */
    :global(.ehagaki-app-root :where(.outline)) {
        --btn-bg: transparent;
        border: 1px solid var(--border-hr);
        color: var(--text);

        @media (hover: hover) and (pointer: fine) {
            &:hover:not(:disabled) {
                border-color: var(--theme);
                background: color-mix(in srgb, transparent, var(--theme) 8%);
                color: var(--text);
            }
        }
    }

    /* はがきの郵便番号枠。押せないときも枠は薄くせず、中のアイコンだけを薄くする */
    .header {
        border: 2px solid var(--accent-color-custom, var(--hagaki));

        &:disabled {
            opacity: 1;
        }

        :global(.svg-icon) {
            transition:
                opacity var(--motion-fast) ease-out,
                rotate var(--motion-base) var(--ease-spring),
                translate var(--motion-base) var(--ease-spring);
        }

        &:disabled :global(.svg-icon) {
            opacity: 0.3;
        }

        @media (hover: hover) and (pointer: fine) {
            :global(:root.light) &,
            :global(:host(.light)) & {
                &:hover:not(:disabled) {
                    border-color: color-mix(
                        in srgb,
                        var(--accent-color-custom, var(--hagaki)),
                        black 3%
                    );
                }
            }
        }

        :global(:root.light) &,
        :global(:host(.light)) & {
            --btn-bg: var(--base-color-surface-button, var(--surface-editor));
        }
    }

    .danger {
        --btn-bg: var(--danger);
        --text: white;
        border: none;

        @media (hover: hover) and (pointer: fine) {
            &:hover:not(:disabled) {
                background-color: light-dark(
                    color-mix(in srgb, var(--btn-bg), black 8%),
                    color-mix(in srgb, var(--btn-bg), black 12%)
                );
                color: light-dark(
                    color-mix(in srgb, white, black 8%),
                    color-mix(in srgb, white, black 12%)
                );
            }
        }
    }

    .warning {
        --btn-bg: hsl(58, 99%, 74%);
        --text: var(--text-black);
        border: none;

        @media (hover: hover) and (pointer: fine) {
            &:hover:not(:disabled) {
                background: light-dark(
                    color-mix(in srgb, var(--btn-bg), black 8%),
                    color-mix(in srgb, var(--btn-bg), black 12%)
                );
            }
        }
    }

    .footer {
        max-width: 100px;
        flex: 1 1 0;
        --btn-bg: transparent;
    }

    button:is(.close, .copy) {
        --btn-bg: rgb(0 0 0 / var(--overlay-opacity));
        --svg: whitesmoke;
        width: 50px;
        height: 50px;
        padding: 0;
        border: none;
        opacity: 0.8;
        backdrop-filter: blur(4px);
        transition: background 0.2s ease;
        background: var(--btn-bg);

        :global(.svg-icon) {
            width: var(--icon-size);
            height: var(--icon-size);
            mask-image: var(--icon-mask);
        }

        @media (hover: hover) and (pointer: fine) {
            &:hover:not(:disabled) {
                --btn-bg: rgb(25 25 25 / var(--hover-overlay-opacity));
                background: var(--btn-bg);
            }
        }
    }

    button.close {
        --overlay-opacity: 0.5;
        --hover-overlay-opacity: 0.5;
        --icon-size: 32px;
        --icon-mask: url("/icons/close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    button.copy {
        --overlay-opacity: 0.45;
        --hover-overlay-opacity: 0.45;
        --icon-size: 20px;
        --icon-mask: url("/icons/file_copy_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    /* --- Shape Styles --- */
    .square,
    .circle {
        padding: 0;
    }

    .square {
        border-radius: 0;

        :global(:where(.svg-icon)) {
            width: 30px;
            height: 30px;
        }
    }
    .rounded {
        border-radius: var(--radius);
    }
    .pill {
        border-radius: 50px;
    }
    .circle {
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        aspect-ratio: 1;

        :global(.svg-icon) {
            width: 28px;
            height: 28px;
        }
    }

    /* --- Content Layout Styles --- */
    :global(.ehagaki-app-root :where(.content-iconText)) {
        gap: 8px;
        padding: 12px 18px 12px 14px;
    }

    .content-icon {
        padding: 0;

        :global(:where(.svg-icon)) {
            width: 30px;
            height: 30px;
        }
    }
</style>
