<script lang="ts">
    import type { Snippet } from "svelte";
    import { _ } from "svelte-i18n";
    import { DropdownMenu, Tooltip } from "bits-ui";
    import Button from "./Button.svelte";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import {
        contentWarningStore,
        contentWarningReasonStore,
    } from "../stores/tagsStore.svelte";
    import { editorState, submitPost } from "../stores/editorStore.svelte";
    import {
        isComposerInputFocusActive,
        preventKeyboardFocusChange,
    } from "../lib/utils/keyboardFocusUtils";
    import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";
    import { usePostButtonLongPress } from "../lib/hooks/usePostButtonLongPress.svelte";
    import { settingsStore } from "../stores/settingsStore.svelte";

    interface Props {
        onUploadImage?: () => void;
        onUploadFile?: () => void;
        onPostButtonTap?: () => void;
        customEmojiPickerOpen?: boolean;
        onCustomEmojiPickerOpenChange?: (open: boolean) => void;
        hasPostingCapability?: boolean;
        showPostButton?: boolean;
        postLoading?: boolean;
        mediaEnabled?: boolean;
        fileAttachmentAvailable?: boolean;
        fileAttachmentDisabled?: boolean;
        customEmojiEnabled?: boolean;
        customEmojiAvailable?: boolean;
        contentWarningAvailable?: boolean;
        /** NIP-88 アンケート作成ボタンを表示するか */
        pollAvailable?: boolean;
        /** 投稿できない状態などでアンケートを作成できない場合 */
        pollDisabled?: boolean;
        /** trigger はダイアログを閉じたあとにフォーカスを戻すボタン */
        onOpenPollDialog?: (trigger: HTMLElement | null) => void;
    }

    interface TooltipButtonConfig {
        tooltip: string;
        ariaLabel: string;
        onClick: () => void;
        className?: string;
        selected?: boolean;
        pressed?: boolean;
        disabled?: boolean;
    }

    const overlayTarget = getAppRuntimeEnvironment().overlayTarget;
    const isHostOwnedLiteBuild = typeof __EHAGAKI_COMPOSER_LITE__ !== 'undefined' && __EHAGAKI_COMPOSER_LITE__;
    const PROGRESS_RING_CIRCUMFERENCE = 100.53; // 2π × 16px

    let {
        onUploadImage,
        onUploadFile,
        onPostButtonTap,
        customEmojiPickerOpen = false,
        onCustomEmojiPickerOpenChange,
        hasPostingCapability = false,
        showPostButton = true,
        postLoading,
        mediaEnabled = true,
        fileAttachmentAvailable = false,
        fileAttachmentDisabled = false,
        customEmojiEnabled = true,
        customEmojiAvailable = true,
        contentWarningAvailable = true,
        pollAvailable = false,
        pollDisabled = false,
        onOpenPollDialog,
    }: Props = $props();

    // エディタ状態を取得
    let postStatus = $derived(editorState.postStatus);
    let isUploading = $derived(editorState.isUploading);

    let mediaDisabled = $derived(
        !hasPostingCapability ||
            postStatus.sending ||
            editorState.isSubmitPending ||
            isUploading,
    );
    let fileAttachmentVisible = $derived(fileAttachmentAvailable && mediaEnabled);
    let effectiveFileAttachmentDisabled = $derived(
        mediaDisabled || fileAttachmentDisabled,
    );
    let hasMoreMenu = $derived(fileAttachmentVisible || pollAvailable);
    let moreMenuDisabled = $derived(
        (!fileAttachmentVisible || effectiveFileAttachmentDisabled) &&
            (!pollAvailable || pollDisabled),
    );
    let moreMenuOpen = $state(false);
    let moreMenuTooltipOpen = $state(false);
    let moreMenuButton = $state<HTMLElement | null>(null);
    let suppressMenuCloseAutoFocus = false;
    // 入力欄にフォーカスがあるままタッチで開いたメニューは、フォーカスを動かさずキーボードを閉じない
    let moreMenuKeepsInputFocus = false;
    let moreMenuPointerType = "";
    // 項目を選んだあとフォーカスだけがボタンへ戻るときは、操作していないツールチップを出さない
    let skipTooltipOnFocusReturn = false;

    $effect(() => {
        if (moreMenuDisabled && moreMenuOpen) {
            moreMenuOpen = false;
        }
    });
    let postDisabled = $derived(
        !editorState.canPost ||
            editorState.isSubmitPending ||
            postStatus.sending ||
            !!postLoading ||
            isUploading ||
            !hasPostingCapability ||
            !!postStatus.completed,
    );

    // TOP uses shared delivery readiness; other surfaces retain their short hold.
    let isShowingLoader = $state(false);

    // 送信中のローダー表示管理
    $effect(() => {
        if (postLoading !== undefined) {
            isShowingLoader = postLoading;
            return;
        }
        if (postStatus.sending) {
            isShowingLoader = true;
        } else if (isShowingLoader) {
            // 送信完了したら0.4秒後にローダーを隠す
            const timer = setTimeout(() => {
                isShowingLoader = false;
            }, 400);
            return () => clearTimeout(timer);
        }
    });

    // Content Warning状態を取得
    let contentWarningActive = $derived(contentWarningStore.value);
    let failClosedContentWarning = $derived(
        settingsStore.failClosedContentWarning,
    );

    // Content Warningトグル
    function toggleContentWarning() {
        contentWarningStore.toggle();
        if (!contentWarningStore.value) {
            // disabledになった時はreasonをクリア
            contentWarningReasonStore.reset();
        }
    }

    // 長押し投稿（タッチ操作）
    const longPress = usePostButtonLongPress({
        isDisabled: () => postDisabled,
        onComplete: () => submitPost(),
        onReleaseEarly: () => onPostButtonTap?.(),
    });

    let postTooltipOpen = $state(false);

    function preservePostPressFocus(event: Event) {
        // Posting must not suppress the active IME when viewport detection is
        // a false negative. Other toolbar buttons retain their existing policy.
        if (!isHostOwnedLiteBuild && event.target instanceof Element && event.target.closest('button.post-button')) {
            event.preventDefault();
        } else {
            preventKeyboardFocusChange(event);
        }
    }

    function startLongPress(event: PointerEvent) {
        longPress.start(event);
        if (longPress.ringVisible) {
            postTooltipOpen = false;
        }
    }

    function handlePostClick() {
        if (longPress.consumeSuppressedClick()) {
            return;
        }

        if (!postDisabled) {
            submitPost();
        }
    }

    function setCustomEmojiPickerOpen(open: boolean): void {
        onCustomEmojiPickerOpenChange?.(open);
    }
</script>

{#snippet tooltipButton(config: TooltipButtonConfig, icon: Snippet)}
    <Tooltip.Root delayDuration={500}>
        <Tooltip.Trigger>
            {#snippet child({ props })}
                {@const { onclick: tooltipOnclick, ...restProps } = props}
                <Button
                    variant="footer"
                    contentLayout="icon"
                    className={config.className}
                    selected={config.selected}
                    disabled={config.disabled}
                    aria-pressed={config.pressed}
                    onClick={(e) => {
                        config.onClick();
                        if (typeof tooltipOnclick === "function") {
                            tooltipOnclick(e);
                        }
                    }}
                    ariaLabel={config.ariaLabel}
                    {...restProps}
                >
                    {@render icon()}
                </Button>
            {/snippet}
        </Tooltip.Trigger>
        <Tooltip.Portal to={overlayTarget}>
            <Tooltip.Content sideOffset={8} class="tooltip-content">
                {config.tooltip}
            </Tooltip.Content>
        </Tooltip.Portal>
    </Tooltip.Root>
{/snippet}

{#snippet imageIcon()}
    <div class="image-icon svg-icon"></div>
{/snippet}

{#snippet contentWarningIcon()}
    <div
        class="content-warning-icon svg-icon"
        class:fail-closed-format={failClosedContentWarning}
    ></div>
{/snippet}

{#snippet moreMenuIcon()}
    <div class="more-menu-icon svg-icon"></div>
{/snippet}

<div class="footer-button-bar" data-long-pressing={longPress.ringVisible}>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
        class="button-container"
        onpointerdowncapture={preservePostPressFocus}
        ontouchstartcapture={preservePostPressFocus}
    >
        <div class="button-group-left">
            {#if mediaEnabled}
                {@render tooltipButton(
                    {
                        tooltip: $_("keyboardButtonBar.upload_image_tooltip"),
                        ariaLabel: $_("postComponent.upload_image"),
                        onClick: () => onUploadImage?.(),
                        className: "image-button",
                        disabled: mediaDisabled,
                    },
                    imageIcon,
                )}
            {/if}
            {#if customEmojiAvailable}
                <Button
                    variant="footer"
                    contentLayout="icon"
                    className="custom-emoji-button"
                    selected={customEmojiPickerOpen}
                    disabled={!customEmojiEnabled ||
                        postStatus.sending}
                    aria-expanded={customEmojiPickerOpen}
                    onClick={() => {
                        setCustomEmojiPickerOpen(!customEmojiPickerOpen);
                    }}
                    ariaLabel={$_("keyboardButtonBar.custom_emoji")}
                >
                    <div
                        class="custom-emoji-icon svg-icon"
                        class:active={customEmojiPickerOpen}
                    ></div>
                </Button>
            {/if}
        </div>
        <div class="button-group-center">
            {#if showPostButton}
                {#if longPress.ringVisible}
                    <div class="progress-ring-container">
                        <svg
                            class="progress-ring"
                            width="52"
                            height="52"
                            viewBox="-6 -6 52 52"
                            aria-hidden="true"
                        >
                            <circle
                                class="progress-ring-bg"
                                cx="20"
                                cy="20"
                                r="16"
                            />
                            <circle
                                class="progress-ring-bar"
                                cx="20"
                                cy="20"
                                r="16"
                                style="stroke-dashoffset: {PROGRESS_RING_CIRCUMFERENCE *
                                    (1 - longPress.progress)}px"
                            />
                        </svg>
                    </div>
                {/if}
                <Tooltip.Root
                    delayDuration={500}
                    bind:open={
                        () => postTooltipOpen,
                        (v) => {
                            if (!longPress.blocksTooltip || !v) postTooltipOpen = v;
                        }
                    }
                >
                    <Tooltip.Trigger>
                        {#snippet child({ props })}
                            {@const {
                                onclick: tooltipOnclick,
                                onpointerdown: tooltipPointerDown,
                                onpointerup: tooltipPointerUp,
                                onpointerleave: tooltipPointerLeave,
                                ...restProps
                            } = props}
                            <Button
                                variant="primary"
                                contentLayout="icon"
                                className="post-button {isShowingLoader
                                    ? 'loading'
                                    : ''}"
                                disabled={postDisabled}
                                onClick={(e) => {
                                    if (typeof tooltipOnclick === "function") {
                                        tooltipOnclick(e);
                                    }
                                    handlePostClick();
                                }}
                                ariaLabel={$_("postComponent.post")}
                                {...restProps}
                                onpointerdown={(e) => {
                                    if (typeof tooltipPointerDown === "function")
                                        tooltipPointerDown(e);
                                    startLongPress(e);
                                }}
                                onpointerupcapture={longPress.preventCompletedReleaseDefault}
                                ontouchendcapture={longPress.preventCompletedReleaseDefault}
                                onpointerup={(e) => {
                                    if (typeof tooltipPointerUp === "function")
                                        tooltipPointerUp(e);
                                    longPress.cancel();
                                }}
                                onpointerleave={(e) => {
                                    if (typeof tooltipPointerLeave === "function")
                                        tooltipPointerLeave(e);
                                    longPress.cancel();
                                }}
                                onpointercancel={longPress.cancel}
                                oncontextmenu={(e) => e.preventDefault()}
                            >
                                {#if isShowingLoader}
                                    <LoadingPlaceholder
                                        showLoader={true}
                                        text={false}
                                        customClass="post-button-loading"
                                    />
                                {:else}
                                    <div class="svg-icon" class:plane-icon={editorState.submitIcon !== 'favorite'} class:favorite-icon={editorState.submitIcon === 'favorite'}></div>
                                {/if}
                            </Button>
                        {/snippet}
                    </Tooltip.Trigger>
                    <Tooltip.Portal to={overlayTarget}>
                        <Tooltip.Content sideOffset={8} class="tooltip-content">
                            {$_("keyboardButtonBar.post_tooltip")}
                        </Tooltip.Content>
                    </Tooltip.Portal>
                </Tooltip.Root>
            {/if}
        </div>
        <div class="button-group-right">
            {#if contentWarningAvailable}
                {@render tooltipButton(
                    {
                        tooltip: $_("keyboardButtonBar.content_warning_tooltip"),
                        ariaLabel: $_("keyboardButtonBar.content_warning_toggle"),
                        onClick: toggleContentWarning,
                        selected: contentWarningActive,
                        pressed: contentWarningActive,
                    },
                    contentWarningIcon,
                )}
            {/if}
            {#if hasMoreMenu}
                <DropdownMenu.Root
                    bind:open={
                        () => moreMenuOpen,
                        (v) => {
                            moreMenuOpen = v;
                            if (v) {
                                moreMenuTooltipOpen = false;
                                suppressMenuCloseAutoFocus = false;
                                skipTooltipOnFocusReturn = false;
                                // マウスでは項目のホバーでフォーカスが動くので対象外
                                moreMenuKeepsInputFocus =
                                    moreMenuPointerType !== "mouse" &&
                                    isComposerInputFocusActive();
                            }
                        }
                    }
                >
                    <Tooltip.Root
                        delayDuration={500}
                        disabled={moreMenuOpen}
                        bind:open={
                            () => moreMenuTooltipOpen && !moreMenuOpen,
                            (v) => {
                                if (v && skipTooltipOnFocusReturn) {
                                    skipTooltipOnFocusReturn = false;
                                    return;
                                }
                                moreMenuTooltipOpen = v && !moreMenuOpen;
                            }
                        }
                    >
                        <Tooltip.Trigger>
                            {#snippet child({ props: tooltipProps })}
                                {@const {
                                    onclick: tooltipOnclick,
                                    onpointerdown: tooltipPointerDown,
                                    onpointerup: tooltipPointerUp,
                                    ...restTooltipProps
                                } = tooltipProps}
                                <DropdownMenu.Trigger
                                    bind:ref={moreMenuButton}
                                    {...restTooltipProps}
                                    disabled={moreMenuDisabled}
                                >
                                    {#snippet child({ props })}
                                        {@const {
                                            onclick: triggerOnclick,
                                            onpointerdown: triggerPointerDown,
                                            onpointerup: triggerPointerUp,
                                            ...restProps
                                        } = props}
                                        <Button
                                            variant="footer"
                                            contentLayout="icon"
                                            className="more-menu-button"
                                            selected={moreMenuOpen}
                                            disabled={moreMenuDisabled}
                                            ariaLabel={$_("keyboardButtonBar.more_menu")}
                                            onClick={(e) => {
                                                if (
                                                    typeof tooltipOnclick ===
                                                    "function"
                                                ) {
                                                    tooltipOnclick(e);
                                                }
                                                if (
                                                    typeof triggerOnclick ===
                                                    "function"
                                                ) {
                                                    triggerOnclick(e);
                                                }
                                            }}
                                            onpointerdown={(e) => {
                                                moreMenuPointerType =
                                                    e.pointerType;
                                                if (
                                                    typeof tooltipPointerDown ===
                                                    "function"
                                                ) {
                                                    tooltipPointerDown(e);
                                                }
                                                if (
                                                    typeof triggerPointerDown ===
                                                    "function"
                                                ) {
                                                    triggerPointerDown(e);
                                                }
                                            }}
                                            onpointerup={(e) => {
                                                if (
                                                    typeof tooltipPointerUp ===
                                                    "function"
                                                ) {
                                                    tooltipPointerUp(e);
                                                }
                                                if (
                                                    typeof triggerPointerUp ===
                                                    "function"
                                                ) {
                                                    triggerPointerUp(e);
                                                }
                                            }}
                                            {...restProps}
                                        >
                                            {@render moreMenuIcon()}
                                        </Button>
                                    {/snippet}
                                </DropdownMenu.Trigger>
                            {/snippet}
                        </Tooltip.Trigger>
                        <Tooltip.Portal to={overlayTarget}>
                            <Tooltip.Content
                                sideOffset={8}
                                class="tooltip-content"
                            >
                                {$_("keyboardButtonBar.more_menu_tooltip")}
                            </Tooltip.Content>
                        </Tooltip.Portal>
                    </Tooltip.Root>
                    <DropdownMenu.Portal to={overlayTarget}>
                        <DropdownMenu.Content
                            side="top"
                            align="end"
                            sideOffset={8}
                            collisionBoundary={overlayTarget.parentElement}
                            collisionPadding={8}
                            class="keyboard-more-menu-content"
                            trapFocus={false}
                            preventScroll={false}
                            onpointerdown={(event: PointerEvent) => {
                                if (moreMenuKeepsInputFocus) {
                                    event.preventDefault();
                                }
                            }}
                            onOpenAutoFocus={(event: Event) => {
                                if (moreMenuKeepsInputFocus) {
                                    event.preventDefault();
                                }
                            }}
                            onCloseAutoFocus={(event: Event) => {
                                if (
                                    suppressMenuCloseAutoFocus ||
                                    moreMenuKeepsInputFocus
                                ) {
                                    event.preventDefault();
                                    suppressMenuCloseAutoFocus = false;
                                }
                            }}
                        >
                            <div class="keyboard-more-menu-body">
                                {#if fileAttachmentVisible}
                                    <DropdownMenu.Item
                                        class="keyboard-more-menu-item"
                                        disabled={effectiveFileAttachmentDisabled}
                                        onSelect={() => {
                                            skipTooltipOnFocusReturn = true;
                                            onUploadFile?.();
                                        }}
                                    >
                                        <span
                                            class="attach-file-icon svg-icon"
                                            aria-hidden="true"
                                        ></span>
                                        <span>{$_("keyboardButtonBar.attach_file")}</span>
                                    </DropdownMenu.Item>
                                {/if}
                                {#if pollAvailable}
                                    <DropdownMenu.Item
                                        class="keyboard-more-menu-item"
                                        disabled={pollDisabled}
                                        onSelect={() => {
                                            // 開くダイアログとフォーカスを取り合わないよう、戻すのはダイアログに任せる
                                            suppressMenuCloseAutoFocus = true;
                                            skipTooltipOnFocusReturn = true;
                                            onOpenPollDialog?.(moreMenuButton);
                                        }}
                                    >
                                        <span
                                            class="poll-icon svg-icon"
                                            aria-hidden="true"
                                        ></span>
                                        <span>{$_("keyboardButtonBar.poll")}</span>
                                    </DropdownMenu.Item>
                                {/if}
                            </div>
                        </DropdownMenu.Content>
                    </DropdownMenu.Portal>
                </DropdownMenu.Root>
            {/if}
        </div>
    </div>
</div>

<style>
    .footer-button-bar {
        display: flex;
        align-items: center;
        width: 100%;
        max-width: 800px;
        height: var(--keyboard-button-bar-height);
        margin: auto;
        background: var(--footer-buttonbar-bg);
        position: var(--app-overlay-position);
        left: 0;
        right: 0;
        bottom: 0;
        /* 開閉時はキーボードに付いてスライドし、表示中のパン・高さ変化には即座に追従する */
        translate: 0 calc(-1 * var(--keyboard-button-bar-bottom));
        z-index: 98;
        transition: translate var(--keyboard-follow-duration)
            var(--keyboard-follow-easing);

        .image-icon {
            mask-image: url("/icons/image_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
            width: 36px;
            height: 36px;
        }

        .custom-emoji-icon {
            mask-image: url("/icons/sentiment_satisfied_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
            width: 32px;
            height: 32px;
        }

        .custom-emoji-icon.active {
            mask-image: url("/icons/sentiment_satisfied_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
        }

        /* postボタンは他より大きく見えるよう成長比と最小幅を優先 */
        :global(button.post-button) {
            flex: 2 1 0;
            width: clamp(40px, 24vw, 100px);
            height: var(--keyboard-button-bar-height);

            &:active {
                scale: 0.9;
                transition: scale 0.1s ease-in-out;
            }

            .favorite-icon {
                mask-image: url("/icons/favorite_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
                width: 34px;
                height: 34px;
            }

            .plane-icon {
                mask-image: url("/icons/paper-plane-solid-full.svg");
                width: 34px;
                height: 34px;
                margin-inline-end: 2px;
                margin-top: 2px;
            }
        }

        :global(.post-button-loading) {
            background-color: var(--theme);
            padding: 0;
            height: 100%;

            :global(.square) {
                background-color: var(--svg);
            }
        }

        .content-warning-icon {
            mask-image: url("/icons/warning_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
        }

        .content-warning-icon.fail-closed-format {
            mask-image: url("/icons/visibility_off_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        }

        :global(.selected .content-warning-icon) {
            --svg: var(--danger);
        }

        .more-menu-icon {
            mask-image: url("/icons/menu_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
        }
    }

    /* すき間なく並ぶので、フォーカスの枠はボタンの内側に描く */
    .footer-button-bar :global(button:focus-visible) {
        outline-offset: -2px;
    }

    .footer-button-bar .svg-icon {
        transition:
            rotate var(--motion-base) var(--ease-spring),
            translate var(--motion-base) var(--ease-spring);
    }

    @media (prefers-reduced-motion: no-preference) {
        /* 投稿できるようになったとき、紙飛行機が構える */
        .footer-button-bar :global(button.post-button:not(:disabled) .plane-icon) {
            animation: post-icon-ready var(--motion-slow) var(--ease-spring);
        }

        .footer-button-bar :global(button.post-button:not(:disabled) .favorite-icon),
        .custom-emoji-icon.active,
        .footer-button-bar :global(button.selected .content-warning-icon) {
            animation: toolbar-icon-pop var(--motion-slow) var(--ease-spring);
        }

        @media (hover: hover) and (pointer: fine) {
            .footer-button-bar :global(button.post-button:hover:not(:disabled) .plane-icon) {
                translate: 3px -3px;
            }

            .footer-button-bar :global(button.post-button:hover:not(:disabled) .favorite-icon),
            .footer-button-bar :global(button.image-button:hover:not(:disabled) .image-icon),
            .footer-button-bar :global(button.more-menu-button:hover:not(:disabled) .more-menu-icon) {
                translate: 0 -2px;
            }

            .footer-button-bar :global(button.custom-emoji-button:hover:not(:disabled) .custom-emoji-icon) {
                rotate: 14deg;
            }

            .footer-button-bar :global(button:hover:not(:disabled) .content-warning-icon) {
                rotate: -10deg;
            }
        }
    }

    @keyframes post-icon-ready {
        from {
            transform: translate(-8px, 8px) scale(0.85);
        }
    }

    @keyframes toolbar-icon-pop {
        from {
            transform: scale(0.7);
        }
    }

    .footer-button-bar[data-long-pressing="true"] {
        z-index: 100;
    }

    @media (prefers-reduced-motion: reduce) {
        .footer-button-bar {
            transition: none;
        }
    }

    .button-container {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        width: 100%;
    }

    /* flexアイテムが縮小できるようにmin-widthを0にする */
    .button-group-left,
    .button-group-center,
    .button-group-right {
        min-width: 0;
    }

    /*
     * ボタンは絵より広く、ボタン内の余白がアイコンの間にだけ 2 つ分入るので、両端が狭く見える。
     * 両端に余白を足して差を半分ほどに縮める（同じ幅までそろえると、外側が広く見える）。
     * 絵の幅を約 27px とすると、差がなくなる余白は (列幅 / 2 - 27px) / 3 で、ボタンが上限
     * （.footer の max-width 100px）に達したあとは (100px - 27px) / 2。その半分を使う。
     */
    .button-group-left,
    div.button-group-right {
        padding-inline: min(100% / 12 - 4.5px, 18.25px);
    }

    .button-group-left {
        display: flex;
        align-items: center;
        justify-content: space-evenly;
    }

    .button-group-center {
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
    }

    div.button-group-right {
        display: flex;
        align-items: center;
        justify-content: space-evenly;

        :global(.footer.selected:not(:disabled)) {
            background: var(--btn-bg);
        }
    }

    .progress-ring-container {
        position: absolute;
        bottom: calc(100% + 12px);
        left: 50%;
        translate: -50% 0;
        pointer-events: none;
        z-index: 99;
    }

    .progress-ring {
        display: block;
        rotate: -90deg;
    }

    .progress-ring-bg {
        fill: none;
        stroke: rgb(128, 128, 128);
        stroke-width: 12;
    }

    .progress-ring-bar {
        fill: none;
        stroke: var(--theme);
        stroke-width: 12;
        stroke-dasharray: 100.53px;
    }

    :global(.footer-button-bar .footer) {
        width: 50px;
        height: var(--keyboard-button-bar-height);
    }

    :global(.tooltip-content) {
        --tooltip-padding: 12px;
        --tooltip-font-size: 1rem;
        --tooltip-line-height: normal;
        --tooltip-z-index: 100;
        --tooltip-max-width: none;
        font-weight: 600;
    }

    :global(.keyboard-more-menu-content) {
        box-sizing: border-box;
        background: var(--dialog-bg, #fff);
        color: var(--text, #000);
        border: 1px solid var(--border, #ccc);
        border-radius: var(--radius);
        padding: 6px;
        min-width: 172px;
        max-inline-size: min(
            var(--bits-dropdown-menu-content-available-width, 100vw),
            calc(100vw - 16px)
        );
        z-index: 100;
        outline: none;
        --keyboard-more-menu-hover-bg: light-dark(
            color-mix(in srgb, var(--dialog-bg), black 6%),
            color-mix(in srgb, var(--dialog-bg), white 10%)
        );
        --keyboard-more-menu-hover-color: light-dark(
            color-mix(in srgb, var(--text), black 6%),
            color-mix(in srgb, var(--text), white 10%)
        );
    }

    :global(.keyboard-more-menu-body) {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 2px;
    }

    :global(.keyboard-more-menu-content .keyboard-more-menu-item) {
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
        white-space: nowrap;
        text-align: start;
        cursor: pointer;
    }

    :global(
            .keyboard-more-menu-content
                .keyboard-more-menu-item[data-highlighted]:not([data-disabled])
        ) {
        background-color: var(--keyboard-more-menu-hover-bg);
        color: var(--keyboard-more-menu-hover-color);
        --svg: currentColor;
    }

    @media (hover: hover) and (pointer: fine) {
        :global(
                .keyboard-more-menu-content
                    .keyboard-more-menu-item:hover:not([data-disabled])
            ) {
            background-color: var(--keyboard-more-menu-hover-bg);
            color: var(--keyboard-more-menu-hover-color);
            --svg: currentColor;
        }
    }

    :global(.keyboard-more-menu-content .keyboard-more-menu-item[data-disabled]) {
        opacity: 0.55;
        cursor: not-allowed;
    }

    :global(.keyboard-more-menu-content .keyboard-more-menu-item .svg-icon) {
        flex: 0 0 auto;
        --icon-size: 22px;
        --svg: currentColor;
    }

    :global(.keyboard-more-menu-content .attach-file-icon) {
        mask-image: url("/icons/attach_file_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.keyboard-more-menu-content .poll-icon) {
        mask-image: url("/icons/insert_chart_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.keyboard-more-menu-content[data-state="open"]) {
        animation: keyboard-more-menu-in var(--motion-enter) var(--ease-enter);
    }

    :global(.keyboard-more-menu-content[data-state="closed"]) {
        animation: keyboard-more-menu-out 60ms ease-in;
    }

    @media (prefers-reduced-motion: reduce) {
        :global(.keyboard-more-menu-content[data-state="open"]),
        :global(.keyboard-more-menu-content[data-state="closed"]) {
            animation: none;
        }
    }

    @keyframes keyboard-more-menu-in {
        from {
            translate: 0 8px;
        }
        to {
            translate: 0 0;
        }
    }

    @keyframes keyboard-more-menu-out {
        from {
            opacity: 1;
            translate: 0 0;
        }
        to {
            opacity: 0;
            translate: 0 4px;
        }
    }
</style>
