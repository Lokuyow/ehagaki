import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import '../../i18n';
import { locale, waitLocale } from 'svelte-i18n';

vi.mock('../../lib/hooks/useDialogHistory.svelte', () => ({
    useDialogHistory: vi.fn(),
}));

vi.mock('@ehagaki/nostr-login-core/nip46Service', () => ({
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
import { DEFAULT_NIP46_CONNECTION_RELAY_CANDIDATES } from '../../lib/nip46ConnectUiUtils';

describe('LoginDialog', () => {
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

    it('親クライアント連携が利用可能なとき案内文を表示する', () => {
        render(LoginDialog, {
            props: defaultProps,
        });

        expect(screen.getByText('親クライアント連携')).toBeTruthy();
        expect(
            screen.getByText('親ページ側でログインを許可すると接続します'),
        ).toBeTruthy();
    });

    it('通常のログインもフッターの上のページで、閉じるボタンや戻るボタンを持たない', () => {
        const onClose = vi.fn();
        const view = render(LoginDialog, { props: { ...defaultProps, onClose } });

        expect(document.body.querySelector('.login-dialog.dialog-above-footer.dialog-fit-content')).toBeTruthy();
        expect(document.body.querySelector('.panel-page-title')?.textContent).toBe('ログイン');
        expect(screen.queryByRole('button', { name: '閉じる' })).toBeNull();
        expect(document.body.querySelector('.panel-page-back-button')).toBeNull();
        expect(view.component.requestClose()).toBe(true);
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('アカウント追加はフッターの上のパネルで、閉じるボタンを持たず requestClose で閉じる', () => {
        const onClose = vi.fn();
        const view = render(LoginDialog, {
            props: { ...defaultProps, isAddAccountMode: true, onClose },
        });

        expect(document.body.querySelector('.login-dialog.dialog-above-footer')).toBeTruthy();
        expect(screen.queryByRole('button', { name: '閉じる' })).toBeNull();
        expect(view.component.requestClose()).toBe(true);
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('アカウント追加はページの見出しを持ち、戻るボタンでプロフィールへ戻る', async () => {
        const onBack = vi.fn();
        render(LoginDialog, {
            props: { ...defaultProps, isAddAccountMode: true, onBack },
        });

        expect(document.body.querySelector('.panel-page-title')?.textContent).toBe('アカウントを追加');
        await fireEvent.click(screen.getByRole('button', { name: 'プロフィールに戻る' }));
        expect(onBack).toHaveBeenCalledTimes(1);
    });

    it('Nosskey の処理中はアカウント追加パネルを閉じない', () => {
        const onClose = vi.fn();
        const view = render(LoginDialog, {
            props: { ...defaultProps, isAddAccountMode: true, nosskeyBusy: true, onClose },
        });

        expect(view.component.requestClose()).toBe(false);
        expect(onClose).not.toHaveBeenCalled();
    });

    it('認証方法の区切りは日本語ロケールで表示される', () => {
        render(LoginDialog, {
            props: defaultProps,
        });

        expect(screen.getAllByText('または').length).toBeGreaterThan(0);
    });

    it('認証方法の区切りは英語ロケールで表示される', async () => {
        locale.set('en');
        await waitLocale();

        render(LoginDialog, {
            props: defaultProps,
        });

        expect(screen.getAllByText('or').length).toBeGreaterThan(0);
    });

    it('ローカルnsec認証が無効な場合はnsec UIを生成せずNIP-07とNIP-46を維持する', () => {
        render(LoginDialog, {
            props: {
                ...defaultProps,
                localNsecAuthEnabled: false,
            },
        });

        expect(screen.queryByPlaceholderText('nsec1... / ncryptsec1...')).toBeNull();
        expect(screen.queryByText('秘密鍵')).toBeNull();
        expect(screen.getByText('ブラウザ拡張機能')).toBeTruthy();
        expect(screen.getByText('リモートサイナー')).toBeTruthy();
        expect(screen.queryByText(/Web Component.*秘密鍵/)).toBeNull();
    });

    it('ローカルnsec認証が無効でも公開鍵ログインの入力欄を出し、秘密鍵は送らない', async () => {
        const onSave = vi.fn();
        render(LoginDialog, {
            props: {
                ...defaultProps,
                onSave,
                localNsecAuthEnabled: false,
                publicKeyAuthEnabled: true,
            },
        });

        expect(screen.queryByPlaceholderText('nsec1... / ncryptsec1...')).toBeNull();
        expect(document.querySelector('#secretKey')).toBeNull();
        const input = screen.getByPlaceholderText('npub1... / nprofile1...') as HTMLInputElement;
        expect(input.id).toBe('publicKeyLogin');
        expect(input.type).toBe('text');

        await fireEvent.input(input, { target: { value: `nsec1${'q'.repeat(58)}` } });

        // Cleared as soon as it is entered, before any submit.
        expect(input.value).toBe('');
        expect(screen.getByRole('alert').textContent).toContain('公開鍵');
        expect(document.querySelector('.npub-toast')).toBeNull();

        await fireEvent.submit(input.closest('form')!);
        expect(onSave).not.toHaveBeenCalled();
    });

    it('公開鍵ログインも無効な場合は鍵の入力欄を出さない', () => {
        render(LoginDialog, {
            props: {
                ...defaultProps,
                localNsecAuthEnabled: false,
                publicKeyAuthEnabled: false,
            },
        });

        expect(screen.queryByPlaceholderText('nsec1... / ncryptsec1...')).toBeNull();
        expect(screen.queryByPlaceholderText('npub1... / nprofile1...')).toBeNull();
    });

    it('Enter で送信した場合は保存処理を1回だけ実行する', async () => {
        const onSave = vi.fn();

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onSave,
            },
        });

        const secretInput = screen.getByPlaceholderText('nsec1... / ncryptsec1...') as HTMLInputElement;
        const form = secretInput.closest('form');

        setInputValue(secretInput, validSecret);
        await waitFor(() => expect(secretInput.value).toBe(validSecret));
        await screen.findByText(/npub1/);
        await fireEvent.keyDown(secretInput, { key: 'Enter', code: 'Enter' });
        await fireEvent.submit(form as HTMLFormElement);

        expect(onSave).toHaveBeenCalledTimes(1);
    });

    it('保存ボタンを押した場合は保存処理を1回だけ実行する', async () => {
        const onSave = vi.fn();

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onSave,
            },
        });

        const secretInput = screen.getByPlaceholderText('nsec1... / ncryptsec1...') as HTMLInputElement;
        const saveButton = screen.getByRole('button', { name: 'ログイン' });

        setInputValue(secretInput, validSecret);
        await waitFor(() => expect(secretInput.value).toBe(validSecret));
        await screen.findByText(/npub1/);
        await fireEvent.click(saveButton);

        expect(onSave).toHaveBeenCalledTimes(1);
    });

    it('秘密鍵ログインの失敗をダイアログ内に表示し、再入力で消す', async () => {
        const onSave = vi.fn().mockResolvedValue('error_saving');

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onSave,
            },
        });

        const secretInput = screen.getByPlaceholderText('nsec1... / ncryptsec1...') as HTMLInputElement;
        setInputValue(secretInput, validSecret);
        await screen.findByText(/npub1/);
        await fireEvent.click(screen.getByRole('button', { name: 'ログイン' }));

        expect((await screen.findByText('秘密鍵でのログインに失敗しました')).getAttribute('role')).toBe('alert');

        setInputValue(secretInput, validSecret.slice(0, -1));
        await waitFor(() => expect(screen.queryByText('秘密鍵でのログインに失敗しました')).toBeNull());
    });

    it('秘密鍵の保存処理中は保存ボタンを無効化し、二重送信しない', async () => {
        let finishSave!: (value: string | undefined) => void;
        const onSave = vi.fn(() => new Promise<string | undefined>((resolve) => { finishSave = resolve; }));

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onSave,
            },
        });

        const secretInput = screen.getByPlaceholderText('nsec1... / ncryptsec1...') as HTMLInputElement;
        const form = secretInput.closest('form') as HTMLFormElement;
        const saveButton = form.querySelector('button[type="submit"]') as HTMLButtonElement;
        setInputValue(secretInput, validSecret);
        await screen.findByText(/npub1/);
        await fireEvent.submit(form);

        await waitFor(() => expect(saveButton.disabled).toBe(true));
        await fireEvent.submit(form);
        expect(onSave).toHaveBeenCalledTimes(1);

        finishSave(undefined);
        await waitFor(() => expect(saveButton.disabled).toBe(false));
    });

    it('bunker URLが空のときクリアボタンが表示されない', () => {
        render(LoginDialog, {
            props: defaultProps,
        });

        expect(
            screen.queryByRole('button', { name: '入力内容を消去' }),
        ).toBeNull();
    });

    it('bunker URLを入力するとクリアボタンが表示される', async () => {
        render(LoginDialog, {
            props: defaultProps,
        });

        await fireEvent.click(screen.getByText('bunker:// を入力'));
        await waitFor(() => expect(screen.getByPlaceholderText('bunker://...')).toBeTruthy());

        const bunkerInput = screen.getByPlaceholderText('bunker://...') as HTMLInputElement;

        setInputValue(bunkerInput, 'bunker://example?relay=wss://relay.example.com');
        await waitFor(() => expect(screen.getByRole('button', { name: '入力内容を消去' })).toBeTruthy());
        const clearButton = screen.getByRole('button', { name: '入力内容を消去' });
        expect(clearButton).toBeTruthy();
        expect((clearButton as HTMLButtonElement).type).toBe('button');
    });

    it('bunker URLをクリアすると値とエラーが消える', async () => {
        const onNip46Login = vi.fn<() => Promise<string | undefined>>().mockResolvedValue('nip46_connection_failed');

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onNip46Login,
            },
        });

        await fireEvent.click(screen.getByText('bunker:// を入力'));
        await waitFor(() => expect(screen.getByPlaceholderText('bunker://...')).toBeTruthy());

        const bunkerInput = screen.getByPlaceholderText('bunker://...') as HTMLInputElement;

        await fireEvent.input(bunkerInput, {
            target: { value: 'bunker://example?relay=wss://relay.example.com' },
        });
        await fireEvent.click(screen.getByText('接続'));

        expect(await screen.findByText('接続に失敗しました')).toBeTruthy();

        const clearButton = screen.getByRole('button', { name: '入力内容を消去' });
        await fireEvent.click(clearButton);

        expect(bunkerInput.value).toBe('');
        expect(screen.queryByText('接続に失敗しました')).toBeNull();
        expect(bunkerInput.validity.customError).toBe(false);
    });

    it('パッケージの bunker URL のエラーは、翻訳した文で表示する', async () => {
        const { NIP46_ERROR_MESSAGES } = await import('@ehagaki/nostr-login-core/nip46ErrorMessages');
        const onNip46Login = vi.fn<() => Promise<string | undefined>>()
            .mockResolvedValue(NIP46_ERROR_MESSAGES.invalidBunkerUrl);

        render(LoginDialog, { props: { ...defaultProps, onNip46Login } });

        await fireEvent.click(screen.getByText('bunker:// を入力'));
        await waitFor(() => expect(screen.getByPlaceholderText('bunker://...')).toBeTruthy());
        await fireEvent.input(screen.getByPlaceholderText('bunker://...'), {
            target: { value: 'bunker://example?relay=wss://relay.example.com' },
        });
        await fireEvent.click(screen.getByText('接続'));

        expect(await screen.findByText('無効なbunker URLです')).toBeTruthy();
        expect(screen.queryByText(NIP46_ERROR_MESSAGES.invalidBunkerUrl)).toBeNull();
    });

    it.each([
        ['bunkerUrlNoRelays', 'ja', 'bunker URLにリレーが含まれていません'],
        ['userPubkeyUnresolved', 'ja', '接続しましたが、公開鍵を受け取れませんでした。リモートサイナーで新しいbunker URLを作って、接続し直してください'],
        ['bunkerUrlNoRelays', 'en', 'No relays specified in bunker URL'],
        ['userPubkeyUnresolved', 'en', 'Failed to resolve user public key after connect'],
        ['bunkerNoResponse', 'ja', 'リモートサイナーから応答がありません。リモートサイナーを開いて接続を承認するか、新しいbunker URLで接続し直してください'],
        ['authChallenge', 'ja', 'リモートサイナーがWebページでの承認を求めていますが、この画面からは開けません。リモートサイナーで先に承認してから接続し直すか、別のリモートサイナーを使ってください'],
        ['bunkerNoResponse', 'en', 'Bunker did not respond. The relay is connected but the remote signer may be offline or the secret may have expired.'],
    ] as const)('bunker の %s のエラーを %s の画面の文で表示する（英語の行は、英語の文が前と同じことだけを確かめる）', async (name, language, expected) => {
        locale.set(language);
        await waitLocale();
        const { NIP46_ERROR_MESSAGES } = await import('@ehagaki/nostr-login-core/nip46ErrorMessages');
        const onNip46Login = vi.fn<() => Promise<string | undefined>>()
            .mockResolvedValue(NIP46_ERROR_MESSAGES[name]);

        render(LoginDialog, { props: { ...defaultProps, onNip46Login } });

        await fireEvent.click(screen.getByText(language === 'ja' ? 'bunker:// を入力' : 'Enter bunker://'));
        await waitFor(() => expect(screen.getByPlaceholderText('bunker://...')).toBeTruthy());
        await fireEvent.input(screen.getByPlaceholderText('bunker://...'), {
            target: { value: 'bunker://example?relay=wss://relay.example.com' },
        });
        await fireEvent.click(screen.getByText(language === 'ja' ? '接続' : 'Connect'));

        expect(await screen.findByText(expected)).toBeTruthy();
    });

    it.each([
        ['ja', 'リレーに接続できませんでした。bunker URLのリレーと、そのリレーが動いているかを確かめてください（詳細：wss://a.example/: refused）'],
        ['en', 'Relay connection failed: wss://a.example/: refused'],
    ] as const)('bunker のリレーの接続の失敗を、詳しい内容を残して %s の画面の文で表示する', async (language, expected) => {
        locale.set(language);
        await waitLocale();
        const onNip46Login = vi.fn<() => Promise<string | undefined>>()
            .mockResolvedValue('Relay connection failed: wss://a.example/: refused');

        render(LoginDialog, { props: { ...defaultProps, onNip46Login } });

        await fireEvent.click(screen.getByText(language === 'ja' ? 'bunker:// を入力' : 'Enter bunker://'));
        await waitFor(() => expect(screen.getByPlaceholderText('bunker://...')).toBeTruthy());
        await fireEvent.input(screen.getByPlaceholderText('bunker://...'), {
            target: { value: 'bunker://example?relay=wss://relay.example.com' },
        });
        await fireEvent.click(screen.getByText(language === 'ja' ? '接続' : 'Connect'));

        expect(await screen.findByText(expected)).toBeTruthy();
    });

    it('bunker のエラーは、言語を切り替えると入力欄の検証メッセージと一緒に切り替わる', async () => {
        const { NIP46_ERROR_MESSAGES } = await import('@ehagaki/nostr-login-core/nip46ErrorMessages');
        const onNip46Login = vi.fn<() => Promise<string | undefined>>()
            .mockResolvedValue(NIP46_ERROR_MESSAGES.bunkerUrlNoRelays);

        render(LoginDialog, { props: { ...defaultProps, onNip46Login } });

        await fireEvent.click(screen.getByText('bunker:// を入力'));
        await waitFor(() => expect(screen.getByPlaceholderText('bunker://...')).toBeTruthy());
        const input = screen.getByPlaceholderText('bunker://...') as HTMLInputElement;
        await fireEvent.input(input, { target: { value: 'bunker://example?relay=wss://relay.example.com' } });
        await fireEvent.click(screen.getByText('接続'));
        expect(await screen.findByText('bunker URLにリレーが含まれていません')).toBeTruthy();

        locale.set('en');
        await waitLocale();

        expect(await screen.findByText('No relays specified in bunker URL')).toBeTruthy();
        await waitFor(() => expect(input.validationMessage).toBe('No relays specified in bunker URL'));
    });

    it('bunker URLクリア後に入力欄へフォーカスが戻る', async () => {
        render(LoginDialog, {
            props: defaultProps,
        });

        await fireEvent.click(screen.getByText('bunker:// を入力'));
        await waitFor(() => expect(screen.getByPlaceholderText('bunker://...')).toBeTruthy());

        const bunkerInput = screen.getByPlaceholderText('bunker://...') as HTMLInputElement;
        await fireEvent.input(bunkerInput, {
            target: { value: 'bunker://example' },
        });
        await waitFor(() => expect(screen.getByRole('button', { name: '入力内容を消去' })).toBeTruthy());

        const clearButton = screen.getByRole('button', { name: '入力内容を消去' });
        await fireEvent.mouseDown(clearButton);
        await fireEvent.click(clearButton);

        expect(document.activeElement).toBe(bunkerInput);
    });

    it('bunker URLクリアでonNip46Loginが呼ばれない', async () => {
        const onNip46Login = vi.fn<() => Promise<string | undefined>>().mockResolvedValue(undefined);

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onNip46Login,
            },
        });

        await fireEvent.click(screen.getByText('bunker:// を入力'));
        await waitFor(() => expect(screen.getByPlaceholderText('bunker://...')).toBeTruthy());

        const bunkerInput = screen.getByPlaceholderText('bunker://...') as HTMLInputElement;
        await fireEvent.input(bunkerInput, {
            target: { value: 'bunker://example' },
        });
        await waitFor(() => expect(screen.getByRole('button', { name: '入力内容を消去' })).toBeTruthy());

        const clearButton = screen.getByRole('button', { name: '入力内容を消去' });
        await fireEvent.click(clearButton);

        expect(onNip46Login).not.toHaveBeenCalled();
    });

    it('isLoadingNip46中はクリアボタンが操作不可になる', async () => {
        render(LoginDialog, {
            props: {
                ...defaultProps,
                isLoadingNip46: true,
            },
        });

        await fireEvent.click(screen.getByText('bunker:// を入力'));
        await waitFor(() => expect(screen.getByPlaceholderText('bunker://...')).toBeTruthy());

        const bunkerInput = screen.getByPlaceholderText('bunker://...') as HTMLInputElement;
        await fireEvent.input(bunkerInput, {
            target: { value: 'bunker://example' },
        });

        const clearButton = screen.getByRole('button', { name: '入力内容を消去' }) as HTMLButtonElement;
        expect(clearButton.disabled).toBe(true);
    });

    it('秘密鍵が空のときクリアボタンが表示されない', () => {
        render(LoginDialog, {
            props: defaultProps,
        });

        expect(
            screen.queryAllByRole('button', { name: '入力内容を消去' }),
        ).toHaveLength(0);
    });

    it('秘密鍵を入力するとクリアボタンが表示される', async () => {
        render(LoginDialog, {
            props: defaultProps,
        });

        const secretInput = screen.getByPlaceholderText('nsec1... / ncryptsec1...') as HTMLInputElement;
        setInputValue(secretInput, validSecret);
        await waitFor(() => expect(screen.getByRole('button', { name: '入力内容を消去' })).toBeTruthy());

        const clearButton = screen.getByRole('button', { name: '入力内容を消去' });
        expect(clearButton).toBeTruthy();
    });

    it('秘密鍵をクリアすると値と公開鍵表示が消える', async () => {
        render(LoginDialog, {
            props: defaultProps,
        });

        const secretInput = screen.getByPlaceholderText('nsec1... / ncryptsec1...') as HTMLInputElement;
        setInputValue(secretInput, validSecret);

        await waitFor(() => expect(secretInput.value).toBe(validSecret));
        await waitFor(() => {
            expect(screen.getByText(/npub1/)).toBeTruthy();
            expect(screen.getByText(/nprofile1/)).toBeTruthy();
        });

        const clearButton = screen.getByRole('button', { name: '入力内容を消去' });
        await fireEvent.click(clearButton);

        expect(secretInput.value).toBe('');
        await waitFor(() => {
            expect(screen.queryByText(/npub1/)).toBeNull();
            expect(screen.queryByText(/nprofile1/)).toBeNull();
        });
    });

    it('秘密鍵クリア後に入力欄へフォーカスが戻る', async () => {
        render(LoginDialog, {
            props: defaultProps,
        });

        const secretInput = screen.getByPlaceholderText('nsec1... / ncryptsec1...') as HTMLInputElement;
        setInputValue(secretInput, validSecret);
        await waitFor(() => expect(screen.getByRole('button', { name: '入力内容を消去' })).toBeTruthy());

        const clearButton = screen.getByRole('button', { name: '入力内容を消去' });
        await fireEvent.mouseDown(clearButton);
        await fireEvent.click(clearButton);

        expect(document.activeElement).toBe(secretInput);
    });

    it('秘密鍵クリアでonSaveが呼ばれない', async () => {
        const onSave = vi.fn();

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onSave,
            },
        });

        const secretInput = screen.getByPlaceholderText('nsec1... / ncryptsec1...') as HTMLInputElement;
        setInputValue(secretInput, validSecret);
        await waitFor(() => expect(screen.getByRole('button', { name: '入力内容を消去' })).toBeTruthy());

        const clearButton = screen.getByRole('button', { name: '入力内容を消去' });
        await fireEvent.click(clearButton);

        expect(onSave).not.toHaveBeenCalled();
    });

    it('親クライアント連携ログイン失敗時にローカライズ済みエラーを表示する', async () => {
        const onParentClientLogin = vi
            .fn<() => Promise<string | undefined>>()
            .mockResolvedValue('parent_client_timeout');

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onParentClientLogin,
            },
        });

        await fireEvent.click(
            screen.getByText('親クライアント連携'),
        );

        expect(onParentClientLogin).toHaveBeenCalledTimes(1);
        expect(
            await screen.findByText('親ページからの応答がありませんでした'),
        ).toBeTruthy();
    });

    it('親クライアント未ログイン時に専用メッセージを表示する', async () => {
        const onParentClientLogin = vi
            .fn<() => Promise<string | undefined>>()
            .mockResolvedValue('parent_client_not_logged_in');

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onParentClientLogin,
            },
        });

        await fireEvent.click(
            screen.getByText('親クライアント連携'),
        );

        expect(onParentClientLogin).toHaveBeenCalledTimes(1);
        expect(
            await screen.findByText('親ページ側でログインしてから再試行してください'),
        ).toBeTruthy();
    });

    it('親クライアント連携エラーはダイアログ再表示でクリアされる', async () => {
        const onParentClientLogin = vi
            .fn<() => Promise<string | undefined>>()
            .mockResolvedValue('parent_client_timeout');

        const { rerender } = render(LoginDialog, {
            props: {
                ...defaultProps,
                onParentClientLogin,
            },
        });

        await fireEvent.click(
            screen.getByText('親クライアント連携'),
        );
        expect(
            await screen.findByText('親ページからの応答がありませんでした'),
        ).toBeTruthy();

        await rerender({
            ...defaultProps,
            onParentClientLogin,
            show: false,
        });

        await rerender({
            ...defaultProps,
            onParentClientLogin,
            show: true,
        });

        expect(
            screen.queryByText('親ページからの応答がありませんでした'),
        ).toBeFalsy();
        expect(
            screen.getByText('親ページ側でログインを許可すると接続します'),
        ).toBeTruthy();
    });

    it('NIP-07 が利用不可のとき未検出メッセージを表示する', () => {
        render(LoginDialog, {
            props: {
                ...defaultProps,
                isNip07ExtensionAvailable: false,
            },
        });

        expect(
            screen.getByText('NIP-07対応の拡張機能が見つかりません'),
        ).toBeTruthy();
    });

    it('NIP-07 ログイン失敗時にエラーを表示する', async () => {
        const onNip07Login = vi
            .fn<() => Promise<string | undefined>>()
            .mockResolvedValue('nip07_auth_error');

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onNip07Login,
            },
        });

        await fireEvent.click(screen.getByText('ブラウザ拡張機能'));

        expect(onNip07Login).toHaveBeenCalledTimes(1);
        expect(
            await screen.findByText('ブラウザ拡張機能でのログインに失敗しました'),
        ).toBeTruthy();
    });

    it('NIP-46 ログイン失敗時にエラーを表示する', async () => {
        const onNip46Login = vi
            .fn<(bunkerUrl: string) => Promise<string | undefined>>()
            .mockResolvedValue('nip46_connection_failed');

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onNip46Login,
            },
        });

        await fireEvent.click(screen.getByText('bunker:// を入力'));
        const bunkerInput = screen.getByPlaceholderText('bunker://...');
        await fireEvent.input(bunkerInput, {
            target: { value: 'bunker://example?relay=wss://relay.example.com' },
        });
        await fireEvent.click(screen.getByText('接続'));

        expect(onNip46Login).toHaveBeenCalledTimes(1);
        expect(await screen.findByText('接続に失敗しました')).toBeTruthy();
    });

    it('QR タブ初期表示では default relay candidates で開始し、確定した複数 ready relay を URI と QR に使う', async () => {
        const onNostrConnectStart = vi
            .fn<(relays: string[]) => Promise<string | undefined>>()
            .mockResolvedValue(undefined);
        const uri =
            'nostrconnect://client?relay=wss%3A%2F%2Fnostr.oxtr.dev%2F&relay=wss%3A%2F%2Ftheforest.nostr1.com%2F&relay=wss%3A%2F%2Frelay.primal.net%2F&name=eHagaki';

        const { rerender } = render(LoginDialog, {
            props: {
                ...defaultProps,
                onNostrConnectStart,
            },
        });

        await waitFor(() => {
            expect(onNostrConnectStart).toHaveBeenCalledWith([
                'wss://nostr.oxtr.dev/',
                'wss://theforest.nostr1.com/',
                'wss://relay.primal.net/',
                'wss://ephemeral.snowflare.cc/',
            ]);
        });

        await rerender({
            ...defaultProps,
            onNostrConnectStart,
            isPreparingNip46NostrConnect: false,
            isWaitingNip46NostrConnect: true,
            nip46NostrConnectUri: uri,
        });

        expect(screen.getByText('リモートサイナー')).toBeTruthy();
        expect(screen.getByDisplayValue(uri)).toBeTruthy();
        await waitFor(() => {
            expect(
                screen
                    .getByTestId('nostrconnect-qr-code')
                    .querySelector('[data-qr-value]')
                    ?.getAttribute('data-qr-value'),
            ).toBe(uri);
        });
        expect(uri).toContain('theforest.nostr1.com');
        expect(uri).toContain('relay.primal.net');
        expect(uri).not.toContain('ephemeral.snowflare.cc');
        expect(new URL(uri).searchParams.get('name')).toBe('eHagaki');
        expect(screen.queryByTestId('nostrconnect-active-relays')).toBeNull();
        expect(screen.queryByTestId('nostrconnect-relay-candidates')).toBeNull();
        expect(
            (screen.getByTestId('nostrconnect-copy-button') as HTMLButtonElement)
                .disabled,
        ).toBe(false);
        expect(
            (screen.getByTestId('nostrconnect-open-button') as HTMLButtonElement)
                .disabled,
        ).toBe(false);
    });

    it('remote-signer-section は direct-open ボタンだけを外に出し、詳細UIを折りたたむ', async () => {
        const onNostrConnectStart = vi
            .fn<(relays: string[]) => Promise<string | undefined>>()
            .mockResolvedValue(undefined);
        render(LoginDialog, {
            props: {
                ...defaultProps,
                onNostrConnectStart,
            },
        });

        await waitFor(() => {
            expect(onNostrConnectStart).toHaveBeenCalledTimes(1);
        });

        const remoteSignerSection = document.body.querySelector(
            '.remote-signer-section',
        );
        const directChildren = Array.from(
            remoteSignerSection?.children ?? [],
        );
        const openButton = screen.getByTestId('nostrconnect-open-button');
        const details = directChildren.find((element) =>
            element.matches('details.remote-signer-details'),
        ) as HTMLDetailsElement | undefined;

        expect(directChildren.find((element) => element === openButton)).toBe(
            openButton,
        );
        expect(details).toBeTruthy();
        expect(details?.open).toBe(false);
        expect(details?.querySelector('.remote-signer-tabs')).toBeTruthy();
    });

    it('NostrConnect 待受中でも他のログイン方式を開始できる', async () => {
        const onParentClientLogin = vi
            .fn<() => Promise<string | undefined>>()
            .mockResolvedValue(undefined);
        const onNip07Login = vi
            .fn<() => Promise<string | undefined>>()
            .mockResolvedValue(undefined);
        const onSave = vi.fn();

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onParentClientLogin,
                onNip07Login,
                onSave,
                isWaitingNip46NostrConnect: true,
                nip46NostrConnectUri:
                    'nostrconnect://client?relay=wss%3A%2F%2Frelay.example.com%2F&name=eHagaki',
            },
        });

        const parentButton = screen
            .getByText('親クライアント連携')
            .closest('button') as HTMLButtonElement;
        const extensionButton = screen
            .getByText('ブラウザ拡張機能')
            .closest('button') as HTMLButtonElement;
        const secretInput = screen.getByPlaceholderText(
            'nsec1... / ncryptsec1...',
        ) as HTMLInputElement;
        const saveButton = screen.getByRole('button', {
            name: 'ログイン',
        }) as HTMLButtonElement;

        expect(parentButton.disabled).toBe(false);
        expect(extensionButton.disabled).toBe(false);
        expect(secretInput.disabled).toBe(false);
        expect(saveButton.disabled).toBe(false);

        await fireEvent.input(secretInput, {
            target: { value: validSecret },
        });
        await waitFor(() => expect(secretInput.value).toBe(validSecret));
        await screen.findByText(/npub1/);
        await fireEvent.click(parentButton);
        await fireEvent.click(extensionButton);
        await fireEvent.click(saveButton);

        expect(onParentClientLogin).toHaveBeenCalledTimes(1);
        expect(onNip07Login).toHaveBeenCalledTimes(1);
        expect(onSave).toHaveBeenCalledTimes(1);
    });

    it('待受準備中は QR / copy / direct-open を利用可能にしない', async () => {
        render(LoginDialog, {
            props: {
                ...defaultProps,
                isPreparingNip46NostrConnect: true,
            },
        });

        expect(screen.getAllByText('接続コードを準備しています…').length).toBeGreaterThanOrEqual(1);
        expect(screen.queryByTestId('nostrconnect-qr-code')).toBeNull();
        expect(
            (screen.getByTestId('nostrconnect-copy-button') as HTMLButtonElement)
                .disabled,
        ).toBe(true);
        expect(
            (screen.getByTestId('nostrconnect-open-button') as HTMLButtonElement)
                .disabled,
        ).toBe(true);
        expect(
            screen.getByTestId('nostrconnect-open-button').textContent,
        ).toContain('接続コードを準備しています…');
    });

    it('QR 待機だけでは接続中 loader を表示しない', () => {
        render(LoginDialog, {
            props: {
                ...defaultProps,
                isWaitingNip46NostrConnect: true,
                nip46NostrConnectUri:
                    'nostrconnect://client?relay=wss%3A%2F%2Frelay.example.com%2F&name=eHagaki',
            },
        });

        expect(screen.queryByText('接続中…')).toBeNull();
        expect(
            screen.getByText((content) =>
                content.includes('接続を待機しています') ||
                content.includes('リモートサイナーとの接続を準備しています')
            ),
        ).toBeTruthy();
        expect(
            screen.getByTestId('nostrconnect-open-button').textContent,
        ).toContain('リモートサイナー');
    });

    it('QR 接続で最初の EVENT 受信後は接続中表示になる', () => {
        render(LoginDialog, {
            props: {
                ...defaultProps,
                isWaitingNip46NostrConnect: true,
                isHandshakeStartedNip46NostrConnect: true,
                nip46NostrConnectUri:
                    'nostrconnect://client?relay=wss%3A%2F%2Frelay.example.com%2F&name=eHagaki',
            },
        });

        expect(screen.getAllByText('接続中…').length).toBeGreaterThanOrEqual(1);
        expect(
            screen.getByTestId('nostrconnect-open-button').textContent,
        ).toContain('接続中…');
    });

    it('URI 表示経由の接続でも handshake-started では接続中表示になる', () => {
        const uri =
            'nostrconnect://client?relay=wss%3A%2F%2Frelay.example.com%2F&relay=wss%3A%2F%2Frelay.backup.example.com%2F&name=eHagaki';

        render(LoginDialog, {
            props: {
                ...defaultProps,
                isWaitingNip46NostrConnect: true,
                isHandshakeStartedNip46NostrConnect: true,
                nip46NostrConnectUri: uri,
            },
        });

        expect(screen.getByDisplayValue(uri)).toBeTruthy();
        expect(screen.getAllByText('接続中…').length).toBeGreaterThanOrEqual(1);
    });

    it('待受準備中でも bunker タブ切替で待受は cancel しない', async () => {
        const onNostrConnectCancel = vi.fn();

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onNostrConnectCancel,
                isPreparingNip46NostrConnect: true,
            },
        });

        await fireEvent.click(screen.getByText('bunker:// を入力'));

        expect(onNostrConnectCancel).toHaveBeenCalledTimes(0);
    });

    it('QR / 表示 URI / コピー / direct-open が同じ URI を使う', async () => {
        const onNostrConnectStart = vi
            .fn<(relays: string[]) => Promise<string | undefined>>()
            .mockResolvedValue(undefined);
        const assign = vi.fn();
        vi.stubGlobal('location', { assign });
        const { tryCopyToClipboard } = await import('../../lib/utils/clipboardUtils');
        const uri = 'nostrconnect://client?relay=wss%3A%2F%2Frelay.example.com%2F&relay=wss%3A%2F%2Frelay.backup.example.com%2F&name=eHagaki';

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onNostrConnectStart,
                isPreparingNip46NostrConnect: false,
                isWaitingNip46NostrConnect: true,
                nip46NostrConnectUri: uri,
            },
        });

        await waitFor(() => {
            expect(onNostrConnectStart).toHaveBeenCalledTimes(1);
        });

        expect(screen.getByDisplayValue(uri)).toBeTruthy();
        expect(new URL(uri).searchParams.get('name')).toBe('eHagaki');
        expect(
            screen
                .getByTestId('nostrconnect-qr-code')
                .querySelector('[data-qr-value]')
                ?.getAttribute('data-qr-value'),
        ).toBe(uri);

        await fireEvent.click(screen.getByTestId('nostrconnect-copy-button'));
        expect(tryCopyToClipboard).toHaveBeenCalledWith(uri, 'nostrconnect');
        await waitFor(() => {
            expect(screen.getByText('コピーしました')).toBeTruthy();
        });

        await fireEvent.click(screen.getByTestId('nostrconnect-open-button'));
        expect(assign).toHaveBeenCalledWith(uri);
        expect(screen.getByTestId('nostrconnect-copy-button')).toBeTruthy();
    });

    it('direct-open 後も同じ pending 接続でページが表示中なら案内 toast を表示する', async () => {
        vi.useFakeTimers();
        const assign = vi.fn();
        vi.stubGlobal('location', { assign });
        const uri = 'nostrconnect://client?relay=wss%3A%2F%2Frelay.example.com%2F&name=eHagaki';

        render(LoginDialog, {
            props: {
                ...defaultProps,
                isWaitingNip46NostrConnect: true,
                nip46NostrConnectUri: uri,
            },
        });

        await fireEvent.click(screen.getByTestId('nostrconnect-open-button'));
        expect(assign).toHaveBeenCalledWith(uri);
        expect(
            screen.getByTestId('nostrconnect-open-button').textContent,
        ).toContain('リモートサイナーを開いています…');

        await vi.advanceTimersByTimeAsync(1200);

        expect(
            screen.getByText('リモートサイナーが開かない場合は、QRコードを読み取るか、接続URIをコピーしてください。'),
        ).toBeTruthy();
    });

    it('direct-open 後は opening-signer を表示し、handshake-started で接続中へ切り替わる', async () => {
        const assign = vi.fn();
        vi.stubGlobal('location', { assign });
        const uri = 'nostrconnect://client?relay=wss%3A%2F%2Frelay.example.com%2F&name=eHagaki';

        const { rerender } = render(LoginDialog, {
            props: {
                ...defaultProps,
                isWaitingNip46NostrConnect: true,
                nip46NostrConnectUri: uri,
            },
        });

        await fireEvent.click(screen.getByTestId('nostrconnect-open-button'));

        expect(
            screen.getByTestId('nostrconnect-open-button').textContent,
        ).toContain('リモートサイナーを開いています…');

        await rerender({
            ...defaultProps,
            isWaitingNip46NostrConnect: true,
            isHandshakeStartedNip46NostrConnect: true,
            nip46NostrConnectUri: uri,
        });

        expect(
            screen.getByTestId('nostrconnect-open-button').textContent,
        ).toContain('接続中…');
        expect(screen.queryByText('リモートサイナーを開いています…')).toBeNull();
    });

    it('direct-open 後にページがバックグラウンドへ移った場合は案内 toast を表示しない', async () => {
        vi.useFakeTimers();
        const assign = vi.fn();
        vi.stubGlobal('location', { assign });
        const uri = 'nostrconnect://client?relay=wss%3A%2F%2Frelay.example.com%2F&name=eHagaki';

        Object.defineProperty(document, 'visibilityState', {
            configurable: true,
            value: 'visible',
        });

        render(LoginDialog, {
            props: {
                ...defaultProps,
                isWaitingNip46NostrConnect: true,
                nip46NostrConnectUri: uri,
            },
        });

        await fireEvent.click(screen.getByTestId('nostrconnect-open-button'));
        Object.defineProperty(document, 'visibilityState', {
            configurable: true,
            value: 'hidden',
        });
        document.dispatchEvent(new Event('visibilitychange'));

        await vi.advanceTimersByTimeAsync(1200);

        expect(
            screen.queryByText('リモートサイナーが開かない場合は、QRコードを読み取るか、接続URIをコピーしてください。'),
        ).toBeNull();
    });

    it('direct-open 案内は pending 終了と URI 再生成で cleanup する', async () => {
        vi.useFakeTimers();
        const assign = vi.fn();
        vi.stubGlobal('location', { assign });
        const uri = 'nostrconnect://client?relay=wss%3A%2F%2Frelay.example.com%2F&name=eHagaki';
        const nextUri = 'nostrconnect://client?relay=wss%3A%2F%2Frelay.next.example.com%2F&name=eHagaki';

        const { rerender } = render(LoginDialog, {
            props: {
                ...defaultProps,
                isWaitingNip46NostrConnect: true,
                nip46NostrConnectUri: uri,
            },
        });

        await fireEvent.click(screen.getByTestId('nostrconnect-open-button'));
        expect(
            screen.getByTestId('nostrconnect-open-button').textContent,
        ).toContain('リモートサイナーを開いています…');

        await rerender({
            ...defaultProps,
            isWaitingNip46NostrConnect: true,
            nip46NostrConnectUri: nextUri,
        });

        expect(
            screen.getByTestId('nostrconnect-open-button').textContent,
        ).toContain('リモートサイナー');

        await vi.advanceTimersByTimeAsync(1200);

        expect(
            screen.queryByText('リモートサイナーが開かない場合は、QRコードを読み取るか、接続URIをコピーしてください。'),
        ).toBeNull();

        await fireEvent.click(screen.getByTestId('nostrconnect-open-button'));
        await vi.advanceTimersByTimeAsync(1200);
        expect(
            screen.getByText('リモートサイナーが開かない場合は、QRコードを読み取るか、接続URIをコピーしてください。'),
        ).toBeTruthy();

        await rerender({
            ...defaultProps,
            isWaitingNip46NostrConnect: false,
            nip46NostrConnectUri: nextUri,
        });

        expect(
            screen.queryByText('リモートサイナーが開かない場合は、QRコードを読み取るか、接続URIをコピーしてください。'),
        ).toBeNull();
        expect(
            screen.getByTestId('nostrconnect-open-button').textContent,
        ).toContain('リモートサイナー');
    });

    it('relay を変更すると新しい relay 一覧で再開始する', async () => {
        const onNostrConnectStart = vi
            .fn<(relays: string[]) => Promise<string | undefined>>()
            .mockResolvedValue(undefined);

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onNostrConnectStart,
            },
        });

        await waitFor(() => {
            expect(onNostrConnectStart).toHaveBeenCalledTimes(1);
        });

        await fireEvent.click(
            screen.getByLabelText('Nostr Connect接続リレー設定の説明'),
        );
        expect(
            await screen.findByText('接続に使用するリレーの候補を設定します。'),
        ).toBeTruthy();
        expect(
            screen.getByText(
                '利用可能なリレーが接続 URI と QR コードに使用されます。候補を変更したら「変更を反映」で再生成してください。',
            ),
        ).toBeTruthy();
        expect(
            screen.getByText(
                'リモートサイナーがリレーの切り替えに対応している場合、接続後に別のリレーへ切り替わることがあります。',
            ),
        ).toBeTruthy();
        const relayInputs = screen.getAllByPlaceholderText('wss://relay.example.com');
        await fireEvent.input(relayInputs[0], {
            target: { value: 'wss://relay.changed.example.com/' },
        });

        await waitFor(() => {
            expect(onNostrConnectStart).toHaveBeenCalledTimes(1);
        });
        await fireEvent.click(screen.getByTestId('nostrconnect-regenerate'));
        await waitFor(() => {
            expect(onNostrConnectStart).toHaveBeenLastCalledWith([
                'wss://relay.changed.example.com/',
                'wss://theforest.nostr1.com/',
                'wss://relay.primal.net/',
                'wss://ephemeral.snowflare.cc/',
            ]);
        });
    });

    it('初期値に戻すで default relay candidates に戻して再開始し、relay 一覧は常に表示する', async () => {
        const onNostrConnectStart = vi
            .fn<(relays: string[]) => Promise<string | undefined>>()
            .mockResolvedValue(undefined);
        const { rerender } = render(LoginDialog, {
            props: {
                ...defaultProps,
                onNostrConnectStart,
            },
        });

        await waitFor(() => {
            expect(onNostrConnectStart).toHaveBeenCalledTimes(1);
        });

        expect(screen.queryByTestId('nostrconnect-active-relays')).toBeNull();
        expect(screen.queryByTestId('nostrconnect-relay-candidates')).toBeNull();

        const relayInputs = screen.getAllByPlaceholderText('wss://relay.example.com');
        await fireEvent.input(relayInputs[0], {
            target: { value: 'wss://relay.changed.example.com/' },
        });

        expect(onNostrConnectStart).toHaveBeenCalledTimes(1);

        await fireEvent.click(screen.getByText('初期値に戻す'));

        await fireEvent.click(screen.getByTestId('nostrconnect-regenerate'));
        await waitFor(() => {
            expect(onNostrConnectStart).toHaveBeenLastCalledWith([
                'wss://nostr.oxtr.dev/',
                'wss://theforest.nostr1.com/',
                'wss://relay.primal.net/',
                'wss://ephemeral.snowflare.cc/',
            ]);
        });

        await rerender({
            ...defaultProps,
            onNostrConnectStart,
            isWaitingNip46NostrConnect: true,
            nip46NostrConnectUri:
                'nostrconnect://client?relay=wss%3A%2F%2Fnostr.oxtr.dev%2F',
        });

        expect(screen.queryByTestId('nostrconnect-active-relays')).toBeNull();
        expect(screen.queryByTestId('nostrconnect-relay-candidates')).toBeNull();
        expect(screen.getByDisplayValue('wss://nostr.oxtr.dev/')).toBeTruthy();
        expect(
            screen.getByDisplayValue('wss://ephemeral.snowflare.cc/'),
        ).toBeTruthy();
    });

    it('invalid relay では validation error を表示して待機を cancel する', async () => {
        const onNostrConnectStart = vi
            .fn<(relays: string[]) => Promise<string | undefined>>()
            .mockResolvedValue(undefined);
        const onNostrConnectCancel = vi.fn();

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onNostrConnectStart,
                onNostrConnectCancel,
            },
        });

        await waitFor(() => {
            expect(onNostrConnectStart).toHaveBeenCalledTimes(1);
        });

        const relayInputs = screen.getAllByPlaceholderText('wss://relay.example.com');
        await fireEvent.input(relayInputs[0], {
            target: { value: 'https://invalid.example.com' },
        });

        expect(
            await screen.findByText('リレーの形式が正しくありません。'),
        ).toBeTruthy();
        expect(onNostrConnectCancel).toHaveBeenCalledTimes(0);
        expect(onNostrConnectStart).toHaveBeenCalledTimes(1);
    });

    it('relay が 0件になると required error を表示して URI を再生成しない', async () => {
        const onNostrConnectStart = vi
            .fn<(relays: string[]) => Promise<string | undefined>>()
            .mockResolvedValue(undefined);
        const onNostrConnectCancel = vi.fn();

        render(LoginDialog, {
            props: {
                ...defaultProps,
                onNostrConnectStart,
                onNostrConnectCancel,
            },
        });

        await waitFor(() => {
            expect(onNostrConnectStart).toHaveBeenCalledTimes(1);
        });

        for (const relayInput of screen.getAllByPlaceholderText('wss://relay.example.com')) {
            await fireEvent.input(relayInput, {
                target: { value: '' },
            });
        }

        expect(
            await screen.findByText('NIP-46 接続には1件以上のリレーが必要です。'),
        ).toBeTruthy();
        expect(onNostrConnectCancel).toHaveBeenCalledTimes(0);
    });

    it('QR タブから bunker タブへ切り替えても待機を cancel せず、戻ると URI 表示を維持する', async () => {
        const onNostrConnectStart = vi
            .fn<(relays: string[]) => Promise<string | undefined>>()
            .mockResolvedValue(undefined);
        const onNostrConnectCancel = vi.fn();
        const uri =
            'nostrconnect://client?relay=wss%3A%2F%2Frelay.example.com%2F&name=eHagaki';

        const { rerender } = render(LoginDialog, {
            props: {
                ...defaultProps,
                onNostrConnectStart,
                onNostrConnectCancel,
                isWaitingNip46NostrConnect: true,
                nip46NostrConnectUri: uri,
            },
        });

        await waitFor(() => {
            expect(onNostrConnectStart).toHaveBeenCalledTimes(1);
        });

        const cancelCallCountBeforeTabSwitch = onNostrConnectCancel.mock.calls.length;
        await fireEvent.click(screen.getByText('bunker:// を入力'));
        expect(onNostrConnectCancel).toHaveBeenCalledTimes(cancelCallCountBeforeTabSwitch);
        expect(screen.getByPlaceholderText('bunker://...')).toBeTruthy();

        await rerender({
            ...defaultProps,
            onNostrConnectStart,
            onNostrConnectCancel,
            isWaitingNip46NostrConnect: true,
            nip46NostrConnectUri: uri,
        });

        await fireEvent.click(screen.getByText('QRコード'));

        expect(onNostrConnectStart).toHaveBeenCalledTimes(1);
        expect(screen.getByDisplayValue(uri)).toBeTruthy();
        expect(screen.queryByPlaceholderText('bunker://...')).toBeNull();

        await fireEvent.click(screen.getByTestId('nostrconnect-regenerate'));
        await waitFor(() => {
            expect(onNostrConnectStart).toHaveBeenCalledTimes(2);
        });
    });

    it('接続コードが最新のときは再生成ボタンを無効化し、relay 編集で再び有効化する', async () => {
        const onNostrConnectStart = vi
            .fn<(relays: string[]) => Promise<string | undefined>>()
            .mockResolvedValue(undefined);
        const uri =
            'nostrconnect://client?relay=wss%3A%2F%2Fnostr.oxtr.dev%2F&relay=wss%3A%2F%2Ftheforest.nostr1.com%2F&relay=wss%3A%2F%2Frelay.primal.net%2F&relay=wss%3A%2F%2Fephemeral.snowflare.cc%2F&name=eHagaki';

        const { rerender } = render(LoginDialog, {
            props: {
                ...defaultProps,
                onNostrConnectStart,
            },
        });

        const regenerateButton = screen.getByTestId(
            'nostrconnect-regenerate',
        ) as HTMLButtonElement;

        expect(regenerateButton.disabled).toBe(false);
        await waitFor(() => {
            expect(onNostrConnectStart).toHaveBeenCalledTimes(1);
        });

        await rerender({
            ...defaultProps,
            onNostrConnectStart,
            isWaitingNip46NostrConnect: true,
            nip46NostrConnectUri: uri,
        });

        expect(
            (screen.getByTestId('nostrconnect-regenerate') as HTMLButtonElement)
                .disabled,
        ).toBe(true);

        const relayInputs = screen.getAllByPlaceholderText(
            'wss://relay.example.com',
        );
        await fireEvent.input(relayInputs[0], {
            target: { value: 'wss://relay.changed.example.com/' },
        });

        expect(
            (screen.getByTestId('nostrconnect-regenerate') as HTMLButtonElement)
                .disabled,
        ).toBe(false);
    });

    it('bunker:// 入力導線は維持される', async () => {
        render(LoginDialog, {
            props: defaultProps,
        });

        await fireEvent.click(screen.getByText('bunker:// を入力'));

        expect(screen.getByPlaceholderText('bunker://...')).toBeTruthy();
        expect(screen.getByText('接続')).toBeTruthy();
    });

    it('表示中の remote error を QR タブに表示する', async () => {
        render(LoginDialog, {
            props: {
                ...defaultProps,
                nip46NostrConnectErrorMessage:
                    'Timed out waiting for switch_relays response',
            },
        });

        expect(
            screen.getByText(
                'リモートサイナーとの接続に失敗しました。接続リレーまたはリモートサイナーの状態を確認してください。',
            ),
        ).toBeTruthy();
    });

    it.each([
        [
            'Remote signer did not return any usable connection relay',
            'リモートサイナーが利用可能な接続リレーを返しませんでした。ブラウザから接続するには、リモートサイナー側の NIP-46 リレー設定に wss:// のリレー、または同じ端末内で利用できるローカルリレーが必要です。',
        ],
        [
            'Could not connect to the local relay specified by the remote signer',
            'リモートサイナーが指定したローカルリレーに接続できませんでした。同じ端末内のローカルリレーを使用する場合は、Citrine などのリレーアプリが起動していることを確認してください。iframe 内で開いている場合は、親フレームでローカルネットワークへのアクセスの許可が必要になることがあります。別端末のリモートサイナーを使用する場合は、共有可能な wss:// のリレーを設定してください。',
        ],
        [
            'Communication could not be verified on the relay selected by the remote signer',
            'リモートサイナーが指定した接続リレーでは通信を確認できませんでした。リレーの状態とリモートサイナーの設定を確認してください。',
        ],
    ])('final relay failure reason %s を専用メッセージへ変換する', async (errorMessage, expectedText) => {
        render(LoginDialog, {
            props: {
                ...defaultProps,
                nip46NostrConnectErrorMessage: errorMessage,
            },
        });

        expect(screen.getByText(expectedText)).toBeTruthy();
    });
});
