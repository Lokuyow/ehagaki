import { expect, test, type Page } from "@playwright/test";

test.describe.configure({ mode: "parallel" });

type State = { sends: number; signed: number; replyId?: string; quoteId?: string; reactionId?: string; deletionCount: number; deletionRequests: number; deletionRequestsAtPublish: number | null; heldDeletionRequests: number;
    sentEvents: { id: string; kind: number; tags: string[][] }[];
    lastResult?: { success: boolean; error?: string }; rows: { id: string; kind: number; content: string; targetId?: string; targetKind?: number; channelEventId?: string; channelRelayHints?: string[] }[] };
type FixtureWindow = Window & { __REPOST__: { ready: boolean; targetId: string; targetInput: string; read(): Promise<State>; allowTarget(): void;
    deleteOnRelay(): void; rememberDeletion(): Promise<unknown>; nextTarget(): string; rejectNextPublish(): void;
    export(): Promise<string>; releaseHistory(): void; releasePublish(): void; releaseDeletion(): void;
    hasPendingTarget(): boolean; releaseTarget(): void } };
const read = (page: Page) => page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.read());
async function open(page: Page, query = "") {
    const group = test.info().titlePath.find(title => /^target kind /.test(title));
    const kind = group?.split(" ")[2] ?? "1";
    const params = new URLSearchParams(`repost=1&target-kind=${kind}`);
    new URLSearchParams(query).forEach((value, key) => params.set(key, value));
    await page.goto(`post-history-dialog-playwright.html?${params}`);
    await page.waitForFunction(() => (window as unknown as FixtureWindow).__REPOST__?.ready);
}

test.describe("related history layout", () => {
    const list = ".post-history-container";
    const row = ".post-history-item";
    const card = ".post-history-related-card";

    for (const kind of ["quote", "repost"]) {
        for (const deleted of [false, true]) {
            test(`${kind} uses verified local state on the first visible frame (${deleted ? "deleted" : "available"})`, async ({ page }) => {
                await page.addInitScript(({ list, row, card }) => {
                    function sample() {
                        const ready = document.querySelector('[data-opening-pending="false"]');
                        const first = ready?.querySelector(list)?.querySelector(row);
                        if (!first) {
                            requestAnimationFrame(sample);
                            return;
                        }
                        Reflect.set(window, "firstRelatedHistoryFrame", {
                            hasCard: !!first.querySelector(card),
                            isDeleted: first.textContent?.includes("削除済み"),
                        });
                    }
                    requestAnimationFrame(sample);
                }, { list, row, card });
                await open(page, `external=layout&related-layout=${kind}&cached=1${deleted ? "&deleted=1" : ""}`);
                await expect.poll(() => page.evaluate(() => Reflect.get(window, "firstRelatedHistoryFrame")))
                    .toEqual({ hasCard: !deleted, isDeleted: deleted });
                expect(await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.hasPendingTarget())).toBe(false);
            });
        }
    }

    async function startWatchingRow(page: Page) {
        await page.locator(list).locator(row).nth(5).waitFor();
        return page.locator(list).evaluate(async (root, row) => {
            const watched = root.querySelectorAll<HTMLElement>(row)[5];
            const offset = () => watched.getBoundingClientRect().top - root.getBoundingClientRect().top;
            // WebKit truncates an assigned scrollTop to whole CSS pixels while Chromium
            // rounds it. Round here so both engines park the row within half a pixel of 12.
            root.scrollTop = Math.round(root.scrollTop + offset() - 12);
            await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
            const state = { start: offset(), offsets: [] as number[], active: true };
            Reflect.set(window, "relatedLayoutSamples", state);
            function sample() {
                if (!state.active) return;
                state.offsets.push(offset());
                requestAnimationFrame(sample);
            }
            requestAnimationFrame(sample);
            return state.start;
        }, row);
    }

    async function expectStableRow(page: Page) {
        const samples = await page.evaluate(async () => {
            await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
            const state = Reflect.get(window, "relatedLayoutSamples") as { start: number; offsets: number[]; active: boolean };
            state.active = false;
            return state.offsets.map(offset => Math.abs(offset - state.start));
        });
        expect(samples.length).toBeGreaterThan(0);
        expect(Math.max(...samples)).toBeLessThanOrEqual(1);
    }

    for (const kind of ["quote", "repost", "reply"]) {
        for (const width of [1280, 360]) {
            test(`${kind} keeps the reading row in place when a target arrives at ${width}px`, async ({ page }) => {
                await page.setViewportSize({ width, height: 720 });
                const multiple = kind === "quote";
                await open(page, `external=layout&related-layout=${kind}${multiple ? "&multiple=1" : ""}`);
                const root = page.locator(list);
                if (kind === "reply") await root.getByRole("button", { name: "返信先を見る" }).click();
                await expect.poll(() => page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.hasPendingTarget())).toBe(true);
                expect(await startWatchingRow(page)).toBeCloseTo(12, 0);
                await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.releaseTarget());
                await expect(root.locator(card)).toHaveCount(multiple ? 2 : 1);
                await expectStableRow(page);
            });
        }
    }

    test("repost retry and a late deletion both preserve the reading row", async ({ page }) => {
        await open(page, "external=layout&related-layout=repost&missing=1&hold-deletion=1");
        const root = page.locator(list);
        const retry = root.getByRole("button", { name: "再試行", exact: true });
        await expect(retry).toBeVisible();
        expect(await startWatchingRow(page)).toBeCloseTo(12, 0);
        await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.allowTarget());
        await retry.evaluate(button => (button as HTMLButtonElement).click());
        await expect(root.locator(card)).toHaveCount(1);
        await expectStableRow(page);
        await expect.poll(async () => (await read(page)).heldDeletionRequests).toBeGreaterThan(0);
        expect(await startWatchingRow(page)).toBeCloseTo(12, 0);
        await page.evaluate(() => {
            const fixture = (window as unknown as FixtureWindow).__REPOST__;
            fixture.deleteOnRelay();
            fixture.releaseDeletion();
        });
        await expect(root.locator(card)).toHaveCount(0);
        await expectStableRow(page);
    });

    test("closing history cancels the previous view's target request", async ({ page }) => {
        await open(page, "external=layout&related-layout=quote");
        const hasPending = () => page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.hasPendingTarget());
        await expect.poll(hasPending).toBe(true);
        await page.getByRole("button", { name: "Close history", exact: true }).click();
        await expect.poll(hasPending).toBe(false);
        await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.releaseTarget());
        await expect(page.locator(list).locator(card)).toHaveCount(0);
        await page.getByRole("button", { name: "Open history" }).click();
        await expect(page.locator(list).locator(card)).toHaveCount(1);
    });
});

for (const targetKind of [1, 42, 1111]) {
const outerKind = targetKind === 1 ? 6 : 16;
test.describe(`target kind ${targetKind}`, () => {

test("history shows and saves a fetched target while deletion discovery is held, then applies a late deletion", async ({ page }) => {
    await open(page, '&external=import&hold-deletion=1');
    const card = page.locator('.post-history-repost');
    await expect.poll(async () => (await read(page)).deletionRequests).toBeGreaterThan(0);
    await expect(card).toContainText('original searchable post');
    await expect.poll(async () => (await read(page)).rows.map(row => row.targetKind)).toEqual([targetKind]);
    await expect.poll(async () => (await read(page)).heldDeletionRequests).toBeGreaterThan(0);
    expect((await read(page)).deletionCount).toBe(0);
    await page.evaluate(() => {
        const fixture = (window as unknown as FixtureWindow).__REPOST__;
        fixture.deleteOnRelay(); fixture.releaseDeletion();
    });
    await expect.poll(async () => (await read(page)).deletionCount).toBe(1);
    await expect(card).toContainText('元投稿は削除済みです');
    await expect(card).not.toContainText('original searchable post');
});

test('supported target projection keeps channel enrichment, wire tags, menu layout and outer-only JSONL', async ({ page }) => {
    await open(page, '&external=import&missing-k=1');
    const card = page.locator('.post-history-repost');
    await expect(card).toContainText('original searchable post');
    await expect.poll(async () => (await read(page)).rows[0]?.targetKind).toBe(targetKind);
    const outer = (await read(page)).rows[0]!;
    expect(outer.channelEventId).toBeUndefined(); expect(outer.channelRelayHints).toBeUndefined();
    if (targetKind === 42) {
        await expect(card.locator('.repost-channel-row')).toContainText('Generic channel');
        await page.locator('.post-history-heading-search-button').click();
        await page.locator('.post-history-search-input').fill('Generic channel');
        await expect(card).toContainText('original searchable post');
    }
    const footer = card.locator(':scope > .post-preview-footer-container');
    await expect(footer.getByRole('button', { name: 'リポストの操作', exact: true })).toBeVisible();
    await expect(card.locator('.post-history-repost-label .post-history-menu-trigger')).toHaveCount(0);
    await expect(card.locator('.post-history-repost-label')).not.toContainText('リポスト');
    const repostIcon = footer.locator('.post-history-repost-icon');
    await expect(repostIcon).toHaveAttribute('aria-label', 'リポスト');
    const outerFooterBox = await footer.boundingBox();
    const repostIconBox = await repostIcon.boundingBox();
    const repostDateBox = await footer.locator('.post-preview-date').boundingBox();
    const targetCard = card.locator(':scope > .post-history-related-card').first();
    const targetCardBox = await targetCard.boundingBox();
    expect(outerFooterBox && outerFooterBox.height <= 37).toBe(true);
    expect(repostIconBox && outerFooterBox && repostIconBox.y >= outerFooterBox.y - 1 && repostIconBox.y + repostIconBox.height <= outerFooterBox.y + outerFooterBox.height + 1).toBe(true);
    expect(repostIconBox && repostDateBox && repostDateBox.x - (repostIconBox.x + repostIconBox.width) >= 8).toBe(true);
    expect(outerFooterBox && targetCardBox && outerFooterBox.y + outerFooterBox.height <= targetCardBox.y + 1).toBe(true);
    await expect(targetCard).toHaveCSS('border-inline-start-width', '0px');
    await expect(targetCard).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    expect(await repostIcon.evaluate(el => getComputedStyle(el).maskImage)).toContain('repost.svg');
    const jsonl = await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.export());
    const events = jsonl.trim().split('\n').map(line => JSON.parse(line));
    expect(events).toHaveLength(1); expect(events[0]).toMatchObject({ id: outer.id, kind: outerKind });
    expect(events[0].tags).toContainEqual(['e', outer.targetId, 'wss://relay.example.com/']);
    await card.getByRole('button', { name: '元投稿の操作', exact: true }).click();
    await page.getByRole('menuitem', { name: 'リポスト', exact: true }).click();
    await expect.poll(async () => (await read(page)).lastResult?.success).toBe(true);
    const sent = (await read(page)).sentEvents.find(event => event.kind === outerKind)!;
    expect(sent.tags).toContainEqual(['e', outer.targetId, 'wss://relay.example.com/']);
    if (targetKind !== 1) expect(sent.tags).toContainEqual(['k', String(targetKind)]);
    else expect(sent.tags.some(tag => tag[0] === 'k')).toBe(false);
});

test('history header controls and sync footer coexist with Repost sending and success feedback', async ({ page }, testInfo) => {
    await open(page, '&hold-history=1&hold-publish=1');
    const heading = page.locator('.post-history-heading');
    // The centered sync toast expires after one second; the footer represents
    // the held request throughout the Repost operation.
    const status = page.locator('.post-history-sync-footer');
    await expect(status).toContainText('リレーと同期中…');
    await expect(status).toBeVisible();
    await expect(heading.locator('.post-history-heading-calendar-button')).toBeVisible();
    await expect(heading.locator('.post-history-heading-search-button')).toBeVisible();
    await expect(heading.locator('.post-history-heading-refetch-button')).toBeDisabled();
    await expect(heading.locator('.post-history-summary-count')).toHaveCount(0);
    await heading.locator('.post-history-heading-menu-trigger').click();
    await expect(page.locator('.post-history-menu-summary')).toContainText('1件保存');
    await expect(page.getByRole('menuitem', { name: '検索', exact: true })).toHaveCount(0);
    await page.keyboard.press('Escape');

    const post = page.locator('.post-history-item').first();
    await post.getByRole('button', { name: 'アクションを表示', exact: true }).click();
    const items = await page.getByRole('menuitem').allTextContents();
    expect(items.findIndex(text => text.trim() === 'リポスト') + 1).toBe(items.findIndex(text => text.trim() === 'イベントJSONを表示'));
    await page.getByRole('menuitem', { name: 'リポスト', exact: true }).click();
    await expect(page.locator('.repost-message')).toHaveText('リポスト送信中…');
    await expect(page.locator('.repost-message')).toBeVisible();
    const repostToast = page.locator('.floating-message.anchor-bottom-right').filter({ has: page.locator('.repost-message') });
    await expect.poll(async () => { const state = await read(page); return [state.signed, state.sends]; }).toEqual([1, 1]);
    await expect(status).toContainText('リレーと同期中…');
    await post.getByRole('button', { name: 'アクションを表示', exact: true }).click();
    await expect(page.getByRole('menuitem', { name: 'リポスト送信中…', exact: true })).toBeDisabled();
    await page.keyboard.press('Escape');

    await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.releasePublish());
    await expect(page.locator('.repost-message')).toHaveText('リポストしました');
    await expect(page.locator('.repost-message')).toBeVisible();
    await expect(repostToast).toBeVisible();
    await expect(page.locator('.post-history-repost')).toContainText('original searchable post');
    await expect(status).toContainText('リレーと同期中…');
    const headingBox = await heading.boundingBox();
    const statusBox = await repostToast.boundingBox();
    expect(statusBox!.y).toBeCloseTo(headingBox!.y + headingBox!.height + 8, 0);
    expect(statusBox!.x + statusBox!.width).toBeLessThanOrEqual(headingBox!.x + headingBox!.width - 16);
    expect(await page.locator('html').evaluate(element => element.scrollWidth > element.clientWidth)).toBe(false);
    await page.screenshot({ path: testInfo.outputPath('history-header-repost-feedback.png') });

    await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.releaseHistory());
    await expect(heading.locator('.post-history-heading-refetch-button')).toBeEnabled();
    await heading.locator('.post-history-heading-search-button').click();
    await page.locator('.post-history-search-input').fill('original searchable post');
    await expect(page.locator('.post-history-repost')).toContainText('original searchable post');
    await expect(page.locator('.post-preview-footer').getByRole('button', { name: 'リポスト', exact: true })).toHaveCount(0);
});

for (const entry of ['history', 'Composer'] as const) {
    for (const deleted of [false, true]) {
        test(`${entry} secret-key Repost publishes immediately without querying a slow relay (${deleted ? 'unknown deletion' : 'eligible'})`, async ({ page }) => {
            await open(page, '&transport=1' + (entry === 'Composer' ? '&source=target' : ''));
            if (entry === 'Composer') {
                await page.locator('.composer-target-dialog input').fill(await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.targetInput));
                await expect(page.locator('.composer-target-dialog')).toContainText('original searchable post');
                // Showing a target starts its own deletion check; only the Repost must add none.
                await expect.poll(async () => (await read(page)).deletionRequests).toBeGreaterThan(0);
            }
            const requestsBeforeRepost = entry === 'Composer' ? (await read(page)).deletionRequests : 0;
            if (deleted) await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.deleteOnRelay());
            const container = entry === 'Composer' ? page.locator('.composer-target-dialog') : page.locator('.post-history-item').first();
            await container.getByRole('button', { name: 'アクションを表示', exact: true }).click();
            await page.getByRole('menuitem', { name: 'リポスト', exact: true }).click();
            await expect.poll(async () => { const state = await read(page); return [state.lastResult?.success, state.signed, state.sends, state.deletionCount]; },
                { timeout: 3_000 }).toEqual([true, 1, 1, 0]);
            // Saved reposts can start background preview discovery. Assert at
            // the publish boundary so those later lookups do not race this check.
            expect((await read(page)).deletionRequestsAtPublish).toBe(requestsBeforeRepost);
            expect((await read(page)).rows.filter(row => row.kind === outerKind)).toHaveLength(1);
            expect((await read(page)).rows.find(row => row.kind === outerKind)).toMatchObject({ content: '', targetKind });
        });
    }
}

test('360px Repost publishes when deletion lookup relays would never respond', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await open(page, '&transport=1&silent=1');
    await page.locator('.post-history-item').first().getByRole('button', { name: 'アクションを表示', exact: true }).click();
    await page.getByRole('menuitem', { name: 'リポスト', exact: true }).click();
    await expect.poll(async () => (await read(page)).lastResult?.success, { timeout: 3_000 }).toBe(true);
    expect(await read(page)).toMatchObject({ signed: 1, sends: 1, deletionRequestsAtPublish: 0 });
    await expect(page.locator('.floating-message')).toContainText('リポストしました');
    const message = await page.locator('.floating-message-content').boundingBox();
    expect(message!.x).toBeGreaterThanOrEqual(0);
    expect(message!.x + message!.width).toBeLessThanOrEqual(360);
    expect(await page.locator('html').evaluate(element => element.scrollWidth > element.clientWidth)).toBe(false);
});

for (const entry of ['history', 'Composer', 'resolved target'] as const) {
    test(`${entry} blocks a locally known valid deletion before signing`, async ({ page }) => {
        await open(page, entry === 'Composer' ? '&source=target' : entry === 'resolved target' ? '&external=import' : '');
        if (entry === 'Composer') {
            await page.locator('.composer-target-dialog input').fill(await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.targetInput));
            await expect(page.locator('.composer-target-dialog')).toContainText('original searchable post');
        } else if (entry === 'resolved target') {
            await expect.poll(async () => (await read(page)).rows[0]?.targetKind).toBe(targetKind);
        }
        expect((await read(page)).deletionCount).toBe(0);
        const container = entry === 'Composer' ? page.locator('.composer-target-dialog') : page.locator('.post-history-item').first();
        await container.getByRole('button', { name: entry === 'resolved target' ? '元投稿の操作' : 'アクションを表示', exact: true }).click();
        await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.rememberDeletion());
        if (entry === 'resolved target') {
            // Saving a known deletion can remove the related card and its menu
            // before a click. Reopen to assert the persisted, stable UI state.
            await page.keyboard.press('Escape');
            await page.getByRole('button', { name: 'Close history', exact: true }).click();
            await page.getByRole('button', { name: 'Open history' }).click();
            await expect(container).toContainText('元投稿は削除済みです');
            await expect(container.getByRole('button', { name: '元投稿の操作', exact: true })).toHaveCount(0);
            expect(await read(page)).toMatchObject({ signed: 0, sends: 0, deletionCount: 1 });
            expect((await read(page)).rows.filter(row => row.kind === outerKind)).toHaveLength(1);
            return;
        }
        await page.getByRole('menuitem', { name: 'リポスト', exact: true }).click();
        await expect.poll(async () => { const state = await read(page); return [state.lastResult?.success, state.signed, state.sends, state.deletionCount]; }).toEqual([false, 0, 0, 1]);
        expect((await read(page)).sentEvents.filter(event => event.kind === outerKind)).toHaveLength(0);
    });
}

for (const entry of ['history', 'Composer', 'resolved target'] as const) {
    test(`${entry} publishes when a relay-only deletion has not been learned locally`, async ({ page }) => {
        // Keep preview discovery pending so the deletion is still unknown at
        // send time even though the verified target is already visible.
        await open(page, '&hold-deletion=1' + (entry === 'Composer' ? '&source=target' : entry === 'resolved target' ? '&external=import' : ''));
        if (entry === 'Composer') {
            await page.locator('.composer-target-dialog input').fill(await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.targetInput));
            await expect(page.locator('.composer-target-dialog')).toContainText('original searchable post');
        } else if (entry === 'resolved target') {
            await expect.poll(async () => (await read(page)).rows[0]?.targetKind).toBe(targetKind);
        }
        const before = (await read(page)).rows.filter(row => row.kind === outerKind).length;
        await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.deleteOnRelay());
        const container = entry === 'Composer' ? page.locator('.composer-target-dialog') : page.locator('.post-history-item').first();
        await container.getByRole('button', { name: entry === 'resolved target' ? '元投稿の操作' : 'アクションを表示', exact: true }).click();
        await page.getByRole('menuitem', { name: 'リポスト', exact: true }).click();
        await expect.poll(async () => (await read(page)).lastResult?.success).toBe(true);
        expect(await read(page)).toMatchObject({ signed: 1, sends: 1, deletionCount: 0 });
        expect((await read(page)).rows.filter(row => row.kind === outerKind)).toHaveLength(before + 1);
    });
}

for (const outcome of ['success', 'failure'] as const) {
    test(`a previous save failure remains retryable after another Repost's transient ${outcome}`, async ({ page }) => {
        await open(page, '&source=target&save-failure=1');
        const input = page.locator('.composer-target-dialog input');
        await input.fill(await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.targetInput));
        await expect(page.locator('.composer-target-dialog')).toContainText('original searchable post');
        const repost = async () => {
            await page.locator('.composer-target-dialog').getByRole('button', { name: 'アクションを表示', exact: true }).click();
            await page.getByRole('menuitem', { name: 'リポスト', exact: true }).click();
        };
        await repost();
        await expect(page.getByRole('button', { name: '再保存', exact: true })).toBeVisible();
        const first = (await read(page)).sentEvents[0]!;
        const originalTarget = first.tags.find(tag => tag[0] === 'e')![1];
        await input.fill(await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.nextTarget()));
        await expect(page.locator('.composer-target-dialog')).toContainText('another original post');
        if (outcome === 'failure') await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.rejectNextPublish());
        await repost();
        await expect.poll(async () => { const state = await read(page); return [state.signed, state.sends, state.lastResult?.success]; }).toEqual([2, 2, outcome === 'success']);
        await expect(page.getByRole('button', { name: '再保存', exact: true })).toBeVisible();
        await expect(page.locator('.floating-message')).toHaveCount(0, { timeout: 7000 });
        await expect(page.getByRole('button', { name: '再保存', exact: true })).toBeVisible();
        await page.getByRole('button', { name: '再保存', exact: true }).click();
        await expect.poll(async () => (await read(page)).rows.some(row => row.id === first.id && row.targetId === originalTarget)).toBe(true);
        expect(await read(page)).toMatchObject({ signed: 2, sends: 2 });
    });
}

test("history menu publishes empty-content Repost and retains the snapshot after offline reload", async ({ page, context }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await open(page, "&protected=1");
    const normal = page.locator('.post-history-item').first();
    await normal.getByRole('button', { name: 'アクションを表示', exact: true }).click();
    await page.getByRole('menuitem', { name: 'リポスト', exact: true }).click();
    await expect.poll(async () => { const state = await read(page); return [
        state.rows.filter(row => row.kind === outerKind).length, state.signed, state.sends, state.lastResult?.error ?? null, errors,
    ]; }).toEqual([1, 1, 1, null, []]);
    const state = await read(page);
    expect(state.rows.find(row => row.kind === outerKind)).toMatchObject({ content: "", targetKind });
    expect(state.sends).toBe(1);
    await expect(page.locator('.post-history-repost')).toContainText('original searchable post');
    await context.setOffline(true);
    await page.getByRole('button', { name: 'Close history', exact: true }).click();
    await page.getByRole('button', { name: 'Open history' }).click();
    await expect(page.locator('.post-history-repost')).toContainText('original searchable post');
    await context.setOffline(false);
    await page.reload();
    await expect(page.locator('.post-history-repost')).toContainText('original searchable post');
    // A Repost can itself be reposted (as kind 16).
    await page.locator('.post-history-repost').getByRole('button', { name: 'リポストの操作', exact: true }).click();
    await expect(page.getByRole('menuitem', { name: 'リポスト', exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('menuitem', { name: 'リポスト', exact: true })).toHaveCount(0);
    await page.locator('.post-history-repost').getByRole('button', { name: '元投稿の操作', exact: true }).click();
    await expect(page.getByRole('menuitem', { name: 'リポスト', exact: true })).toBeVisible();
});

test("Composer target uses the menu, persists only the outer row, and retries the same save", async ({ page }) => {
    await open(page, '&source=target&save-failure=1');
    await page.locator('.composer-target-dialog input').fill(await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.targetInput));
    await expect(page.locator('.composer-target-dialog')).toContainText('original searchable post');
    await page.locator('.composer-target-dialog').getByRole('button', { name: 'アクションを表示', exact: true }).click();
    await page.getByRole('menuitem', { name: 'リポスト', exact: true }).click();
    await expect(page.getByRole('button', { name: '再保存', exact: true })).toBeVisible();
    await page.getByRole('button', { name: '閉じる', exact: true }).click();
    await page.getByRole('button', { name: 'Open history' }).click();
    await expect(page.getByRole('button', { name: '再保存', exact: true })).toBeVisible();
    await page.locator('.post-history-dialog').evaluate(async node => { await Promise.all(node.getAnimations().map(animation => animation.finished)); });
    const retryBox = await page.getByRole('button', { name: '再保存', exact: true }).boundingBox();
    // The retry control stays inside the history panel, above the footer area.
    const panelBox = await page.locator('.post-history-dialog').boundingBox();
    expect(retryBox!.y + retryBox!.height).toBeLessThanOrEqual(panelBox!.y + panelBox!.height);
    await page.getByRole('button', { name: '再保存', exact: true }).click();
    await expect(page.getByRole('button', { name: '再保存', exact: true })).toHaveCount(0);
    await expect.poll(async () => (await read(page)).rows.length).toBe(1);
    const state = await read(page);
    expect(state.rows[0]).toMatchObject({ kind: outerKind, content: '', targetKind });
    expect(state.sends).toBe(1); expect(state.signed).toBe(1);
});

test("reference-based import preserves unresolved outer and recovers on retry", async ({ page }) => {
    await open(page, '&external=import&missing=1&extra-author=1');
    await expect(page.locator('.post-history-repost')).toContainText('元投稿を取得できませんでした');
    expect((await read(page)).rows).toHaveLength(1);
    await expect(page.locator('.post-history-repost')).not.toContainText('opaque content');
    await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.allowTarget());
    await page.locator('.post-history-repost').getByRole('button', { name: '再試行', exact: true }).click();
    await expect(page.locator('.post-history-repost')).toContainText('original searchable post');
    await expect.poll(async () => (await read(page)).rows[0]?.targetKind).toBe(targetKind);
    expect((await read(page)).rows).toHaveLength(1);
});

test("Repost menus and content reflow in a 320px iframe", async ({ page }) => {
    await open(page, '&external=relay');
    await expect.poll(async () => (await read(page)).rows[0]?.targetKind).toBe(targetKind);
    const url = page.url();
    await page.setContent(`<iframe title="Full history fixture" src="${url}" style="width:320px;height:650px;border:0"></iframe>`);
    const frame = page.frameLocator('iframe');
    await expect(frame.locator('.post-history-repost')).toContainText('original searchable post');
    await frame.getByRole('button', { name: '元投稿の操作', exact: true }).click();
    await expect(frame.getByRole('menuitem', { name: 'リポスト', exact: true })).toBeVisible();
    const overflow = await frame.locator('html').evaluate(element => element.scrollWidth > element.clientWidth);
    expect(overflow).toBe(false);
});

test("verified realtime outer resolves and persists its target without adding an authored target row", async ({ page }) => {
    await open(page, '&external=realtime');
    await expect(page.locator('.post-history-repost')).toContainText('original searchable post');
    await expect.poll(async () => (await read(page)).rows[0]?.targetKind).toBe(targetKind);
    expect((await read(page)).rows).toHaveLength(1);
});

test("outer and self-target actions keep their own event IDs", async ({ page }) => {
    await open(page, '&external=import&self-target=1');
    const card = page.locator('.post-history-repost');
    await expect(card).toContainText('original searchable post');
    await expect.poll(async () => (await read(page)).rows[0]?.targetKind).toBe(targetKind);
    const outer = (await read(page)).rows[0]!;
    for (const [actions, id] of [
        [card.locator(':scope > .post-preview-footer-container'), outer.id],
        [card.locator('.post-history-related-card'), outer.targetId],
    ] as const) {
        for (const action of ['返信', '引用', 'リアクションする']) {
            await actions.getByRole('button', { name: action, exact: true }).click();
            await page.getByRole('button', { name: 'Open history' }).click();
        }
        expect(await read(page)).toMatchObject({ replyId: id, quoteId: id, reactionId: id });
    }
    for (const [label, id, kind] of [['リポストの操作', outer.id, outerKind], ['元投稿の操作', outer.targetId, targetKind]] as const) {
        await card.getByRole('button', { name: label, exact: true }).click();
        await page.locator('[role="menu"][data-state="open"]').getByRole('menuitem', { name: 'イベントJSONを表示', exact: true }).click();
        const dialog = page.getByRole('dialog', { name: 'イベントJSON' });
        await expect(dialog).toBeVisible();
        const event = JSON.parse(await dialog.locator('.raw-json-content').innerText());
        expect(event).toMatchObject({ id, kind });
        await page.keyboard.press('Escape');
        await expect(dialog).toHaveCount(0);
        await card.getByRole('button', { name: label, exact: true }).click();
        await page.locator('[role="menu"][data-state="open"]').getByRole('menuitem', { name: 'ブロードキャスト', exact: true }).click();
        await expect.poll(async () => (await read(page)).sentEvents.some(event => event.id === id && event.kind === kind)).toBe(true);
    }
    await card.getByRole('button', { name: '元投稿の操作', exact: true }).click();
    await page.locator('[role="menu"][data-state="open"]').getByRole('menuitem', { name: '削除', exact: true }).click();
    await page.getByRole('alertdialog', { name: '削除リクエストを送信' }).getByRole('button', { name: '送信', exact: true }).click();
    await expect.poll(async () => { const state = await read(page); return [state.sentEvents.filter(event => event.kind === 5).length, state.deletionCount]; }).toEqual([1, 1]);
    await expect(card).toContainText('元投稿は削除済みです');
    expect((await read(page)).rows).toHaveLength(1);
    const deletion = (await read(page)).sentEvents.find(event => event.kind === 5)!;
    expect(deletion.tags).toContainEqual(['e', outer.targetId]);
    expect(deletion.tags).not.toContainEqual(['e', outer.id]);
    await card.getByRole('button', { name: 'リポストの操作', exact: true }).click();
    await page.locator('[role="menu"][data-state="open"]').getByRole('menuitem', { name: '削除', exact: true }).click();
    await page.getByRole('alertdialog', { name: '削除リクエストを送信' }).getByRole('button', { name: '送信', exact: true }).click();
    await expect.poll(async () => (await read(page)).sentEvents.filter(event => event.kind === 5).length).toBe(2);
    expect((await read(page)).sentEvents.filter(event => event.kind === 5)[1]?.tags).toContainEqual(['e', outer.id]);
});

test("360px CW and media preserve the gate, footer placement and keyboard menu focus in both themes", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.route('https://media.example.com/repost.png', route => route.fulfill({ contentType: 'image/png',
        body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aLsQAAAAASUVORK5CYII=', 'base64') }));
    await open(page, '&external=import&cw=1');
    const card = page.locator('.post-history-repost');
    for (const theme of ['light', 'dark']) {
        await page.emulateMedia({ colorScheme: theme as 'light' | 'dark' });
        await expect(page.locator('html')).toHaveClass(new RegExp(theme));
        await expect(card.locator('.content-warning-prompt')).toBeVisible();
        await expect(card.locator('.post-preview-media')).toHaveCount(0);
        const outerFooter = card.locator(':scope > .post-preview-footer-container');
        for (const name of ['返信', '引用', 'リアクションする', 'リポストの操作']) {
            await expect(outerFooter.getByRole('button', { name, exact: true })).toBeVisible();
        }
        await card.getByRole('button', { name: '元投稿の操作', exact: true }).focus();
        await page.keyboard.press('Enter');
        const items = await page.getByRole('menuitem').allTextContents();
        expect(items.findIndex(text => text.trim() === 'リポスト')+1).toBe(items.findIndex(text => text.trim() === 'イベントJSONを表示'));
        await page.keyboard.press('Escape');
        await expect(card.getByRole('button', { name: '元投稿の操作', exact: true })).toBeFocused();
        expect(await page.locator('html').evaluate(element => element.scrollWidth > element.clientWidth)).toBe(false);
    }
    await expect(card.locator('.post-preview-footer').getByRole('button', { name: 'リポスト', exact: true })).toHaveCount(0);
    await card.getByRole('button', { name: '本文を表示', exact: true }).click();
    await expect(card).toContainText('long fixture text');
    await expect(card.locator('.post-preview-media')).toBeVisible();
});

});
}

for (const [outerKind, targetKind, message] of [
    [6, 42, '元投稿の参照情報を確認できませんでした'],
    [16, 1, '元投稿の参照情報を確認できませんでした'],
    [16, 20, 'この種類の元投稿には対応していません'],
] as const) {
    test(`${outerKind} -> ${targetKind} preserves outer management without a target projection`, async ({ page }) => {
        await open(page, `&external=import&target-kind=${targetKind}&outer-kind=${outerKind}`);
        const card = page.locator('.post-history-repost');
        await expect(card).toContainText(message);
        await expect(card).not.toContainText('original searchable post');
        await expect(card.getByRole('button', { name: '元投稿の操作', exact: true })).toHaveCount(0);
        expect((await read(page)).rows).toHaveLength(1);
        expect((await read(page)).rows[0]?.targetId).toBeUndefined();
        await card.getByRole('button', { name: 'リポストの操作', exact: true }).click();
        await page.getByRole('menuitem', { name: 'イベントJSONを表示', exact: true }).click();
        const raw = JSON.parse(await page.locator('.raw-json-content').innerText());
        expect(raw).toMatchObject({ kind: outerKind, content: 'opaque content must never appear' });
    });
}

for (const [targetKind, label] of [[6, 'リポスト'], [16, 'リポスト（汎用）']] as const) {
    test(`16 -> ${targetKind} shows a Repost of a Repost as an opaque labelled target`, async ({ page }) => {
        await open(page, `&external=import&target-kind=${targetKind}`);
        const card = page.locator('.post-history-repost');
        await expect(card.locator('.repost-target-label')).toHaveText(label);
        await expect(card).not.toContainText('original searchable post');
        await expect(card).not.toContainText('opaque content must never appear');
        await expect.poll(async () => (await read(page)).rows[0]?.targetKind).toBe(targetKind);
        await card.getByRole('button', { name: '元投稿の操作', exact: true }).click();
        await expect(page.getByRole('menuitem', { name: 'リポスト', exact: true })).toBeVisible();
    });
}

test('kind 40 Composer target can be reposted', async ({ page }) => {
    await open(page, '&source=target&target-kind=40');
    await page.locator('.composer-target-dialog input').fill(await page.evaluate(() => (window as unknown as FixtureWindow).__REPOST__.targetInput));
    await page.locator('.composer-target-dialog').getByRole('button', { name: 'アクションを表示', exact: true }).click();
    await expect(page.getByRole('menuitem', { name: 'リポスト', exact: true })).toBeVisible();
});
