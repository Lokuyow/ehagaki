import { test, expect, type Locator, type Page } from '@playwright/test';
import { finalizeEvent, generateSecretKey, getPublicKey, nip19, type NostrEvent } from 'nostr-tools';
import { openSettingsCategory } from './settingsNavigation';

// Generate disposable credentials per test. Never include login fields or
// signing request bodies in traces, screenshots, videos, or attachments.
test.use({ trace: 'off', screenshot: 'off', video: 'off' });

const PASSWORD = 'correct horse battery';

function createAccount() {
    const key = generateSecretKey();
    return { key, nsec: nip19.nsecEncode(key), pubkey: getPublicKey(key) };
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

/** Signs a kind 0 profile that the mocked relays return for the account. */
function createProfile(user: ReturnType<typeof createAccount>, displayName: string) {
    return finalizeEvent({
        kind: 0, tags: [], created_at: Math.floor(Date.now() / 1000),
        content: JSON.stringify({ name: displayName, display_name: displayName }),
    }, user.key);
}

async function setup(page: Page, host?: string, profiles: NostrEvent[] = []) {
    await page.addInitScript(() => {
        localStorage.setItem('firstVisit', '1');
        localStorage.setItem('locale', 'ja');
    });
    await page.routeWebSocket(/^wss?:\/\//, socket => {
        socket.onMessage(raw => {
            const message = JSON.parse(raw.toString());
            try {
                if (message[0] === 'REQ') {
                    const filters = message.slice(2) as { kinds?: number[]; authors?: string[] }[];
                    for (const profile of profiles) {
                        if (filters.some(filter => filter.kinds?.includes(0) && filter.authors?.includes(profile.pubkey))) {
                            socket.send(JSON.stringify(['EVENT', message[1], profile]));
                        }
                    }
                    socket.send(JSON.stringify(['EOSE', message[1]]));
                }
                if (message[0] === 'EVENT') socket.send(JSON.stringify(['OK', message[1].id, true, '']));
            } catch { /* The previous runtime may already have closed this socket. */ }
        });
    });
    await page.setViewportSize({ width: 360, height: 844 });
    if (host) {
        const url = new URL(test.info().project.use.baseURL!);
        url.hostname = host;
        await page.goto(url.href);
    } else {
        await page.goto('/ehagaki/');
    }
    await expect(page.locator('.login-btn')).toBeVisible({ timeout: 15000 });
}

async function login(page: Page, nsec: string, storage: 'plain' | 'encrypted' | 'passkey' | 'none') {
    const dialog = page.locator('.login-dialog');
    await setValue(dialog.locator('#secretKey'), nsec);
    if (storage === 'encrypted') {
        await dialog.getByRole('radio', { name: 'パスワードで暗号化して保存' }).check();
        await setValue(dialog.locator('#secretKeyPassword'), PASSWORD);
        await setValue(dialog.locator('#secretKeyPasswordConfirm'), PASSWORD);
    } else if (storage === 'passkey') {
        await dialog.getByRole('radio', { name: 'パスキーで保護して保存' }).check();
    } else if (storage === 'none') {
        await dialog.getByRole('radio', { name: 'この端末に保存しない' }).check();
    }
    await dialog.locator('.save-btn').click();
    await expect(dialog).toBeHidden({ timeout: 15000 });
}

function storedKey(page: Page, pubkey: string) {
    return page.evaluate((key) => localStorage.getItem(key), `nostr-secret-key-${pubkey}`);
}

// A long name without spaces must not widen or stretch the dialog.
const LONG_NAME = `${'寿限無🦄𠮷'.repeat(8)}${'Rhoshandiatellyneshiaunneveshenkescianne'.repeat(6)}`;

async function expectNoHorizontalOverflow(locator: Locator) {
    const overflow = await locator.evaluate((element) => element.scrollWidth - element.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
}

test('a password filled into the key field does not replace the key, typing does', async ({ page }) => {
    const user = createAccount();
    await setup(page);
    await page.locator('.login-btn').click();
    const input = page.locator('.login-dialog #secretKey');
    await input.pressSequentially('nse');
    await input.press('Backspace');
    await expect(input).toHaveValue('ns');
    await setValue(input, PASSWORD);
    await expect(input).toHaveValue('ns');
    await setValue(input, user.nsec);
    await setValue(input, PASSWORD);
    await expect(input).toHaveValue(user.nsec);
    await input.press('ControlOrMeta+a');
    await input.pressSequentially('abc');
    await expect(input).toHaveValue('abc');
});

test('a key filled into every password field stays in the key field', async ({ page }) => {
    const user = createAccount();
    await setup(page);
    await page.locator('.login-btn').click();
    const dialog = page.locator('.login-dialog');
    await setValue(dialog.locator('#secretKey'), user.nsec);
    await dialog.getByRole('radio', { name: 'パスワードで暗号化して保存' }).check();
    for (const id of ['secretKey', 'secretKeyPassword', 'secretKeyPasswordConfirm']) await setValue(dialog.locator(`#${id}`), user.nsec);
    await expect(dialog.locator('#secretKey')).toHaveValue(user.nsec);
    for (const id of ['secretKeyPassword', 'secretKeyPasswordConfirm']) await expect(dialog.locator(`#${id}`)).toHaveValue('');
});

test('the buttons in the login fields show and clear the key and the passwords at 360px', async ({ page }) => {
    const user = createAccount();
    await setup(page);
    await page.locator('.login-btn').click();
    const dialog = page.locator('.login-dialog');
    const field = (id: string) => dialog.locator('.secret-field', { has: page.locator(`#${id}`) });
    await setValue(dialog.locator('#secretKey'), user.nsec);
    await dialog.getByRole('radio', { name: 'パスワードで暗号化して保存' }).check();
    for (const id of ['secretKeyPassword', 'secretKeyPasswordConfirm']) await setValue(dialog.locator(`#${id}`), PASSWORD);
    await expectNoHorizontalOverflow(dialog);

    await field('secretKeyPassword').locator('.toggle').click();
    for (const id of ['secretKeyPassword', 'secretKeyPasswordConfirm']) await expect(dialog.locator(`#${id}`)).toHaveAttribute('type', 'text');
    await expect(dialog.locator('#secretKey')).toHaveAttribute('type', 'password');
    await field('secretKey').locator('.toggle').click();
    await expect(dialog.locator('#secretKey')).toHaveAttribute('type', 'text');

    await field('secretKeyPassword').locator('.clear').click();
    await expect(dialog.locator('#secretKeyPassword')).toHaveValue('');
    await expect(dialog.locator('#secretKeyPassword')).toBeFocused();
    await expect(dialog.locator('#secretKeyPasswordConfirm')).toHaveValue(PASSWORD);
    await expect(dialog.locator('#secretKey')).toHaveValue(user.nsec);
});

test('an encrypted key asks for the password after a reload at 360px', async ({ page }) => {
    const user = createAccount();
    await setup(page, undefined, [createProfile(user, LONG_NAME)]);
    await page.locator('.login-btn').click();
    await expectNoHorizontalOverflow(page.locator('.login-dialog'));
    await login(page, user.nsec, 'encrypted');
    await expect(account(page)).toBeVisible();
    expect(await storedKey(page, user.pubkey)).toMatch(/^ncryptsec1/);
    // The unlock dialog names the account from the saved profile.
    await account(page).click();
    await expect(page.locator('.profile-name')).toContainText('寿限無', { timeout: 15000 });
    await page.keyboard.press('Escape');

    await page.reload();
    const dialog = unlockDialog(page);
    await expect(dialog).toBeVisible({ timeout: 15000 });
    await expectNoHorizontalOverflow(dialog);
    await expect(account(page)).toBeHidden();
    // The long name stays on one line, cut off with an ellipsis, above the npub.
    const name = dialog.locator('.account-name');
    await expect(name).toContainText('寿限無', { timeout: 15000 });
    await expect(dialog.locator('.account-npub')).toBeVisible();
    await expectNoHorizontalOverflow(dialog.locator('.dialog-content'));
    expect(await name.evaluate(element => element.scrollWidth > element.clientWidth)).toBe(true);
    expect(await name.evaluate(element => element.getBoundingClientRect().height))
        .toBeLessThan(40);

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
    // ロック解除はフッターの上のページで、フッターのログインボタンで閉じる
    const loginButton = page.locator('.login-btn');
    await expect(loginButton).toHaveAttribute('aria-pressed', 'true');
    await expect(loginButton).toHaveAccessibleName('ログイン');
    await expect(loginButton.locator('.footer-panel-close-icon')).toBeVisible();
    const openMetrics = await loginButton.evaluate((button) => {
        const icon = button.querySelector<HTMLElement>('.footer-panel-close-icon')!;
        const b = button.getBoundingClientRect();
        const i = icon.getBoundingClientRect();
        return {
            width: b.width,
            height: b.height,
            iconWidth: i.width,
            iconHeight: i.height,
            dx: Math.abs((i.left + i.width / 2) - (b.left + b.width / 2)),
            dy: Math.abs((i.top + i.height / 2) - (b.top + b.height / 2)),
        };
    });
    expect(openMetrics.iconWidth).toBeGreaterThanOrEqual(24);
    expect(openMetrics.iconHeight).toBeGreaterThanOrEqual(24);
    expect(openMetrics.dx).toBeLessThanOrEqual(2);
    expect(openMetrics.dy).toBeLessThanOrEqual(2);
    await loginButton.click();
    await expect(unlockDialog(page)).toBeHidden();
    await expect(loginButton).toHaveAttribute('aria-pressed', 'false');
    await expect(loginButton.locator('.footer-panel-close-icon')).toHaveCount(0);
    const closedBox = (await loginButton.boundingBox())!;
    expect(openMetrics.width).toBeCloseTo(closedBox.width, 0);
    expect(openMetrics.height).toBeCloseTo(closedBox.height, 0);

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

test('while signed in, the profile button closes the unlock page and the login opened from it', async ({ page }) => {
    const locked = createAccount();
    const plain = createAccount();
    await setup(page);
    await page.locator('.login-btn').click();
    await login(page, locked.nsec, 'encrypted');
    await account(page).click();
    await page.locator('.add-account-btn').click();
    await login(page, plain.nsec, 'plain');

    await page.reload();
    await expect(account(page)).toBeVisible({ timeout: 15000 });
    const profileButton = page.locator('.footer-bar button.profile-display');
    const switchToLocked = async () => {
        await account(page).click();
        await page.locator('.account-info-button').filter({ hasText: '暗号化して保存' }).click();
        await expect(unlockDialog(page)).toBeVisible();
    };

    await switchToLocked();
    await expect(profileButton).toHaveAttribute('aria-pressed', 'true');
    await expect(profileButton.locator('.footer-panel-close-icon')).toBeVisible();
    await expect(profileButton.locator('.profile-picture')).toBeHidden();
    await profileButton.click();
    await expect(unlockDialog(page)).toBeHidden();
    await expect(profileButton).toHaveAttribute('aria-pressed', 'false');
    await expect(profileButton.locator('.footer-panel-close-icon')).toHaveCount(0);
    await expect(profileButton.locator('.profile-picture')).toBeVisible();

    await switchToLocked();
    await unlockDialog(page).getByRole('button', { name: '別の方法でログイン' }).click();
    await expect(page.locator('.login-dialog')).toBeVisible();
    await expect(profileButton).toHaveAttribute('aria-pressed', 'true');
    await expect(profileButton.locator('.footer-panel-close-icon')).toBeVisible();
    await expect(profileButton.locator('.profile-picture')).toBeHidden();
    await profileButton.click();
    await expect(page.locator('.login-dialog')).toBeHidden();
    await expect(profileButton).toHaveAttribute('aria-pressed', 'false');
    await expect(profileButton.locator('.footer-panel-close-icon')).toHaveCount(0);
    await expect(profileButton.locator('.profile-picture')).toBeVisible();
});

async function openSecretKeySettings(page: Page) {
    await page.locator('.settings-btn').click();
    await expect(page.locator('.settings-dialog')).toBeVisible();
    await openSettingsCategory(page, 'nostr');
    const section = page.locator('.secret-key-storage-section');
    await expect(section).toBeVisible();
    return section;
}

test('the settings protect a plain key with a password and remove the protection', async ({ page }) => {
    const user = createAccount();
    await setup(page);
    await page.locator('.login-btn').click();
    await login(page, user.nsec, 'plain');
    await expect(account(page)).toBeVisible();

    let section = await openSecretKeySettings(page);
    await expect(section).toContainText('暗号化せずに保存しています');
    await section.getByRole('button', { name: 'パスワードで保護する' }).click();
    await setValue(section.locator('#secretKeyNewPassword'), PASSWORD);
    await setValue(section.locator('#secretKeyNewPasswordConfirm'), PASSWORD);
    await expectNoHorizontalOverflow(page.locator('.settings-dialog'));
    await section.locator('.secret-key-apply').click();
    await expect(section.getByRole('status')).toHaveText('保存方式を変更しました', { timeout: 15000 });
    await expect(section).toContainText('パスワードで暗号化して保存しています');
    expect(await storedKey(page, user.pubkey)).toMatch(/^ncryptsec1/);

    await page.reload();
    const dialog = unlockDialog(page);
    await expect(dialog).toBeVisible({ timeout: 15000 });
    await setValue(dialog.locator('#unlockInput'), PASSWORD);
    await dialog.locator('.unlock-btn').click();
    await expect(dialog).toBeHidden({ timeout: 15000 });
    await expect(account(page)).toBeVisible();

    section = await openSecretKeySettings(page);
    await section.getByRole('button', { name: '保護を外す' }).click();
    await setValue(section.locator('#secretKeyCurrentPassword'), 'wrong password');
    await section.locator('.secret-key-apply').click();
    await expect(section.getByRole('alert')).toHaveText('パスワードが違います', { timeout: 15000 });
    await setValue(section.locator('#secretKeyCurrentPassword'), PASSWORD);
    await section.locator('.secret-key-apply').click();
    await expect(section).toContainText('暗号化せずに保存しています', { timeout: 15000 });
    expect(await storedKey(page, user.pubkey)).toBe(user.nsec);
});

async function addVirtualAuthenticator(page: Page) {
    const client = await page.context().newCDPSession(page);
    await client.send('WebAuthn.enable');
    await client.send('WebAuthn.addVirtualAuthenticator', {
        options: {
            protocol: 'ctap2',
            transport: 'internal',
            hasResidentKey: true,
            hasUserVerification: true,
            isUserVerified: true,
            hasPrf: true,
            automaticPresenceSimulation: true,
        },
    });
}

test('a passkey unlocks an encrypted key after a reload until the protection is removed', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'The virtual authenticator is a Chromium DevTools feature.');
    await addVirtualAuthenticator(page);

    const user = createAccount();
    // WebAuthn needs a domain for the relying party id, not an IP address.
    await setup(page, 'localhost');
    await page.locator('.login-btn').click();
    await login(page, user.nsec, 'encrypted');
    await expect(account(page)).toBeVisible();

    let section = await openSecretKeySettings(page);
    await section.getByRole('button', { name: 'パスキーで解除できるようにする' }).click();
    await setValue(section.locator('#secretKeyCurrentPassword'), PASSWORD);
    await section.locator('.secret-key-apply').click();
    await expect(section).toContainText('パスキーでも解除できます', { timeout: 15000 });
    const record = await page.evaluate((key) => localStorage.getItem(key), `nostr-secret-key-passkey-${user.pubkey}`);
    expect(record).toBeTruthy();
    expect(record).not.toContain(user.nsec);
    expect(await storedKey(page, user.pubkey)).toMatch(/^ncryptsec1/);

    // After a reload the passkey is asked for without a click.
    await page.reload();
    await expect(account(page)).toBeVisible({ timeout: 15000 });
    await expect(unlockDialog(page)).toBeHidden();

    // Removing the protection also drops the passkey record.
    section = await openSecretKeySettings(page);
    await section.getByRole('button', { name: '保護を外す' }).click();
    await setValue(section.locator('#secretKeyCurrentPassword'), PASSWORD);
    await section.locator('.secret-key-apply').click();
    await expect(section).toContainText('暗号化せずに保存しています', { timeout: 15000 });
    expect(await page.evaluate((key) => localStorage.getItem(key), `nostr-secret-key-passkey-${user.pubkey}`)).toBeNull();
});

test('a key protected only by a passkey unlocks with it, or with the nsec, after a reload', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'The virtual authenticator is a Chromium DevTools feature.');
    await addVirtualAuthenticator(page);

    const user = createAccount();
    await setup(page, 'localhost');
    await page.locator('.login-btn').click();
    await login(page, user.nsec, 'passkey');
    await expect(account(page)).toBeVisible();
    expect(await storedKey(page, user.pubkey)).toBeNull();
    const record = await page.evaluate((key) => localStorage.getItem(key), `nostr-secret-key-passkey-${user.pubkey}`);
    expect(record).toBeTruthy();
    expect(record).not.toContain(user.nsec);
    const section = await openSecretKeySettings(page);
    await expect(section).toContainText('この端末にパスキーで保護して保存しています');
    await page.keyboard.press('Escape');

    // After a reload the passkey is asked for without a click.
    await page.reload();
    await expect(account(page)).toBeVisible({ timeout: 15000 });
    await expect(unlockDialog(page)).toBeHidden();

    // When this browser cannot use the passkey, the nsec signs in and the passkey stays.
    await page.addInitScript(() => {
        PublicKeyCredential.getClientCapabilities = async () => ({ 'extension:prf': false });
    });
    await page.reload();
    const dialog = unlockDialog(page);
    await expect(dialog).toBeVisible({ timeout: 15000 });
    await expectNoHorizontalOverflow(dialog);
    await expect(dialog).toContainText('このブラウザではパスキーを使えません');
    await expect(dialog.getByRole('button', { name: 'パスキーで解除' })).toBeHidden();
    await expect(dialog.locator('#unlockInput')).toHaveAttribute('autocomplete', 'off');
    await setValue(dialog.locator('#unlockInput'), user.nsec);
    await dialog.locator('.unlock-btn').click();
    await expect(dialog).toBeHidden({ timeout: 15000 });
    await expect(account(page)).toBeVisible();
    expect(await page.evaluate((key) => localStorage.getItem(key), `nostr-secret-key-passkey-${user.pubkey}`))
        .toBe(record);
    expect(await storedKey(page, user.pubkey)).toBeNull();
});

test('the unlock dialog switches to another saved account instead', async ({ page }) => {
    const plain = createAccount();
    const encrypted = createAccount();
    const unsaved = createAccount();
    await setup(page, undefined, [createProfile(plain, LONG_NAME)]);
    await page.locator('.login-btn').click();
    await login(page, plain.nsec, 'plain');
    for (const [user, storage] of [[encrypted, 'encrypted'], [unsaved, 'none']] as const) {
        await account(page).click();
        await page.locator('.add-account-btn').click();
        await login(page, user.nsec, storage);
    }

    // The unsaved account is active, so the reload asks for its key.
    await page.reload();
    let dialog = unlockDialog(page);
    await expect(dialog).toBeVisible({ timeout: 15000 });
    await expect(dialog.locator('#unlockInput')).toHaveAttribute('autocomplete', 'off');
    const others = dialog.getByRole('region', { name: 'ほかのアカウントでログイン' });
    await expect(others.getByRole('button')).toHaveCount(2);
    const longNameButton = others.getByRole('button').filter({ hasText: '寿限無' });
    await expect(longNameButton).toBeVisible({ timeout: 15000 });
    await expectNoHorizontalOverflow(dialog);
    await expectNoHorizontalOverflow(dialog.locator('.dialog-content'));
    const [buttonWidth, listWidth] = await Promise.all([
        longNameButton.evaluate(element => element.getBoundingClientRect().width),
        others.evaluate(element => element.getBoundingClientRect().width),
    ]);
    expect(buttonWidth).toBeLessThanOrEqual(listWidth);
    // The name is cut off with an ellipsis instead.
    await expect.poll(() => longNameButton.locator('.other-account-name')
        .evaluate(element => element.scrollWidth > element.clientWidth)).toBe(true);

    // Another locked account asks for its own password.
    await others.getByRole('button').filter({ hasText: '暗号化して保存' }).click();
    dialog = unlockDialog(page);
    await expect(dialog.locator('#unlockInput')).toHaveAttribute('autocomplete', 'current-password', { timeout: 15000 });

    // An account that needs nothing signs in directly.
    await dialog.getByRole('region', { name: 'ほかのアカウントでログイン' }).getByRole('button')
        .filter({ hasNotText: '暗号化して保存' }).filter({ hasNotText: '鍵を保存していません' }).click();
    await expect(unlockDialog(page)).toBeHidden({ timeout: 15000 });
    await expect(account(page)).toBeVisible({ timeout: 15000 });
    await expect.poll(() => page.evaluate(() => localStorage.getItem('nostr-active-account')))
        .toContain(plain.pubkey);
});
