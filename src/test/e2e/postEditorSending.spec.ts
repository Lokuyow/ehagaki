import { devices, expect, test, type Page, type Locator } from '@playwright/test';

async function submissionCount(button: Locator): Promise<number> {
    return button.evaluate(() => (window as any).__postSubmitHarness?.submissions.length ?? 0);
}

async function beginLongPress(page: Page, button: Locator, nativeTouch: boolean) {
    if (nativeTouch) {
        const session = await page.context().newCDPSession(page);
        const box = await button.boundingBox();
        if (!box) throw new Error('No submit button box');
        await session.send('Input.dispatchTouchEvent', {
            type: 'touchStart', touchPoints: [{ x: box.x + box.width / 2, y: box.y + box.height / 2 }],
        });
        return async () => {
            await expect.poll(async () => await submissionCount(button), { timeout: 3_000 }).toBeGreaterThanOrEqual(1);
            await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
            await session.detach();
        };
    }
    // WebKit has no CDP touch hold API. Test the real pointer handler with a
    // synthetic touch pointer, separately from Chromium's native touch input.
    await button.dispatchEvent('pointerdown', { pointerType: 'touch', pointerId: 1, bubbles: true });
    return async () => {
        await expect.poll(async () => await submissionCount(button)).toBe(1);
        await button.dispatchEvent('pointerup', { pointerType: 'touch', pointerId: 1, bubbles: true });
    };
}

async function observeFocus(editor: Locator) {
    await editor.evaluate((element) => {
        const state = { blurs: 0, focusCalls: 0, invalidAttributes: [] as string[] };
        (window as any).__focusObservation = state;
        element.addEventListener('blur', () => state.blurs++);
        element.addEventListener('focus', () => state.focusCalls++);
        new MutationObserver((records) => {
            for (const record of records) {
                const value = element.getAttribute(record.attributeName!);
                if (value === 'none' || value === 'false' || record.oldValue === 'none' || record.oldValue === 'false') {
                    state.invalidAttributes.push(record.attributeName!);
                }
            }
        }).observe(element, { attributes: true, attributeOldValue: true, attributeFilter: ['contenteditable', 'inputmode'] });
    });
}

async function finishSubmission(page: Page, success: boolean) {
    await page.evaluate((ok) => (window as any).__postSubmitHarness.finish(ok), success);
}

async function endComposition(editor: Locator, text: string) {
    await editor.evaluate((element, value) => {
        element.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: value }));
        // Intentionally update after compositionend in this same task. Reading
        // synchronously in that handler would capture the old document.
        element.querySelector('p')!.textContent = value;
        element.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: value }));
    }, text);
}

async function pasteHtml(editor: Locator, html: string, text: string) {
    await editor.evaluate((element, clipboard) => {
        const data = new DataTransfer();
        data.setData('text/plain', clipboard.text);
        data.setData('text/html', clipboard.html);
        const event = new Event('paste', { bubbles: true, cancelable: true });
        Object.defineProperty(event, 'clipboardData', { value: data });
        element.dispatchEvent(event);
    }, { html, text });
}

test('pastes HTML with clipboard plain text and submits the plain content', async ({ page }) => {
    await page.goto('post-editor-sending-playwright.html?withSubmit=1');
    const editor = page.locator('.tiptap-editor');
    await editor.click();

    const plain = '# copied heading\r\n- **copied item**\r\n| A | B |\r\n```ts\r\nconst x = `test`;\r\n```\r\n**literal**\r\nRun `npm test`';
    const expectedPlain = 'copied heading\n- copied item\n| A | B |\nconst x = `test`;\nliteral\nRun npm test';
    const html = '<h2>HTML heading</h2><ul><li>HTML item</li></ul>' +
        '<table><tr><th>HTML column</th></tr><tr><td>HTML cell</td></tr></table>' +
        '<pre><code>HTML code</code></pre><p><strong>HTML bold</strong></p>';
    await pasteHtml(editor, html, plain);
    await expect(editor.locator('p')).toHaveText(expectedPlain.split('\n'));
    await expect(editor.locator('h1, h2, h3, strong, ul, ol, li, table, pre, code, a')).toHaveCount(0);
    const caret = await editor.evaluate((element) => {
        const selection = element.ownerDocument.getSelection();
        const anchor = selection?.anchorNode;
        return {
            insideEditor: anchor !== null && anchor !== undefined && element.contains(anchor),
            atTextEnd: selection?.anchorOffset === (anchor?.textContent?.length ?? -1),
        };
    });
    expect(caret).toEqual({ insideEditor: true, atTextEnd: true });

    const undoModifier = await page.evaluate(() => /Mac|iP(hone|[oa]d)/.test(navigator.platform) ? 'Meta' : 'Control');
    await editor.press(`${undoModifier}+z`);
    await expect(editor).toHaveText('');
    await editor.press(`${undoModifier}+Shift+z`);
    await expect(editor.locator('p')).toHaveText(expectedPlain.split('\n'));

    const button = page.locator('button.post-button');
    await expect(button).toBeEnabled();
    await button.click();
    await expect(page.getByTestId('sending-state')).toHaveText('sending');
    await expect.poll(() => page.evaluate(() => (window as any).__postSubmitHarness.submissions.length)).toBe(1);
    expect(await page.evaluate(() => (window as any).__postSubmitHarness.submissions[0].content))
        .toBe(expectedPlain);
});

test('long-press submits once without losing focus and freezes the document until success', async ({ page, browserName, isMobile }) => {
    await page.goto('post-editor-sending-playwright.html?withSubmit=1');
    const editor = page.locator('.tiptap-editor');
    await editor.click();
    await page.keyboard.type('frozen draft');
    const button = page.locator('button.post-button');
    await expect(button).toBeEnabled();
    await observeFocus(editor);
    const release = await beginLongPress(page, button, browserName === 'chromium' && isMobile);
    await expect(page.getByTestId('sending-state')).toHaveText('sending');
    // Sending must begin before releasing the pointer.
    await expect(editor).toBeFocused();
    await release();
    await expect(editor).toHaveAttribute('contenteditable', 'true');
    await expect(page.getByRole('textbox', { name: '投稿エディター' })).toHaveAttribute('aria-readonly', 'true');
    await expect(page.getByRole('textbox', { name: '投稿エディター' })).not.toHaveAttribute('aria-disabled');
    for (const key of ['x', 'Enter', 'Shift+Enter', 'Backspace', 'Control+z', 'Control+y']) await page.keyboard.press(key);
    for (const type of ['paste', 'cut', 'drop']) {
        await editor.evaluate((element, type) => {
            const transfer = new DataTransfer();
            transfer.setData('text/plain', 'blocked');
            const event = type === 'drop'
                ? new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: transfer })
                : new ClipboardEvent(type, { bubbles: true, cancelable: true, clipboardData: transfer });
            element.dispatchEvent(event);
        }, type);
    }
    await editor.evaluate((element) => {
        const ed = (window as any).__currentEditor;
        ed.view.dispatch(ed.state.tr.insertText('blocked').setMeta('composition', 1));
        element.querySelector('p')!.textContent = 'uncancellable native input';
        element.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertCompositionText', isComposing: true }));
    });
    await expect(editor).toHaveText('frozen draft');
    expect(await page.evaluate(() => (window as any).__currentEditor.state.doc.textContent)).toBe('frozen draft');
    expect(await page.evaluate(() => (window as any).__postSubmitHarness.submissions.length)).toBe(1);
    await finishSubmission(page, true);
    await expect(editor).toHaveText('');
    await expect(editor).toBeFocused();
    expect(await page.evaluate(() => (window as any).__focusObservation)).toEqual({ blurs: 0, focusCalls: 0, invalidAttributes: [] });
});

test('mouse click and keyboard activation still submit once', async ({ page }) => {
    await page.goto('post-editor-sending-playwright.html?withSubmit=1');
    const editor = page.locator('.tiptap-editor');
    const button = page.locator('button.post-button');
    await editor.click();
    await page.keyboard.type('mouse click');
    await expect(button).toBeEnabled();
    await button.click();
    await expect(page.getByTestId('sending-state')).toHaveText('sending');
    expect(await page.evaluate(() => (window as any).__postSubmitHarness.submissions.length)).toBe(1);
    await page.goto('post-editor-sending-playwright.html?withSubmit=1');
    const keyboardEditor = page.locator('.tiptap-editor');
    const keyboardButton = page.locator('button.post-button');
    await keyboardEditor.click();
    await page.keyboard.type('keyboard activation');
    await expect(keyboardButton).toBeEnabled();
    await keyboardButton.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('sending-state')).toHaveText('sending');
    expect(await page.evaluate(() => (window as any).__postSubmitHarness.submissions.length)).toBe(1);
});

test('active composition long-press submits the live document and keeps one intent', async ({ page, browserName, isMobile }) => {
    await page.goto('post-editor-sending-playwright.html?withSubmit=1');
    const editor = page.locator('.tiptap-editor');
    await editor.click();
    const button = page.locator('button.post-button');
    await expect(button).toBeDisabled();
    await editor.dispatchEvent('compositionstart', { data: 'draft' });
    await editor.evaluate((element) => {
        element.querySelector('p')!.textContent = 'draft日本語';
        element.dispatchEvent(new InputEvent('input', {
            bubbles: true,
            inputType: 'insertCompositionText',
            data: '日本語',
            isComposing: true,
        }));
    });
    await expect.poll(() => page.evaluate(() => (window as any).__currentEditor.state.doc.textContent)).toBe('draft日本語');
    await expect(button).toBeEnabled({ timeout: 200 });
    await observeFocus(editor);
    const release = await beginLongPress(page, button, browserName === 'chromium' && isMobile);
    await release();
    await page.evaluate(() => {
        const container = document.querySelector('.editor-container') as any;
        container.__uploadFiles([new File(['blocked'], 'blocked.png', { type: 'image/png' })]);
    });
    await expect(editor.locator('img')).toHaveCount(0);
    await page.evaluate(() => { void (document.querySelector('.editor-container') as any).__submitPost(); });
    await expect(page.getByTestId('sending-state')).toHaveText('sending');
    expect(await page.evaluate(() => (window as any).__postSubmitHarness.submissions.map((p: any) => p.content))).toEqual(['draft日本語']);
    await expect(editor).toHaveText('draft日本語');
    await editor.evaluate((element) => {
        element.querySelector('p')!.textContent = 'draft日本語候補変更';
        element.dispatchEvent(new InputEvent('input', {
            bubbles: true,
            inputType: 'insertCompositionText',
            data: '候補変更',
            isComposing: true,
        }));
    });
    expect(await page.evaluate(() => (window as any).__postSubmitHarness.submissions[0].content)).toBe('draft日本語');
    await endComposition(editor, 'draft日本語候補変更');
    await finishSubmission(page, false);
    await expect(page.getByTestId('sending-state')).toHaveText('idle');
    await expect(editor).toHaveText('draft日本語候補変更');
    await expect(editor).toBeFocused();
    expect(await page.evaluate(() => (window as any).__focusObservation)).toEqual({ blurs: 0, focusCalls: 0, invalidAttributes: [] });
    await page.keyboard.type('再編集');
    await expect(editor).toContainText('再編集');
});

test('active composition success clears immediately and quarantines stale composition', async ({ page, browserName }) => {
    test.skip(browserName !== 'webkit', 'This ordering assertion targets the iPhone composition fallback.');
    await page.goto('post-editor-sending-playwright.html?withSubmit=1');
    const editor = page.locator('.tiptap-editor');
    const isIPhone = await page.evaluate(() => /iPhone/.test(navigator.userAgent));
    await editor.click();
    await editor.pressSequentially('preedit');
    await editor.dispatchEvent('compositionstart', { data: 'preedit' });
    if (isIPhone) await editor.evaluate((element) => {
        element.querySelector('p')!.textContent = 'preedit候補';
        element.dispatchEvent(new InputEvent('input', {
            bubbles: true,
            inputType: 'insertCompositionText',
            data: '候補',
            isComposing: true,
        }));
    });
    await expect.poll(() => page.evaluate(() => (window as any).__currentEditor.state.doc.textContent)).toBe('preedit候補');
    await page.evaluate(() => { void (document.querySelector('.editor-container') as any).__submitPost(); });
    await expect(page.getByTestId('sending-state')).toHaveText('sending');
    expect(await page.evaluate(() => (window as any).__postSubmitHarness.submissions[0].content)).toBe('preedit候補');

    await editor.evaluate((element) => {
        const trace: string[] = [];
        (window as any).__compositionSuccessOrder = trace;
        element.addEventListener('blur', () => trace.push('blur'), true);
        const observer = new MutationObserver(() => {
            if (!element.textContent?.trim()) trace.push('clear');
        });
        observer.observe(element, { childList: true, characterData: true, subtree: true });
        (window as any).__compositionSuccessOrderCleanup = () => observer.disconnect();
    });

    await finishSubmission(page, true);
    await expect(page.getByTestId('sending-state')).toHaveText('idle');
    await expect(editor).toHaveText('');
    if (isIPhone) {
        await expect.poll(() => page.evaluate(() => (window as any).__compositionSuccessOrder)).toEqual(['blur', 'clear']);
        await page.evaluate(() => (window as any).__compositionSuccessOrderCleanup?.());
    }
    for (const type of ['paste', 'cut', 'drop']) {
        await editor.evaluate((element, eventType) => {
            const transfer = new DataTransfer();
            transfer.setData('text/plain', 'blocked');
            const event = eventType === 'drop'
                ? new DragEvent(eventType, { bubbles: true, cancelable: true, dataTransfer: transfer })
                : new ClipboardEvent(eventType, { bubbles: true, cancelable: true, clipboardData: transfer });
            element.dispatchEvent(event);
        }, type);
    }
    await page.evaluate(() => {
        const container = document.querySelector('.editor-container') as any;
        container.__uploadFiles([new File(['blocked'], 'blocked.png', { type: 'image/png' })]);
    });
    await expect(editor.locator('img')).toHaveCount(0);
    await expect(editor).toHaveText('');
    await editor.dispatchEvent('compositionend', { data: 'preedit候補' });
    await editor.dispatchEvent('compositionstart', { data: 'new' });
    await expect(page.getByRole('textbox', { name: '投稿エディター' })).not.toHaveAttribute('aria-readonly', 'true');
    await editor.click();
    await page.keyboard.type('new edit');
    await expect(editor).toContainText('new edit');
    expect(await page.evaluate(() => (window as any).__postSubmitHarness.submissions.length)).toBe(1);
    await expect(page.getByRole('textbox', { name: '投稿エディター' })).not.toHaveAttribute('aria-readonly');
    await editor.click();
    await page.keyboard.type('再編集');
    await expect(editor).toContainText('再編集');
});

test('unfocused submission does not acquire focus on success or failure', async ({ page, browserName, isMobile }) => {
    for (const success of [true, false]) {
        await page.goto('post-editor-sending-playwright.html?withSubmit=1');
        const editor = page.locator('.tiptap-editor');
        await editor.click();
        await page.keyboard.type('unfocused draft');
        await page.getByTestId('toggle-picker').focus();
        await observeFocus(editor);
        const button = page.locator('button.post-button');
        await expect(button).toBeEnabled();
        const release = await beginLongPress(page, button, browserName === 'chromium' && isMobile);
        await expect(page.getByTestId('sending-state')).toHaveText('sending');
        await release();
        await finishSubmission(page, success);
        await expect(page.getByTestId('sending-state')).toHaveText('idle');
        await expect(editor).not.toBeFocused();
        await expect(editor).toHaveText(success ? '' : 'unfocused draft');
        expect(await page.evaluate(() => (window as any).__focusObservation.focusCalls)).toBe(0);
    }
});

test('composition intent transfers to secret confirmation and is consumed or cancelled once', async ({ page }) => {
    // Deliberately invalid checksum: exercises detection without containing a key.
    const detectedText = `nsec1${'q'.repeat(58)}`;
    for (const confirm of [false, true]) {
        await page.goto('post-editor-sending-playwright.html?withSubmit=1');
        const editor = page.locator('.tiptap-editor');
        await editor.click();
        await page.keyboard.type('draft');
        await expect(page.locator('button.post-button')).toBeEnabled({ timeout: 200 });
        await editor.dispatchEvent('compositionstart');
        await editor.evaluate((element, value) => {
            element.querySelector('p')!.textContent = value;
            element.dispatchEvent(new InputEvent('input', {
                bubbles: true,
                inputType: 'insertCompositionText',
                data: value,
                isComposing: true,
            }));
        }, detectedText);
        await page.evaluate(() => { void (document.querySelector('.editor-container') as any).__submitPost(); });
        const dialog = page.locator('.secretkey-warning-dialog');
        await expect(dialog).toBeVisible();
        await expect(page.getByTestId('submit-pending')).toHaveText('idle');
        await page.evaluate(() => { void (document.querySelector('.editor-container') as any).__submitPost(); });
        expect(await page.evaluate(() => (window as any).__postSubmitHarness.submissions.length)).toBe(0);
        // The confirmation owns its snapshot, not the mutable editor document.
        await page.evaluate(() => (window as any).__currentEditor.commands.setContent('<p>changed after dialog</p>'));
        await editor.dispatchEvent('compositionend', { data: detectedText });
        await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => resolve())));
        await dialog.getByRole('button', { name: confirm ? 'このまま投稿' : 'キャンセル', exact: true }).click();
        await expect(dialog).not.toBeVisible();
        if (confirm) {
            await expect(page.getByTestId('sending-state')).toHaveText('sending');
            expect(await page.evaluate((expected) => {
                const sent = (window as any).__postSubmitHarness.submissions;
                return sent.length === 1 && sent[0].content === expected;
            }, detectedText)).toBe(true);
            await finishSubmission(page, true);
            await expect(editor).toHaveText('');
        } else {
            expect(await page.evaluate(() => (window as any).__postSubmitHarness.submissions.length)).toBe(0);
            await expect(editor).toHaveText('changed after dialog');
        }
    }
});

for (const reason of ['empty', 'revoked', 'destroyed'] as const) {
    test(`does not start immediate composition submission when ${reason}`, async ({ page }) => {
        await page.goto('post-editor-sending-playwright.html?withSubmit=1');
        const editor = page.locator('.tiptap-editor');
        await editor.click();
        await page.keyboard.type('draft');
        await expect(page.locator('button.post-button')).toBeEnabled();
        if (reason === 'empty') {
            await page.evaluate(() => (window as any).__currentEditor.commands.clearContent());
        } else if (reason === 'destroyed') {
            await page.getByTestId('unmount-editor').evaluate((el: HTMLButtonElement) => el.click());
        } else {
            await page.getByTestId('revoke-posting').evaluate((el: HTMLButtonElement) => el.click());
        }
        if (reason !== 'destroyed') {
            await page.evaluate(() => { void (document.querySelector('.editor-container') as any).__submitPost(); });
        }
        await expect(page.getByTestId('submit-pending')).toHaveText('idle');
        expect(await page.evaluate(() => (window as any).__postSubmitHarness.submissions.length)).toBe(0);
    });
}

test('content warning reason stays above the keyboard across composer focus changes', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.addInitScript(() => {
        Object.defineProperties(window.visualViewport!, {
            height: { configurable: true, value: 800 },
            offsetTop: { configurable: true, value: 0 },
        });
    });
    await page.goto('app-composer-picker-playwright.html');
    const editor = page.locator('.tiptap-editor');
    const reason = page.getByRole('textbox', { name: 'Content Warning理由' });
    await page.getByRole('button', { name: 'Content Warning切り替え', exact: true }).click();
    await expect(reason).toBeVisible();

    const setKeyboardOpen = async (open: boolean) => {
        await page.evaluate((height) => {
            Object.defineProperty(window.visualViewport!, 'height', { configurable: true, value: height });
            window.visualViewport!.dispatchEvent(new Event('resize'));
        }, open ? 500 : 800);
    };
    const expectKeyboardLayout = async (barBottom: number) => {
        await expect.poll(() => page.evaluate(() => {
            const bar = document.querySelector<HTMLElement>('.footer-button-bar')!;
            const reasonContainer = document.querySelector<HTMLElement>('.reason-input-container')!;
            const barRect = bar.getBoundingClientRect();
            const reasonRect = reasonContainer.getBoundingClientRect();
            return {
                barBottom: Math.round(barRect.bottom),
                reasonBottom: Math.round(reasonRect.bottom),
                barTop: Math.round(barRect.top),
                height: document.documentElement.style.getPropertyValue('--keyboard-height'),
            };
        })).toEqual({ barBottom, reasonBottom: barBottom - 50, barTop: barBottom - 50, height: barBottom === 500 ? '300px' : '0px' });
    };

    // Start in the reason field, then transfer focus without another viewport
    // resize: focus events alone must preserve both fixed overlays.
    await reason.click();
    await setKeyboardOpen(true);
    await expectKeyboardLayout(500);
    await reason.fill('理由');
    await expect(reason).toBeFocused();
    await editor.click();
    await expect(editor).toBeFocused();
    await expectKeyboardLayout(500);
    await reason.click();
    await expect(reason).toBeFocused();
    await expectKeyboardLayout(500);
    await expect(reason).toHaveValue('理由');

    await setKeyboardOpen(false);
    await expectKeyboardLayout(734);
});

// Sample every frame for a while after a keyboard change: the editor area must
// never separate from the bar, and nothing above the editor may shift or
// overflow sideways (the page must not scroll).
async function sampleBottomLayout(page: Page, change: () => Promise<void>) {
    await page.evaluate(() => {
        const bar = document.querySelector<HTMLElement>('.footer-button-bar')!;
        const header = document.querySelector<HTMLElement>('.header-container')!;
        const root = document.scrollingElement!;
        const frames: { gap: number; bottom: number; headerTop: number; overflowX: number }[] = [];
        const start = performance.now();
        const sample = () => {
            const barRect = bar.getBoundingClientRect();
            frames.push({
                gap: Math.round(barRect.top - document.querySelector('.main-content')!.getBoundingClientRect().bottom),
                bottom: Math.round(barRect.bottom),
                headerTop: Math.round(header.getBoundingClientRect().top),
                overflowX: root.scrollWidth - root.clientWidth,
            });
            if (performance.now() - start < 700) requestAnimationFrame(sample);
        };
        (window as any).__bottomLayoutFrames = frames;
        requestAnimationFrame(sample);
    });
    await change();
    return page.evaluate(async () => {
        await new Promise<void>(resolve => setTimeout(resolve, 750));
        const frames = (window as any).__bottomLayoutFrames as { gap: number; bottom: number; headerTop: number; overflowX: number }[];
        const bar = document.querySelector<HTMLElement>('.footer-button-bar')!;
        return {
            duration: getComputedStyle(bar).transitionDuration,
            maxGap: Math.max(...frames.map(frame => frame.gap)),
            headerTops: [...new Set(frames.map(frame => frame.headerTop))],
            maxOverflowX: Math.max(...frames.map(frame => frame.overflowX)),
            bottoms: frames.map(frame => frame.bottom),
            last: frames.at(-1)!,
        };
    });
}

test('keyboard button bar opens with the editor area and slides down with the keyboard when closing', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.addInitScript(() => {
        Object.defineProperties(window.visualViewport!, {
            height: { configurable: true, value: 800 },
            offsetTop: { configurable: true, value: 0 },
        });
    });
    await page.goto('app-composer-picker-playwright.html');
    await page.locator('.tiptap-editor').click();

    const setViewport = (height: number, offsetTop: number, type: 'resize' | 'scroll') => page.evaluate(({ height, offsetTop, type }) => {
        Object.defineProperties(window.visualViewport!, {
            height: { configurable: true, value: height },
            offsetTop: { configurable: true, value: offsetTop },
        });
        window.visualViewport!.dispatchEvent(new Event(type));
    }, { height, offsetTop, type });

    // The root follows the visual viewport here, so shrinking later would move
    // the whole page: opening moves the bar with the editor area in one frame.
    const opened = await sampleBottomLayout(page, () => setViewport(500, 0, 'resize'));
    expect(opened.duration).toBe('0s');
    expect(opened.maxGap).toBeLessThanOrEqual(0);
    expect(opened.last).toMatchObject({ gap: 0, bottom: 500 });
    expect(opened.maxOverflowX).toBe(0);

    // A pan keeps the bar on the visible bottom without a slide.
    await setViewport(500, 40, 'scroll');
    await expect.poll(() => page.evaluate(() => [
        getComputedStyle(document.querySelector('.footer-button-bar')!).transitionDuration,
        Math.round(document.querySelector('.footer-button-bar')!.getBoundingClientRect().bottom),
    ])).toEqual(['0s', 540]);
    await setViewport(500, 0, 'scroll');
    await expect.poll(() => page.evaluate(() => Math.round(
        document.querySelector('.footer-button-bar')!.getBoundingClientRect().top
            - document.querySelector('.main-content')!.getBoundingClientRect().bottom,
    ))).toBe(0);

    // Closing: the bar follows the keyboard down over the editor area that has already grown.
    const closed = await sampleBottomLayout(page, () => setViewport(800, 0, 'resize'));
    expect(closed.duration).toBe('0.25s');
    expect(closed.bottoms.some(bottom => bottom < 734)).toBe(true);
    expect(closed.maxGap).toBeLessThanOrEqual(0);
    expect(closed.last).toMatchObject({ gap: 0, bottom: 734 });
    expect(closed.maxOverflowX).toBe(0);
});

test('Android Chrome tab slides the bar up before shrinking the editor area without shifting the page @android-chrome', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'android-chromium', 'Uses the Android Chrome VirtualKeyboard overlay path.');
    await page.addInitScript(() => {
        (window as any).__keyboardHeight = 0;
        const keyboard = (navigator as any).virtualKeyboard as EventTarget;
        Object.defineProperty(keyboard, 'boundingRect', {
            configurable: true,
            get() {
                const height = (window as any).__keyboardHeight as number;
                return new DOMRect(0, window.innerHeight - height, window.innerWidth, height);
            },
        });
    });
    await page.goto('app-composer-picker-playwright.html');
    await page.locator('.tiptap-editor').click();
    const viewportHeight = await page.evaluate(() => window.innerHeight);

    const setKeyboard = (height: number) => page.evaluate((height) => {
        (window as any).__keyboardHeight = height;
        (navigator as any).virtualKeyboard.dispatchEvent(new Event('geometrychange'));
    }, height);

    const opened = await sampleBottomLayout(page, () => setKeyboard(300));
    expect(opened.duration).toBe('0.25s');
    expect(opened.bottoms.some(bottom => bottom > viewportHeight - 300)).toBe(true);
    expect(opened.maxGap).toBeLessThanOrEqual(0);
    expect(opened.last).toMatchObject({ gap: 0, bottom: viewportHeight - 300 });
    // Shrinking the editor area after the slide must not move anything above it.
    expect(opened.headerTops).toHaveLength(1);
    expect(opened.maxOverflowX).toBe(0);

    const closed = await sampleBottomLayout(page, () => setKeyboard(0));
    expect(closed.duration).toBe('0.25s');
    expect(closed.maxGap).toBeLessThanOrEqual(0);
    expect(closed.last).toMatchObject({ gap: 0, bottom: viewportHeight - 66 });
    expect(closed.headerTops).toHaveLength(1);
    expect(closed.maxOverflowX).toBe(0);
});

test('focusing the empty editor resizes the composer in the same frame without overflow or a header shift', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.addInitScript(() => {
        (window as any).__windowErrors = [];
        window.addEventListener('error', event => (window as any).__windowErrors.push(event.message));
        Object.defineProperties(window.visualViewport!, {
            height: { configurable: true, value: 800 },
            offsetTop: { configurable: true, value: 0 },
        });
    });
    await page.goto('app-composer-picker-playwright.html');
    const editor = page.locator('.tiptap-editor');
    await expect(editor).toHaveText('');

    // Record every frame: the scroll region must never overflow (no flashing
    // scrollbar) and the header above the editor must not move or shrink.
    const sample = () => page.evaluate(() => {
        const region = document.querySelector<HTMLElement>('.composer-scroll-region')!;
        const header = document.querySelector<HTMLElement>('.header-container')!;
        const frames: { overflow: number; headerTop: number; headerHeight: number; regionHeight: number }[] = [];
        (window as any).__composerFrames = frames;
        const start = performance.now();
        const tick = () => {
            const headerRect = header.getBoundingClientRect();
            frames.push({
                overflow: region.scrollHeight - region.clientHeight,
                headerTop: Math.round(headerRect.top),
                headerHeight: Math.round(headerRect.height),
                regionHeight: Math.round(region.getBoundingClientRect().height),
            });
            if (performance.now() - start < 600) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    });
    const collect = () => page.evaluate(async () => {
        await new Promise<void>(resolve => setTimeout(resolve, 650));
        return (window as any).__composerFrames as { overflow: number; headerTop: number; headerHeight: number; regionHeight: number }[];
    });
    const setViewportHeight = (height: number) => page.evaluate((height) => {
        Object.defineProperty(window.visualViewport!, 'height', { configurable: true, value: height });
        window.visualViewport!.dispatchEvent(new Event('resize'));
    }, height);

    for (const height of [500, 800]) {
        await sample();
        if (height === 500) await editor.click();
        await setViewportHeight(height);
        const frames = await collect();
        expect(Math.max(...frames.map(frame => frame.overflow))).toBe(0);
        expect(new Set(frames.map(frame => `${frame.headerTop}:${frame.headerHeight}`)).size).toBe(1);
        // The region settles in one step instead of converging over several frames.
        expect(new Set(frames.slice(1).map(frame => frame.regionHeight)).size).toBeLessThanOrEqual(2);
    }

    expect(await page.evaluate(() => (window as any).__windowErrors)).toEqual([]);
});

test('App and iframe use the normal submission path without refocusing', async ({ page, browserName, isMobile }) => {
    await page.goto('app-composer-picker-playwright.html');
    await page.evaluate(() => (window as any).__APP_COMPOSER_PICKER_HARNESS__.setAuthenticated());
    const editor = page.locator('.tiptap-editor');
    await editor.click();
    await page.keyboard.type('App submit');
    await expect(page.locator('button.post-button')).toBeEnabled();
    await observeFocus(editor);
    const release = await beginLongPress(page, page.locator('button.post-button'), browserName === 'chromium' && isMobile);
    await expect.poll(() => page.evaluate(() => (window as any).__postSubmitHarness.submissions.length)).toBe(1);
    await release();
    await finishSubmission(page, true);
    await expect(editor).toHaveText('');
    await expect(editor).toBeFocused();
    expect(await page.evaluate(() => (window as any).__focusObservation.blurs)).toBe(0);

    const url = new URL('post-editor-sending-playwright.html?withSubmit=1', page.url()).href;
    const hostURL = new URL('submit-frame-host', page.url()).href;
    await page.route(hostURL, route => route.fulfill({
        contentType: 'text/html',
        body: `<iframe title="composer" src="${url}" style="width:320px;height:600px"></iframe>`,
    }));
    await page.goto(hostURL);
    const frame = page.frameLocator('iframe');
    const embeddedEditor = frame.locator('.tiptap-editor');
    await embeddedEditor.click();
    await page.keyboard.type('iframe submit');
    await expect(frame.locator('button.post-button')).toBeEnabled();
    await observeFocus(embeddedEditor);
    const releaseFrame = await beginLongPress(page, frame.locator('button.post-button'), browserName === 'chromium' && isMobile);
    await expect(frame.getByTestId('sending-state')).toHaveText('sending');
    await releaseFrame();
    await embeddedEditor.evaluate(() => (window as any).__postSubmitHarness.finish(true));
    await expect(embeddedEditor).toHaveText('');
    await expect(embeddedEditor).toBeFocused();
    expect(await embeddedEditor.evaluate(() => (window as any).__focusObservation.blurs)).toBe(0);
});

for (const { name, preedit } of [
    { name: 'different hiragana', preedit: ['あ', 'あい', 'あいう', 'あい', 'あいう'] },
    { name: 'repeated hiragana', preedit: ['あ', 'ああ', 'あああ', 'ああ', 'あああ'] },
]) {
    test(`Japanese IME deletion keeps ${name} in one composition`, async ({ page, browserName, isMobile }) => {
        test.skip(browserName !== 'chromium' || isMobile, 'This regression uses desktop Chromium CDP IME input.');
        await page.goto('post-editor-sending-playwright.html');
        const editor = page.locator('.tiptap-editor');
        await editor.click();
        const cdp = await page.context().newCDPSession(page);
        try {
            // Shortening native preedit models Backspace without committing it.
            // Synthetic composition events alone cannot detect a lost IME range.
            for (const text of preedit) {
                await cdp.send('Input.imeSetComposition', {
                    text, selectionStart: text.length, selectionEnd: text.length,
                });
                await expect(editor).toHaveText(text);
                await expect.poll(() => page.evaluate(() => {
                    const view = window.__currentEditor!.view;
                    return { text: view.state.doc.textContent, composing: view.composing };
                })).toEqual({ text, composing: true });
            }

            const committed = preedit[preedit.length - 1];
            await cdp.send('Input.insertText', { text: committed });
            await expect(editor).toHaveText(committed);
            await expect.poll(() => page.evaluate(() => window.__currentEditor!.view.composing)).toBe(false);

            await cdp.send('Input.imeSetComposition', { text: 'え', selectionStart: 1, selectionEnd: 1 });
            await cdp.send('Input.insertText', { text: 'え' });
            await expect(editor).toHaveText(`${committed}え`);
            await expect(editor).toBeFocused();
            await expect.poll(() => page.evaluate(() => {
                const { doc, selection } = window.__currentEditor!.state;
                return { text: doc.textContent, from: selection.from, to: selection.to };
            })).toEqual({ text: `${committed}え`, from: committed.length + 2, to: committed.length + 2 });
        } finally {
            await cdp.detach();
        }
    });
}

test.describe('Android composition submit', () => {
    const { defaultBrowserType: _browser, ...pixel } = devices['Pixel 7'];
    test.use(pixel);
    test('uses Chromium IME preedit in the immediate submission snapshot', async ({ page, browserName, isMobile }) => {
        test.skip(browserName !== 'chromium' || !isMobile, 'CDP IME input is Chromium-only; WebKit uses the separate DOM event test');
        await page.goto('post-editor-sending-playwright.html?withSubmit=1');
        const editor = page.locator('.tiptap-editor');
        await editor.click();
        const cdp = await page.context().newCDPSession(page);
        await cdp.send('Input.imeSetComposition', { text: 'にほん', selectionStart: 3, selectionEnd: 3 });
        await expect(page.locator('button.post-button')).toBeEnabled();
        expect(await page.evaluate(() => (window as any).__currentEditor.storage.androidCompositionFix.isComposing)).toBe(true);
        await expect.poll(() => page.evaluate(() => (window as any).__currentEditor.state.doc.textContent)).toBe('にほん');
        await observeFocus(editor);
        const release = await beginLongPress(page, page.locator('button.post-button'), false);
        await expect(page.getByTestId('sending-state')).toHaveText('sending');
        await release();
        expect(await page.evaluate(() => (window as any).__postSubmitHarness.submissions.map((p: any) => p.content))).toEqual(['にほん']);
        await finishSubmission(page, true);
        await expect(editor).toHaveText('');
        await editor.dispatchEvent('compositionend', { data: 'にほん' });
        await expect.poll(() => page.evaluate(() => (window as any).__currentEditor.storage.androidCompositionFix.keepAliveInterval)).toBeNull();
        await editor.dispatchEvent('compositionstart', { data: '' });
        await cdp.send('Input.insertText', { text: '日本' });
        await expect(editor).toHaveText('日本');
        await expect(editor).toBeFocused();
        expect(await page.evaluate(() => (window as any).__focusObservation.blurs)).toBe(0);
        await cdp.detach();
    });
});

test.describe('post editor sending state', () => {
    test('keeps the content readable and blocks editing in light and dark themes', async ({ page }) => {
        for (const colorScheme of ['light', 'dark'] as const) {
            await page.emulateMedia({ colorScheme });
            await page.goto('post-editor-sending-playwright.html');

            const editorContainer = page.getByRole('textbox', { name: '投稿エディター' });
            const editor = editorContainer.locator('.tiptap-editor');
            await expect(editor).toHaveAttribute('contenteditable', 'true');

            await editor.click();
            await page.keyboard.type('送信中も確認する本文');
            await expect(editor).toContainText('送信中も確認する本文');

            await page.getByTestId('toggle-sending').click();
            await expect(page.getByTestId('sending-state')).toHaveText('sending');
            await expect(editorContainer).toHaveClass(/sending/);
            await expect(editorContainer).toHaveAttribute('aria-readonly', 'true');
            await expect(editorContainer).not.toHaveAttribute('aria-disabled');
            await expect(editor).toHaveAttribute('contenteditable', 'true');
            await expect(editor).toContainText('送信中も確認する本文');
            await expect.poll(() => editor.evaluate((element) => getComputedStyle(element).opacity)).toBe('0.72');

            await editor.click();
            await page.keyboard.type('変更不可');
            await expect(editor).toHaveText('送信中も確認する本文');

            await page.getByTestId('toggle-sending').click();
            await expect(page.getByTestId('sending-state')).toHaveText('idle');
            await expect(editor).toHaveAttribute('contenteditable', 'true');
            await expect(editorContainer).not.toHaveClass(/sending/);
            await expect(editorContainer).not.toHaveAttribute('aria-readonly');
            await expect(editorContainer).not.toHaveAttribute('aria-disabled');

            await editor.click();
            await page.keyboard.type('編集再開');
            await expect(editor).toContainText('編集再開');
        }
    });

    test('contains a large active-account avatar inside the empty-editor placeholder', async ({ page }) => {
        await page.goto('post-editor-sending-playwright.html?withProfileAvatar=1');

        const editorContainer = page.getByRole('textbox', { name: '投稿エディター' });
        const editor = editorContainer.locator('.tiptap-editor');
        const wrapper = page.locator('.editor-account-placeholder');
        const image = wrapper.locator('img[data-avatar-image]');

        await expect(image).toHaveJSProperty('naturalWidth', 512);
        await expect(image).toHaveJSProperty('naturalHeight', 512);

        const geometry = await page.evaluate(() => {
            const wrapper = document.querySelector('.editor-account-placeholder');
            const root = wrapper?.querySelector('.editor-account-placeholder-avatar');
            const image = wrapper?.querySelector('img[data-avatar-image]');
            const paragraph = document.querySelector('.tiptap-editor p');
            if (!wrapper || !root || !image || !paragraph) {
                throw new Error('Editor placeholder geometry nodes were not found.');
            }

            const wrapperRect = wrapper.getBoundingClientRect();
            const rootRect = root.getBoundingClientRect();
            const imageRect = image.getBoundingClientRect();
            const paragraphRect = paragraph.getBoundingClientRect();
            const editorRect = document.querySelector('.editor-container')?.getBoundingClientRect();
            if (!editorRect) {
                throw new Error('Editor container geometry was not found.');
            }
            const paddingLeft = Number.parseFloat(getComputedStyle(paragraph, '::before').paddingLeft) || 0;

            return {
                editor: { x: editorRect.x, y: editorRect.y, width: editorRect.width, height: editorRect.height },
                wrapper: { x: wrapperRect.x, y: wrapperRect.y, width: wrapperRect.width, height: wrapperRect.height },
                root: { x: rootRect.x, y: rootRect.y, width: rootRect.width, height: rootRect.height },
                image: { x: imageRect.x, y: imageRect.y, width: imageRect.width, height: imageRect.height },
                paragraph: { x: paragraphRect.x, y: paragraphRect.y, width: paragraphRect.width, height: paragraphRect.height },
                placeholderTextStart: paragraphRect.x + paddingLeft,
                placeholderTextPaddingLeft: paddingLeft,
                documentWidth: document.documentElement.scrollWidth,
                viewportWidth: document.documentElement.clientWidth,
            };
        });

        expect(geometry.wrapper.width).toBeCloseTo(28, 0);
        expect(geometry.wrapper.height).toBeCloseTo(28, 0);
        expect(geometry.wrapper.x - geometry.editor.x).toBeCloseTo(14, 0);
        expect(geometry.placeholderTextPaddingLeft).toBeCloseTo(38, 0);
        expect(geometry.placeholderTextStart - geometry.editor.x).toBeCloseTo(48, 0);
        expect(geometry.placeholderTextStart - (geometry.wrapper.x + geometry.wrapper.width)).toBeCloseTo(6, 0);
        expect(geometry.root.width).toBeLessThanOrEqual(geometry.wrapper.width + 0.5);
        expect(geometry.root.height).toBeLessThanOrEqual(geometry.wrapper.height + 0.5);
        expect(geometry.image.width).toBeLessThanOrEqual(geometry.wrapper.width + 0.5);
        expect(geometry.image.height).toBeLessThanOrEqual(geometry.wrapper.height + 0.5);
        expect(geometry.image.x).toBeGreaterThanOrEqual(geometry.wrapper.x - 0.5);
        expect(geometry.image.y).toBeGreaterThanOrEqual(geometry.wrapper.y - 0.5);
        expect(geometry.image.x + geometry.image.width).toBeLessThanOrEqual(geometry.wrapper.x + geometry.wrapper.width + 0.5);
        expect(geometry.image.y + geometry.image.height).toBeLessThanOrEqual(geometry.wrapper.y + geometry.wrapper.height + 0.5);
        expect(geometry.image.x + geometry.image.width).toBeLessThanOrEqual(geometry.placeholderTextStart + 0.5);
        expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);

        const selectionState = await page.evaluate(() => {
            const wrapper = document.querySelector('.editor-account-placeholder');
            const image = wrapper?.querySelector('img');
            if (!wrapper || !image) throw new Error('Editor placeholder selection nodes were not found.');
            const wrapperStyle = getComputedStyle(wrapper);
            const imageStyle = getComputedStyle(image);
            const selection = window.getSelection();
            selection?.removeAllRanges();
            return {
                wrapperUserSelect: wrapperStyle.getPropertyValue('user-select'),
                wrapperWebkitUserSelect: wrapperStyle.getPropertyValue('-webkit-user-select'),
                imageUserSelect: imageStyle.getPropertyValue('user-select'),
                imageWebkitUserSelect: imageStyle.getPropertyValue('-webkit-user-select'),
            };
        });
        expect([selectionState.wrapperUserSelect, selectionState.wrapperWebkitUserSelect]).toContain('none');
        expect([selectionState.imageUserSelect, selectionState.imageWebkitUserSelect]).toContain('none');

        await page.mouse.dblclick(geometry.wrapper.x + geometry.wrapper.width / 2, geometry.wrapper.y + geometry.wrapper.height / 2);
        const browserSelection = await page.evaluate(() => {
            const image = document.querySelector('.editor-account-placeholder img');
            const selection = window.getSelection();
            return {
                containsImage: Boolean(image && selection?.containsNode(image, true)),
                activeElementIsEditor: document.activeElement === document.querySelector('.tiptap-editor'),
            };
        });
        expect(browserSelection.containsImage).toBe(false);
        expect(browserSelection.activeElementIsEditor).toBe(true);

        const clickPoint = await wrapper.boundingBox();
        if (!clickPoint) throw new Error('Editor placeholder wrapper has no box.');
        await page.mouse.click(clickPoint.x + clickPoint.width / 2, clickPoint.y + clickPoint.height / 2);
        await expect.poll(() => page.locator('.tiptap-editor').evaluate((element) => document.activeElement === element)).toBe(true);

        await editor.pressSequentially('geometry');
        await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())));
        const afterInput = await page.evaluate(() => ({
            placeholderVisible: document.querySelector('.tiptap-editor p')?.classList.contains('is-editor-empty') ?? false,
            avatarVisible: Boolean(document.querySelector('.editor-account-placeholder')),
        }));
        expect(afterInput).toEqual({ placeholderVisible: false, avatarVisible: false });

        await editor.locator('p').dblclick();
        await expect.poll(() => page.evaluate(() => window.getSelection()?.toString() ?? '')).toContain('geometry');

        for (let index = 0; index < 'geometry'.length; index += 1) {
            await page.keyboard.press('Backspace');
        }
        await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())));
        const afterDelete = await page.evaluate(() => ({
            placeholderVisible: document.querySelector('.tiptap-editor p')?.classList.contains('is-editor-empty') ?? false,
            avatarVisible: Boolean(document.querySelector('.editor-account-placeholder')),
        }));
        expect(afterDelete).toEqual({ placeholderVisible: true, avatarVisible: true });

        await page.goto('post-editor-sending-playwright.html?withFallbackAvatar=1');
        const fallbackWrapper = page.locator('.editor-account-placeholder');
        await expect(fallbackWrapper.locator('.editor-account-placeholder-fallback')).toBeVisible();
        const fallbackGeometry = await fallbackWrapper.locator('.editor-account-placeholder-fallback').boundingBox();
        const wrapperGeometry = await fallbackWrapper.boundingBox();
        if (!fallbackGeometry || !wrapperGeometry) throw new Error('Fallback geometry was not found.');
        expect(wrapperGeometry.width).toBeCloseTo(28, 0);
        expect(wrapperGeometry.height).toBeCloseTo(28, 0);
        expect(fallbackGeometry.width).toBeLessThanOrEqual(wrapperGeometry.width + 0.5);
        expect(fallbackGeometry.height).toBeLessThanOrEqual(wrapperGeometry.height + 0.5);
    });

    test('preserves the open picker and restores editor focus after a successful post', async ({ page }) => {
        await page.goto('post-editor-sending-playwright.html');

        const editorContainer = page.getByRole('textbox', { name: '投稿エディター' });
        const editor = editorContainer.locator('.tiptap-editor');
        const pickerToggle = page.getByTestId('toggle-picker');
        const pickerHost = page.getByTestId('custom-emoji-picker-host');

        await editor.click();
        await page.keyboard.type('投稿成功後にクリアされる本文');
        await pickerToggle.click();
        await expect(pickerHost).toBeVisible();
        await expect(page.getByAltText(':sending-safe:')).toBeVisible();

        const pickerIdentity = await pickerHost.locator('.custom-emoji-picker').elementHandle();
        if (!pickerIdentity) throw new Error('Custom emoji picker was not mounted.');

        await editor.click();
        await page.getByTestId('toggle-sending').evaluate((button: HTMLButtonElement) => button.click());
        await expect(editor).toHaveAttribute('contenteditable', 'true');
        await expect(pickerHost).toBeVisible();

        const contentBeforePickerSelection = await editor.textContent();
        await page.getByAltText(':sending-safe:').click();
        await expect(editor).toHaveText(contentBeforePickerSelection ?? '');

        await page.getByTestId('complete-post').evaluate((button: HTMLButtonElement) => button.click());
        await expect(editor).toHaveAttribute('contenteditable', 'true');
        await expect(editor).toHaveText('');
        await expect(pickerHost).toBeVisible();
        await expect.poll(() => editor.evaluate((element) => document.activeElement === element)).toBe(true);
        expect(await pickerHost.evaluate((element, picker) => element.querySelector('.custom-emoji-picker') === picker, pickerIdentity)).toBe(true);
    });

    test('preserves a closed picker after a failed post', async ({ page }) => {
        await page.goto('post-editor-sending-playwright.html');

        const editor = page.getByRole('textbox', { name: '投稿エディター' }).locator('.tiptap-editor');
        await editor.click();
        await page.keyboard.type('失敗する本文');

        await page.getByTestId('toggle-sending').click();
        await page.getByTestId('fail-post').click();

        await expect(page.getByTestId('custom-emoji-picker-host')).toHaveCount(0);
        await expect(editor).toHaveText('失敗する本文');

        await page.goto('post-editor-sending-playwright.html');
        await page.getByTestId('toggle-picker').click();
        await expect(page.getByTestId('custom-emoji-picker-host')).toBeVisible();
        await page.getByTestId('toggle-sending').click();
        await page.getByTestId('fail-post').click();
        await expect(page.getByTestId('custom-emoji-picker-host')).toBeVisible();
    });

    test('preserves the App picker when the App post status enters and leaves sending', async ({ page }) => {
        await page.goto('app-composer-picker-playwright.html');

        const pickerButton = page.getByRole('button', { name: 'カスタム絵文字' });
        const pickerRegion = page.locator('.custom-emoji-picker-region');

        await expect(pickerButton).toBeVisible();
        const welcomeDialog = page.locator('.welcome-dialog');
        if (await welcomeDialog.isVisible().catch(() => false)) {
            await welcomeDialog.getByRole('button', { name: 'はじめる' }).click();
        }
        await page.evaluate(() => {
            const harness = (window as Window & typeof globalThis & {
                __APP_COMPOSER_PICKER_HARNESS__?: { setAuthenticated(): void };
            }).__APP_COMPOSER_PICKER_HARNESS__;
            if (!harness) throw new Error('App composer picker harness is not ready.');
            harness.setAuthenticated();
        });
        await expect(pickerButton).toBeEnabled();

        await pickerButton.click();
        await expect(pickerRegion).toBeVisible();

        const pickerIdentity = await pickerRegion.locator('.custom-emoji-picker').elementHandle();
        if (!pickerIdentity) throw new Error('App custom emoji picker was not mounted.');

        await page.evaluate(() => {
            const harness = (window as Window & typeof globalThis & {
                __APP_COMPOSER_PICKER_HARNESS__?: { setSending(): void };
            }).__APP_COMPOSER_PICKER_HARNESS__;
            if (!harness) throw new Error('App composer picker harness is not ready.');
            harness.setSending();
        });
        await expect(pickerRegion).toBeVisible();
        await expect(pickerButton).toBeDisabled();

        await page.evaluate(() => {
            const harness = (window as Window & typeof globalThis & {
                __APP_COMPOSER_PICKER_HARNESS__?: { setIdle(): void };
            }).__APP_COMPOSER_PICKER_HARNESS__;
            if (!harness) throw new Error('App composer picker harness is not ready.');
            harness.setIdle();
        });
        await expect(pickerRegion).toBeVisible();
        await expect(pickerButton).toBeEnabled();
        expect(await pickerRegion.evaluate((element, picker) => element.querySelector('.custom-emoji-picker') === picker, pickerIdentity)).toBe(true);
    });
});

for (const modifier of ['Control', 'Meta']) {
    test(`${modifier}+Enter only submits after IME composition ends`, async ({ page, browserName, isMobile }) => {
        test.skip(browserName !== 'chromium' || isMobile, 'This regression uses desktop Chromium CDP IME input.');
        await page.goto('post-editor-sending-playwright.html?withSubmit=1');
        const editor = page.locator('.tiptap-editor');
        await editor.click();
        await observeFocus(editor);

        const session = await page.context().newCDPSession(page);
        await session.send('Input.imeSetComposition', {
            text: '変換候補', selectionStart: 4, selectionEnd: 4,
        });
        await expect(editor).toHaveText('変換候補');
        await expect.poll(() => page.evaluate(() => window.__currentEditor!.view.composing)).toBe(true);

        await editor.press(`${modifier}+Enter`);
        const submissions = () => page.evaluate(() =>
            (window as any).__postSubmitHarness.submissions.map((post: { content: string }) => post.content));
        expect(await submissions()).toEqual([]);
        await expect(editor).toBeFocused();
        expect(await page.evaluate(() => (window as any).__focusObservation.blurs)).toBe(0);

        // Some IMEs use the shortcut themselves. Complete preedit through the
        // browser if it is still active, then press the posting shortcut again.
        if (await page.evaluate(() => window.__currentEditor!.view.composing)) {
            await session.send('Input.insertText', { text: '変換候補' });
        }
        await expect.poll(() => page.evaluate(() => window.__currentEditor!.view.composing)).toBe(false);
        await expect(editor).toHaveText('変換候補');
        expect(await submissions()).toEqual([]);

        await editor.press(`${modifier}+Enter`);
        await expect.poll(submissions).toEqual(['変換候補']);
        await finishSubmission(page, true);
        await expect(editor).toHaveText('');
        expect(await submissions()).toEqual(['変換候補']);
        await session.detach();
    });
}
