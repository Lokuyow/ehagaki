<script lang="ts">
    import { tick } from "svelte";
    import { _ } from "svelte-i18n";
    import { Dialog } from "bits-ui";
    import Button from "./Button.svelte";
    import DialogWrapper from "./DialogWrapper.svelte";
    import { useDialogHistory } from "../lib/hooks/useDialogHistory.svelte";
    import { resolveAppAssetUrl } from "../lib/appAssetUrl";

    interface Props {
        show?: boolean;
        onClose: () => void;
        /** ログイン済みなら最後のステップのログイン導線を出さない */
        isAuthenticated?: boolean;
        /** 最後のステップの「ログイン」ボタン。未指定ならボタンを出さない */
        onLogin?: () => void;
    }

    let {
        show = $bindable(false),
        onClose,
        isAuthenticated = false,
        onLogin = undefined,
    }: Props = $props();
    const ehagakiIconUrl = resolveAppAssetUrl("ehagaki_icon.svg");

    const STEPS = ["about", "features", "start"] as const;
    type Step = (typeof STEPS)[number];

    const NOSTR_POINTS = ["decentralized", "keys", "relays"] as const;
    const FEATURES = [
        "compression",
        "editor",
        "hashtag",
        "emoji",
        "reply",
        "share",
        "embed",
    ] as const;
    const START_STEPS = ["login", "write", "install"] as const;

    let stepIndex = $state(0);
    let currentStep: Step = $derived(STEPS[stepIndex]);
    let isFirstStep = $derived(stepIndex === 0);
    let isLastStep = $derived(stepIndex === STEPS.length - 1);
    let showLoginAction = $derived(!isAuthenticated && !!onLogin);

    let stepTitleElement: HTMLHeadingElement | null = $state(null);

    /** 進む・戻るの向きに合わせて、次のステップの中身を出す位置 */
    let stepEnterOffset = $state("0");

    async function goToStep(index: number) {
        const nextIndex = Math.min(Math.max(index, 0), STEPS.length - 1);
        if (nextIndex === stepIndex) return;
        stepEnterOffset = nextIndex > stepIndex ? "24px" : "-24px";
        stepIndex = nextIndex;
        await tick();
        // 押したボタンが最初・最後のステップで無効になるとフォーカスが失われるため、
        // そのときは新しいステップの見出しへ移す
        const active = document.activeElement;
        if (
            !active
            || active === document.body
            || (active instanceof HTMLButtonElement && active.disabled)
        ) {
            stepTitleElement?.focus();
        }
    }

    function handleStepKeydown(event: KeyboardEvent) {
        // 初期フォーカスはダイアログ本体に置かれるため document で受け、
        // このダイアログ内のキー操作だけを扱う。修飾キー付きの操作は奪わない
        if (event.defaultPrevented) return;
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        // Web Component 埋め込みでは target が shadow host に付け替わるため経路で判定する
        const isInsideDialog = event
            .composedPath()
            .some(
                (node) =>
                    node instanceof Element
                    && node.classList.contains("welcome-dialog"),
            );
        if (!isInsideDialog) return;
        if (event.key === "ArrowRight") {
            event.preventDefault();
            goToStep(stepIndex + 1);
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            goToStep(stepIndex - 1);
        }
    }

    // ダイアログを閉じるハンドラ
    function handleClose() {
        show = false;
        onClose?.();
    }

    function handleLogin() {
        handleClose();
        onLogin?.();
    }

    // ブラウザ履歴統合
    useDialogHistory(() => show, handleClose, true);
</script>

<svelte:document onkeydown={handleStepKeydown} />

<DialogWrapper
    bind:open={show}
    onOpenChange={(open) => !open && handleClose()}
    title={$_("welcomeDialog.title")}
    description={$_("welcomeDialog.description")}
    contentClass="welcome-dialog"
    initialFocus="content"
>
    <div class="welcome-content">
        <div class="title-section">
            <img src={ehagakiIconUrl} alt="" class="site-icon" />
            <h2>{$_("welcomeDialog.title")}</h2>
        </div>

        <nav
            class="step-indicator"
            aria-label={$_("welcomeDialog.steps_label")}
        >
            {#each STEPS as step, index (step)}
                <button
                    type="button"
                    class="step-dot"
                    class:active={index === stepIndex}
                    aria-current={index === stepIndex ? "step" : undefined}
                    aria-label={$_("welcomeDialog.step_of", {
                        values: {
                            current: index + 1,
                            total: STEPS.length,
                            title: $_(`welcomeDialog.${step}.title`),
                        },
                    })}
                    onclick={() => goToStep(index)}
                ></button>
            {/each}
        </nav>

        <section
            class="step-panel"
            style:--welcome-step-from={stepEnterOffset}
            aria-live="polite"
            aria-labelledby="welcome-step-title"
        >
            <h3
                id="welcome-step-title"
                class="step-title"
                tabindex="-1"
                bind:this={stepTitleElement}
            >
                {$_(`welcomeDialog.${currentStep}.title`)}
            </h3>

            {#if currentStep === "about"}
                <p class="lead">{$_("welcomeDialog.description")}</p>
                <ul class="item-list">
                    {#each NOSTR_POINTS as point (point)}
                        <li class="item">
                            <span class="item-tile" aria-hidden="true">
                                <span class="svg-icon item-icon nostr-{point}"
                                ></span>
                            </span>
                            <span class="item-text">
                                <span class="item-title">
                                    {$_(`welcomeDialog.about.${point}_title`)}
                                </span>
                                <span class="item-description">
                                    {$_(`welcomeDialog.about.${point}_text`)}
                                </span>
                            </span>
                        </li>
                    {/each}
                </ul>
            {:else if currentStep === "features"}
                <ul class="feature-grid">
                    {#each FEATURES as feature (feature)}
                        <li class="feature">
                            <span class="item-tile" aria-hidden="true">
                                <span
                                    class="svg-icon item-icon feature-{feature}"
                                ></span>
                            </span>
                            <span class="item-text">
                                <span class="item-title">
                                    {$_(`welcomeDialog.features_list.${feature}_title`)}
                                </span>
                                <span class="item-description">
                                    {$_(`welcomeDialog.features_list.${feature}_text`)}
                                </span>
                            </span>
                        </li>
                    {/each}
                </ul>
            {:else}
                <ol class="item-list start-list">
                    {#each START_STEPS as step, index (step)}
                        <li class="item">
                            <span class="step-number" aria-hidden="true">
                                {index + 1}
                            </span>
                            <span class="item-text">
                                <span class="item-title">
                                    {$_(`welcomeDialog.start.${step}_title`)}
                                </span>
                                <span class="item-description">
                                    {$_(`welcomeDialog.start.${step}_text`)}
                                </span>
                            </span>
                        </li>
                    {/each}
                </ol>
                <p class="safety-note">
                    <span class="svg-icon safety-icon" aria-hidden="true"></span>
                    <span>{$_("welcomeDialog.start.safety")}</span>
                </p>
                {#if showLoginAction}
                    <Button
                        variant="outline"
                        shape="square"
                        contentLayout="iconText"
                        className="welcome-login-btn"
                        onClick={handleLogin}
                    >
                        <span class="svg-icon login-icon" aria-hidden="true"
                        ></span>
                        <span>{$_("welcomeDialog.start.login_action")}</span>
                    </Button>
                {/if}
            {/if}
        </section>

        <div class="step-nav">
            <Button
                variant="default"
                shape="square"
                className="step-nav-btn"
                disabled={isFirstStep}
                onClick={() => goToStep(stepIndex - 1)}
            >
                {$_("welcomeDialog.previous")}
            </Button>
            <span class="step-count" aria-hidden="true">
                {stepIndex + 1} / {STEPS.length}
            </span>
            <Button
                variant="default"
                shape="square"
                className="step-nav-btn"
                disabled={isLastStep}
                onClick={() => goToStep(stepIndex + 1)}
            >
                {$_("welcomeDialog.next")}
            </Button>
        </div>
    </div>

    {#snippet footer()}
        <Dialog.Close>
            {#snippet child({ props })}
                <Button
                    {...props}
                    variant="primary"
                    shape="square"
                    className="get-started-btn"
                >
                    {$_("welcomeDialog.get_started")}
                </Button>
            {/snippet}
        </Dialog.Close>
    {/snippet}
</DialogWrapper>

<style>
    .welcome-content {
        display: flex;
        flex-direction: column;
        gap: 14px;
        min-width: 0;
    }

    .title-section {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        margin: 12px 0 4px;
    }

    .site-icon {
        width: 38px;
        height: 38px;
        animation: welcome-stamp-enter 420ms var(--ease-spring);
    }

    /* 見出しの切手を、はがきに貼るように置く */
    @keyframes welcome-stamp-enter {
        from {
            opacity: 0;
            transform: scale(1.7) rotate(-16deg);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .site-icon {
            animation: none;
        }
    }

    h2 {
        color: var(--text-light);
        margin: 0;
        overflow-wrap: anywhere;
    }

    .step-indicator {
        display: flex;
        justify-content: center;
        gap: 4px;
    }

    .step-dot {
        /* タップしやすい大きさを確保し、見た目の点は疑似要素で描く */
        display: grid;
        place-items: center;
        width: 32px;
        height: 24px;
        padding: 0;
        border: none;
        background: transparent;
        cursor: pointer;
    }

    .step-dot::before {
        content: "";
        width: 8px;
        height: 8px;
        background: color-mix(in srgb, var(--text) 30%, transparent);
        transition:
            width 0.2s ease,
            background-color 0.2s ease;
    }

    .step-dot.active::before {
        width: 22px;
        background: var(--theme);
    }

    .step-dot:focus-visible {
        outline: 2px solid var(--theme);
        outline-offset: 2px;
    }

    .step-panel {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
    }

    .step-panel > :global(*) {
        animation: welcome-step-enter var(--motion-slow) var(--ease-out);
    }

    @keyframes welcome-step-enter {
        from {
            opacity: 0;
            transform: translateX(var(--welcome-step-from, 0));
        }
    }

    .step-title {
        margin: 0;
        font-size: 1.125rem;
        text-align: center;
        color: var(--text);
    }

    .step-title:focus {
        outline: none;
    }

    .step-title:focus-visible {
        outline: 2px solid var(--theme);
        outline-offset: 2px;
    }

    .lead {
        margin: 0;
        font-size: 1.0625rem;
        line-height: 1.6;
        overflow-wrap: anywhere;
    }

    .item-list,
    .feature-grid {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 10px;
    }

    .feature-grid {
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
    }

    .item,
    .feature {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        min-width: 0;
    }

    .item-tile,
    .step-number {
        flex: 0 0 40px;
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        background: color-mix(in srgb, var(--theme) 16%, transparent);
        --svg: var(--theme);
        --icon-size: 24px;
    }

    .step-number {
        color: var(--theme);
        font-weight: 700;
        font-size: 1.05rem;
    }

    .item-text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
    }

    .item-title {
        font-weight: 600;
        line-height: 1.35;
        overflow-wrap: anywhere;
    }

    .item-description {
        font-size: 0.9rem;
        line-height: 1.5;
        color: var(--text-light);
        overflow-wrap: anywhere;
    }

    .safety-note {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        margin: 0;
        padding: 10px 12px;
        font-size: 0.9rem;
        line-height: 1.5;
        background: color-mix(in srgb, var(--theme) 8%, transparent);
        border-inline-start: 3px solid var(--theme);
        overflow-wrap: anywhere;
        --svg: var(--theme);
        --icon-size: 20px;
    }

    .safety-icon {
        flex: 0 0 auto;
        mask-image: url("/icons/key_vertical_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
    }

    :global(.welcome-dialog .welcome-login-btn) {
        width: 100%;
        min-height: 46px;
        gap: 8px;
    }

    .login-icon {
        --icon-size: 22px;
        --svg: var(--theme);
        mask-image: url("/icons/login_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .step-nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
    }

    :global(.welcome-dialog .step-nav-btn) {
        min-width: 80px;
        height: 40px;
        padding-inline: 12px;
    }

    .step-count {
        font-size: 0.9rem;
        color: var(--text-light);
        font-variant-numeric: tabular-nums;
    }

    .nostr-decentralized {
        mask-image: url("/icons/devices_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .nostr-keys {
        mask-image: url("/icons/key_vertical_24dp_000000_FILL1_wght400_GRAD0_opsz24.svg");
    }

    .nostr-relays {
        mask-image: url("/icons/cell_tower_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .feature-compression {
        mask-image: url("/icons/image_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .feature-editor {
        mask-image: url("/icons/edit_note_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .feature-hashtag {
        mask-image: url("/icons/keep_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .feature-emoji {
        mask-image: url("/icons/sentiment_satisfied_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .feature-reply {
        mask-image: url("/icons/forum_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .feature-share {
        mask-image: url("/icons/upload_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .feature-embed {
        mask-image: url("/icons/data_object_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.welcome-dialog .get-started-btn) {
        width: 100%;
        height: 50px;
        font-size: 1.0625rem;
    }

    :global(.welcome-dialog .get-started-btn:active) {
        scale: 1;
    }
</style>
