<script lang="ts">
    import { tick } from "svelte";
    import { _ } from "svelte-i18n";
    import Button from "../Button.svelte";
    import {
        pwaInstallStore,
        requestPwaInstall,
    } from "../../stores/pwaInstallStore.svelte";
    import { resolveAppAssetUrl } from "../../lib/appAssetUrl";

    const iconUrl = resolveAppAssetUrl("ehagaki_icon.svg");

    let sectionElement = $state<HTMLElement | null>(null);
    let guideOpen = $state(false);

    async function handleInstall() {
        const dialog = sectionElement?.closest<HTMLElement>('[role="dialog"]');
        await requestPwaInstall();
        await tick();
        // 押したボタンごと消えてフォーカスが失われたときは、設定の中へ戻す
        const focusLost =
            !document.activeElement || document.activeElement === document.body;
        if (focusLost && dialog?.isConnected) {
            dialog.focus({ preventScroll: true });
        }
    }
</script>

{#if pwaInstallStore.mode}
    <section
        class="install-section"
        aria-labelledby="pwa-install-title"
        bind:this={sectionElement}
    >
        <div class="install-main">
            <img class="install-app-icon" src={iconUrl} alt="" />
            <div class="install-text">
                <h3 id="pwa-install-title" class="install-title">
                    {$_("settingsDialog.install_title")}
                </h3>
                <!-- 取り消したあとの案内を読み上げるため、role="status" にしている -->
                <p id="pwa-install-description" class="install-description" role="status">
                    {pwaInstallStore.mode === "ios-guide"
                        ? $_("settingsDialog.install_ios_description")
                        : pwaInstallStore.promptState === "unavailable"
                          ? $_("settingsDialog.install_unavailable")
                          : $_("settingsDialog.install_description")}
                </p>
            </div>
            {#if pwaInstallStore.mode === "prompt"}
                <Button
                    variant="primary"
                    shape="rounded"
                    contentLayout="iconText"
                    className="install-btn"
                    aria-disabled={pwaInstallStore.promptState !== "ready"}
                    aria-describedby="pwa-install-description"
                    onClick={handleInstall}
                >
                    <span class="install-icon svg-icon" aria-hidden="true"></span>
                    <span class="btn-text">{$_("settingsDialog.install")}</span>
                </Button>
            {:else}
                <Button
                    variant="primary"
                    shape="rounded"
                    contentLayout="iconText"
                    className="install-btn"
                    aria-expanded={guideOpen}
                    aria-controls="pwa-install-guide"
                    onClick={() => (guideOpen = !guideOpen)}
                >
                    <span class="btn-text">{$_("settingsDialog.install_ios_show_steps")}</span>
                    <span
                        class="install-chevron svg-icon"
                        class:open={guideOpen}
                        aria-hidden="true"
                    ></span>
                </Button>
            {/if}
        </div>

        {#if pwaInstallStore.mode === "ios-guide"}
            <div id="pwa-install-guide" class="install-guide" hidden={!guideOpen}>
                <!-- list-style: none でも VoiceOver がリストとして読むように role を付ける -->
                <ol class="install-steps" role="list">
                    <li>
                        <span class="step-main">
                            {$_("settingsDialog.install_ios_step_share")}
                            <span class="share-icon svg-icon" aria-hidden="true"></span>
                        </span>
                        <span class="step-note">{$_("settingsDialog.install_ios_step_share_note")}</span>
                    </li>
                    <li>
                        <span class="step-main">{$_("settingsDialog.install_ios_step_add")}</span>
                        <span class="step-note">{$_("settingsDialog.install_ios_step_add_note")}</span>
                    </li>
                    <li>
                        <span class="step-main">{$_("settingsDialog.install_ios_step_confirm")}</span>
                        <span class="step-note">{$_("settingsDialog.install_ios_step_confirm_note")}</span>
                    </li>
                </ol>
                <p class="install-login-note">{$_("settingsDialog.install_ios_login_note")}</p>
            </div>
        {/if}
    </section>
{/if}

<style>
    .install-section {
        display: flex;
        flex-direction: column;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--dialog-bg2);
    }

    .install-main {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
        padding: 12px;
    }

    .install-app-icon {
        flex: none;
        width: 48px;
        height: 48px;
        object-fit: contain;
    }

    .install-text {
        flex: 1 1 200px;
        min-width: 0;
    }

    .install-title {
        margin: 0;
        color: var(--text);
        font-size: 1rem;
        font-weight: 600;
        line-height: 1.4;
    }

    .install-description {
        margin: 2px 0 0;
        color: var(--text-light);
        font-size: 0.875rem;
        line-height: 1.4;
    }

    :global(.settings-dialog button.install-btn) {
        flex: 0 1 auto;
        min-height: 48px;
        margin-inline-start: auto;
    }

    /* 押したあとにフォーカスを失わないよう、disabled ではなく aria-disabled にしている */
    :global(.settings-dialog button.install-btn[aria-disabled="true"]) {
        opacity: 0.5;
        pointer-events: none;
        scale: 1;
    }

    /* スマートフォンの幅では、文を細く折り返さずにボタンを次の行いっぱいに置く */
    @media (max-width: 480px) {
        :global(.settings-dialog button.install-btn) {
            flex-basis: 100%;
        }
    }

    :global(.settings-dialog button.install-btn .svg-icon) {
        width: 24px;
        height: 24px;
    }

    .install-icon {
        mask-image: url("/icons/install_desktop_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .install-chevron {
        mask-image: url("/icons/keyboard_arrow_down_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        transition: rotate var(--motion-base) var(--ease-out);
    }

    .install-chevron.open {
        rotate: 180deg;
    }

    .install-guide {
        padding: 12px;
        border-top: 1px solid var(--border);
    }

    .install-steps {
        display: flex;
        flex-direction: column;
        gap: 14px;
        margin: 0;
        padding: 0;
        list-style: none;
        counter-reset: install-step;
    }

    .install-steps li {
        display: grid;
        grid-template-columns: 28px minmax(0, 1fr);
        column-gap: 12px;
        counter-increment: install-step;
    }

    .install-steps li::before {
        content: counter(install-step);
        grid-row: 1 / span 2;
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: var(--radius);
        background: var(--theme);
        color: white;
        font-weight: 600;
        line-height: 1;
    }

    .step-main {
        grid-column: 2;
        align-self: center;
        color: var(--text);
        line-height: 1.5;
    }

    .step-note {
        grid-column: 2;
        color: var(--text-light);
        font-size: 0.875rem;
        line-height: 1.5;
    }

    .share-icon {
        width: 22px;
        height: 22px;
        vertical-align: -5px;
        mask-image: url("/icons/ios_share_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    .install-login-note {
        margin: 14px 0 0;
        color: var(--text-light);
        font-size: 0.875rem;
        line-height: 1.5;
    }
</style>
