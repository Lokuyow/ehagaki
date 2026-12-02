import { test, expect, type Page } from "@playwright/test";
import { finalizeEvent, generateSecretKey, getPublicKey, type EventTemplate } from "nostr-tools";

const counters = (page: Page) => page.evaluate(() => Reflect.get(window, "__HISTORY_TAB_COUNTERS__") as { localReads: number; relayRequests: number });

test("scrolling the Media tab appends the hosted media page once", async ({ page }) => {
    const key = generateSecretKey();
    const endpoint = "https://yabu.me/api/v2/media";
    const requests: number[] = [];
    await page.exposeFunction("fixtureSignMediaRegistrationEvent", (event: EventTemplate) => finalizeEvent(event, key));
    await page.route("**/.well-known/nostr/nip96.json", route => route.fulfill({ json: { api_url: endpoint } }));
    await page.route("https://share.yabu.me/scroll-fixture.png", route => route.fulfill({
        contentType: "image/png",
        body: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=", "base64"),
    }));
    await page.route(`${endpoint}?*`, route => {
        const pageIndex = Number(new URL(route.request().url()).searchParams.get("page"));
        requests.push(pageIndex);
        const files = Array.from({ length: pageIndex === 0 ? 24 : 1 }, (_, offset) => ({
            tags: [["ox", (pageIndex * 24 + offset + 1).toString(16).padStart(64, "0")],
                ["url", "https://share.yabu.me/scroll-fixture.png"], ["m", "image/png"]],
            created_at: 1_700_000_000 - offset,
        }));
        return route.fulfill({ json: { page: pageIndex, count: 24, total: 25, files } });
    });
    await page.setViewportSize({ width: 360, height: 650 });
    await page.goto(`post-history-dialog-playwright.html?media-registration=1&owner=${getPublicKey(key)}`);
    const dialog = page.getByRole("dialog", { name: "履歴", exact: true });
    await expect(dialog.locator(".uploaded-media-content")).toBeVisible({ timeout: 15_000 });
    const tiles = dialog.locator(".media-list article");
    await expect(tiles).toHaveCount(24);
    expect(requests).toEqual([0]);

    await dialog.locator(".uploaded-media-content").evaluate(node => { node.scrollTop = node.scrollHeight; });
    await expect(tiles).toHaveCount(25);
    await expect(dialog.locator(".media-load-more-button")).toHaveCount(0);
    expect(requests).toEqual([0, 1]);
});

test("scrolling the draft list reveals the next saved drafts", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 360 });
    await page.goto("post-history-dialog-playwright.html?drafts=1");
    const dialog = page.getByRole("dialog", { name: "下書き", exact: true });
    const rows = dialog.locator(".draft-item");
    const scrollRoot = dialog.locator(".draft-list-container");
    await expect(rows).toHaveCount(20);
    await scrollRoot.evaluate(node => { node.scrollTop = node.scrollHeight; });
    await expect(rows).toHaveCount(40);
    await expect(rows.nth(39).locator(".draft-preview")).toHaveText("draft-40");
    await scrollRoot.evaluate(node => { node.scrollTop = node.scrollHeight; });
    await expect(rows).toHaveCount(45);
    await expect(dialog.locator(".draft-list-sentinel")).toHaveCount(0);
});

let dateJumpMetrics: Record<string, number> = {};

test.beforeEach(() => {
    dateJumpMetrics = {};
});

test.afterEach(async ({ page }, info) => {
    if (info.status === info.expectedStatus) return;
    const metrics = await page.evaluate(() => Object.fromEntries(
        ['year', 'month', 'day'].map(part => [
            part,
            Number(document.querySelector(`[data-segment="${part}"]`)?.getAttribute('aria-valuenow')),
        ]),
    )).catch(() => ({}));
    console.log('CI_METRICS ' + JSON.stringify({ testLine: info.line, ...metrics, ...dateJumpMetrics }));
});

async function dismissAndWaitForHistory(page: Page, action: () => Promise<unknown>) {
    const entry = await page.evaluate(() => history.state?.modalId as string | undefined);
    await action();
    await expect(page.getByRole("dialog", { name: "履歴", exact: true })).toHaveCount(0);
    await page.waitForFunction(id => history.state?.modalId !== id, entry);
}

test.describe("mobile tab swipes", () => {
    test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

    for (const { from, replaceTarget } of [
        { from: "posts", replaceTarget: false },
        { from: "media", replaceTarget: false },
        { from: "posts", replaceTarget: true },
    ] as const) {
        for (const timing of ["settling", "switched"] as const) {
            test(`close responds to the first tap after swiping from ${from} while ${timing}${replaceTarget ? " with the touch target replaced" : ""}`, async ({ page, browserName }) => {
                test.skip(browserName !== "chromium", "Native swipe input uses the Chromium protocol.");
                await page.addInitScript(tab => localStorage.setItem("historyActiveTab", tab), from);
                await page.goto("post-history-dialog-playwright.html?history-tabs=1");
                await page.waitForFunction(() => Boolean(
                    Reflect.get(window, "__POST_HISTORY_HARNESS__")?.ready,
                ));
                const dialog = page.getByRole("dialog", { name: "履歴", exact: true });
                await expect(dialog.locator(".history-tab-viewport")).toHaveAttribute("aria-busy", "false");
                await dialog.evaluate(async node => { await Promise.all(node.getAnimations().map(animation => animation.finished)); });

                if (timing === "settling") {
                    await page.clock.install({ time: 0 });
                    await page.clock.pauseAt(1000);
                }
                const input = await page.context().newCDPSession(page);
                const startX = from === "posts" ? 310 : 80;
                const endX = from === "posts" ? 80 : 310;
                if (replaceTarget) {
                    // Model a media placeholder being replaced after touchstart.
                    await dialog.locator(".history-tab-gesture").evaluate(node => {
                        const target = document.createElement("span");
                        target.dataset.swipeTarget = "true";
                        target.style.cssText = "position:fixed;left:280px;top:180px;width:60px;height:40px;z-index:1";
                        node.append(target);
                    });
                }
                await input.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: startX, y: 200 }] });
                if (replaceTarget) await dialog.locator("[data-swipe-target]").evaluate(node => node.remove());
                for (const fraction of [0.3, 0.6, 1]) {
                    await input.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: startX + (endX - startX) * fraction, y: 200 }] });
                }
                await input.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                if (timing === "settling") {
                    await expect(dialog.locator(".history-tab-gesture")).toHaveClass(/is-offset/);
                    await expect(dialog.getByRole("tab", { name: from === "posts" ? "ポスト" : "メディア", exact: true })).toHaveAttribute("aria-selected", "true");
                } else {
                    await expect(dialog.getByRole("tab", { name: from === "posts" ? "メディア" : "ポスト", exact: true })).toHaveAttribute("aria-selected", "true");
                }

                const button = await dialog.locator(".modal-close").boundingBox();
                expect(button).not.toBeNull();
                await page.touchscreen.tap(button!.x + button!.width / 2, button!.y + button!.height / 2);
                await expect(dialog).toHaveCount(0);
            });
        }
    }

    test("vertical gestures scroll posts without changing tabs", async ({ page, browserName }) => {
        test.skip(browserName !== "chromium", "Native swipe input uses the Chromium protocol.");
        await page.goto("post-history-dialog-playwright.html?history-tabs=1");
        const dialog = page.getByRole("dialog", { name: "履歴", exact: true });
        await expect(dialog.locator(".post-history-item").first()).toBeVisible();
        await dialog.evaluate(async node => { await Promise.all(node.getAnimations().map(animation => animation.finished)); });
        const input = await page.context().newCDPSession(page);
        await input.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 200, y: 550 }] });
        for (const y of [490, 440, 350]) {
            await input.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 200, y }] });
        }
        await input.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        await expect.poll(() => dialog.locator(".post-history-container").evaluate(node => node.scrollTop)).toBeGreaterThan(0);
        await expect(dialog.getByRole("tab", { name: "ポスト", exact: true })).toHaveAttribute("aria-selected", "true");
        await expect(dialog.locator(".history-tab-gesture")).not.toHaveClass(/is-offset|is-swiping/);
    });
});

test("saved Media survives refresh and activates Posts only after explicit selection", async ({ page }, testInfo) => {
    await page.addInitScript(() => localStorage.setItem("historyActiveTab", "media"));
    await page.goto("post-history-dialog-playwright.html?history-tabs=1");
    const dialog = page.getByRole("dialog", { name: "履歴", exact: true });
    const posts = dialog.getByRole("tab", { name: "ポスト", exact: true });
    const media = dialog.getByRole("tab", { name: "メディア", exact: true });
    await expect(media).toHaveAttribute("aria-selected", "true");
    await expect(dialog.locator(".media-management")).toBeVisible();
    expect(await counters(page)).toEqual({ localReads: 0, relayRequests: 0 });
    await media.focus();
    await page.keyboard.press("ArrowLeft");
    await expect(posts).toBeFocused();
    await expect(media).toHaveAttribute("aria-selected", "true");
    expect(await counters(page)).toEqual({ localReads: 0, relayRequests: 0 });
    await page.keyboard.press("Enter");
    await expect(posts).toHaveAttribute("aria-selected", "true");
    await expect(dialog.locator(".post-history-item").first()).toBeVisible();
    expect((await counters(page)).localReads).toBeGreaterThan(0);
    await expect(dialog.locator(".media-management")).toHaveCount(0);
    await media.click();
    await expect(dialog.locator(".post-history-container")).toHaveCount(0);
    await page.reload();
    await expect(media).toHaveAttribute("aria-selected", "true");
    await expect(dialog.locator(".media-management")).toBeVisible();
    expect(await counters(page)).toEqual({ localReads: 0, relayRequests: 0 });
    for (const width of [360, 1100]) {
        await page.setViewportSize({ width, height: 800 });
        expect(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
        const rects = await dialog.getByRole("tab").evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().width));
        expect(rects[0]).toBeCloseTo(rects[1], 0);
        await page.screenshot({ path: testInfo.outputPath(`history-media-${width}.png`) });
    }
    await dismissAndWaitForHistory(page, () => dialog.getByRole("button", { name: "閉じる", exact: true }).click());
    await expect(page.getByTestId("history-launch")).toBeFocused();
    await page.getByTestId("history-launch").click();
    await expect(dialog).toBeVisible();
    await dismissAndWaitForHistory(page, () => page.keyboard.press("Escape"));
    await expect(page.getByTestId("history-launch")).toBeFocused();
    await page.getByTestId("history-launch").click();
    await expect(dialog).toBeVisible();
    await page.goBack();
    await expect(dialog).toHaveCount(0);
    await expect(page.getByTestId("history-launch")).toBeFocused();
});

test("tab roundtrip retains post search and page; close keeps existing search reset", async ({ page }) => {
    await page.goto("post-history-dialog-playwright.html?history-tabs=1");
    await page.waitForFunction(() => Reflect.get(window, "__POST_HISTORY_HARNESS__")?.ready);
    await page.waitForFunction(() => document.querySelector('.history-tab-viewport')?.getAttribute('aria-busy') === 'false');
    const dialog = page.getByRole("dialog", { name: "履歴", exact: true });
    const posts = dialog.getByRole("tab", { name: "ポスト", exact: true });
    const media = dialog.getByRole("tab", { name: "メディア", exact: true });
    await expect(dialog.locator(".post-history-item").first()).toBeVisible();
    await dialog.getByRole("button", { name: "検索", exact: true }).click();
    const closeIcon = dialog.locator(".post-history-search-close .xmark-icon");
    await expect(closeIcon).toBeVisible();
    await expect.poll(() => closeIcon.evaluate((node) => getComputedStyle(node).maskImage)).toContain(
        "close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg",
    );
    const search = dialog.getByRole("searchbox", { name: "検索", exact: true });
    await search.fill("alpha");
    await expect(dialog.locator(".post-history-search-active .post-history-search-input")).toHaveAttribute("aria-busy", "false");
    await expect(dialog.locator(".post-history-item")).toHaveCount(50);
    await expect(dialog.getByRole("button", { name: "さらに古い検索結果を表示" })).toHaveCount(0);
    await dialog.locator(".post-history-container").evaluate((element) => { element.scrollTop = element.scrollHeight; });
    await expect(dialog.locator(".post-history-item")).toHaveCount(55);
    await expect(dialog.locator(".post-history-item").first()).toBeVisible();
    const firstId = await dialog.locator(".post-history-item").first().getAttribute("data-post-history-event-id");
    await media.click();
    await expect(search).toHaveCount(0);
    await posts.click();
    await expect(search).toHaveValue("alpha");
    await expect(dialog.locator(".post-history-item")).toHaveCount(55);
    await expect(dialog.locator(".post-history-item").first()).toHaveAttribute("data-post-history-event-id", firstId!);
    await dismissAndWaitForHistory(page, () => dialog.getByRole("button", { name: "閉じる", exact: true }).click());
    await page.getByTestId("history-launch").click();
    await expect(dialog.locator(".post-history-item").first()).toBeVisible();
    await expect(search).toHaveCount(0);
});

test("tab roundtrip preserves expanded text, date window and the visible scroll anchor", async ({ page }) => {
    await page.goto("post-history-dialog-playwright.html?history-tabs=1&long-preview=1");
    const dialog = page.getByRole("dialog", { name: "履歴", exact: true });
    const posts = dialog.getByRole("tab", { name: "ポスト", exact: true });
    const media = dialog.getByRole("tab", { name: "メディア", exact: true });
    const expand = dialog.getByRole("button", { name: "もっと見る", exact: true }).first();
    const expandedId = await expand.locator("xpath=ancestor::li").getAttribute("data-post-history-event-id");
    await expand.click();
    const expanded = dialog.locator(`.post-history-item[data-post-history-event-id="${expandedId}"]`);
    await expect(expanded.getByRole("button", { name: "折りたたむ", exact: true })).toBeVisible();
    await media.click(); await posts.click();
    await expect(expanded.getByRole("button", { name: "折りたたむ", exact: true })).toBeVisible();
    const date = await page.evaluate(() => (Reflect.get(window, "__POST_HISTORY_HARNESS__") as { jumpDate: string }).jumpDate);
    const selectAllKey = await page.evaluate(() =>
        /Mac|iP(hone|[oa]d)/.test(navigator.platform) ? "Meta+a" : "Control+a",
    );
    await dialog.locator(".post-history-heading-calendar-button").click();
    for (const [segment, value] of ["year", "month", "day"].map((part, index) => [part, date.split("-")[index]])) {
        await dialog.locator(`.post-history-date-picker-segment[data-segment="${segment}"]`).click();
        await page.keyboard.press(selectAllKey); await page.keyboard.type(String(Number(value)));
    }
    const [requestedYear, requestedMonth, requestedDay] = date.split('-').map(Number);
    const enteredSegments = await dialog.locator('.post-history-date-picker-segment').evaluateAll(segments => {
        const values = Object.fromEntries(segments.map(segment => [
            (segment as HTMLElement).dataset.segment ?? '',
            Number(segment.getAttribute('aria-valuenow')),
        ]));
        return {
            enteredYear: values.year ?? 0,
            enteredMonth: values.month ?? 0,
            enteredDay: values.day ?? 0,
        };
    });
    dateJumpMetrics = { requestedYear, requestedMonth, requestedDay, ...enteredSegments };
    await dialog.getByRole("button", { name: "この日付付近を表示" }).click();
    await expect(dialog.getByRole("button", { name: "新しい投稿を表示" })).toBeVisible();
    const ids = await dialog.locator(".post-history-item").evaluateAll(nodes => nodes.map(node => node.getAttribute("data-post-history-event-id")));
    await dialog.locator(".post-history-container").evaluate(node => { node.scrollTop = Math.min(250, node.scrollHeight - node.clientHeight); node.dispatchEvent(new Event("scroll")); });
    const anchor = await dialog.locator(".post-history-container").evaluate(root => {
        const top = root.getBoundingClientRect().top;
        const item = [...root.querySelectorAll(".post-history-item")].find(node => node.getBoundingClientRect().bottom > top)!;
        return { id: item.getAttribute("data-post-history-event-id"), offset: item.getBoundingClientRect().top - top };
    });
    await media.click(); await expect(dialog.locator(".post-history-container")).toHaveCount(0); await posts.click();
    await expect(dialog.getByRole("button", { name: "新しい投稿を表示" })).toBeVisible();
    expect(await dialog.locator(".post-history-item").evaluateAll(nodes => nodes.map(node => node.getAttribute("data-post-history-event-id")))).toEqual(ids);
    await expect.poll(() => dialog.locator(`.post-history-item[data-post-history-event-id="${anchor.id}"]`).evaluate((node, offset) =>
        Math.abs(node.getBoundingClientRect().top - node.closest(".post-history-container")!.getBoundingClientRect().top - offset), anchor.offset)).toBeLessThanOrEqual(2);
});
