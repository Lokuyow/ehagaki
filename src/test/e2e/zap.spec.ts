import { expect, test, type Page, type Route } from '@playwright/test';

test.describe.configure({ mode: 'parallel' });

type HarnessState = {
    signs: number;
    lastZapRequest: string | null;
    subscriptions: { filters: unknown[]; relays: unknown }[];
    activeSubscriptions: number;
    open: boolean;
};
type Harness = {
    servicePubkey: string;
    invoice: string;
    read(): HarnessState;
    emitReceipt(options?: { wrongSigner?: boolean; requestIndex?: number }): void;
};
type HarnessWindow = Window & { __ZAP__: Harness };

const LNURL = 'https://pay.example/.well-known/lnurlp/alice';
const CALLBACK = 'https://pay.example/callback';
const cors = { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' };

const read = (page: Page) => page.evaluate(() => (window as unknown as HarnessWindow).__ZAP__.read());

const VERIFY = 'https://pay.example/verify/abc';

async function open(page: Page, payRequest: Record<string, unknown> = {}, invoiceExtras: Record<string, unknown> = {}, search = '') {
    const callbacks: URL[] = [];
    await page.goto(`zap-playwright.html${search}`);
    await page.waitForFunction(() => !!(window as unknown as HarnessWindow).__ZAP__);
    const { servicePubkey, invoice } = await page.evaluate(() => {
        const h = (window as unknown as HarnessWindow).__ZAP__;
        return { servicePubkey: h.servicePubkey, invoice: h.invoice };
    });
    await page.route(LNURL, (route: Route) => route.fulfill({ status: 200, headers: cors, body: JSON.stringify({
        tag: 'payRequest', callback: CALLBACK, minSendable: 1_000, maxSendable: 1_000_000_000, metadata: '[]',
        allowsNostr: true, nostrPubkey: servicePubkey, commentAllowed: 50, ...payRequest,
    }) }));
    await page.route(`${CALLBACK}?**`, (route: Route) => {
        callbacks.push(new URL(route.request().url()));
        return route.fulfill({ status: 200, headers: cors, body: JSON.stringify({ pr: invoice, routes: [], ...invoiceExtras }) });
    });
    return { callbacks, invoice, servicePubkey };
}

async function openDialog(page: Page) {
    await page.getByTestId('other-post').getByRole('button', { name: 'Zap を送る' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    return dialog;
}

for (const width of [320, 360]) {
    test(`shows the Zap button only for other authors and keeps the footer inside ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 720 });
        await open(page);
        await expect(page.getByTestId('other-post').getByRole('button', { name: 'Zap を送る' })).toBeVisible();
        await expect(page.getByTestId('own-post').getByRole('button', { name: 'Zap を送る' })).toHaveCount(0);
        await expect(page.getByTestId('own-post').locator('.post-preview-zap-action-cell')).toHaveCount(1);

        const layout = await page.evaluate(() => {
            const footer = document.querySelector('[data-testid="other-post"] .post-preview-footer')!;
            const footerBox = footer.getBoundingClientRect();
            const boxes = [...footer.querySelectorAll('button')].map((button) => button.getBoundingClientRect());
            const overlaps = boxes.some((a, i) => boxes.some((b, j) => i < j
                && a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5));
            return {
                scrollWidth: document.documentElement.scrollWidth,
                clientWidth: document.documentElement.clientWidth,
                inside: boxes.every((box) => box.left >= footerBox.left - 0.5 && box.right <= footerBox.right + 0.5),
                overlaps,
            };
        });
        expect(layout.scrollWidth).toBeLessThanOrEqual(layout.clientWidth);
        expect(layout.inside).toBe(true);
        expect(layout.overlaps).toBe(false);
    });
}

for (const width of [320, 360]) {
    test(`shows the received-zap total on the own post and lists each zap at ${width}px`, async ({ page }, info) => {
        await page.setViewportSize({ width, height: 720 });
        await open(page);
        const ownPost = page.getByTestId('own-post');
        const total = ownPost.getByRole('button', { name: /Zap の明細を表示/ });
        await expect(total).toBeVisible();
        await expect(total).toContainText('1.2k');
        await expect(total).toHaveAttribute('aria-label', /1,221 sats の Zap \(2 件\)/);
        await expect(ownPost.locator('.zap-receipt-summary')).toHaveCount(0);

        await total.click();
        await expect(ownPost.getByRole('button', { name: /Zap の明細を閉じる/ })).toBeVisible();
        const panel = ownPost.getByRole('region', { name: 'Zap の明細' });
        await expect(panel.locator('.zap-receipt-summary')).toHaveCount(2);
        await expect(panel.locator('.zap-receipt-comment')).toHaveText(['Big zap', 'Thanks for the post']);
        await expect(panel).toContainText('1,221 sats の Zap');
        // One row per zap even with a long name: avatar, shortened name, amount; the comment goes below.
        await panel.locator('.zap-receipt-name').first().evaluate((node) => {
            node.textContent = '寿限無 寿限無 五劫の擦り切れ 海砂利水魚の 水行末 雲来末 風来末 食う寝る処に住む処';
        });
        const row = await panel.locator('.zap-receipt-summary').first().evaluate((node) => {
            const box = (selector: string) => node.querySelector(selector)!.getBoundingClientRect();
            const avatar = box('.zap-receipt-avatar'), name = box('.zap-receipt-name'), amount = box('.zap-receipt-amount');
            const comment = box('.zap-receipt-comment'), summary = node.getBoundingClientRect();
            return {
                sameRow: Math.abs((avatar.top + avatar.bottom) / 2 - (amount.top + amount.bottom) / 2) < 2
                    && Math.abs((name.top + name.bottom) / 2 - (amount.top + amount.bottom) / 2) < 2,
                amountInside: amount.right <= summary.right + 0.5,
                commentBelow: comment.top >= amount.bottom - 0.5,
            };
        });
        expect(row).toEqual({ sameRow: true, amountInside: true, commentBelow: true });

        const layout = await page.evaluate(() => {
            const footer = document.querySelector('[data-testid="own-post"] .post-preview-footer')!;
            const footerBox = footer.getBoundingClientRect();
            const boxes = [...footer.querySelectorAll('button')].map((button) => button.getBoundingClientRect());
            return {
                scrollWidth: document.documentElement.scrollWidth,
                clientWidth: document.documentElement.clientWidth,
                inside: boxes.every((box) => box.left >= footerBox.left - 0.5 && box.right <= footerBox.right + 0.5),
            };
        });
        expect(layout.scrollWidth).toBeLessThanOrEqual(layout.clientWidth);
        expect(layout.inside).toBe(true);
        await page.screenshot({ path: info.outputPath(`own-zaps-${width}.png`) });
    });
}

test('sends a signed zap request to the callback, shows the invoice and completes on a matching receipt', async ({ page }) => {
    const { callbacks, invoice } = await open(page);
    const dialog = await openDialog(page);
    // The fixture does not fill the profile cache, so the recipient falls back to a shortened npub.
    await expect(dialog.locator('.zap-recipient-name')).toHaveText(/^npub1.{7}….{4}$/);
    await expect(dialog).toContainText('alice@pay.example');

    await dialog.getByRole('button', { name: '100', exact: true }).click();
    await expect(dialog.getByTestId('zap-amount-input')).toHaveValue('100');
    await dialog.getByTestId('zap-amount-input').fill('21');
    await dialog.getByTestId('zap-comment-input').fill('Thanks!');
    await dialog.getByTestId('zap-submit').click();

    await expect(dialog.getByTestId('zap-invoice')).toBeVisible();
    await expect(dialog.getByTestId('zap-invoice-text')).toHaveValue(invoice);
    await expect(dialog.getByTestId('zap-open-wallet')).toHaveAttribute('href', `lightning:${invoice}`);
    await expect(dialog.locator('.qr-code-svg svg')).toBeVisible();

    expect(callbacks).toHaveLength(1);
    expect(callbacks[0].searchParams.get('amount')).toBe('21000');
    const zapRequest = JSON.parse(callbacks[0].searchParams.get('nostr')!);
    expect(zapRequest).toMatchObject({ kind: 9734, content: 'Thanks!' });
    expect(zapRequest.tags).toEqual(expect.arrayContaining([['amount', '21000'], ['k', '1']]));
    expect(zapRequest.tags.find((tag: string[]) => tag[0] === 'relays')).toEqual(
        ['relays', 'wss://own-read.example/', 'wss://recipient-read.example/', 'wss://hint.example/']);

    const state = await read(page);
    expect(state.signs).toBe(1);
    expect(state.activeSubscriptions).toBe(1);
    expect(state.subscriptions[0].filters[0]).toMatchObject({ kinds: [9735], '#e': [zapRequest.tags.find((tag: string[]) => tag[0] === 'e')[1]] });

    await page.evaluate(() => (window as unknown as HarnessWindow).__ZAP__.emitReceipt({ wrongSigner: true }));
    await expect(dialog.getByTestId('zap-invoice')).toBeVisible();
    await page.evaluate(() => (window as unknown as HarnessWindow).__ZAP__.emitReceipt());
    await expect(dialog.getByTestId('zap-paid')).toContainText('21 sats');
    // Receipt first: both steps are done at once.
    await expect(dialog.getByTestId('zap-paid')).toHaveAttribute('data-receipt-state', 'done');
    expect((await read(page)).activeSubscriptions).toBe(0);
});

test('pays with WebLN when the browser provides it', async ({ page }) => {
    await page.addInitScript(() => {
        const calls: string[] = [];
        (window as unknown as { __weblnCalls: string[] }).__weblnCalls = calls;
        (window as unknown as { webln: unknown }).webln = {
            enable: async () => { calls.push('enable'); },
            sendPayment: async (pr: string) => { calls.push(pr); return { preimage: '00' }; },
        };
    });
    const { invoice } = await open(page);
    const dialog = await openDialog(page);
    await dialog.getByTestId('zap-submit').click();
    await dialog.getByTestId('zap-webln-pay').click();
    await expect(dialog.getByTestId('zap-paid')).toBeVisible();
    expect(await page.evaluate(() => (window as unknown as { __weblnCalls: string[] }).__weblnCalls)).toEqual(['enable', invoice]);
    // Paid, but the receipt has not arrived: the second step waits, and a late receipt completes it in place.
    const paid = dialog.getByTestId('zap-paid');
    await expect(paid).toHaveAttribute('data-receipt-state', 'pending');
    await expect(dialog.getByTestId('zap-step-receipt')).toContainText('待っています');
    expect((await read(page)).activeSubscriptions).toBe(1);
    const before = await page.getByRole('dialog').boundingBox();
    await page.evaluate(() => (window as unknown as HarnessWindow).__ZAP__.emitReceipt());
    await expect(paid).toHaveAttribute('data-receipt-state', 'done');
    await expect(dialog.getByTestId('zap-step-receipt')).toContainText('完了');
    const after = await page.getByRole('dialog').boundingBox();
    expect(after?.height).toBeCloseTo(before?.height ?? 0, 0);
    expect(after?.y).toBeCloseTo(before?.y ?? 0, 0);
    expect((await read(page)).activeSubscriptions).toBe(0);
});

test('confirms a payment made outside the dialog with the LUD-21 verify URL when no receipt arrives', async ({ page }) => {
    let checks = 0;
    await page.route(VERIFY, (route: Route) => {
        checks += 1;
        return route.fulfill({ status: 200, headers: cors, body: JSON.stringify({ status: 'OK', settled: checks >= 2, preimage: null }) });
    });
    await open(page, {}, { verify: VERIFY });
    const dialog = await openDialog(page);
    await dialog.getByTestId('zap-submit').click();
    await expect(dialog.getByTestId('zap-invoice')).toBeVisible();
    await expect(dialog.getByTestId('zap-paid')).toBeVisible({ timeout: 15_000 });
    await expect(dialog.getByTestId('zap-paid')).toHaveAttribute('data-receipt-state', 'pending');
    expect(checks).toBe(2);
});

test('ignores a non-https verify URL and still waits for the receipt', async ({ page }) => {
    let checks = 0;
    await page.route('**/verify/**', (route: Route) => { checks += 1; return route.fulfill({ status: 200, headers: cors, body: '{"settled":true}' }); });
    await open(page, {}, { verify: 'http://pay.example/verify/abc' });
    const dialog = await openDialog(page);
    await dialog.getByTestId('zap-submit').click();
    await page.waitForTimeout(5_000);
    await expect(dialog.getByTestId('zap-invoice')).toBeVisible();
    expect(checks).toBe(0);
});

test('explains that the dialog can be closed when the receipt does not arrive', async ({ page }) => {
    await page.clock.install();
    await open(page);
    const dialog = await openDialog(page);
    await dialog.getByTestId('zap-submit').click();
    await expect(dialog.getByTestId('zap-invoice')).toBeVisible();
    await expect(dialog.getByTestId('zap-paid-elsewhere')).toHaveCount(0);
    // No wallet was used yet, so there is nothing that might have been paid elsewhere.
    await page.clock.runFor(21_000);
    await expect(dialog.getByTestId('zap-paid-elsewhere')).toHaveCount(0);
    await dialog.getByTestId('zap-copy-invoice').click();
    await page.clock.runFor(19_000);
    await expect(dialog.getByTestId('zap-paid-elsewhere')).toHaveCount(0);
    await page.clock.runFor(2_000);
    await expect(dialog.getByTestId('zap-paid-elsewhere')).toBeVisible();
    await expect(dialog.getByText('支払いを待っています')).toBeVisible();
    await page.clock.runFor(10 * 60_000);
    await expect(dialog.getByText('Zap レシートを確認できませんでした')).toBeVisible();
    expect((await read(page)).activeSubscriptions).toBe(0);
    await dialog.getByTestId('zap-close-after-paying').click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('without a relay runtime, a WebLN payment shows the receipt as not checked rather than failed', async ({ page }) => {
    await page.addInitScript(() => {
        (window as unknown as { webln: unknown }).webln = { enable: async () => undefined, sendPayment: async () => ({ preimage: '00' }) };
    });
    await open(page, {}, {}, '?noRelay=1');
    const dialog = await openDialog(page);
    await dialog.getByTestId('zap-submit').click();
    await expect(dialog.getByText('ウォレットで支払ってください')).toBeVisible();
    await dialog.getByTestId('zap-webln-pay').click();
    await expect(dialog.getByTestId('zap-paid')).toHaveAttribute('data-receipt-state', 'unwatched');
    await expect(dialog.getByTestId('zap-step-receipt')).toContainText('確認していません');
    await expect(dialog.getByTestId('zap-step-receipt')).not.toContainText('確認できず');
});

test('a WebLN payment after the receipt watch timed out still completes', async ({ page }) => {
    await page.addInitScript(() => {
        (window as unknown as { webln: unknown }).webln = { enable: async () => undefined, sendPayment: async () => ({ preimage: '00' }) };
    });
    await page.clock.install();
    await open(page);
    const dialog = await openDialog(page);
    await dialog.getByTestId('zap-submit').click();
    await expect(dialog.getByTestId('zap-invoice')).toBeVisible();
    await page.clock.runFor(10 * 60_000 + 1_000);
    await expect(dialog.getByText('Zap レシートを確認できませんでした')).toBeVisible();
    await dialog.getByTestId('zap-webln-pay').click();
    await expect(dialog.getByTestId('zap-paid')).toHaveAttribute('data-receipt-state', 'failed');
});

test('keeps watching the previous invoice after changing the amount, and completes when it is paid', async ({ page }) => {
    await open(page);
    const dialog = await openDialog(page);
    await dialog.getByTestId('zap-submit').click();
    await expect(dialog.getByTestId('zap-invoice')).toBeVisible();
    await dialog.getByRole('button', { name: '金額を変更' }).click();
    await expect(dialog.getByTestId('zap-submit')).toBeVisible();
    expect((await read(page)).activeSubscriptions).toBe(1);

    // A second invoice is created, then the wallet finishes paying the first one.
    await dialog.getByTestId('zap-submit').click();
    await expect(dialog.getByTestId('zap-invoice')).toBeVisible();
    expect((await read(page)).activeSubscriptions).toBe(2);
    await page.evaluate(() => (window as unknown as HarnessWindow).__ZAP__.emitReceipt({ requestIndex: 0 }));
    await expect(dialog.getByTestId('zap-paid')).toHaveAttribute('data-receipt-state', 'done');
    await expect(dialog.getByTestId('zap-paid')).toContainText('21 sats');
    expect((await read(page)).activeSubscriptions).toBe(0);
});

test('closing the dialog stops watching for the receipt', async ({ page }) => {
    await open(page);
    const dialog = await openDialog(page);
    await dialog.getByTestId('zap-submit').click();
    await expect(dialog.getByTestId('zap-invoice')).toBeVisible();
    expect((await read(page)).activeSubscriptions).toBe(1);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    expect((await read(page)).activeSubscriptions).toBe(0);
});

test('explains a Lightning address without NIP-57 support', async ({ page }) => {
    await open(page, { allowsNostr: false });
    const dialog = await openDialog(page);
    await expect(dialog.getByTestId('zap-error')).toContainText('Zap（NIP-57）に対応していません');
    await expect(dialog.getByTestId('zap-submit')).toHaveCount(0);
    expect((await read(page)).signs).toBe(0);
});

test('limits amounts to the service range', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    const { callbacks } = await open(page, { minSendable: 100_000, maxSendable: 2_000_000 });
    const dialog = await openDialog(page);
    await expect(dialog.getByRole('button', { name: '21', exact: true })).toBeDisabled();
    await expect(dialog.getByRole('button', { name: '5,000', exact: true })).toBeDisabled();
    await expect(dialog.getByTestId('zap-amount-input')).toHaveValue('100');
    await dialog.getByTestId('zap-amount-input').fill('5');
    await expect(dialog.getByTestId('zap-submit')).toBeDisabled();
    await expect(dialog).toContainText('100〜2,000 sats');
    await dialog.getByTestId('zap-amount-input').fill('2000');
    await expect(dialog.getByTestId('zap-submit')).toBeEnabled();

    const fits = await page.evaluate(() => {
        const box = document.querySelector('[role="dialog"]')!.getBoundingClientRect();
        return box.left >= 0 && box.right <= document.documentElement.clientWidth
            && document.documentElement.scrollWidth <= document.documentElement.clientWidth;
    });
    expect(fits).toBe(true);
    await dialog.getByTestId('zap-submit').scrollIntoViewIfNeeded();
    await expect(dialog.getByTestId('zap-submit')).toBeInViewport();
    expect(callbacks).toHaveLength(0);
});
