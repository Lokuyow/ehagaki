import { expect, test, type Page } from "@playwright/test";

const TEST_PUBKEY = "22".repeat(32);

async function enterLoggedInApp(page: Page) {
    await page.addInitScript((pubkey) => {
        localStorage.setItem(
            "nostr-accounts",
            JSON.stringify([{ pubkeyHex: pubkey, type: "nip07", addedAt: 1 }]),
        );
        localStorage.setItem("nostr-active-account", pubkey);
        localStorage.setItem("locale", "ja");
        localStorage.setItem("firstVisit", "1");
        (window as unknown as {
            nostr?: {
                getPublicKey: () => Promise<string>;
                signEvent: (event: Record<string, unknown>) => Promise<Record<string, unknown>>;
            };
        }).nostr = {
            getPublicKey: async () => pubkey,
            signEvent: async (event) => ({ ...event, id: "22".repeat(32), sig: "33".repeat(64) }),
        };
    }, TEST_PUBKEY);

    await page.context().routeWebSocket(/^wss:\/\//, (socket) => socket.close());
    await page.route(/^https:\/\//, (route) => route.abort());
    await page.goto("/");
    await expect(page.locator(".footer-button-bar")).toBeVisible({ timeout: 15000 });
    await expect(page.locator(".image-button")).toBeEnabled({ timeout: 15000 });
    await expect(page.locator(".more-menu-button")).toBeEnabled({ timeout: 15000 });
}

test("keeps the visible gaps around the toolbar icons balanced at narrow and maximum widths", async ({ page }) => {
    await enterLoggedInApp(page);
    // 320px: an embed narrower than standalone (360px); 1000px: the bar is capped at its 800px maximum.
    // `outer`: bar edge to icon and icon to post button; `middle`: between the two icons.
    for (const { width, outer, middle } of [
        { width: 320, outer: 20, middle: 28 },
        { width: 360, outer: 24, middle: 34 },
        { width: 600, outer: 59, middle: 79 },
        { width: 1000, outer: 93, middle: 111 },
    ]) {
        await page.setViewportSize({ width, height: 740 });
        const { left, right, overflow } = await page.evaluate(() => {
            // Nominal drawn width the spacing is designed for; the menu icon itself is narrower (about 23px).
            const drawn = 27;
            const bar = document.querySelector(".footer-button-bar")!;
            const barRect = bar.getBoundingClientRect();
            const post = bar.querySelector(".post-button")!.getBoundingClientRect();
            const measure = (group: string, start: number, end: number) => {
                const centers = Array.from(bar.querySelectorAll(`${group} button .svg-icon`), (icon) => {
                    const rect = icon.getBoundingClientRect();
                    return rect.left + rect.width / 2;
                });
                return [
                    centers[0]! - drawn / 2 - start,
                    centers[1]! - centers[0]! - drawn,
                    end - centers[1]! - drawn / 2,
                ];
            };
            return {
                left: measure(".button-group-left", barRect.left, post.left),
                right: measure(".button-group-right", post.right, barRect.right),
                overflow: bar.scrollWidth - bar.clientWidth,
            };
        });
        expect(overflow, `${width}px overflow`).toBeLessThanOrEqual(0);
        for (const gaps of [left, right]) {
            for (const [index, expected] of [outer, middle, outer].entries()) {
                expect(Math.abs(gaps[index]! - expected), `${width}px gaps ${gaps}`).toBeLessThanOrEqual(2);
            }
        }
    }
});

test("splits visual media picker and rightmost more menu with attach file and poll at 360px", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await enterLoggedInApp(page);

    const mediaInput = page.locator('input[type="file"][data-file-picker="media"]');
    const attachmentInput = page.locator('input[type="file"][data-file-picker="attachment"]');
    await expect(mediaInput).toHaveAttribute("accept", "image/*,video/*,.avif");
    await expect(attachmentInput).toHaveAttribute("accept", "image/*,video/*,audio/*,.avif");

    // Regular media button opens the visual media picker (no audio/*).
    const [mediaChooser] = await Promise.all([
        page.waitForEvent("filechooser"),
        page.locator(".image-button").click(),
    ]);
    const mediaPickerKind = await mediaChooser.element().getAttribute("data-file-picker");
    expect(mediaPickerKind).toBe("media");

    // More menu button is rightmost inside the button bar, to the right of CW.
    const barButtonGeometry = await page.evaluate(() => {
        const bar = document.querySelector(".footer-button-bar")!;
        const rightGroup = bar.querySelector(".button-group-right")!;
        const buttons = Array.from(rightGroup.querySelectorAll("button"));
        const cw = buttons[0]!.getBoundingClientRect();
        const more = buttons[buttons.length - 1]!.getBoundingClientRect();
        return {
            rightButtonClasses: buttons.map((button) => button.className),
            cwRight: cw.right,
            moreLeft: more.left,
            barTop: bar.getBoundingClientRect().top,
        };
    });
    expect(barButtonGeometry.rightButtonClasses.at(-1)).toContain("more-menu-button");
    expect(barButtonGeometry.moreLeft).toBeGreaterThanOrEqual(barButtonGeometry.cwRight - 0.5);

    const moreButton = page.locator(".more-menu-button");
    await moreButton.click();

    const menu = page.locator('[role="menu"].keyboard-more-menu-content');
    await expect(menu).toBeVisible();

    const attachItem = menu.getByRole("menuitem", { name: "ファイル添付" });
    const pollItem = menu.getByRole("menuitem", { name: "アンケート" });
    await expect(attachItem).toBeVisible();
    await expect(pollItem).toBeVisible();
    await menu.evaluate(async node => { await Promise.all(node.getAnimations().map(animation => animation.finished)); });

    const geometry = await page.evaluate(() => {
        const bar = document.querySelector(".footer-button-bar")!.getBoundingClientRect();
        const menuEl = document.querySelector('[role="menu"].keyboard-more-menu-content')!;
        const menuRect = menuEl.getBoundingClientRect();
        const items = Array.from(menuEl.querySelectorAll<HTMLElement>('[role="menuitem"]'));
        const icons = items.map((item) => {
            const icon = item.querySelector<HTMLElement>(".svg-icon");
            return icon ? getComputedStyle(icon).maskImage : "";
        });
        return {
            menuTop: menuRect.top,
            menuBottom: menuRect.bottom,
            menuLeft: menuRect.left,
            menuRight: menuRect.right,
            barTop: bar.top,
            innerWidth: window.innerWidth,
            scrollWidth: document.documentElement.scrollWidth,
            itemHeights: items.map((item) => item.getBoundingClientRect().height),
            icons,
        };
    });

    expect(geometry.menuBottom).toBeLessThanOrEqual(geometry.barTop + 1);
    expect(geometry.menuLeft).toBeGreaterThanOrEqual(0);
    expect(geometry.menuRight).toBeLessThanOrEqual(geometry.innerWidth);
    expect(geometry.scrollWidth).toBeLessThanOrEqual(geometry.innerWidth);
    for (const height of geometry.itemHeights) {
        expect(height).toBeGreaterThanOrEqual(44);
    }
    expect(geometry.icons).toHaveLength(2);
    expect(geometry.icons[0]).toContain("attach_file_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");
    expect(geometry.icons[1]).toContain("insert_chart_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg");

    // Clicking the trigger while open toggles the menu closed cleanly.
    await moreButton.click();
    await expect(menu).toBeHidden();
    await moreButton.click();
    await expect(menu).toBeVisible();

    // "ファイル添付" opens the all-supported-files picker (including audio/*) and closes the menu.
    const [attachmentChooser] = await Promise.all([
        page.waitForEvent("filechooser"),
        menu.getByRole("menuitem", { name: "ファイル添付" }).click(),
    ]);
    expect(await attachmentChooser.element().getAttribute("data-file-picker")).toBe("attachment");
    expect(await attachmentChooser.element().getAttribute("accept")).toBe("image/*,video/*,audio/*,.avif");
    await expect(menu).toBeHidden();
    // Focus returns to the trigger without popping up its tooltip.
    const moreTooltip = page.locator(".tooltip-content", { hasText: "その他の操作" });
    await expect(moreButton).toBeFocused();
    await expect(moreTooltip).toHaveCount(0);

    // "アンケート" opens the poll dialog and closes the menu; closing the dialog returns focus.
    await moreButton.click();
    await expect(menu).toBeVisible();
    await menu.getByRole("menuitem", { name: "アンケート" }).click();
    await expect(menu).toBeHidden();
    const pollDialog = page.getByRole("dialog");
    await expect(pollDialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(pollDialog).toBeHidden();
    await expect(moreButton).toBeFocused();
    await expect(moreTooltip).toHaveCount(0);

    // The same path from the keyboard returns focus as well.
    await page.keyboard.press("Enter");
    await expect(menu).toBeVisible();
    await pollItem.press("Enter");
    await expect(pollDialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(pollDialog).toBeHidden();
    await expect(moreButton).toBeFocused();

    // Keyboard open with Enter and close with Escape restores focus to trigger.
    await page.keyboard.press("Enter");
    await expect(menu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(moreButton).toBeFocused();
});

test.describe("touch", () => {
    test.use({ hasTouch: true });

    test("keeps focus in the editor while the more menu opens and closes", async ({ page }) => {
        await page.setViewportSize({ width: 360, height: 740 });
        await enterLoggedInApp(page);

        const editor = page.locator(".tiptap-editor");
        const moreButton = page.locator(".more-menu-button");
        const menu = page.locator('[role="menu"].keyboard-more-menu-content');
        await editor.tap();
        await expect(editor).toBeFocused();

        // Moving focus anywhere else closes the on-screen keyboard on Android.
        await moreButton.tap();
        await expect(menu).toBeVisible();
        await expect(editor).toBeFocused();
        await moreButton.tap();
        await expect(menu).toBeHidden();
        await expect(editor).toBeFocused();

        await moreButton.tap();
        await page.keyboard.press("Escape");
        await expect(menu).toBeHidden();
        await expect(editor).toBeFocused();

        await moreButton.tap();
        await Promise.all([
            page.waitForEvent("filechooser"),
            menu.getByRole("menuitem", { name: "ファイル添付" }).tap(),
        ]);
        await expect(menu).toBeHidden();
        await expect(editor).toBeFocused();
    });
});
