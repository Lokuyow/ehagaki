import { test, expect, type Locator, type Page } from '@playwright/test';
import { generateSecretKey, getPublicKey, nip19 } from 'nostr-tools';

// Generate disposable credentials per test. Never include login fields or
// signing request bodies in traces, screenshots, videos, or attachments.
test.use({ trace: 'off', screenshot: 'off', video: 'off' });

const PASSWORD = 'correct horse battery';

function createAccount() {
    const key = generateSecretKey();
    return { nsec: nip19.nsecEncode(key), pubkey: getPublicKey(key) };
}

/** Sets a field through evaluate so credentials stay out of action diagnostics. */
async function setValue(input: Locator, value: string) {
    await input.evaluate((element, next) => {
        (element as HTMLInputElement).value = next;
        element.dispatchEvent(new Event('input', { bubbles: true }));
    }, value);
}

const account = (page: Page) => page.locator('.footer-bar .profile-display:not(.loading)');
const unlockDialog = (page: Page) => page.locator('.unlock-dialog');

async function setup(page: Page) {
    await page.addInitScript(() => {
        localStorage.setItem('firstVisit', '1');
        localStorage.setItem('locale', 'ja');
    });
    await page.routeWebSocket(/^wss?:\/\//, socket => {
        socket.onMessage(raw => {
            const message = JSON.parse(raw.toString());
            try {
                if (message[0] === 'REQ') socket.send(JSON.stringify(['EOSE', message[1]]));
                if (message[0] === 'EVENT') socket.send(JSON.stringify(['OK', message[1].id, true, '']));
            } catch { /* The previous runtime may already have closed this socket. */ }
        });
    });
    await page.setViewportSize({ width: 360, height: 844 });
    await page.goto('/ehagaki/');
    await expect(page.locator('.login-btn')).toBeVisible({ timeout: 15000 });
}

async function login(page: Page, nsec: string, storage: 'plain' | 'encrypted' | 'none') {
    const dialog = page.locator('.login-dialog');
    await setValue(dialog.locator('#secretKey'), nsec);
    if (storage === 'encrypted') {
        await dialog.getByRole('radio', { name: 'パスワードで暗号化して保存' }).check();
        await setValue(dialog.locator('#secretKeyPassword'), PASSWORD);
        await setValue(dialog.locator('#secretKeyPasswordConfirm'), PASSWORD);
    } else if (storage === 'none') {
        await dialog.getByRole('radio', { name: 'この端末に保存しない' }).check();
    }
    await dialog.locator('.save-btn').click();
    await expect(dialog).toBeHidden({ timeout: 15000 });
}

function storedKey(page: Page, pubkey: string) {
    return page.evaluate((key) => localStorage.getItem(key), `nostr-secret-key-${pubkey}`);
}

async function expectNoHorizontalOverflow(locator: Locator) {
    const overflow = await locator.evaluate((element) => element.scrollWidth - element.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
}

test('an encrypted key asks for the password after a reload at 360px', async ({ page }) => {
    const user = createAccount();
    await setup(page);
    await page.locator('.login-btn').click();
    await expectNoHorizontalOverflow(page.locator('.login-dialog'));
    await login(page, user.nsec, 'encrypted');
    await expect(account(page)).toBeVisible();
    expect(await storedKey(page, user.pubkey)).toMatch(/^ncryptsec1/);

    await page.reload();
    const dialog = unlockDialog(page);
    await expect(dialog).toBeVisible({ timeout: 15000 });
    await expectNoHorizontalOverflow(dialog);
    await expect(account(page)).toBeHidden();

    await setValue(dialog.locator('#unlockInput'), 'wrong password');
    await dialog.locator('.unlock-btn').click();
    await expect(dialog.getByRole('alert')).toHaveText('パスワードが違います');

    await setValue(dialog.locator('#unlockInput'), PASSWORD);
    await dialog.locator('.unlock-btn').click();
    await expect(dialog).toBeHidden({ timeout: 15000 });
    await expect(account(page)).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem('nostr-active-account'))).toContain(user.pubkey);
});

test('the login button reopens the unlock dialog, which offers another method', async ({ page }) => {
    const user = createAccount();
    await setup(page);
    await page.locator('.login-btn').click();
    await login(page, user.nsec, 'encrypted');

    await page.reload();
    await expect(unlockDialog(page)).toBeVisible({ timeout: 15000 });
    await unlockDialog(page).getByRole('button', { name: '閉じる' }).click();
    await expect(unlockDialog(page)).toBeHidden();

    await page.locator('.login-btn').click();
    await expect(unlockDialog(page)).toBeVisible();
    await unlockDialog(page).getByRole('button', { name: '別の方法でログイン' }).click();
    await expect(page.locator('.login-dialog')).toBeVisible();
    await expect(unlockDialog(page)).toBeHidden();
});

test('an unsaved key is asked for again after a reload', async ({ page }) => {
    const user = createAccount();
    await setup(page);
    await page.locator('.login-btn').click();
    await login(page, user.nsec, 'none');
    await expect(account(page)).toBeVisible();
    expect(await storedKey(page, user.pubkey)).toBeNull();

    await page.reload();
    const dialog = unlockDialog(page);
    await expect(dialog).toBeVisible({ timeout: 15000 });
    await setValue(dialog.locator('#unlockInput'), createAccount().nsec);
    await dialog.locator('.unlock-btn').click();
    await expect(dialog.getByRole('alert')).toHaveText('このアカウントの秘密鍵ではありません');

    await setValue(dialog.locator('#unlockInput'), user.nsec);
    await dialog.locator('.unlock-btn').click();
    await expect(dialog).toBeHidden({ timeout: 15000 });
    await expect(account(page)).toBeVisible();
    expect(await storedKey(page, user.pubkey)).toBeNull();
});

test('switching to a locked account unlocks it first', async ({ page }) => {
    const locked = createAccount();
    const plain = createAccount();
    await setup(page);
    await page.locator('.login-btn').click();
    await login(page, locked.nsec, 'encrypted');
    await account(page).click();
    await page.locator('.add-account-btn').click();
    await login(page, plain.nsec, 'plain');

    // After a reload the plain account restores and the encrypted one is locked.
    await page.reload();
    await expect(account(page)).toBeVisible({ timeout: 15000 });
    await expect(unlockDialog(page)).toBeHidden();
    await account(page).click();
    const lockedRow = page.locator('.account-info-button').filter({ hasText: '暗号化して保存' });
    await expect(lockedRow).toBeVisible();
    await lockedRow.click();

    const dialog = unlockDialog(page);
    await expect(dialog).toBeVisible();
    await setValue(dialog.locator('#unlockInput'), PASSWORD);
    await dialog.locator('.unlock-btn').click();
    await expect(dialog).toBeHidden({ timeout: 15000 });
    await expect.poll(() => page.evaluate(() => localStorage.getItem('nostr-active-account')))
        .toContain(locked.pubkey);
});
