<script lang="ts">
    import { appModalBarrier } from "../stores/appModalBarrier.svelte";
    import type { Snippet } from "svelte";
    import { _ } from "svelte-i18n";
    import { AlertDialog } from "bits-ui";
    import { getAppRuntimeEnvironment } from "../lib/appRuntimeEnvironment";
    import {
        applyDialogCloseAutoFocus,
        readDialogOpener,
        rememberDialogOpener,
    } from "../lib/dialogCloseFocus";
    import Button from "./Button.svelte";
    import LoadingPlaceholder from "./LoadingPlaceholder.svelte";
    import { useDialogHistory } from "../lib/hooks/useDialogHistory.svelte";

    interface Props {
        /** ダイアログの開閉状態 */
        open?: boolean;
        /** open状態変更時のコールバック */
        onOpenChange?: (open: boolean) => void;
        /** ダイアログの見出し。何の確認かを最初に示す（省略時はスクリーンリーダーだけに伝える） */
        title?: string;
        /** ダイアログの本文（短文）*/
        description: string;
        /** 確認ボタンのラベル（デフォルト: "OK"） */
        confirmLabel?: string;
        /** キャンセルボタンのラベル（デフォルト: "キャンセル"） */
        cancelLabel?: string;
        /** 確認ボタンのバリアント */
        confirmVariant?: "danger" | "primary" | "secondary";
        /** 確認ボタンの無効化 */
        confirmDisabled?: boolean;
        /** 確認時のコールバック */
        onConfirm: () => void | Promise<void>;
        /** キャンセル時のコールバック */
        onCancel?: () => void;
        /** Dialog.Contentに追加するCSSクラス */
        contentClass?: string;
        /** 本文のカスタムレンダリング */
        children?: Snippet;
        /** ブラウザ履歴に追加するか（デフォルト: true） */
        addToHistory?: boolean;
        /** 確認処理後に閉じるか（デフォルト: true） */
        closeOnConfirm?: boolean;
        /** 非同期確認中のキャンセル・外側クリック・Escape・履歴closeを禁止するか */
        preventCloseWhileConfirming?: boolean;
        /** 確認処理中に確認ボタン内へ回転ローダーを表示するか */
        showConfirmSpinner?: boolean;
    }

    let {
        open = $bindable(false),
        title,
        description,
        confirmLabel,
        cancelLabel,
        confirmVariant = "danger",
        confirmDisabled = false,
        onOpenChange,
        onConfirm,
        onCancel,
        contentClass = "confirm-dialog",
        children,
        addToHistory = true,
        closeOnConfirm = true,
        preventCloseWhileConfirming = false,
        showConfirmSpinner = false,
    }: Props = $props();

    // デフォルトのラベル（ローカライズ）
    const defaultConfirmLabel = $derived(confirmLabel || $_("common.ok"));
    const defaultCancelLabel = $derived(cancelLabel || $_("common.cancel"));
    const defaultTitle = $derived(title || $_("common.confirm"));

    let isConfirming = $state(false);
    let isCancelling = $state(false);
    let contentRef: HTMLElement | null = $state(null);
    let opener: HTMLElement | null = null;
    let closeLocked = $derived(
        preventCloseWhileConfirming && isConfirming,
    );

    function setOpen(newOpen: boolean) {
        if (open === newOpen) return;
        open = newOpen;
        onOpenChange?.(newOpen);
    }

    function handleOpenChange(newOpen: boolean) {
        if (!newOpen && closeLocked) {
            open = true;
            return;
        }

        if (open !== newOpen) {
            open = newOpen;
            onOpenChange?.(newOpen);
        }

        if (!newOpen && !isConfirming && !isCancelling) {
            onCancel?.();
        }
    }

    function handleOpenAutoFocus() {
        opener = rememberDialogOpener(
            opener,
            readDialogOpener(getAppRuntimeEnvironment().document),
            contentRef,
        );
    }

    function handleCloseAutoFocus(event: Event) {
        applyDialogCloseAutoFocus(event, {
            restore: true,
            opener,
            container: contentRef,
        });
    }

    function handleCancel() {
        if (closeLocked) return;
        isCancelling = true;
        onCancel?.();
        setOpen(false);
        queueMicrotask(() => {
            isCancelling = false;
        });
    }

    function handleHistoryClose(): boolean {
        if (closeLocked) return false;
        handleCancel();
        return true;
    }

    function handleEscapeKeydown(event: KeyboardEvent) {
        if (closeLocked) {
            event.preventDefault();
        }
    }

    const overlayTarget = getAppRuntimeEnvironment().overlayTarget;

    // 確認ボタンのハンドラ
    async function handleConfirm() {
        if (isConfirming) return;
        isConfirming = true;
        let confirmed = false;
        try {
            await onConfirm();
            confirmed = true;
        } finally {
            isConfirming = false;
        }
        if (confirmed && closeOnConfirm) {
            setOpen(false);
        }
    }

    // ブラウザ履歴統合
    useDialogHistory(
        () => open,
        handleHistoryClose,
        () => addToHistory,
    );
</script>

<AlertDialog.Root bind:open onOpenChange={handleOpenChange}>
    <AlertDialog.Portal to={overlayTarget}>
        <AlertDialog.Overlay class="confirm-dialog-overlay" />
        <AlertDialog.Content
            bind:ref={contentRef}
            class={`confirm-dialog-shell ${contentClass}`}
            preventScroll={false}
            interactOutsideBehavior={closeLocked || appModalBarrier.active ? "ignore" : "close"}
            onEscapeKeydown={(event) => {
                if (appModalBarrier.active) event.preventDefault();
                else handleEscapeKeydown(event);
            }}
            onOpenAutoFocus={handleOpenAutoFocus}
            onCloseAutoFocus={handleCloseAutoFocus}
        >
            <AlertDialog.Description class="visually-hidden">
                {description}
            </AlertDialog.Description>

            <div class="confirm-dialog-content">
                <AlertDialog.Title class={title ? "confirm-dialog-title" : "visually-hidden"}>
                    {defaultTitle}
                </AlertDialog.Title>
                {#if children}
                    {@render children()}
                {:else}
                    <div class="confirm-dialog-message">
                        {description}
                    </div>
                {/if}

                <div class="confirm-dialog-buttons">
                    <!-- 決定は右下。左上の見出しと合わせて、両端を読めば内容が分かる -->
                    <AlertDialog.Cancel>
                        {#snippet child({ props })}
                            <Button
                                {...props}
                                className="btn-cancel"
                                variant="secondary"
                                shape="square"
                                onClick={handleCancel}
                                disabled={closeLocked}
                            >
                                {defaultCancelLabel}
                            </Button>
                        {/snippet}
                    </AlertDialog.Cancel>

                    <AlertDialog.Action>
                        {#snippet child({ props })}
                            <Button
                                {...props}
                                className="btn-confirm"
                                variant={confirmVariant}
                                shape="square"
                                onClick={handleConfirm}
                                disabled={confirmDisabled || isConfirming}
                                aria-busy={isConfirming ? "true" : undefined}
                            >
                                {#if showConfirmSpinner}
                                    <span class="confirm-button-content">
                                        <span
                                            class="confirm-button-spinner-slot"
                                            aria-hidden="true"
                                        >
                                            {#if isConfirming}
                                                <LoadingPlaceholder
                                                    variant="spinner"
                                                    showLoader={true}
                                                    loaderSize={16}
                                                    ariaHidden={true}
                                                    customClass="confirm-button-spinner"
                                                />
                                            {/if}
                                        </span>
                                        <span>{defaultConfirmLabel}</span>
                                        <span
                                            class="confirm-button-spinner-slot"
                                            aria-hidden="true"
                                        ></span>
                                    </span>
                                {:else}
                                    {defaultConfirmLabel}
                                {/if}
                            </Button>
                        {/snippet}
                    </AlertDialog.Action>
                </div>
            </div>
        </AlertDialog.Content>
    </AlertDialog.Portal>
</AlertDialog.Root>

<style>
    :global(.confirm-dialog-overlay) {
        position: fixed;
        inset: 0;
        background-color: var(--dialog-bg-overlay);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 100;
    }

    :global(.confirm-dialog-shell) {
        position: fixed;
        top: 50%;
        left: 50%;
        translate: -50% -50%;
        background-color: var(--dialog-bg2);
        color: var(--text);
        width: 100%;
        max-width: 500px;
        display: flex;
        flex-direction: column;
        align-items: center;
        z-index: 101;
        outline: none;
    }

    :global(.confirm-dialog-overlay[data-state="open"]) {
        animation: confirm-overlay-enter var(--motion-enter) ease-out;
    }

    :global(.confirm-dialog-shell[data-state="open"]) {
        animation: confirm-enter var(--motion-enter) var(--ease-enter);
    }

    @media (prefers-reduced-motion: reduce) {
        :global(.confirm-dialog-overlay[data-state="open"]),
        :global(.confirm-dialog-shell[data-state="open"]) {
            animation: none;
        }
    }

    @keyframes confirm-overlay-enter {
        from {
            opacity: 0.5;
        }
    }

    @keyframes confirm-enter {
        from {
            transform: scale(0.94);
        }
    }

    .confirm-dialog-content {
        width: 100%;
        max-height: 85svh;
        padding: 16px;
        overflow-y: auto;
        text-align: start;
        display: flex;
        flex-direction: column;
        align-items: stretch;
    }

    /* ななめ読みでも何の確認か分かるよう、見出しを左上に置き、本文は控えめにする */
    :global(.confirm-dialog-title) {
        margin: 8px 0 0;
        color: var(--text);
        font-size: 1.2rem;
        font-weight: bold;
        line-height: 1.5;
        overflow-wrap: anywhere;
    }

    :global(.confirm-dialog-message) {
        margin: 12px 0 28px;
        color: var(--text);
        font-size: 1rem;
        line-height: 1.6;
    }

    .confirm-dialog-buttons {
        display: flex;
        justify-content: center;
        width: auto;
        min-height: 60px;
        flex-shrink: 0;
        gap: 8px;

        :global(button) {
            flex: 1;
            min-width: 0;
            height: auto;
            padding: 8px 12px;
            font-size: 1.2rem;
        }

        :global(.confirm-button-content) {
            display: grid;
            grid-template-columns: 16px auto 16px;
            align-items: center;
            justify-content: center;
            width: 100%;
            gap: 6px;
        }

        :global(.confirm-button-spinner-slot) {
            display: flex;
            width: 16px;
            height: 16px;
            align-items: center;
            justify-content: center;
        }

        :global(.confirm-button-spinner) {
            width: 16px;
            color: currentColor;
        }

        :global(:root.dark .ehagaki-app-root .btn-cancel.secondary.square),
        :global(:host(.dark) .ehagaki-app-root .btn-cancel.secondary.square) {
            border: none;
        }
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
