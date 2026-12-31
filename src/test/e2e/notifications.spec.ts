import { expect, test, type Locator } from '@playwright/test';
import { fileURLToPath } from 'node:url';
import { finalizeEvent, generateSecretKey, getPublicKey, nip19 } from 'nostr-tools';

let pageErrors: string[] = [];
test.beforeEach(async ({ context, page }) => {
    pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    context.on('page', opened => opened.on('pageerror', error => pageErrors.push(error.message)));
    await context.route('https://profiles.example/**', route => route.fulfill({
        contentType: 'image/png',
        path: fileURLToPath(new URL('../../../public/ehagaki_icon_x512.png', import.meta.url)),
    }));
});
test.afterEach(() => expect(pageErrors).toEqual([]));

async function renderThrough(dialog: Locator, expectedCount: number) {
    while (await dialog.locator('.notification-entry').count() < expectedCount) {
        const before = await dialog.locator('.notification-entry').count();
        if (before >= expectedCount) break;
        // Crossing the 100-record local page reads 101 saved events one by one, which alone
        // takes seconds in Playwright's WebKit on Windows (about 15ms per IndexedDB get).
        // Targets and images may still change the sentinel's position. Scroll
        // the actual root rather than waiting for that moving element to settle.
        await expect.poll(async () => {
            await dialog.locator('.dialog-content').evaluate(node => { node.scrollTop = node.scrollHeight; });
            const count = await dialog.locator('.notification-entry').count();
            return count > before || count >= expectedCount;
        }, { timeout: 20_000 }).toBe(true);
    }
}
/** Layout may still settle after scrolling (e.g. a clamped bottom offset), so measure only once it stops moving. */
async function settledTop(locator: Locator) {
    let last = Number.NaN, unchanged = 0;
    await expect.poll(async () => {
        const top = (await locator.boundingBox())!.y;
        unchanged = Math.abs(top - last) < .01 ? unchanged + 1 : 0;
        last = top;
        return unchanged;
    }, { intervals: [100] }).toBeGreaterThanOrEqual(3);
    return last;
}
/** The panel slides up while it opens, so measure its place on the screen only after that. */
async function openingSettled(dialog: Locator) {
    await dialog.evaluate(async node => { await Promise.all(node.getAnimations().map(animation => animation.finished)); });
}
test('notifications show quotes of quotes, including inside repost targets, and stop there at 360px', async ({ page }, info) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.locator('.notification-btn').waitFor({ state: 'visible' });
    const { level3Id } = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addNestedQuotes());
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    for (const [source, outer] of [['NESTED-QUOTE-NOTIFICATION', 'NESTED-QUOTE-NOTIFICATION'], ['NESTED-REPOST-TARGET', 'NESTED-REPOST-TARGET']]) {
        const entry = dialog.locator('.notification-entry').filter({ hasText: outer });
        await expect(entry.getByText(source, { exact: true })).toBeVisible();
        const firstQuote = entry.locator('.post-history-related-card').filter({ hasText: 'NESTED-FIRST-LEVEL' }).last();
        await expect(firstQuote).toBeVisible();
        // The quote of a quote is drawn inside the first quoted card, below its action bar.
        const nested = firstQuote.locator('.post-history-related-card').filter({ hasText: 'NESTED-SECOND-LEVEL' });
        await expect(nested).toBeVisible();
        const entryFooterBox = await entry.locator(':scope > .notification-post > .post-history-related-card > .post-history-related-card-body > .post-content-preview > .post-content-preview-footer > .post-preview-footer-container').boundingBox();
        const firstQuoteBox = await firstQuote.boundingBox();
        const firstQuoteFooterBox = await firstQuote.locator(':scope > .post-history-related-card-body > .post-content-preview > .post-content-preview-footer > .post-preview-footer-container').boundingBox();
        const nestedBox = await nested.boundingBox();
        expect(entryFooterBox && firstQuoteBox && entryFooterBox.y + entryFooterBox.height <= firstQuoteBox.y + 1).toBe(true);
        expect(firstQuoteFooterBox && nestedBox && firstQuoteFooterBox.y + firstQuoteFooterBox.height <= nestedBox.y + 1).toBe(true);
        // The quote card keeps its left border even inside a plain parent notification post.
        expect(await firstQuote.evaluate(node => parseFloat(getComputedStyle(node).borderInlineStartWidth))).toBeGreaterThanOrEqual(2);
        expect(await nested.evaluate(node => parseFloat(getComputedStyle(node).borderInlineStartWidth))).toBeGreaterThanOrEqual(2);
        await expect(firstQuote.locator('.post-history-related-content').first()).toContainText('NESTED-FIRST-LEVEL');
        await expect(firstQuote.locator('.post-history-related-content').first()).not.toContainText('nostr:note1');
        // The last level keeps its quote URI as text and draws nothing further.
        await expect(nested).toContainText('nostr:note1');
        await expect(nested.locator('.post-history-related-card, .post-history-quote-status-card')).toHaveCount(0);
        await expect(entry).not.toContainText('NESTED-THIRD-LEVEL');
    }
    const thirdLevelRequests = await page.evaluate(id => Reflect.get(window, '__NOTIFICATIONS__').requests().flat()
        .filter((filter: { ids?: string[] }) => filter.ids?.includes(id)).length, level3Id);
    expect(thirdLevelRequests).toBe(0);
    const overflow = await dialog.locator('.dialog-content').evaluate(node => node.scrollWidth - node.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    await page.screenshot({ path: info.outputPath('notifications-nested-quotes-360.png') });
});

test('quote-only notification previews resume from the shared DB after visibility changes without new events', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.locator('.notification-btn').waitFor({ state: 'visible' });
    const targetId = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addConflictingQuotes(false));
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    const quote = dialog.locator('.notification-entry').filter({ hasText: 'Quote with a valid author hint' });
    const target = quote.getByText('Shared quote with independent author hints', { exact: true });
    await expect(target).toBeVisible();
    await expect.poll(() => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').unread())).toBe(false);
    await expect(dialog.locator('.notification-list')).toHaveAttribute('aria-busy', 'false');
    const targetRequests = () => page.evaluate(id => Reflect.get(window, '__NOTIFICATIONS__').requests().flat()
        .filter((filter: { ids?: string[] }) => filter.ids?.includes(id)).length, targetId);
    const fetched = await targetRequests();
    expect(fetched).toBe(1);
    const count = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').count());
    for (let cycle = 0; cycle < 2; cycle++) {
        await page.evaluate(() => {
            Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'hidden' });
            document.dispatchEvent(new Event('visibilitychange'));
        });
        await expect(target).toHaveCount(0);
        const before = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').notificationRequests().length);
        await page.evaluate(() => {
            Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'visible' });
            document.dispatchEvent(new Event('visibilitychange'));
        });
        await expect.poll(() => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').notificationRequests().length)).toBeGreaterThan(before);
        await expect(target).toBeVisible();
        await expect(dialog.locator('.notification-list')).toHaveAttribute('aria-busy', 'false');
        expect(await targetRequests()).toBe(fetched);
        expect(await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').count())).toBe(count);
    }
});

for (const cached of [false, true]) test(`conflicting quote author hints preserve the valid notification preview (cached=${cached})`, async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.locator('.notification-btn').waitFor({ state: 'visible' });
    await page.evaluate(includeInvalid => Reflect.get(window, '__NOTIFICATIONS__').addConflictingQuotes(includeInvalid), !cached);
    await page.locator('.notification-btn').click();
    const entries = page.getByRole('dialog').locator('.notification-entry');
    const valid = entries.filter({ hasText: 'Quote with a valid author hint' });
    const invalid = entries.filter({ hasText: 'Quote with an invalid author hint' });
    const target = 'Shared quote with independent author hints';
    await expect(valid.getByText(target, { exact: true })).toBeVisible();
    if (cached) await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addConflictingQuotes());
    await expect(invalid.locator('.post-history-quote-status-error')).toBeVisible();
    await expect(invalid.getByText(target, { exact: true })).toHaveCount(0);
    await invalid.getByRole('button', { name: '再試行', exact: true }).click();
    await expect(valid.getByText(target, { exact: true })).toBeVisible();
    await expect(invalid.locator('.post-history-quote-status-error')).toBeVisible();
    await expect(invalid.getByText(target, { exact: true })).toHaveCount(0);
});

for (const width of [360, 280]) test(`notification fetch failures keep the list without a warning and load more retries the recent interval at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1&container=1&sync-fail=1');
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('.notification-list')).toHaveAttribute('aria-busy', 'false');
    await expect(dialog.locator('.notification-load-error')).toHaveCount(0);
    await expect(dialog.getByText('通知の読み込みが完了しませんでした。再試行してください。', { exact: true })).toHaveCount(0);
    await expect(dialog.getByRole('button', { name: '再試行', exact: true })).toHaveCount(0);
    await expect(dialog.getByText('通知はありません', { exact: true })).toHaveCount(0);
    const before = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').notificationRequests());
    expect(before.at(-1).since).toBeGreaterThan(0);
    const retry = dialog.locator('.notification-load-more');
    await expect(retry).toBeVisible();
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await page.screenshot({ path: info.outputPath(`notification-fetch-retry-${width}.png`) });
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').setNotificationFetchFailure(false));
    await retry.click();
    await expect(dialog.locator('.notification-load-error')).toHaveCount(0);
    await expect(dialog.locator('.notification-list')).toHaveAttribute('aria-busy', 'false');
    await expect(dialog.getByText('A mention addressed to you', { exact: true })).toBeVisible();
    const after = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').notificationRequests());
    expect(after.length).toBe(before.length + 1);
    expect(after.at(-1).since).toBe(before.at(-1).since);
    expect(after.some((filter: { since: number }) => filter.since === 0)).toBe(false);
});

test('notification fetch failures load more retries the same older interval without a warning', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('.notification-load-more')).toBeEnabled();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').setNotificationFetchFailure(true));
    await dialog.locator('.notification-load-more').click();
    await expect(dialog.locator('.notification-list')).toHaveAttribute('aria-busy', 'false');
    await expect(dialog.locator('.notification-load-error')).toHaveCount(0);
    const before = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').notificationRequests());
    expect(before.at(-1).since).toBe(0);
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').setNotificationFetchFailure(false));
    await dialog.locator('.notification-load-more').click();
    await expect(dialog.locator('.notification-load-error')).toHaveCount(0);
    await expect(dialog.locator('.notification-list')).toHaveAttribute('aria-busy', 'false');
    const after = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').notificationRequests());
    expect(after.at(-1)).toMatchObject({ since: 0, until: before.at(-1).until });
});

test('notification local read failures recover with load more without a warning or empty state', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1&opening=fail');
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('.notification-list')).toHaveAttribute('aria-busy', 'false');
    await expect(dialog.locator('.notification-viewport')).toHaveAttribute('aria-busy', 'false');
    await expect(dialog.locator('.notification-load-error')).toHaveCount(0);
    await expect(dialog.getByText('通知の読み込みが完了しませんでした。再試行してください。', { exact: true })).toHaveCount(0);
    await expect(dialog.getByRole('button', { name: '再試行', exact: true })).toHaveCount(0);
    await expect(dialog.getByText('通知はありません', { exact: true })).toHaveCount(0);
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').recoverLocalList());
    await dialog.locator('.notification-load-more').click();
    await expect(dialog.locator('.notification-load-error')).toHaveCount(0);
    await expect(dialog.getByText('A mention addressed to you', { exact: true })).toBeVisible();
});

for (const width of [360, 280]) test(`a saturated notification page loads more from its pending interval without an error at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1&container=1');
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('.notification-load-more')).toBeEnabled();
    await page.locator('.notification-btn').click();
    await expect(dialog).toHaveCount(0);
    await page.waitForFunction(() => !history.state?.modalId);
    const requestCount = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').notificationRequests().length);
    const boundary = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').saturateNextNotificationFetch());
    await page.locator('.notification-btn').click();
    const error = dialog.locator('.notification-load-error');
    await expect.poll(() => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').notificationRequests().length)).toBe(requestCount + 1);
    await expect(dialog.locator('.notification-list')).toHaveAttribute('aria-busy', 'false', { timeout: 15_000 });
    await expect(error).toHaveCount(0);
    const before = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').notificationRequests());
    // Finish staged rendering and the saved local page before fetching the pending interval.
    await expect.poll(() => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').count())).toBe(104);
    await renderThrough(dialog, 99);
    const more = dialog.locator('.notification-load-more');
    await expect(more).toBeEnabled();
    // Reaching the list end loads the saved local page by itself. Clicking "more" here would race
    // that sentinel and fetch the pending interval early, so let scrolling load it.
    await renderThrough(dialog, 103);
    expect(await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').notificationRequests().length)).toBe(before.length);
    await expect(more).toBeEnabled();
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await page.screenshot({ path: info.outputPath(`notification-saturated-more-${width}.png`) });
    await more.click();
    await expect(error).toHaveCount(0);
    await expect(dialog.locator('.notification-list')).toHaveAttribute('aria-busy', 'false');
    const after = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').notificationRequests());
    expect(after.at(-1)).toMatchObject({ since: before.at(-1).since, until: boundary });
});

test('a conflicting kind-16 notification does not block a valid cold-cache kind-6 target', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await expect(page.locator('.notification-btn')).toBeVisible();
    const ids = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addConflictingReposts());
    await page.locator('.notification-btn').click();
    const entries = page.getByRole('dialog').locator('.notification-entry');
    const valid = entries.filter({ has: page.locator(`[data-notification-event="${ids.validId}"]`) });
    const invalid = entries.filter({ has: page.locator(`[data-notification-event="${ids.invalidId}"]`) });
    await expect(valid.getByText('Cold-cache valid repost target', { exact: true })).toBeVisible();
    await expect(invalid.getByText('元の投稿を表示できません', { exact: true })).toBeVisible();
    await expect(invalid.getByText('Cold-cache valid repost target', { exact: true })).toHaveCount(0);
});

for (const width of [360, 280]) test(`reply title toggles the direct parent from the shared DB at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1&container=1');
    await expect(page.locator('.notification-btn')).toBeVisible();
    const parentId = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addReplyWithParent());
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    const entry = dialog.locator('.notification-entry').filter({ hasText: 'Nested reply notification' });
    const toggle = entry.getByRole('button', { name: /^返信先を(見る|隠す)$/ });
    const icon = toggle.locator('.post-history-thread-toggle-icon');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(icon).toHaveCSS('mask-image', /arrow_top_right_/);
    await expect(entry.getByText('Direct reply parent', { exact: true })).toHaveCount(0);
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(icon).toHaveCSS('mask-image', /collapse_content_/);
    await expect(entry.getByText('Direct reply parent', { exact: true })).toBeVisible();
    const parent = entry.locator('.notification-reply-parent');
    await expect(toggle).toHaveAttribute('aria-controls', (await parent.getAttribute('id'))!);
    const parentBounds = (await parent.boundingBox())!;
    const toggleBounds = (await toggle.boundingBox())!;
    expect(parentBounds.y + parentBounds.height).toBeLessThanOrEqual(toggleBounds.y);
    await expect(toggle).toHaveText('');
    expect(toggleBounds.width).toBeCloseTo(36, 0);
    expect(toggleBounds.height).toBeCloseTo(32, 0);
    await expect(entry.getByText('Original notification target', { exact: true })).toHaveCount(0);
    expect(await entry.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await page.screenshot({ path: info.outputPath(`notification-reply-parent-${width}.png`) });
    await toggle.click();
    await expect(entry.getByText('Direct reply parent', { exact: true })).toHaveCount(0);
    await toggle.focus(); await page.keyboard.press('Enter');
    await expect(entry.getByText('Direct reply parent', { exact: true })).toBeVisible();
    expect(await page.evaluate(id => Reflect.get(window, '__NOTIFICATIONS__').requests().flat().filter((filter: { ids?: string[] }) => filter.ids?.includes(id)).length, parentId)).toBe(0);
    await entry.locator('.notification-reply-parent').getByRole('button', { name: '返信', exact: true }).click();
    await expect(dialog).toHaveCount(0);
    await expect(page.getByTestId('applied')).toHaveText('reply:Direct reply parent');
});

test('reply parent missing state offers retry and closing clears expansion', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await expect(page.locator('.notification-btn')).toBeVisible();
    const parentId = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addReplyWithParent(true));
    await page.locator('.notification-btn').click();
    const entry = page.getByRole('dialog').locator('.notification-entry').filter({ hasText: 'Nested reply notification' });
    const requests = () => page.evaluate(id => Reflect.get(window, '__NOTIFICATIONS__').requests().flat().filter((filter: { ids?: string[] }) => filter.ids?.includes(id)).length, parentId);
    expect(await requests()).toBe(0);
    await entry.getByRole('button', { name: '返信先を見る', exact: true }).click();
    await expect(entry.getByText('返信先が見つかりませんでした', { exact: true })).toBeVisible();
    expect(await requests()).toBe(1);
    await entry.getByRole('button', { name: '再試行', exact: true }).click();
    await expect.poll(requests).toBe(2);
    await page.locator('.notification-btn').click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await page.locator('.notification-btn').click();
    await expect(entry.getByRole('button', { name: '返信先を見る', exact: true })).toHaveAttribute('aria-expanded', 'false');
});

test('a delayed content module leaves the 280px shell closable and reopens safely', async ({ page }, info) => {
    let release = () => {};
    const gate = new Promise<void>(resolve => release = resolve);
    await page.route('**/src/components/NotificationDialogContent.svelte*', async route => { await gate; await route.continue(); });
    await page.goto('post-history-dialog-playwright.html?notifications-host=1');
    const frame = page.frameLocator('iframe[title="Notifications in a narrow host"]');
    await frame.locator('.notification-btn').click();
    const dialog = frame.getByRole('dialog');
    await expect(dialog.locator('.notification-opening-placeholder')).toBeVisible();
    await openingSettled(dialog);
    const bounds = (await dialog.boundingBox())!;
    const hostBounds = (await page.locator('iframe').boundingBox())!;
    const footerBounds = (await frame.locator('.footer-bar').boundingBox())!;
    expect(bounds.y - hostBounds.y).toBeCloseTo(0, 0);
    // The panel covers everything above the footer and leaves the footer usable.
    expect(bounds.y + bounds.height).toBeCloseTo(footerBounds.y, 0);
    await expect(dialog.locator('.modal-close')).toHaveCount(0);
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await page.screenshot({ path: info.outputPath('notification-skeleton-280.png') });
    await expect(frame.locator('.notification-btn')).toHaveAttribute('aria-pressed', 'true');
    const closeIcon = frame.locator('.notification-btn .footer-panel-close-icon');
    await expect(closeIcon).toBeVisible();
    await expect(frame.locator('.notification-btn .notification-icon')).toHaveCount(0);
    await expect(closeIcon).toHaveCSS('mask-image', /close_24dp_000000_FILL0_wght400_GRAD0_opsz24\.svg/);
    const geometry = await frame.locator('.notification-btn').evaluate((button) => {
        const icon = button.querySelector<HTMLElement>('.footer-panel-close-icon')!;
        const b = button.getBoundingClientRect();
        const i = icon.getBoundingClientRect();
        return {
            iconWidth: i.width,
            iconHeight: i.height,
            dx: Math.abs((i.left + i.width / 2) - (b.left + b.width / 2)),
            dy: Math.abs((i.top + i.height / 2) - (b.top + b.height / 2)),
        };
    });
    expect(geometry.iconWidth).toBeGreaterThanOrEqual(24);
    expect(geometry.iconHeight).toBeGreaterThanOrEqual(24);
    expect(geometry.dx).toBeLessThanOrEqual(2);
    expect(geometry.dy).toBeLessThanOrEqual(2);
    await frame.locator('.notification-btn').click();
    await expect(dialog).toHaveCount(0);
    await expect(frame.locator('.notification-btn')).toHaveAttribute('aria-pressed', 'false');
    await expect(frame.locator('.notification-btn .footer-panel-close-icon')).toHaveCount(0);
    await expect(frame.locator('.notification-btn .notification-icon')).toBeVisible();
    await frame.locator('.notification-btn').click();
    await expect(dialog.locator('.notification-opening-placeholder')).toBeVisible();
    release();
    await expect(dialog.getByText('A mention addressed to you', { exact: true })).toBeVisible();
    await expect(dialog.locator('.notification-opening-placeholder')).toHaveCount(0);
});

test('opening shows a noninteractive skeleton until local data renders without waiting for sync', async ({ page }, info) => {
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1&opening=delay');
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    await openingSettled(dialog);
    const bounds = (await dialog.boundingBox())!;
    expect(bounds.y).toBeCloseTo(0, 0);
    // The panel ends at the top of the footer, which stays visible below it.
    expect(bounds.y + bounds.height).toBeCloseTo((await page.locator('.footer-bar').boundingBox())!.y, 0);
    await expect(dialog.locator('.notification-opening-placeholder')).toBeVisible();
    await expect(dialog.getByRole('button', { name: '更新', exact: true })).toHaveCount(0);
    await expect(dialog.locator('.notification-viewport')).toHaveAttribute('aria-busy', 'true');
    expect(await dialog.evaluate(node => getComputedStyle(node).animationDuration)).toBe('0.1s');
    await page.screenshot({ path: info.outputPath('notification-skeleton-360.png') });
    const viewportTop = (await dialog.locator('.notification-viewport').boundingBox())!.y;
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').releaseInitialList());
    await expect(dialog.locator('.notification-opening-placeholder')).toHaveCount(0);
    await expect(dialog.getByText('A mention addressed to you', { exact: true })).toBeVisible();
    await expect(dialog.locator('.notification-viewport')).toHaveAttribute('aria-busy', 'false');
    expect((await dialog.locator('.notification-viewport').boundingBox())!.y).toBeCloseTo(viewportTop, 0);
    expect(await dialog.locator('.notification-list').evaluate(node => getComputedStyle(node).animationName)).toBe('none');
    await page.goBack();
    await expect(dialog).toHaveCount(0);
    await expect(page.locator('.notification-btn')).toBeFocused();
});

test('opening shows saved notifications and targets while the events store is locked', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.waitForFunction(() => Reflect.has(window, '__NOTIFICATIONS__'));
    const open = page.locator('.notification-btn'), dialog = page.getByRole('dialog');
    const target = dialog.getByText('Original notification target', { exact: true }).first();
    // The first visit saves the target, as an earlier session would have.
    await open.click();
    await expect(target).toBeVisible();
    await open.click();
    await expect(dialog).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').previewTargets())).toBeGreaterThan(0);
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').holdEvents());
    await open.click();
    await expect(dialog.locator('.notification-viewport')).toHaveAttribute('aria-busy', 'false');
    await expect(dialog.getByText('A mention addressed to you', { exact: true })).toBeVisible();
    await expect(target).toBeVisible();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').releaseEvents());
});

test('reopening keeps working without a load error while an app update waits for a reload', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    const open = page.locator('.notification-btn'), dialog = page.getByRole('dialog');
    const mention = dialog.getByText('A mention addressed to you', { exact: true });
    await open.click();
    await expect(mention).toBeVisible();
    await open.click();
    await expect(dialog).toHaveCount(0);
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').requireStaleReload());
    await open.click();
    await expect(mention).toBeVisible();
    // Leaves time for a load result, which must not report a failure over the working list.
    await page.waitForTimeout(300);
    await expect(dialog.locator('.notification-viewport > p[role="status"]')).toHaveCount(0);
});

test('opening shows local notifications while background writes keep invalidating the read', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1&opening=busy');
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('.notification-viewport')).toHaveAttribute('aria-busy', 'false');
    await expect(dialog.getByText('A mention addressed to you', { exact: true })).toBeVisible();
});

test('opening does not report an empty inbox while a failed local read is being retried', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1&opening=slow-retry');
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('.notification-list')).toHaveAttribute('aria-busy', 'false');
    await expect(dialog.getByText('通知はありません', { exact: true })).toHaveCount(0);
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').releaseInitialList());
    await expect(dialog.getByText('A mention addressed to you', { exact: true })).toBeVisible();
});

for (const mode of ['empty', 'fail']) test(`opening exits the skeleton for local ${mode} and honors reduced motion`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`post-history-dialog-playwright.html?notifications=1&opening=${mode}`);
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('.notification-opening-placeholder')).toHaveCount(0);
    await expect(dialog.locator('.notification-viewport')).toHaveAttribute('aria-busy', 'false');
    expect(await dialog.evaluate(node => getComputedStyle(node).animationName)).toBe('none');
    await page.locator('.notification-btn').click();
    await expect(dialog).toHaveCount(0);
});

for (const width of [360, 791]) test(`shared footer uses the available width at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.locator('.notification-btn').click();
    const card = page.getByRole('dialog').locator('.notification-post.plain').first();
    const footer = card.locator(':scope > .post-history-related-card > .post-history-related-card-body > .post-content-preview > .post-content-preview-footer > .post-preview-footer-container > .post-preview-footer');
    await expect(footer).toBeVisible();
    const size = (await footer.boundingBox())!;
    expect(size.height).toBeCloseTo(size.width < 320 ? 72 : 36, 0);
    expect(await card.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await expect(footer.getByRole('button', { name: '引用', exact: true })).toBeVisible();
    await expect(footer.getByRole('button', { name: 'アクションを表示', exact: true })).toBeVisible();
    for (const theme of ['light', 'dark']) {
        await page.evaluate(value => { document.documentElement.classList.remove('light', 'dark'); document.documentElement.classList.add(value); document.documentElement.style.colorScheme = value; }, theme);
        const surface = await page.getByRole('dialog').evaluate(node => getComputedStyle(node).backgroundColor);
        const buttons = footer.locator('button');
        for (const button of await buttons.all()) await expect(button).toHaveCSS('background-color', surface);
        await page.screenshot({ path: info.outputPath(`footer-${width}-${theme}.png`) });
    }
});

for (const width of [360, 280]) test(`read-only footer keeps the date and menu on one row at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1&read-only=1');
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    const footers = dialog.locator('.notification-post .post-preview-footer');
    await expect(footers.first()).toBeVisible();
    await expect(dialog.locator('.notification-post .post-preview-footer-actions button')).toHaveCount(0);
    await page.screenshot({ path: info.outputPath(`read-only-footer-${width}.png`) });
    for (const footer of await footers.all()) {
        const layout = await footer.evaluate(node => {
            const box = (selector: string) => node.querySelector(selector)!.getBoundingClientRect();
            const date = box('.post-preview-date'), menu = box('.post-preview-footer-right button'), self = node.getBoundingClientRect();
            return { height: self.height, sameRow: Math.abs(date.top + date.height / 2 - (menu.top + menu.height / 2)) <= 1,
                menuInside: menu.right <= self.right + 1 && menu.left >= self.left - 1, dateBeforeMenu: date.right <= menu.left + 1 };
        });
        expect(layout).toEqual({ height: 36, sameRow: true, menuInside: true, dateBeforeMenu: true });
    }
    expect(await dialog.locator('.notification-list').evaluate(node => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(0);
});

test('post footers keep actions on their own events without related counts or lists', async ({ page }, info) => {
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.locator('.notification-btn').waitFor({ state: 'attached' });
    await expect(page.locator('.notification-btn')).toBeVisible();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').seedInteractions());
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    const target = dialog.locator('.notification-entry:has(.notification-reaction) .notification-post').first();
    await target.scrollIntoViewIfNeeded();
    await expect(target.locator('.post-preview-footer')).toHaveCount(1);
    await expect(target.getByRole('button', { name: '引用', exact: true })).toBeVisible();
    await expect(target.getByRole('button', { name: /返信 .*件を表示|リアクション .*件を表示/ })).toHaveCount(0);
    await expect(dialog.getByText('Shared footer child reply', { exact: true })).toHaveCount(0);
    await expect(dialog.locator('.notification-post .post-preview-reactions-panel')).toHaveCount(0);
    await target.getByRole('button', { name: 'アクションを表示', exact: true }).first().click();
    for (const [selector, filename] of [['.copy-icon', 'file_copy_'], ['.raw-json-icon', 'data_object_'], ['.broadcast-icon', 'cell_tower_'], ['.trash-icon', 'delete_forever_']]) {
        const icon = page.getByRole('menu').locator(selector);
        await expect(icon).toBeVisible();
        expect(await icon.evaluate(node => getComputedStyle(node).maskImage)).toContain(filename);
    }
    await expect(page.getByRole('menuitem', { name: '削除', exact: true })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: '関連イベントを確認', exact: true })).toHaveCount(0);
    await page.getByRole('menuitem', { name: /JSON/ }).click();
    await expect(page.getByRole('dialog').last().getByText(/Original notification target/)).toBeVisible();
    await page.keyboard.press('Escape');
    await page.screenshot({ path: info.outputPath('shared-footer-360.png') });
    await target.getByRole('button', { name: '引用', exact: true }).first().click();
    await expect(dialog).toHaveCount(0);
    await expect(page.getByTestId('applied')).toHaveText('quote:Original notification target');
});

test('opening, scrolling and reopening never read or fetch post replies or reactions', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.locator('.notification-btn').waitFor({ state: 'attached' });
    await expect(page.locator('.notification-btn')).toBeVisible();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').seedInteractions());
    for (let index = 0; index < 2; index++) {
        await page.locator('.notification-btn').click();
        const dialog = page.getByRole('dialog');
        await expect(dialog.locator('.notification-entry')).toHaveCount(3);
        await dialog.locator('.notification-entry').last().scrollIntoViewIfNeeded();
        await expect(dialog.getByRole('button', { name: /返信 .*件を表示|リアクション .*件を表示/ })).toHaveCount(0);
        await expect(dialog.getByText('関連イベントを取得できませんでした', { exact: true })).toHaveCount(0);
        await page.locator('.notification-btn').click();
        await expect(dialog).toHaveCount(0);
    }
    expect(await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').relatedActivity())).toEqual({ childReads: 0, repairs: 0 });
    expect(await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').cachedChildCount())).toBe(2);
    expect(await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').requests().flat().some((filter: { kinds?: number[]; '#e'?: string[] }) => filter['#e'] && filter.kinds?.some(kind => [1, 42, 1111, 7].includes(kind))))).toBe(false);
});

test('notification headers omit labels and times and identify reposts and replies with SVG icons', async ({ page }, info) => {
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await expect(page.locator('.notification-btn')).toBeVisible();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addReply());
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('.notification-reaction time, .notification-actor time')).toHaveCount(0);
    await expect(dialog.getByText('リアクション', { exact: true })).toHaveCount(0);
    await expect(dialog.getByText('リポスト', { exact: true })).toHaveCount(0);
    await expect(dialog.getByText('返信', { exact: true })).toHaveCount(0);
    const repost = dialog.getByRole('img', { name: 'リポスト', exact: true });
    const reply = dialog.getByRole('button', { name: '返信先を見る', exact: true });
    const heart = dialog.locator('.notification-reaction .favorite-icon').first();
    const heartColor = await heart.evaluate(node => getComputedStyle(node).backgroundColor);
    await heart.locator('xpath=ancestor::button[1]').hover();
    await expect(heart).toHaveCSS('background-color', heartColor);
    await expect(repost).toBeVisible(); await expect(reply).toBeVisible();
    expect(await repost.evaluate(node => getComputedStyle(node).maskImage)).toContain('repost.svg');
    await expect(reply).toHaveText('');
    expect(await reply.locator('.post-history-thread-toggle-icon').evaluate(node => getComputedStyle(node).maskImage)).toContain('arrow_top_right_');
    for (const pill of await dialog.locator('.post-preview-reaction-chip').all()) {
        expect((await pill.boundingBox())!.height).toBeCloseTo(34, 0);
    }
    // Mentions and quotes show the post itself, without a kind badge above it.
    for (const text of ['A mention addressed to you', 'Quote notification text']) {
        const entry = dialog.locator('.notification-entry').filter({ hasText: text });
        await expect(entry.getByText(text, { exact: true })).toBeVisible();
        expect(await entry.evaluate(node => (node.firstElementChild as HTMLElement).classList.contains('notification-post'))).toBe(true);
        expect(await entry.evaluate(node => node.querySelector('.notification-post')!.getBoundingClientRect().left - node.getBoundingClientRect().left)).toBeCloseTo(16, 0);
    }
    await expect(dialog.getByText('メンション', { exact: true })).toHaveCount(0);
    await expect(dialog.getByText('引用', { exact: true })).toHaveCount(0);
    await expect(dialog.getByText('Reply notification text', { exact: true })).toBeVisible();
    const replyEntry = dialog.locator('.notification-entry').filter({ hasText: 'Reply notification text' });
    await expect(replyEntry.getByRole('button', { name: '返信先を見る', exact: true })).toBeVisible();
    const replyCard = replyEntry.locator('.post-history-related-card');
    await expect(replyCard).toHaveCSS('border-inline-start-width', '0px');
    await expect(replyCard).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await page.screenshot({ path: info.outputPath('notification-headers-360.png') });
    await expect(dialog.getByRole('button', { name: '閉じる', exact: true })).toHaveCount(0);
    await openingSettled(dialog);
    const panelBounds = (await dialog.boundingBox())!;
    const footerBounds = (await page.locator('.footer-bar').boundingBox())!;
    expect(panelBounds.y + panelBounds.height).toBeCloseTo(footerBounds.y, 0);
    expect(footerBounds.y + footerBounds.height).toBeCloseTo(844, 0);
    // The footer toggle closes the panel and keeps focus on itself.
    await page.locator('.notification-btn').click();
    await expect(dialog).toHaveCount(0);
    await expect(page.locator('.notification-btn')).toBeFocused();
});

test('notification gallery reaches every image and loads offscreen images when scrolled', async ({ page }, info) => {
    const requested: string[] = [];
    page.on('request', request => {
        if (request.url().startsWith('https://profiles.example/article-')) requested.push(request.url());
    });
    const imageSizes = [[320, 300], [240, 300], [1200, 100], [100, 1200]] as const;
    const imageBodies = await page.evaluate(sizes => sizes.map(([width, height]) => {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d')!;
        context.fillStyle = 'teal';
        context.fillRect(0, 0, width, height);
        return canvas.toDataURL('image/png').split(',')[1];
    }), imageSizes);
    await page.route(/https:\/\/profiles\.example\/article-[0-3]\.png$/, (route) => {
        const index = Number(route.request().url().match(/article-(\d)\.png$/)?.[1]);
        return route.fulfill({
            contentType: 'image/png',
            headers: { 'access-control-allow-origin': '*' },
            body: Buffer.from(imageBodies[index]!, 'base64'),
        });
    });
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await expect(page.locator('.notification-btn')).toBeVisible();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addImagePosts());
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    const article = dialog.locator('.notification-entry').filter({ hasText: 'MANY-ARTICLE-IMAGES' });
    const note = dialog.locator('.notification-entry').filter({ hasText: 'MANY-NOTE-IMAGES' });
    const gallery = article.locator('.media-gallery-preview');
    await expect(gallery.locator('.post-history-image-cell')).toHaveCount(8);
    await expect(note.locator('.post-history-image-cell')).toHaveCount(5);
    await expect(gallery).toHaveCSS('height', '180px');
    await expect(gallery.locator('.post-history-image-cell').first()).toHaveCSS('width', '160px');
    await gallery.scrollIntoViewIfNeeded();
    await expect(gallery.locator('.post-history-media-surface').first()).toBeVisible();
    for (const [index, [naturalWidth, naturalHeight]] of imageSizes.entries()) {
        const card = gallery.locator('.post-history-image-cell').nth(index);
        await card.scrollIntoViewIfNeeded();
        const image = card.locator('img');
        await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBe(naturalWidth);
        await expect.poll(() => image.evaluate(node => new DOMMatrixReadOnly(getComputedStyle(node).transform).a))
            .toBeGreaterThan(1);
        const sizes = await image.evaluate(node => {
            const zoom = new DOMMatrixReadOnly(getComputedStyle(node).transform).a;
            return { zoom, width: node.clientWidth, height: node.clientHeight };
        });
        if (index < 2) {
            const containScale = Math.min(sizes.width / naturalWidth, sizes.height / naturalHeight);
            const paintedWidth = naturalWidth * containScale * sizes.zoom;
            const paintedHeight = naturalHeight * containScale * sizes.zoom;
            if (naturalWidth < naturalHeight) {
                expect(paintedWidth).toBeCloseTo(sizes.width, 0);
                expect(paintedHeight).toBeGreaterThan(sizes.height);
            } else {
                expect(paintedHeight).toBeCloseTo(sizes.height, 0);
                expect(paintedWidth).toBeGreaterThan(sizes.width);
            }
        } else {
            expect(sizes.zoom).toBe(1.5);
        }
    }
    expect(requested.some(url => url.endsWith('/article-7.png'))).toBe(false);
    await gallery.evaluate(element => { element.scrollLeft = element.scrollWidth; });
    await expect(gallery.locator('.post-history-image-cell').last().locator('img')).toBeInViewport();
    expect(requested.some(url => url.endsWith('/article-7.png'))).toBe(true);
    await gallery.evaluate(element => { element.scrollLeft = 0; });
    await expect(note.getByRole('button', { name: '返信', exact: true })).toBeVisible();
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await page.screenshot({ path: info.outputPath('notification-images-360.png') });
    await article.locator('.post-history-media-surface').first().click();
    const viewer = page.locator('.pswp');
    await expect(viewer.locator('.pswp__counter')).toHaveText('1 / 8');
    await page.keyboard.press('ArrowRight');
    await expect(viewer.locator('.pswp__counter')).toHaveText('2 / 8');
    await page.keyboard.press('Escape');
    await expect(viewer).toHaveCount(0);

    for (const [width, galleryHeight, imageWidth] of [
        [460, '250px', '220px'],
        [560, '320px', '280px'],
        [900, '320px', '280px'],
    ] as const) {
        await page.setViewportSize({ width, height: 844 });
        await expect(gallery).toHaveCSS('height', galleryHeight);
        await expect(gallery.locator('.post-history-image-cell').first()).toHaveCSS('width', imageWidth);
    }
});

test('gallery hover arrows page in both directions and hide at the edges', async ({ page }) => {
    await page.setViewportSize({ width: 900, height: 950 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    test.skip(!await page.evaluate(() => matchMedia('(hover: hover) and (pointer: fine)').matches), 'Hover controls require a fine pointer.');
    const trigger = page.locator('.notification-btn');
    await expect(trigger).toBeVisible();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addImagePosts());
    await trigger.click();
    const article = page.getByRole('dialog').locator('.notification-entry').filter({ hasText: 'MANY-ARTICLE-IMAGES' });
    const gallery = article.locator('.media-gallery-preview');
    const previous = article.getByRole('button', { name: '前のメディアを表示' });
    const next = article.getByRole('button', { name: '次のメディアを表示' });
    await gallery.scrollIntoViewIfNeeded();
    await expect(next).toBeEnabled();
    for (const arrow of [previous, next]) {
        await expect(arrow).toHaveCSS('width', '44px');
        await expect(arrow).toHaveCSS('height', '44px');
    }
    await expect(next).toHaveCSS('opacity', '0');
    await gallery.hover();
    await expect(previous).toHaveCSS('opacity', '0');
    await expect(next).toHaveCSS('opacity', '1');
    for (const theme of ['light', 'dark']) {
        await page.evaluate(value => {
            document.documentElement.classList.remove('light', 'dark');
            document.documentElement.classList.add(value);
            document.documentElement.style.colorScheme = value;
        }, theme);
        await next.hover();
        await expect(next).toHaveCSS('background-color', 'rgba(28, 32, 36, 0.98)');
        await expect(next).toHaveCSS('color', 'rgb(255, 255, 255)');
    }
    await next.click();
    const onePage = await gallery.evaluate(node => node.clientWidth);
    await expect.poll(() => gallery.evaluate(node => node.scrollLeft)).toBe(onePage);
    await expect(previous).toHaveCSS('opacity', '1');
    await previous.click();
    await expect.poll(() => gallery.evaluate(node => node.scrollLeft)).toBe(0);
    await expect(previous).toHaveCSS('opacity', '0');
    await gallery.evaluate(node => { node.scrollLeft = node.scrollWidth; });
    await expect(next).toHaveCSS('opacity', '0');
    await expect(previous).toHaveCSS('opacity', '1');
});

test('image controls fit inside a 280px embedded notification dialog', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 850 });
    await page.goto('post-history-dialog-playwright.html?notifications-host=1');
    const frame = page.frameLocator('iframe[title="Notifications in a narrow host"]');
    await expect(frame.locator('.notification-btn')).toBeVisible();
    await frame.locator('.footer-bar').evaluate(element => Reflect.get(element.ownerDocument.defaultView!, '__NOTIFICATIONS__').addImagePosts());
    await frame.locator('.notification-btn').click();
    const dialog = frame.getByRole('dialog');
    const article = dialog.locator('.notification-entry').filter({ hasText: 'MANY-ARTICLE-IMAGES' });
    const gallery = article.locator('.media-gallery-preview');
    await expect(gallery.locator('.post-history-image-cell')).toHaveCount(8);
    await expect(gallery).toHaveCSS('height', '180px');
    await gallery.scrollIntoViewIfNeeded();
    await gallery.evaluate(element => { element.scrollLeft = element.scrollWidth; });
    await expect(gallery.locator('.post-history-image-cell').last().locator('img')).toBeInViewport();
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
});

test('collapses and independently expands long kind 1 and NIP-23 notification posts', async ({ page }, info) => {
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await expect(page.locator('.notification-btn')).toBeVisible();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addLongPosts());
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    const note = dialog.locator('.notification-entry').filter({ hasText: 'LONG-NOTE-START' });
    const article = dialog.locator('.notification-entry').filter({ hasText: 'LONG-ARTICLE-START' });
    const warning = dialog.locator('.notification-entry:has(button:text-is("本文を表示"))');
    await expect(note).toHaveCount(1); await expect(article).toHaveCount(1); await expect(warning).toHaveCount(1);
    const noteText = note.locator('.post-history-preview-text');
    const articleText = article.locator('.post-history-preview-text');
    const noteToggle = note.getByRole('button', { name: 'もっと見る' });
    const articleToggle = article.getByRole('button', { name: 'もっと見る' });
    await expect(noteToggle).toBeVisible(); await expect(articleToggle).toBeVisible();
    expect(await noteToggle.getAttribute('aria-controls')).not.toBe(await articleToggle.getAttribute('aria-controls'));
    const noteHeight = await noteText.evaluate(node => node.getBoundingClientRect().height);
    const articleHeight = await articleText.evaluate(node => node.getBoundingClientRect().height);
    expect(await noteText.evaluate(node => node.scrollHeight)).toBeGreaterThan(noteHeight);
    expect(await articleText.evaluate(node => node.scrollHeight)).toBeGreaterThan(articleHeight);
    await noteToggle.click();
    await expect(note.getByRole('button', { name: '折りたたむ' })).toHaveAttribute('aria-expanded', 'true');
    expect(await noteText.evaluate(node => node.getBoundingClientRect().height)).toBeGreaterThan(noteHeight);
    await expect(articleToggle).toHaveAttribute('aria-expanded', 'false');
    await articleToggle.click();
    expect(await articleText.evaluate(node => node.getBoundingClientRect().height)).toBeGreaterThan(articleHeight);
    await note.getByRole('button', { name: '折りたたむ' }).click();
    await expect(noteToggle).toHaveAttribute('aria-expanded', 'false');
    await article.getByRole('button', { name: '折りたたむ' }).click();
    await warning.getByRole('button', { name: '本文を表示' }).click();
    await expect(dialog.locator('.notification-entry').filter({ hasText: 'LONG-CW-START' }).getByRole('button', { name: 'もっと見る' })).toBeVisible();
    await expect(note.getByRole('button', { name: '返信', exact: true })).toBeVisible();
    await page.screenshot({ path: info.outputPath('notification-long-posts-360.png') });
});

for (const width of [360, 1000]) test(`floating collapse button folds a long notification post from the middle at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 400 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await expect(page.locator('.notification-btn')).toBeVisible();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addLongPosts());
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    const scroller = dialog.locator('.dialog-content');
    const entry = dialog.locator('.notification-entry').filter({ hasText: 'LONG-ARTICLE-START' });
    const text = entry.locator('.post-history-preview-text');
    const floating = dialog.locator('.post-history-floating-collapse-button');
    const expand = entry.getByRole('button', { name: 'もっと見る' });
    await openingSettled(dialog);
    await expect(expand).toBeVisible();
    await expect(floating).toHaveCount(0);
    await expand.click();
    await text.evaluate(node => {
        const root = node.closest('.dialog-content')!;
        root.scrollTop += node.getBoundingClientRect().top - root.getBoundingClientRect().top + 60;
    });
    await expect(floating).toBeInViewport({ ratio: 1 });
    const view = (await scroller.boundingBox())!;
    const button = (await floating.boundingBox())!;
    expect(Math.abs(view.x + view.width / 2 - (button.x + button.width / 2))).toBeLessThanOrEqual(10);
    expect(Math.abs(view.y + view.height - 12 - (button.y + button.height))).toBeLessThanOrEqual(1);
    await page.screenshot({ path: info.outputPath(`notification-floating-${width}.png`) });

    await floating.click();
    await expect(floating).toHaveCount(0);
    await expect(expand).toBeInViewport();
});

test('long notification posts remain usable in a 280px embedded host', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 850 });
    await page.goto('post-history-dialog-playwright.html?notifications-host=1');
    const frame = page.frameLocator('iframe[title="Notifications in a narrow host"]');
    await expect(frame.locator('.notification-btn')).toBeVisible();
    await frame.locator('.footer-bar').evaluate(element => Reflect.get(element.ownerDocument.defaultView!, '__NOTIFICATIONS__').addLongPosts());
    await frame.locator('.notification-btn').click();
    const dialog = frame.getByRole('dialog');
    const article = dialog.locator('.notification-entry').filter({ hasText: 'LONG-ARTICLE-START' });
    const toggle = article.getByRole('button', { name: 'もっと見る' });
    await expect(toggle).toBeVisible();
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await toggle.click();
    await expect(article.getByRole('button', { name: '折りたたむ' })).toHaveAttribute('aria-expanded', 'true');
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
});

test('groups reactions to the same target with actor icons, counts, custom emoji and one preview', async ({ page }, info) => {
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.getByRole('button', { name: '通知（未読あり）' }).click();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addReaction());
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addGroupedReaction());
    const dialog = page.getByRole('dialog');
    const reactions = dialog.locator('.notification-entry:has(.notification-reaction)');
    await expect(reactions).toHaveCount(1);
    const custom = reactions.filter({ has: page.locator('img[alt=":demo:"]') });
    await expect(custom).toHaveCount(1);
    await expect(custom.locator('.notification-reaction .post-preview-reaction-avatar-image')).toHaveCount(3);
    await expect(custom.locator('.notification-reaction time')).toHaveCount(0);
    await expect(custom.locator('.notification-reaction .post-preview-reaction-count')).toHaveText(['2']);
    await expect(custom.getByText('Original notification target', { exact: true })).toBeVisible();
    await expect(custom.getByRole('button', { name: 'リアクションする' })).toHaveCount(1);
    await page.screenshot({ path: info.outputPath('reaction-360.png') });
});

test('groups received zaps on one target with the total, senders and comments at 360px', async ({ page }, info) => {
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.getByRole('button', { name: '通知（未読あり）' }).click();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addZaps());
    const dialog = page.getByRole('dialog');
    const zaps = dialog.locator('.notification-entry:has(.notification-zaps)');
    await expect(zaps).toHaveCount(1);
    // One chip: bolt, total and one avatar per zap, like a reaction chip; comments follow as small chips.
    const chip = zaps.locator('.notification-zap-chip');
    await expect(chip).toHaveCount(1);
    await expect(chip).toContainText('1,021 sats');
    await expect(chip.locator('button.notification-zap-actor')).toHaveCount(2);
    await expect(zaps.locator('.notification-zap-comment-chip')).toHaveCount(2);
    await expect(zaps.getByText('Zap comment one', { exact: true })).toBeVisible();
    await expect(zaps.getByText('Zap comment two', { exact: true })).toBeVisible();
    await expect(zaps.getByText('Original notification target', { exact: true })).toHaveCount(1);
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await page.screenshot({ path: info.outputPath('zaps-360.png') });
});

for (const width of [360, 280]) test(`combines reposts and reactions in one target card at ${width}px`, async ({ page }, info) => {
    if (width === 280) {
        await page.setViewportSize({ width: 800, height: 850 });
        await page.goto('post-history-dialog-playwright.html?notifications-host=1');
    } else {
        await page.setViewportSize({ width, height: 844 });
        await page.goto('post-history-dialog-playwright.html?notifications=1');
    }
    const content = width === 280 ? page.frameLocator('iframe[title="Notifications in a narrow host"]') : page;
    await content.locator('.notification-btn').waitFor({ state: 'attached' });
    await content.locator('body').evaluate(async node => {
        const api = Reflect.get(node.ownerDocument.defaultView!, '__NOTIFICATIONS__');
        await api.addRepost(); await api.addReaction();
    });
    await content.locator('.notification-btn').click();
    const dialog = content.getByRole('dialog');
    const combined = dialog.locator('.notification-entry:has(.notification-actor):has(.notification-reaction)');
    await expect(combined).toHaveCount(1);
    await expect(combined.locator('.notification-reposter')).toHaveCount(2);
    await expect(combined.locator('.notification-repost-icon')).toHaveCount(1);
    await expect(combined.locator('.notification-actor')).toHaveText('2');
    await expect(combined.locator('.single-actor-name')).toHaveCount(0);
    const repostStyle = await combined.locator('.notification-repost-chip').evaluate(node => ({ radius: getComputedStyle(node).borderRadius, background: getComputedStyle(node).backgroundColor }));
    const reactionStyle = await combined.locator('.notification-reaction .post-preview-reaction-chip').first().evaluate(node => ({ radius: getComputedStyle(node).borderRadius, background: getComputedStyle(node).backgroundColor }));
    expect(repostStyle).toEqual(reactionStyle);
    await expect(combined.locator('.notification-reaction .post-preview-reaction-avatar-image')).toHaveCount(2);
    await expect(combined.locator('img[alt=":demo:"]')).toBeVisible();
    await expect(combined.getByText('Original notification target', { exact: true })).toHaveCount(1);
    await expect(combined.locator('.post-preview-footer')).toHaveCount(1);
    await expect(dialog.locator('.notification-entry').first()).toHaveAttribute('data-notification-target', await combined.getAttribute('data-notification-target') as string);
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await page.screenshot({ path: info.outputPath(`combined-${width}.png`) });
    await content.locator('.notification-btn').click();
    await content.locator('body').evaluate(node => Reflect.get(node.ownerDocument.defaultView!, '__NOTIFICATIONS__').replay());
    await content.locator('.notification-btn').click();
    await expect(combined.locator('.notification-reposter')).toHaveCount(2);
    await expect(combined.getByText('Original notification target', { exact: true })).toHaveCount(1);
    expect(await content.locator('body').evaluate(node => Reflect.get(node.ownerDocument.defaultView!, '__NOTIFICATIONS__').relatedActivity())).toEqual({ childReads: 0, repairs: 0 });
    await expect.poll(() => content.locator('body').evaluate(node => Reflect.get(node.ownerDocument.defaultView!, '__NOTIFICATIONS__').unread())).toBe(false);
});

for (const width of [791, 360, 280]) test(`long actor names stay on one line inside notification pills at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width: width === 280 ? 800 : width, height: 850 });
    await page.goto(width === 280 ? 'post-history-dialog-playwright.html?notifications-host=1' : 'post-history-dialog-playwright.html?notifications=1');
    const content = width === 280 ? page.frameLocator('iframe[title="Notifications in a narrow host"]') : page;
    await content.locator('.notification-btn').waitFor({ state: 'attached' });
    const longName = '寿限無 '.repeat(60) + '\n' + 'LongUnbrokenName'.repeat(60);
    await content.locator('body').evaluate((node, name) => Reflect.get(node.ownerDocument.defaultView!, '__NOTIFICATIONS__').setActorName(name), longName);
    await content.locator('.notification-btn').click();
    const dialog = content.getByRole('dialog');
    for (const selector of ['.notification-repost-name', '.single-actor-name']) {
        const name = dialog.locator(selector).first();
        await expect(name).toHaveText(longName);
        await expect(name).toHaveCSS('white-space', 'nowrap');
        await expect(name).toHaveCSS('text-overflow', 'ellipsis');
        expect(await name.evaluate(node => node.scrollWidth > node.clientWidth)).toBe(true);
        const chip = name.locator('..');
        const box = (await chip.boundingBox())!;
        expect(box.height).toBeLessThanOrEqual(40);
        const avatar = (await chip.locator('[data-avatar-image]').first().boundingBox())!;
        expect(avatar.width).toBeCloseTo(26, 0);
        expect(avatar.height).toBeCloseTo(26, 0);
    }
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await page.screenshot({ path: info.outputPath(`actor-name-${width}.png`) });
    await dialog.locator('.single-actor-name').click();
    await expect(content.getByLabel('イベントID・公開鍵', { exact: true })).toBeVisible();
});

for (const width of [360, 280]) test(`live receiving keeps the head and shares one subscription at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width: width === 280 ? 800 : width, height: 850 });
    await page.goto(width === 280 ? 'post-history-dialog-playwright.html?notifications-host=1' : 'post-history-dialog-playwright.html?notifications=1');
    const content = width === 280 ? page.frameLocator('iframe[title="Notifications in a narrow host"]') : page;
    const api = (action: 'live' | 'count') => content.locator('body').evaluate((node, action) => {
        const harness = Reflect.get(node.ownerDocument.defaultView!, '__NOTIFICATIONS__');
        return action === 'live' ? harness.addLive(1) : harness.liveSubscriptions();
    }, action);
    await content.locator('.notification-btn').waitFor({ state: 'attached' });
    await expect.poll(() => api('count')).toBe(1);
    await content.locator('.notification-btn').click();
    const dialog = content.getByRole('dialog');
    await expect(dialog.locator('.notification-entry')).toHaveCount(3);
    await api('live');
    await expect(dialog.getByText('Live notification 1', { exact: true })).toHaveCount(1);
    expect(await dialog.locator('.dialog-content').evaluate(node => node.scrollTop)).toBe(0);
    await content.locator('.notification-btn').click();
    expect(await api('count')).toBe(1);
    await api('live');
    await expect(content.locator('.notification-badge')).toBeVisible();
    await content.locator('.notification-btn').click();
    await expect(dialog.getByText('Live notification 3', { exact: true })).toHaveCount(1);
    await expect(content.locator('.notification-badge')).toHaveCount(0);
    expect(await api('count')).toBe(1);
});

for (const width of [360, 280]) test(`live notifications preserve reading position beyond the local window at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width: width === 280 ? 800 : width, height: 850 });
    await page.goto(width === 280 ? 'post-history-dialog-playwright.html?notifications-host=1' : 'post-history-dialog-playwright.html?notifications=1');
    const content = width === 280 ? page.frameLocator('iframe[title="Notifications in a narrow host"]') : page;
    await content.locator('.notification-btn').waitFor({ state: 'attached' });
    await content.locator('body').evaluate(node => Reflect.get(node.ownerDocument.defaultView!, '__NOTIFICATIONS__').addOlder(100));
    await content.locator('.notification-btn').click();
    const dialog = content.getByRole('dialog');
    await expect(dialog.locator('.notification-entry')).toHaveCount(10);
    await renderThrough(dialog, 99);
    const anchor = dialog.locator('.notification-entry').filter({ hasText: 'Older notification 95' });
    await anchor.scrollIntoViewIfNeeded();
    const top = await settledTop(anchor);
    const requests = await content.locator('body').evaluate(node => Reflect.get(node.ownerDocument.defaultView!, '__NOTIFICATIONS__').requests().length);
    await content.locator('body').evaluate(node => Reflect.get(node.ownerDocument.defaultView!, '__NOTIFICATIONS__').addLive(1));
    // Wait for the local snapshot to reach the DOM before measuring its geometry.
    await dialog.getByText('Live notification 1', { exact: true }).waitFor({ state: 'attached' });
    await expect(anchor).toBeVisible();
    await expect.poll(async () => Math.abs((await anchor.boundingBox())!.y - top)).toBeLessThanOrEqual(1);
    expect(await dialog.locator('.notification-entry').count()).toBeGreaterThan(99);
    const afterRequests = await content.locator('body').evaluate(node => Reflect.get(node.ownerDocument.defaultView!, '__NOTIFICATIONS__').requests());
    expect(afterRequests.length, JSON.stringify(afterRequests.map((filters: any[]) => filters.map(filter => ({ kinds: filter.kinds, ids: filter.ids?.length }))))).toBe(requests);
    await page.screenshot({ path: info.outputPath(`live-scroll-${width}.png`) });
});

test('arriving notifications keep the reading position while the panel is still sliding', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 650 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.locator('.notification-btn').waitFor({ state: 'attached' });
    await expect.poll(() => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').liveSubscriptions())).toBe(1);
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addOlder(30));
    // Hold the opening slide so that the list is measured while the panel is offset.
    await page.evaluate(() => document.documentElement.style.setProperty('--motion-enter', '600s'));
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('.notification-entry')).toHaveCount(10);
    await expect(dialog.locator('.notification-target-placeholder')).toHaveCount(0);
    expect(await dialog.evaluate(node => getComputedStyle(node).animationName)).toMatch(/dialog-sheet-enter$/);
    const id = await dialog.locator('.notification-entry').nth(4).evaluate(node => {
        const root = node.closest('.dialog-content')!;
        root.scrollTop += node.getBoundingClientRect().top - root.getBoundingClientRect().top + 4;
        return node.getAttribute('data-notification-id')!;
    });
    const card = dialog.locator(`.notification-entry[data-notification-id="${id}"]`);
    const offset = () => card.evaluate(node => node.getBoundingClientRect().top - node.closest('.dialog-content')!.getBoundingClientRect().top);
    const before = await offset();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addLive(1));
    await dialog.getByText('Live notification 1', { exact: true }).waitFor({ state: 'attached' });
    await expect.poll(async () => Math.abs(await offset() - before)).toBeLessThanOrEqual(1);
    expect(await dialog.evaluate(node => node.getBoundingClientRect().top)).toBeGreaterThan(5);
    await dialog.evaluate(node => node.getAnimations().forEach(animation => animation.finish()));
    expect(await dialog.evaluate(node => node.getBoundingClientRect().top)).toBeCloseTo(0, 0);
    expect(Math.abs(await offset() - before)).toBeLessThanOrEqual(1);
});

test('new reactions get their own card without moving the grouped one being read', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 650 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.locator('.notification-btn').waitFor({ state: 'attached' });
    await expect.poll(() => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').liveSubscriptions())).toBe(1);
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addOlder(30));
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('.notification-entry')).toHaveCount(10);
    await expect(dialog.getByText('Older notification 29', { exact: true })).toHaveCount(0);
    const reactions = dialog.locator('.notification-entry:has(.notification-reaction)');
    // A target arriving above the card changes its height, which is not what this covers.
    await expect(dialog.locator('.notification-target-placeholder')).toHaveCount(0);
    const card = dialog.locator(`.notification-entry[data-notification-id="${await reactions.getAttribute('data-notification-id')}"]`);
    await card.scrollIntoViewIfNeeded();
    await card.evaluate(node => { const root = node.closest('.dialog-content')!; root.scrollTop += node.getBoundingClientRect().top - root.getBoundingClientRect().top + 4; });
    const top = (await card.boundingBox())!.y;
    await card.evaluate(node => { node.dataset.retained = 'yes'; });
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addLive(1, true));
    await expect(reactions).toHaveCount(2);
    await expect(card).toHaveAttribute('data-retained', 'yes');
    // Scroll offsets may be rounded to physical pixels in WebKit.
    await expect.poll(async () => Math.abs((await card.boundingBox())!.y - top)).toBeLessThanOrEqual(1);
    // The next one joins the new card, so the post is not repeated.
    await reactions.first().evaluate(node => { node.dataset.retained = 'new'; });
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addLive(1, true));
    await expect(reactions.first().locator('.notification-row')).toHaveCount(2);
    await expect(reactions).toHaveCount(2);
    await expect(reactions.first()).toHaveAttribute('data-retained', 'new');
    await expect.poll(async () => Math.abs((await card.boundingBox())!.y - top)).toBeLessThanOrEqual(1);
    await expect.poll(() => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').unread())).toBe(false);
});

/** `counts` holds the dots of each new entry: they are on its first avatars, one per row, and clear of what is before the avatar. */
async function expectNewDots(dialog: Locator, counts: number[]) {
    const entries = await dialog.locator('.notification-entry').evaluateAll(nodes => nodes.map(entry => ({
        isNew: entry.classList.contains('notification-new'),
        background: getComputedStyle(entry).backgroundColor,
        dots: [...entry.querySelectorAll('.post-preview-reaction-actors, .post-history-related-author')].flatMap((node, index) => {
            const dot = getComputedStyle(node, '::after');
            if (dot.content === 'none') return [];
            const before = node.previousElementSibling?.getBoundingClientRect().right ?? -Infinity;
            return [{ index, clear: node.getBoundingClientRect().left + parseFloat(dot.left) >= before }];
        }),
    })));
    expect(entries.filter(entry => entry.isNew).map(entry => entry.dots))
        .toEqual(counts.map(count => Array.from({ length: count }, (_, index) => ({ index, clear: true }))));
    expect(entries.filter(entry => !entry.isNew).flatMap(entry => entry.dots)).toEqual([]);
    // The dot is the only mark.
    expect(new Set(entries.map(entry => entry.background))).toEqual(new Set(['rgba(0, 0, 0, 0)']));
}

for (const width of [360, 280]) test(`notifications new since the last opening show one by one with their time and are grouped at the next opening at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1&container=1');
    const button = page.locator('.notification-btn'), dialog = page.getByRole('dialog');
    const interactions = dialog.locator('.notification-entry:has(:is(.notification-reaction, .notification-actor, .notification-zaps))');
    const read = () => expect.poll(() => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').unread())).toBe(false);
    await button.click();
    // Everything saved before the first opening is one group without times.
    await expect(interactions).toHaveCount(1);
    await expect(interactions.locator('time')).toHaveCount(0);
    const marked = dialog.locator('.notification-new');
    await expect(marked).toHaveCount(0);
    await read();
    // The page kept in memory follows the read state a moment later.
    await expect.poll(() => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').previewKnowsReadHistory())).toBe(true);
    await button.click();
    await expect(dialog).toHaveCount(0);
    await page.evaluate(async () => {
        const api = Reflect.get(window, '__NOTIFICATIONS__');
        await api.addRepost(); await api.addReaction(); await api.addZaps(true); await api.addReply();
    });
    await button.click();
    await expect(interactions).toHaveCount(2);
    const rows = interactions.first().locator('.notification-row');
    await expect(rows).toHaveCount(4);
    await expect(rows.locator('time')).toHaveCount(4);
    await expect(rows.locator('time').first()).toHaveText(/\d/);
    const stamps = await rows.locator('time').evaluateAll(nodes => nodes.map(node => node.getAttribute('datetime')!));
    expect(stamps).toEqual([...stamps].sort().reverse());
    await expect(interactions.last().locator('time')).toHaveCount(0);
    // A new reply is marked like a new reaction; what was seen before is not.
    await expect(marked).toHaveCount(2);
    await expect(marked.filter({ hasText: 'Reply notification text' })).toHaveCount(1);
    await expect(marked.getByText('新着', { exact: true })).toHaveCount(2);
    // A dot on the avatar of every new row and of the new reply, none on the post below or on what was seen.
    await expectNewDots(dialog, [4, 1]);
    await expect(interactions.first().getByText('Original notification target', { exact: true })).toHaveCount(1);
    // Marking them read does not regroup them while the list stays open.
    await read();
    await expect(rows).toHaveCount(4);
    const right = (await interactions.first().boundingBox())!;
    for (const row of await rows.all()) {
        const time = (await row.locator('time').boundingBox())!, chip = (await row.locator('.post-preview-reaction-chip').first().boundingBox())!;
        expect(time.x + time.width).toBeCloseTo(right.x + right.width, 0);
        expect(chip.x + chip.width).toBeLessThanOrEqual(time.x);
        expect(Math.abs(time.y - chip.y)).toBeLessThanOrEqual(1);
    }
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await openingSettled(dialog);
    await page.screenshot({ path: info.outputPath(`new-notifications-${width}.png`) });
    await button.click();
    await expect(dialog).toHaveCount(0);
    await button.click();
    await expect(interactions).toHaveCount(1);
    await expect(interactions.locator('time')).toHaveCount(0);
    await expect(interactions.locator('.notification-reposter')).toHaveCount(2);
    await expect(marked).toHaveCount(0);
});

test('a burst of new notifications shows one by one, keeps the row being read and is grouped at the next opening', async ({ page }, info) => {
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1&container=1');
    const button = page.locator('.notification-btn'), dialog = page.getByRole('dialog');
    await button.click();
    await expect(dialog.locator('.notification-entry').first()).toBeVisible();
    await expect.poll(() => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').previewKnowsReadHistory())).toBe(true);
    await button.click();
    await expect(dialog).toHaveCount(0);
    // Twelve reactions and twelve reposts of one post, more than fit on the screen.
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addManyActors(12));
    await button.click();
    const card = dialog.locator('.notification-new');
    await expect(card).toHaveCount(1);
    const rows = card.locator('.notification-row');
    await expect(rows).toHaveCount(24);
    await expect(rows.locator('time')).toHaveCount(24);
    await expect(card.locator('.post-preview-reaction-chip')).toHaveCount(24);
    await expect(card.getByText('Original notification target', { exact: true })).toHaveCount(1);
    await expectNewDots(dialog, [24]);
    await openingSettled(dialog);
    await page.screenshot({ path: info.outputPath('new-burst.png') });
    await expect.poll(() => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').unread())).toBe(false);
    // One more joins the card at its top while a row further down is being read.
    const reading = rows.nth(8);
    await reading.evaluate(node => {
        node.dataset.reading = 'yes';
        const root = node.closest('.dialog-content')!;
        root.scrollTop += node.getBoundingClientRect().top - root.getBoundingClientRect().top;
    });
    const top = (await card.locator('[data-reading]').boundingBox())!.y;
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addLive(1, true));
    await expect(rows).toHaveCount(25);
    await expect.poll(async () => Math.abs((await card.locator('[data-reading]').boundingBox())!.y - top)).toBeLessThanOrEqual(1);
    await expect.poll(() => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').unread())).toBe(false);
    await button.click();
    await expect(dialog).toHaveCount(0);
    await button.click();
    await expect(dialog.locator('.notification-entry:has(.notification-actor):has(.notification-reaction)')).toHaveCount(1);
    await expect(dialog.locator('.notification-row')).toHaveCount(0);
    await expectNewDots(dialog, []);
});

for (const kind of [6, 7]) for (const multiple of [false, true]) test(`actor selection opens target input for kind ${kind}, multiple=${multiple}`, async ({ page }, info) => {
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.locator('.notification-btn').waitFor({ state: 'attached' });
    if (multiple) await page.evaluate(value => {
        const api = Reflect.get(window, '__NOTIFICATIONS__');
        return value === 6 ? api.addRepost() : api.addGroupedReaction();
    }, kind);
    const sources = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').sourceEvents()) as Array<{ id: string; pubkey: string; kind: number }>;
    await page.locator('.notification-btn').click();
    const prefix = kind === 6 ? '.notification-actor' : '.notification-reaction';
    const chip = page.locator(`${prefix} .post-preview-reaction-chip`).first();
    if (kind === 6 && !multiple) await expect(chip.locator('.post-preview-reaction-count')).toHaveCount(0);
    if (!multiple) await expect(chip).toContainText('Fixture sender');
    const button = multiple ? chip.locator('button[data-notification-event]').first() : chip;
    const id = await button.getAttribute('data-notification-event');
    const source = sources.find(event => event.id === id)!;
    expect(source.kind).toBe(kind);
    await page.screenshot({ path: info.outputPath(`actor-${kind}-${multiple}.png`) });
    await button.focus(); await page.keyboard.press('Enter');
    await expect(page.locator('.notification-list')).toHaveCount(0);
    const input = page.getByLabel('イベントID・公開鍵', { exact: true });
    await expect(input).toBeVisible();
    const pointer = nip19.decode((await input.inputValue()).replace(/^nostr:/, ''));
    expect(pointer.type).toBe('nevent');
    expect(pointer.data).toMatchObject({ id: source.id, author: source.pubkey, kind });
});

for (const width of [360, 280]) test(`long zap comments stay inside the notification card at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.locator('.notification-btn').waitFor({ state: 'attached' });
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addZaps(true));
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    const entry = dialog.locator('.notification-entry:has(.notification-zaps)');
    await expect(entry.locator('button.notification-zap-comment-chip')).toHaveCount(2);
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    const overflow = await entry.evaluate(node => {
        const right = node.getBoundingClientRect().right;
        return [...node.querySelectorAll('.notification-zap-comment-chip')].some(chip => chip.getBoundingClientRect().right > right + 0.5);
    });
    expect(overflow).toBe(false);
    await page.screenshot({ path: info.outputPath(`zap-long-${width}.png`) });
});

for (const mode of ['profile', 'avatar', 'comment'] as const) test(`pressing a zap opens target input with the kind 9735 receipt, ${mode}`, async ({ page }, info) => {
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.locator('.notification-btn').waitFor({ state: 'attached' });
    await page.evaluate(value => {
        const api = Reflect.get(window, '__NOTIFICATIONS__');
        return value === 'profile' ? api.addProfileZap() : api.addZaps();
    }, mode);
    const sources = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').sourceEvents()) as Array<{ id: string; pubkey: string; kind: number }>;
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    let button;
    if (mode === 'profile') {
        // One zap: bolt, amount, avatar and name in one pressable chip, with the comment below.
        button = dialog.locator('button.notification-zap-chip');
        await expect(button).toHaveCount(1);
        await expect(button).toContainText('5 sats');
        await expect(button).toContainText('Profile zap comment');
        await expect(button).toContainText('プロフィールへの Zap');
        await expect(button.locator('.notification-zap-name')).not.toBeEmpty();
    } else if (mode === 'avatar') {
        button = dialog.locator('.notification-zap-chip button.notification-zap-actor').first();
    } else {
        button = dialog.locator('button.notification-zap-comment-chip').filter({ hasText: 'Zap comment two' });
        await expect(button).toContainText('1,000 sats');
    }
    await expect(button).toBeVisible();
    // Chips keep the reaction chip's own background, not a transparent button.
    if (mode !== 'avatar') expect(await button.evaluate(node => getComputedStyle(node).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await page.screenshot({ path: info.outputPath(`zap-chip-${mode}.png`) });
    const id = await button.getAttribute('data-notification-event');
    const source = sources.find(event => event.id === id)!;
    expect(source.kind).toBe(9735);
    await button.focus(); await page.keyboard.press('Enter');
    await expect(page.locator('.notification-list')).toHaveCount(0);
    const input = page.getByLabel('イベントID・公開鍵', { exact: true });
    await expect(input).toBeVisible();
    const pointer = nip19.decode((await input.inputValue()).replace(/^nostr:/, ''));
    expect(pointer.type).toBe('nevent');
    expect(pointer.data).toMatchObject({ id: source.id, author: source.pubkey, kind: 9735 });
});

test('wraps many reaction and repost actors inside the chip at 360px', async ({ page }, info) => {
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.locator('.notification-btn').waitFor({ state: 'attached' });
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addManyActors(16));
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    const entry = dialog.locator('.notification-entry:has(.notification-actor):has(.notification-reaction)').first();
    await expect(entry.locator('.notification-reaction .post-preview-reaction-actor')).not.toHaveCount(0);
    // The page kept in memory shows first; the actors saved just before opening follow.
    await expect(entry.locator('.post-preview-reaction-count').first()).toBeVisible();
    await page.screenshot({ path: info.outputPath('many-actors.png') });
    const overflow = await entry.evaluate(node => {
        const bounds = node.getBoundingClientRect();
        return [...node.querySelectorAll('.post-preview-reaction-chip')].map(chip => {
            const box = chip.getBoundingClientRect();
            const outside = [...chip.querySelectorAll('.post-preview-reaction-actor, .post-preview-reaction-summary, .notification-kind-icon')]
                .filter(child => { const r = child.getBoundingClientRect(); return r.top < box.top - 0.5 || r.bottom > box.bottom + 0.5 || r.left < box.left - 0.5 || r.right > box.right + 0.5; }).length;
            return { outside, right: box.right - bounds.right, height: box.height,
                summaryHeight: chip.querySelector('.post-preview-reaction-summary')?.getBoundingClientRect().height ?? 0,
                countHeight: chip.querySelector('.post-preview-reaction-count')?.getBoundingClientRect().height ?? 0 };
        });
    });
    for (const chip of overflow) {
        expect(chip.outside).toBe(0);
        expect(chip.right).toBeLessThanOrEqual(0.5);
        expect(chip.summaryHeight).toBeLessThanOrEqual(26);
        expect(chip.countHeight).toBeGreaterThan(0);
        expect(chip.countHeight).toBeLessThanOrEqual(20);
    }
    expect(overflow.some(chip => chip.height > 34)).toBe(true);
    expect(await dialog.locator('.notification-list').evaluate(node => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(0);
});

test('keeps an incompatible reaction separate without hiding the valid target', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await expect(page.getByRole('button', { name: '通知（未読あり）' })).toBeVisible();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').addMismatchedReaction());
    await page.getByRole('button', { name: '通知（未読あり）' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByText('Original notification target', { exact: true })).toHaveCount(2);
    const reactions = dialog.locator('.notification-entry:has(.notification-reaction)');
    await expect(reactions).toHaveCount(2);
    await expect(reactions.filter({ hasText: 'Original notification target' })).toHaveCount(1);
    const incompatible = reactions.filter({ hasNot: page.locator('.notification-post') });
    await expect(incompatible).toHaveCount(1);
    await expect(incompatible.getByRole('button', { name: '再試行', exact: true })).toHaveCount(1);
});

test('centers history with a shortcut on either side at desktop, phone, and embedded widths', async ({ page }) => {
    for (const width of [800, 360, 280]) {
        await page.setViewportSize({ width: 800, height: 850 });
        if (width === 280) {
            await page.goto('post-history-dialog-playwright.html?notifications-host=1');
        } else {
            await page.setViewportSize({ width, height: 850 });
            await page.goto('post-history-dialog-playwright.html?notifications=1');
        }
        const frame = width === 280 ? page.frameLocator('iframe[title="Notifications in a narrow host"]') : page;
        const footer = frame.locator('.footer-bar');
        await expect(footer).toBeVisible();
        for (const slots of [{ left: null, right: 'notifications' }, { left: 'notifications', right: null },
            { left: null, right: 'quote-notification' }, { left: 'image-quality', right: null }]) {
            await footer.evaluate((element, value) => {
                const view = element.ownerDocument.defaultView!;
                Reflect.get(view, '__NOTIFICATIONS__').setShortcuts(value);
            }, slots);
            const geometry = await footer.evaluate(element => {
                const rect = element.getBoundingClientRect();
                const history = element.querySelector<HTMLElement>('.post-history-btn')!.getBoundingClientRect();
                const buttons = Array.from(element.querySelectorAll<HTMLElement>('button')).map(button => {
                    const box = button.getBoundingClientRect();
                    return { left: box.left, right: box.right };
                });
                return { offset: Math.abs((history.left + history.right - rect.left - rect.right) / 2), buttons,
                    left: rect.left, right: rect.right, scrollWidth: element.ownerDocument.documentElement.scrollWidth,
                    viewportWidth: element.ownerDocument.documentElement.clientWidth };
            });
            expect(geometry.offset, `${width}: ${JSON.stringify(slots)} ${JSON.stringify(geometry)}`).toBeLessThanOrEqual(1);
            expect(geometry.scrollWidth).toBeLessThanOrEqual(geometry.viewportWidth);
            for (const button of geometry.buttons) {
                expect(button.left).toBeGreaterThanOrEqual(geometry.left - 0.5);
                expect(button.right).toBeLessThanOrEqual(geometry.right + 0.5);
            }
            for (let i = 1; i < geometry.buttons.length; i++) expect(geometry.buttons[i]!.left).toBeGreaterThanOrEqual(geometry.buttons[i - 1]!.right - 0.5);
        }
    }
});

test('upgrades a v18 history and read notification without resetting data or refetching the target', async ({ page }) => {
    const ownerKey = generateSecretKey(), authorKey = generateSecretKey(), owner = getPublicKey(ownerKey);
    const now = Math.floor(Date.now() / 1000);
    const original = finalizeEvent({ kind: 1, content: 'Original notification target', tags: [], created_at: now - 10 }, ownerKey);
    const incoming = [finalizeEvent({ kind: 7, content: '+', tags: [['p', owner], ['e', original.id]], created_at: now }, authorKey)];
    await page.route('**/migration-seed.html', route => route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>migration fixture</title>' }));
    await page.goto('migration-seed.html');
    await page.evaluate(async fixture => {
        const schemaUrl = new URL('src/lib/swIndexedDbSchema.ts', location.href).href;
        const { ensureCurrentEHagakiDbSchema } = await import(/* @vite-ignore */ schemaUrl);
        localStorage.setItem('notificationPublicFixture', JSON.stringify(fixture));
        const db = await new Promise<IDBDatabase>((resolve, reject) => {
            const opening = indexedDB.open('eHagakiDB', 180);
            opening.onupgradeneeded = () => {
                ensureCurrentEHagakiDbSchema(opening.result, 'sharedMedia', opening.transaction);
                opening.result.deleteObjectStore('events');
                opening.result.deleteObjectStore('eventStoreMigration');
            };
            opening.onsuccess = () => resolve(opening.result); opening.onerror = () => reject(opening.error);
        });
        await new Promise<void>((resolve, reject) => {
            const tx = db.transaction(['postHistory', 'notifications'], 'readwrite');
            const event = fixture.original;
            tx.objectStore('postHistory').put({ id: event.id, eventId: event.id, pubkeyHex: event.pubkey, kind: event.kind,
                content: event.content, tags: event.tags, rawEvent: event, createdAt: event.created_at, postedAt: 12345,
                acceptedRelays: ['wss://accepted.example/'], fetchedRelays: ['wss://fixture.example/'], relayHints: [], media: [], updatedAt: 1, schemaVersion: 1 });
            for (const event of fixture.incoming) tx.objectStore('notifications').put({ id: `${fixture.owner}:${event.id}`,
                ownerPubkeyHex: fixture.owner, eventId: event.id, event, createdAt: event.created_at,
                receivedAt: 456, unread: 0, relayUrls: ['wss://fixture.example/'] });
            tx.oncomplete = () => resolve(); tx.onerror = () => reject(tx.error);
        }); db.close();
    }, { owner, original, incoming });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.getByRole('button', { name: '通知', exact: true }).click();
    await expect(page.getByRole('dialog').getByText('Original notification target', { exact: true })).toBeVisible();
    const saved = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').storage());
    expect(saved.event?.rawEvent).toEqual(JSON.parse(JSON.stringify(original)));
    expect(saved.notifications).toMatchObject([{ unread: 0, receivedAt: 456 }]);
    expect(saved.notifications[0]).not.toHaveProperty('event');
    expect(await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').requests().flat()
        .filter((filter: { ids?: string[] }) => filter.ids?.length).length)).toBe(0);
});

test('notification targets survive reload and are read from the shared event store without another target REQ', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.getByRole('button', { name: '通知（未読あり）' }).click();
    await expect(page.getByRole('dialog').getByText('Original notification target', { exact: true })).toHaveCount(2);
    const stored = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').storage());
    expect(stored.event?.rawEvent.content).toBe('Original notification target');
    expect(stored.notifications).toHaveLength(4);
    for (const notification of stored.notifications) expect(notification).not.toHaveProperty('event');
    await page.reload();
    await page.getByRole('button', { name: '通知', exact: true }).click();
    await expect(page.getByRole('dialog').getByText('Original notification target', { exact: true })).toHaveCount(2);
    const targetRequests = await page.evaluate(() => {
        const fixture = JSON.parse(localStorage.getItem('notificationPublicFixture')!);
        const harness = Reflect.get(window, '__NOTIFICATIONS__');
        return harness.requests().flat().filter((filter: { ids?: string[] }) => filter.ids?.includes(fixture.original.id)).length;
    });
    expect(targetRequests).toBe(0);
});

async function expectContainedActorAvatar(dialog: Locator) {
    const actor = dialog.locator('.notification-actor');
    await expect(actor).toContainText('Fixture sender');
    const image = actor.locator('img[data-avatar-image]');
    await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBe(512);
    const bounds = await image.evaluate(node => {
        const image = node.getBoundingClientRect();
        const avatar = node.parentElement!.getBoundingClientRect();
        const actor = node.closest('.notification-actor')!.getBoundingClientRect();
        return {
            image: { left: image.left, top: image.top, right: image.right, bottom: image.bottom, width: image.width, height: image.height },
            avatar: { left: avatar.left, top: avatar.top, right: avatar.right, bottom: avatar.bottom, width: avatar.width, height: avatar.height },
            actor: { left: actor.left, top: actor.top, right: actor.right, bottom: actor.bottom },
        };
    });
    expect(bounds.image.width).toBeCloseTo(26);
    expect(bounds.image.height).toBeCloseTo(26);
    expect(bounds.avatar.width).toBeCloseTo(26);
    expect(bounds.avatar.height).toBeCloseTo(26);
    for (const container of [bounds.avatar, bounds.actor]) {
        expect(bounds.image.left).toBeGreaterThanOrEqual(container.left);
        expect(bounds.image.top).toBeGreaterThanOrEqual(container.top);
        expect(bounds.image.right).toBeLessThanOrEqual(container.right);
        expect(bounds.image.bottom).toBeLessThanOrEqual(container.bottom);
    }
}

async function expectRoundNotification(button: Locator) {
    const box = await button.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeCloseTo(box!.height);
    expect(box!.width).toBeGreaterThanOrEqual(44);
}

test('notifications persist read state, render quotes, and hand reply/reaction to the composer', async ({ page }, info) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await page.waitForFunction(() => Reflect.has(window, '__NOTIFICATIONS__'));
    const button = page.getByRole('button', { name: '通知（未読あり）', exact: true });
    await expect(button).toBeVisible();
    await expectRoundNotification(button);
    await expect(page.locator('.notification-badge')).toBeVisible();
    await button.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByText('A mention addressed to you', { exact: true })).toBeVisible();
    await expect(dialog.getByText('Quote notification text', { exact: true })).toBeVisible();
    await expect(dialog.getByText('Original notification target', { exact: true }).first()).toBeVisible();
    const targets = dialog.locator('.notification-post.plain > .post-history-related-card');
    await expect(targets).toHaveCount(3);
    for (const target of await targets.all()) {
        await expect(target).toHaveCSS('border-inline-start-width', '0px');
        await expect(target).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
        const lefts = await target.evaluate(node => ['.post-history-related-author', '.post-history-preview-text', '.post-preview-date']
            .map(selector => node.querySelector(selector)!.getBoundingClientRect().left));
        expect(lefts[1]).toBeCloseTo(lefts[0], 0);
        expect(lefts[2]).toBeCloseTo(lefts[0], 0);
    }
    const quote = dialog.locator('.notification-entry').filter({ hasText: 'Quote notification text' })
        .locator('.notification-quote-list > .notification-post > .post-history-related-card');
    await expect(quote).toHaveCSS('border-inline-start-width', '2px');
    for (const text of ['Quote notification text', 'A mention addressed to you']) {
        const source = dialog.locator('.notification-entry').filter({ hasText: text }).locator('.notification-post').first();
        await expect(source).toHaveClass(/\bplain\b/);
    }
    await expectContainedActorAvatar(dialog);
    await expect(page.locator('.notification-badge')).toHaveCount(0);
    await page.evaluate(() => (window as any).__NOTIFICATIONS__.add());
    await expect(dialog.getByText('New incoming notification', { exact: true })).toBeVisible();
    await expect.poll(() => page.evaluate(() => (window as any).__NOTIFICATIONS__.unread())).toBe(false);
    const mention = dialog.locator('.notification-entry').filter({ hasText: 'A mention addressed to you' });
    await mention.getByRole('button', { name: '返信', exact: true }).click();
    await expect(dialog).toHaveCount(0);
    await expect(page.getByTestId('applied')).toHaveText('reply:A mention addressed to you');
    await page.getByRole('button', { name: '通知', exact: true }).click();
    await page.getByRole('dialog').locator('.notification-entry').filter({ hasText: 'A mention addressed to you' })
        .getByRole('button', { name: 'リアクションする', exact: true }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.getByTestId('applied')).toHaveText('reaction:A mention addressed to you');
    await page.evaluate(() => (window as any).__NOTIFICATIONS__.replay());
    await expect(page.locator('.notification-badge')).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => (window as any).__NOTIFICATIONS__.count())).toBe(5);
    await page.getByRole('button', { name: '通知', exact: true }).click();
    await expect(page.getByRole('dialog').locator('.notification-entry')).toHaveCount(4);
    await expect(page.getByRole('dialog').getByText('Original notification target', { exact: true })).toHaveCount(2);
    await page.screenshot({ path: info.outputPath('notifications-360.png') });
    await page.goBack();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.getByRole('button', { name: '通知', exact: true })).toBeFocused();
});

test('notification controls reflow in a 280px embedded viewport with both shortcuts', async ({ page }, info) => {
    await page.setViewportSize({ width: 800, height: 850 });
    await page.goto('post-history-dialog-playwright.html?notifications-host=1');
    const embedded = page.frameLocator('iframe[title="Notifications in a narrow host"]');
    await expect(embedded.getByRole('button', { name: '通知（未読あり）' })).toBeVisible();
    await expectRoundNotification(embedded.getByRole('button', { name: '通知（未読あり）' }));
    const boxes = await embedded.locator('.footer-bar button').evaluateAll(nodes => nodes.map(node => {
        const box = node.getBoundingClientRect(); return { left: box.left, right: box.right, width: box.width };
    }));
    expect(boxes).toHaveLength(5);
    for (const box of boxes) { expect(box.left).toBeGreaterThanOrEqual(0); expect(box.right).toBeLessThanOrEqual(280); expect(box.width).toBeGreaterThan(20); }
    for (let index = 1; index < boxes.length; index++) expect(boxes[index]!.left).toBeGreaterThanOrEqual(boxes[index - 1]!.right);
    await embedded.getByRole('button', { name: '通知（未読あり）' }).click();
    await expect(embedded.getByRole('dialog')).toBeVisible();
    await expect(embedded.getByRole('dialog').locator('.notification-entry')).toHaveCount(3);
    await expect(embedded.getByRole('dialog').getByText('Original notification target', { exact: true })).toHaveCount(2);
    await expectContainedActorAvatar(embedded.getByRole('dialog'));
    expect(await embedded.getByRole('dialog').evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await page.screenshot({ path: info.outputPath('notifications-280.png') });
    await embedded.locator('.notification-btn').click();
    await expect(embedded.getByRole('dialog')).toHaveCount(0);
});

test('read state survives reloads and is shared across tabs, while hidden dialogs leave arrivals unread', async ({ page, context }) => {
    const url = 'post-history-dialog-playwright.html?notifications=1';
    await page.goto(url);
    await page.getByRole('button', { name: '通知（未読あり）' }).click();
    await expect(page.getByRole('dialog').locator('.notification-entry')).toHaveCount(3);
    await expect.poll(() => page.evaluate(() => (window as any).__NOTIFICATIONS__.unread())).toBe(false);
    await page.evaluate(() => {
        Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'hidden' });
        document.dispatchEvent(new Event('visibilitychange'));
    });
    await page.evaluate(() => (window as any).__NOTIFICATIONS__.add());
    await expect(page.getByRole('dialog').getByText('New incoming notification', { exact: true })).toBeVisible();
    expect(await page.evaluate(() => (window as any).__NOTIFICATIONS__.unread())).toBe(true);
    await page.evaluate(() => {
        Object.defineProperty(document, 'visibilityState', { configurable: true, value: 'visible' });
        document.dispatchEvent(new Event('visibilitychange'));
    });
    await expect.poll(() => page.evaluate(() => (window as any).__NOTIFICATIONS__.unread())).toBe(false);
    await page.locator('.notification-btn').click();
    const second = await context.newPage(); await second.goto(url);
    await expect(second.getByRole('button', { name: '通知', exact: true })).toBeVisible();
    await second.evaluate(() => (window as any).__NOTIFICATIONS__.add());
    await expect(page.locator('.notification-badge')).toBeVisible();
    await page.getByRole('button', { name: '通知（未読あり）' }).click();
    await expect(page.getByRole('dialog').locator('.notification-entry')).toHaveCount(5);
    await expect(second.locator('.notification-badge')).toHaveCount(0);
    await page.reload();
    await expect(page.getByRole('button', { name: '通知', exact: true })).toBeVisible();
    expect(await page.evaluate(() => (window as any).__NOTIFICATIONS__.count())).toBe(6);
});

test('unavailable targets retain the incoming notification and offer retry', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1&missing=1');
    await page.getByRole('button', { name: '通知（未読あり）' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByText('Quote notification text', { exact: true })).toBeVisible();
    const unavailable = dialog.locator('.notification-entry').filter({ hasText: '元の投稿を表示できません' });
    await expect(unavailable).toHaveCount(1);
    await expect(unavailable.first().getByRole('button', { name: '再試行', exact: true })).toBeVisible();
    await unavailable.first().getByRole('button', { name: '再試行', exact: true }).click();
    await expect(dialog.locator('.notification-entry')).toHaveCount(3);
});

test('opening notifications clears unread saved beyond the first local page without fetching more', async ({ page }) => {
    // The next cards render once the list end is within 600px of the viewport. At the default
    // height the first ten short cards already are, so keep them clear of that distance.
    await page.setViewportSize({ width: page.viewportSize()!.width, height: 480 });
    const url = 'post-history-dialog-playwright.html?notifications=1';
    await page.goto(url);
    await page.waitForFunction(() => Reflect.has(window, '__NOTIFICATIONS__'));
    await page.evaluate(() => (window as any).__NOTIFICATIONS__.addOlder(101));
    await page.getByRole('button', { name: '通知（未読あり）', exact: true }).click();
    await expect(page.getByRole('dialog').locator('.notification-entry')).toHaveCount(10);
    await expect(page.locator('.notification-badge')).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => (window as any).__NOTIFICATIONS__.unread())).toBe(false);
    await expect(page.getByRole('dialog').locator('.notification-target-placeholder')).toHaveCount(0);
    await expect(page.getByRole('dialog').locator('.notification-entry')).toHaveCount(10);
    // Even an older event arriving while the inbox is open must not leave the badge on.
    await page.evaluate(() => (window as any).__NOTIFICATIONS__.addOlder(102));
    await expect.poll(() => page.evaluate(() => (window as any).__NOTIFICATIONS__.unread())).toBe(false);
    expect(await page.evaluate(() => (window as any).__NOTIFICATIONS__.requests()
        .flat().some((filter: { since?: number }) => filter.since === 0))).toBe(false);
    await expect(page.getByRole('dialog').locator('.notification-entry')).toHaveCount(10);
    await page.locator('.notification-btn').click();
    await page.reload();
    await expect(page.getByRole('button', { name: '通知', exact: true })).toBeVisible();
    expect(await page.evaluate(() => (window as any).__NOTIFICATIONS__.count())).toBe(106);
});

test('notification slots control traffic, persist removal, and close an open dialog when disabled', async ({ page, context }) => {
    const url = 'post-history-dialog-playwright.html?notifications=1';
    await page.goto(url);
    await expect(page.locator('.notification-btn')).toBeVisible();
    const set = (slots: { left: string | null; right: string | null }) => page.evaluate(value => (window as any).__NOTIFICATIONS__.setShortcuts(value), slots);
    const kinds = () => page.evaluate(() => (window as any).__NOTIFICATIONS__.requests().flatMap((filters: any[]) => filters.flatMap(filter => filter.kinds ?? [])));
    await expect.poll(kinds).toContain(6);
    await set({ left: 'notifications', right: 'image-quality' });
    const bell = (await page.locator('.notification-btn').boundingBox())!;
    const history = (await page.locator('.post-history-btn').boundingBox())!;
    expect(bell.x + bell.width).toBeLessThanOrEqual(history.x);
    await set({ left: 'image-quality', right: 'video-quality' });
    await expect(page.locator('.notification-btn')).toHaveCount(0);
    await page.reload();
    await expect(page.locator('.post-history-btn')).toBeVisible();
    await expect.poll(kinds).toContain(7);
    expect(await kinds()).not.toContain(6);
    expect(await kinds()).not.toContain(16);
    const second = await context.newPage();
    await second.goto(url);
    await expect(second.locator('.post-history-btn')).toBeVisible();
    await second.evaluate(() => (window as any).__NOTIFICATIONS__.setShortcuts({ left: null, right: 'notifications' }));
    await expect(page.locator('.notification-btn')).toBeVisible();
    await expect.poll(kinds).toContain(6);
    await page.locator('.notification-btn').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await set({ left: null, right: 'video-quality' });
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.locator('.notification-btn')).toHaveCount(0);
});

test('measures fixed notification opening workload', async ({ page }, info) => {
    await page.setViewportSize({ width: 360, height: 844 });
    await page.route('https://profiles.example/**', route => route.fulfill({ contentType: 'image/png', path: fileURLToPath(new URL('../../../public/ehagaki_icon_x512.png', import.meta.url)) }));
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await expect(page.locator('.notification-btn')).toBeVisible();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').seedPerformance());
    const start = Date.now();
    await page.locator('.notification-btn').click();
    await expect(page.getByRole('dialog').getByText('Performance quote 0', { exact: true })).toBeVisible();
    const firstPostMs = Date.now() - start;
    await expect(page.locator('.notification-opening-placeholder')).toHaveCount(0);
    const metrics = await page.locator('.notification-list').evaluate(node => ({ cards: node.querySelectorAll('.notification-entry').length, posts: node.querySelectorAll('.notification-post').length, images: node.querySelectorAll('img').length, nodes: node.querySelectorAll('*').length }));
    expect(metrics.cards).toBe(10);
    console.log(JSON.stringify({ engine: info.project.name, firstPostMs, ...metrics }));
    await expect(page.locator('.notification-target-placeholder, .post-history-quote-status-card')).toHaveCount(0);
    console.log(JSON.stringify({ engine: info.project.name, prepared: await page.locator('.notification-post').count(), requests: await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').requests().length) }));
    await page.screenshot({ path: info.outputPath('notification-initial-ten.png') });
});

for (const width of [360, 280]) test(`stages cached notification cards and retains expanded content at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 844 });
    const imageRequests: string[] = [];
    await page.route('https://profiles.example/**', route => { imageRequests.push(route.request().url()); return route.fulfill({ contentType: 'image/png', path: fileURLToPath(new URL('../../../public/ehagaki_icon_x512.png', import.meta.url)) }); });
    await page.goto('post-history-dialog-playwright.html?notifications=1&container=1');
    await expect(page.locator('.notification-btn')).toBeVisible();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').seedPerformance());
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('.notification-entry')).toHaveCount(10);
    await expect(dialog.locator('.notification-target-placeholder, .post-history-quote-status-card')).toHaveCount(0);
    const target = dialog.locator('.notification-entry').first().locator(':scope > .notification-post')
        .filter({ hasText: 'Performance target 0' });
    await expect(target).toContainText('Performance target 0');
    await target.getByRole('button', { name: 'もっと見る', exact: true }).click();
    await expect(target.locator('.media-gallery-preview .media-gallery-cell')).toHaveCount(8);
    await target.evaluate(node => { node.dataset.retained = 'yes'; });
    await expect(dialog.getByRole('button', { name: 'もっと読み込む', exact: true })).toHaveCount(0);
    const activity = await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').performanceActivity());
    expect(activity.targetRequests).toEqual([]);
    expect(imageRequests.filter(url => /perf-(?:[1-9]\d|\d{3})-/.test(url))).toEqual([]);
    await dialog.locator('.notification-render-sentinel').scrollIntoViewIfNeeded();
    await expect(dialog.locator('.notification-entry')).toHaveCount(20);
    await expect(target).toHaveAttribute('data-retained', 'yes');
    await expect(target.locator('.media-gallery-preview .media-gallery-cell')).toHaveCount(8);
    await renderThrough(dialog, 100);
    const more = dialog.getByRole('button', { name: 'もっと読み込む', exact: true });
    await expect(more).toBeVisible();
    expect((await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').performanceActivity())).targetRequests).toEqual([]);
    await page.screenshot({ path: info.outputPath(`notification-staging-${width}.png`) });
});

for (const width of [360, 280]) test(`scrolling loads only saved notification pages at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 844 });
    const embedded = width === 280;
    await page.goto(`post-history-dialog-playwright.html?${embedded ? 'notifications-host' : 'notifications'}=1`);
    const surface = embedded ? page.frameLocator('iframe[title="Notifications in a narrow host"]') : page;
    await expect(surface.locator('.notification-btn')).toBeVisible();
    const body = surface.locator('body');
    await body.evaluate(node => Reflect.get(node.ownerDocument.defaultView!, '__NOTIFICATIONS__').addOlder(101, true));
    await surface.locator('.notification-btn').click();
    const dialog = surface.getByRole('dialog');
    await expect(dialog.locator('.notification-entry')).toHaveCount(10);
    await expect(surface.locator('.notification-badge')).toHaveCount(0);
    await expect(dialog.locator('.notification-list')).toHaveAttribute('aria-busy', 'false');
    const requests = () => body.evaluate(node => Reflect.get(node.ownerDocument.defaultView!, '__NOTIFICATIONS__').notificationRequests());
    const before = await requests();

    await renderThrough(dialog, 101);
    await expect(dialog.getByText('Older notification 100', { exact: true })).toBeAttached();
    await expect(dialog.locator('.notification-local-sentinel')).toHaveCount(0);
    const more = dialog.getByRole('button', { name: 'もっと読み込む', exact: true });
    await expect(more).toBeEnabled();
    expect(await requests()).toEqual(before);
});

test('cached targets bypass four pending relay fetches and disabling notifications cancels the queue', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1');
    await expect(page.locator('.notification-btn')).toBeVisible();
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').seedPerformance(false, true));
    await page.locator('.notification-btn').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.locator('.notification-entry')).toHaveCount(10);
    await expect(dialog.locator('.notification-opening-placeholder')).toHaveCount(0);
    const activity = () => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').performanceActivity());
    await expect.poll(async () => (await activity()).held).toBe(4);
    await expect(dialog.getByText('Performance target 8', { exact: false })).toBeVisible();
    const before = await activity();
    expect(before.held).toBe(4);
    expect(before.targetRequests).toHaveLength(4);
    expect(before.targetRequests.every((id: string) => before.targetIds.slice(0, 10).includes(id))).toBe(true);
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').setShortcuts({ left: null, right: null }));
    await expect(dialog).toHaveCount(0);
    await expect.poll(async () => (await activity()).held).toBe(0);
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').releaseTargets());
    expect((await activity()).targetRequests).toEqual(before.targetRequests);
});

test('cold notification target appears before the deletion response and is hidden once it arrives', async ({ page }) => {
    await page.goto('post-history-dialog-playwright.html?notifications=1&hold-deletion=1');
    await page.getByRole('button', { name: '通知（未読あり）' }).click();
    const dialog = page.getByRole('dialog');
    const target = dialog.getByText('Original notification target', { exact: true });
    const held = () => page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').heldDeletionCount());
    await expect(target).toHaveCount(2);
    await expect.poll(held).toBe(1);
    await page.evaluate(() => Reflect.get(window, '__NOTIFICATIONS__').releaseDeletion());
    await expect(target).toHaveCount(0);
    await expect(dialog.getByText('元の投稿を表示できません', { exact: true })).toBeVisible();
    await page.locator('.notification-btn').click();
    await expect(dialog).toHaveCount(0);
    await page.getByRole('button', { name: '通知', exact: true }).click();
    await expect(dialog.getByText('元の投稿を表示できません', { exact: true })).toBeVisible();
    await expect(target).toHaveCount(0);
});

for (const width of [360, 280]) test(`quoted kind 9735 zap shows verified zap sender instead of LNURL signer at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width: width === 280 ? 800 : width, height: 850 });
    await page.goto(width === 280 ? 'post-history-dialog-playwright.html?notifications-host=1' : 'post-history-dialog-playwright.html?notifications=1');
    const content = width === 280 ? page.frameLocator('iframe[title="Notifications in a narrow host"]') : page;
    await content.locator('.notification-btn').waitFor({ state: 'attached' });
    await content.locator('body').evaluate(node => Reflect.get(node.ownerDocument.defaultView!, '__NOTIFICATIONS__').addQuotedZap());
    await content.locator('.notification-btn').click();
    const dialog = content.getByRole('dialog');
    const entry = dialog.locator('.notification-entry').filter({ hasText: 'QUOTED-ZAP-HOST' });
    const zapCard = entry.locator('.notification-quote-list > .notification-post > .post-history-related-card:has(.post-history-related-zap-header)');
    await expect(zapCard).toBeVisible();
    await expect(zapCard).toContainText('Zap Sender');
    await expect(zapCard).toContainText('21 sats');
    await expect(zapCard).toContainText('→ Zap Recipient');
    await expect(zapCard).toContainText('Nice zap comment!');
    await expect(dialog).not.toContainText('Alby Zapper');
    await expect(dialog).not.toContainText('UNTRUSTED SERVICE TEXT');
    expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    expect(await zapCard.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await zapCard.scrollIntoViewIfNeeded();
    await page.screenshot({ path: info.outputPath(`quoted-zap-${width}.png`) });
});
