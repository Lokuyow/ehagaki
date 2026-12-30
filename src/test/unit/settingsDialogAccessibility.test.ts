import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { createSubscriber } from 'svelte/reactivity';
import { locale, waitLocale } from 'svelte-i18n';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { AnyZapElement } from 'anyzap';
import type { AuthState } from '../../lib/types';

const authMockState = vi.hoisted(() => {
    const initial: AuthState = {
        type: 'none',
        isAuthenticated: false,
        pubkey: '',
        npub: '',
        nprofile: '',
        isValid: false,
        isInitialized: true,
        isExtensionLogin: false,
    };
    let value: AuthState = { ...initial };
    let update: (() => void) | undefined;
    let subscribeFn: (() => void) | undefined;
    return {
        bindSubscriber(sub: () => void, trigger: () => void) {
            subscribeFn = sub;
            update = trigger;
        },
        get value() {
            subscribeFn?.();
            return value;
        },
        set(next: AuthState) {
            value = next;
            update?.();
        },
        reset() {
            value = { ...initial };
            update?.();
        },
    };
});

vi.mock('../../stores/authStore.svelte', async (importOriginal) => {
    const actual = await importOriginal<typeof import('../../stores/authStore.svelte')>();
    return {
        ...actual,
        authState: {
            get value() {
                return authMockState.value;
            },
        },
    };
});

const swStoreState = vi.hoisted(() => {
    const createStore = <T>(initialValue: T) => {
        let value = initialValue;
        const subscribers = new Set<(nextValue: T) => void>();
        return {
            subscribe(run: (nextValue: T) => void) {
                run(value);
                subscribers.add(run);
                return () => subscribers.delete(run);
            },
            set(nextValue: T) {
                value = nextValue;
                subscribers.forEach((subscriber) => subscriber(value));
            },
        };
    };

    return {
        swNeedRefresh: createStore(false),
        swUpdateStatus: createStore<'idle' | 'installing' | 'ready'>('idle'),
        dbUpgradeBlocked: createStore(false),
    };
});

const staleAssetState = vi.hoisted(() => ({
    required: false,
    promptRevision: 0,
    requestPrompt: vi.fn(),
}));

vi.mock('../../stores/swStore.svelte', () => ({
    ...swStoreState,
    swUpdateServiceWorker: vi.fn(),
    swVersionStore: { value: null, set: vi.fn() },
    handleSwUpdate: vi.fn(),
    fetchSwVersion: vi.fn(async () => null),
}));

vi.mock('../../stores/staleAssetReloadStore.svelte', () => ({
    staleAssetReloadState: {
        get required() {
            return staleAssetState.required;
        },
        get promptRevision() {
            return staleAssetState.promptRevision;
        },
    },
    requestStaleReloadPrompt: staleAssetState.requestPrompt,
}));

import '../../i18n';
import SettingsDialog from '../../components/SettingsDialog.svelte';
import SettingsCompressionSection from '../../components/settings/SettingsCompressionSection.svelte';
import SettingsRelaySection from '../../components/settings/SettingsRelaySection.svelte';
import {
    dbUpgradeBlocked,
    handleSwUpdate,
    swNeedRefresh,
    swUpdateStatus,
} from '../../stores/swStore.svelte';
import { isSwUpdatingStore } from '../../stores/relayStore.svelte';
import { settingsStore } from '../../stores/settingsStore.svelte';
import { footerSettingShortcutsStore } from '../../stores/footerSettingShortcutsStore.svelte';
import { themeModeStore } from '../../stores/themeStore.svelte';
import { themeColorStore } from '../../stores/themeColorStore.svelte';

function exactAccessibleName(name: string): RegExp {
    return new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`);
}

async function openSettingsCategory(name: string) {
    await fireEvent.click(screen.getByRole('button', { name: exactAccessibleName(name) }));
    await tick();
}

async function backToSettingsTop(name: '戻る' | 'Back' = '戻る') {
    await fireEvent.click(screen.getByRole('button', { name: exactAccessibleName(name) }));
    await tick();
}

async function goBackAndWaitForPopState(): Promise<void> {
    const popped = new Promise<void>((resolve) => {
        window.addEventListener('popstate', () => resolve(), { once: true });
    });
    history.back();
    await popped;
}

describe('SettingsDialog accessibility', () => {
    it('端末の戻る操作ではカテゴリから設定トップへ戻り、ダイアログは開いたままにする', async () => {
        history.replaceState({ settingsDialogTestBase: true }, '', window.location.href);
        settingsStore.locale = 'ja';
        const onClose = vi.fn();
        render(SettingsDialog, {
            props: { show: true, onClose },
        });
        await tick();
        const dialogModalId = history.state?.modalId;
        expect(typeof dialogModalId).toBe('string');

        await openSettingsCategory('表示');
        expect(history.state?.settingsCategoryDepth).toEqual(expect.any(String));
        expect(screen.getByRole('heading', { name: '表示' })).toBeTruthy();

        await goBackAndWaitForPopState();
        await tick();

        expect(screen.queryByRole('heading', { name: '表示' })).toBeNull();
        expect(screen.getByRole('button', { name: exactAccessibleName('表示') })).toBeTruthy();
        expect(history.state?.modalId).toBe(dialogModalId);
        expect(onClose).not.toHaveBeenCalled();

        await goBackAndWaitForPopState();
        await tick();

        expect(onClose).toHaveBeenCalledOnce();
    });

    it('カテゴリから戻った直後に別のカテゴリを開いても、遅れて届く履歴の戻りで閉じない', async () => {
        // 前のテストの後片付けで始まった戻りを待つ
        await new Promise((resolve) => setTimeout(resolve, 50));
        history.replaceState({ settingsDialogTestBase: true }, '', window.location.href);
        settingsStore.locale = 'ja';
        const onClose = vi.fn();
        render(SettingsDialog, {
            props: { show: true, onClose },
        });
        await tick();
        await openSettingsCategory('表示');

        const returned = new Promise<void>((resolve) => {
            window.addEventListener('popstate', () => resolve(), { once: true });
        });
        await backToSettingsTop();
        await openSettingsCategory('投稿');
        await returned;
        await tick();

        expect(screen.getByRole('heading', { name: '投稿' })).toBeTruthy();
        expect(history.state?.settingsCategoryDepth).toEqual(expect.any(String));
        expect(onClose).not.toHaveBeenCalled();

        await goBackAndWaitForPopState();
        await tick();

        expect(screen.queryByRole('heading', { name: '投稿' })).toBeNull();
        expect(history.state?.modalId).toEqual(expect.any(String));
        expect(onClose).not.toHaveBeenCalled();
    });

    beforeEach(async () => {
        staleAssetState.required = false;
        staleAssetState.promptRevision = 0;
        staleAssetState.requestPrompt.mockReset();
        swUpdateStatus.set('idle');
        swNeedRefresh.set(false);
        dbUpgradeBlocked.set(false);
        authMockState.reset();
        locale.set('ja');
        await waitLocale('ja');
    });

    afterEach(() => {
        themeColorStore.reset();
        footerSettingShortcutsStore.set({ left: null, right: null });
        settingsStore.showMascot = true;
        settingsStore.showFlavorText = true;
        themeModeStore.set('system');
        settingsStore.externalNostrClient = 'nostter';
        settingsStore.locale = 'en';
        settingsStore.failClosedContentWarning = false;
    });

    it('フッターshortcutの左右slotを別々に選択でき、反対slotの重複候補を無効化する', async () => {
        settingsStore.locale = 'ja';
        render(SettingsDialog, {
            props: { show: true, onClose: () => {} },
        });
        await tick();
        await openSettingsCategory('表示');

        const left = screen.getByRole('combobox', { name: '左' }) as HTMLSelectElement;
        const right = screen.getByRole('combobox', { name: '右' }) as HTMLSelectElement;
        expect(Array.from(left.options).map((option) => option.value)).toEqual([
            '', 'notifications', 'language', 'image-quality', 'video-quality', 'theme-mode',
            'media-free-placement', 'hide-mascot', 'hide-flavor-text',
            'quote-notification', 'reply-notification', 'client-tag',
            'fail-closed-content-warning',
        ]);
        expect(
            Array.from(left.options).find(
                (option) => option.value === 'fail-closed-content-warning',
            )?.textContent,
        ).toBe('CW送信形式');
        await fireEvent.change(left, { target: { value: 'language' } });
        await tick();
        expect(footerSettingShortcutsStore.value).toEqual({ left: 'language', right: null });
        expect(Array.from(right.options).find((option) => option.value === 'language')?.disabled).toBe(true);
        await fireEvent.change(right, { target: { value: 'image-quality' } });
        await tick();
        expect(footerSettingShortcutsStore.value).toEqual({ left: 'language', right: 'image-quality' });
        expect(Array.from(left.options).find((option) => option.value === 'image-quality')?.disabled).toBe(true);
        await fireEvent.change(left, { target: { value: '' } });
        await tick();
        expect(footerSettingShortcutsStore.value).toEqual({ left: null, right: 'image-quality' });
        expect(Array.from(right.options).find((option) => option.value === 'image-quality')?.disabled).toBe(false);
    });

    it('fail-closed CW設定は詳細をinfo popoverに示し、canonical storeを切り替える', async () => {
        settingsStore.locale = 'ja';
        settingsStore.failClosedContentWarning = false;
        render(SettingsDialog, {
            props: { show: true, onClose: () => {} },
        });
        await tick();
        await openSettingsCategory('投稿');

        const label = '対応クライアントでのみCW本文を表示';
        expect(screen.getByText(label)).toBeTruthy();
        expect(screen.queryByText(/NIP-36 Sensitive Content/)).toBeNull();
        const infoButton = screen.getByRole('button', { name: 'CW設定の詳細' });
        expect(infoButton).toBeTruthy();
        const toggle = screen.getByRole('switch', { name: label });
        expect(toggle.getAttribute('aria-checked')).toBe('false');

        await fireEvent.click(infoButton);
        await tick();
        expect(screen.getByText(/通常のNIP-36 Content Warningでは、CWに対応していないクライアントで本文がそのまま表示されます/)).toBeTruthy();
        expect(screen.getByText(/CW本文を別のkind 36イベントに分けて送信し/)).toBeTruthy();
        expect(screen.getByText(/この形式に対応したクライアントだけが本文を取得して表示できる/)).toBeTruthy();
        expect(screen.getByText(/Nostrの全文検索で見つからないことがあります/)).toBeTruthy();

        await fireEvent.click(toggle);
        await tick();
        expect(settingsStore.failClosedContentWarning).toBe(true);
        expect(toggle.getAttribute('aria-checked')).toBe('true');
    });

    it('設定名の左にだけ指定アイコンを表示し、装飾として隠す', async () => {
        render(SettingsDialog, {
            props: {
                show: true,
                onClose: () => {},
            },
        });

        await tick();

        const languageIcon = document.querySelector('.lang-btn .language-setting-icon');
        expect(languageIcon?.getAttribute('aria-hidden')).toBe('true');
        expect(languageIcon?.classList.contains('svg-icon')).toBe(true);

        await openSettingsCategory('Display');
        for (const className of [
            'mascot-setting-icon',
            'flavor-setting-icon',
            'color-settings-icon',
            'footer-shortcuts-setting-icon',
        ]) {
            const icon = document.querySelector(`.${className}`);
            expect(icon, className).toBeTruthy();
            expect(icon?.getAttribute('aria-hidden')).toBe('true');
        }
        expect(
            document
                .querySelector('.mascot-setting-icon')
                ?.classList.contains('setting-menu-mask-icon'),
        ).toBe(false);
        expect(
            document.querySelector('.mascot-setting-icon')?.getAttribute('src'),
        ).toContain('ehagaki_icon.svg');
        locale.set('ja');
        await waitLocale('ja');
        expect(document.querySelector('#hide-mascot-label')?.textContent).toBe(
            'きってんを非表示',
        );
        expect(
            screen.getByRole('button', { name: '左上マスコットの説明' }),
        ).toBeTruthy();
        expect(
            document.querySelector('.color-settings-heading .setting-label')
                ?.textContent,
        ).toContain('カラー');

        locale.set('en');
        await waitLocale('en');
        expect(document.querySelector('#hide-mascot-label')?.textContent).toBe(
            'Hide Kit-ten',
        );
        expect(
            screen.getByRole('button', { name: 'Top-left mascot description' }),
        ).toBeTruthy();
        expect(
            document.querySelector('.color-settings-heading .setting-label')
                ?.textContent,
        ).toContain('Color');
        await backToSettingsTop('Back');
        expect(screen.getByRole('button', { name: 'Change' })).toBeTruthy();

        await openSettingsCategory('Media');
        for (const className of [
            'image-quality-icon',
            'video-quality-icon',
            'upload-destination-setting-icon',
            'media-placement-setting-icon',
        ]) {
            const icon = document.querySelector(`.${className}`);
            expect(icon, className).toBeTruthy();
            expect(icon?.getAttribute('aria-hidden')).toBe('true');
        }
        expect(
            document.querySelector('.upload-destination-manage-btn .svg-icon'),
        ).toBeNull();
        expect(screen.getByRole('button', { name: 'Manage' })).toBeTruthy();
        await backToSettingsTop('Back');

        await openSettingsCategory('Posting');
        for (const className of [
            'quote-setting-icon',
            'reply-setting-icon',
            'client-tag-setting-icon',
            'fail-closed-content-warning-setting-icon',
        ]) {
            const icon = document.querySelector(`.${className}`);
            expect(icon, className).toBeTruthy();
            expect(icon?.getAttribute('aria-hidden')).toBe('true');
        }
        await backToSettingsTop('Back');

        await openSettingsCategory('Nostr');
        const relayIcon = document.querySelector('.relay-refresh-setting-icon');
        expect(relayIcon?.getAttribute('aria-hidden')).toBe('true');
        expect(
            document.querySelector(
                '.refresh-relays-profile-btn .setting-menu-icon',
            ),
        ).toBeNull();
        expect(document.querySelector('.relay-toggle-label')).toBeNull();
        const externalIcon = document.querySelector('.external-nostr-client-setting-icon');
        expect(externalIcon?.getAttribute('aria-hidden')).toBe('true');
        expect(
            document.querySelector('#external-nostr-client-label')?.textContent,
        ).toContain('Client for opening posts');
    });

    it('リレー再取得中はボタンのアイコンをスピナーにし、終わったら戻す', async () => {
        let finishRefresh: () => void = () => {};
        const onRefreshRelaysAndProfile = vi.fn(
            () => new Promise<undefined>((resolve) => {
                finishRefresh = () => resolve(undefined);
            }),
        );
        render(SettingsRelaySection, {
            props: { relayConfig: null, onRefreshRelaysAndProfile },
        });
        await tick();

        const button = document.querySelector<HTMLButtonElement>('.refresh-relays-profile-btn');
        expect(button).not.toBeNull();
        expect(button!.querySelector('.rotate-right-icon')).not.toBeNull();
        expect(button!.querySelector('.refresh-spinner')).toBeNull();

        await fireEvent.click(button!);
        await tick();

        expect(onRefreshRelaysAndProfile).toHaveBeenCalledTimes(1);
        expect(button!.disabled).toBe(true);
        expect(button!.getAttribute('aria-busy')).toBe('true');
        expect(button!.querySelector('.refresh-spinner .inline-spinner')).not.toBeNull();
        expect(button!.querySelector('.rotate-right-icon')).toBeNull();

        finishRefresh();
        await Promise.resolve();
        await tick();

        expect(button!.disabled).toBe(false);
        expect(button!.hasAttribute('aria-busy')).toBe(false);
        expect(button!.querySelector('.refresh-spinner')).toBeNull();
        expect(button!.querySelector('.rotate-right-icon')).not.toBeNull();
    });

    it('圧縮ラジオグループが表示ラベルをアクセシブルネームとして持つ', async () => {
        render(SettingsCompressionSection, {
            props: {
                compressionPairs: [[{ value: 'high', label: '高' }]],
                selectedCompression: 'high',
                onCompressionChange: () => {},
                videoCompressionPairs: [[{ value: 'high', label: '高' }]],
                selectedVideoCompression: 'high',
                onVideoCompressionChange: () => {},
            },
        });

        await tick();

        expect(
            screen.getByRole('radiogroup', {
                name: '画像品質',
            }),
        ).toBeTruthy();
        expect(
            screen.getByRole('radiogroup', {
                name: '動画品質',
            }),
        ).toBeTruthy();
    });

    it('圧縮説明ボタンはロケールに応じた名前を持つ', async () => {
        render(SettingsCompressionSection, {
            props: {
                compressionPairs: [[{ value: 'high', label: '高' }]],
                selectedCompression: 'high',
                onCompressionChange: () => {},
                videoCompressionPairs: [[{ value: 'high', label: '高' }]],
                selectedVideoCompression: 'high',
                onVideoCompressionChange: () => {},
            },
        });

        await tick();

        expect(
            screen.getByRole('button', {
                name: '画像圧縮設定の説明',
            }),
        ).toBeTruthy();

        locale.set('en');
        await waitLocale('en');
        cleanup();
        render(SettingsCompressionSection, {
            props: {
                compressionPairs: [[{ value: 'high', label: 'High' }]],
                selectedCompression: 'high',
                onCompressionChange: () => {},
                videoCompressionPairs: [[{ value: 'high', label: 'High' }]],
                selectedVideoCompression: 'high',
                onVideoCompressionChange: () => {},
            },
        });
        await tick();

        expect(
            screen.getByRole('button', {
                name: 'Image compression settings description',
            }),
        ).toBeTruthy();
    });

    it('英語ロケールで通知説明ボタンが自然な英語名を持つ', async () => {
        locale.set('en');
        await waitLocale('en');
        cleanup();

        render(SettingsDialog, {
            props: {
                show: true,
                onClose: () => {},
            },
        });

        await tick();
        await openSettingsCategory('Posting');

        const quoteButton = screen.getByRole('button', {
            name: 'Quote notification settings description',
        });
        const replyButton = screen.getByRole('button', {
            name: 'Reply notification settings description',
        });

        expect(quoteButton).toBeTruthy();
        expect(replyButton).toBeTruthy();
        expect(quoteButton.getAttribute('aria-label')).not.toMatch(/[一-龯ぁ-んァ-ヶ]/);
        expect(replyButton.getAttribute('aria-label')).not.toMatch(/[一-龯ぁ-んァ-ヶ]/);
    });

    it('外部クライアント設定のセレクトとカスタムURL validationを扱える', async () => {
        settingsStore.locale = 'ja';
        settingsStore.externalNostrClient = 'nostter';
        render(SettingsDialog, {
            props: {
                show: true,
                onClose: () => {},
            },
        });

        await tick();
        await openSettingsCategory('Nostr');

        const clientSelect = screen.getByRole('combobox', {
            name: '投稿を開くクライアント',
        }) as HTMLSelectElement;
        expect(Array.from(clientSelect.options).map((option) => option.text)).toEqual([
            'nostter',
            'Jumble',
            'Lumilumi',
            'Primal',
            'njump',
            'カスタム',
        ]);

        await fireEvent.change(clientSelect, { target: { value: 'custom' } });
        await tick();

        const customUrlInput = screen.getByLabelText('カスタムURL');
        expect(customUrlInput).toBeTruthy();
        await fireEvent.input(customUrlInput, {
            target: { value: 'http://example.com/{nevent}' },
        });
        expect(screen.getByRole('alert').textContent).toContain('HTTPS URL');

        await fireEvent.input(customUrlInput, {
            target: { value: 'https://example.com/note/{nevent}' },
        });
        expect(screen.queryByRole('alert')).toBeNull();
        expect(settingsStore.externalNostrClientCustomUrl).toBe(
            'https://example.com/note/{nevent}',
        );

    });

    it('投稿設定スイッチはsettingsStoreと双方向に同期する', async () => {
        settingsStore.locale = 'ja';
        settingsStore.clientTagEnabled = false;
        settingsStore.quoteNotificationEnabled = false;
        settingsStore.replyNotificationEnabled = false;
        render(SettingsDialog, {
            props: { show: true, onClose: () => {} },
        });
        await tick();
        await openSettingsCategory('投稿');

        const cases = [
            ['client-tag-label', 'clientTagEnabled'],
            ['quote-notification-label', 'quoteNotificationEnabled'],
            ['reply-notification-label', 'replyNotificationEnabled'],
        ] as const;
        for (const [labelId, key] of cases) {
            const toggle = document.body.querySelector<HTMLElement>(
                `[role="switch"][aria-labelledby="${labelId}"]`,
            )!;
            expect(toggle.getAttribute('aria-checked')).toBe('false');

            await fireEvent.click(toggle);
            await tick();
            expect(settingsStore[key]).toBe(true);
            expect(localStorage.getItem(key)).toBe('true');

            settingsStore[key] = false;
            await tick();
            expect(toggle.getAttribute('aria-checked')).toBe('false');
        }
    });

    it('不正なカスタムURLは入力欄に残し、保存済みURLを上書きしない', async () => {
        settingsStore.locale = 'ja';
        settingsStore.externalNostrClient = 'custom';
        settingsStore.externalNostrClientCustomUrl = 'https://saved.example/{nevent}';
        render(SettingsDialog, {
            props: { show: true, onClose: () => {} },
        });
        await tick();
        await openSettingsCategory('Nostr');

        const customUrlInput = screen.getByLabelText('カスタムURL') as HTMLInputElement;
        expect(customUrlInput.value).toBe('https://saved.example/{nevent}');

        await fireEvent.input(customUrlInput, {
            target: { value: 'http://bad.example/{nevent}' },
        });
        await tick();
        expect(customUrlInput.value).toBe('http://bad.example/{nevent}');
        expect(screen.getByRole('alert')).toBeTruthy();
        expect(settingsStore.externalNostrClientCustomUrl).toBe('https://saved.example/{nevent}');

        const clientSelect = screen.getByRole('combobox', {
            name: '投稿を開くクライアント',
        }) as HTMLSelectElement;
        await fireEvent.change(clientSelect, { target: { value: 'njump' } });
        await tick();
        expect(settingsStore.externalNostrClient).toBe('njump');
        expect(screen.queryByLabelText('カスタムURL')).toBeNull();
    });

    it('テーマと設定スイッチが表示ラベルをアクセシブルネームとして持つ', async () => {
        class NoopIntersectionObserver {
            observe() {}
            unobserve() {}
            disconnect() {}
            takeRecords() { return []; }
        }
        vi.stubGlobal('IntersectionObserver', NoopIntersectionObserver);
        class NoopResizeObserver {
            observe() {}
            unobserve() {}
            disconnect() {}
        }
        vi.stubGlobal('ResizeObserver', NoopResizeObserver);
        try {
            render(SettingsDialog, {
                props: {
                    show: true,
                    onClose: () => {},
                },
            });

            await tick();
            expect(
                document.body.querySelector('.help-icon')?.getAttribute('aria-hidden'),
            ).toBe('true');

            const themeModeLabel = document.body.querySelector('#theme-mode-label')
                ?.textContent?.trim();
            expect(themeModeLabel).toBeTruthy();
            expect(
                screen.getByRole('radiogroup', {
                    name: themeModeLabel,
                }),
            ).toBeTruthy();

            await openSettingsCategory('Media');
            const mediaFreePlacementLabel = document.body.querySelector(
                '#media-free-placement-label',
            )?.textContent?.trim();
            expect(mediaFreePlacementLabel).toBeTruthy();
            expect(
                screen.getByRole('switch', {
                    name: mediaFreePlacementLabel,
                }),
            ).toBeTruthy();

            await backToSettingsTop('Back');
            await openSettingsCategory('Display');
            const hideMascotLabel = document.body.querySelector('#hide-mascot-label')
                ?.textContent?.trim();
            const hideFlavorTextLabel = document.body.querySelector(
                '#hide-flavor-text-label',
            )?.textContent?.trim();
            expect(hideMascotLabel).toBeTruthy();
            expect(hideFlavorTextLabel).toBeTruthy();
            expect(
                screen.getByRole('switch', {
                    name: hideMascotLabel,
                }),
            ).toBeTruthy();
            expect(
                screen.getByRole('switch', {
                    name: hideFlavorTextLabel,
                }),
            ).toBeTruthy();

            await backToSettingsTop('Back');
            await openSettingsCategory('Posting');
            const quoteNotificationLabel = document.body.querySelector(
                '#quote-notification-label',
            )?.textContent?.trim();
            const replyNotificationLabel = document.body.querySelector(
                '#reply-notification-label',
            )?.textContent?.trim();
            expect(quoteNotificationLabel).toBeTruthy();
            expect(replyNotificationLabel).toBeTruthy();
            expect(
                screen.getByRole('switch', {
                    name: quoteNotificationLabel,
                }),
            ).toBeTruthy();
            expect(
                screen.getByRole('switch', {
                    name: replyNotificationLabel,
                }),
            ).toBeTruthy();
            expect(
                screen.getByRole('switch', {
                    name: /client name|クライアント名|Client tag/i,
                }),
            ).toBeTruthy();

            await backToSettingsTop('Back');
            await openSettingsCategory('About');
            expect(
                document.body.querySelector('.github-icon')?.getAttribute('aria-hidden'),
            ).toBe('true');
            expect(document.body.querySelector('.lang-icon-btn')).toBeNull();
            // 設定はフッターの設定ボタンで閉じるパネルなので、下部の閉じるボタンはない
            expect(document.body.querySelector('.modal-close')).toBeNull();
        } finally {
            vi.unstubAllGlobals();
        }
    });

    it('英語ロケールでもテーマのラジオグループが表示ラベルに合わせて取得できる', async () => {
        locale.set('en');
        await waitLocale('en');

        render(SettingsDialog, {
            props: {
                show: true,
                onClose: () => {},
            },
        });

        await tick();

        expect(
            screen.getByRole('radiogroup', {
                name: 'Mode',
            }),
        ).toBeTruthy();
    });

    it('モードは設定トップで切り替え、表示カテゴリには重ねて置かない', async () => {
        render(SettingsDialog, {
            props: { show: true, onClose: () => {} },
        });
        await tick();

        await fireEvent.click(screen.getByRole('radio', { name: 'Dark' }));
        expect(themeModeStore.set).toHaveBeenLastCalledWith('dark');

        await openSettingsCategory('Display');
        expect(screen.queryByRole('radiogroup', { name: 'Mode' })).toBeNull();
    });

    it('カラー入力は有効なHEXだけを即時反映し、標準へ戻せる', async () => {
        render(SettingsDialog, {
            props: {
                show: true,
                onClose: () => {},
            },
        });
        await tick();
        await openSettingsCategory('Display');

        const accentHex = document.querySelector('#accent-color-input') as HTMLInputElement;
        const accentPicker = accentHex.parentElement?.querySelector(
            'input[type="color"]',
        ) as HTMLInputElement;
        const basePicker = document.querySelector('#base-color-input')
            ?.parentElement?.querySelector('input[type="color"]') as HTMLInputElement;
        const baseHex = document.querySelector('#base-color-input') as HTMLInputElement;

        expect(accentHex).toBeTruthy();
        expect(accentPicker).toBeTruthy();
        expect(basePicker).toBeTruthy();

        await fireEvent.input(accentHex, { target: { value: 'ff0000' } });
        expect(document.documentElement.style.getPropertyValue('--accent-color-user')).toBe('#ff0000');
        expect(window.localStorage.getItem('accentColor')).toBe('#ff0000');
        expect(accentPicker.value).toBe('#ff0000');

        await fireEvent.input(accentHex, { target: { value: '#ff000' } });
        expect(document.documentElement.style.getPropertyValue('--accent-color-user')).toBe('#ff0000');
        expect(window.localStorage.getItem('accentColor')).toBe('#ff0000');
        expect(accentPicker.value).toBe('#ff0000');
        expect(screen.queryByRole('alert')).toBeNull();

        await fireEvent.blur(accentHex);
        expect(screen.getByRole('alert').textContent).toMatch(/6桁のHEXカラー|6-digit HEX/);

        await fireEvent.input(basePicker, { target: { value: '#0000ff' } });
        expect(document.documentElement.style.getPropertyValue('--base-color-user')).toBe('#0000ff');
        expect(window.localStorage.getItem('baseColor')).toBe('#0000ff');
        expect(baseHex.value).toBe('#0000ff');

        await fireEvent.input(baseHex, { target: { value: '#0000f' } });
        expect(document.documentElement.style.getPropertyValue('--base-color-user')).toBe('#0000ff');
        expect(window.localStorage.getItem('baseColor')).toBe('#0000ff');
        expect(basePicker.value).toBe('#0000ff');
        await fireEvent.blur(baseHex);
        expect(screen.getAllByRole('alert')).toHaveLength(2);
        expect(screen.getAllByRole('alert')[1].textContent).toMatch(/6桁のHEXカラー|6-digit HEX/);

        await fireEvent.input(accentHex, { target: { value: '' } });
        await fireEvent.blur(accentHex);
        expect(screen.getAllByRole('alert')).toHaveLength(2);
        expect(screen.getAllByRole('alert')[0].textContent).toMatch(/6桁のHEXカラー|6-digit HEX/);
        expect(document.documentElement.style.getPropertyValue('--accent-color-user')).toBe('#ff0000');
        expect(window.localStorage.getItem('accentColor')).toBe('#ff0000');
        expect(accentPicker.value).toBe('#ff0000');

        await fireEvent.click(screen.getByRole('button', { name: /標準に戻す|Reset to default/ }));
        expect(document.documentElement.style.getPropertyValue('--accent-color-user')).toBe('');
        expect(document.documentElement.style.getPropertyValue('--base-color-user')).toBe('');
        expect(window.localStorage.getItem('accentColor')).toBeNull();
        expect(window.localStorage.getItem('baseColor')).toBeNull();
        expect(baseHex.value).toBe('');
        expect(basePicker.value).toBe('#808080');
    });

    it('作者リンクとGitHubボタンの外部リンク属性が適切に設定される', async () => {
        class NoopIntersectionObserver {
            observe() {}
            unobserve() {}
            disconnect() {}
            takeRecords() { return []; }
        }
        vi.stubGlobal('IntersectionObserver', NoopIntersectionObserver);
        class NoopResizeObserver {
            observe() {}
            unobserve() {}
            disconnect() {}
        }
        vi.stubGlobal('ResizeObserver', NoopResizeObserver);
        try {
            render(SettingsDialog, {
                props: {
                    show: true,
                    onClose: () => {},
                },
            });

            await tick();
            await openSettingsCategory('About');

            const authorLink = document.body.querySelector(
                'a[href="https://lokuyow.github.io/"]',
            );
            expect(authorLink?.getAttribute('rel')).toBe('noopener noreferrer');

            const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);

            const githubButton = screen.getByRole('button', {
                name: 'GitHub Repository',
            });
            fireEvent.click(githubButton);

            expect(openSpy).toHaveBeenCalledWith(
                'https://github.com/Lokuyow/ehagaki',
                '_blank',
                'noopener',
            );
        } finally {
            vi.unstubAllGlobals();
        }
    });

    it('情報カテゴリでは旧Support/Viewボタンの代わりにany-zapが描画され、langがロケールに追従する', async () => {
        class NoopIntersectionObserver {
            observe() {}
            unobserve() {}
            disconnect() {}
            takeRecords() { return []; }
        }
        vi.stubGlobal('IntersectionObserver', NoopIntersectionObserver);
        class NoopResizeObserver {
            observe() {}
            unobserve() {}
            disconnect() {}
        }
        vi.stubGlobal('ResizeObserver', NoopResizeObserver);
        try {
            settingsStore.locale = 'ja';
            locale.set('ja');
            await waitLocale('ja');

            render(SettingsDialog, {
                props: {
                    show: true,
                    onClose: () => {},
                },
            });

            await tick();
            await openSettingsCategory('情報');

            expect(screen.queryByRole('button', { name: 'Support' })).toBeNull();
            expect(screen.queryByRole('button', { name: 'View' })).toBeNull();

            const anyZap = document.body.querySelector('any-zap') as AnyZapElement | null;
            expect(anyZap).toBeTruthy();
            expect(anyZap?.getAttribute('target')).toBe(
                'naddr1qqxnzde4xsunzwpnxymrgwpsqgswcsk8v4qck0deepdtluag3a9rh0jh2d0wh0w9g53qg8a9x2xqvqqrqsqqql8kt67m30',
            );
            expect(anyZap?.getAttribute('to')).toBe(
                'npub1a3pvwe2p3v7mnjz6hle63r628wl9w567aw7u23fzqs062v5vqcqqu3sgh3',
            );
            expect(anyZap?.getAttribute('show')).toBe('row');
            expect(anyZap?.getAttribute('heading')).toBe('Thanks for the Support!');
            expect(anyZap?.getAttribute('lang')).toBe('ja');
            expect(anyZap?.hasAttribute('relays')).toBe(false);
            expect(anyZap?.login).toBe(false);
            expect(anyZap?.getAttribute('login')).toBe('false');
            expect(anyZap?.signer).toBeUndefined();

            settingsStore.locale = 'en';
            locale.set('en');
            await waitLocale('en');
            await tick();

            expect(anyZap?.getAttribute('lang')).toBe('en');
        } finally {
            vi.unstubAllGlobals();
        }
    });

    it('ログイン中アカウントがany-zapのsignerプロパティへ反映され、ログアウトで解除される', async () => {
        class NoopIntersectionObserver {
            observe() {}
            unobserve() {}
            disconnect() {}
            takeRecords() { return []; }
        }
        vi.stubGlobal('IntersectionObserver', NoopIntersectionObserver);
        class NoopResizeObserver {
            observe() {}
            unobserve() {}
            disconnect() {}
        }
        vi.stubGlobal('ResizeObserver', NoopResizeObserver);
        let notifyAuth = () => {};
        const subscribeAuth = createSubscriber((update) => {
            notifyAuth = update;
            return () => {
                notifyAuth = () => {};
            };
        });
        authMockState.bindSubscriber(subscribeAuth, () => notifyAuth());
        const pubkey = 'a'.repeat(64);
        authMockState.set({
            type: 'nip07',
            isAuthenticated: true,
            isValid: true,
            isInitialized: true,
            isExtensionLogin: true,
            pubkey,
            npub: '',
            nprofile: '',
        });
        try {
            settingsStore.locale = 'ja';
            locale.set('ja');
            await waitLocale('ja');

            render(SettingsDialog, {
                props: {
                    show: true,
                    onClose: () => {},
                },
            });

            await tick();
            await openSettingsCategory('情報');

            const anyZap = document.body.querySelector('any-zap') as AnyZapElement | null;
            expect(anyZap).toBeTruthy();
            expect(anyZap?.login).toBe(false);
            expect(anyZap?.signer?.pubkey).toBe(pubkey);

            authMockState.reset();
            await tick();

            expect(anyZap?.signer).toBeUndefined();
            await Promise.resolve();
        } finally {
            authMockState.reset();
            vi.unstubAllGlobals();
        }
    });

    it('外部Shadow DOM内のdialogが開いている間は外側操作とEscapeで設定ダイアログを閉じない', async () => {
        const onClose = vi.fn();
        render(SettingsDialog, {
            props: {
                show: true,
                onClose,
            },
        });
        await tick();

        const externalHost = document.createElement('div');
        const shadow = externalHost.attachShadow({ mode: 'open' });
        const externalDialog = document.createElement('dialog');
        externalDialog.setAttribute('open', '');
        const innerButton = document.createElement('button');
        externalDialog.appendChild(innerButton);
        shadow.appendChild(externalDialog);
        document.body.appendChild(externalHost);

        try {
            const escapeEvent = new KeyboardEvent('keydown', {
                key: 'Escape',
                bubbles: true,
                cancelable: true,
                composed: true,
            });
            innerButton.dispatchEvent(escapeEvent);
            await tick();
            expect(escapeEvent.defaultPrevented).toBe(false);
            expect(onClose).not.toHaveBeenCalled();

            await fireEvent.pointerDown(innerButton);
            await fireEvent.pointerUp(innerButton);
            await tick();
            expect(onClose).not.toHaveBeenCalled();

            externalDialog.removeAttribute('open');
            await fireEvent.keyDown(document, { key: 'Escape' });
            await tick();
            expect(onClose).toHaveBeenCalledOnce();
        } finally {
            externalHost.remove();
        }
    });

    it('更新の状態ごとに文言とボタンを出し分け、「インストール」とは書かない', async () => {
        locale.set('ja');
        await waitLocale('ja');
        settingsStore.locale = 'ja';
        render(SettingsDialog, {
            props: { show: true, onClose: () => {} },
        });
        await tick();
        const status = screen.getByRole('status');
        const expectNoNotice = () => {
            // 読み上げのための要素だけを、空で残す
            expect(screen.getByRole('status')).toBe(status);
            expect(status.textContent).toBe('');
            expect(screen.queryByRole('button', { name: 'アプリを更新' })).toBeNull();
        };
        expectNoNotice();

        const expectNotice = (message: string, disabled: boolean) => {
            const notice = document.querySelector('.settings-header .update-notice');
            expect(screen.getByRole('status')).toBe(status);
            expect(status.textContent).toBe(message);
            const button = screen.getByRole('button', { name: 'アプリを更新' });
            expect(button.hasAttribute('disabled')).toBe(disabled);
            expect(notice?.contains(button)).toBe(true);
            expect(notice?.textContent).not.toContain('インストール');
        };

        swUpdateStatus.set('installing');
        swNeedRefresh.set(true);
        await tick();
        expectNotice('新しいバージョンを準備中…', true);

        swUpdateStatus.set('ready');
        dbUpgradeBlocked.set(true);
        await tick();
        expect(status.textContent).toBe('ほかのタブやウィンドウの eHagaki を閉じると、更新を進められます');
        expect(screen.queryByRole('button', { name: 'アプリを更新' })).toBeNull();

        dbUpgradeBlocked.set(false);
        await tick();
        expectNotice('新しいバージョンがあります', false);

        await fireEvent.click(screen.getByRole('button', { name: 'アプリを更新' }));
        expect(handleSwUpdate).toHaveBeenCalledOnce();
        expect(isSwUpdatingStore.set).toHaveBeenLastCalledWith(true);

        swUpdateStatus.set('idle');
        swNeedRefresh.set(false);
        await tick();
        expectNoNotice();
    });

    it('更新の適用を待つ間は、更新中と示してボタンを押せなくする', async () => {
        const updating = vi.spyOn(isSwUpdatingStore, 'value', 'get').mockReturnValue(true);
        swUpdateStatus.set('ready');
        swNeedRefresh.set(true);
        render(SettingsDialog, {
            props: { show: true, onClose: () => {} },
        });
        await tick();

        expect(screen.getByRole('status').textContent).toBe('Updating…');
        expect(
            screen.getByRole('button', { name: 'Update app' }).hasAttribute('disabled'),
        ).toBe(true);
        updating.mockRestore();
    });

    it('stale中の更新ボタンは通常更新を呼ばずreload promptを要求する', async () => {
        staleAssetState.required = true;
        swUpdateStatus.set('ready');
        swNeedRefresh.set(true);
        render(SettingsDialog, {
            props: {
                show: true,
                onClose: () => {},
            },
        });
        await tick();

        const reloadButton = screen.getByRole('button', { name: 'Reload' });
        expect(screen.getByRole('status').textContent).toBe('Reload required');
        await fireEvent.click(reloadButton);

        expect(staleAssetState.requestPrompt).toHaveBeenCalledOnce();
    });
});
