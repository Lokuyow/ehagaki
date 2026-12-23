import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";
import { isIosTouchDevice } from "../lib/utils/keyboardFocusUtils";
import { isStandaloneDisplayMode } from "../lib/utils/viewportLayout";

/** Chromium 系だけが持つイベント。lib.dom には型がない */
export interface BeforeInstallPromptEvent extends Event {
    prompt(): Promise<unknown>;
    readonly userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/**
 * - "prompt": ボタンからブラウザのインストール画面を開ける
 * - "ios-guide": ページからは開けないので、「ホーム画面に追加」の手順を見せる
 */
export type PwaInstallMode = "prompt" | "ios-guide";

let installPrompt = $state.raw<BeforeInstallPromptEvent | null>(null);
let installed = $state(false);
/** すでにインストール画面を開いたイベント。設定を閉じて開き直しても忘れないよう、部品ではなくここで持つ */
let usedPrompt: BeforeInstallPromptEvent | null = null;

export const pwaInstallStore = {
    /**
     * 案内できるインストール方法。インストール済み・埋め込み・未対応ブラウザでは null。
     * iPhone・iPad のブラウザはホーム画面に追加済みかをページに知らせないので、
     * ホーム画面から開いたときだけ null になる
     */
    get mode(): PwaInstallMode | null {
        if (getAppRuntimeEnvironment().runtimeKind !== "standalone") return null;
        if (installed || isStandaloneDisplayMode()) return null;
        if (installPrompt) return "prompt";
        return isIosTouchDevice() ? "ios-guide" : null;
    },
};

/** ブラウザがインストールできると知らせたとき。アンインストール後にも届く */
export function setPwaInstallPrompt(event: BeforeInstallPromptEvent): void {
    installPrompt = event;
    installed = false;
}

export function markPwaInstalled(): void {
    installPrompt = null;
    installed = true;
}

/** ブラウザのインストール画面を開く。クリックの処理の中から呼ぶ */
export async function requestPwaInstall(): Promise<void> {
    const event = installPrompt;
    // 1 つのイベントで開けるのは 1 回だけ
    if (!event || event === usedPrompt) return;
    usedPrompt = event;
    try {
        await event.prompt();
        const { outcome } = await event.userChoice;
        if (outcome === "accepted") markPwaInstalled();
    } catch (error) {
        console.warn("Failed to open the PWA install prompt:", error);
    } finally {
        // 待つ間に新しいイベントが届いていれば残す
        if (installPrompt === event) installPrompt = null;
    }
}
