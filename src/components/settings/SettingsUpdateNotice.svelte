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
    let canApply = $derived(
        isReloadRequired ||
            ($swUpdateStatus === "ready" && !$dbUpgradeBlocked),
    );
    let messageKey = $derived.by(() => {
        if (isUpdating) return "settingsDialog.updating";
        if (isReloadRequired) return "staleAsset.reload_required_title";
        if (isPreparing) return "settingsDialog.sw_update_preparing";
        if ($dbUpgradeBlocked) return "settingsDialog.sw_update_blocked";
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

{#if $swNeedRefresh || isReloadRequired}
    <div class="update-notice">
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
        <span class="update-message" role="status">{$_(messageKey)}</span>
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
    </div>
{/if}

<style>
    .update-notice {
        display: flex;
        align-items: center;
        gap: 8px;
        width: 100%;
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
