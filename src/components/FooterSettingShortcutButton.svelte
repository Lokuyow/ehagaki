<script lang="ts">
    import { Popover, RadioGroup } from "bits-ui";
    import { _ } from "svelte-i18n";
    import Button from "./Button.svelte";
    import FooterSettingShortcutIcon from "./FooterSettingShortcutIcon.svelte";
    import RadioButton from "./RadioButton.svelte";
    import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";
    import { getCompressionLevels } from "../lib/constants";
    import {
        FOOTER_SETTING_SHORTCUTS,
        type FooterSettingShortcutId,
    } from "../lib/footerSettingShortcuts";
    import { usePopoverTriggerPress } from "../lib/hooks/usePopoverTriggerPress";
    import { settingsStore } from "../stores/settingsStore.svelte";
    import { themeModeStore } from "../stores/themeStore.svelte";

    interface Props {
        shortcutId: FooterSettingShortcutId;
    }

    let { shortcutId }: Props = $props();
    const overlayTarget = getAppRuntimeEnvironment().overlayTarget;
    let qualityPopoverOpen = $state(false);
    let qualityTriggerElement = $state<HTMLButtonElement | null>(null);
    const qualityTriggerPress = usePopoverTriggerPress(() => qualityTriggerElement);
    let compressionLevels = $derived(getCompressionLevels($_));
    let isQualityShortcut = $derived(
        shortcutId === "image-quality" || shortcutId === "video-quality",
    );
    let qualityValue = $derived(
        shortcutId === "image-quality"
            ? settingsStore.imageQualityLevel
            : settingsStore.videoQualityLevel,
    );
    let label = $derived(
        $_(FOOTER_SETTING_SHORTCUTS.find((item) => item.id === shortcutId)!.labelKey) ?? shortcutId,
    );
    let isBooleanShortcut = $derived(
        shortcutId !== "language" &&
            shortcutId !== "image-quality" &&
            shortcutId !== "video-quality" &&
            shortcutId !== "theme-mode",
    );
    let active = $derived(getActiveState());
    let disabled = $derived(
        shortcutId === "hide-flavor-text" && !settingsStore.showMascot,
    );
    let currentValueLabel = $derived(getCurrentValueLabel());
    let compactQualityLabel = $derived(getCompactQualityLabel());
    let accessibleName = $derived(
        isBooleanShortcut ? label : `${label}: ${currentValueLabel}`,
    );
    let feedbackMessage = $derived(
        isBooleanShortcut ? currentValueLabel : `${label}: ${currentValueLabel}`,
    );

    function getCurrentValueLabel(): string {
        switch (shortcutId) {
            case "notifications": return label;
            case "language":
                return settingsStore.locale === "ja"
                    ? $_("settingsDialog.footer_shortcut_japanese")!
                    : $_("settingsDialog.footer_shortcut_english")!;
            case "image-quality":
                return getCompressionLevels($_).find(
                    (level) => level.value === settingsStore.imageQualityLevel,
                )?.label ?? "";
            case "video-quality":
                return getCompressionLevels($_).find(
                    (level) => level.value === settingsStore.videoQualityLevel,
                )?.label ?? "";
            case "theme-mode":
                return $_(`settingsDialog.theme_${themeModeStore.value}`) ?? "";
            case "media-free-placement":
                return $_(settingsStore.mediaFreePlacement ? "settingsDialog.footer_shortcut_media_free" : "settingsDialog.footer_shortcut_media_fixed") ?? "";
            case "hide-mascot":
                return $_(settingsStore.showMascot ? "settingsDialog.footer_shortcut_mascot_show" : "settingsDialog.footer_shortcut_mascot_hide") ?? "";
            case "hide-flavor-text":
                return $_(!settingsStore.showMascot || !settingsStore.showFlavorText ? "settingsDialog.footer_shortcut_flavor_hide" : "settingsDialog.footer_shortcut_flavor_show") ?? "";
            case "quote-notification":
                return $_(settingsStore.quoteNotificationEnabled ? "settingsDialog.footer_shortcut_quote_notify" : "settingsDialog.footer_shortcut_quote_silent") ?? "";
            case "reply-notification":
                return $_(settingsStore.replyNotificationEnabled ? "settingsDialog.footer_shortcut_reply_notify_others" : "settingsDialog.footer_shortcut_reply_notify_only_target") ?? "";
            case "client-tag":
                return $_(settingsStore.clientTagEnabled ? "settingsDialog.footer_shortcut_client_tag_add" : "settingsDialog.footer_shortcut_client_tag_skip") ?? "";
            case "fail-closed-content-warning":
                return $_(settingsStore.failClosedContentWarning ? "settingsDialog.footer_shortcut_content_warning_on" : "settingsDialog.footer_shortcut_content_warning_off") ?? "";
        }
    }

    function getActiveState(): boolean {
        switch (shortcutId) {
            case "notifications": return false;
            case "language":
            case "image-quality":
            case "video-quality":
            case "theme-mode":
                return false;
            case "media-free-placement":
                return settingsStore.mediaFreePlacement;
            case "hide-mascot":
                return !settingsStore.showMascot;
            case "hide-flavor-text":
                return !settingsStore.showMascot || !settingsStore.showFlavorText;
            case "quote-notification":
                return settingsStore.quoteNotificationEnabled;
            case "reply-notification":
                return settingsStore.replyNotificationEnabled;
            case "client-tag":
                return settingsStore.clientTagEnabled;
            case "fail-closed-content-warning":
                return settingsStore.failClosedContentWarning;
        }
    }

    function handleClick(): void {
        switch (shortcutId) {
            case "language":
                settingsStore.locale = settingsStore.locale === "ja" ? "en" : "ja";
                break;
            case "theme-mode":
                themeModeStore.set(
                    themeModeStore.value === "system"
                        ? "light"
                        : themeModeStore.value === "light"
                          ? "dark"
                          : "system",
                );
                break;
            case "media-free-placement":
                settingsStore.mediaFreePlacement = !settingsStore.mediaFreePlacement;
                break;
            case "hide-mascot":
                settingsStore.showMascot = !settingsStore.showMascot;
                break;
            case "hide-flavor-text":
                if (settingsStore.showMascot) {
                    settingsStore.showFlavorText = !settingsStore.showFlavorText;
                }
                break;
            case "quote-notification":
                settingsStore.quoteNotificationEnabled = !settingsStore.quoteNotificationEnabled;
                break;
            case "reply-notification":
                settingsStore.replyNotificationEnabled = !settingsStore.replyNotificationEnabled;
                break;
            case "client-tag":
                settingsStore.clientTagEnabled = !settingsStore.clientTagEnabled;
                break;
            case "fail-closed-content-warning":
                settingsStore.failClosedContentWarning = !settingsStore.failClosedContentWarning;
                break;
        }
    }

    function updateQuality(value: string): void {
        if (shortcutId === "image-quality") {
            settingsStore.imageQualityLevel = value;
        } else if (shortcutId === "video-quality") {
            settingsStore.videoQualityLevel = value;
        }
    }

    function closeQualityPopoverOnPointerActivation(event: MouseEvent): void {
        if (event.target instanceof Element && event.target.closest('[role="radio"]')) {
            qualityPopoverOpen = false;
        }
    }

    function closeQualityPopoverOnKeyboardActivation(event: KeyboardEvent): void {
        if (
            (event.key === " " || event.key === "Enter") &&
            event.target instanceof Element &&
            event.target.closest('[role="radio"]')
        ) {
            qualityPopoverOpen = false;
        }
    }

    function getQualityOptionLabel(value: string): string {
        const label = value === "none" ? "original" : value;
        return $_(`settingsDialog.footer_shortcut_quality_${label}`) ?? value;
    }

    function getCompactQualityLabel(): string {
        const quality = shortcutId === "image-quality"
            ? settingsStore.imageQualityLevel
            : settingsStore.videoQualityLevel;
        const labels: Record<string, { ja: string; en: string }> = {
            none: { ja: "原", en: "O" },
            high: { ja: "高", en: "H" },
            medium: { ja: "中", en: "M" },
            low: { ja: "低", en: "L" },
        };
        return labels[quality]?.[settingsStore.locale === "ja" ? "ja" : "en"] ?? "";
    }
</script>

{#snippet qualityShortcutContent()}
    <span class="quality-shortcut-content" aria-hidden="true">
        <FooterSettingShortcutIcon {shortcutId} />
        <span class="quality-shortcut-label">{compactQualityLabel}</span>
    </span>
{/snippet}

<svelte:document onpointerdowncapture={qualityTriggerPress.rememberPressedTarget} />

{#if isQualityShortcut}
    <Popover.Root bind:open={qualityPopoverOpen}>
        <Popover.Trigger bind:ref={qualityTriggerElement}>
            {#snippet child({ props })}
                <Button
                    {...props}
                    className="footer-setting-shortcut-button quality-shortcut"
                    variant="default"
                    shape="rounded"
                    contentLayout="icon"
                    ariaLabel={accessibleName}
                    floatingMessage=""
                >
                    {@render qualityShortcutContent()}
                </Button>
            {/snippet}
        </Popover.Trigger>
        <Popover.Portal to={overlayTarget}>
            <Popover.Content
                class="footer-setting-shortcut-popover"
                side="top"
                sideOffset={8}
                collisionBoundary={overlayTarget.parentElement}
                collisionPadding={1}
                aria-label={label}
                onInteractOutside={qualityTriggerPress.ignoreTriggerPress}
            >
                <RadioGroup.Root
                    class="quality-shortcut-radio-group"
                    name={`footer-shortcut-${shortcutId}`}
                    value={qualityValue}
                    aria-label={label}
                    onValueChange={updateQuality}
                    onclick={closeQualityPopoverOnPointerActivation}
                    onkeydown={closeQualityPopoverOnKeyboardActivation}
                >
                    {#each compressionLevels as level (level.value)}
                        <RadioButton
                            value={level.value}
                            ariaLabel={getQualityOptionLabel(level.value)}
                        >{getQualityOptionLabel(level.value)}</RadioButton>
                    {/each}
                </RadioGroup.Root>
            </Popover.Content>
        </Popover.Portal>
    </Popover.Root>
{:else}
<Button
    className="footer-setting-shortcut-button {shortcutId === 'quote-notification' || shortcutId === 'reply-notification' ? 'pair-shortcut' : ''}"
    variant="default"
    shape="rounded"
    contentLayout="icon"
    ariaLabel={accessibleName}
    aria-pressed={isBooleanShortcut ? active : undefined}
    disabled={disabled}
    floatingMessage={feedbackMessage}
    floatingMessageVariant="container-top-right"
    onClick={handleClick}
>
    <FooterSettingShortcutIcon {shortcutId} active={active} stateValue={shortcutId === "theme-mode" ? themeModeStore.value : undefined} />
</Button>
{/if}

<style>
    :global(button.footer-setting-shortcut-button) {
        width: 50px;
        height: 50px;
        min-width: 44px;
        min-height: 44px;
        flex: 0 0 50px;
        padding: 0;
    }

    :global(button.footer-setting-shortcut-button.quality-shortcut) {
        width: auto;
        min-width: 58px;
        height: 50px;
        flex: 0 0 auto;
        padding: 0 7px;
        border-radius: var(--radius);
        gap: 4px;
    }

    :global(button.footer-setting-shortcut-button.pair-shortcut) {
        width: 72px;
        min-width: 72px;
        height: 50px;
        min-height: 44px;
        flex: 0 0 72px;
        padding: 0 10px;
        border-radius: var(--radius);
    }

    /* 通知ボタンも同じクラスを使うが、ベルの動きは FooterComponent 側で決める */
    :global(button.footer-setting-shortcut-button:not(.notification-btn) .shortcut-icon) {
        transition: translate var(--motion-base) var(--ease-spring);
    }

    @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
        :global(button.footer-setting-shortcut-button:not(.notification-btn):hover:not(:disabled) .shortcut-icon) {
            translate: 0 -2px;
        }
    }

    .quality-shortcut-content {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        white-space: nowrap;
    }

    .quality-shortcut-label {
        min-width: 0.85em;
        font-size: 0.875rem;
        line-height: 1;
    }

    :global(.footer-setting-shortcut-popover) {
        box-sizing: border-box;
        inline-size: fit-content;
        max-inline-size: min(var(--bits-popover-content-available-width, 100vw), calc(100vw - 16px));
        padding: 12px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background: var(--dialog-bg);
        color: var(--text);
        z-index: 100001;
    }

    :global(.quality-shortcut-radio-group) {
        display: flex;
        inline-size: max-content;
        max-inline-size: 100%;
        flex-wrap: nowrap;
        gap: 6px;
    }

    :global(.footer-setting-shortcut-popover button[role="radio"]) {
        min-inline-size: 44px;
        min-block-size: 44px;
        flex: 0 0 auto;
        padding-inline: 6px;
        white-space: nowrap;
    }
</style>
