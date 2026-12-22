import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/svelte';
import { tick } from 'svelte';
import { readable } from 'svelte/store';
import { clearAuthState, updateAuthState } from '../../stores/authStore.svelte';
import { editorState, resetPostStatus } from '../../stores/editorStore.svelte';
import { contentWarningStore } from '../../stores/tagsStore.svelte';
import { settingsStore } from '../../stores/settingsStore.svelte';

const mockTranslate = vi.hoisted(() => (key: string) => {
    const translations: Record<string, string> = {
        'postComponent.upload_image': '画像をアップロード',
        'postComponent.post': '投稿',
        'keyboardButtonBar.custom_emoji': 'カスタム絵文字',
        'keyboardButtonBar.content_warning_toggle': '閲覧注意を切り替え',
        'keyboardButtonBar.poll': 'アンケート',
        'keyboardButtonBar.upload_image_tooltip': '画像をアップロード',
        'keyboardButtonBar.post_tooltip': '投稿',
        'keyboardButtonBar.content_warning_tooltip': '閲覧注意',
        'keyboardButtonBar.poll_tooltip': 'アンケートを作成',
        'keyboardButtonBar.more_menu': 'その他',
        'keyboardButtonBar.more_menu_tooltip': 'その他の操作',
        'keyboardButtonBar.attach_file': 'ファイル添付',
    };

    return translations[key] || key;
});

vi.mock('svelte-i18n', () => ({
    _: readable(mockTranslate),
}));

import KeyboardButtonBarWithProvider from './fixtures/KeyboardButtonBarWithProvider.svelte';

describe('KeyboardButtonBar', () => {
    it('keeps the TOP loader through first acceptance and ends at shared readiness without an extra hold', async () => {
        vi.useFakeTimers();
        editorState.postStatus.sending = true;
        const view = render(KeyboardButtonBarWithProvider, { props: { postLoading: true } });
        const button = screen.getByRole('button', { name: '投稿' });
        expect(button.classList.contains('loading')).toBe(true);
        editorState.postStatus.sending = false;
        editorState.postStatus.success = true;
        await tick();
        await vi.advanceTimersByTimeAsync(1000);
        expect(button.classList.contains('loading')).toBe(true);
        await view.rerender({ postLoading: false });
        expect(button.classList.contains('loading')).toBe(false);
        expect(button.querySelector('.plane-icon')).toBeTruthy();
        // A later state update must not revive the retired loading display.
        editorState.postStatus.completed = true;
        await tick();
        expect(button.classList.contains('loading')).toBe(false);
    });

    it('preserves the 400ms hold on surfaces without shared delivery feedback', async () => {
        vi.useFakeTimers();
        editorState.postStatus.sending = true;
        render(KeyboardButtonBarWithProvider);
        const button = screen.getByRole('button', { name: '投稿' });
        editorState.postStatus.sending = false;
        await tick();
        await vi.advanceTimersByTimeAsync(399);
        expect(button.classList.contains('loading')).toBe(true);
        await vi.advanceTimersByTimeAsync(1);
        expect(button.classList.contains('loading')).toBe(false);
    });

    afterEach(() => {
        vi.useRealTimers();
        document.documentElement.style.removeProperty('--keyboard-height');
        clearAuthState();
        resetPostStatus();
        contentWarningStore.reset();
        settingsStore.failClosedContentWarning = false;
    });

    it('CWアイコンは新CW設定にリアクティブに追従し、投稿ごとのCW状態とは独立する', async () => {
        settingsStore.failClosedContentWarning = false;
        contentWarningStore.set(false);

        const { container } = render(KeyboardButtonBarWithProvider);
        const button = screen.getByRole('button', {
            name: '閲覧注意を切り替え',
        });
        const icon = button.querySelector('.content-warning-icon');

        expect(icon).toBeTruthy();
        expect(icon?.classList.contains('fail-closed-format')).toBe(false);
        expect(button.classList.contains('selected')).toBe(false);

        settingsStore.failClosedContentWarning = true;
        await tick();

        expect(container.querySelector('.content-warning-icon')).toBe(icon);
        expect(icon?.classList.contains('fail-closed-format')).toBe(true);
        expect(button.classList.contains('selected')).toBe(false);

        contentWarningStore.set(true);
        await tick();

        expect(button.classList.contains('selected')).toBe(true);
        expect(icon?.classList.contains('fail-closed-format')).toBe(true);

        settingsStore.failClosedContentWarning = false;
        await tick();

        expect(button.classList.contains('selected')).toBe(true);
        expect(icon?.classList.contains('fail-closed-format')).toBe(false);
    });

    it('button 押下前の pointerdown で focus 移動を抑止する', () => {
        const editor = document.createElement('textarea');
        document.body.append(editor);
        editor.focus();

        render(KeyboardButtonBarWithProvider);

        const button = screen.getByRole('button', { name: 'カスタム絵文字' });
        const event = new Event('pointerdown', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(event, 'pointerType', { value: 'touch' });

        expect(button.dispatchEvent(event)).toBe(false);
        expect(event.defaultPrevented).toBe(true);
        expect(document.activeElement).toBe(editor);
    });

    it('Android で editor が focus 済みかつキーボード非表示の時は一時的に IME 起動を抑止する', async () => {
        vi.useFakeTimers();

        const editor = document.createElement('div');
        editor.className = 'tiptap-editor';
        editor.tabIndex = 0;
        editor.setAttribute('contenteditable', 'true');
        editor.setAttribute('inputmode', 'text');
        editor.setAttribute('virtualkeyboardpolicy', 'auto');
        Object.defineProperty(editor, 'isContentEditable', {
            value: true,
            configurable: true,
        });
        document.body.append(editor);
        editor.focus();

        render(KeyboardButtonBarWithProvider);

        const button = screen.getByRole('button', { name: 'カスタム絵文字' });
        const event = new Event('pointerdown', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(event, 'pointerType', { value: 'touch' });

        expect(button.dispatchEvent(event)).toBe(false);
        expect(event.defaultPrevented).toBe(true);
        expect(document.activeElement).toBe(editor);
        expect(editor.getAttribute('inputmode')).toBe('none');
        expect(editor.getAttribute('virtualkeyboardpolicy')).toBe('auto');

        await vi.runAllTimersAsync();

        expect(editor.getAttribute('inputmode')).toBe('text');
        expect(editor.getAttribute('virtualkeyboardpolicy')).toBe('auto');
        expect(document.activeElement).toBe(editor);
    });

    it('キーボード表示中は editor の入力属性を変更しない', () => {
        document.documentElement.style.setProperty('--keyboard-height', '300px');

        const editor = document.createElement('div');
        editor.className = 'tiptap-editor';
        editor.tabIndex = 0;
        editor.setAttribute('contenteditable', 'true');
        editor.setAttribute('inputmode', 'text');
        editor.setAttribute('virtualkeyboardpolicy', 'auto');
        Object.defineProperty(editor, 'isContentEditable', {
            value: true,
            configurable: true,
        });
        document.body.append(editor);
        editor.focus();

        render(KeyboardButtonBarWithProvider);

        const button = screen.getByRole('button', { name: 'カスタム絵文字' });
        const event = new Event('pointerdown', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(event, 'pointerType', { value: 'touch' });

        expect(button.dispatchEvent(event)).toBe(false);
        expect(editor.getAttribute('inputmode')).toBe('text');
        expect(editor.getAttribute('virtualkeyboardpolicy')).toBe('auto');
        expect(document.activeElement).toBe(editor);
    });

    it('送信中はカスタム絵文字Pickerを開くボタンを無効化する', () => {
        updateAuthState({ type: 'nip46', isValid: true });
        editorState.postStatus.sending = true;

        render(KeyboardButtonBarWithProvider);

        const button = screen.getByRole('button', { name: 'カスタム絵文字' });
        expect(button.hasAttribute('disabled')).toBe(true);
    });

    it('切り替えボタンは状態を aria-pressed で伝える', async () => {
        contentWarningStore.set(false);
        render(KeyboardButtonBarWithProvider);

        const contentWarning = screen.getByRole('button', { name: '閲覧注意を切り替え' });
        const customEmoji = screen.getByRole('button', { name: 'カスタム絵文字' });
        expect(contentWarning.getAttribute('aria-pressed')).toBe('false');
        expect(customEmoji.getAttribute('aria-expanded')).toBe('false');

        contentWarning.click();
        await tick();
        expect(contentWarning.getAttribute('aria-pressed')).toBe('true');
    });

    it('ファイル添付もアンケートも無効または非表示のときはメニューボタンを制御する', () => {
        const { unmount } = render(KeyboardButtonBarWithProvider);
        expect(screen.queryByRole('button', { name: 'その他' })).toBeNull();
        expect(screen.queryByRole('button', { name: 'アンケート' })).toBeNull();
        unmount();

        const view2 = render(KeyboardButtonBarWithProvider, {
            props: { pollAvailable: true, pollDisabled: true },
        });
        expect(screen.getByRole('button', { name: 'その他' }).hasAttribute('disabled')).toBe(true);
        view2.unmount();

        const view3 = render(KeyboardButtonBarWithProvider, {
            props: {
                hasPostingCapability: true,
                fileAttachmentAvailable: true,
                fileAttachmentDisabled: true,
                pollAvailable: true,
                pollDisabled: true,
            },
        });
        expect(screen.getByRole('button', { name: 'その他' }).hasAttribute('disabled')).toBe(true);
        view3.unmount();

        render(KeyboardButtonBarWithProvider, {
            props: {
                hasPostingCapability: false,
                fileAttachmentAvailable: true,
                pollAvailable: true,
                pollDisabled: true,
            },
        });
        expect(screen.getByRole('button', { name: 'その他' }).hasAttribute('disabled')).toBe(true);
    });

    it('ハッシュタグ固定ボタンは無く、右端のその他メニューにファイル添付とアンケートが入る', async () => {
        const onUploadFile = vi.fn();
        const onOpenPollDialog = vi.fn();
        const { container } = render(KeyboardButtonBarWithProvider, {
            props: {
                hasPostingCapability: true,
                fileAttachmentAvailable: true,
                pollAvailable: true,
                onUploadFile,
                onOpenPollDialog,
            },
        });

        expect(screen.queryByRole('button', { name: 'ハッシュタグ固定を切り替え' })).toBeNull();
        expect(screen.queryByRole('button', { name: 'アンケート' })).toBeNull();

        const rightButtons = Array.from(
            container.querySelectorAll('.button-group-right button'),
        );
        expect(rightButtons.at(-1)?.getAttribute('aria-label')).toBe('その他');

        const moreButton = screen.getByRole('button', { name: 'その他' });
        moreButton.click();
        await tick();

        const items = screen.getAllByRole('menuitem');
        expect(items.map((item) => item.textContent?.trim())).toEqual([
            'ファイル添付',
            'アンケート',
        ]);

        items[0].click();
        await tick();
        expect(onUploadFile).toHaveBeenCalledTimes(1);
        expect(moreButton.getAttribute('aria-expanded')).toBe('false');
        expect(screen.queryByRole('menu')?.getAttribute('data-state') ?? 'closed').toBe('closed');

        moreButton.click();
        await tick();
        expect(moreButton.getAttribute('aria-expanded')).toBe('true');
        screen.getByRole('menuitem', { name: 'アンケート' }).click();
        await tick();
        expect(onOpenPollDialog).toHaveBeenCalledExactlyOnceWith(moreButton);
        expect(moreButton.getAttribute('aria-expanded')).toBe('false');
        expect(screen.queryByRole('menu')?.getAttribute('data-state') ?? 'closed').toBe('closed');
    });

    it('ファイル添付を選ぶと、メニューを閉じてその他ボタンへフォーカスを戻す', async () => {
        const onUploadFile = vi.fn();
        render(KeyboardButtonBarWithProvider, {
            props: { hasPostingCapability: true, fileAttachmentAvailable: true, onUploadFile },
        });
        const moreButton = screen.getByRole('button', { name: 'その他' });
        moreButton.focus();
        moreButton.click();
        await tick();
        const item = screen.getByRole('menuitem', { name: 'ファイル添付' });
        item.focus();
        expect(document.activeElement).toBe(item);

        item.click();

        expect(onUploadFile).toHaveBeenCalledTimes(1);
        await vi.waitFor(() => expect(document.activeElement).toBe(moreButton));
    });

    it('一部のメニュー項目だけが無効な場合はメニューを開けて該当項目だけを無効化する', async () => {
        const onUploadFile = vi.fn();
        const onOpenPollDialog = vi.fn();
        const view1 = render(KeyboardButtonBarWithProvider, {
            props: {
                hasPostingCapability: true,
                fileAttachmentAvailable: true,
                fileAttachmentDisabled: true,
                pollAvailable: true,
                pollDisabled: false,
                onUploadFile,
                onOpenPollDialog,
            },
        });

        const more1 = screen.getByRole('button', { name: 'その他' });
        expect(more1.hasAttribute('disabled')).toBe(false);
        more1.click();
        await tick();

        const attachDisabled = screen.getByRole('menuitem', { name: 'ファイル添付' });
        const pollEnabled = screen.getByRole('menuitem', { name: 'アンケート' });
        expect(attachDisabled.getAttribute('aria-disabled')).toBe('true');
        expect(pollEnabled.getAttribute('aria-disabled')).toBe('false');
        attachDisabled.click();
        await tick();
        expect(onUploadFile).not.toHaveBeenCalled();
        view1.unmount();

        render(KeyboardButtonBarWithProvider, {
            props: {
                hasPostingCapability: true,
                fileAttachmentAvailable: true,
                fileAttachmentDisabled: false,
                pollAvailable: true,
                pollDisabled: true,
                onUploadFile,
                onOpenPollDialog,
            },
        });

        const more2 = screen.getByRole('button', { name: 'その他' });
        expect(more2.hasAttribute('disabled')).toBe(false);
        more2.click();
        await tick();

        expect(screen.getByRole('menuitem', { name: 'ファイル添付' }).getAttribute('aria-disabled')).toBe('false');
        const pollDisabled = screen.getByRole('menuitem', { name: 'アンケート' });
        expect(pollDisabled.getAttribute('aria-disabled')).toBe('true');
        pollDisabled.click();
        await tick();
        expect(onOpenPollDialog).not.toHaveBeenCalled();
    });

    it('preservePostPressFocus で preventDefault されても mouse / touch の pointer 操作でメニューを開閉できる', async () => {
        render(KeyboardButtonBarWithProvider, {
            props: {
                hasPostingCapability: true,
                fileAttachmentAvailable: true,
                pollAvailable: true,
            },
        });

        const moreButton = screen.getByRole('button', { name: 'その他' });

        const mouseDown = new Event('pointerdown', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(mouseDown, 'pointerType', { value: 'mouse' });
        Object.defineProperty(mouseDown, 'button', { value: 0 });
        Object.defineProperty(mouseDown, 'ctrlKey', { value: false });
        moreButton.dispatchEvent(mouseDown);
        await tick();
        expect(mouseDown.defaultPrevented).toBe(true);
        expect(moreButton.getAttribute('aria-expanded')).toBe('true');

        const touchDown = new Event('pointerdown', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(touchDown, 'pointerType', { value: 'touch' });
        moreButton.dispatchEvent(touchDown);
        await tick();
        expect(touchDown.defaultPrevented).toBe(true);

        const touchUp = new Event('pointerup', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(touchUp, 'pointerType', { value: 'touch' });
        moreButton.dispatchEvent(touchUp);
        await tick();
        expect(moreButton.getAttribute('aria-expanded')).toBe('false');
    });

    it('投稿ボタンは既定で表示され、内部propで投稿surfaceだけを隠せる', () => {
        const { unmount } = render(KeyboardButtonBarWithProvider);
        expect(screen.getByRole('button', { name: '投稿' })).toBeTruthy();
        unmount();

        render(KeyboardButtonBarWithProvider, { props: { showPostButton: false } });
        expect(screen.queryByRole('button', { name: '投稿' })).toBeNull();
        expect(screen.getByRole('button', { name: 'カスタム絵文字' })).toBeTruthy();
    });
});
