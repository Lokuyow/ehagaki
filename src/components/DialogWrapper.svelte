<script lang="ts">
    import type { Snippet } from "svelte";
    import { Dialog } from "bits-ui";
    import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";
    import {
        applyDialogCloseAutoFocus,
        readDialogOpener,
        rememberDialogOpener,
    } from "../lib/dialogCloseFocus";
    import Button from "./Button.svelte";
    import { appModalBarrier } from "../stores/appModalBarrier.svelte";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";

    interface Props {
        /** ダイアログの開閉状態 */
        open?: boolean;
        /** open状態変更時のコールバック */
        onOpenChange?: (open: boolean) => void;
        /** 外側インタラクション発生時のコールバック。target は押された要素（Shadow DOM の内側まで） */
        onInteractOutside?: (event: PointerEvent, target: EventTarget | null) => void;
        /** Escapeキー押下時のコールバック */
        onEscapeKeydown?: (event: KeyboardEvent) => void;
        /** フォーカストラップを有効にするか */
        trapFocus?: boolean;
        /** ダイアログのタイトル（スクリーンリーダー用） */
        title: string;
        /** ダイアログの説明（スクリーンリーダー用） */
        description: string;
        /** Dialog.Contentに追加するCSSクラス */
        contentClass?: string;
        /** Dialog.Overlayに追加するCSSクラス */
        overlayClass?: string;
        /**
         * 配置: "default" = 画面全体を覆うモーダル,
         * "above-footer" = アプリのフッターより上だけを覆い、フッターは操作できるまま残す
         */
        placement?: "default" | "above-footer";
        /**
         * フッター上パネルの高さ: "fill" = フッターより上をすべて覆う（一覧など）,
         * "content" = 中身の高さだけフッターから伸ばす（プロフィールなど中身の少ない画面）
         */
        panelHeight?: "fill" | "content";
        /** フッターのバリエーション: "default" = シンプル, "close-button" = 閉じるボタン付き */
        footerVariant?: "default" | "close-button";
        /** フッターにページ送りを表示するか */
        showPagination?: boolean;
        /** ページ送りの現在表示テキスト */
        paginationLabel?: string;
        /** 最初のページボタンのラベル */
        firstPageLabel?: string;
        /** 前ページボタンのラベル */
        previousPageLabel?: string;
        /** 次ページボタンのラベル */
        nextPageLabel?: string;
        /** 最後のページボタンのラベル */
        lastPageLabel?: string;
        /** 最初のページへ移動できるか */
        canGoFirst?: boolean;
        /** 前ページへ移動できるか */
        canGoPrevious?: boolean;
        /** 次ページへ移動できるか */
        canGoNext?: boolean;
        /** 最後のページへ移動できるか */
        canGoLast?: boolean;
        /** 次ページ読み込み中か */
        nextPageLoading?: boolean;
        /** 最初のページボタン押下時のコールバック */
        onFirstPage?: () => void;
        /** 前ページボタン押下時のコールバック */
        onPreviousPage?: () => void;
        /** 次ページボタン押下時のコールバック */
        onNextPage?: () => void;
        /** 最後のページボタン押下時のコールバック */
        onLastPage?: () => void;
        /** 開いた直後のフォーカス先 */
        initialFocus?: "default" | "content";
        /** Dialog.Contentの自動フォーカスを呼び出し側で処理する */
        onOpenAutoFocus?: (event: Event) => void;
        /** 閉じたあと、開いたコントロールへフォーカスを戻す */
        restoreFocusOnClose?: boolean;
        /** 明示的なフォーカス戻り先。未指定なら開いたときの要素 */
        returnFocus?: HTMLElement | null;
        /** ダイアログのメインコンテンツ */
        children?: Snippet;
        /** ダイアログのフッター（閉じるボタン等） */
        footer?: Snippet;
    }

    let {
        open = $bindable(false),
        onOpenChange,
        onInteractOutside = undefined,
        onEscapeKeydown = undefined,
        trapFocus = true,
        title,
        description,
        contentClass = "",
        overlayClass = "",
        placement = "default",
        panelHeight = "fill",
        footerVariant = "default",
        showPagination = false,
        paginationLabel = "",
        firstPageLabel = "",
        previousPageLabel = "",
        nextPageLabel = "",
        lastPageLabel = "",
        canGoFirst = false,
        canGoPrevious = false,
        canGoNext = false,
        canGoLast = false,
        nextPageLoading = false,
        onFirstPage,
        onPreviousPage,
        onNextPage,
        onLastPage,
        initialFocus = "default",
        onOpenAutoFocus = undefined,
        restoreFocusOnClose = $bindable(true),
        returnFocus = null,
        children,
        footer,
    }: Props = $props();

    let contentRef: HTMLElement | null = $state(null);
    let opener: HTMLElement | null = null;
    const runtimeEnvironment = getAppRuntimeEnvironment();
    const overlayTarget = runtimeEnvironment.overlayTarget;
    const isContainerLayout = runtimeEnvironment.layoutMode === "container";
    let shouldFocusContent = $derived(initialFocus === "content");
    let aboveFooter = $derived(placement === "above-footer");
    let layoutClass = $derived(
        `${isContainerLayout ? "dialog-container-layout" : ""} ${aboveFooter ? "dialog-above-footer" : ""} ${aboveFooter && panelHeight === "content" ? "dialog-fit-content" : ""}`,
    );

    function isAppFooterTarget(target: EventTarget | null): boolean {
        return target instanceof Element && target.closest("[data-app-footer]") !== null;
    }

    /*
     * bits-ui は外側の操作を document で受けるので、Web Component では event.target が
     * ホスト要素に置き換わる。通知は配信の後に来ることがあり composedPath() も空になるため、
     * 押された時点で控える。
     */
    let pressedTarget: EventTarget | null = null;

    function rememberPressedTarget(event: PointerEvent) {
        pressedTarget = event.composedPath()[0] ?? null;
    }

    function handleOpenChange(newOpen: boolean) {
        if (!newOpen) {
            onOpenChange?.(false);
        }
    }

    function handleOpenAutoFocus(e: Event) {
        restoreFocusOnClose = true;
        opener = rememberDialogOpener(
            opener,
            readDialogOpener(getAppRuntimeEnvironment().document),
            contentRef,
        );
        if (onOpenAutoFocus) {
            onOpenAutoFocus(e);
            return;
        }
        if (!shouldFocusContent) return;

        e.preventDefault();
        contentRef?.focus({ preventScroll: true });
    }

    function handleCloseAutoFocus(event: Event) {
        applyDialogCloseAutoFocus(event, {
            restore: restoreFocusOnClose,
            explicit: returnFocus,
            opener,
            container: contentRef,
        });
    }
</script>

{#snippet dialogBody()}
    <!-- スクリーンリーダー用タイトル -->
    <Dialog.Title class="visually-hidden">
        {title}
    </Dialog.Title>

    <!-- スクリーンリーダー用説明 -->
    <Dialog.Description class="visually-hidden">
        {description}
    </Dialog.Description>

    <div class="dialog-content">
        {@render children?.()}
    </div>

    {#if footer || showPagination}
        <div
            class="dialog-footer"
            class:close-button-footer={footerVariant === "close-button"}
            class:has-pagination={showPagination}
        >
            {#if showPagination}
                <div
                    class="dialog-pagination"
                    aria-label={paginationLabel}
                >
                    <div class="dialog-page-button-group">
                        {#if firstPageLabel || onFirstPage}
                            <Button
                                className="dialog-page-button dialog-page-icon-button dialog-page-first-button"
                                variant="default"
                                shape="rounded"
                                contentLayout="icon"
                                disabled={!canGoFirst}
                                ariaLabel={firstPageLabel}
                                title={firstPageLabel}
                                onClick={onFirstPage}
                            >
                                <span class="svg-icon"></span>
                            </Button>
                        {/if}

                        <Button
                            className="dialog-page-button dialog-page-icon-button dialog-page-previous-button"
                            variant="default"
                            shape="rounded"
                            contentLayout="icon"
                            disabled={!canGoPrevious}
                            ariaLabel={previousPageLabel}
                            title={previousPageLabel}
                            onClick={onPreviousPage}
                        >
                            <span class="svg-icon"></span>
                        </Button>
                    </div>

                    <div class="dialog-page-center">
                        <div class="dialog-page-indicator">
                            {paginationLabel}
                        </div>
                        {@render footer?.()}
                    </div>

                    <div class="dialog-page-button-group">
                        <Button
                            className={`dialog-page-button dialog-page-icon-button dialog-page-next-button ${nextPageLoading ? "loading" : ""}`}
                            variant="default"
                            shape="rounded"
                            contentLayout="icon"
                            disabled={!canGoNext || nextPageLoading}
                            ariaLabel={nextPageLabel}
                            title={nextPageLabel}
                            onClick={onNextPage}
                        >
                            {#if nextPageLoading}
                                <LoadingPlaceholder
                                    showLoader={true}
                                    loaderSize={30}
                                    state="loading"
                                    customClass="dialog-page-loading-placeholder"
                                />
                            {:else}
                                <span class="svg-icon"></span>
                            {/if}
                        </Button>

                        {#if lastPageLabel || onLastPage}
                            <Button
                                className="dialog-page-button dialog-page-icon-button dialog-page-last-button"
                                variant="default"
                                shape="rounded"
                                contentLayout="icon"
                                disabled={!canGoLast || nextPageLoading}
                                ariaLabel={lastPageLabel}
                                title={lastPageLabel}
                                onClick={onLastPage}
                            >
                                <span class="svg-icon"></span>
                            </Button>
                        {/if}
                    </div>
                </div>
            {:else}
                {@render footer?.()}
            {/if}
        </div>
    {/if}
{/snippet}

<!--
    フッター上パネルはフッターを操作できるまま残すため、bits-ui の aria-modal="true" を
    child スニペットで上書きする（フォーカスも閉じ込めない前提）。
-->
{#snippet nonModalContent({ props }: { props: Record<string, unknown> })}
    <div {...props} aria-modal="false">
        {@render dialogBody()}
    </div>
{/snippet}

<svelte:document onpointerdowncapture={rememberPressedTarget} />

<Dialog.Root bind:open onOpenChange={handleOpenChange}>
    <Dialog.Portal to={overlayTarget}>
        <Dialog.Overlay
            class={`dialog-overlay ${overlayClass} ${layoutClass}`}
        />
        <Dialog.Content
            bind:ref={contentRef}
            class={`dialog ${contentClass} ${layoutClass}`}
            tabindex={shouldFocusContent ? -1 : undefined}
            trapFocus={aboveFooter ? false : trapFocus}
            preventScroll={false}
            child={aboveFooter ? nonModalContent : undefined}
            onInteractOutside={(event) => {
                if (appModalBarrier.active) event.preventDefault();
                // フッターの操作（履歴・通知の切り替えなど）ではパネルを閉じない
                else if (aboveFooter && isAppFooterTarget(pressedTarget)) event.preventDefault();
                else onInteractOutside?.(event, pressedTarget);
            }}
            onEscapeKeydown={(event) => {
                if (appModalBarrier.active) event.preventDefault();
                else onEscapeKeydown?.(event);
            }}
            onOpenAutoFocus={handleOpenAutoFocus}
            onCloseAutoFocus={handleCloseAutoFocus}
        >
            {@render dialogBody()}
        </Dialog.Content>
    </Dialog.Portal>
</Dialog.Root>

<style>
    /* ダイアログ共通スタイル */
    :global(.dialog-overlay) {
        position: fixed;
        inset: 0;
        background-color: var(--dialog-bg-overlay);
        z-index: calc(100 + var(--bits-dialog-depth, 0) * 2);
    }

    :global(.dialog) {
        position: fixed;
        top: 50%;
        left: 50%;
        translate: -50% -50%;
        background: var(--dialog-bg);
        color: var(--text);
        width: 100%;
        max-width: 600px;
        display: flex;
        flex-direction: column;
        align-items: center;
        z-index: calc(101 + var(--bits-dialog-depth, 0) * 2);
    }

    :global(.dialog-overlay.dialog-container-layout) {
        position: absolute;
    }

    :global(.dialog.dialog-container-layout) {
        position: absolute;
        max-height: 100%;
    }

    /* フッター上パネル: フッターの上端までを覆う（キーボード表示でフッターが隠れると全高） */
    /*
     * 中身の高さだけのパネル: フッターの上端に付けて上へ伸ばし、収まらなければ上端で止めて中でスクロールする。
     * 上の領域は overlay が暗くするので、パネルの上端には境界線を引く
     */
    :global(.dialog.dialog-above-footer.dialog-fit-content) {
        top: auto;
        max-height: calc(100% - max(0px, calc(var(--footer-height) + var(--footer-bottom))));
        border-top: 1px solid var(--border-hr);
    }

    :global(.dialog-overlay.dialog-above-footer) {
        bottom: max(0px, calc(var(--footer-height) + var(--footer-bottom)));
    }

    :global(.dialog.dialog-above-footer) {
        top: 0;
        bottom: max(0px, calc(var(--footer-height) + var(--footer-bottom)));
        translate: -50% 0;
        width: 100%;
        /* エディターやフッターと同じ最大幅 */
        max-width: 800px;
        min-width: 0;
        height: auto;
        max-height: none;
        /*
         * フッターが見えたままなので、パネルを開いたまま設定などの通常ダイアログを開ける。
         * 通常ダイアログの overlay（100）と同じ層に置き、後から開いたダイアログの
         * overlay が DOM 順でパネルを覆うようにする。
         */
        z-index: calc(100 + var(--bits-dialog-depth, 0) * 2);
    }

    :global(.dialog:focus) {
        outline: none;
    }

    /*
     * 開くときの動き。待たされたように見えないよう、面は 1 コマ目から不透明で出し、位置だけを動かす。
     * 中央の置き方は translate が決めるので、ずらす動きには transform を使う。
     * 閉じるときは動きを付けず、すぐに消す
     */
    :global(.dialog-overlay[data-state="open"]) {
        animation: dialog-overlay-enter var(--motion-enter) ease-out;
    }

    :global(.dialog[data-state="open"]) {
        animation: dialog-enter var(--motion-enter) var(--ease-enter);
    }

    /* フッターの上端から紙を引き出すように出す。フッターに重なる分は切り取る */
    :global(.dialog.dialog-fit-content[data-state="open"]) {
        animation: dialog-sheet-enter var(--motion-enter) var(--ease-enter);
    }

    /* 画面を埋めるパネルは、開く途中に中身の位置を測るので動かさず、見せる範囲だけを上へ広げる */
    :global(.dialog.post-history-dialog[data-state="open"]),
    :global(.dialog.notification-dialog[data-state="open"]) {
        animation: dialog-panel-enter var(--motion-enter) var(--ease-enter);
    }

    @media (prefers-reduced-motion: reduce) {
        :global(.dialog-overlay[data-state="open"]),
        :global(.dialog[data-state="open"]),
        :global(.dialog.dialog-fit-content[data-state="open"]),
        :global(.dialog.post-history-dialog[data-state="open"]),
        :global(.dialog.notification-dialog[data-state="open"]) {
            animation: none;
        }
    }

    @keyframes dialog-overlay-enter {
        from {
            opacity: 0.5;
        }
    }

    @keyframes dialog-enter {
        from {
            transform: translateY(16px);
        }
    }

    @keyframes dialog-sheet-enter {
        from {
            transform: translateY(28px);
            clip-path: inset(0 0 28px);
        }
        to {
            clip-path: inset(0);
        }
    }

    @keyframes dialog-panel-enter {
        from {
            clip-path: inset(48px 0 0);
        }
        to {
            clip-path: inset(0);
        }
    }

    .dialog-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 100%;
        max-height: 85svh;
        padding: 16px;
        overflow-y: auto;
    }

    :global(.dialog.dialog-container-layout) .dialog-content {
        max-height: calc(100% - 50px);
    }

    /* フッター上パネル: 中身がパネルの高さいっぱいに広がり、その中でスクロールする */
    :global(.dialog.dialog-above-footer) .dialog-content {
        flex: 1;
        min-height: 0;
        max-height: none;
    }

    .dialog-footer {
        width: 100%;
        box-sizing: content-box;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

    .dialog-pagination {
        display: flex;
        align-items: stretch;
        justify-content: space-between;
        gap: 8px;
        width: 100%;
        padding: 6px;
        border-top: 1px solid var(--border-hr);
    }

    .dialog-page-button-group {
        display: flex;
        align-items: stretch;
        gap: 4px;
        flex: 1 0 auto;

        :global(.dialog-page-icon-button) {
            width: 44px;
        }

        :global(.dialog-page-button) {
            --icon-size: 32px;
            min-width: 44px;
            height: auto;
            min-height: 44px;
            flex: 1 0 auto;
        }
    }

    .dialog-page-center {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        min-width: 0;
        flex: 1 0 auto;
    }

    .dialog-page-indicator {
        min-width: 0;
        color: var(--text-muted);
        font-size: 0.82rem;
        text-align: center;
        white-space: nowrap;
    }

    :global(.dialog-page-first-button .svg-icon) {
        mask-image: url("/icons/first_page_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.dialog-page-previous-button .svg-icon) {
        mask-image: url("/icons/keyboard_arrow_left_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.dialog-page-next-button .svg-icon) {
        mask-image: url("/icons/keyboard_arrow_right_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.dialog-page-last-button .svg-icon) {
        mask-image: url("/icons/last_page_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
    }

    :global(.dialog-page-loading-placeholder) {
        color: var(--text);
        column-gap: 2px;
    }

    :global(.dialog-page-loading-placeholder .placeholder-text) {
        color: inherit;
        font-size: 1rem;
    }

    :global(.dialog-page-loading-placeholder .loader-container .square) {
        background-color: currentColor;
    }

    /* 閉じるボタン付きフッター用スタイル */
    .dialog-footer.close-button-footer {
        border-top: 1px solid var(--border-hr);

        :global(.modal-close) {
            --btn-bg: var(--dialog-bg);
            border: none;
            border-radius: 0;
            width: 100%;
            height: 50px;
        }
    }

    .dialog-footer.close-button-footer.has-pagination {
        border-top: none;

        :global(.modal-close) {
            --icon-size: 20px;
            border: 1px solid var(--btn-border);
            border-radius: var(--radius);
            width: 100%;
            min-width: 72px;
            min-height: 44px;
        }
    }

    :global(.modal-close:active:not(:disabled)) {
        scale: 1;
    }

    :global(.visually-hidden) {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    }
</style>
