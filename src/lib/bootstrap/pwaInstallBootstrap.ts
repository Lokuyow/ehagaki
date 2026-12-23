import { getAppRuntimeEnvironment } from "../appRuntimeEnvironment";
import {
    markPwaInstalled,
    setPwaInstallPrompt,
    type BeforeInstallPromptEvent,
} from "../../stores/pwaInstallStore.svelte";

/**
 * インストールのイベントは設定を開く前に届き、あとから取り直せないため、起動時から受けておく。
 * 設定のボタンから開くため、ブラウザが自動で出す案内は止める。
 * 埋め込みではホストのページのイベントなので扱わない。
 */
export function startPwaInstallDetection(): () => void {
    const { runtimeKind, window: target } = getAppRuntimeEnvironment();
    if (runtimeKind !== "standalone" || !target) return () => undefined;

    const handleBeforeInstallPrompt = (event: Event) => {
        event.preventDefault();
        setPwaInstallPrompt(event as BeforeInstallPromptEvent);
    };
    target.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    target.addEventListener("appinstalled", markPwaInstalled);
    return () => {
        target.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
        target.removeEventListener("appinstalled", markPwaInstalled);
    };
}
