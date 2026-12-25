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

    function renderDialog(mode: 'password' | 'passkey' | 'secret-key', pubkeyHex: string, onUnlock = vi.fn().mockResolvedValue(undefined)) {
        const onUseAnotherMethod = vi.fn();
        render(UnlockDialog, {
            props: { show: true, pubkeyHex, displayName: 'Alice', mode, onClose: vi.fn(), onUnlock, onUseAnotherMethod },
        });
        const input = screen.getByLabelText(mode === 'password' ? 'パスワード' : '秘密鍵（nsec1...）') as HTMLInputElement;
        return { input, form: input.closest('form') as HTMLFormElement, onUnlock, onUseAnotherMethod };
    }

    it('is a page above the footer, closed from outside with requestClose instead of a close button', () => {
        const account = createAccount();
        const onClose = vi.fn();
        const view = render(UnlockDialog, {
            props: {
                show: true, pubkeyHex: account.pubkey, mode: 'password', onClose,
                onUnlock: vi.fn(), onUseAnotherMethod: vi.fn(),
            },
        });

        expect(document.body.querySelector('.unlock-dialog.dialog-above-footer.dialog-fit-content')).toBeTruthy();
        expect(document.body.querySelector('.panel-page-title')?.textContent).toBe('ロック解除');
        expect(screen.queryByRole('button', { name: '閉じる' })).toBeNull();
        expect(view.component.requestClose()).toBe(true);
        expect(onClose).toHaveBeenCalledTimes(1);
    });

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

    it.each([
        ['password', 'パスワードを表示', 'パスワードを消去'],
        ['secret-key', '秘密鍵を表示', '秘密鍵（nsec1...）を消去'],
    ] as const)('shows and clears what was typed: %s', async (mode, show, clear) => {
        const { input } = renderDialog(mode, createAccount().pubkey);
        expect(input.type).toBe('password');
        expect(screen.queryByRole('button', { name: clear })).toBeNull();
        setInputValue(input, 'typed');
        await fireEvent.click(screen.getByRole('button', { name: show }));
        expect(input.type).toBe('text');
        await fireEvent.click(screen.getByRole('button', { name: show }));
        expect(input.type).toBe('password');

        await fireEvent.click(await screen.findByRole('button', { name: clear }));
        expect(input.value).toBe('');
        expect(document.activeElement).toBe(input);
    });

    it('offers another login method', async () => {
        const { onUseAnotherMethod } = renderDialog('password', createAccount().pubkey);
        await fireEvent.click(screen.getByRole('button', { name: '別の方法でログイン' }));
        expect(onUseAnotherMethod).toHaveBeenCalled();
    });

    it('asks for the passkey on opening, quietly when refused, and again from the button', async () => {
        const account = createAccount();
        const onUnlockWithPasskey = vi.fn()
            .mockResolvedValueOnce('passkey_cancelled#get:NotAllowedError')
            .mockResolvedValueOnce('passkey_cancelled#get:NotAllowedError')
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

        // Opening asks once; a refusal without a click shows nothing.
        await vi.waitFor(() => expect(onUnlockWithPasskey).toHaveBeenCalledTimes(1));
        await vi.waitFor(() => expect(screen.getByRole('button', { name: 'パスキーで解除' }).hasAttribute('disabled')).toBe(false));
        expect(screen.queryByRole('alert')).toBeNull();
        // The password stays as the fallback.
        expect(screen.getByLabelText('パスワード')).toBeTruthy();

        // A refusal after a click is reported.
        await fireEvent.click(screen.getByRole('button', { name: 'パスキーで解除' }));
        expect(await screen.findByText(/パスキーの確認が取り消されました/)).toBeTruthy();

        await fireEvent.click(screen.getByRole('button', { name: 'パスキーで解除' }));
        expect(onUnlockWithPasskey).toHaveBeenCalledTimes(3);
    });

    it('asks for the passkey on opening only once the dialog can use it', async () => {
        const account = createAccount();
        const onUnlockWithPasskey = vi.fn().mockResolvedValue('passkey_cancelled');
        const props = {
            show: true,
            pubkeyHex: account.pubkey,
            mode: 'password' as const,
            onClose: vi.fn(),
            onUnlock: vi.fn(),
            onUseAnotherMethod: vi.fn(),
            passkeyAvailable: false,
            onUnlockWithPasskey,
        };
        const view = render(UnlockDialog, { props });
        await Promise.resolve();
        expect(onUnlockWithPasskey).not.toHaveBeenCalled();

        // Support is checked after opening; the passkey is asked for then.
        await view.rerender({ ...props, passkeyAvailable: true });
        await vi.waitFor(() => expect(onUnlockWithPasskey).toHaveBeenCalledTimes(1));
        await view.rerender({ ...props, passkeyAvailable: true, displayName: 'Alice' });
        expect(onUnlockWithPasskey).toHaveBeenCalledTimes(1);
    });

    it('falls back to the secret key for a key only a passkey protects', async () => {
        const account = createAccount();
        const onUnlock = vi.fn().mockResolvedValue(undefined);
        const onUnlockWithPasskey = vi.fn().mockResolvedValue('passkey_failed');
        render(UnlockDialog, {
            props: {
                show: true,
                pubkeyHex: account.pubkey,
                mode: 'passkey',
                onClose: vi.fn(),
                onUnlock,
                onUseAnotherMethod: vi.fn(),
                passkeyAvailable: true,
                onUnlockWithPasskey,
            },
        });
        expect(screen.getAllByText(/パスキーで保護されています。パスキーで解除するか/).length).toBeGreaterThan(0);

        await fireEvent.click(screen.getByRole('button', { name: 'パスキーで解除' }));
        expect(await screen.findByText('パスキーで解除できませんでした。秘密鍵を入力してください')).toBeTruthy();

        const input = screen.getByLabelText('秘密鍵（nsec1...）') as HTMLInputElement;
        expect(input.autocomplete).toBe('off');
        setInputValue(input, createAccount().nsec);
        await fireEvent.submit(input.closest('form')!);
        expect(await screen.findByText('このアカウントの秘密鍵ではありません')).toBeTruthy();
        expect(onUnlock).not.toHaveBeenCalled();

        setInputValue(input, account.nsec);
        await fireEvent.submit(input.closest('form')!);
        expect(onUnlock).toHaveBeenCalledWith(account.nsec);
    });

    it('asks only for the secret key when a passkey-only key cannot use the passkey here', () => {
        renderDialog('passkey', createAccount().pubkey);
        expect(screen.queryByRole('button', { name: 'パスキーで解除' })).toBeNull();
        expect(screen.getAllByText(/このブラウザではパスキーを使えません/).length).toBeGreaterThan(0);
    });

    it('hides the passkey button when the account has no passkey', () => {
        renderDialog('password', createAccount().pubkey);
        expect(screen.queryByRole('button', { name: 'パスキーで解除' })).toBeNull();
    });

    it('lists the other saved accounts and switches to the chosen one', async () => {
        const locked = createAccount();
        const plain = createAccount();
        const extension = createAccount();
        const onSwitchAccount = vi.fn();
        render(UnlockDialog, {
            props: {
                show: true,
                pubkeyHex: locked.pubkey,
                mode: 'secret-key',
                onClose: vi.fn(),
                onUnlock: vi.fn(),
                onUseAnotherMethod: vi.fn(),
                otherAccounts: [
                    { pubkeyHex: plain.pubkey, type: 'nsec', displayName: 'Bob', picture: '', keyStorage: 'encrypted' },
                    { pubkeyHex: extension.pubkey, type: 'nip07', displayName: '', picture: '', keyStorage: null },
                ],
                onSwitchAccount,
            },
        });

        expect(screen.getByRole('heading', { name: 'ほかのアカウントでログイン' })).toBeTruthy();
        expect(screen.getByRole('button', { name: '秘密鍵を表示' })).toBeTruthy();
        const bob = screen.getByRole('button', { name: /Bob/ });
        expect(bob.textContent).toContain('暗号化して保存');
        await fireEvent.click(bob);
        expect(onSwitchAccount).toHaveBeenCalledWith(plain.pubkey);
    });

    it('shows no account list without other accounts', () => {
        renderDialog('password', createAccount().pubkey);
        expect(screen.queryByRole('heading', { name: 'ほかのアカウントでログイン' })).toBeNull();
        expect(screen.getByRole('button', { name: 'パスワードを表示' })).toBeTruthy();
    });
});
