import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { readable } from 'svelte/store';
import { afterEach, expect, it, vi } from 'vitest';

vi.mock('svelte-i18n', () => ({
    _: readable((key: string) => key),
}));

import PollMenuFocusHarness from './fixtures/PollMenuFocusHarness.svelte';

afterEach(() => {
    cleanup();
    document.body.replaceChildren();
});

it('その他メニューから開いたアンケートを閉じると、その他ボタンへフォーカスを戻す', async () => {
    render(PollMenuFocusHarness);
    const moreButton = screen.getByRole('button', { name: 'keyboardButtonBar.more_menu' });
    moreButton.focus();
    moreButton.click();
    await tick();
    const item = screen.getByRole('menuitem', { name: 'keyboardButtonBar.poll' });
    item.focus();
    item.click();
    await screen.findByTestId('poll-dialog');
    await vi.waitFor(() =>
        expect(screen.getByRole('dialog').contains(document.activeElement)).toBe(true));

    await fireEvent.keyDown(document, { key: 'Escape' });

    await vi.waitFor(() => expect(screen.queryByTestId('poll-dialog')).toBeNull());
    await vi.waitFor(() => expect(document.activeElement).toBe(moreButton));
    expect(screen.queryByText('keyboardButtonBar.more_menu_tooltip')).toBeNull();
});
