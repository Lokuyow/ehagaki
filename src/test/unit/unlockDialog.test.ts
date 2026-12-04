import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { generateSecretKey, getPublicKey, nip19 } from 'nostr-tools';
import '../../i18n';
import { locale, waitLocale } from 'svelte-i18n';

vi.mock('../../lib/hooks/useDialogHistory.svelte', () => ({
    useDialogHistory: vi.fn(),
}));

import UnlockDialog from '../../components/UnlockDialog.svelte';

function createAccount() {
    const secretKey = generateSecretKey();
    return { nsec: nip19.nsecEncode(secretKey), pubkey: getPublicKey(secretKey) };
}

function setInputValue(input: HTMLInputElement, value: string) {
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
}

describe('UnlockDialog', () => {
    beforeEach(async () => {
        locale.set('ja');
        await waitLocale();
    });

    afterEach(() => cleanup());

    function renderDialog(mode: 'password' | 'secret-key', pubkeyHex: string, onUnlock = vi.fn().mockResolvedValue(undefined)) {
        const onUseAnotherMethod = vi.fn();
        render(UnlockDialog, {
            props: { show: true, pubkeyHex, displayName: 'Alice', mode, onClose: vi.fn(), onUnlock, onUseAnotherMethod },
        });
        const input = screen.getByLabelText(mode === 'password' ? 'パスワード' : '秘密鍵（nsec1...）') as HTMLInputElement;
        return { input, form: input.closest('form') as HTMLFormElement, onUnlock, onUseAnotherMethod };
    }

    it('passes the password as typed and shows a wrong password', async () => {
        const account = createAccount();
        const { input, form, onUnlock } = renderDialog('password', account.pubkey, vi.fn().mockResolvedValue('wrong_password'));
        expect(screen.getByText('Alice')).toBeTruthy();
        expect(input.autocomplete).toBe('current-password');

        setInputValue(input, ' pass word ');
        await fireEvent.submit(form);

        expect(onUnlock).toHaveBeenCalledWith(' pass word ');
        expect(await screen.findByText('パスワードが違います')).toBeTruthy();
    });

    it('accepts only the account\'s own secret key', async () => {
        const account = createAccount();
        const { input, form, onUnlock } = renderDialog('secret-key', account.pubkey);

        setInputValue(input, createAccount().nsec);
        await fireEvent.submit(form);
        expect(await screen.findByText('このアカウントの秘密鍵ではありません')).toBeTruthy();
        expect(onUnlock).not.toHaveBeenCalled();

        setInputValue(input, ` ${account.nsec} `);
        await fireEvent.submit(form);
        expect(onUnlock).toHaveBeenCalledWith(account.nsec);
    });

    it('offers another login method', async () => {
        const { onUseAnotherMethod } = renderDialog('password', createAccount().pubkey);
        await fireEvent.click(screen.getByRole('button', { name: '別の方法でログイン' }));
        expect(onUseAnotherMethod).toHaveBeenCalled();
    });

    it('unlocks with the passkey only when it is offered', async () => {
        const account = createAccount();
        const onUnlockWithPasskey = vi.fn()
            .mockResolvedValueOnce('passkey_cancelled')
            .mockResolvedValueOnce(undefined);
        render(UnlockDialog, {
            props: {
                show: true,
                pubkeyHex: account.pubkey,
                mode: 'password',
                onClose: vi.fn(),
                onUnlock: vi.fn(),
                onUseAnotherMethod: vi.fn(),
                passkeyAvailable: true,
                onUnlockWithPasskey,
            },
        });

        await fireEvent.click(screen.getByRole('button', { name: 'パスキーで解除' }));
        expect(await screen.findByText('パスキーの確認が取り消されました')).toBeTruthy();
        // The password stays as the fallback.
        expect(screen.getByLabelText('パスワード')).toBeTruthy();

        await fireEvent.click(screen.getByRole('button', { name: 'パスキーで解除' }));
        expect(onUnlockWithPasskey).toHaveBeenCalledTimes(2);
    });

    it('hides the passkey button when the account has no passkey', () => {
        renderDialog('password', createAccount().pubkey);
        expect(screen.queryByRole('button', { name: 'パスキーで解除' })).toBeNull();
    });
});
