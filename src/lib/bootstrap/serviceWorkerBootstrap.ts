/// <reference types="vite/client" />
// @ts-expect-error: virtual module provided by Vite plugin
import { useRegisterSW } from "virtual:pwa-register/svelte";
import { getAppRuntimeEnvironment } from "../appRuntimeEnvironment";
import {
    reportWorkerEHagakiDbUpgradeBlocked,
    subscribeEHagakiDbUpgradeState,
} from "../storage/ehagakiDbUpgradeState";
import { installServiceWorkerDeferredMaintenance } from "../swDeferredCacheMaintenance";
import {
    watchServiceWorkerUpdateChecks,
    watchServiceWorkerUpdateInstallation,
} from "../swUpdateDetectionUtils";
import {
    clearPendingSwUpdateWait,
    configureSwUpdateRegistration,
    configureSwUpdateServiceWorker,
    enableServiceWorkerStore,
    handleServiceWorkerControlChange,
    hasSwUpdateRegistration,
    setDbUpgradeBlocked,
    setSwUpdateStatus,
    syncSwUpdateStatusFromRegistration,
} from "../../stores/swStore.svelte";

let started = false;
const cleanupCallbacks: Array<() => void> = [];
let stopUpdateInstallationWatch: (() => void) | null = null;
let stopUpdateChecks: (() => void) | null = null;

/**
 * ページ側で張ったリスナー・タイマー・更新確認を外す（テストと後片付け用）。
 * ブラウザの SW 登録や useRegisterSW 内部の Workbox は解除しないため、
 * 本番コードでは start → stop → start のような再登録には使わない。
 */
export function stopServiceWorkerRegistration(): void {
    stopUpdateChecks?.();
    stopUpdateChecks = null;
    stopUpdateInstallationWatch?.();
    stopUpdateInstallationWatch = null;
    for (const cleanup of cleanupCallbacks.splice(0)) {
        cleanup();
    }
    clearPendingSwUpdateWait();
    configureSwUpdateRegistration(null);
    started = false;
}

export function startServiceWorkerRegistration(): void {
    const runtimeEnvironment = getAppRuntimeEnvironment();
    if (!runtimeEnvironment.serviceWorkerEnabled) return;
    if (started) return;
    started = true;
    enableServiceWorkerStore();

    cleanupCallbacks.push(subscribeEHagakiDbUpgradeState(setDbUpgradeBlocked));

    if (typeof navigator !== "undefined" && navigator.serviceWorker) {
        let previousController = navigator.serviceWorker.controller;
        const handleControllerChange = () => {
            const controller = navigator.serviceWorker.controller;
            // The ready status can precede Workbox's delayed waiting notification.
            // Observe accepted updates directly; the store deduplicates onNeedReload.
            if (previousController && controller && controller !== previousController) {
                handleServiceWorkerControlChange();
            }
            previousController = controller;
        };
        const handleServiceWorkerMessage = (event: MessageEvent) => {
            if (event.data?.type === "EHAGAKI_DB_UPGRADE_BLOCKED") {
                reportWorkerEHagakiDbUpgradeBlocked(true);
            } else if (event.data?.type === "EHAGAKI_DB_UPGRADE_UNBLOCKED") {
                reportWorkerEHagakiDbUpgradeBlocked(false);
            }
        };
        navigator.serviceWorker.addEventListener("controllerchange", handleControllerChange);
        navigator.serviceWorker.addEventListener("message", handleServiceWorkerMessage);
        cleanupCallbacks.push(() => {
            navigator.serviceWorker.removeEventListener("controllerchange", handleControllerChange);
            navigator.serviceWorker.removeEventListener("message", handleServiceWorkerMessage);
        });
        installServiceWorkerDeferredMaintenance({
            serviceWorker: navigator.serviceWorker,
            windowRef: typeof window !== "undefined" ? window : undefined,
            documentRef: typeof document !== "undefined" ? document : undefined,
        });
    }

    try {
        if (typeof useRegisterSW !== "function") return;
        const register = useRegisterSW({
            onRegistered: (registration: ServiceWorkerRegistration | undefined) => {
                console.log("SW registered successfully", registration);
                stopUpdateChecks?.();
                stopUpdateChecks = null;
                stopUpdateInstallationWatch?.();
                stopUpdateInstallationWatch = null;
                configureSwUpdateRegistration(registration ?? null);
                if (registration) {
                    stopUpdateInstallationWatch = watchServiceWorkerUpdateInstallation({
                        registration,
                        hasController: Boolean(navigator.serviceWorker?.controller),
                        setStatus: setSwUpdateStatus,
                    });
                    // iframe 埋め込みでは親ページの表示切替や回線復帰ごとに sw.js の
                    // 再検証通信を発生させないため、バックグラウンド update() 監視は
                    // standalone 実行時に限定する。
                    if (runtimeEnvironment.runtimeKind === "standalone") {
                        stopUpdateChecks = watchServiceWorkerUpdateChecks({
                            registration,
                            documentTarget:
                                runtimeEnvironment.document ??
                                (typeof document !== "undefined" ? document : null),
                            windowTarget:
                                runtimeEnvironment.window ??
                                (typeof window !== "undefined" ? window : null),
                            onAfterUpdate: () => {
                                syncSwUpdateStatusFromRegistration();
                            },
                        });
                    }
                }
            },
            onRegisterError(error: Error) {
                console.warn("SW registration error", error);
            },
            onNeedRefresh() {
                console.log("SW needs refresh - showing prompt");
                setSwUpdateStatus("ready");
            },
            onNeedReload() {
                return handleServiceWorkerControlChange();
            },
            immediate: true,
            onOfflineReady() {
                console.log("App ready to work offline");
            },
        });

        configureSwUpdateServiceWorker(register.updateServiceWorker);
        cleanupCallbacks.push(
            // vite-plugin-pwa は needRefresh を true にしか変えない。false は購読直後の
            // 初期値で、そのときは登録の現状（未登録なら idle）に合わせる。
            register.needRefresh.subscribe((needRefresh: boolean) => {
                if (needRefresh) {
                    setSwUpdateStatus("ready");
                } else if (hasSwUpdateRegistration()) {
                    syncSwUpdateStatusFromRegistration();
                } else {
                    setSwUpdateStatus("idle");
                }
            }),
        );
    } catch (error) {
        console.warn("Failed to initialize Service Worker:", error);
    }
}
