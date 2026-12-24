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

/**
 * - "ready": 押すとインストール画面が開く
 * - "open": インストール画面を開いていて、選ぶのを待っている
 * - "unavailable": 取り消したか開けなかった。ブラウザが次のイベントを出すまで開けない
 */
export type PwaInstallPromptState = "ready" | "open" | "unavailable";

// 1 つのイベントで開けるのは 1 回だけなので、開いたら手放す
let installPrompt: BeforeInstallPromptEvent | null = null;
/** いま開いているインストール画面のイベント。後から開いた画面の状態を上書きしないために持つ */
let openPrompt: BeforeInstallPromptEvent | null = null;
let promptState = $state<PwaInstallPromptState | null>(null);
let installed = $state(false);

export const pwaInstallStore = {
    /**
     * 案内できるインストール方法。インストール済み・埋め込み・未対応ブラウザでは null。
     * iPhone・iPad のブラウザはホーム画面に追加済みかをページに知らせないので、
     * ホーム画面から開いたときだけ null になる
     */
    get mode(): PwaInstallMode | null {
        if (getAppRuntimeEnvironment().runtimeKind !== "standalone") return null;
        if (installed || isStandaloneDisplayMode()) return null;
        if (promptState) return "prompt";
        return isIosTouchDevice() ? "ios-guide" : null;
    },
    /** mode が "prompt" のときの状態。設定を閉じて開き直しても続く */
    get promptState(): PwaInstallPromptState | null {
        return promptState;
    },
};

/** ブラウザがインストールできると知らせたとき。取り消しやアンインストールのあとにも届く */
export function setPwaInstallPrompt(event: BeforeInstallPromptEvent): void {
    installPrompt = event;
    promptState = "ready";
    installed = false;
}

export function markPwaInstalled(): void {
    installPrompt = null;
    promptState = null;
    installed = true;
}

export function resetPwaInstallStateForTests(): void {
    installPrompt = null;
    openPrompt = null;
    promptState = null;
    installed = false;
}

/** ブラウザのインストール画面を開く。クリックの処理の中から呼ぶ */
export async function requestPwaInstall(): Promise<void> {
    const event = installPrompt;
    if (!event) return;
    installPrompt = null;
    openPrompt = event;
    promptState = "open";
    try {
        await event.prompt();
        const { outcome } = await event.userChoice;
        if (outcome === "accepted") {
            markPwaInstalled();
            return;
        }
    } catch (error) {
        console.warn("Failed to open the PWA install prompt:", error);
    }
    // 待つ間に新しいイベントかインストール完了が届いていれば、そちらに従う
    if (promptState === "open" && openPrompt === event) promptState = "unavailable";
}
