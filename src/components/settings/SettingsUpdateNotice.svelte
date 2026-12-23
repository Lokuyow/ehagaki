<script lang="ts">
    /**
     * 新しいバージョンへの更新の案内。バージョン表示のすぐ下に、見出しの続きとして 1 行で出す。
     * 端末へのインストール（SettingsInstallSection）とは別のことなので、場所・見た目・言葉を分け、
     * ここでは「インストール」と書かない
     */
    import { _ } from "svelte-i18n";
    import Button from "../Button.svelte";
    import LoadingPlaceholder from "../LoadingPlaceholder.svelte";
    import {
        swNeedRefresh,
        swUpdateStatus,
        dbUpgradeBlocked,
        handleSwUpdate,
    } from "../../stores/swStore.svelte";
    import {
        requestStaleReloadPrompt,
        staleAssetReloadState,
    } from "../../stores/staleAssetReloadStore.svelte";
    import { isSwUpdatingStore } from "../../stores/relayStore.svelte";
    import { handleServiceWorkerRefresh } from "../../lib/utils/appUtils";

    let isUpdating = $derived(isSwUpdatingStore.value);
    let isReloadRequired = $derived(staleAssetReloadState.required);
    let isPreparing = $derived(
        $swUpdateStatus === "installing" && !isReloadRequired,
    );
    let isBusy = $derived(isUpdating || isPreparing);
    let isVisible = $derived($swNeedRefresh || isReloadRequired);
    // データベースの更新がほかのタブを待っている間は、ここで押せることがない
    let isWaitingForOtherTabs = $derived(
        $dbUpgradeBlocked && !isBusy && !isReloadRequired,
    );
    let canApply = $derived(
        isReloadRequired ||
            ($swUpdateStatus === "ready" && !$dbUpgradeBlocked),
    );
    let messageKey = $derived.by(() => {
        if (isUpdating) return "settingsDialog.updating";
        if (isReloadRequired) return "staleAsset.reload_required_title";
        if (isPreparing) return "settingsDialog.sw_update_preparing";
        if (isWaitingForOtherTabs) return "settingsDialog.sw_update_blocked";
        return "settingsDialog.sw_update_available";
    });

    function handleApply() {
        if (isReloadRequired) {
            requestStaleReloadPrompt();
            return;
        }
        handleServiceWorkerRefresh(handleSwUpdate, (value) =>
            isSwUpdatingStore.set(value),
        );
    }
</script>

<!-- 設定のトップを開いている間に届いた更新も読み上げられるよう、role="status" の要素は空のまま置いておく -->
<div class="update-notice" class:visible={isVisible}>
    {#if isVisible}
        <span class="update-mark" aria-hidden="true">
            {#if isBusy}
                <LoadingPlaceholder
                    variant="spinner"
                    showLoader={true}
                    loaderSize={16}
                    ariaHidden={true}
                />
            {:else}
                <span class="update-dot"></span>
            {/if}
        </span>
    {/if}
    <span class="update-message" role="status">{isVisible ? $_(messageKey) : ""}</span>
    {#if isVisible && !isWaitingForOtherTabs}
        <Button
            variant="outline"
            shape="rounded"
            className="sw-update-btn"
            onClick={handleApply}
            disabled={isUpdating || !canApply}
            ariaLabel={isReloadRequired
                ? $_("staleAsset.reload")
                : $_("settingsDialog.update_app")}
        >
            {isReloadRequired
                ? $_("staleAsset.reload")
                : $_("settingsDialog.update_app_short")}
        </Button>
    {/if}
</div>

<style>
    /* 案内がないときは、見出しの余白に影響させない */
    .update-notice:not(.visible) {
        position: absolute;
    }

    .update-notice.visible {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
        min-height: 44px;
        margin-block-start: 6px;
        font-size: 1rem;
        font-weight: normal;
    }

    .update-mark {
        display: grid;
        flex: none;
        place-items: center;
        width: 16px;
        height: 16px;
    }

    /* フッターの設定ボタンに付く更新の印と同じ点。どこから来た印かが分かる */
    .update-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--theme);
    }

    .update-message {
        flex: 1 1 auto;
        min-width: 0;
        color: var(--text);
        font-size: 0.9375rem;
        line-height: 1.4;
    }

    :global(.settings-dialog button.sw-update-btn) {
        flex: none;
        padding-inline: 16px;
        font-size: 1rem;
        font-weight: 500;
    }

    :global(.settings-dialog button.sw-update-btn:disabled) {
        opacity: 0.5;
    }
</style>
