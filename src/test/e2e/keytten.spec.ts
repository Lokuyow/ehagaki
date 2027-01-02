import { test, expect, type Locator, type Page } from "@playwright/test";
import { createServer, type Server } from "node:http";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { extname, join, normalize, resolve, sep } from "node:path";
import { finalizeEvent, generateSecretKey, getPublicKey, nip19, type EventTemplate } from "nostr-tools";
import { decrypt } from "nostr-tools/nip49";
import { build } from "vite";
import { cipherAs, routeNosskey, routeRelayWithSigner } from "./remoteSignerRoutes";

// The demo page in examples/keytten-demo, built as a client would build it.
// Generate disposable credentials per test and keep them out of traces and
// screenshots.
test.use({ trace: "off", screenshot: "off", video: "off" });

const PASSWORD = "correct horse battery";
const RELAY = "wss://relay.keytten.test/";
const PREFIX = "keytten-demo:";
const CONTENT_TYPES: Record<string, string> = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };

let outputDirectory = "";
let server: Server | undefined;
let origin = "";

test.beforeAll(async () => {
    test.setTimeout(120_000);
    outputDirectory = await mkdtemp(join(tmpdir(), "keytten-demo-"));
    await build({
        configFile: resolve("examples/keytten-demo/vite.config.ts"),
        logLevel: "silent",
        build: { outDir: outputDirectory, emptyOutDir: true },
    });
    server = createServer(async (request, response) => {
        const { pathname } = new URL(request.url ?? "/", "http://localhost");
        const filePath = normalize(join(outputDirectory, pathname === "/" ? "index.html" : pathname));
        try {
            if (!filePath.startsWith(outputDirectory + sep)) throw new Error("outside");
            const body = await readFile(filePath);
            response.writeHead(200, { "Content-Type": CONTENT_TYPES[extname(filePath)] ?? "application/octet-stream" }).end(body);
        } catch {
            response.writeHead(404).end();
        }
    });
    await new Promise<void>((done) => server!.listen(0, done));
    const address = server.address();
    // WebAuthn needs a domain for the relying party id, not an IP address.
    origin = `http://localhost:${typeof address === "object" && address ? address.port : 0}`;
});

test.afterAll(async () => {
    const running = server;
    if (running) {
        running.closeAllConnections();
        await new Promise<void>((done) => running.close(() => done()));
    }
    if (outputDirectory) await rm(outputDirectory, { recursive: true, force: true });
});

// The page asks these for the profile of the account that logs in. No test depends on them.
test.beforeEach(async ({ page }) => {
    await page.routeWebSocket(
        /^wss:\/\/(directory\.yabu\.me|purplepag\.es|indexer\.coracle\.social|user\.kindpag\.es|profiles\.nostr1\.com)\//,
        (socket) => socket.close(),
    );
});

function createAccount() {
    const key = generateSecretKey();
    return { key, nsec: nip19.nsecEncode(key), pubkey: getPublicKey(key) };
}

async function openPage(page: Page, query = "") {
    await page.goto(`${origin}/${query}`);
    await expect(page.locator("body[data-ready]")).toBeAttached({ timeout: 15_000 });
}

const dialogOf = (page: Page) => page.locator("[data-keytten] dialog");

/** keytten's own button, in the page's element. It is there while logged in, and to unlock a key. */
const accountButton = (page: Page) => page.locator("#account [data-keytten] button");

async function openDialog(page: Page): Promise<Locator> {
    await page.locator("#open").or(accountButton(page)).filter({ visible: true }).click();
    const dialog = dialogOf(page);
    await expect(dialog).toBeVisible();
    return dialog;
}

/** Sets a field through evaluate so credentials stay out of action diagnostics. */
async function setValue(input: Locator, value: string) {
    await input.evaluate((element, next) => {
        (element as HTMLInputElement).value = next;
        element.dispatchEvent(new Event("input", { bubbles: true }));
    }, value);
}

async function expectSignedIn(page: Page, pubkey: string, method: string) {
    await expect(page.locator("#status")).toHaveAttribute("data-pubkey", pubkey, { timeout: 15_000 });
    await expect(page.locator("#status")).toHaveAttribute("data-method", method);
    await expect(dialogOf(page)).toHaveCount(0);
    await page.locator("#event").evaluate((element) => { element.textContent = ""; });
    await page.locator("#sign").click();
    await expect(page.locator("#event")).toHaveText(/^[0-9a-f]{64}$/);
}

/** Encrypts to the account itself and back with the demo's button. */
async function expectEncrypts(page: Page) {
    await page.locator("#encrypt").click();
    await expect(page.locator("#result")).toHaveText(/^暗号化して、元に戻せました/, { timeout: 15_000 });
}

async function reload(page: Page, status: string) {
    await page.reload();
    await expect(page.locator(`body[data-ready="${status}"]`)).toBeAttached({ timeout: 15_000 });
}

/** The demo's saved names; a passkey record or ncryptsec shows as one too. */
const savedKeys = (page: Page) => page.evaluate((prefix) => Object.keys(localStorage).filter((key) => key.startsWith(prefix)), PREFIX);

async function logout(page: Page) {
    await page.locator("#logout").click();
    await expect(page.locator("#status")).toHaveAttribute("data-pubkey", "");
    expect(await savedKeys(page)).toEqual([]);
    await reload(page, "signed-out");
}

test("an nsec saved with a password unlocks after a reload @android-chrome", async ({ page }) => {
    const user = createAccount();
    await openPage(page);
    let dialog = await openDialog(page);
    await dialog.locator("[data-method=nsec]").click();
    await expect(dialog.locator("input[name=nsec]")).toBeFocused();
    await setValue(dialog.locator("input[name=nsec]"), user.nsec);
    await dialog.locator("input[value=encrypted]").check();
    await setValue(dialog.locator("input[name=new-password]"), PASSWORD);
    await setValue(dialog.locator("input[name=confirm-password]"), PASSWORD);
    await dialog.locator("button.primary").click();
    await expectSignedIn(page, user.pubkey, "nsec");
    expect(await page.evaluate((key) => localStorage.getItem(key), `${PREFIX}secret-key-${user.pubkey}`)).toMatch(/^ncryptsec1/);

    await reload(page, "locked");
    dialog = await openDialog(page);
    await expect(dialog.locator("input[name=password]")).toBeFocused();
    await setValue(dialog.locator("input[name=password]"), "wrong password");
    await dialog.locator("input[name=password]").press("Enter");
    await expect(dialog.getByRole("alert")).toHaveText("パスワードが違います", { timeout: 15_000 });
    // The next try can be typed at once.
    await expect(dialog.locator("input[name=password]")).toBeFocused();
    await setValue(dialog.locator("input[name=password]"), PASSWORD);
    await dialog.locator("input[name=password]").press("Enter");
    await expectSignedIn(page, user.pubkey, "nsec");
    await logout(page);
});

/** A passkey provider that says yes to every request. Chromium only. */
async function addPasskeys(page: Page): Promise<void> {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("WebAuthn.enable");
    await cdp.send("WebAuthn.addVirtualAuthenticator", {
        options: {
            protocol: "ctap2",
            transport: "internal",
            hasResidentKey: true,
            hasUserVerification: true,
            isUserVerified: true,
            hasPrf: true,
            automaticPresenceSimulation: true,
        },
    });
}

test("an nsec protected by a passkey unlocks with it after a reload", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "The virtual authenticator is a Chromium DevTools feature.");
    await addPasskeys(page);
    const user = createAccount();
    await openPage(page);
    let dialog = await openDialog(page);
    await dialog.locator("[data-method=nsec]").click();
    // The passkey is the first choice where the browser has one.
    await expect(dialog.locator("input[value=passkey]")).toBeChecked();
    await setValue(dialog.locator("input[name=nsec]"), user.nsec);
    await dialog.locator("button.primary").click();
    await expectSignedIn(page, user.pubkey, "nsec");
    expect(await savedKeys(page)).not.toContain(`${PREFIX}secret-key-${user.pubkey}`);

    await reload(page, "locked");
    dialog = await openDialog(page);
    await expect(dialog.locator("input[name=password]")).toHaveCount(0);
    await dialog.locator("button.primary").click();
    await expectSignedIn(page, user.pubkey, "nsec");
    await logout(page);
});

test("a password filled into the nsec field does not replace the key, typing does", async ({ page }) => {
    const user = createAccount();
    await openPage(page);
    const dialog = await openDialog(page);
    await dialog.locator("[data-method=nsec]").click();
    const nsec = dialog.locator("input[name=nsec]");
    await nsec.pressSequentially("nse");
    await expect(nsec).toHaveValue("nse");
    await nsec.press("Backspace");
    await expect(nsec).toHaveValue("ns");
    await setValue(nsec, PASSWORD);
    await expect(nsec).toHaveValue("ns");
    await setValue(nsec, user.nsec);
    await setValue(nsec, PASSWORD);
    await expect(nsec).toHaveValue(user.nsec);
    await nsec.press("ControlOrMeta+a");
    await nsec.pressSequentially("abc");
    await expect(nsec).toHaveValue("abc");
});

test("a key filled into every password field stays in the nsec field", async ({ page }) => {
    const user = createAccount();
    await openPage(page);
    const dialog = await openDialog(page);
    await dialog.locator("[data-method=nsec]").click();
    await dialog.locator("input[value=encrypted]").check();
    for (const name of ["nsec", "new-password", "confirm-password"]) await setValue(dialog.locator(`input[name=${name}]`), user.nsec);
    await expect(dialog.locator("input[name=nsec]")).toHaveValue(user.nsec);
    for (const name of ["new-password", "confirm-password"]) await expect(dialog.locator(`input[name=${name}]`)).toHaveValue("");
});

test("the buttons of the password fields show the passwords, not the key", async ({ page }) => {
    const user = createAccount();
    await openPage(page);
    const dialog = await openDialog(page);
    await dialog.locator("[data-method=nsec]").click();
    await dialog.locator("input[value=encrypted]").check();
    const input = (name: string) => dialog.locator(`input[name=${name}]`);
    await setValue(input("nsec"), user.nsec);
    for (const name of ["new-password", "confirm-password"]) await setValue(input(name), PASSWORD);

    await dialog.locator(".secret", { has: page.locator("input[name=new-password]") }).getByRole("button").click();
    for (const name of ["new-password", "confirm-password"]) await expect(input(name)).toHaveAttribute("type", "text");
    await expect(input("nsec")).toHaveAttribute("type", "password");
});

test("an nsec that is not saved ends with the page", async ({ page }) => {
    const user = createAccount();
    await openPage(page);
    const dialog = await openDialog(page);
    await dialog.locator("[data-method=nsec]").click();
    const nsec = dialog.locator("input[name=nsec]");
    await setValue(nsec, user.nsec);
    const show = dialog.getByRole("button", { name: "入力した秘密鍵を表示" });
    await show.click();
    await expect(nsec).toHaveAttribute("type", "text");
    await show.click();
    await expect(nsec).toHaveAttribute("type", "password");
    // A key is longer than the field; it must end before the button in it.
    await expect(nsec).toHaveCSS("padding-right", "48px");
    // A background as tall as the field would cover its border; the header's buttons have one.
    await show.hover();
    await expect(show).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    if (await page.evaluate(() => matchMedia("(hover: hover)").matches)) {
        const close = dialog.locator("header .icon-button").last();
        await close.hover();
        await expect(close).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    }
    await dialog.locator("input[value=none]").check();
    await dialog.locator("button.primary").click();
    await expectSignedIn(page, user.pubkey, "nsec");
    await reload(page, "signed-out");
});

test("an extension that appears late logs in, signs and comes back after a reload @android-chrome", async ({ page }) => {
    const user = createAccount();
    await page.exposeFunction("__keyttenSign", (template: EventTemplate) => finalizeEvent(template, user.key));
    await page.exposeFunction("__keyttenCipher", (method: string, pubkey: string, text: string) => cipherAs(user, method, pubkey, text));
    await page.addInitScript((pubkey) => {
        const { __keyttenSign: sign, __keyttenCipher: cipher } = window as unknown as {
            __keyttenSign(template: unknown): Promise<unknown>;
            __keyttenCipher(method: string, pubkey: string, text: string): Promise<string>;
        };
        setTimeout(() => {
            (window as unknown as { nostr: unknown }).nostr = {
                getPublicKey: async () => pubkey,
                signEvent: sign,
                nip44: {
                    encrypt: (peer: string, text: string) => cipher("nip44_encrypt", peer, text),
                    decrypt: (peer: string, text: string) => cipher("nip44_decrypt", peer, text),
                },
            };
        }, 500);
    }, user.pubkey);
    await openPage(page);
    const dialog = await openDialog(page);
    await dialog.locator("[data-method=nip07]").click();
    await expectSignedIn(page, user.pubkey, "nip07");
    await reload(page, "restored");
    await expectSignedIn(page, user.pubkey, "nip07");
    await expectEncrypts(page);
    await logout(page);
});

test("a signer that answers the QR code's URI logs in, signs and comes back after a reload @android-chrome", async ({ page }) => {
    test.setTimeout(90_000);
    const user = createAccount();
    const signer = await routeRelayWithSigner(page, user, RELAY);
    await openPage(page, `?relay=${encodeURIComponent(RELAY)}`);
    const dialog = await openDialog(page);
    await dialog.locator("[data-method=nip46]").click();
    await expect(dialog.getByRole("img")).toBeVisible({ timeout: 15_000 });
    const uri = await dialog.locator("a.primary").getAttribute("href");
    const { searchParams } = new URL(uri!);
    expect(searchParams.getAll("relay")).toEqual([RELAY]);
    expect(searchParams.get("perms")).toBe("get_public_key,sign_event:1");
    await signer.acceptNostrConnect(uri!);
    await expectSignedIn(page, user.pubkey, "nip46");
    expect(signer.methods).toContain("sign_event");
    const saved = await page.evaluate((key) => localStorage.getItem(key), `${PREFIX}nip46-session-${user.pubkey}`);
    expect(JSON.parse(saved!)).not.toHaveProperty("clientSecretKeyHex");

    await reload(page, "restored");
    await expectSignedIn(page, user.pubkey, "nip46");
    await expectEncrypts(page);
    expect(signer.methods).toEqual(expect.arrayContaining(["nip44_encrypt", "nip44_decrypt"]));
    await logout(page);
});

test("a bunker URL logs in, after the QR code was left", async ({ page }) => {
    test.setTimeout(90_000);
    const user = createAccount();
    const signer = await routeRelayWithSigner(page, user, RELAY);
    await openPage(page, `?relay=${encodeURIComponent(RELAY)}`);
    const dialog = await openDialog(page);
    await dialog.locator("[data-method=nip46]").click();
    await expect(dialog.locator("a.primary")).toBeVisible({ timeout: 15_000 });
    await dialog.locator("[data-way=bunker]").click();
    await expect(dialog.locator("input[name=bunker]")).toBeFocused();
    // To the QR code and back; the focus stays on what switches them.
    await dialog.locator("[data-way=code]").click();
    await expect(dialog.locator("[data-way=bunker]")).toBeFocused();
    await expect(dialog.getByRole("img")).toBeVisible({ timeout: 15_000 });
    await dialog.locator("[data-way=bunker]").click();
    await setValue(dialog.locator("input[name=bunker]"), signer.bunkerUrl);
    await dialog.locator("button.primary").click();
    await expectSignedIn(page, user.pubkey, "nip46");
    await logout(page);
});

test("a signer app's approval page opens only on a press, and the login goes on after it @android-chrome", async ({ page, context }) => {
    test.setTimeout(90_000);
    const user = createAccount();
    const signer = await routeRelayWithSigner(page, user, RELAY);
    const approve = signer.needApproval("connect", "https://signer.example/approve?token=secret-token");
    await context.route("https://signer.example/**", (route) => route.fulfill({
        contentType: "text/html", body: "<title>Approve</title><script>document.title = opener ? 'opener' : 'no opener'</script>",
    }));
    await openPage(page, `?relay=${encodeURIComponent(RELAY)}`);
    const dialog = await openDialog(page);
    await dialog.locator("[data-method=nip46]").click();
    await dialog.locator("[data-way=bunker]").click();
    await setValue(dialog.locator("input[name=bunker]"), signer.bunkerUrl);
    await dialog.locator("button.primary").click();

    await expect(page.locator("[data-host]")).toHaveText("signer.example", { timeout: 15_000 });
    expect(context.pages()).toHaveLength(1);
    const [approvalPage] = await Promise.all([context.waitForEvent("page"), page.locator("[data-approve]").click()]);
    await expect(approvalPage).toHaveURL("https://signer.example/approve?token=secret-token");
    await expect(approvalPage).toHaveTitle("no opener");
    await approvalPage.close();

    approve();
    await expect(page.locator("[data-approve]")).toHaveCount(0);
    await expectSignedIn(page, user.pubkey, "nip46");
    await logout(page);
});

test("Nosskey asks above the login dialog, and again to sign after a reload @android-chrome", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Nosskey needs WebAuthn in the page.");
    const user = createAccount();
    const nosskey = await routeNosskey(page, user, origin);
    await openPage(page);
    const approval = page.locator("[data-keytten] dialog", { has: page.locator(".frame") });
    const frame = approval.frameLocator("iframe");
    const login = page.locator("[data-keytten] dialog", { has: page.locator("[data-method]") });
    await page.locator("#open").click();
    expect(nosskey.frames).toBe(0);

    await login.locator("[data-method=nosskey]").click();
    await frame.locator("#decline").click();
    await expect(login.getByRole("alert")).toHaveText("Nosskey で拒否されました");
    await expect(approval).toBeHidden();

    // Dismissing the request leaves the login dialog as it was.
    await login.locator("[data-method=nosskey]").click();
    await expect(approval).toBeVisible();
    await approval.locator("button").click();
    await expect(approval).toBeHidden();
    await expect(login.locator("[data-method=nosskey]")).toBeEnabled();
    await expect(login.getByRole("alert")).toHaveText("");

    await login.locator("[data-method=nosskey]").click();
    await frame.locator("#approve").click();
    await expect(page.locator("#status")).toHaveAttribute("data-method", "nosskey");
    await expect(login).toHaveCount(0);
    await expect(approval).toBeHidden();

    await reload(page, "restored");
    const before = nosskey.frames;
    for (let count = 0; count < 2; count++) {
        await page.locator("#event").evaluate((element) => { element.textContent = ""; });
        await page.locator("#sign").click();
        await frame.locator("#approve").click();
        await expect(page.locator("#event")).toHaveText(/^[0-9a-f]{64}$/);
        await expect(approval).toBeHidden();
    }
    // Encrypting and opening again each ask.
    await page.locator("#encrypt").click();
    await frame.locator("#approve").click();
    await expect(page.locator("#result")).toHaveText("暗号化しました。元に戻しています…");
    await frame.locator("#approve").click();
    await expect(page.locator("#result")).toHaveText(/^暗号化して、元に戻せました/);
    await expect(approval).toBeHidden();
    // The frame stays where it is between requests.
    expect(nosskey.frames).toBe(before + 1);
    await logout(page);
});

for (const when of ["before the page", "after the page"]) {
    test(`window.nostr logs in with an extension that comes ${when} @android-chrome`, async ({ page }) => {
        const user = createAccount();
        await page.exposeFunction("__keyttenSign", (template: EventTemplate) => finalizeEvent(template, user.key));
        await page.addInitScript(({ pubkey, delay }) => {
            const page = window as unknown as { nostr: unknown; __keyttenSign(template: unknown): Promise<unknown> };
            const inject = () => { page.nostr = { getPublicKey: async () => pubkey, signEvent: page.__keyttenSign, isExtension: true }; };
            if (delay) setTimeout(inject, delay);
            else inject();
        }, { pubkey: user.pubkey, delay: when === "after the page" ? 800 : 0 });
        await openPage(page, "?window-nostr");

        type Nostr = { getPublicKey(): Promise<string>; signEvent(event: unknown): Promise<{ pubkey: string; content: string }> };
        const call = page.evaluate(async () => {
            const { nostr } = window as unknown as { nostr: Nostr };
            const pubkey = await nostr.getPublicKey();
            const event = await nostr.signEvent({ kind: 1, content: "from the page", tags: [], created_at: 1_700_000_000 });
            return { pubkey, signer: event.pubkey, content: event.content };
        });
        await dialogOf(page).locator("[data-method=nip07]").click();
        expect(await call).toEqual({ pubkey: user.pubkey, signer: user.pubkey, content: "from the page" });
        await expectSignedIn(page, user.pubkey, "nip07");
        expect(await page.evaluate(() => "isExtension" in (window as unknown as { nostr: object }).nostr)).toBe(false);

        await reload(page, "restored");
        expect(await page.evaluate(() => (window as unknown as { nostr: Nostr }).nostr.getPublicKey())).toBe(user.pubkey);
        await expect(dialogOf(page)).toHaveCount(0);
        await logout(page);
    });
}

async function loginWithPassword(page: Page, dialog: Locator, nsec: string) {
    await dialog.locator("[data-method=nsec]").click();
    await setValue(dialog.locator("input[name=nsec]"), nsec);
    await dialog.locator("input[value=encrypted]").check();
    await setValue(dialog.locator("input[name=new-password]"), PASSWORD);
    await setValue(dialog.locator("input[name=confirm-password]"), PASSWORD);
    await dialog.locator("button.primary").click();
}

test("the account screen adds an account, switches back and logs out one by one @android-chrome", async ({ page }) => {
    const [first, second] = [createAccount(), createAccount()];
    await openPage(page, "?name=Kitten&picture=https://picture.keytten.test/missing.png");
    const dialog = await openDialog(page);
    await loginWithPassword(page, dialog, first.nsec);
    await expectSignedIn(page, first.pubkey, "nsec");

    // Leaving the login with another account keeps this one.
    await accountButton(page).click();
    await expect(dialog).toContainText("Kitten");
    // The picture could not be loaded.
    await expect(dialog.locator("img")).toHaveCount(0);
    await dialog.locator("[data-switch]").click();
    await expect(dialog.locator("[data-method=nsec]")).toBeVisible();
    await expect(dialog).not.toContainText("この端末から秘密鍵が消えます");
    // Back to the account, and to the same list again.
    await dialog.getByRole("button", { name: "戻る" }).click();
    await expect(dialog.locator("[data-switch]")).toBeFocused();
    await dialog.locator("[data-switch]").click();
    await expect(dialog.locator("[data-method=nsec]")).toBeVisible();
    await dialog.locator("header button").last().click();
    await expectSignedIn(page, first.pubkey, "nsec");

    await accountButton(page).click();
    await dialog.locator("[data-switch]").click();
    await loginWithPassword(page, dialog, second.nsec);
    await expectSignedIn(page, second.pubkey, "nsec");
    expect((await savedKeys(page)).filter((key) => key.includes(first.pubkey))).not.toEqual([]);

    // Back to the first one, with its password.
    await accountButton(page).click();
    await dialog.locator(`[data-account="${first.pubkey}"]`).click();
    await setValue(dialog.locator("input[name=password]"), PASSWORD);
    await dialog.locator("button.primary").click();
    await expectSignedIn(page, first.pubkey, "nsec");
    await expectEncrypts(page);

    // The other one goes alone.
    await accountButton(page).click();
    await dialog.locator(`[data-remove="${second.pubkey}"]`).click();
    await dialog.locator("[data-logout]").click();
    await expect(dialog.locator("[data-account]")).toHaveCount(0);
    await expect(dialog.locator("[data-switch]")).toBeFocused();
    expect((await savedKeys(page)).filter((key) => key.includes(second.pubkey))).toEqual([]);
    expect((await savedKeys(page)).filter((key) => key.includes(first.pubkey))).not.toEqual([]);
    await page.keyboard.press("Escape");
    await expectSignedIn(page, first.pubkey, "nsec");

    // A logout asks first, because the key goes with it.
    await accountButton(page).click();
    await dialog.locator("[data-logout]").click();
    await expect(dialog.locator(".link")).toBeFocused();
    await dialog.locator(".link").click();
    await expect(dialog.locator("[data-switch]")).toBeVisible();
    await dialog.locator("[data-logout]").click();
    await dialog.locator("[data-logout]").click();
    await expect(dialog).toHaveCount(0);
    await expect(page.locator("#status")).toHaveAttribute("data-pubkey", "");
    expect(await savedKeys(page)).toEqual([]);
    await reload(page, "signed-out");
});

test("the corner button opens the account, survives a reload and leaves with the logout @android-chrome", async ({ page }) => {
    const user = createAccount();
    await openPage(page, "?button&show=icon&name=Kitten");
    const button = page.locator("[data-keytten] button[data-position]");
    await expect(button).toHaveCount(0);
    const dialog = await openDialog(page);
    await loginWithPassword(page, dialog, user.nsec);
    await expectSignedIn(page, user.pubkey, "nsec");
    await expect(button).toHaveAccessibleName("アカウント: Kitten");
    const { width, height } = page.viewportSize()!;
    const box = (await button.boundingBox())!;
    expect(box).toMatchObject({ width: 44, height: 44 });
    expect(height - box.y - box.height).toBeCloseTo(16, 0);
    // A scrollbar may take some of the width.
    expect(width - box.x - box.width).toBeGreaterThanOrEqual(15);

    await button.focus();
    await page.keyboard.press("Enter");
    await expect(dialog.locator("[data-switch]")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(button).toBeFocused();

    await reload(page, "locked");
    await expect(button).toHaveAccessibleName("ロック解除: Kitten");
    await button.click();
    await setValue(dialog.locator("input[name=password]"), PASSWORD);
    await dialog.locator("button.primary").click();
    await expectSignedIn(page, user.pubkey, "nsec");
    await expect(button).toHaveAccessibleName("アカウント: Kitten");

    await button.click();
    await dialog.locator("[data-logout]").click();
    await dialog.locator(".danger[data-logout]").click();
    await expect(dialog).toHaveCount(0);
    await expect(button).toHaveCount(0);
    expect(await savedKeys(page)).toEqual([]);
    await reload(page, "signed-out");
    await expect(button).toHaveCount(0);
});

test("the corner button goes where the page puts it", async ({ page }) => {
    const user = createAccount();
    await openPage(page, "?button=top-left");
    await page.addStyleTag({ content: ":root { --keytten-button-offset: 40px } button { display: none !important }" });
    await page.locator("#open").evaluate((element) => (element as HTMLElement).click());
    const dialog = dialogOf(page);
    await dialog.locator("[data-method=nsec]").click();
    await setValue(dialog.locator("input[name=nsec]"), user.nsec);
    await dialog.locator("input[value=none]").check();
    await dialog.locator("button.primary").click();
    const button = page.locator("[data-keytten] button[data-position]");
    await expect(button).toBeVisible();
    expect(await button.boundingBox()).toMatchObject({ x: 40, y: 40 });
});

test("a new account is made, saved with a password and unlocks after a reload @android-chrome", async ({ page }) => {
    await openPage(page);
    const dialog = await openDialog(page);
    await dialog.locator("[data-create]").click();
    // Nobody has seen or copied the key yet, so going back does not ask.
    await dialog.locator("header button").first().click();
    await dialog.locator("[data-create]").click();
    // Closing asks first, because the key is nowhere else yet.
    await page.keyboard.press("Escape");
    await expect(dialog.locator("[data-discard]")).toBeVisible();
    await dialog.locator(".link:visible").click();
    const keyHeights = async () => {
        const heights: (number | undefined)[] = [];
        for (const width of [320, 1000]) {
            await page.setViewportSize({ width, height: 800 });
            heights.push((await dialog.locator("[data-new-key]").boundingBox())?.height);
        }
        return heights;
    };
    const hiddenHeights = await keyHeights();
    await expect(dialog.locator("input[name=noted]")).toBeDisabled();
    await dialog.locator("[data-show-key]").click();
    const nsec = (await dialog.locator("[data-new-key] code").textContent()) ?? "";
    // Showing the key moves nothing.
    expect(await keyHeights()).toEqual(hiddenHeights);
    const decoded = nip19.decode(nsec);
    if (decoded.type !== "nsec") throw new Error("not an nsec");
    await expect(dialog.locator("[data-next]")).toBeDisabled();
    await dialog.locator("input[name=noted]").check();
    await dialog.locator("[data-next]").click();
    await dialog.locator("input[value=encrypted]").check();
    await setValue(dialog.locator("input[name=new-password]"), PASSWORD);
    await setValue(dialog.locator("input[name=confirm-password]"), PASSWORD);
    await dialog.getByRole("button", { name: "アカウントを作る" }).click();
    // Pressing "Publish" would reach real relays.
    await expect(dialog.locator("[data-publish]")).toBeVisible();
    await dialog.locator("[data-skip-publish]").click();
    // Before `expectSignedIn` presses a button, which clears the message.
    await expect(page.locator("#result")).toHaveText("アカウントを作りました");
    await expectSignedIn(page, getPublicKey(decoded.data), "nsec");

    await reload(page, "locked");
    await openDialog(page);
    await setValue(dialog.locator("input[name=password]"), PASSWORD);
    await dialog.locator("button.primary").click();
    await expectSignedIn(page, getPublicKey(decoded.data), "nsec");
});

test("a locked key can be removed without its password", async ({ page }) => {
    const user = createAccount();
    await openPage(page);
    await loginWithPassword(page, await openDialog(page), user.nsec);
    await expectSignedIn(page, user.pubkey, "nsec");
    await reload(page, "locked");

    const dialog = await openDialog(page);
    await dialog.locator("[data-logout]").click();
    await dialog.locator(".link").click();
    await expect(dialog.locator("input[name=password]")).toBeFocused();
    await dialog.locator("[data-logout]").click();
    await dialog.locator("[data-logout]").click();
    await expect(dialog).toHaveCount(0);
    expect(await savedKeys(page)).toEqual([]);
    await reload(page, "signed-out");
});

test("the keyboard can use the account screen, which gives the focus back", async ({ page }) => {
    const user = createAccount();
    await openPage(page);
    let dialog = await openDialog(page);
    await dialog.locator("[data-method=nsec]").click();
    await setValue(dialog.locator("input[name=nsec]"), user.nsec);
    await dialog.locator("input[value=none]").check();
    await dialog.locator("button.primary").click();
    await expectSignedIn(page, user.pubkey, "nsec");

    await accountButton(page).focus();
    await page.keyboard.press("Enter");
    dialog = dialogOf(page);
    // Leaving the logout's question goes back to where it was asked.
    await dialog.locator("[data-logout]").focus();
    await page.keyboard.press("Enter");
    await expect(dialog.locator(".link")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(dialog.locator("[data-logout]")).toBeFocused();
    await dialog.locator("[data-switch]").focus();
    await page.keyboard.press("Enter");
    await expect(dialog.locator("[data-method=nsec]")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(accountButton(page)).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(dialog.locator("[data-switch]")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(accountButton(page)).toBeFocused();
});

test("the keyboard can use and leave the dialog, which gives the focus back", async ({ page }) => {
    await openPage(page);
    await page.locator("#open").focus();
    await page.keyboard.press("Enter");
    const dialog = dialogOf(page);
    const nsec = dialog.locator("[data-method=nsec]");
    await expect(nsec).toBeVisible();
    await nsec.focus();
    await page.keyboard.press("Enter");
    await expect(dialog.locator("input[name=nsec]")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(page.locator("#result")).toHaveText("ログインをやめました");
    await expect(page.locator("#open")).toBeFocused();
});

for (const width of [280, 320, 360]) {
    test(`the dialog fits a page ${width}px wide`, async ({ page }) => {
        await page.setViewportSize({ width, height: 560 });
        await openPage(page, `?plain&name=${"A long name ".repeat(10)}`);
        const dialog = await openDialog(page);
        const expectFits = async () => {
            const box = await dialog.evaluate((element) => {
                const { left, right, top, bottom } = element.getBoundingClientRect();
                return { left, right, top, bottom, overflow: element.scrollWidth - element.clientWidth };
            });
            expect(box.overflow).toBeLessThanOrEqual(0);
            expect(box.left).toBeGreaterThanOrEqual(0);
            expect(box.right).toBeLessThanOrEqual(width);
            expect(box.top).toBeGreaterThanOrEqual(0);
            expect(box.bottom).toBeLessThanOrEqual(560);
        };
        await expect(dialog.locator("[data-method=nsec]")).toBeVisible();
        await expectFits();
        await dialog.locator("[data-method=nsec]").click();
        await dialog.locator("input[value=encrypted]").check();
        await expectFits();
        await dialog.locator("header button").first().click();
        await dialog.locator("[data-method=nip46]").click();
        await expectFits();
        await dialog.locator("[data-way=bunker]").click();
        await expectFits();
        await dialog.locator("header button").first().click();
        await dialog.locator("[data-method=nsec]").click();
        await dialog.locator("input[value=encrypted]").check();
        // The last control can still be reached by scrolling inside the dialog.
        await dialog.locator("button.primary").scrollIntoViewIfNeeded();
        await expect(dialog.locator("button.primary")).toBeInViewport();

        await setValue(dialog.locator("input[name=nsec]"), createAccount().nsec);
        await dialog.locator("input[value=none]").check();
        await dialog.locator("button.primary").click();
        await expect(dialog).toHaveCount(0);
        await accountButton(page).click();
        await expect(dialog).toContainText("A long name");
        await expectFits();
        await dialog.locator("[data-logout]").click();
        await expectFits();
    });
}

test("a key protected by a passkey is written out, and the ncryptsec logs in", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "The virtual authenticator is a Chromium DevTools feature.");
    await addPasskeys(page);
    const user = createAccount();
    await openPage(page);
    const dialog = await openDialog(page);
    await dialog.locator("[data-method=nsec]").click();
    await setValue(dialog.locator("input[name=nsec]"), user.nsec);
    await dialog.locator("button.primary").click();
    await expectSignedIn(page, user.pubkey, "nsec");
    const before = await savedKeys(page);

    await accountButton(page).click();
    await dialog.locator("[data-export]").click();
    await dialog.locator("input[value=ncryptsec]").check();
    for (const name of ["new-password", "confirm-password"]) await setValue(dialog.locator(`input[name=${name}]`), PASSWORD);
    await dialog.locator("button.primary").click();
    const exported = dialog.locator("[data-exported-key]");
    await expect(exported).toBeVisible({ timeout: 15_000 });
    await expect(exported.locator("code")).toHaveCount(0);
    // Showing it moves nothing, and nothing sticks out of the dialog.
    const height = (await exported.boundingBox())?.height;
    await exported.locator("[data-show-key]").click();
    const ncryptsec = (await exported.locator("code").textContent()) ?? "";
    expect((await exported.boundingBox())?.height).toBe(height);
    expect(await dialog.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    // Compared here, so that a failure does not print the key.
    expect(nip19.nsecEncode(decrypt(ncryptsec, PASSWORD)) === user.nsec).toBe(true);

    await dialog.locator("[data-export-done]").click();
    await expect(dialog.locator("[data-export]")).toBeFocused();

    await dialog.locator("[data-export]").click();
    await expect(dialog.locator("input[value=nsec]")).toBeChecked();
    await expect(dialog.locator("input[type=password]")).toHaveCount(0);
    await dialog.locator("button.primary").click();
    const nsec = dialog.locator("[data-exported-key=nsec]");
    await expect(nsec).toBeVisible();
    await expect(nsec.locator("code")).toHaveCount(0);
    await nsec.locator("[data-show-key]").click();
    expect((await nsec.locator("code").textContent()) === user.nsec).toBe(true);
    await dialog.locator("[data-export-done]").click();
    await expect(nsec).toHaveCount(0);
    expect(await savedKeys(page)).toEqual(before);

    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await logout(page);
    await openDialog(page);
    await dialog.locator("[data-method=nsec]").click();
    await setValue(dialog.locator("input[name=nsec]"), ncryptsec);
    await setValue(dialog.locator("input[name=password]"), PASSWORD);
    await dialog.locator("button.primary").click();
    await expectSignedIn(page, user.pubkey, "nsec");
    const kept = await page.evaluate((key) => localStorage.getItem(key), `${PREFIX}secret-key-${user.pubkey}`);
    expect(kept === ncryptsec).toBe(true);
    await reload(page, "locked");
    await openDialog(page);
    await setValue(dialog.locator("input[name=password]"), PASSWORD);
    await dialog.locator("button.primary").click();
    await expectSignedIn(page, user.pubkey, "nsec");
});

test("a saved key moves from a password to a passkey, and then is not saved", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "The virtual authenticator is a Chromium DevTools feature.");
    await addPasskeys(page);
    const user = createAccount();
    await openPage(page);
    const dialog = await openDialog(page);
    await loginWithPassword(page, dialog, user.nsec);
    await expectSignedIn(page, user.pubkey, "nsec");
    const change = async (mode: string) => {
        await page.locator("#account").click();
        await dialog.locator("[data-change-storage]").click();
        await dialog.locator(`input[name=storage][value=${mode}]`).check();
        expect(await dialog.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    };

    await change("passkey");
    await setValue(dialog.locator("input[name=password]"), `${PASSWORD}?`);
    await dialog.locator("button.primary").click();
    await expect(dialog.locator("#error")).not.toBeEmpty({ timeout: 15_000 });
    expect(await savedKeys(page)).toContain(`${PREFIX}secret-key-${user.pubkey}`);
    await setValue(dialog.locator("input[name=password]"), PASSWORD);
    await dialog.locator("button.primary").click();
    await expect(dialog.locator("[data-change-storage]")).toBeFocused({ timeout: 15_000 });
    expect(await savedKeys(page)).not.toContain(`${PREFIX}secret-key-${user.pubkey}`);
    await page.keyboard.press("Escape");
    await expectSignedIn(page, user.pubkey, "nsec");

    await reload(page, "locked");
    await openDialog(page);
    await dialog.locator("button.primary").click();
    await expectSignedIn(page, user.pubkey, "nsec");

    await change("none");
    await dialog.locator("button.primary").click();
    await expect(dialog.locator("[data-change-storage]")).toBeFocused();
    await expect(dialog.locator("[data-export]")).toHaveCount(0);
    expect((await savedKeys(page)).filter((key) => key.includes(user.pubkey))).toEqual([]);
    await page.keyboard.press("Escape");
    await expectSignedIn(page, user.pubkey, "nsec");
    await reload(page, "signed-out");
});
