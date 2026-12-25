/**
 * useDialogHistory - ダイアログのブラウザ履歴統合フック
 *
 * ダイアログの開閉をブラウザの履歴APIと連携させ、
 * 戻るボタンでダイアログを閉じられるようにする。
 *
 * @example
 * ```svelte
 * <script lang="ts">
 *   import { useDialogHistory } from "../lib/hooks/useDialogHistory.svelte";
 *
 *   let open = $state(false);
 *   const handleClose = () => { open = false; onClose?.(); };
 *
 *   // 履歴統合を有効化
 *   useDialogHistory(() => open, handleClose);
 * </script>
 * ```
 */

import { onMount, onDestroy } from "svelte";
import { generateSimpleUUID } from "../utils/appUtils";
import { getAppRuntimeEnvironment } from "../appRuntimeEnvironment";
import {
    afterDialogHistoryTraversal,
    resetDialogHistoryTraversalForTest,
    skipDialogHistoryEntry,
    traverseDialogHistory,
} from "../dialogHistoryTraversal";
import { appModalBarrier } from "../../stores/appModalBarrier.svelte";

/*
 * ダイアログを別のダイアログへ直接切り替える（フッターのパネル切り替え）ときの受け渡し。
 * 閉じる側の history.back() と開く側の pushState が非同期に交差すると、
 * back() の popstate で新しく開いた側が閉じてしまう。
 * 受け渡し中は閉じる側が back() せず、開く側が最上位のエントリを replaceState で引き継ぐ。
 */
/** 次に開くダイアログが最上位エントリを置き換えるか */
let replacePending = false;
/** 閉じる側が back() しない期間か（同じフラッシュの効果と破棄処理の間だけ） */
let closingForHandoff = false;
let closingTimer: ReturnType<typeof setTimeout> | undefined;

/**
 * 開いているダイアログを閉じて別のダイアログを開く直前（閉じる要求より前）に呼ぶ。
 * 戻るボタン 1 回で切り替え後のダイアログが閉じるよう、履歴エントリを 1 つに保つ。
 */
export function beginDialogHistoryHandoff(): void {
    replacePending = true;
    closingForHandoff = true;
    clearTimeout(closingTimer);
    closingTimer = setTimeout(() => { closingForHandoff = false; }, 0);
}

/** 閉じる要求が拒否されたときなど、受け渡しを取り消す */
export function cancelDialogHistoryHandoff(): void {
    replacePending = false;
    closingForHandoff = false;
    clearTimeout(closingTimer);
}

/** 受け渡しのために閉じている最中か（閉じる側が履歴を戻さない判断に使う） */
export function isDialogHistoryHandoffClosing(): boolean {
    return closingForHandoff || replacePending;
}

/** ダイアログ（またはその中の階層）が積んだ履歴エントリか */
export function isDialogOwnedHistoryState(state: unknown): boolean {
    if (typeof state !== "object" || state === null) return false;
    const value = state as { modalId?: unknown; dialogSubEntry?: unknown };
    return typeof value.modalId === "string" || value.dialogSubEntry === true;
}

/**
 * 受け渡しで下に取り残されるダイアログのエントリを登録する。
 * 戻るでそのエントリに着いたら、もう 1 つ戻って読み飛ばす。
 */
export function orphanDialogHistoryEntry(modalId: string | null): void {
    if (!modalId || typeof window === "undefined") return;
    skipDialogHistoryEntry(modalId);
}

/** テスト用: 受け渡し状態を初期化する */
export function resetDialogHistoryHandoffForTest(): void {
    cancelDialogHistoryHandoff();
    resetDialogHistoryTraversalForTest();
}

export interface DialogHistoryHandle {
    /** 開いている間の自分の履歴エントリ ID（履歴統合が無効か、まだ積んでいなければ null） */
    getModalId(): string | null;
}

/**
 * ダイアログのブラウザ履歴統合を管理するフック
 *
 * @param getOpen - 現在のダイアログ開閉状態を返すゲッター関数
 * @param onClose - ダイアログを閉じる際に呼び出されるコールバック。
 *                  falseを返した場合は履歴stateを復元してcloseを拒否する。
 * @param enabled - 履歴統合を有効にするかどうか（booleanまたはゲッター関数、デフォルト: true）
 */
export function useDialogHistory(
    getOpen: () => boolean,
    onClose: () => void | boolean,
    enabled: boolean | (() => boolean) = true,
): DialogHistoryHandle {
    const disabledHandle: DialogHistoryHandle = { getModalId: () => null };
    // SSR環境では何もしない
    if (typeof window === "undefined") return disabledHandle;

    // enabledを評価するヘルパー関数
    const isEnabled = () =>
        getAppRuntimeEnvironment().historyEnabled
        && (typeof enabled === "function" ? enabled() : enabled);

    // 履歴統合が無効の場合は何もしない（初期チェック）
    if (!isEnabled()) return disabledHandle;

    let historyStateId: string | null = null;
    let wasOpen = false;
    /** ほかのダイアログの戻りが終わるのを待って、まだ自分のエントリを積んでいないときの取り消し */
    let cancelPendingEntry: (() => void) | null = null;

    /** 自分のエントリを積む。閉じたダイアログの戻りが途中なら、それが終わってから積む */
    function addHistoryEntry(): void {
        const handoff = replacePending;
        replacePending = false;
        let added = false;
        const cancel = afterDialogHistoryTraversal(() => {
            added = true;
            cancelPendingEntry = null;
            historyStateId = `modal-${generateSimpleUUID()}`;
            if (handoff && isDialogOwnedHistoryState(history.state)) {
                // 閉じたダイアログのエントリを引き継ぐ（閉じる側が先でも後でもよい）
                history.replaceState(
                    { modalId: historyStateId },
                    "",
                    window.location.href,
                );
            } else {
                history.pushState(
                    { modalId: historyStateId },
                    "",
                    window.location.href,
                );
            }
        });
        if (!added) cancelPendingEntry = cancel;
    }

    // popstateイベント（戻る/進むボタン）のハンドラ
    const handlePopState = (event: PopStateEvent) => {
        const currentOpen = getOpen();
        // 自分のエントリを積む前に届くのは、ほかのダイアログの戻り
        if (historyStateId === null) return;
        // 同じ popstate で待ち終わり、自分のエントリを積んだところ
        if (history.state?.modalId === historyStateId) return;

        // ダイアログが開いていて、履歴IDが一致しない場合は閉じる
        if (currentOpen && event.state?.modalId !== historyStateId) {
            const closeAccepted = appModalBarrier.active ? false : onClose();
            if (closeAccepted === false && getOpen() && historyStateId) {
                history.pushState(
                    { modalId: historyStateId },
                    "",
                    window.location.href,
                );
            }
        }
    };

    // $effect で開閉状態の変化を監視
    $effect(() => {
        const currentOpen = getOpen();

        // 開く遷移（false -> true）の時だけpushState
        if (currentOpen && !wasOpen) {
            addHistoryEntry();
            wasOpen = true;
            return;
        }

        // 閉じる遷移（true -> false）の時だけback
        if (!currentOpen && wasOpen) {
            cancelPendingEntry?.();
            cancelPendingEntry = null;
            const shouldGoBack = !isDialogHistoryHandoffClosing()
                && historyStateId !== null
                && history.state?.modalId === historyStateId;
            historyStateId = null;
            wasOpen = false;
            if (shouldGoBack) {
                traverseDialogHistory(-1);
            }
        }
    });

    onMount(() => {
        window.addEventListener("popstate", handlePopState);
    });

    onDestroy(() => {
        window.removeEventListener("popstate", handlePopState);
        cancelPendingEntry?.();
        cancelPendingEntry = null;
        // コンポーネント破棄時の履歴操作（現在の状態が自分のダイアログの場合のみ）
        if (
            wasOpen
            && !isDialogHistoryHandoffClosing()
            && historyStateId !== null
            && history.state?.modalId === historyStateId
        ) {
            traverseDialogHistory(-1);
        }
    });

    return { getModalId: () => historyStateId };
}
