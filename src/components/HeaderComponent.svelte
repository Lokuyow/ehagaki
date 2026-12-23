<script lang="ts">
    import type { RelayDeliveryToast } from "../lib/relay/deliveryToasts";
    import { _ } from "svelte-i18n";
    import { Tooltip } from "bits-ui";
    import { editorState } from "../stores/editorStore.svelte";
    import Button from "./Button.svelte";
    import BalloonMessage from "./BalloonMessage.svelte";
    import MascotPostmark from "./MascotPostmark.svelte";
    import { type BalloonMessage as BalloonMessageType } from "../lib/types";
    import { resolveCompactMessageText } from "../lib/utils/headerComponentUtils";
    import { preventKeyboardFocusChange } from "../lib/utils/keyboardFocusUtils";
    import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";

    const mascotId = $props.id();
    const OFFICIAL_EHAGAKI_URL = "https://lokuyow.github.io/ehagaki/";

    interface Props {
        onResetPostContent: () => void;
        onShowDraftList: () => void;
        onChooseTarget?: () => void;
        /** ボタンに触れた時点で、開く画面の読み込みを始める */
        onPreloadDialog?: (dialog: "draft-list" | "composer-target") => void;
        canResetPostContent?: boolean;
        balloonMessage?: BalloonMessageType | null;
        compactMessage?: BalloonMessageType | null;
        deliveryProgress?: RelayDeliveryToast;
        showMascot?: boolean;
        showFlavorText?: boolean;
        showTestLabel?: boolean;
    }

    let {
        onResetPostContent,
        onShowDraftList,
        onChooseTarget = () => undefined,
        onPreloadDialog = undefined,
        canResetPostContent = undefined,
        balloonMessage = null,
        compactMessage = null,
        deliveryProgress = undefined,
        showMascot = true,
        showFlavorText = true,
        showTestLabel = false,
    }: Props = $props();
    const runtimeEnvironment = getAppRuntimeEnvironment();
    const overlayTarget = runtimeEnvironment.overlayTarget;
    const isContainerLayout = runtimeEnvironment.layoutMode === "container";
    const isWebComponent = runtimeEnvironment.runtimeKind === "web-component";
    const isIframe = runtimeEnvironment.runtimeKind === "iframe";
    const siteIconHref = isWebComponent
        ? OFFICIAL_EHAGAKI_URL
        : runtimeEnvironment.appHomeHref;
    // In an iframe the mascot replaces the clear button while it is shown.
    let showClearButton = $derived(!isIframe || !showMascot);

    // Navigating the iframe elsewhere would drop parentOrigin and with it the
    // parent client session, so start over by reloading the embed URL instead.
    function handleIframeMascotClick(): void {
        if (postStatus.sending || isUploading) return;
        runtimeEnvironment.window?.location.reload();
    }

    let postStatus = $derived(editorState.postStatus);
    let isUploading = $derived(editorState.isUploading);
    let canPost = $derived(editorState.canPost);
    let canResetCurrentPostContent = $derived(canResetPostContent ?? canPost);
    const mascotOuterFill = "var(--mascot-accent-color, #3FB57E)";
    const mascotInnerFill = "var(--mascot-inner-color, #EDFCF5)";
    const mascotFaceFill = "var(--mascot-face-color, #4D524F)";
    let compactSuccessText = $derived(
        $_("balloonMessage.success.compact_post_success") || "投稿完了",
    );
    let compactMessageText = $derived(
        resolveCompactMessageText(compactMessage, compactSuccessText),
    );
    const deliveryRatio = $derived(!deliveryProgress || deliveryProgress.progress.discovering ? 0
        : deliveryProgress.progress.state === "complete" ? 1
        : Math.min(.95, deliveryProgress.progress.total ? deliveryProgress.progress.accepted / deliveryProgress.progress.total : 0));
    // Faint enough that the filling stamp clearly stands out from what is still pending.
    const MASCOT_PENDING_OPACITY = .15;
    // The delivery row retires ~400ms after completion, so the celebration keeps its own clock.
    const MASCOT_CELEBRATION_MS = 700;
    // The postmark stays readable after the stamp has settled, then fades by itself.
    const POSTMARK_VISIBLE_MS = 4500;
    const deliveryCelebrates = $derived(!!deliveryProgress && deliveryProgress.progress.accepted > 0
        && deliveryProgress.progress.state !== "cancelled"
        && (deliveryProgress.progress.state === "complete" || deliveryProgress.fading));
    let celebrating = $state(false);
    let celebrationTimer: ReturnType<typeof setTimeout> | undefined;
    let postmarkDate = $state.raw<Date | null>(null);
    let postmarkTimer: ReturnType<typeof setTimeout> | undefined;
    $effect(() => {
        if (!deliveryCelebrates) return;
        celebrating = true;
        clearTimeout(celebrationTimer);
        celebrationTimer = setTimeout(() => { celebrating = false; }, MASCOT_CELEBRATION_MS);
        postmarkDate = new Date();
        clearTimeout(postmarkTimer);
        postmarkTimer = setTimeout(() => { postmarkDate = null; }, POSTMARK_VISIBLE_MS);
    });
    $effect(() => () => {
        clearTimeout(celebrationTimer);
        clearTimeout(postmarkTimer);
    });
</script>

<div
    class="header-container"
    class:container-layout={isContainerLayout}
>
    <div class={["header-left", { "test-build-with-mascot": showTestLabel && showMascot }]}>
        {#if showMascot}
            <svelte:element
                this={isIframe ? "button" : "a"}
                href={isIframe ? undefined : siteIconHref}
                type={isIframe ? "button" : undefined}
                role={isIframe ? "button" : undefined}
                class="site-icon-link"
                aria-label={isIframe ? $_("postComponent.clear_editor") : "ehagaki"}
                title={isIframe ? $_("postComponent.clear_editor") : undefined}
                target={isWebComponent ? "_blank" : undefined}
                rel={isWebComponent ? "noopener noreferrer" : undefined}
                onmousedown={isIframe ? preventKeyboardFocusChange : undefined}
                ontouchstart={isIframe ? preventKeyboardFocusChange : undefined}
                onclick={isIframe ? handleIframeMascotClick : undefined}
            >
                <svg
                    class="site-icon"
                    class:mascot-delivery-complete={celebrating}
                    class:mascot-speaking={showFlavorText && !!balloonMessage}
                    style={`--mascot-celebration-ms:${MASCOT_CELEBRATION_MS}ms`}
                    viewBox="0 0 700 700"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <g id={`${mascotId}-art`}>
                    <path
                        d="M85 0C93.2843 0 99.7748 6.86473 102.22 14.7798C108.523 35.179 127.531 50 150 50C172.469 50 191.477 35.179 197.78 14.7798C200.225 6.86473 206.716 0 215 0H285C293.284 0 299.775 6.86473 302.22 14.7798C308.523 35.179 327.531 50 350 50C372.469 50 391.477 35.179 397.78 14.7798C400.225 6.86473 406.716 0 415 0H485C493.284 0 499.775 6.86473 502.22 14.7798C508.523 35.179 527.531 50 550 50C572.469 50 591.477 35.179 597.78 14.7798C600.225 6.86473 606.716 0 615 0H685C693.284 0 700 6.71573 700 15V79C700 87.2843 693.135 93.7748 685.22 96.2204C664.821 102.523 650 121.531 650 144C650 166.469 664.821 185.477 685.22 191.78C693.135 194.225 700 200.716 700 209V279C700 287.284 693.135 293.775 685.22 296.22C664.821 302.523 650 321.531 650 344C650 366.469 664.821 385.477 685.22 391.78C693.135 394.225 700 400.716 700 409V479C700 487.284 693.135 493.775 685.22 496.22C664.821 502.523 650 521.531 650 544C650 566.469 664.821 585.477 685.22 591.78C693.135 594.225 700 600.716 700 609V685C700 693.284 693.284 700 685 700H615C606.716 700 600.225 693.135 597.78 685.22C591.477 664.821 572.469 650 550 650C527.531 650 508.523 664.821 502.22 685.22C499.775 693.135 493.284 700 485 700H415C406.716 700 400.225 693.135 397.78 685.22C391.477 664.821 372.469 650 350 650C327.531 650 308.523 664.821 302.22 685.22C299.775 693.135 293.284 700 285 700H215C206.716 700 200.225 693.135 197.78 685.22C191.477 664.821 172.469 650 150 650C127.531 650 108.523 664.821 102.22 685.22C99.7748 693.135 93.2843 700 85 700H15C6.71573 700 0 693.284 0 685V609C0 600.716 6.86473 594.225 14.7798 591.78C35.179 585.477 50 566.469 50 544C50 521.531 35.179 502.523 14.7798 496.22C6.86473 493.775 0 487.284 0 479V409C0 400.716 6.86473 394.225 14.7798 391.78C35.179 385.477 50 366.469 50 344C50 321.531 35.179 302.523 14.7798 296.22C6.86473 293.775 0 287.284 0 279V209C0 200.716 6.86473 194.225 14.7798 191.78C35.179 185.477 50 166.469 50 144C50 121.531 35.179 102.523 14.7798 96.2204C6.86473 93.7748 0 87.2843 0 79V15C0 6.71573 6.71573 0 15 0H85Z"
                        fill={mascotOuterFill}
                        data-mascot-part="outer"
                    />
                    <rect
                        x="90"
                        y="90"
                        width="520"
                        height="520"
                        rx="15"
                        fill={mascotInnerFill}
                        data-mascot-part="inner"
                    />
                    <path
                        d="M402.84 444.677C407.332 435.388 401.155 424.496 390.842 424.148C371.637 423.5 352.138 424.309 332.96 426.552C323.152 427.699 317.817 438.316 322.303 447.113V447.113C325.214 452.821 331.494 455.935 337.849 455.108C354.489 452.943 371.523 452.284 388.167 453.162C394.319 453.486 400.159 450.224 402.84 444.677V444.677Z"
                        fill={mascotFaceFill}
                        data-mascot-part="face"
                    />
                    <g class="mascot-eye"><rect
                        width="46.7771"
                        height="133.689"
                        rx="23.3885"
                        transform="matrix(0.99863 -0.052336 0.048357 0.99883 155.532 284.427)"
                        fill={mascotFaceFill}
                        data-mascot-part="face"
                    /></g>
                    <g class="mascot-eye"><path
                        d="M499.352 306.026C499.43 293.111 509.963 282.607 522.878 282.564V282.564C535.793 282.521 546.199 292.955 546.12 305.87L545.591 392.817C545.512 405.731 534.979 416.235 522.064 416.279V416.279C509.149 416.322 498.744 405.887 498.822 392.973L499.352 306.026Z"
                        fill={mascotFaceFill}
                        data-mascot-part="face"
                    /></g>
                        </g>
                        <clipPath id={`${mascotId}-progress`}>
                            <rect class="mascot-progress-clip" width="700" height="700"
                                style={`transform:translateY(${700 * (1 - deliveryRatio)}px)`} />
                        </clipPath>
                    </defs>
                    <use href={`#${mascotId}-art`} class="mascot-progress-base"
                        style={`opacity:${deliveryProgress && !deliveryProgress.fading ? MASCOT_PENDING_OPACITY : 1};transition-duration:${deliveryProgress?.fading ? deliveryProgress.fadeMs : 150}ms`} />
                    {#if deliveryProgress}
                        <use href={`#${mascotId}-art`} clip-path={`url(#${mascotId}-progress)`} />
                    {/if}
                </svg>
                {#if postmarkDate}
                    {#key postmarkDate}
                        <MascotPostmark
                            date={postmarkDate}
                            stampMs={MASCOT_CELEBRATION_MS}
                            visibleMs={POSTMARK_VISIBLE_MS}
                        />
                    {/key}
                {/if}
            </svelte:element>
            {#if deliveryProgress}
                <span class="mascot-progress-accessible" role="progressbar"
                    aria-label={$_(deliveryProgress.progress.discovering ? "relayDelivery.discovering" : "relayDelivery.progress", { values: { accepted: deliveryProgress.progress.accepted, total: deliveryProgress.progress.total } })}
                    aria-valuemin={0} aria-valuemax={100}
                    aria-valuenow={deliveryProgress.progress.discovering ? undefined : Math.round(deliveryRatio * 100)}></span>
            {/if}
        {/if}
        {#if showTestLabel}
            <span class="test-build-label">{$_("testBuildLabel")}</span>
        {/if}
        {#if showFlavorText && balloonMessage}
            <BalloonMessage
                type={balloonMessage.type}
                message={balloonMessage.message}
            />
        {/if}
        {#if (!showFlavorText || !showMascot) && compactMessage}
            <div class="compact-message {compactMessage.type}">
                <span class="compact-message-text">{compactMessageText}</span>
            </div>
        {/if}
    </div>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
        class="header-actions"
        onmousedown={preventKeyboardFocusChange}
        ontouchstart={preventKeyboardFocusChange}
    >
        <Tooltip.Provider>
            <div class="buttons-container">
                {#if showClearButton}
                    <Tooltip.Root delayDuration={500}>
                        <Tooltip.Trigger>
                            {#snippet child({ props })}
                                {@const { onclick: tooltipOnclick, ...restProps } =
                                    props}
                                <Button
                                    variant="header"
                                    shape="square"
                                    contentLayout="icon"
                                    className="clear-button"
                                    disabled={!canResetCurrentPostContent ||
                                        postStatus.sending ||
                                        isUploading}
                                    onClick={(e) => {
                                        onResetPostContent();
                                        if (typeof tooltipOnclick === "function") {
                                            tooltipOnclick(e);
                                        }
                                    }}
                                    ariaLabel={$_("postComponent.clear_editor")}
                                    {...restProps}
                                >
                                    <div class="trash-icon svg-icon"></div>
                                </Button>
                            {/snippet}
                        </Tooltip.Trigger>
                        <Tooltip.Portal to={overlayTarget}>
                            <Tooltip.Content sideOffset={8} class="tooltip-content">
                                {$_("postComponent.clear_editor")}
                            </Tooltip.Content>
                        </Tooltip.Portal>
                    </Tooltip.Root>
                {/if}
                <Tooltip.Root delayDuration={500}>
                    <Tooltip.Trigger>
                        {#snippet child({ props })}
                            {@const { onclick: tooltipOnclick, ...restProps } =
                                props}
                            <Button
                                variant="header"
                                shape="square"
                                contentLayout="icon"
                                className="draft-list-button"
                                onmouseenter={() => onPreloadDialog?.("draft-list")}
                                onpointerdowncapture={() => onPreloadDialog?.("draft-list")}
                                onClick={(e) => {
                                    onShowDraftList();
                                    if (typeof tooltipOnclick === "function") {
                                        tooltipOnclick(e);
                                    }
                                }}
                                ariaLabel={$_("draft.list_title") ||
                                    "下書き"}
                                {...restProps}
                            >
                                <div class="list-icon svg-icon"></div>
                            </Button>
                        {/snippet}
                    </Tooltip.Trigger>
                    <Tooltip.Portal to={overlayTarget}>
                        <Tooltip.Content sideOffset={8} class="tooltip-content">
                            {$_("draft.list_title") || "下書き"}
                        </Tooltip.Content>
                    </Tooltip.Portal>
                </Tooltip.Root>
                <Tooltip.Root delayDuration={500}>
                    <Tooltip.Trigger>
                        {#snippet child({ props })}
                            {@const { onclick: tooltipOnclick, ...restProps } =
                                props}
                            <Button
                                variant="header"
                                shape="square"
                                contentLayout="icon"
                                className="choose-target-button"
                                onmouseenter={() => onPreloadDialog?.("composer-target")}
                                onpointerdowncapture={() => onPreloadDialog?.("composer-target")}
                                disabled={postStatus.sending || isUploading}
                                onClick={(e) => {
                                    onChooseTarget();
                                    if (typeof tooltipOnclick === "function") {
                                        tooltipOnclick(e);
                                    }
                                }}
                                ariaLabel={$_("composerTarget.title")}
                                {...restProps}
                            >
                                <div class="choose-target-icon svg-icon"></div>
                            </Button>
                        {/snippet}
                    </Tooltip.Trigger>
                    <Tooltip.Portal to={overlayTarget}>
                        <Tooltip.Content sideOffset={8} class="tooltip-content">
                            {$_("composerTarget.title")}
                        </Tooltip.Content>
                    </Tooltip.Portal>
                </Tooltip.Root>
            </div>
        </Tooltip.Provider>
    </div>
</div>

<style>
    .mascot-progress-base { transition: opacity 150ms ease-out; }
    .mascot-progress-clip { transition: transform 150ms ease-out; }
    .mascot-progress-accessible { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    /* 消印（MascotPostmark）が 28% で当たり、切手が沈んで戻る */
    .mascot-delivery-complete { animation: mascot-delivery-complete var(--mascot-celebration-ms) linear; transform-origin: center; }
    @keyframes mascot-delivery-complete {
        0%, 24% { transform: scale(1) rotate(0); }
        33% { transform: scale(0.84) rotate(3deg); }
        52% { transform: scale(1.1) rotate(-4deg); }
        70% { transform: scale(0.97) rotate(1.5deg); }
        86% { transform: scale(1.02) rotate(0); }
        100% { transform: scale(1) rotate(0); }
    }
    /* 目は、話し始めたときとポインターを重ねたときだけまばたきする（待機中に動かし続けない） */
    .mascot-eye { transform-box: fill-box; transform-origin: center; }
    .mascot-speaking .mascot-eye { animation: mascot-blink 700ms ease-in-out; }
    @keyframes mascot-blink {
        0%, 18%, 34%, 58%, 74%, 100% { transform: scaleY(1); }
        26%, 66% { transform: scaleY(0.08); }
    }
    @media (hover: hover) and (pointer: fine) {
        .site-icon-link:hover .site-icon { rotate: -5deg; scale: 1.05; }
        .site-icon-link:hover .mascot-eye { animation: mascot-blink-hover 500ms ease-in-out; }
    }
    @keyframes mascot-blink-hover {
        0%, 30%, 70%, 100% { transform: scaleY(1); }
        50% { transform: scaleY(0.08); }
    }
    @media (prefers-reduced-motion: reduce) {
        .mascot-delivery-complete,
        .mascot-speaking .mascot-eye,
        .site-icon-link:hover .mascot-eye { animation: none; }
        .site-icon-link:hover .site-icon { rotate: none; scale: none; }
    }
    @media (prefers-reduced-motion: reduce) { .mascot-progress-base, .mascot-progress-clip { transition: none; } }

    .header-container {
        max-width: 800px;
        width: 100%;
        height: 58px;
        margin-bottom: 6px;
        padding: 0 8px;
        display: flex;
        align-items: center;
        position: relative;
    }

    /* 宛名側と通信文を分けるはがきの罫線 */
    .header-container::after {
        content: "";
        position: absolute;
        inset-inline: 8px;
        bottom: -4px;
        height: 1px;
        background: var(--border-hr);
        pointer-events: none;
    }

    .header-left {
        display: flex;
        align-items: center;
        height: 100%;
        width: 100%;
        min-width: 0;
    }

    .site-icon-link {
        position: relative;
        display: flex;
        height: 100%;
    }

    :global(.ehagaki-app-root button.site-icon-link),
    :global(.ehagaki-app-root button.site-icon-link:hover:not(:disabled)) {
        background-color: transparent;
    }

    .test-build-label {
        flex: none;
        margin-inline: 4px;
        /* Center the visible Arial capitals within the band. */
        padding: 3px 6px 1px;
        background: #682540;
        color: white;
        font-family: Arial, sans-serif;
        font-size: 0.75rem;
        font-weight: 700;
        line-height: 1.1;
        white-space: nowrap;
    }

    .site-icon {
        --mascot-accent-color: var(--accent-color-custom, #3FB57E);
        --mascot-inner-color: var(--accent-color-custom-inner, #EDFCF5);
        --mascot-face-color: var(--accent-color-custom-face, #4D524F);
        width: 52px;
        height: 52px;
        margin-top: auto;
        transition:
            rotate var(--motion-base) var(--ease-spring),
            scale var(--motion-base) var(--ease-spring);
    }

    .test-build-with-mascot {
        position: relative;
    }

    .test-build-with-mascot .test-build-label {
        position: absolute;
        inset-inline-start: 8px;
        bottom: 4px;
        width: 36px;
        margin: 0;
        padding-inline: 0;
        text-align: center;
        pointer-events: none;
    }

    .compact-message {
        --compact-message-bg: color-mix(
            in srgb,
            var(--dialog-bg) 82%,
            var(--base) 18%
        );
        --compact-message-color: var(--text);
        --compact-message-border: var(--border-hr);
        display: flex;
        align-items: center;
        min-width: 0;
        max-width: min(100%, 280px);
        margin: 0 6px;
        padding: 8px 10px;
        background: var(--compact-message-bg);
        color: var(--compact-message-color);
        font-size: 1rem;
        line-height: 1.2;
        border: 1px solid var(--compact-message-border);
        animation: compact-message-enter var(--motion-enter) var(--ease-enter);
    }

    @keyframes compact-message-enter {
        from {
            transform: translateX(-8px);
        }
    }

    .compact-message.success {
        --compact-message-bg: var(--message-success-bg);
        --compact-message-color: var(--message-success-color);
        --compact-message-border: var(--message-success-border);
    }

    .compact-message.error,
    .compact-message.warning {
        --compact-message-bg: var(--message-error-bg);
        --compact-message-color: var(--message-error-color);
        --compact-message-border: var(--message-error-border);
    }

    .compact-message.tips {
        --compact-message-bg: var(--message-tips-bg);
        --compact-message-color: var(--message-tips-color);
        --compact-message-border: var(--message-tips-border);
    }

    .compact-message.flavor {
        --compact-message-bg: var(--message-flavor-bg);
        --compact-message-color: var(--message-flavor-color);
        --compact-message-border: var(--message-flavor-border);
    }

    .compact-message-text {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .header-actions {
        display: flex;
        justify-content: flex-end;
        align-items: center;
        width: fit-content;
        height: 100%;
        margin-inline-start: auto;
    }

    .buttons-container {
        display: flex;
        gap: 4px;
        align-items: center;
        height: 100%;
    }

    :global(.header.clear-button),
    :global(.header.draft-list-button),
    :global(.header.choose-target-button) {
        width: 50px;
    }

    .trash-icon,
    .list-icon,
    .choose-target-icon {
        --icon-size: 30px;
    }

    .trash-icon {
        mask-image: url("/icons/delete_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .list-icon {
        mask-image: url("/icons/edit_note_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .choose-target-icon {
        mask-image: url("/icons/alternate_email_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
        .buttons-container :global(button:hover:not(:disabled) .trash-icon) {
            rotate: -10deg;
        }

        .buttons-container :global(button:hover:not(:disabled) .list-icon) {
            translate: 2px -2px;
        }

        .buttons-container :global(button:hover:not(:disabled) .choose-target-icon) {
            rotate: 18deg;
        }
    }

    :global(.tooltip-content) {
        --tooltip-padding: 12px;
        --tooltip-font-size: 1rem;
        --tooltip-line-height: normal;
        --tooltip-z-index: 100;
        --tooltip-max-width: none;
        font-weight: 600;
    }
</style>
