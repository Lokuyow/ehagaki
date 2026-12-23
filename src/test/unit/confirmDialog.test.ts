import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/svelte';
import { tick } from 'svelte';
import { readable } from 'svelte/store';

// svelte-i18nのモック（vi.hoistedで先に定義）
const mockTranslate = vi.hoisted(() => (key: string) => {
    const translations: Record<string, string> = {
        'common.ok': 'OK',
        'common.cancel': 'キャンセル',
        'common.confirm': '確認',
        'test.message': 'テストメッセージ'
    };
    return translations[key] || key;
});

vi.mock('svelte-i18n', () => ({
    _: readable(mockTranslate)
}));

// useDialogHistoryのモック
vi.mock('../../lib/hooks/useDialogHistory.svelte', () => ({
    useDialogHistory: vi.fn()
}));

import ConfirmDialog from '../../components/ConfirmDialog.svelte';
import { useDialogHistory } from '../../lib/hooks/useDialogHistory.svelte';

describe('ConfirmDialog', () => {
    const mockOnConfirm = vi.fn();
    const mockOnCancel = vi.fn();

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('デフォルトで履歴連携が有効になる', () => {
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm: mockOnConfirm
            }
        });

        const enabled = vi.mocked(useDialogHistory).mock.calls[0]?.[2];

        expect(typeof enabled).toBe('function');
        expect((enabled as () => boolean)()).toBe(true);
    });

    it('addToHistory=falseで履歴連携を明示的に無効化できる', () => {
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm: mockOnConfirm,
                addToHistory: false
            }
        });

        const enabled = vi.mocked(useDialogHistory).mock.calls[0]?.[2];

        expect(typeof enabled).toBe('function');
        expect((enabled as () => boolean)()).toBe(false);
    });

    it('デフォルトのラベルで正しくレンダリングされる', () => {
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm: mockOnConfirm,
                onCancel: mockOnCancel
            }
        });

        // デフォルトのボタンラベルが表示される
        expect(screen.getByText('OK')).toBeTruthy();
        expect(screen.getByText('キャンセル')).toBeTruthy();
    });

    it('表示テキスト付き確認・キャンセルボタンに空の aria-label を付けない', () => {
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm: mockOnConfirm,
                onCancel: mockOnCancel,
            },
        });

        const confirmButton = screen.getByRole('button', { name: 'OK' });
        const cancelButton = screen.getByRole('button', { name: 'キャンセル' });

        expect(confirmButton.getAttribute('aria-label')).toBeNull();
        expect(cancelButton.getAttribute('aria-label')).toBeNull();
    });

    it('カスタムラベルで正しくレンダリングされる', () => {
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                confirmLabel: '実行',
                cancelLabel: '戻る',
                onConfirm: mockOnConfirm,
                onCancel: mockOnCancel
            }
        });

        expect(screen.getByText('実行')).toBeTruthy();
        expect(screen.getByText('戻る')).toBeTruthy();
    });

    it('descriptionが表示される', () => {
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'これは確認メッセージです',
                onConfirm: mockOnConfirm
            }
        });

        // descriptionはvisually-hiddenとconfirm-dialog-messageの2箇所に表示される
        const elements = screen.getAllByText('これは確認メッセージです');
        expect(elements.length).toBeGreaterThanOrEqual(1);
    });

    it('確認ボタンをクリックするとonConfirmが呼ばれる', async () => {
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm: mockOnConfirm,
                onCancel: mockOnCancel
            }
        });

        const confirmButton = screen.getByText('OK');
        await fireEvent.click(confirmButton);

        expect(mockOnConfirm).toHaveBeenCalledTimes(1);
    });

    it('確認時にonOpenChange(false)が呼ばれる', async () => {
        const mockOnOpenChange = vi.fn();

        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm: mockOnConfirm,
                onOpenChange: mockOnOpenChange
            }
        });

        await fireEvent.click(screen.getByText('OK'));

        expect(mockOnOpenChange).toHaveBeenCalledWith(false);
    });

    it('closeOnConfirm=falseの場合、確認後に閉じない', async () => {
        const mockOnOpenChange = vi.fn();

        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm: mockOnConfirm,
                onOpenChange: mockOnOpenChange,
                closeOnConfirm: false
            }
        });

        await fireEvent.click(screen.getByText('OK'));

        expect(mockOnConfirm).toHaveBeenCalledTimes(1);
        expect(mockOnOpenChange).not.toHaveBeenCalledWith(false);
    });

    it('非同期確認中は確認ボタンを無効化して二重実行を防ぐ', async () => {
        let resolveConfirm: (() => void) | undefined;
        const onConfirm = vi.fn(
            () =>
                new Promise<void>((resolve) => {
                    resolveConfirm = resolve;
                }),
        );
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm,
                closeOnConfirm: false,
                preventCloseWhileConfirming: true,
                onCancel: mockOnCancel,
            },
        });
        const confirmButton = screen.getByText('OK') as HTMLButtonElement;
        const cancelButton = screen.getByText('キャンセル') as HTMLButtonElement;

        await fireEvent.click(confirmButton);
        await fireEvent.click(confirmButton);

        expect(onConfirm).toHaveBeenCalledOnce();
        expect(confirmButton.disabled).toBe(true);
        expect(cancelButton.disabled).toBe(true);
        await fireEvent.click(cancelButton);
        expect(mockOnCancel).not.toHaveBeenCalled();
        resolveConfirm?.();
        await waitFor(() => {
            expect(confirmButton.disabled).toBe(false);
            expect(cancelButton.disabled).toBe(false);
        });
    });

    it('showConfirmSpinner指定時は非同期確認中だけspinnerとaria-busyを表示する', async () => {
        let resolveConfirm: (() => void) | undefined;
        const onConfirm = vi.fn(
            () =>
                new Promise<void>((resolve) => {
                    resolveConfirm = resolve;
                }),
        );
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm,
                closeOnConfirm: false,
                showConfirmSpinner: true,
            },
        });

        const confirmButton = screen.getByRole('button', { name: 'OK' });
        expect(confirmButton.getAttribute('aria-busy')).toBeNull();
        expect(confirmButton.querySelector('.confirm-button-spinner')).toBeNull();

        await fireEvent.click(confirmButton);
        await waitFor(() => {
            expect(confirmButton.getAttribute('aria-busy')).toBe('true');
            expect(confirmButton.querySelector('.confirm-button-spinner')).not.toBeNull();
        });

        resolveConfirm?.();
        await waitFor(() => {
            expect(confirmButton.getAttribute('aria-busy')).toBeNull();
            expect(confirmButton.querySelector('.confirm-button-spinner')).toBeNull();
        });
    });

    it('close lock中は外側クリック・Escape・履歴closeを拒否する', async () => {
        let resolveConfirm: (() => void) | undefined;
        const onConfirm = vi.fn(
            () =>
                new Promise<void>((resolve) => {
                    resolveConfirm = resolve;
                }),
        );
        const onOpenChange = vi.fn();
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm,
                onCancel: mockOnCancel,
                onOpenChange,
                closeOnConfirm: false,
                preventCloseWhileConfirming: true,
            },
        });
        await fireEvent.click(screen.getByText('OK'));

        const overlay = document.body.querySelector('.confirm-dialog-overlay');
        if (!overlay) throw new Error('overlay not found');
        await fireEvent.pointerDown(overlay);
        await fireEvent.click(overlay);
        await fireEvent.keyDown(document, { key: 'Escape' });
        const historyClose = vi.mocked(useDialogHistory).mock.calls.at(-1)?.[1];
        expect(historyClose?.()).toBe(false);

        expect(onOpenChange).not.toHaveBeenCalledWith(false);
        expect(mockOnCancel).not.toHaveBeenCalled();
        expect(screen.getAllByText('テストメッセージ')).toHaveLength(2);

        resolveConfirm?.();
        await waitFor(() =>
            expect(
                (screen.getByText('キャンセル') as HTMLButtonElement).disabled,
            ).toBe(false),
        );
    });

    it('キャンセルボタンをクリックするとonCancelが呼ばれる', async () => {
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm: mockOnConfirm,
                onCancel: mockOnCancel
            }
        });

        const cancelButton = screen.getByText('キャンセル');
        await fireEvent.click(cancelButton);

        expect(mockOnCancel).toHaveBeenCalledTimes(1);
    });

    it('confirmVariant="danger"が正しく適用される', () => {
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                confirmVariant: 'danger',
                onConfirm: mockOnConfirm
            }
        });

        const confirmButton = screen.getByText('OK');
        // Buttonコンポーネントが"danger"クラスを持つことを確認
        expect(confirmButton.classList.contains('danger')).toBe(true);
    });

    it('confirmDisabledがtrueの場合、確認ボタンが無効化される', () => {
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                confirmDisabled: true,
                onConfirm: mockOnConfirm
            }
        });

        const confirmButton = screen.getByText('OK') as HTMLButtonElement;
        expect(confirmButton.disabled).toBe(true);
    });

    it('contentClassが正しく適用される', () => {
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                contentClass: 'custom-confirm-dialog',
                onConfirm: mockOnConfirm
            }
        });

        // AlertDialog.Contentに渡されたcontentClassが適用されることを確認
        // ポータルでbodyに直接レンダリングされるためdocument.bodyから検索
        const dialog = document.body.querySelector('.custom-confirm-dialog');
        expect(dialog).toBeTruthy();
    });

    it('open=falseの場合、ダイアログが表示されない', () => {
        render(ConfirmDialog, {
            props: {
                open: false,
                description: 'テストメッセージ',
                onConfirm: mockOnConfirm
            }
        });

        // メッセージが表示されないことを確認
        expect(screen.queryByText('テストメッセージ')).toBeFalsy();
    });

    it('titleは本文より前に見出しとして表示される', () => {
        render(ConfirmDialog, {
            props: {
                open: true,
                title: 'カスタムタイトル',
                description: 'テストメッセージ',
                onConfirm: mockOnConfirm
            }
        });

        const title = screen.getByRole('heading', { name: 'カスタムタイトル' });
        expect(title.classList.contains('visually-hidden')).toBe(false);
        const message = document.querySelector('.confirm-dialog-message')!;
        expect(title.compareDocumentPosition(message) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it('決定ボタンはキャンセルの後（右側）に置かれる', () => {
        render(ConfirmDialog, {
            props: { open: true, description: 'テストメッセージ', confirmLabel: '削除', onConfirm: mockOnConfirm }
        });

        expect(screen.getAllByRole('button').map((button) => button.textContent?.trim()))
            .toEqual(['キャンセル', '削除']);
    });

    it('titleが指定されない場合、デフォルトで"common.confirm"が使用される', () => {
        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm: mockOnConfirm
            }
        });

        // デフォルトのタイトル"確認"が使用される
        const title = screen.getByText('確認');
        expect(title.classList.contains('visually-hidden')).toBe(true);
    });

    it('キーボードで開いて閉じると、開いたボタンへ一度だけ戻る', async () => {
        const opener = document.createElement('button');
        opener.type = 'button';
        opener.textContent = 'confirm-opener';
        let activations = 0;
        opener.addEventListener('click', () => {
            activations += 1;
        });
        document.body.appendChild(opener);
        opener.focus();

        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm: mockOnConfirm,
                onCancel: mockOnCancel,
            },
        });
        await tick();
        const focus = vi.spyOn(opener, 'focus');

        await fireEvent.keyDown(document, { key: 'Escape' });
        await tick();

        expect(activations).toBe(0);
        expect(focus).toHaveBeenCalledTimes(1);
        expect(focus).toHaveBeenCalledWith({ preventScroll: true });
        expect(document.activeElement).toBe(opener);
        opener.remove();
    });

    it('戻り先が DOM から消えていても要素を起こし直さない', async () => {
        const opener = document.createElement('button');
        opener.type = 'button';
        document.body.appendChild(opener);
        opener.focus();

        render(ConfirmDialog, {
            props: {
                open: true,
                description: 'テストメッセージ',
                onConfirm: mockOnConfirm,
            },
        });
        await tick();
        opener.remove();
        const focus = vi.spyOn(opener, 'focus');

        await fireEvent.keyDown(document, { key: 'Escape' });
        await tick();

        expect(opener.isConnected).toBe(false);
        expect(document.body.contains(opener)).toBe(false);
        expect(focus).not.toHaveBeenCalled();
    });
});
