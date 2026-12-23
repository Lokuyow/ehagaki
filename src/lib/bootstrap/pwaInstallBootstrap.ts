import { getAppRuntimeEnvironment } from "../appRuntimeEnvironment";
import {
    markPwaInstalled,
    setPwaInstallPrompt,
    type BeforeInstallPromptEvent,
} from "../../stores/pwaInstallStore.svelte";

/** ほかのタブでのインストールを知らせる。同じ origin のほかのアプリと名前を分ける */
const INSTALL_CHANNEL_NAME = "ehagaki-pwa-install";

/**
 * インストールのイベントは設定を開く前に届き、あとから取り直せないため、起動時から受けておく。
 * 設定のボタンから開くため、ブラウザが自動で出す案内は止める。
 * 埋め込みではホストのページのイベントなので扱わない。
 */
export function startPwaInstallDetection(): () => void {
    const { runtimeKind, window: target } = getAppRuntimeEnvironment();
    if (runtimeKind !== "standalone" || !target) return () => undefined;

    // appinstalled はインストールしたタブにしか届かない。イベントを受けたタブだけが
    // ボタンを出すので、チャンネルもそのときに開く
    let channel: BroadcastChannel | null = null;
    const openChannel = () => {
        if (channel || typeof BroadcastChannel === "undefined") return;
        channel = new BroadcastChannel(INSTALL_CHANNEL_NAME);
        channel.onmessage = markPwaInstalled;
    };

    const handleBeforeInstallPrompt = (event: Event) => {
        event.preventDefault();
        setPwaInstallPrompt(event as BeforeInstallPromptEvent);
        openChannel();
    };
    const handleInstalled = () => {
        markPwaInstalled();
        openChannel();
        channel?.postMessage("installed");
    };
    target.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    target.addEventListener("appinstalled", handleInstalled);
    return () => {
        target.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
        target.removeEventListener("appinstalled", handleInstalled);
        channel?.close();
        channel = null;
    };
}
