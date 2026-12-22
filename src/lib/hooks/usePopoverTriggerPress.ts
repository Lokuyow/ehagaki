/*
 * bits-ui の Popover は外側の操作を document で受け、event.target がトリガー内かで
 * 開閉を切り替える操作を見分ける。Web Component では event.target がホスト要素に
 * 置き換わって見分けられず、閉じた直後の click で開き直すため、こちらで判定する。
 */
export function usePopoverTriggerPress(getTrigger: () => HTMLElement | null) {
    // 外側操作の通知は配信の後に来ることがあり composedPath() も空になるため、押された時点で控える。
    let pressedTarget: EventTarget | null = null;

    return {
        /** document の pointerdown（capture）で呼ぶ */
        rememberPressedTarget(event: PointerEvent): void {
            pressedTarget = event.composedPath()[0] ?? null;
        },
        /** Popover.Content の onInteractOutside に渡す。閉じる操作はトリガーの click に任せる */
        ignoreTriggerPress(event: PointerEvent): void {
            if (pressedTarget instanceof Node && getTrigger()?.contains(pressedTarget)) {
                event.preventDefault();
            }
        },
    };
}
