import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/svelte';
import { readable } from 'svelte/store';
import { tick } from 'svelte';

const mockTranslate = vi.hoisted(() => (key: string) => {
    const translations: Record<string, string> = {
        'postComponent.clear_editor': 'エディターをクリア',
        'draft.list_title': '下書き',
        'draft.save': '下書き保存',
        'draft.saved': '下書きを保存しました',
        'balloonMessage.success.compact_post_success': '投稿完了',
        'composerTarget.title': '宛先を指定',
    };

    return translations[key] || key;
});

vi.mock('svelte-i18n', () => ({
    _: readable(mockTranslate),
}));

import HeaderComponent from '../../components/HeaderComponent.svelte';
import { editorState } from '../../stores/editorStore.svelte';
import { configureAppRuntimeEnvironment } from '../../lib/appRuntimeEnvironment';
import { MockStorage } from '../helpers';

describe('HeaderComponent', () => {
    it('celebrates full delivery and accepted timeout restoration without filling to 100%', async () => {
        vi.useFakeTimers();
        const props = { onResetPostContent: vi.fn(), onShowDraftList: vi.fn() };
        const view = render(HeaderComponent, { props: { ...props, deliveryProgress: {
            progress: { id: 1, total: 2, accepted: 2, discovering: false, state: 'complete' as const }, fading: false, fadeMs: 0,
        } } });
        expect(view.container.querySelector('.site-icon')?.classList.contains('mascot-delivery-complete')).toBe(true);
        await view.rerender({ ...props, deliveryProgress: {
            progress: { id: 2, total: 2, accepted: 1, discovering: false, state: 'sending' }, fading: true, fadeMs: 300,
        } });
        expect(view.container.querySelector('.mascot-delivery-complete')).toBeTruthy();
        expect(view.container.querySelector('.mascot-progress-clip')?.getAttribute('style')).toContain('350px');
        // The celebration outlives the delivery row, then ends on its own clock.
        await view.rerender(props);
        expect(view.container.querySelector('.mascot-delivery-complete')).toBeTruthy();
        vi.advanceTimersByTime(700);
        await tick();
        expect(view.container.querySelector('.mascot-delivery-complete')).toBeNull();
        for (const state of ['sending', 'incomplete', 'cancelled'] as const) {
            await view.rerender({ ...props, deliveryProgress: {
                progress: { id: 3, total: 2, accepted: state === 'cancelled' ? 1 : 0, discovering: false, state }, fading: true, fadeMs: 300,
            } });
            expect(view.container.querySelector('.mascot-delivery-complete')).toBeNull();
        }
        await view.rerender(props);
        expect(view.container.querySelector('.mascot-delivery-complete')).toBeNull();
    });
    it('postmarks the stamp with the delivery date, then clears it, and never marks a failed delivery', async () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 0, 5, 12));
        const props = { onResetPostContent: vi.fn(), onShowDraftList: vi.fn() };
        const view = render(HeaderComponent, { props: { ...props, deliveryProgress: {
            progress: { id: 1, total: 2, accepted: 0, discovering: false, state: 'incomplete' as const }, fading: true, fadeMs: 300,
        } } });
        expect(view.container.querySelector('.mascot-postmark')).toBeNull();
        await view.rerender({ ...props, deliveryProgress: {
            progress: { id: 2, total: 2, accepted: 2, discovering: false, state: 'complete' }, fading: false, fadeMs: 0,
        } });
        const postmark = view.container.querySelector('.mascot-postmark');
        expect(postmark?.textContent).toBe('1.5');
        expect(postmark?.getAttribute('aria-hidden')).toBe('true');
        // It outlives the delivery row and the mascot's own celebration.
        await view.rerender(props);
        vi.advanceTimersByTime(700);
        await tick();
        expect(view.container.querySelector('.mascot-postmark')).toBeTruthy();
        vi.advanceTimersByTime(3800);
        await tick();
        expect(view.container.querySelector('.mascot-postmark')).toBeNull();
    });
    it('uses unique artwork IDs and clips the whole mascot from below, leaving discovery indeterminate', async () => {
        const props = { onResetPostContent: vi.fn(), onShowDraftList: vi.fn(), showFlavorText: false };
        const first = render(HeaderComponent, { props: { ...props, deliveryProgress: {
            progress: { id: 1, total: 2, accepted: 1, discovering: false, state: 'sending' as const }, fading: false, fadeMs: 0,
        } } });
        const second = render(HeaderComponent, { props });
        expect(first.container.querySelector('clipPath')?.id).not.toBe(second.container.querySelector('clipPath')?.id);
        expect(first.container.querySelector('.mascot-progress-clip')?.getAttribute('style')).toContain('350px');
        expect(first.container.querySelector('.mascot-progress-base')?.getAttribute('style')).toContain('opacity: 0.15');
        await first.rerender({ ...props, deliveryProgress: {
            progress: { id: 1, total: 1, accepted: 1, discovering: true, state: 'sending' }, fading: false, fadeMs: 0,
        } });
        expect(first.container.querySelector('.mascot-progress-clip')?.getAttribute('style')).toContain('700px');
        expect(first.container.querySelector('[role="progressbar"]')?.hasAttribute('aria-valuenow')).toBe(false);
    });
    it('話している間だけまばたきの印を付け、配信表示の絵は途中で足さずに切り抜いて隠す', async () => {
        const props = { onResetPostContent: vi.fn(), onShowDraftList: vi.fn() };
        const view = render(HeaderComponent, { props });
        const speaking = () => view.container.querySelector('.site-icon')!.classList.contains('mascot-speaking');
        const drawings = Array.from(view.container.querySelectorAll('.site-icon use'));
        expect(drawings).toHaveLength(2);
        expect(view.container.querySelector('.mascot-progress-clip')?.getAttribute('style')).toContain('700px');
        expect(speaking()).toBe(false);
        await view.rerender({ ...props, balloonMessage: { type: 'flavor', message: 'こんにちは' } });
        expect(speaking()).toBe(true);
        // use を足すとその絵だけまばたきし直すため、配信が始まっても同じ要素のままにする
        await view.rerender({ ...props, balloonMessage: { type: 'flavor', message: 'こんにちは' }, deliveryProgress: {
            progress: { id: 1, total: 2, accepted: 1, discovering: false, state: 'sending' as const }, fading: false, fadeMs: 0,
        } });
        const afterDelivery = Array.from(view.container.querySelectorAll('.site-icon use'));
        expect(afterDelivery).toHaveLength(2);
        afterDelivery.forEach((drawing, index) => expect(drawing).toBe(drawings[index]));
        await view.rerender({ ...props, balloonMessage: null });
        expect(speaking()).toBe(false);
    });
    it('まばたきは use の中まで届く指定（自分のクラスと継承される変数）だけで行う', () => {
        const source = readFileSync('src/components/HeaderComponent.svelte', 'utf8');
        const style = source.slice(source.indexOf('<style>'));
        expect(style).toMatch(/\.mascot-eye \{[^}]*animation: var\(--mascot-eye-animation, none\);/);
        // Chrome と Firefox は、外側の祖先を使うセレクターを use の中に当てない
        expect(style).not.toMatch(/[^\s,{}][ >+~]+\.mascot-eye/);
        const names = Array.from(style.matchAll(/--mascot-eye-animation: ([\w-]+)/g), (match) => match[1]);
        expect(names).toHaveLength(2);
        // 変数の中の名前は Svelte が書き換えないので、-global- でないと動きが見つからない
        for (const name of names) expect(style).toContain(`@keyframes -global-${name} {`);
    });
    beforeEach(() => {
        configureAppRuntimeEnvironment({
            storage: new MockStorage(),
            window,
            document,
            domRoot: document,
            styleTarget: document.documentElement,
            layoutTarget: document.body,
            overlayTarget: document.body,
            themeTarget: document.documentElement,
            layoutMode: 'viewport',
            runtimeKind: 'standalone',
        });
    });

    afterEach(() => {
        vi.useRealTimers();
        configureAppRuntimeEnvironment({
            runtimeKind: 'standalone',
            appHomeHref: './',
        });
    });

    it('標準アクセントではきってんの3部分を従来の色で表示する', () => {
        const { container } = render(HeaderComponent, {
            props: {
                onResetPostContent: vi.fn(),
                onShowDraftList: vi.fn(),
                showFlavorText: false,
            },
        });

        const mascot = container.querySelector<SVGElement>('.site-icon')!;
        const fills = Array.from(
            mascot.querySelectorAll<SVGElement>('[data-mascot-part]'),
        ).map((part) => [part.dataset.mascotPart, part.getAttribute('fill')]);

        expect(fills).toEqual([
            ['outer', 'var(--mascot-accent-color, #3FB57E)'],
            ['inner', 'var(--mascot-inner-color, #EDFCF5)'],
            ['face', 'var(--mascot-face-color, #4D524F)'],
            ['face', 'var(--mascot-face-color, #4D524F)'],
            ['face', 'var(--mascot-face-color, #4D524F)'],
        ]);
    });

    it('カスタムアクセントでも3部分を役割別の色変数で描画する', () => {
        const { container } = render(HeaderComponent, {
            props: {
                onResetPostContent: vi.fn(),
                onShowDraftList: vi.fn(),
                showFlavorText: false,
            },
        });

        const mascot = container.querySelector<SVGElement>('.site-icon')!;
        const getFills = () => Array.from(
            mascot.querySelectorAll<SVGElement>('[data-mascot-part]'),
        ).map((part) => part.getAttribute('fill'));

        expect(getFills()).toEqual([
            'var(--mascot-accent-color, #3FB57E)',
            'var(--mascot-inner-color, #EDFCF5)',
            'var(--mascot-face-color, #4D524F)',
            'var(--mascot-face-color, #4D524F)',
            'var(--mascot-face-color, #4D524F)',
        ]);
        expect(new Set(getFills()).size).toBe(3);
    });

    it('通常版では runtime の配信元ホームへ同じタブで戻る', () => {
        configureAppRuntimeEnvironment({
            runtimeKind: 'standalone',
            appHomeHref: '/custom-app/',
        });

        const { container } = render(HeaderComponent, {
            props: {
                onResetPostContent: vi.fn(),
                onShowDraftList: vi.fn(),
                showFlavorText: false,
            },
        });

        const link = container.querySelector<HTMLAnchorElement>('.site-icon-link')!;
        expect(link.getAttribute('href')).toBe('/custom-app/');
        expect(link.getAttribute('target')).toBeNull();
        expect(link.getAttribute('rel')).toBeNull();
        expect(link.getAttribute('href')).not.toBe('https://lokuyow.github.io/ehagaki/');
    });

    it('iframe のきってんは埋め込みURLのまま再読み込みする', async () => {
        const reload = vi.fn();
        const onResetPostContent = vi.fn();
        configureAppRuntimeEnvironment({
            runtimeKind: 'iframe',
            window: { location: { reload } } as unknown as Window,
        });

        const { container } = render(HeaderComponent, {
            props: { onResetPostContent, onShowDraftList: vi.fn(), showFlavorText: false },
        });

        const mascot = screen.getByRole('button', { name: 'ehagaki' });
        expect(mascot.classList.contains('site-icon-link')).toBe(true);
        expect(container.querySelector('a.site-icon-link')).toBeNull();
        await fireEvent.click(mascot);
        expect(reload).toHaveBeenCalledOnce();
        expect(onResetPostContent).not.toHaveBeenCalled();
    });

    it.each([
        ['送信準備中', (busy: boolean) => { editorState.isSubmitPending = busy; }],
        ['送信中', (busy: boolean) => { editorState.postStatus.sending = busy; }],
        ['アップロード中', (busy: boolean) => { editorState.isUploading = busy; }],
    ])('iframe では%sにきってんを押しても何もしない', async (_label, setBusy) => {
        const reload = vi.fn();
        configureAppRuntimeEnvironment({
            runtimeKind: 'iframe',
            window: { location: { reload } } as unknown as Window,
        });
        setBusy(true);
        try {
            render(HeaderComponent, {
                props: { onResetPostContent: vi.fn(), onShowDraftList: vi.fn(), showFlavorText: false },
            });
            await fireEvent.click(screen.getByRole('button', { name: 'ehagaki' }));
        } finally {
            setBusy(false);
        }
        expect(reload).not.toHaveBeenCalled();
    });

    it('Web Component では公式サイトを新しいタブで開く', () => {
        configureAppRuntimeEnvironment({ runtimeKind: 'web-component' });

        const { container } = render(HeaderComponent, {
            props: { onResetPostContent: vi.fn(), onShowDraftList: vi.fn(), showFlavorText: false },
        });

        const link = container.querySelector<HTMLAnchorElement>('a.site-icon-link')!;
        expect(link.getAttribute('href')).toBe('https://lokuyow.github.io/ehagaki/');
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    });

    it.each(['iframe', 'web-component', 'standalone'] as const)('%s でもきってんとは別に右上のクリアボタンを表示する', (runtimeKind) => {
        configureAppRuntimeEnvironment({ runtimeKind });
        render(HeaderComponent, {
            props: { onResetPostContent: vi.fn(), onShowDraftList: vi.fn(), showFlavorText: false },
        });
        expect(screen.getByRole('button', { name: 'エディターをクリア' }).classList.contains('clear-button')).toBe(true);
    });

    it('showMascot=false ではサイトアイコンリンクを表示しない', () => {
        const { container } = render(HeaderComponent, {
            props: {
                onResetPostContent: vi.fn(),
                onShowDraftList: vi.fn(),
                showMascot: false,
                showFlavorText: false,
            },
        });

        expect(container.querySelector('.site-icon-link')).toBeNull();
    });

    it('ヘッダーに下書き保存ボタンがなく、宛先指定ボタンが最右に表示される', async () => {
        const onChooseTarget = vi.fn();
        const onShowDraftList = vi.fn();
        const { container } = render(HeaderComponent, {
            props: {
                onResetPostContent: vi.fn(),
                onShowDraftList,
                onChooseTarget,
                showMascot: false,
                showFlavorText: false,
            },
        });

        const buttons = Array.from(
            container.querySelectorAll('.buttons-container button'),
        );
        expect(screen.queryByRole('button', { name: '下書き保存' })).toBeNull();
        expect(buttons.at(-1)?.getAttribute('aria-label')).toBe('宛先を指定');
        expect(container.querySelector('.choose-target-icon')).toBeTruthy();
        expect(container.textContent).not.toContain('@');

        await fireEvent.click(screen.getByRole('button', { name: '下書き' }));
        expect(onShowDraftList).toHaveBeenCalledOnce();

        await fireEvent.click(screen.getByRole('button', { name: '宛先を指定' }));
        expect(onChooseTarget).toHaveBeenCalledOnce();
    });

    it('header actions button 押下前に focus 移動を抑止し、activeElement を維持する', () => {
        const editor = document.createElement('textarea');
        document.body.append(editor);
        editor.focus();

        const { container } = render(HeaderComponent, {
            props: {
                onResetPostContent: vi.fn(),
                onShowDraftList: vi.fn(),
                showMascot: false,
                showFlavorText: false,
            },
        });

        expect(container.querySelector('.header-actions')).toBeTruthy();

        const button = screen.getByRole('button', { name: '下書き' });
        const event = new MouseEvent('mousedown', { bubbles: true, cancelable: true });

        expect(button.dispatchEvent(event)).toBe(false);
        expect(event.defaultPrevented).toBe(true);
        expect(document.activeElement).toBe(editor);
    });

    it('投稿できない空本文でも canResetPostContent が true ならクリアできる', async () => {
        const onResetPostContent = vi.fn();

        render(HeaderComponent, {
            props: {
                onResetPostContent,
                onShowDraftList: vi.fn(),
                canResetPostContent: true,
                showMascot: false,
                showFlavorText: false,
            },
        });

        await fireEvent.click(screen.getByRole('button', { name: 'エディターをクリア' }));

        expect(onResetPostContent).toHaveBeenCalledOnce();
    });
});
