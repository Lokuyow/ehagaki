/**
 * ダイアログや全画面表示が自分の履歴エントリを戻す操作（history.back() / go()）の完了を覚える。
 *
 * 戻りは非同期で、完了は popstate で届く。届く前に次のダイアログが pushState すると、
 * 遅れて届いた popstate で新しいダイアログが閉じてしまう。
 * 戻すときは traverseDialogHistory を使い、積むのは afterDialogHistoryTraversal に渡して、
 * 戻りが終わってからにする。
 */

/** popstate が届かなかったときに、待つのをやめるまでの時間 */
export const DIALOG_HISTORY_TRAVERSAL_TIMEOUT_MS = 1000;

/** 始めた戻りのうち、popstate がまだ届いていない数 */
let pendingTraversals = 0;
let timeoutTimer: ReturnType<typeof setTimeout> | undefined;
/** 戻りが終わったら、頼まれた順に呼ぶ */
const waiting = new Set<() => void>();
/** 着いたら、もう 1 つ戻って読み飛ばすエントリ */
const skippedModalIds = new Set<string>();
let listenerInstalled = false;

function settle(): void {
    pendingTraversals = 0;
    clearTimeout(timeoutTimer);
    const callbacks = [...waiting];
    waiting.clear();
    for (const callback of callbacks) callback();
}

function handlePopState(event: PopStateEvent): void {
    if (pendingTraversals > 0) pendingTraversals -= 1;
    const modalId = (event.state as { modalId?: unknown } | null)?.modalId;
    if (typeof modalId === "string" && skippedModalIds.delete(modalId)) {
        traverseDialogHistory(-1);
        return;
    }
    if (pendingTraversals === 0) settle();
}

function installListener(): void {
    if (listenerInstalled) return;
    listenerInstalled = true;
    window.addEventListener("popstate", handlePopState);
}

/** 自分たちの積んだエントリの分だけ、履歴を戻す */
export function traverseDialogHistory(delta: number): void {
    installListener();
    pendingTraversals += 1;
    clearTimeout(timeoutTimer);
    timeoutTimer = setTimeout(settle, DIALOG_HISTORY_TRAVERSAL_TIMEOUT_MS);
    history.go(delta);
}

/**
 * 始めた戻りがすべて終わったあとに呼ぶ。待つものがなければ、その場で呼ぶ。
 * 戻り値で取り消す。
 */
export function afterDialogHistoryTraversal(callback: () => void): () => void {
    if (pendingTraversals === 0) {
        callback();
        return () => {};
    }
    // 同じ関数を 2 回渡されても、別々に数える
    const entry = () => callback();
    waiting.add(entry);
    return () => { waiting.delete(entry); };
}

/** このダイアログのエントリに戻るで着いたら、もう 1 つ戻って読み飛ばす */
export function skipDialogHistoryEntry(modalId: string): void {
    installListener();
    skippedModalIds.add(modalId);
}

/** テスト用: 覚えていることをすべて消す */
export function resetDialogHistoryTraversalForTest(): void {
    pendingTraversals = 0;
    clearTimeout(timeoutTimer);
    waiting.clear();
    skippedModalIds.clear();
}
