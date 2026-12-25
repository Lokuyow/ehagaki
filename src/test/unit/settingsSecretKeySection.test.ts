import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { tick } from 'svelte';
import '../../i18n';
import { locale, waitLocale } from 'svelte-i18n';
import SettingsSecretKeySection from '../../components/settings/SettingsSecretKeySection.svelte';
import type { SettingsSecretKeyStorage } from '../../lib/types';
import type { SecretKeyStatus } from '../../lib/appSecretKeyUnlockController';
import { fillLikePasswordManager } from '../passwordManagerFill';

const PUBKEY = 'ab'.repeat(32);

function setInputValue(input: HTMLInputElement, value: string) {
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
}

const EXPORTED = 'ncryptsec1exported';

function renderSection(
    initial: SecretKeyStatus,
    change: SettingsSecretKeyStorage['change'] = vi.fn(async () => undefined),
    exportNcryptsec: SettingsSecretKeyStorage['exportNcryptsec'] = vi.fn(async () => ({ ncryptsec: EXPORTED })),
) {
    let status = initial;
    const secretKeyStorage: SettingsSecretKeyStorage = {
        getStatus: vi.fn(() => status),
        change: vi.fn(async (pubkeyHex, options) => {
            const error = await change(pubkeyHex, options);
            if (!error && status) status = { ...status, storage: options.storage };
            return error;
        }),
        exportNcryptsec,
    };
    const view = render(SettingsSecretKeySection, { props: { pubkeyHex: PUBKEY, secretKeyStorage } });
    return { ...view, secretKeyStorage };
}

const action = (name: string) => screen.getByRole('button', { name });
const submit = (container: HTMLElement) =>
    fireEvent.submit(container.querySelector('.secret-key-storage-form') as HTMLFormElement);

describe('SettingsSecretKeySection', () => {
    beforeEach(async () => {
        locale.set('ja');
        await waitLocale();
    });

    afterEach(() => cleanup());

    it('renders nothing for an account that is not an nsec account', () => {
        const { container } = renderSection(null);
        expect(container.querySelector('.secret-key-storage-section')).toBeNull();
    });

    it('offers the actions that fit how the key is saved', () => {
        renderSection({ storage: 'encrypted', available: true });
        expect(screen.getByText('この端末にパスワードで暗号化して保存しています')).toBeTruthy();
        expect(action('パスワードを変更する')).toBeTruthy();
        expect(action('保護を外す')).toBeTruthy();
        expect(action('この端末に保存しない')).toBeTruthy();
        expect(screen.queryByRole('button', { name: 'パスワードで保護する' })).toBeNull();
    });

    describe('action order', () => {
        function renderOrdered(status: SecretKeyStatus, passkey?: { supported: boolean; registered: boolean }) {
            const secretKeyStorage: SettingsSecretKeyStorage = {
                getStatus: vi.fn(() => status),
                change: vi.fn(async () => undefined),
                exportNcryptsec: vi.fn(async () => ({ ncryptsec: EXPORTED })),
                ...(passkey ? {
                    passkey: {
                        isSupported: vi.fn(async () => passkey.supported),
                        has: vi.fn(() => passkey.registered),
                        enable: vi.fn(async () => undefined),
                        disable: vi.fn(() => undefined),
                    },
                } : {}),
            };
            return render(SettingsSecretKeySection, { props: { pubkeyHex: PUBKEY, secretKeyStorage } });
        }

        const labels = async (container: HTMLElement) => {
            await screen.findByRole('button', { name: 'ncryptsec を書き出す' });
            return [...container.querySelectorAll('.secret-key-action-label')].map((el) => el.textContent);
        };

        it.each([
            ['encrypted', undefined, ['パスワードを変更する', '保護を外す', 'この端末に保存しない']],
            ['encrypted', { supported: true, registered: false }, [
                'パスワードを変更する',
                'パスキーで解除できるようにする',
                'パスワードをやめてパスキーだけにする',
                '保護を外す',
                'この端末に保存しない',
            ]],
            ['encrypted', { supported: true, registered: true }, [
                'パスワードを変更する',
                'パスワードをやめてパスキーだけにする',
                'パスキーでの解除をやめる',
                '保護を外す',
                'この端末に保存しない',
            ]],
            ['plain', { supported: true, registered: false }, ['パスワードで保護する', 'パスキーで保護する', 'この端末に保存しない']],
            ['none', { supported: true, registered: false }, ['パスワードで保護する', 'パスキーで保護する', '暗号化せずに保存する']],
            ['passkey', { supported: true, registered: true }, ['パスワードでも解除できるようにする', '保護を外す', 'この端末に保存しない']],
        ] as const)('lists %s (%o) from stronger protection to removing the key', async (storage, passkey, expected) => {
            const { container } = renderOrdered({ storage, available: true }, passkey);
            expect(await labels(container)).toEqual([...expected, 'ncryptsec を書き出す']);
        });

        it('waits for the passkey check so rows never move under an open form', async () => {
            let answer!: (supported: boolean) => void;
            const secretKeyStorage: SettingsSecretKeyStorage = {
                getStatus: vi.fn(() => ({ storage: 'encrypted' as const, available: true })),
                change: vi.fn(async () => undefined),
                exportNcryptsec: vi.fn(async () => ({ ncryptsec: EXPORTED })),
                passkey: {
                    isSupported: vi.fn(() => new Promise<boolean>((resolve) => { answer = resolve; })),
                    has: vi.fn(() => false),
                    enable: vi.fn(async () => undefined),
                    disable: vi.fn(() => undefined),
                },
            };
            const { container } = render(SettingsSecretKeySection, { props: { pubkeyHex: PUBKEY, secretKeyStorage } });
            expect(container.querySelector('.secret-key-action')).toBeNull();

            answer(true);
            expect(await screen.findByRole('button', { name: 'パスキーで解除できるようにする' })).toBeTruthy();
        });

        it('shows the rows without the passkey ones when the check does not answer, and ignores a late answer', async () => {
            vi.useFakeTimers();
            try {
                let answer!: (supported: boolean) => void;
                const secretKeyStorage: SettingsSecretKeyStorage = {
                    getStatus: vi.fn(() => ({ storage: 'encrypted' as const, available: true })),
                    change: vi.fn(async () => undefined),
                    exportNcryptsec: vi.fn(async () => ({ ncryptsec: EXPORTED })),
                    passkey: {
                        isSupported: vi.fn(() => new Promise<boolean>((resolve) => { answer = resolve; })),
                        has: vi.fn(() => false),
                        enable: vi.fn(async () => undefined),
                        disable: vi.fn(() => undefined),
                    },
                };
                const { container } = render(SettingsSecretKeySection, { props: { pubkeyHex: PUBKEY, secretKeyStorage } });
                await vi.advanceTimersByTimeAsync(1500);
                const before = [...container.querySelectorAll('.secret-key-action-label')].map((el) => el.textContent);
                expect(before).toEqual(['パスワードを変更する', '保護を外す', 'この端末に保存しない', 'ncryptsec を書き出す']);

                answer(true);
                await vi.advanceTimersByTimeAsync(0);
                expect([...container.querySelectorAll('.secret-key-action-label')].map((el) => el.textContent)).toEqual(before);
            } finally {
                vi.useRealTimers();
            }
        });
    });

    describe('focus', () => {
        it('returns focus to the row when the form is cancelled', async () => {
            renderSection({ storage: 'encrypted', available: true });
            await fireEvent.click(action('保護を外す'));
            await fireEvent.click(action('キャンセル'));
            await waitFor(() => expect(document.activeElement).toBe(action('保護を外す')));
        });

        it('moves focus to the message after a change', async () => {
            const { container } = renderSection({ storage: 'plain', available: true });
            await fireEvent.click(action('この端末に保存しない'));
            await submit(container);
            const message = await screen.findByRole('status');
            await waitFor(() => expect(document.activeElement).toBe(message));
        });

        it('moves focus to the exported ncryptsec, and back to its row when closed', async () => {
            const { container } = renderSection({ storage: 'plain', available: true });
            await fireEvent.click(action('ncryptsec を書き出す'));
            setInputValue(container.querySelector('#secretKeyNewPassword') as HTMLInputElement, 'new password');
            setInputValue(container.querySelector('#secretKeyNewPasswordConfirm') as HTMLInputElement, 'new password');
            await submit(container);
            const result = await screen.findByRole('group', { name: '書き出した ncryptsec' });
            await waitFor(() => expect(document.activeElement).toBe(result));

            await fireEvent.click(action('閉じる'));
            await waitFor(() => expect(document.activeElement).toBe(action('ncryptsec を書き出す')));
        });
    });

    it('checks the new password before encrypting and then shows the new status', async () => {
        const { container, secretKeyStorage } = renderSection({ storage: 'plain', available: true });
        await fireEvent.click(action('パスワードで保護する'));

        const password = container.querySelector('#secretKeyNewPassword') as HTMLInputElement;
        const confirm = container.querySelector('#secretKeyNewPasswordConfirm') as HTMLInputElement;
        expect(password.autocomplete).toBe('new-password');
        expect(container.querySelector('#secretKeyCurrentPassword')).toBeNull();

        setInputValue(password, 'short');
        await submit(container);
        expect(await screen.findByRole('alert')).toHaveProperty('textContent', 'パスワードは8文字以上にしてください');

        setInputValue(password, 'correct horse');
        setInputValue(confirm, 'correct horsE');
        await submit(container);
        expect((await screen.findByRole('alert')).textContent).toBe('パスワードが一致しません');
        expect(secretKeyStorage.change).not.toHaveBeenCalled();

        setInputValue(confirm, 'correct horse');
        await submit(container);
        expect(secretKeyStorage.change).toHaveBeenCalledWith(PUBKEY, { storage: 'encrypted', password: 'correct horse' });
        expect(await screen.findByRole('status')).toHaveProperty('textContent', expect.stringContaining('保存方式を変更しました'));
        expect(screen.getByText('この端末にパスワードで暗号化して保存しています')).toBeTruthy();
        expect(container.querySelector('#secretKeyNewPassword')).toBeNull();
    });

    it('asks for the current password to remove the protection and reports a wrong one', async () => {
        const change = vi.fn<SettingsSecretKeyStorage['change']>(async () => 'wrong_password');
        const { container, secretKeyStorage } = renderSection({ storage: 'encrypted', available: true }, change);
        await fireEvent.click(action('保護を外す'));

        const current = container.querySelector('#secretKeyCurrentPassword') as HTMLInputElement;
        expect(current.autocomplete).toBe('current-password');
        expect(container.querySelector('#secretKeyNewPassword')).toBeNull();

        await submit(container);
        expect((await screen.findByRole('alert')).textContent).toBe('パスワードを入力してください');

        setInputValue(current, 'old password');
        await submit(container);
        expect(secretKeyStorage.change).toHaveBeenCalledWith(PUBKEY, { storage: 'plain', currentPassword: 'old password' });
        expect((await screen.findByRole('alert')).textContent).toBe('パスワードが違います');
        expect(screen.getByText('この端末にパスワードで暗号化して保存しています')).toBeTruthy();
    });

    it('changes the password with the current and the new one', async () => {
        const { container, secretKeyStorage } = renderSection({ storage: 'encrypted', available: true });
        await fireEvent.click(action('パスワードを変更する'));
        setInputValue(container.querySelector('#secretKeyCurrentPassword') as HTMLInputElement, 'old password');
        setInputValue(container.querySelector('#secretKeyNewPassword') as HTMLInputElement, 'new password');
        setInputValue(container.querySelector('#secretKeyNewPasswordConfirm') as HTMLInputElement, 'new password');
        await submit(container);

        expect(secretKeyStorage.change).toHaveBeenCalledWith(PUBKEY, {
            storage: 'encrypted',
            password: 'new password',
            currentPassword: 'old password',
        });
    });

    it('removes the saved key after a warning, and can save it again', async () => {
        const { container, secretKeyStorage } = renderSection({ storage: 'plain', available: true });
        await fireEvent.click(action('この端末に保存しない'));
        expect(screen.getByText(/nsec を控えていることを確かめてください/)).toBeTruthy();
        await submit(container);

        expect(secretKeyStorage.change).toHaveBeenCalledWith(PUBKEY, { storage: 'none' });
        expect(await screen.findByText(/この端末に保存していません/)).toBeTruthy();
        expect(action('暗号化せずに保存する')).toBeTruthy();
        expect(action('パスワードで保護する')).toBeTruthy();
    });

    it('asks for the nsec again to save a key that is not saved', async () => {
        const { container, secretKeyStorage } = renderSection(
            { storage: 'none', available: true },
            vi.fn<SettingsSecretKeyStorage['change']>(async () => 'identity_mismatch'),
        );
        await fireEvent.click(action('暗号化せずに保存する'));
        const nsec = container.querySelector('#secretKeyNsec') as HTMLInputElement;
        expect(nsec.type).toBe('password');
        expect(nsec.autocomplete).toBe('off');
        expect(action('秘密鍵を表示')).toBeTruthy();

        await submit(container);
        expect((await screen.findByRole('alert')).textContent).toBe('秘密鍵を入力してください');
        expect(secretKeyStorage.change).not.toHaveBeenCalled();

        setInputValue(nsec, ' nsec1typed ');
        await submit(container);
        expect(secretKeyStorage.change).toHaveBeenCalledWith(PUBKEY, { storage: 'plain', secretKey: 'nsec1typed' });
        expect((await screen.findByRole('alert')).textContent).toBe('このアカウントの秘密鍵ではありません');
    });

    it('keeps the nsec typed again when a password manager fills every password field', async () => {
        const { container, secretKeyStorage } = renderSection({ storage: 'none', available: true });
        await fireEvent.click(action('パスワードで保護する'));
        const nsec = container.querySelector('#secretKeyNsec') as HTMLInputElement;
        setInputValue(nsec, 'nsec1typed');
        const fields = [...container.querySelectorAll<HTMLInputElement>('input[type=password]')];
        expect(fields).toHaveLength(3);
        for (const field of fields) fillLikePasswordManager(field, 'Xk7#pV2!mQ9$tL4z');

        expect(nsec.value).toBe('nsec1typed');
        await submit(container);
        expect(secretKeyStorage.change).toHaveBeenCalledWith(PUBKEY, {
            storage: 'encrypted',
            password: 'Xk7#pV2!mQ9$tL4z',
            secretKey: 'nsec1typed',
        });
    });

    it('shows and clears the nsec and the passwords apart from each other', async () => {
        const { container } = renderSection({ storage: 'none', available: true });
        await fireEvent.click(action('パスワードで保護する'));
        const fields = ['secretKeyNsec', 'secretKeyNewPassword', 'secretKeyNewPasswordConfirm']
            .map((id) => container.querySelector(`#${id}`) as HTMLInputElement);
        const types = () => fields.map((field) => field.type);
        expect(screen.getByLabelText('新しいパスワード')).toBe(fields[1]);

        await fireEvent.click(screen.getAllByRole('button', { name: 'パスワードを表示' })[0]);
        expect(types()).toEqual(['password', 'text', 'text']);
        await fireEvent.click(action('秘密鍵を表示'));
        expect(types()).toEqual(['text', 'text', 'text']);

        setInputValue(fields[0], 'nsec1typed');
        for (const field of fields.slice(1)) setInputValue(field, 'correct horse');
        await tick();
        await fireEvent.click(action('新しいパスワードを消去'));
        expect(fields.map((field) => field.value)).toEqual(['nsec1typed', '', 'correct horse']);
        expect(document.activeElement).toBe(fields[1]);

        // Another form starts hidden and empty.
        await fireEvent.click(action('キャンセル'));
        await fireEvent.click(action('暗号化せずに保存する'));
        const nsec = container.querySelector('#secretKeyNsec') as HTMLInputElement;
        expect([nsec.type, nsec.value]).toEqual(['password', '']);
    });

    it('fills a saved nsec only into the nsec field', async () => {
        const { container, secretKeyStorage } = renderSection({ storage: 'none', available: true });
        await fireEvent.click(action('パスワードで保護する'));
        const fields = [...container.querySelectorAll<HTMLInputElement>('input[type=password]')];
        for (const field of fields) fillLikePasswordManager(field, 'nsec1saved');
        await tick();
        expect(fields.map((field) => field.value)).toEqual(['nsec1saved', '', '']);
        await submit(container);
        expect((await screen.findByRole('alert')).textContent).toBe('パスワードを入力してください');
        expect(secretKeyStorage.change).not.toHaveBeenCalled();
    });

    describe('the current password with a password manager', () => {
        const GENERATED = ['Xk7#pV2!mQ9$tL4z', 'b8$RfW1&nZ6*yC3q'];

        async function openChangePassword() {
            const { container, secretKeyStorage } = renderSection({ storage: 'encrypted', available: true });
            await fireEvent.click(action('パスワードを変更する'));
            const field = (id: string) => container.querySelector(`#${id}`) as HTMLInputElement;
            return {
                container,
                secretKeyStorage,
                current: field('secretKeyCurrentPassword'),
                next: field('secretKeyNewPassword'),
                confirm: field('secretKeyNewPasswordConfirm'),
            };
        }

        it.each([
            ['typed', setInputValue],
            ['filled in from the password manager', fillLikePasswordManager],
        ])('stays when it was %s and new passwords are generated', async (_, enter) => {
            const { container, secretKeyStorage, current, next, confirm } = await openChangePassword();
            enter(current, 'old password');
            for (const generated of GENERATED) {
                for (const input of [current, next, confirm]) {
                    fillLikePasswordManager(input, generated);
                    await tick();
                }
                expect([current, next, confirm].map((input) => input.value)).toEqual(['old password', generated, generated]);
            }
            await submit(container);
            expect(secretKeyStorage.change).toHaveBeenCalledWith(PUBKEY, {
                storage: 'encrypted',
                password: GENERATED[1],
                currentPassword: 'old password',
            });
        });

        it('stays when the new-password fields are filled first', async () => {
            const { current, next, confirm } = await openChangePassword();
            setInputValue(current, 'old password');
            for (const input of [next, confirm, current]) fillLikePasswordManager(input, GENERATED[0]);
            await tick();
            expect(current.value).toBe('old password');
        });

        it('stays when a saved nsec is filled into every field, which the new-password fields refuse', async () => {
            const { current, next, confirm } = await openChangePassword();
            setInputValue(current, 'old password');
            for (const input of [current, next, confirm]) {
                fillLikePasswordManager(input, 'nsec1saved');
                await tick();
            }
            expect([current, next, confirm].map((input) => input.value)).toEqual(['old password', '', '']);
        });

        it('is still filled in from the password manager, also over a wrong one and after the new one', async () => {
            const { container, secretKeyStorage, current, next, confirm } = await openChangePassword();
            setInputValue(current, 'wrong password');
            for (const input of [next, confirm]) fillLikePasswordManager(input, GENERATED[0]);
            fillLikePasswordManager(current, 'old password');
            await tick();
            expect(current.value).toBe('old password');
            await submit(container);
            expect(secretKeyStorage.change).toHaveBeenCalledWith(PUBKEY, {
                storage: 'encrypted',
                password: GENERATED[0],
                currentPassword: 'old password',
            });
        });
    });

    it('offers no action while the key is not in memory', () => {
        renderSection({ storage: 'encrypted', available: false });
        expect(screen.getByText('秘密鍵のロックを解除してから変更してください')).toBeTruthy();
        expect(screen.queryByRole('button')).toBeNull();
    });

    describe('ncryptsec export', () => {
        const exportAction = () => action('ncryptsec を書き出す');

        it('is offered for every way of saving the key', () => {
            for (const storage of ['plain', 'encrypted', 'passkey', 'none'] as const) {
                renderSection({ storage, available: true });
                expect(exportAction()).toBeTruthy();
                cleanup();
            }
        });

        it('exports the saved ncryptsec after the current password, hidden until shown', async () => {
            const { container, secretKeyStorage } = renderSection({ storage: 'encrypted', available: true });
            await fireEvent.click(exportAction());
            expect(container.querySelector('#secretKeyNewPassword')).toBeNull();

            await submit(container);
            expect((await screen.findByRole('alert')).textContent).toBe('パスワードを入力してください');
            expect(secretKeyStorage.exportNcryptsec).not.toHaveBeenCalled();

            setInputValue(container.querySelector('#secretKeyCurrentPassword') as HTMLInputElement, 'old password');
            await submit(container);
            expect(secretKeyStorage.exportNcryptsec).toHaveBeenCalledWith(PUBKEY, { currentPassword: 'old password' });
            expect(secretKeyStorage.change).not.toHaveBeenCalled();

            expect(await screen.findByText('書き出した ncryptsec')).toBeTruthy();
            expect(container.textContent).not.toContain(EXPORTED);
            expect(container.querySelector('#secretKeyCurrentPassword')).toBeNull();
            expect(screen.getByText('この端末にパスワードで暗号化して保存しています')).toBeTruthy();

            await fireEvent.click(action('表示する'));
            expect(screen.getByText(EXPORTED)).toBeTruthy();
            await fireEvent.click(action('隠す'));
            expect(container.textContent).not.toContain(EXPORTED);

            await fireEvent.click(action('閉じる'));
            expect(screen.queryByText('書き出した ncryptsec')).toBeNull();
        });

        it('re-encrypts an encrypted key with another password on request', async () => {
            const { container, secretKeyStorage } = renderSection({ storage: 'encrypted', available: true });
            await fireEvent.click(exportAction());
            await fireEvent.click(screen.getByLabelText('別のパスワードで暗号化して書き出す'));
            setInputValue(container.querySelector('#secretKeyCurrentPassword') as HTMLInputElement, 'old password');
            setInputValue(container.querySelector('#secretKeyNewPassword') as HTMLInputElement, 'other password');
            setInputValue(container.querySelector('#secretKeyNewPasswordConfirm') as HTMLInputElement, 'other password');
            await submit(container);

            expect(secretKeyStorage.exportNcryptsec).toHaveBeenCalledWith(PUBKEY, {
                currentPassword: 'old password',
                password: 'other password',
            });
        });

        it('asks for a new password for a plain key and copies the result', async () => {
            const writeText = vi.fn(async () => undefined);
            vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } });
            try {
                const { container, secretKeyStorage } = renderSection({ storage: 'plain', available: true });
                await fireEvent.click(exportAction());
                expect(container.querySelector('#secretKeyCurrentPassword')).toBeNull();
                setInputValue(container.querySelector('#secretKeyNewPassword') as HTMLInputElement, 'new password');
                setInputValue(container.querySelector('#secretKeyNewPasswordConfirm') as HTMLInputElement, 'other');
                await submit(container);
                expect((await screen.findByRole('alert')).textContent).toBe('パスワードが一致しません');

                setInputValue(container.querySelector('#secretKeyNewPasswordConfirm') as HTMLInputElement, 'new password');
                await submit(container);
                expect(secretKeyStorage.exportNcryptsec).toHaveBeenCalledWith(PUBKEY, { password: 'new password' });

                await fireEvent.click(await screen.findByRole('button', { name: 'コピーする' }));
                expect(writeText).toHaveBeenCalledWith(EXPORTED);
                expect(await screen.findByText('コピーしました')).toBeTruthy();
            } finally {
                vi.unstubAllGlobals();
            }
        });

        it.each([
            ['identity_mismatch', 'このアカウントの秘密鍵ではありません'],
            ['secret_key_unavailable', '秘密鍵のロックを解除してから書き出してください'],
        ])('reports %s from an encrypted export in export terms', async (code, message) => {
            const { container } = renderSection(
                { storage: 'encrypted', available: true },
                undefined,
                vi.fn<SettingsSecretKeyStorage['exportNcryptsec']>(async () => ({ error: code })),
            );
            await fireEvent.click(exportAction());
            setInputValue(container.querySelector('#secretKeyCurrentPassword') as HTMLInputElement, 'old password');
            await submit(container);
            expect((await screen.findByRole('alert')).textContent).toBe(message);
        });

        it('labels the exported value as a group', async () => {
            const { container } = renderSection({ storage: 'encrypted', available: true });
            await fireEvent.click(exportAction());
            setInputValue(container.querySelector('#secretKeyCurrentPassword') as HTMLInputElement, 'old password');
            await submit(container);
            expect(await screen.findByRole('group', { name: '書き出した ncryptsec' })).toBeTruthy();
        });

        it('asks for the nsec again for a key that is not saved and reports errors', async () => {
            const { container, secretKeyStorage } = renderSection(
                { storage: 'none', available: true },
                undefined,
                vi.fn<SettingsSecretKeyStorage['exportNcryptsec']>(async () => ({ error: 'identity_mismatch' })),
            );
            await fireEvent.click(exportAction());
            setInputValue(container.querySelector('#secretKeyNsec') as HTMLInputElement, ' nsec1typed ');
            setInputValue(container.querySelector('#secretKeyNewPassword') as HTMLInputElement, 'new password');
            setInputValue(container.querySelector('#secretKeyNewPasswordConfirm') as HTMLInputElement, 'new password');
            await submit(container);

            expect(secretKeyStorage.exportNcryptsec).toHaveBeenCalledWith(PUBKEY, {
                password: 'new password',
                secretKey: 'nsec1typed',
            });
            expect((await screen.findByRole('alert')).textContent).toBe('このアカウントの秘密鍵ではありません');
            expect(screen.queryByText('書き出した ncryptsec')).toBeNull();
        });
    });

    describe('passkey unlock', () => {
        function renderWithPasskey(registered: boolean) {
            let hasPasskey = registered;
            const passkey = {
                isSupported: vi.fn(async () => true),
                has: vi.fn(() => hasPasskey),
                enable: vi.fn(async () => {
                    hasPasskey = true;
                    return undefined as string | undefined;
                }),
                disable: vi.fn(() => {
                    hasPasskey = false;
                    return undefined as string | undefined;
                }),
            };
            const secretKeyStorage: SettingsSecretKeyStorage = {
                getStatus: vi.fn(() => ({ storage: 'encrypted' as const, available: true })),
                change: vi.fn(async () => undefined),
                exportNcryptsec: vi.fn(async () => ({ ncryptsec: EXPORTED })),
                passkey,
            };
            const view = render(SettingsSecretKeySection, { props: { pubkeyHex: PUBKEY, secretKeyStorage } });
            return { ...view, passkey };
        }

        it('creates a passkey after asking for the current password', async () => {
            const { container, passkey } = renderWithPasskey(false);
            await fireEvent.click(await screen.findByRole('button', { name: 'パスキーで解除できるようにする' }));
            expect(container.querySelector('#secretKeyNewPassword')).toBeNull();

            await submit(container);
            expect((await screen.findByRole('alert')).textContent).toBe('パスワードを入力してください');
            expect(passkey.enable).not.toHaveBeenCalled();

            setInputValue(container.querySelector('#secretKeyCurrentPassword') as HTMLInputElement, 'old password');
            await submit(container);
            expect(passkey.enable).toHaveBeenCalledWith(PUBKEY, 'old password');
            expect(await screen.findByText('パスキーでも解除できます')).toBeTruthy();
            expect(action('パスキーでの解除をやめる')).toBeTruthy();
        });

        it('stops unlocking with the passkey without a password', async () => {
            const { container, passkey } = renderWithPasskey(true);
            expect(screen.getByText('パスキーでも解除できます')).toBeTruthy();
            await fireEvent.click(await screen.findByRole('button', { name: 'パスキーでの解除をやめる' }));
            expect(container.querySelector('#secretKeyCurrentPassword')).toBeNull();
            await submit(container);

            expect(passkey.disable).toHaveBeenCalledWith(PUBKEY);
            expect(await screen.findByRole('button', { name: 'パスキーで解除できるようにする' })).toBeTruthy();
        });
    });

    describe('passkey-only storage', () => {
        function renderPasskeyStorage(
            initial: SecretKeyStatus,
            change = vi.fn<SettingsSecretKeyStorage['change']>(async () => undefined),
        ) {
            let status = initial;
            const secretKeyStorage: SettingsSecretKeyStorage = {
                getStatus: vi.fn(() => status),
                change: vi.fn(async (pubkeyHex, options) => {
                    const error = await change(pubkeyHex, options);
                    if (!error && status) status = { ...status, storage: options.storage };
                    return error;
                }),
                exportNcryptsec: vi.fn(async () => ({ ncryptsec: EXPORTED })),
                passkey: {
                    isSupported: vi.fn(async () => true),
                    has: vi.fn(() => status?.storage === 'passkey'),
                    enable: vi.fn(async () => undefined),
                    disable: vi.fn(() => undefined),
                },
            };
            const view = render(SettingsSecretKeySection, { props: { pubkeyHex: PUBKEY, secretKeyStorage } });
            return { ...view, secretKeyStorage, change };
        }

        it('protects a plain key with a passkey without a password', async () => {
            const { container, change } = renderPasskeyStorage({ storage: 'plain', available: true });
            await fireEvent.click(await screen.findByRole('button', { name: 'パスキーで保護する' }));
            expect(container.querySelector('#secretKeyCurrentPassword')).toBeNull();
            await submit(container);

            expect(change).toHaveBeenCalledWith(PUBKEY, { storage: 'passkey' });
            expect(await screen.findByText('この端末にパスキーで保護して保存しています')).toBeTruthy();
            expect(action('パスワードでも解除できるようにする')).toBeTruthy();
            expect(action('保護を外す')).toBeTruthy();
            expect(action('この端末に保存しない')).toBeTruthy();
        });

        it('reports a passkey that could not be created', async () => {
            const { container } = renderPasskeyStorage(
                { storage: 'none', available: true },
                vi.fn<SettingsSecretKeyStorage['change']>(async () => 'passkey_create_failed#create:NotReadableError'),
            );
            await fireEvent.click(await screen.findByRole('button', { name: 'パスキーで保護する' }));
            setInputValue(container.querySelector('#secretKeyNsec') as HTMLInputElement, 'nsec1typed');
            await submit(container);
            expect((await screen.findByRole('alert')).textContent)
                .toBe('パスキーを作成できませんでした。別の保存先を選ぶか、再試行してください（create:NotReadableError）');
        });

        it('drops the password only after the current password is typed', async () => {
            const { container, change } = renderPasskeyStorage({ storage: 'encrypted', available: true });
            await fireEvent.click(await screen.findByRole('button', { name: 'パスワードをやめてパスキーだけにする' }));
            await submit(container);
            expect((await screen.findByRole('alert')).textContent).toBe('パスワードを入力してください');

            setInputValue(container.querySelector('#secretKeyCurrentPassword') as HTMLInputElement, 'old password');
            await submit(container);
            expect(change).toHaveBeenCalledWith(PUBKEY, { storage: 'passkey', currentPassword: 'old password' });
        });

        it('adds a password to a passkey-only key and reports a failed passkey check', async () => {
            const { container, change } = renderPasskeyStorage(
                { storage: 'passkey', available: true },
                vi.fn<SettingsSecretKeyStorage['change']>(async () => 'passkey_failed'),
            );
            await fireEvent.click(await screen.findByRole('button', { name: 'パスワードでも解除できるようにする' }));
            setInputValue(container.querySelector('#secretKeyNewPassword') as HTMLInputElement, 'new password');
            setInputValue(container.querySelector('#secretKeyNewPasswordConfirm') as HTMLInputElement, 'new password');
            await submit(container);

            expect(change).toHaveBeenCalledWith(PUBKEY, { storage: 'encrypted', password: 'new password' });
            expect((await screen.findByRole('alert')).textContent)
                .toBe('パスキーで確かめられませんでした。再試行してください');
        });
    });
});
