import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { locale, waitLocale } from 'svelte-i18n';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import '../../i18n';
import SettingsDialog from '../../components/SettingsDialog.svelte';
import { configureAppRuntimeEnvironment } from '../../lib/appRuntimeEnvironment';
import { startPwaInstallDetection } from '../../lib/bootstrap/pwaInstallBootstrap';
import {
    pwaInstallStore,
    resetPwaInstallStateForTests,
} from '../../stores/pwaInstallStore.svelte';
import { settingsStore } from '../../stores/settingsStore.svelte';

const IPHONE_USER_AGENT =
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1';
const IPAD_DESKTOP_USER_AGENT =
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15';

type Outcome = 'accepted' | 'dismissed';

let stopDetection: () => void = () => undefined;

function overrideNavigator(name: string, value: unknown) {
    Object.defineProperty(navigator, name, { configurable: true, value });
}

function stubStandaloneDisplayMode() {
    vi.stubGlobal('matchMedia', (query: string) => ({
        matches: query === '(display-mode: standalone)',
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
    }));
}

function dispatchInstallPrompt() {
    let resolveChoice: (choice: { outcome: Outcome }) => void = () => undefined;
    const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
        prompt: vi.fn(async () => undefined),
        userChoice: new Promise<{ outcome: Outcome }>((resolve) => {
            resolveChoice = resolve;
        }),
    });
    window.dispatchEvent(event);
    return { event, choose: (outcome: Outcome) => resolveChoice({ outcome }) };
}

async function openSettings() {
    render(SettingsDialog, { props: { show: true, onClose: () => {} } });
    await tick();
}

const installButton = () => screen.queryByRole('button', { name: 'インストール' });
const isUsable = () => installButton()?.getAttribute('aria-disabled') === 'false';
const stepsButton = () => screen.queryByRole('button', { name: '手順を見る' });

beforeEach(async () => {
    configureAppRuntimeEnvironment({ runtimeKind: 'standalone' });
    settingsStore.locale = 'ja';
    locale.set('ja');
    await waitLocale('ja');
    stopDetection = startPwaInstallDetection();
});

afterEach(() => {
    cleanup();
    stopDetection();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    for (const name of ['userAgent', 'platform', 'maxTouchPoints', 'standalone']) {
        Reflect.deleteProperty(navigator, name);
    }
    configureAppRuntimeEnvironment({ runtimeKind: 'standalone' });
    settingsStore.locale = 'en';
    resetPwaInstallStateForTests();
});

describe('PWA のインストールボタン', () => {
    it('設定を開く前に届いたイベントを使い、設定の一番上にボタンを出す', async () => {
        const { event } = dispatchInstallPrompt();
        expect(event.defaultPrevented).toBe(true);

        await openSettings();

        expect(installButton()).toBeTruthy();
        const body = document.querySelector('.settings-dialog .modal-body');
        expect(body?.firstElementChild?.classList.contains('install-section')).toBe(true);
    });

    it('インストールすると、続けて押しても画面は 1 回だけ開き、ボタンが消える', async () => {
        const { event, choose } = dispatchInstallPrompt();
        await openSettings();

        const button = installButton()!;
        button.focus();
        await fireEvent.click(button);
        await fireEvent.click(button);
        expect(event.prompt).toHaveBeenCalledOnce();

        choose('accepted');
        await vi.waitFor(() => expect(installButton()).toBeNull());
        await vi.waitFor(() =>
            expect(document.activeElement).toBe(screen.getByRole('dialog')),
        );
    });

    it('インストール画面を開いたまま設定を開き直しても、同じイベントを使い回さない', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        const { event, choose } = dispatchInstallPrompt();
        await openSettings();
        await fireEvent.click(installButton()!);
        cleanup();
        await openSettings();
        await fireEvent.click(installButton()!);
        expect(event.prompt).toHaveBeenCalledOnce();
        expect(installButton()).toBeTruthy();
        choose('accepted');
        await vi.waitFor(() => expect(installButton()).toBeNull());
        expect(warn).not.toHaveBeenCalled();
    });

    it('待つ間にほかの操作へ移っていたら、フォーカスを奪わない', async () => {
        const { choose } = dispatchInstallPrompt();
        await openSettings();
        await fireEvent.click(installButton()!);
        const help = screen.getByRole('button', { name: 'Help' });
        help.focus();
        choose('accepted');
        await vi.waitFor(() => expect(installButton()).toBeNull());
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(document.activeElement).toBe(help);
    });

    it('取り消してもボタンは残り、新しいイベントが届くまでブラウザのメニューを案内する', async () => {
        const first = dispatchInstallPrompt();
        await openSettings();
        await fireEvent.click(installButton()!);
        expect(isUsable()).toBe(false);
        first.choose('dismissed');
        await vi.waitFor(() =>
            expect(screen.getByText('ブラウザのメニューからもインストールできます')).toBeTruthy(),
        );
        expect(isUsable()).toBe(false);
        await fireEvent.click(installButton()!);

        const second = dispatchInstallPrompt();
        await tick();
        expect(isUsable()).toBe(true);
        expect(screen.queryByText('ブラウザのメニューからもインストールできます')).toBeNull();
        await fireEvent.click(installButton()!);
        expect(first.event.prompt).toHaveBeenCalledOnce();
        expect(second.event.prompt).toHaveBeenCalledOnce();
    });

    it('選ぶのを待つ間に届いた新しいイベントは消さない', async () => {
        const first = dispatchInstallPrompt();
        await openSettings();
        await fireEvent.click(installButton()!);
        dispatchInstallPrompt();
        first.choose('dismissed');
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(isUsable()).toBe(true);
    });

    it('古い画面の取り消しは、後から開いた画面の状態を変えない', async () => {
        const first = dispatchInstallPrompt();
        await openSettings();
        await fireEvent.click(installButton()!);
        const second = dispatchInstallPrompt();
        await tick();
        await fireEvent.click(installButton()!);
        first.choose('dismissed');
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(pwaInstallStore.promptState).toBe('open');
        second.choose('dismissed');
        await vi.waitFor(() => expect(pwaInstallStore.promptState).toBe('unavailable'));
    });

    it('インストール画面を開けなくても、エラーを外へ出さない', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        const { event } = dispatchInstallPrompt();
        event.prompt.mockRejectedValueOnce(new Error('not allowed'));
        await openSettings();
        await fireEvent.click(installButton()!);
        await vi.waitFor(() => expect(warn).toHaveBeenCalledOnce());
        expect(await screen.findByText('ブラウザのメニューからもインストールできます')).toBeTruthy();
    });

    it('ほかのタブでインストールしたら、このタブのボタンも消え、フォーカスは設定に残る', async () => {
        const { choose } = dispatchInstallPrompt();
        await openSettings();
        installButton()!.focus();
        await fireEvent.click(installButton()!);
        choose('dismissed');
        await screen.findByText('ブラウザのメニューからもインストールできます');
        expect(document.activeElement).toBe(installButton());
        const otherTab = new BroadcastChannel('ehagaki-pwa-install');
        otherTab.postMessage('installed');
        await vi.waitFor(() => expect(installButton()).toBeNull());
        await vi.waitFor(() =>
            expect(document.activeElement).toBe(screen.getByRole('dialog')),
        );
        otherTab.close();
    });

    it.each([
        ['ボタンが出ているとき', true],
        ['ボタンが出ていないとき', false],
    ])('このタブでインストールしたら、ほかのタブへ知らせる（%s）', async (_name, prompted) => {
        if (prompted) dispatchInstallPrompt();
        await openSettings();
        const otherTab = new BroadcastChannel('ehagaki-pwa-install');
        const received = vi.fn();
        otherTab.onmessage = received;
        window.dispatchEvent(new Event('appinstalled'));
        await vi.waitFor(() => expect(received).toHaveBeenCalledOnce());
        expect(installButton()).toBeNull();
        otherTab.close();
    });

    it('ブラウザのメニューからインストールしたときも消え、アンインストール後は出し直す', async () => {
        dispatchInstallPrompt();
        await openSettings();
        window.dispatchEvent(new Event('appinstalled'));
        await tick();
        expect(installButton()).toBeNull();

        dispatchInstallPrompt();
        await tick();
        expect(installButton()).toBeTruthy();
    });

    it('インストールしたアプリとして開いているときは出さない', async () => {
        stubStandaloneDisplayMode();
        dispatchInstallPrompt();
        await openSettings();
        expect(installButton()).toBeNull();
    });

    it('インストールの方法がないブラウザでは出さない', async () => {
        await openSettings();
        expect(installButton()).toBeNull();
        expect(pwaInstallStore.mode).toBeNull();
        expect(stepsButton()).toBeNull();
    });

    it.each(['iframe', 'web-component'] as const)('%s の埋め込みでは出さない', async (runtimeKind) => {
        dispatchInstallPrompt();
        stopDetection();
        configureAppRuntimeEnvironment({ runtimeKind });
        stopDetection = startPwaInstallDetection();
        const { event } = dispatchInstallPrompt();
        expect(event.defaultPrevented).toBe(false);
        await openSettings();
        expect(installButton()).toBeNull();
        expect(stepsButton()).toBeNull();
    });
});

describe('iPhone・iPad の「ホーム画面に追加」の案内', () => {
    it('ボタンを押すと手順を開き、もう一度押すと閉じる', async () => {
        overrideNavigator('userAgent', IPHONE_USER_AGENT);
        await openSettings();

        const button = stepsButton()!;
        const guide = document.getElementById('pwa-install-guide')!;
        expect(button.getAttribute('aria-controls')).toBe(guide.id);
        expect(button.getAttribute('aria-expanded')).toBe('false');
        expect(guide.hidden).toBe(true);

        await fireEvent.click(button);
        expect(button.getAttribute('aria-expanded')).toBe('true');
        expect(guide.hidden).toBe(false);
        expect(guide.querySelectorAll('li')).toHaveLength(3);
        expect(guide.textContent).toContain('「ホーム画面に追加」を選択');
        // iOS 26 以降の Safari では、共有の一覧を「その他」で開かないと出てこない
        expect(guide.textContent).toContain('「その他」をタップ');

        await fireEvent.click(button);
        expect(guide.hidden).toBe(true);
    });

    it('Mac を名乗る iPad でも案内を出し、タッチのない Mac では出さない', async () => {
        overrideNavigator('userAgent', IPAD_DESKTOP_USER_AGENT);
        overrideNavigator('platform', 'MacIntel');
        overrideNavigator('maxTouchPoints', 0);
        expect(pwaInstallStore.mode).toBeNull();
        overrideNavigator('maxTouchPoints', 5);
        expect(pwaInstallStore.mode).toBe('ios-guide');
    });

    it('ホーム画面から開いているときは出さない', async () => {
        overrideNavigator('userAgent', IPHONE_USER_AGENT);
        overrideNavigator('standalone', true);
        await openSettings();
        expect(stepsButton()).toBeNull();
    });
});
