import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import '../../i18n';
import { locale, waitLocale } from 'svelte-i18n';

vi.mock('../../lib/hooks/useDialogHistory.svelte', () => ({
    useDialogHistory: vi.fn(),
}));

import WelcomeDialog from '../../components/WelcomeDialog.svelte';

describe('WelcomeDialog', () => {
    beforeEach(async () => {
        locale.set('ja');
        await waitLocale();
    });

    afterEach(() => {
        cleanup();
    });

    const goToLastStep = async () => {
        await fireEvent.click(screen.getByRole('button', { name: '次へ' }));
        await fireEvent.click(screen.getByRole('button', { name: '次へ' }));
    };

    it('ステップを順に進めて戻れる', async () => {
        render(WelcomeDialog, { show: true, onClose: vi.fn() });

        expect(screen.getByRole('heading', { name: 'eHagaki と Nostr' })).toBeTruthy();
        expect(screen.getByRole('button', { name: '戻る' })).toHaveProperty('disabled', true);

        await fireEvent.click(screen.getByRole('button', { name: '次へ' }));
        expect(screen.getByRole('heading', { name: '主な機能' })).toBeTruthy();

        await fireEvent.click(screen.getByRole('button', { name: '次へ' }));
        expect(screen.getByRole('heading', { name: 'はじめかた' })).toBeTruthy();
        expect(screen.getByRole('button', { name: '次へ' })).toHaveProperty('disabled', true);

        await fireEvent.click(screen.getByRole('button', { name: '戻る' }));
        expect(screen.getByRole('heading', { name: '主な機能' })).toBeTruthy();
    });

    it('ステップの点から直接移動でき、現在のステップを示す', async () => {
        render(WelcomeDialog, { show: true, onClose: vi.fn() });

        const lastDot = screen.getByRole('button', { name: 'ステップ 3 / 3：はじめかた' });
        await fireEvent.click(lastDot);

        expect(screen.getByRole('heading', { name: 'はじめかた' })).toBeTruthy();
        expect(lastDot.getAttribute('aria-current')).toBe('step');
    });

    it('未ログインなら最後のステップからログインへ進める', async () => {
        const onClose = vi.fn();
        const onLogin = vi.fn();
        render(WelcomeDialog, { show: true, onClose, onLogin });

        await goToLastStep();
        await fireEvent.click(screen.getByRole('button', { name: 'ログイン方法を選ぶ' }));

        expect(onClose).toHaveBeenCalledTimes(1);
        expect(onLogin).toHaveBeenCalledTimes(1);
    });

    it('ログイン済みならログインの導線を出さない', async () => {
        render(WelcomeDialog, { show: true, onClose: vi.fn(), onLogin: vi.fn(), isAuthenticated: true });

        await goToLastStep();

        expect(screen.queryByRole('button', { name: 'ログイン方法を選ぶ' })).toBeNull();
    });

    it('「はじめる」はどのステップからでもダイアログを閉じる', async () => {
        const onClose = vi.fn();
        render(WelcomeDialog, { show: true, onClose });

        await fireEvent.click(screen.getByRole('button', { name: 'はじめる' }));

        expect(onClose).toHaveBeenCalled();
    });
});
