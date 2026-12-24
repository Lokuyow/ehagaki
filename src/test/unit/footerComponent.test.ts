import { describe, expect, it, vi, beforeEach } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import '../../i18n';
import { locale, waitLocale } from 'svelte-i18n';
import { footerSettingShortcutsStore } from '../../stores/footerSettingShortcutsStore.svelte';
import { notificationStore } from '../../stores/notificationStore.svelte';
import { settingsStore } from '../../stores/settingsStore.svelte';

const footerDisplayState = vi.hoisted(() => ({
    sharedMediaError: null as string | null,
    progressDisplay: null as any,
    imageSizeDisplay: null as any,
    showingInfo: false,
    handleAbortAll: vi.fn(),
}));

const profileStoreState = vi.hoisted(() => ({
    isLoadingProfile: false,
    profileLoaded: false,
}));

const profileDataState = vi.hoisted(() => ({
    profileData: {
        name: '',
        displayName: '',
        picture: '',
        npub: '',
        nprofile: '',
    },
}));

vi.mock('../../lib/hooks/useFooterMiddleDisplay.svelte', () => ({
    useFooterMiddleDisplay: vi.fn(() => footerDisplayState),
}));

vi.mock('../../stores/profileStore.svelte', () => ({
    profileDataStore: {
        get value() {
            return profileDataState.profileData;
        },
        set: vi.fn(),
    },
    profileLoadedStore: {
        get value() {
            return profileStoreState.profileLoaded;
        },
        set: (value: boolean) => {
            profileStoreState.profileLoaded = value;
        },
    },
    isLoadingProfileStore: {
        get value() {
            return profileStoreState.isLoadingProfile;
        },
        set: (value: boolean) => {
            profileStoreState.isLoadingProfile = value;
        },
    },
}));

import { isLoadingProfileStore, profileLoadedStore } from '../../stores/profileStore.svelte';

import FooterComponent from '../../components/FooterComponent.svelte';

describe('FooterComponent', () => {
    beforeEach(async () => {
        footerDisplayState.sharedMediaError = null;
        footerDisplayState.progressDisplay = null;
        footerDisplayState.imageSizeDisplay = null;
        footerDisplayState.showingInfo = false;
        footerDisplayState.handleAbortAll.mockClear();
        profileStoreState.isLoadingProfile = false;
        profileStoreState.profileLoaded = false;
        profileDataState.profileData = {
            name: '',
            displayName: '',
            picture: '',
            npub: '',
            nprofile: '',
        };
        footerSettingShortcutsStore.set({ left: null, right: null });
        notificationStore.selectAccount(null);
        settingsStore.locale = 'ja';
        settingsStore.failClosedContentWarning = false;
        isLoadingProfileStore.set(false);
        profileLoadedStore.set(false);
        locale.set('ja');
        await waitLocale();
    });

    function renderFooter(props?: Partial<Parameters<typeof render>[1]['props']>) {
        return render(FooterComponent, {
            props: {
                isAuthenticated: true,
                isAuthInitialized: true,
                isSwitchingAccount: false,
                swNeedRefresh: false,
                onToggleLogin: vi.fn(),
                onPreloadPostHistoryDialog: vi.fn(),
                onTogglePostHistory: vi.fn(),
                onToggleSettings: vi.fn(),
                onToggleProfile: vi.fn(),
                ...props,
            },
        });
    }

    it('FooterMiddleDisplay が情報表示中なら投稿履歴ボタンを表示しない', () => {
        footerDisplayState.sharedMediaError = '共有メディアエラー';
        footerDisplayState.showingInfo = true;

        renderFooter();

        expect(screen.queryByRole('button', { name: '履歴' })).toBeNull();
        expect(screen.getByText('共有メディアエラー')).toBeTruthy();
    });

    it('更新通知がないときの設定ボタンは通常のアクセシブルネームを持つ', () => {
        const { container } = renderFooter();

        const button = screen.getByRole('button', { name: '設定' });
        expect(button).toBeTruthy();
        expect(button.getAttribute('aria-label')).toBe('設定');
        expect(container.querySelector('.update-indicator')).toBeNull();
    });

    it('更新通知があるときの設定ボタンは更新通知を含むアクセシブルネームを持つ', async () => {
        const onToggleSettings = vi.fn();
        const { container } = renderFooter({
            swNeedRefresh: true,
            onToggleSettings,
        });

        const button = screen.getByRole('button', {
            name: '設定, 新しいバージョンがあります',
        });
        expect(button).toBeTruthy();
        expect(button.getAttribute('aria-label')).toBe(
            '設定, 新しいバージョンがあります',
        );
        expect(container.querySelector('.update-indicator')).toBeTruthy();

        await fireEvent.click(button);

        expect(onToggleSettings).toHaveBeenCalledExactlyOnceWith(true, button);
    });

    it('情報表示なし、かつ認証済みなら投稿履歴ボタンを表示して押下できる', async () => {
        const onTogglePostHistory = vi.fn();

        renderFooter({ onTogglePostHistory });

        const button = screen.getByRole('button', { name: '履歴' });
        expect(button.className).toContain('post-history-btn');
        expect(button.querySelector('.post-history-icon')).toBeTruthy();
        expect(button.querySelector('.footer-panel-close-icon')).toBeNull();
        expect(button.getAttribute('aria-pressed')).toBe('false');

        await fireEvent.click(button);

        expect(onTogglePostHistory).toHaveBeenCalledExactlyOnceWith(true, button);
    });

    it('履歴が開いている間は押下状態と閉じるアイコンで表示し、押すと閉じる要求を出す', async () => {
        const onTogglePostHistory = vi.fn();

        renderFooter({ onTogglePostHistory, postHistoryOpen: true });

        const button = screen.getByRole('button', { name: '履歴' });
        expect(button.getAttribute('aria-pressed')).toBe('true');
        expect(button.dataset.state).toBe('on');
        expect(button.querySelector('.footer-panel-close-icon.svg-icon')).toBeTruthy();
        expect(button.querySelector('.post-history-icon')).toBeNull();

        await fireEvent.click(button);

        expect(onTogglePostHistory).toHaveBeenCalledExactlyOnceWith(false, button);
        // 表示は親の状態に従う（親が閉じるまで押下状態のまま）
        expect(button.getAttribute('aria-pressed')).toBe('true');
        expect(button.querySelector('.footer-panel-close-icon.svg-icon')).toBeTruthy();
    });

    it('通知ボタンも開閉状態をトグルとして伝え、開いている間は閉じるアイコンに差し替える', async () => {
        footerSettingShortcutsStore.set({ left: 'notifications', right: null });
        notificationStore.selectAccount('account-1');
        notificationStore.update('account-1', true);
        const onToggleNotification = vi.fn();

        const view = renderFooter({ onToggleNotification, notificationOpen: false });

        const button = document.querySelector('button.notification-btn') as HTMLButtonElement;
        expect(button.getAttribute('aria-pressed')).toBe('false');
        expect(button.querySelector('.notification-icon')).toBeTruthy();
        expect(button.querySelector('.notification-badge')).toBeTruthy();
        expect(button.querySelector('.footer-panel-close-icon')).toBeNull();

        await fireEvent.click(button);

        expect(onToggleNotification).toHaveBeenCalledExactlyOnceWith(true, button);

        await view.rerender({ notificationOpen: true });
        expect(button.getAttribute('aria-pressed')).toBe('true');
        expect(button.querySelector('.footer-panel-close-icon.svg-icon')).toBeTruthy();
        expect(button.querySelector('.notification-icon')).toBeNull();
        expect(button.querySelector('.notification-badge')).toBeNull();
    });

    it('プロフィールと設定も開いている間は押下状態と閉じるアイコンを表示し、押すと閉じる要求を出す', async () => {
        const onToggleProfile = vi.fn();
        const onToggleSettings = vi.fn();
        isLoadingProfileStore.set(false);
        profileLoadedStore.set(true);
        const view = renderFooter({
            onToggleProfile,
            onToggleSettings,
            profileOpen: false,
            settingsOpen: true,
            swNeedRefresh: true,
        });

        const profile = view.container.querySelector('button.profile-display') as HTMLButtonElement;
        const avatarBefore = profile.querySelector('.profile-picture');
        expect(avatarBefore).toBeTruthy();
        expect(profile.querySelector('.footer-panel-close-icon')).toBeNull();

        await view.rerender({ profileOpen: true });

        const settings = screen.getByRole('button', { name: '設定, 新しいバージョンがあります' });
        expect(profile.getAttribute('aria-pressed')).toBe('true');
        expect(settings.getAttribute('aria-pressed')).toBe('true');
        expect(profile.querySelector('.footer-panel-close-icon.svg-icon')).toBeTruthy();
        expect(profile.querySelector('.footer-panel-toggle-content')?.hasAttribute('hidden')).toBe(true);
        expect(profile.querySelector('.profile-picture')).toBe(avatarBefore);
        expect(settings.querySelector('.footer-panel-close-icon.svg-icon')).toBeTruthy();
        expect(settings.querySelector('.settings-icon')).toBeNull();
        expect(settings.querySelector('.update-indicator')).toBeNull();

        await fireEvent.click(profile);
        await fireEvent.click(settings);

        expect(onToggleProfile).toHaveBeenCalledExactlyOnceWith(false, profile);
        expect(onToggleSettings).toHaveBeenCalledExactlyOnceWith(false, settings);

        await view.rerender({ profileOpen: false });
        expect(profile.querySelector('.footer-panel-close-icon')).toBeNull();
        expect(profile.querySelector('.footer-panel-toggle-content')?.hasAttribute('hidden')).toBe(false);
        expect(profile.querySelector('.profile-picture')).toBe(avatarBefore);
    });

    it('プロフィール初期化中・読込中でもパネルが開いている間は閉じるアイコンを表示する', () => {
        const initView = renderFooter({
            isAuthInitialized: false,
            isAuthenticated: true,
            profileOpen: true,
        });
        const initButton = initView.container.querySelector('button.profile-display') as HTMLButtonElement;
        expect(initButton.querySelector('.footer-panel-close-icon.svg-icon')).toBeTruthy();
        expect(initButton.querySelector('.inline-spinner')).toBeNull();
        cleanup();

        isLoadingProfileStore.set(true);
        profileLoadedStore.set(true);
        const loadingView = renderFooter({
            isAuthInitialized: true,
            isAuthenticated: true,
            profileOpen: true,
        });
        const loadingButton = loadingView.container.querySelector('button.profile-display') as HTMLButtonElement;
        expect(loadingButton.querySelector('.footer-panel-close-icon.svg-icon')).toBeTruthy();
        expect(loadingButton.querySelector('.inline-spinner')).toBeNull();
    });

    it('未ログインのログインボタンはログインページの開閉トグルになり、開いている間はラベルを保って閉じるアイコンを表示する', async () => {
        const onToggleLogin = vi.fn();
        isLoadingProfileStore.set(false);
        const view = renderFooter({ isAuthenticated: false, onToggleLogin });

        const login = view.container.querySelector('button.login-btn') as HTMLButtonElement;
        expect(login.getAttribute('aria-pressed')).toBe('false');
        expect(login.classList.contains('content-iconText')).toBe(true);
        expect(login.querySelector('.login-icon')).toBeTruthy();
        expect(login.querySelector('.btn-text')?.textContent).toBe('ログイン');
        expect(login.querySelector('.footer-panel-close-icon')).toBeNull();
        await fireEvent.click(login);
        expect(onToggleLogin).toHaveBeenCalledExactlyOnceWith(true, login);

        await view.rerender({ loginOpen: true });
        expect(screen.getByRole('button', { name: 'ログイン' })).toBe(login);
        expect(login.getAttribute('aria-pressed')).toBe('true');
        expect(login.classList.contains('content-icon')).toBe(true);
        expect(login.classList.contains('content-iconText')).toBe(false);
        expect(login.querySelector('.footer-panel-close-icon.svg-icon')).toBeTruthy();
        expect(login.querySelector('.login-icon')).toBeNull();
        expect(login.querySelector('.btn-text')).toBeNull();
        await fireEvent.click(login);
        expect(onToggleLogin).toHaveBeenLastCalledWith(false, login);
    });

    it('フッターにパネルの外側判定用の目印を付ける', () => {
        const { container } = renderFooter();
        expect(container.querySelector('.footer-bar')?.hasAttribute('data-app-footer')).toBe(true);
    });

    it('選択したshortcutを直接操作し、設定同期と左右順を保つ', async () => {
        footerSettingShortcutsStore.set({ left: 'language', right: 'image-quality' });
        renderFooter();

        const shortcuts = screen.getAllByRole('button').filter((button) =>
            button.classList.contains('footer-setting-shortcut-button'),
        );
        expect(shortcuts).toHaveLength(2);
        const history = screen.getByRole('button', { name: '履歴' });
        expect(shortcuts[0].getAttribute('aria-label')).toBe('言語: 日本語');
        expect(shortcuts[1].getAttribute('aria-label')).toBe('画像品質: 中');
        expect(shortcuts[0].compareDocumentPosition(history) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(history.compareDocumentPosition(shortcuts[1]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

        const shortcut = shortcuts[0];
        await fireEvent.click(shortcut);
        await tick();
        expect(settingsStore.locale).toBe('en');
        expect(shortcut.getAttribute('aria-label')).toBe('Language: English');
        expect(document.querySelector('[role="dialog"]')).toBeNull();
        expect(document.querySelector('[data-radix-popper-content-wrapper]')).toBeNull();
    });

    it('fail-closed CW shortcutはcanonical settingを直接切り替える', async () => {
        settingsStore.failClosedContentWarning = false;
        footerSettingShortcutsStore.set({
            left: 'fail-closed-content-warning',
            right: null,
        });
        renderFooter();

        const button = screen.getByRole('button', {
            name: 'CW送信形式',
        });
        expect(button.getAttribute('aria-pressed')).toBe('false');
        expect(button.querySelector('.content-warning-standard-icon')).toBeTruthy();
        expect(button.querySelector('.content-warning-hidden-icon')).toBeNull();
        await fireEvent.click(button);
        await tick();

        expect(settingsStore.failClosedContentWarning).toBe(true);
        expect(button.getAttribute('aria-pressed')).toBe('true');
        expect(button.querySelector('.content-warning-hidden-icon')).toBeTruthy();
        expect(button.querySelector('.content-warning-standard-icon')).toBeNull();
        expect(screen.getByText('CW: Sensitive形式')).toBeTruthy();
    });

    it('認証状態にかかわらず空slotは間隔を作らず、status表示中はshortcutも隠す', () => {
        footerSettingShortcutsStore.set({ left: null, right: 'language' });
        const { container } = renderFooter({ isAuthenticated: false });
        expect(container.querySelectorAll('.footer-setting-shortcut-button')).toHaveLength(1);
        expect(container.querySelector('.post-history-btn')).toBeNull();

        footerDisplayState.showingInfo = true;
        cleanup();
        const next = renderFooter({ isAuthenticated: false });
        expect(next.container.querySelectorAll('.footer-setting-shortcut-button')).toHaveLength(0);
        expect(next.container.querySelector('.post-history-btn')).toBeNull();
    });

    it.each([
        { left: 'image-quality', right: 'language' },
        { left: 'language', right: 'image-quality' },
    ] as const)('画像品質のshortcutは認証確認中と未ログインでは出さず、ログインすると選んだ位置に出す: $left/$right', async (slots) => {
        footerSettingShortcutsStore.set(slots);
        const view = renderFooter({ isAuthenticated: false, isAuthInitialized: false });
        const labels = () => Array.from(
            view.container.querySelectorAll('.footer-setting-controls button'),
            (button) => button.getAttribute('aria-label'),
        );
        expect(labels()).toEqual(['言語: 日本語']);

        await view.rerender({ isAuthInitialized: true });
        expect(labels()).toEqual(['言語: 日本語']);
        expect(footerSettingShortcutsStore.value).toEqual(slots);

        await view.rerender({ isAuthenticated: true });
        expect(labels()).toEqual(slots.left === 'image-quality'
            ? ['画像品質: 中', '履歴', '言語: 日本語']
            : ['言語: 日本語', '履歴', '画像品質: 中']);

        await view.rerender({ isAuthenticated: false });
        expect(labels()).toEqual(['言語: 日本語']);
    });

    it('投稿履歴ボタンの hover focus pointerdown で module preload callback を呼ぶ', async () => {
        const onPreloadPostHistoryDialog = vi.fn();

        renderFooter({ onPreloadPostHistoryDialog });

        const button = screen.getByRole('button', { name: '履歴' });

        await fireEvent.mouseEnter(button);
        await fireEvent.focus(button);
        await fireEvent.pointerDown(button);

        expect(onPreloadPostHistoryDialog).toHaveBeenCalledTimes(3);
    });

    it('未認証なら情報表示なしでも投稿履歴ボタンを表示しない', () => {
        renderFooter({ isAuthenticated: false });

        expect(screen.queryByRole('button', { name: '履歴' })).toBeNull();
    });

    it('プロフィールボタンは初期化中・読込中・読込済みでローカライズされた名前を持つ', async () => {
        renderFooter({
            isAuthInitialized: false,
            isAuthenticated: true,
        });

        expect(screen.getByRole('button', { name: 'プロフィール' })).toBeTruthy();

        profileStoreState.isLoadingProfile = true;
        profileStoreState.profileLoaded = true;
        isLoadingProfileStore.set(true);
        profileLoadedStore.set(true);
        cleanup();
        renderFooter({
            isAuthenticated: true,
            isAuthInitialized: true,
        });

        expect(screen.getByRole('button', { name: 'プロフィール' })).toBeTruthy();

        profileStoreState.isLoadingProfile = false;
        profileStoreState.profileLoaded = true;
        isLoadingProfileStore.set(false);
        profileLoadedStore.set(true);
        cleanup();
        renderFooter({
            isAuthenticated: true,
            isAuthInitialized: true,
        });

        expect(screen.getByRole('button', { name: 'プロフィール' })).toBeTruthy();
        expect(screen.getByLabelText('プロフィール画像')).toBeTruthy();

        locale.set('en');
        await waitLocale();
        cleanup();
        renderFooter({
            isAuthenticated: true,
            isAuthInitialized: true,
        });

        expect(screen.getByRole('button', { name: 'Profile' })).toBeTruthy();
        expect(screen.getByLabelText('Profile image')).toBeTruthy();
    });

    it('プロフィール名・画像名が日本語と英語で切り替わる', async () => {
        profileDataState.profileData = {
            name: '',
            displayName: '',
            picture: 'https://example.com/avatar.png',
            npub: '',
            nprofile: '',
        };

        profileStoreState.isLoadingProfile = false;
        profileStoreState.profileLoaded = true;
        isLoadingProfileStore.set(false);
        profileLoadedStore.set(true);
        cleanup();
        renderFooter({
            isAuthenticated: true,
            isAuthInitialized: true,
        });

        expect(screen.getByAltText('プロフィール')).toBeTruthy();

        locale.set('en');
        await waitLocale();
        cleanup();
        renderFooter({
            isAuthenticated: true,
            isAuthInitialized: true,
        });

        expect(screen.getByAltText('Profile')).toBeTruthy();
        expect(screen.queryByAltText('User')).toBeNull();
    });

    it('プロフィール読込中でも profile-display ボタン押下でログアウトダイアログを開ける', async () => {
        const onToggleProfile = vi.fn();
        isLoadingProfileStore.set(true);
        profileLoadedStore.set(true);

        const { container } = renderFooter({ onToggleProfile });
        const button = container.querySelector('button.profile-display');

        expect(button).toBeTruthy();
        expect(button?.className).toContain('loading');
        expect(button?.hasAttribute('disabled')).toBe(false);

        await fireEvent.click(button as HTMLButtonElement);

        expect(onToggleProfile).toHaveBeenCalledExactlyOnceWith(true, button);
    });

    it('アカウント切替中はスピナーを優先し、profile-display を無効化する', async () => {
        const onToggleProfile = vi.fn();
        profileDataState.profileData.picture = 'https://example.com/avatar.png';
        isLoadingProfileStore.set(false);
        profileLoadedStore.set(true);

        const { container } = renderFooter({
            isSwitchingAccount: true,
            onToggleProfile,
        });
        const button = screen.getByRole('button', {
            name: 'アカウントを切り替えています',
        });

        expect(button).toBeTruthy();
        expect(button).toBe(container.querySelector('button.profile-display'));
        expect(button.hasAttribute('disabled')).toBe(true);
        expect(button.getAttribute('aria-busy')).toBe('true');
        expect(container.querySelector('.inline-spinner')).toBeTruthy();
        expect(container.querySelector('.loader-container')).toBeNull();
        expect(container.querySelector('.profile-picture')).toBeNull();

        await fireEvent.click(button);

        expect(onToggleProfile).not.toHaveBeenCalled();
    });

    it('アカウント切替中のアクセシブルネームを英語でも表示する', async () => {
        locale.set('en');
        await waitLocale();

        renderFooter({ isSwitchingAccount: true });

        const button = screen.getByRole('button', { name: 'Switching account' });
        expect(button.getAttribute('aria-label')).toBe('Switching account');
        expect(button.getAttribute('aria-busy')).toBe('true');
    });

    it('プロフィール読込中の profile-display はアバターではなくローダーを表示する', () => {
        isLoadingProfileStore.set(true);
        profileLoadedStore.set(true);

        const { container } = renderFooter();

        expect(container.querySelector('.loading-placeholder')).toBeTruthy();
        expect(container.querySelector('.inline-spinner')).toBeTruthy();
        expect(container.querySelector('.loader-container')).toBeNull();
        expect(container.querySelector('.profile-picture')).toBeNull();
    });

    it('初期化中でも認証済みなら profile-display ボタン押下でログアウトダイアログを開ける', async () => {
        const onToggleProfile = vi.fn();

        const { container } = renderFooter({
            isAuthInitialized: false,
            isAuthenticated: true,
            onToggleProfile,
        });
        const button = container.querySelector('button.profile-display');

        expect(button).toBeTruthy();
        expect(button?.className).toContain('loading');
        expect(button?.className).toContain('default');
        expect(button?.hasAttribute('disabled')).toBe(false);
        expect(container.querySelector('.inline-spinner')).toBeTruthy();
        expect(container.querySelector('.loader-container')).toBeNull();

        await fireEvent.click(button as HTMLButtonElement);

        expect(onToggleProfile).toHaveBeenCalledOnce();
    });

    it('初期化中かつ未認証でも profile-display ボタン押下でログアウトダイアログを開ける', async () => {
        const onToggleProfile = vi.fn();

        const { container } = renderFooter({
            isAuthInitialized: false,
            isAuthenticated: false,
            onToggleProfile,
        });
        const button = container.querySelector('button.profile-display');

        expect(button).toBeTruthy();
        expect(button?.className).toContain('loading');
        expect(button?.className).toContain('default');
        expect(button?.hasAttribute('disabled')).toBe(false);
        expect(container.querySelector('.inline-spinner')).toBeTruthy();
        expect(container.querySelector('.loader-container')).toBeNull();

        await fireEvent.click(button as HTMLButtonElement);

        expect(onToggleProfile).toHaveBeenCalledOnce();
    });
});
