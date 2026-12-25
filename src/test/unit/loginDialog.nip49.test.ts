import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import '../../i18n';
import { tick } from 'svelte';
import { locale, waitLocale } from 'svelte-i18n';

vi.mock('../../lib/hooks/useDialogHistory.svelte', () => ({
    useDialogHistory: vi.fn(),
}));

vi.mock('keytten-core/nip46Service', () => ({
    BUNKER_REGEX: /^bunker:\/\/.+$/,
}));

vi.mock('../../lib/utils/clipboardUtils', () => ({
    tryCopyToClipboard: vi.fn().mockResolvedValue(true),
}));

vi.mock('../../lib/keyManager.svelte', async () => {
    const actual = await vi.importActual<typeof import('../../lib/keyManager.svelte')>('../../lib/keyManager.svelte');
    return actual;
});

vi.mock('../../lib/keyManager.svelte.ts', async () => {
    const actual = await vi.importActual<typeof import('../../lib/keyManager.svelte')>('../../lib/keyManager.svelte');
    return actual;
});

import LoginDialog from '../../components/LoginDialog.svelte';
import { generateSecretKey } from 'nostr-tools';
import { encrypt } from 'nostr-tools/nip49';
import { DEFAULT_NIP46_CONNECTION_RELAY_CANDIDATES } from '../../lib/nip46ConnectUiUtils';
import { fillLikePasswordManager } from '../passwordManagerFill';

describe('LoginDialog: secret-key storage', () => {
    const validSecret = 'nsec1qy352euf40x77qfrg4ncn27dauqjx3t83x4ummcpydzk0zdtehhs80zqrl';

    const setInputValue = (input: HTMLInputElement, value: string) => {
        input.value = value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
    };

    const defaultProps = {
        show: true,
        secretKey: '',
        onClose: vi.fn(),
        onSave: vi.fn(),
        onParentClientLogin: vi.fn().mockResolvedValue(undefined),
        onNip07Login: vi.fn(),
        onNip46Login: vi.fn().mockResolvedValue(undefined),
        onNostrConnectStart: undefined,
        onNostrConnectCancel: undefined,
        isParentClientAvailable: true,
        isLoadingParentClient: false,
        isNip07ExtensionAvailable: true,
        isLoadingNip07: false,
        isLoadingNip46: false,
        isPreparingNip46NostrConnect: false,
        isWaitingNip46NostrConnect: false,
        isHandshakeStartedNip46NostrConnect: false,
        nip46NostrConnectUri: null,
        nip46NostrConnectErrorMessage: '',
        initialNostrConnectRelayCandidates: [...DEFAULT_NIP46_CONNECTION_RELAY_CANDIDATES],
        isAddAccountMode: false,
        localNsecAuthEnabled: true,
    };

    beforeEach(async () => {
        vi.clearAllMocks();
        locale.set('ja');
        await waitLocale();
    });

    afterEach(() => {
        cleanup();
        vi.useRealTimers();
        Object.defineProperty(document, 'visibilityState', {
            configurable: true,
            value: 'visible',
        });
        vi.unstubAllGlobals();
    });

    const placeholder = 'nsec1... / ncryptsec1...';

    function renderDialog(onSave = vi.fn().mockResolvedValue(undefined)) {
        render(LoginDialog, { props: { ...defaultProps, onSave } });
        const secretInput = screen.getByPlaceholderText(placeholder) as HTMLInputElement;
        const form = secretInput.closest('form') as HTMLFormElement;
        return { onSave, secretInput, form };
    }

    it('saves an nsec without encryption by default', async () => {
        const { onSave, secretInput, form } = renderDialog();
        setInputValue(secretInput, validSecret);

        const plain = await screen.findByRole('radio', { name: '暗号化せずに保存' }) as HTMLInputElement;
        expect(plain.checked).toBe(true);
        expect(screen.queryByPlaceholderText('パスワード')).toBeNull();
        await fireEvent.submit(form);

        expect(onSave).toHaveBeenCalledWith({ storage: 'plain', password: undefined });
    });

    it('asks for a confirmed password of at least 8 characters before encrypting', async () => {
        const { onSave, secretInput, form } = renderDialog();
        setInputValue(secretInput, validSecret);
        await fireEvent.click(await screen.findByRole('radio', { name: 'パスワードで暗号化して保存' }));
        expect(screen.getByText(/再読み込みのたびにパスワードが必要です/)).toBeTruthy();

        const password = screen.getByPlaceholderText('パスワード') as HTMLInputElement;
        const confirm = screen.getByPlaceholderText('パスワード（確認）') as HTMLInputElement;
        expect(password.autocomplete).toBe('new-password');

        setInputValue(password, 'short');
        setInputValue(confirm, 'short');
        await fireEvent.submit(form);
        expect(password.validationMessage).toBe('パスワードは8文字以上にしてください');

        setInputValue(password, 'correct horse');
        setInputValue(confirm, 'correct horsf');
        await fireEvent.submit(form);
        expect(confirm.validationMessage).toBe('パスワードが一致しません');
        expect(onSave).not.toHaveBeenCalled();

        setInputValue(confirm, 'correct horse');
        await fireEvent.submit(form);
        expect(onSave).toHaveBeenCalledWith({ storage: 'encrypted', password: 'correct horse' });
    });

    it('keeps the key when a password manager fills a new password into every password field', async () => {
        const { onSave, secretInput, form } = renderDialog();
        setInputValue(secretInput, validSecret);
        await fireEvent.click(await screen.findByRole('radio', { name: 'パスワードで暗号化して保存' }));
        const fields = [...form.querySelectorAll<HTMLInputElement>('input[type=password]')];
        expect(fields).toHaveLength(3);
        for (const field of fields) fillLikePasswordManager(field, 'Xk7#pV2!mQ9$tL4z');
        await tick();

        expect(secretInput.value).toBe(validSecret);
        expect(secretInput.type).toBe('password');
        expect(document.documentElement.outerHTML).not.toContain(validSecret);
        // The password fields stay only while the field holds a key.
        expect(screen.getByPlaceholderText('パスワード（確認）')).toBeTruthy();
        await fireEvent.submit(form);
        expect(onSave).toHaveBeenCalledWith({ storage: 'encrypted', password: 'Xk7#pV2!mQ9$tL4z' });
    });

    describe('the buttons in the fields', () => {
        const button = (name: string) => screen.queryByRole('button', { name });

        async function openEncrypted() {
            const view = render(LoginDialog, { props: defaultProps });
            const secretInput = screen.getByPlaceholderText(placeholder) as HTMLInputElement;
            setInputValue(secretInput, validSecret);
            await fireEvent.click(await screen.findByRole('radio', { name: 'パスワードで暗号化して保存' }));
            const password = screen.getByPlaceholderText('パスワード') as HTMLInputElement;
            const confirm = screen.getByPlaceholderText('パスワード（確認）') as HTMLInputElement;
            return { view, fields: [secretInput, password, confirm] };
        }

        it('show the key and the passwords apart from each other', async () => {
            const { fields } = await openEncrypted();
            const types = () => fields.map((field) => field.type);
            expect(types()).toEqual(['password', 'password', 'password']);
            expect(screen.queryByRole('checkbox')).toBeNull();

            const [showPassword, showConfirm] = screen.getAllByRole('button', { name: 'パスワードを表示' });
            await fireEvent.click(showPassword);
            expect(types()).toEqual(['password', 'text', 'text']);
            expect(showConfirm.getAttribute('aria-pressed')).toBe('true');
            await fireEvent.click(showConfirm);
            await fireEvent.click(button('秘密鍵を表示')!);
            expect(types()).toEqual(['text', 'password', 'password']);
            // The browser neither checks nor corrects a shown key or password.
            for (const field of fields) {
                expect(field.getAttribute('spellcheck')).toBe('false');
                expect(field.getAttribute('autocorrect')).toBe('off');
            }
        });

        it('hide the key and the passwords again once the dialog closes', async () => {
            const { view, fields } = await openEncrypted();
            await fireEvent.click(button('秘密鍵を表示')!);
            await fireEvent.click(screen.getAllByRole('button', { name: 'パスワードを表示' })[0]);
            await view.rerender({ show: false });
            // The panel may still be moving out.
            for (const field of fields.filter((input) => input.isConnected)) expect(field.type).toBe('password');
            await view.rerender({ show: true });
            const secretInput = await screen.findByPlaceholderText(placeholder) as HTMLInputElement;
            await waitFor(() => expect(button('秘密鍵を表示')?.getAttribute('aria-pressed')).toBe('false'));
            expect(secretInput.type).toBe('password');
        });

        it('clear only their own password, and give the focus back', async () => {
            const { fields } = await openEncrypted();
            const [secretInput, password, confirm] = fields;
            expect(button('パスワードを消去')).toBeNull();
            setInputValue(password, 'correct horse');
            setInputValue(confirm, 'correct horse');
            await tick();

            await fireEvent.click(button('パスワード（確認）を消去')!);
            expect(fields.map((field) => field.value)).toEqual([validSecret, 'correct horse', '']);
            expect(document.activeElement).toBe(confirm);
            await fireEvent.click(button('パスワードを消去')!);
            expect(fields.map((field) => field.value)).toEqual([validSecret, '', '']);
            expect(document.activeElement).toBe(password);
            expect(button('パスワードを消去')).toBeNull();
            expect(secretInput.type).toBe('password');
        });
    });

    it('keeps a key filled into every password field out of the password fields', async () => {
        const { onSave, secretInput, form } = renderDialog();
        fillLikePasswordManager(secretInput, validSecret);
        await fireEvent.click(await screen.findByRole('radio', { name: 'パスワードで暗号化して保存' }));
        const password = screen.getByPlaceholderText('パスワード') as HTMLInputElement;
        const confirm = screen.getByPlaceholderText('パスワード（確認）') as HTMLInputElement;
        for (const field of [secretInput, password, confirm]) fillLikePasswordManager(field, validSecret);
        await tick();
        expect([secretInput, password, confirm].map((field) => field.value)).toEqual([validSecret, '', '']);
        await fireEvent.submit(form);
        expect(password.validationMessage).toBe('パスワードを入力してください');
        expect(onSave).not.toHaveBeenCalled();
    });

    it('fills an ncryptsec only into the key field, and its saved password as before', async () => {
        const ncryptsec = encrypt(generateSecretKey(), 'correct horse', 4, 0x00);
        const { onSave, secretInput, form } = renderDialog();
        fillLikePasswordManager(secretInput, ncryptsec);
        const password = await screen.findByPlaceholderText('パスワード') as HTMLInputElement;
        fillLikePasswordManager(password, ncryptsec);
        await tick();
        expect(password.value).toBe('');

        fillLikePasswordManager(password, 'correct horse');
        await fireEvent.submit(form);
        expect(onSave).toHaveBeenCalledWith({ storage: 'encrypted', password: 'correct horse' });
    });

    it('does not bring a cleared key back, and takes a key filled in by a password manager', async () => {
        const { secretInput } = renderDialog();
        setInputValue(secretInput, validSecret);
        await fireEvent.click(await screen.findByRole('button', { name: '入力内容を消去' }));
        fillLikePasswordManager(secretInput, 'Xk7#pV2!mQ9$tL4z');
        await tick();
        expect(secretInput.value).toBe('');

        fillLikePasswordManager(secretInput, validSecret);
        await tick();
        expect(secretInput.value).toBe(validSecret);
        expect(await screen.findByRole('radio', { name: 'パスワードで暗号化して保存' })).toBeTruthy();
    });

    it('accepts an ncryptsec with its password and keeps it encrypted by default', async () => {
        const ncryptsec = encrypt(generateSecretKey(), 'correct horse', 4, 0x00);
        const { onSave, secretInput, form } = renderDialog();
        setInputValue(secretInput, ncryptsec);

        expect((await screen.findByRole('radio', { name: '暗号化したまま保存' }) as HTMLInputElement).checked).toBe(true);
        expect(screen.queryByRole('radio', { name: '暗号化せずに保存' })).toBeNull();
        expect(screen.queryByPlaceholderText('パスワード（確認）')).toBeNull();
        const password = screen.getByPlaceholderText('パスワード') as HTMLInputElement;
        expect(password.autocomplete).toBe('current-password');

        await fireEvent.submit(form);
        expect(password.validationMessage).toBe('パスワードを入力してください');

        setInputValue(password, 'correct horse');
        await fireEvent.click(screen.getByRole('radio', { name: 'この端末に保存しない' }));
        await fireEvent.submit(form);
        expect(onSave).toHaveBeenCalledWith({ storage: 'none', password: 'correct horse' });
    });

    it('rejects a malformed ncryptsec and shows a wrong password', async () => {
        const ncryptsec = encrypt(generateSecretKey(), 'correct horse', 4, 0x00);
        const { onSave, secretInput, form } = renderDialog(vi.fn().mockResolvedValue('wrong_password'));
        setInputValue(secretInput, `${ncryptsec.slice(0, -1)}${ncryptsec.endsWith('q') ? 'p' : 'q'}`);
        await fireEvent.submit(form);
        expect(secretInput.validationMessage).toBe('ncryptsec の形式が正しくありません');
        expect(onSave).not.toHaveBeenCalled();

        setInputValue(secretInput, ncryptsec);
        setInputValue(await screen.findByPlaceholderText('パスワード') as HTMLInputElement, 'not it');
        await fireEvent.submit(form);
        expect(await screen.findByText('パスワードが違います')).toBeTruthy();
    });

    it('never keeps an ncryptsec typed where only public keys are accepted', async () => {
        render(LoginDialog, {
            props: { ...defaultProps, localNsecAuthEnabled: false, publicKeyAuthEnabled: true },
        });
        const input = screen.getByPlaceholderText('npub1... / nprofile1...') as HTMLInputElement;
        setInputValue(input, encrypt(generateSecretKey(), 'correct horse', 4, 0x00));

        await waitFor(() => expect(input.value).toBe(''));
        expect(screen.queryByRole('radio')).toBeNull();
    });
});
