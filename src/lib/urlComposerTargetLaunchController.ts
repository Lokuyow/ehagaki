/**
 * `?target=` で渡された ID を「宛先を指定」へ入れて開くタイミングを決める。
 *
 * 起動処理・アカウント切替・ほかのモーダルの表示中は待ち、
 * 開けるようになってから少し待って（閉じたダイアログの履歴の戻りや、
 * 閉じたあと 50ms で次のダイアログを開く既存の受け渡しを先に済ませるため）開く。
 * 待っている間に返信・引用などの宛先が決まった場合は開かずに捨てる。
 */

/** 閉じたダイアログの履歴の戻りと、既存の 50ms の受け渡しを待つ時間 */
export const URL_COMPOSER_TARGET_OPEN_DELAY_MS = 100;
/** 閉じたダイアログの履歴エントリーが残っているとき、その戻りを待つ上限 */
export const URL_COMPOSER_TARGET_HISTORY_WAIT_MS = 1000;

type TimerHandle = ReturnType<typeof setTimeout>;

export interface UrlComposerTargetLaunchControllerDeps {
    /** 起動処理中・アカウント切替中・モーダル表示中など、今は開けないとき true */
    isBlocked(): boolean;
    /** 返信・引用・チャンネル・リアクションなどの宛先がすでに決まっているとき true */
    hasComposerContext(): boolean;
    /** 閉じたダイアログの履歴エントリーがまだ戻っていないとき true */
    hasPendingDialogHistoryEntry(): boolean;
    /** 次の popstate で一度だけ呼ぶ。戻り値で購読を解除する */
    onceHistoryPop(callback: () => void): () => void;
    open(input: string): void;
    setTimeout?: (callback: () => void, ms: number) => TimerHandle;
    clearTimeout?: (handle: TimerHandle) => void;
}

export interface UrlComposerTargetLaunchController {
    /** URL から受け取った ID を保留する */
    setPending(input: string): void;
    /** 保留中の ID を捨てる（手動で宛先を選んだときなど） */
    cancel(): void;
    /** 開ける状態か確かめ直す。待つ条件が変わるたびに呼ぶ */
    evaluate(): void;
    hasPending(): boolean;
    dispose(): void;
}

export function createUrlComposerTargetLaunchController(
    deps: UrlComposerTargetLaunchControllerDeps,
): UrlComposerTargetLaunchController {
    const schedule = deps.setTimeout ?? ((callback, ms) => setTimeout(callback, ms));
    const unschedule = deps.clearTimeout ?? ((handle) => clearTimeout(handle));

    let pending: string | null = null;
    let timer: TimerHandle | null = null;
    let historyWaitTimer: TimerHandle | null = null;
    let unsubscribeHistoryPop: (() => void) | null = null;

    function clearWaits(): void {
        if (timer !== null) {
            unschedule(timer);
            timer = null;
        }
        if (historyWaitTimer !== null) {
            unschedule(historyWaitTimer);
            historyWaitTimer = null;
        }
        unsubscribeHistoryPop?.();
        unsubscribeHistoryPop = null;
    }

    function openNow(input: string): void {
        clearWaits();
        pending = null;
        deps.open(input);
    }

    /** 開く直前の確認。開けないときは evaluate の呼び直しで再開する */
    function tryOpen(): void {
        timer = null;
        const input = pending;
        if (input === null || deps.isBlocked()) return;
        if (deps.hasComposerContext()) {
            cancel();
            return;
        }
        if (!deps.hasPendingDialogHistoryEntry()) {
            openNow(input);
            return;
        }

        // 閉じたダイアログの履歴の戻りが届く前に開くと、その popstate で
        // 新しいダイアログが閉じてしまう。戻りを待ち、来なければ上限で開く。
        unsubscribeHistoryPop = deps.onceHistoryPop(() => {
            unsubscribeHistoryPop = null;
            evaluate();
        });
        historyWaitTimer = schedule(() => {
            historyWaitTimer = null;
            const current = pending;
            if (current === null || deps.isBlocked()) return;
            if (deps.hasComposerContext()) {
                cancel();
                return;
            }
            openNow(current);
        }, URL_COMPOSER_TARGET_HISTORY_WAIT_MS);
    }

    function evaluate(): void {
        clearWaits();
        if (pending === null || deps.isBlocked()) return;
        timer = schedule(tryOpen, URL_COMPOSER_TARGET_OPEN_DELAY_MS);
    }

    function cancel(): void {
        clearWaits();
        pending = null;
    }

    return {
        setPending(input: string) {
            pending = input;
            evaluate();
        },
        cancel,
        evaluate,
        hasPending: () => pending !== null,
        dispose: cancel,
    };
}
