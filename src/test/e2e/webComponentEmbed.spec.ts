import { createWebpFixture } from '../webpFixture';
import { test, expect } from "@playwright/test";
import { createServer, type Server } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import { extname, join, normalize, relative } from "node:path";
import { finalizeEvent, generateSecretKey, getPublicKey, nip19 } from "nostr-tools";
import { WebSocketServer, type WebSocket } from "ws";
import { ensureWebComponentE2EOutput } from "../../../scripts/ensureWebComponentE2EOutput.mjs";
import { createGifFixture } from "../gifFixture";

declare global {
    interface Window {
        __componentOrigin: string;
        __webComponentRelayInterception?: {
            installedBeforeImport: boolean;
            importStartedAfterInstall: boolean;
            originalUrls: string[];
            mappedUrls: string[];
        };
    }
}

let componentServer: Server;
let hostServer: Server;
let componentOrigin = "";
let hostOrigin = "";
let relayServer: WebSocketServer;
let relayOrigin = "";
let relayConnectionCount = 0;
let relayPublishedEvents: Array<{ event: Record<string, unknown> }> = [];
let reactionFixtureEvents: ReturnType<typeof finalizeEvent>[] = [];
let reactionUploadedImage: Buffer = Buffer.alloc(0);
let reactionUploadedMimeType = 'image/png';
let relayEventsPaused = false;
let pendingEventAcks: Array<() => void> = [];
let relayRequestsPaused = false;
let pendingRelayResponses: Array<() => void> = [];
let failPostComponentLoad = false;
let postComponentFaultRequestCount = 0;
const componentRequests = new Set<string>();
const hostRequests = new Set<string>();
const componentStoragePrefix = "ehagaki.web-component.v1:";
const testPubkeyHex = "11".repeat(32);

async function expectQualityOptionsOnOneLine(
    group: import("@playwright/test").Locator,
    expectedLabels: string[],
) {
    const radios = group.getByRole("radio");
    await expect(radios).toHaveCount(4);
    const geometry = await radios.evaluateAll((elements) => elements.map((element) => {
        const radio = element as HTMLElement;
        const rect = radio.getBoundingClientRect();
        const cssPixel = (value: number) => Math.round(value * 1_000) / 1_000;
        return {
            label: radio.getAttribute("aria-label"),
            top: rect.top,
            width: cssPixel(rect.width),
            height: cssPixel(rect.height),
            whiteSpace: getComputedStyle(radio).whiteSpace,
        };
    }));
    expect(geometry.map((radio) => radio.label)).toEqual(expectedLabels);
    expect(Math.max(...geometry.map((radio) => radio.top)) - Math.min(...geometry.map((radio) => radio.top))).toBeLessThanOrEqual(1);
    for (const radio of geometry) {
        expect(radio.width).toBeGreaterThanOrEqual(44);
        expect(radio.height).toBeGreaterThanOrEqual(44);
        expect(radio.whiteSpace).toBe("nowrap");
    }
}

async function expectPopoverPaddingBalanced(popover: import("@playwright/test").Locator) {
    const geometry = await popover.evaluate((element) => {
        const style = getComputedStyle(element);
        const radios = Array.from(element.querySelectorAll<HTMLElement>('button[role="radio"]'));
        const rect = element.getBoundingClientRect();
        const borderLeft = Number.parseFloat(style.borderLeftWidth);
        const borderRight = Number.parseFloat(style.borderRightWidth);
        const leftInnerEdge = rect.left + borderLeft + Number.parseFloat(style.paddingLeft);
        const rightInnerEdge = rect.right - borderRight - Number.parseFloat(style.paddingRight);
        return {
            leftGap: radios[0]!.getBoundingClientRect().left - leftInnerEdge,
            rightGap: rightInnerEdge - radios[radios.length - 1]!.getBoundingClientRect().right,
        };
    });
    expect(geometry.leftGap).toBeGreaterThanOrEqual(-1);
    expect(geometry.rightGap).toBeGreaterThanOrEqual(-1);
    expect(Math.abs(geometry.leftGap - geometry.rightGap)).toBeLessThanOrEqual(3);
    expect(geometry.rightGap).toBeLessThanOrEqual(8);
}

const sentinels = {
    locale: "host-locale",
    themeMode: "host-theme",
    darkMode: "host-dark",
    firstVisit: "host-first-visit",
    "nostr-accounts": "host-accounts",
    "nostr-active-account": "host-active",
    "__nostrlogin_accounts": "host-legacy-accounts",
    "__nostrlogin_nip46": "host-legacy-session",
    "nl-dark-mode": "host-legacy-theme",
};

function listen(server: Server): Promise<number> {
    return new Promise((resolve) => {
        server.listen(0, "127.0.0.1", () => {
            const address = server.address();
            resolve(typeof address === "object" && address ? address.port : 0);
        });
    });
}

function close(server: Server): Promise<void> {
    return new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
}

function listenWebSocketServer(server: WebSocketServer): Promise<number> {
    return new Promise((resolve, reject) => {
        const onError = (error: Error) => {
            server.off("listening", onListening);
            reject(error);
        };
        const onListening = () => {
            server.off("error", onError);
            const address = server.address();
            resolve(typeof address === "object" && address ? address.port : 0);
        };
        server.once("error", onError);
        server.once("listening", onListening);
    });
}

function closeWebSocketServer(server: WebSocketServer): Promise<void> {
    for (const client of server.clients) {
        client.terminate();
    }
    return new Promise((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
    });
}

function contentTypeFor(filePath: string): string {
    switch (extname(filePath)) {
        case ".js": return "text/javascript";
        case ".wasm": return "application/wasm";
        case ".svg": return "image/svg+xml";
        default: return "application/octet-stream";
    }
}

async function findPostComponentChunks(directory: string): Promise<Set<string>> {
    const entries = await readdir(directory, { withFileTypes: true });
    const paths = await Promise.all(entries.map(async (entry) => {
        const filePath = join(directory, entry.name);
        if (entry.isDirectory()) return findPostComponentChunks(filePath);
        return /^PostComponent-[^/\\]+\.js$/.test(entry.name)
            ? new Set([`/${relative(join(process.cwd(), "dist-web-component"), filePath).replaceAll("\\", "/")}`])
            : new Set<string>();
    }));
    return new Set(paths.flatMap((pathsForEntry) => [...pathsForEntry]));
}

test.beforeAll(async () => {
    test.setTimeout(180_000);
    await ensureWebComponentE2EOutput();
    relayServer = new WebSocketServer({ host: "127.0.0.1", port: 0 });
    relayServer.on("connection", (socket: WebSocket) => {
        relayConnectionCount += 1;
        socket.on("message", (rawMessage) => {
            try {
                const message = JSON.parse(rawMessage.toString()) as unknown[];
                if (message[0] === "REQ" && typeof message[1] === "string") {
                    const filters = message.slice(2) as { ids?: string[]; kinds?: number[]; authors?: string[] }[];
                    for (const event of reactionFixtureEvents) {
                        if (filters.some(filter => filter.ids?.includes(event.id)
                            || (filter.kinds?.includes(0) && event.kind === 0 && filter.authors?.includes(event.pubkey)))) {
                            socket.send(JSON.stringify(['EVENT', message[1], event]));
                        }
                    }
                    const sendEose = () => {
                        try {
                            socket.send(JSON.stringify(["EOSE", message[1]]));
                        } catch {
                            // A disconnected test client no longer needs its EOSE.
                        }
                    };
                    if (relayRequestsPaused) pendingRelayResponses.push(sendEose);
                    else sendEose();
                }
                if (
                    message[0] === "EVENT"
                    && typeof message[1] === "object"
                    && message[1] !== null
                    && !Array.isArray(message[1])
                ) {
                    const event = message[1] as Record<string, unknown>;
                    relayPublishedEvents.push({ event });
                    const acknowledge = () => socket.send(JSON.stringify([
                        "OK", typeof event.id === "string" ? event.id : "", true, "accepted",
                    ]));
                    if (relayEventsPaused) pendingEventAcks.push(acknowledge);
                    else acknowledge();
                }
            } catch {
                // The relay only needs to accept the browser connection for this proof.
            }
        });
    });
    const relayPort = await listenWebSocketServer(relayServer);
    relayOrigin = `ws://127.0.0.1:${relayPort}`;
    const postComponentChunkPaths = await findPostComponentChunks(join(process.cwd(), "dist-web-component"));
    if (postComponentChunkPaths.size === 0) {
        throw new Error("The Web Component build did not emit a PostComponent chunk.");
    }
    componentServer = createServer(async (request, response) => {
        const pathname = new URL(request.url ?? "/", componentOrigin).pathname;
        componentRequests.add(pathname);
        const relativePath = pathname === "/" ? "ehagaki-composer.js" : pathname.slice(1);
        const filePath = normalize(join(process.cwd(), "dist-web-component", relativePath));
        if (!filePath.startsWith(normalize(join(process.cwd(), "dist-web-component")))) {
            response.writeHead(400).end();
            return;
        }
        if (failPostComponentLoad && postComponentChunkPaths.has(pathname)) {
            postComponentFaultRequestCount += 1;
            response.writeHead(503).end();
            return;
        }
        try {
            const body = await readFile(filePath);
            response.writeHead(200, {
                "Access-Control-Allow-Origin": "*",
                "Content-Type": contentTypeFor(filePath),
            });
            response.end(body);
        } catch {
            response.writeHead(404).end();
        }
    });
    const componentPort = await listen(componentServer);
    componentOrigin = `http://127.0.0.1:${componentPort}`;

    hostServer = createServer(async (request, response) => {
        const pathname = new URL(request.url ?? "/", hostOrigin).pathname;
        hostRequests.add(pathname);
        if (pathname === '/reaction-upload') {
            const chunks: Buffer[] = [];
            for await (const chunk of request) chunks.push(Buffer.from(chunk));
            const body = Buffer.concat(chunks);
            const boundary = request.headers['content-type']?.match(/boundary="?([^";]+)"?/)?.[1];
            const start = body.indexOf('\r\n\r\n') + 4;
            const end = boundary ? body.indexOf(`\r\n--${boundary}`, start) : -1;
            if (start < 4 || end <= start) { response.writeHead(400).end(); return; }
            reactionUploadedImage = body.subarray(start, end);
            reactionUploadedMimeType = reactionUploadedImage.subarray(0, 3).toString() === 'GIF' ? 'image/gif' : reactionUploadedImage.subarray(0, 4).toString() === 'RIFF' ? 'image/webp' : 'image/png';
            response.writeHead(200, { 'Content-Type': 'application/json' });
            response.end(JSON.stringify({ status: 'success', nip94_event: {
                tags: [['url', `${hostOrigin}/reaction-uploaded.${reactionUploadedMimeType === 'image/gif' ? 'gif' : reactionUploadedMimeType === 'image/webp' ? 'webp' : 'png'}`], ['m', reactionUploadedMimeType]],
            } }));
            return;
        }
        if (pathname === '/reaction-uploaded.png' || pathname === '/reaction-uploaded.gif' || pathname === '/reaction-uploaded.webp') {
            response.writeHead(200, { 'Content-Type': reactionUploadedMimeType, 'Access-Control-Allow-Origin': '*' });
            response.end(reactionUploadedImage);
            return;
        }
        if (pathname === '/reaction-profile.png') {
            response.writeHead(200, { 'Content-Type': 'image/png', 'Access-Control-Allow-Origin': '*' });
            response.end(await readFile(join(process.cwd(), 'public/ehagaki_icon_x192.png')));
            return;
        }
        if (pathname === "/host-sw.js") {
            response.writeHead(200, { "Content-Type": "text/javascript" });
            response.end(`let fetchCount = 0; self.addEventListener('install', () => self.skipWaiting()); self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim())); self.addEventListener('fetch', () => { fetchCount += 1; }); self.addEventListener('message', (event) => { if (event.data?.type === 'host-state') event.ports[0]?.postMessage({ controlled: true, fetchCount }); });`);
            return;
        }
        response.writeHead(200, { "Content-Type": "text/html" });
        response.end(`<!doctype html><head><style>
          ehagaki-composer { display: block; height: 600px; }
        </style></head><body><script>
          window.__componentOrigin = ${JSON.stringify(componentOrigin)};
          navigator.serviceWorker.register('/host-sw.js');
          for (const [key, value] of Object.entries(${JSON.stringify(sentinels)})) localStorage.setItem(key, value);
        </script><div id="host">host surface</div></body>`);
    });
    const hostPort = await listen(hostServer);
    hostOrigin = `http://127.0.0.1:${hostPort}`;

});
test.beforeEach(() => {
    componentRequests.clear();
    hostRequests.clear();
    relayConnectionCount = 0;
    relayPublishedEvents = [];
    reactionFixtureEvents = [];
    reactionUploadedImage = Buffer.alloc(0);
    reactionUploadedMimeType = 'image/png';
    relayEventsPaused = false;
    pendingEventAcks = [];
    relayRequestsPaused = false;
    pendingRelayResponses = [];
    failPostComponentLoad = false;
    postComponentFaultRequestCount = 0;
});

test.afterEach(async ({ page, browserName }) => {
    failPostComponentLoad = false;
    // Finish closing the tab before Firefox removes its contextual identity.
    if (browserName === "firefox") await page.close();
});

function releasePausedRelayRequests(): void {
    relayRequestsPaused = false;
    const responses = pendingRelayResponses;
    pendingRelayResponses = [];
    for (const respond of responses) respond();
}

test.afterAll(async () => {
    await Promise.all([
        componentServer && close(componentServer),
        hostServer && close(hostServer),
        relayServer && closeWebSocketServer(relayServer),
    ]);
});

for (const lang of ["ja", "en"] as const) {
test("Full upload destination controls remain accessible at 320px and 360px (" + lang + ")", async ({ page }, testInfo) => {
    await page.goto(hostOrigin);
    await page.evaluate(async lang => {
        await import(window.__componentOrigin + "/ehagaki-composer.js");
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            setSettings(value: { locale: "ja" | "en"; themeMode: "light" | "dark" }): Promise<string[]>;
        };
        composer.style.width = "320px";
        document.body.append(composer);
        await composer.whenReady();
        await composer.setSettings({ locale: lang, themeMode: "light" });
    }, lang);
    const composer = page.locator("ehagaki-composer");
    await composer.locator("button.settings-btn").click();
    await composer.getByRole("button", { name: lang === "ja" ? "メディア" : "Media", exact: true }).click();
    await composer.locator(".upload-destination-section").getByRole("button", { name: lang === "ja" ? "管理" : "Manage", exact: true }).click();
    const fetchButton = composer.getByRole("button", { name: lang === "ja" ? "取得" : "Fetch", exact: true });
    const publishButton = composer.getByRole("button", { name: lang === "ja" ? "送信" : "Send", exact: true });
    const trigger = composer.getByRole("listitem").first().getByRole("button", { name: /の操作$|^Actions for / });
    for (const width of [320, 360]) for (const themeMode of ["light", "dark"] as const) {
        await composer.evaluate(async (element, { width, themeMode }) => {
            element.style.width = width + "px";
            await (element as HTMLElement & { setSettings(value: { themeMode: "light" | "dark" }): Promise<string[]> }).setSettings({ themeMode });
        }, { width, themeMode });
        await publishButton.scrollIntoViewIfNeeded();
        await expect(fetchButton).toBeInViewport();
        await expect(publishButton).toBeInViewport();
        const bounds = await composer.boundingBox();
        for (const button of [fetchButton, publishButton, trigger]) {
            const rect = await button.boundingBox();
            expect(rect!.x).toBeGreaterThanOrEqual(bounds!.x - 1);
            expect(rect!.x + rect!.width).toBeLessThanOrEqual(bounds!.x + bounds!.width + 1);
        }
        await trigger.click();
        const menu = composer.getByRole("menu");
        await expect(menu.getByRole("menuitem")).toHaveCount(5);
        await expect(menu.getByRole("menuitem", { name: lang === "ja" ? "使用" : "Use", exact: true })).toBeDisabled();
        const menuRect = await menu.boundingBox();
        expect(menuRect!.x).toBeGreaterThanOrEqual(bounds!.x - 1);
        expect(menuRect!.x + menuRect!.width).toBeLessThanOrEqual(bounds!.x + bounds!.width + 1);
        await composer.screenshot({ path: testInfo.outputPath("upload-settings-" + lang + "-" + themeMode + "-" + width + ".png") });
        await page.keyboard.press("Escape");
        await expect(trigger).toBeFocused();
    }
    await trigger.press("ArrowDown");
    await composer.getByRole("menuitem", { name: lang === "ja" ? "編集" : "Edit", exact: true }).click();
    await expect(composer.getByRole("combobox", { name: lang === "ja" ? "プリセット" : "Preset", exact: true })).toBeFocused();
    await composer.getByRole("button", { name: lang === "ja" ? "キャンセル" : "Cancel", exact: true }).click();
    await expect(trigger).toBeFocused();
});
}

test("keeps startup NIP-07 opt-in and preserves the existing ready path when absent", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        const state = { getPublicKeyCalls: 0, readyEvents: 0 };
        window.nostr = {
            getPublicKey: async () => {
                state.getPublicKeyCalls += 1;
                return "12".repeat(32);
            },
            signEvent: async (event: unknown) => event,
        } as any;
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            autoLogin: boolean;
            whenReady(): Promise<void>;
        };
        composer.addEventListener("ehagaki-ready", () => state.readyEvents += 1);
        document.body.append(composer);
        await composer.whenReady();
        return {
            ...state,
            autoLogin: composer.autoLogin,
            hasAccountStorage: Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index))
                .some((key) => key === "ehagaki.web-component.v1:nostr-accounts"),
        };
    }, { componentOrigin });

    expect(result).toEqual({
        getPublicKeyCalls: 0,
        readyEvents: 1,
        autoLogin: false,
        hasAccountStorage: false,
    });
});

for (const { authenticated, uploaded, gif, webp = false } of [
    { authenticated: true, uploaded: false, gif: false }, { authenticated: false, uploaded: false, gif: false },
    { authenticated: true, uploaded: true, gif: false }, { authenticated: true, uploaded: true, gif: true }, { authenticated: true, uploaded: true, gif: false, webp: true },
]) {
test(`Full Reaction at 320px preserves outer identity (${uploaded ? gif ? 'uploaded GIF' : webp ? 'uploaded WebP' : 'uploaded PNG' : authenticated ? 'authenticated' : 'guest'})`, async ({ page }) => {
    const signingSecret = generateSecretKey(); const owner = getPublicKey(signingSecret);
    const original = finalizeEvent({ kind: 1, content: 'OPAQUE-EMBEDDED-BODY https://hidden.example/image.png', tags: [], created_at: 100 }, generateSecretKey());
    const targetSecret = generateSecretKey();
    const target = finalizeEvent({ kind: 6, content: JSON.stringify(original), created_at: 200,
        tags: [['e', original.id], ['p', original.pubkey]] }, targetSecret);
    const profilePicture = `${hostOrigin}/reaction-profile.png`;
    const uploadedImageUrl = `${hostOrigin}/reaction-uploaded.${gif ? 'gif' : webp ? 'webp' : 'png'}`;
    const profile = finalizeEvent({ kind: 0, content: JSON.stringify({ display_name: 'Reaction target author', picture: profilePicture }),
        tags: [], created_at: Math.floor(Date.now() / 1000) }, targetSecret);
    reactionFixtureEvents = [target, original, profile];
    await page.goto(hostOrigin);
    await page.exposeFunction('__signFullReactionFixture', (template: Record<string, unknown>) => finalizeEvent(template as never, signingSecret));
    await page.evaluate(async ({ componentOrigin, relayOrigin, owner, authenticated, uploaded, hostOrigin }) => {
        if (uploaded) localStorage.setItem('ehagaki.web-component.v1:uploadEndpoint', `${hostOrigin}/reaction-upload`);
        const NativeSocket = window.WebSocket;
        window.WebSocket = new Proxy(NativeSocket, { construct(target, args, newTarget) {
            return Reflect.construct(target, [relayOrigin, ...args.slice(1)], newTarget);
        } });
        window.nostr = { getPublicKey: async () => owner,
            signEvent: (template: unknown) => (window as any).__signFullReactionFixture(template) } as any;
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const mount = async () => {
            const element = document.createElement('ehagaki-composer') as HTMLElement & {
                autoLogin: boolean; relays: { url: string; read: boolean; write: boolean }[]; whenReady(): Promise<void>;
            };
            element.autoLogin = authenticated; element.relays = [{ url: 'wss://reaction-fixture.example/', read: true, write: true }];
            element.setAttribute('asset-base', `${componentOrigin}/`);
            element.style.width = '320px'; document.body.append(element);
            try {
                await element.whenReady();
            } catch (error) {
                element.remove();
                throw error;
            }
            return element;
        };
        try {
            await mount();
        } catch {
            await mount();
        }
    }, { componentOrigin, relayOrigin, owner, authenticated, uploaded, hostOrigin });
    const composer = page.locator('ehagaki-composer');
    const editor = composer.locator('.tiptap-editor'); await expect(editor).toBeVisible();
    await composer.getByRole('button', { name: '宛先を指定', exact: true }).click();
    await composer.getByLabel('イベントID・公開鍵', { exact: true }).fill(nip19.noteEncode(target.id));
    const hearts = composer.getByRole('button', { name: 'リアクションする', exact: true });
    await expect(hearts).toHaveCount(2); await hearts.last().click();
    await expect(composer.locator('[data-reaction-target-id]')).toHaveAttribute('data-reaction-target-id', target.id);
    await expect(composer.locator('.reaction-target-preview')).not.toContainText('OPAQUE-EMBEDDED-BODY');
    await expect(composer.locator('.reaction-target-preview .author-name')).toHaveText('Reaction target author');
    await expect(composer.locator('.reaction-target-preview .author-profile img[data-avatar-image]')).toHaveAttribute('src', `${profilePicture}?profile=true`);
    await composer.locator('.reaction-target-preview .author-profile img[data-avatar-image]').scrollIntoViewIfNeeded();
    await expect.poll(() => composer.locator('.reaction-target-preview .author-profile img[data-avatar-image]').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
    await expect(composer.locator('.reaction-input-help')).toHaveCount(0);
    await expect(editor.locator('.is-editor-empty')).toHaveAttribute('data-placeholder', 'いまどうしてる？');
    const previewBox = await composer.locator('.reaction-target-preview').boundingBox();
    const postLayoutBox = await composer.locator('.composer-post-layout').boundingBox();
    expect(previewBox!.width).toBe(postLayoutBox!.width);
    expect(previewBox!.height).toBeCloseTo(50, 3);
    await composer.getByRole('button', { name: 'リアクションの対象', exact: true }).click();
    await expect(composer.locator('.reaction-target-preview .preview-content')).toContainText('リポスト');
    expect(await composer.locator('.reaction-target-preview .preview-content').evaluate(element => element.querySelectorAll('a,img,video').length)).toBe(0);
    await expect(composer.locator('.reaction-target-preview .preview-content')).not.toContainText('hidden.example');
    await composer.getByRole('button', { name: 'リアクションの対象', exact: true }).click();
    const clearBox = await composer.getByRole('button', { name: 'リアクションを解除' }).boundingBox();
    const composerBox = await composer.boundingBox();
    expect(clearBox!.x + clearBox!.width - (composerBox!.x + composerBox!.width)).toBeLessThan(0.001);
    expect(await composer.evaluate(element => {
        const root = element.shadowRoot!.querySelector<HTMLElement>('.app-container') ?? element.shadowRoot!.querySelector<HTMLElement>('main');
        return !root || root.scrollWidth <= 320;
    })).toBe(true);
    await composer.screenshot({ path: test.info().outputPath('full-reaction-320.png') });
    if (!authenticated) {
        await expect(composer.locator('button.post-button')).toBeDisabled();
        await composer.getByRole('button', { name: 'リアクションを解除' }).click();
        await expect(composer.locator('[data-reaction-target-id]')).toHaveCount(0);
        expect(relayPublishedEvents.filter(item => item.event.kind === 7)).toHaveLength(0);
        return;
    }
    if (uploaded) {
        await expect(composer.locator('input[type=file]')).toHaveAttribute('accept', 'image/png,image/jpeg,image/webp,image/gif,image/avif,.avif');
        const base64 = gif || webp ? '' : await page.evaluate(() => {
            const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 256;
            const context = canvas.getContext('2d')!; context.fillStyle = '#ff8000'; context.fillRect(0, 0, 256, 256);
            return canvas.toDataURL('image/png').split(',')[1];
        });
        const bytes = gif ? Buffer.from(createGifFixture()) : webp ? Buffer.from(createWebpFixture()) : Buffer.from(base64, 'base64');
        await composer.locator('input[type=file]').setInputFiles({ name: gif ? 'cat.gif' : webp ? 'cat.webp' : 'cat.png', mimeType: gif ? 'image/gif' : webp ? 'image/webp' : 'image/png', buffer: bytes });
        await expect(composer.locator('.media-gallery img')).toBeVisible();
        await expect.poll(() => composer.locator('.media-gallery img').evaluate((image: HTMLImageElement) => [image.naturalWidth, image.naturalHeight])).toEqual(gif || webp ? [256, 192] : [256, 128]);
        if (gif || webp) expect(reactionUploadedImage).toEqual(bytes);
        await expect(editor.locator('.is-editor-empty')).toHaveAttribute('data-placeholder', 'ショートコードを入力\n入力は英数字・-・_\n空欄ならファイル名を使用');
        await editor.click(); await editor.pressSequentially('::cat::');
        await expect(editor).toHaveText('::cat::');
        await composer.screenshot({ path: test.info().outputPath('full-uploaded-reaction-320.png') });
    } else {
        await editor.click(); await editor.pressSequentially('👍');
        await expect(editor).toHaveText('👍');
    }
    await expect(composer.locator('button.post-button')).toBeEnabled();
    await composer.locator('button.post-button').click();
    await expect.poll(() => relayPublishedEvents.filter(item => item.event.kind === 7).length).toBe(1);
    await expect(composer.locator('[data-reaction-target-id]')).toHaveCount(0); await expect(editor).toBeEmpty();
    const sent = relayPublishedEvents.find(item => item.event.kind === 7)!.event;
    if (uploaded) {
        expect(sent.content).toBe(':cat:');
        expect((sent.tags as string[][]).filter(tag => tag[0] === 'emoji')).toEqual([['emoji', 'cat', uploadedImageUrl]]);
        expect((sent.tags as string[][]).some(tag => tag[0] === 'imeta')).toBe(false);
        await expect(composer.locator('.media-gallery')).toHaveCount(0);
    }
    expect(sent.tags).toEqual(expect.arrayContaining([['e', target.id, 'wss://reaction-fixture.example/', target.pubkey],
        ['p', target.pubkey, 'wss://reaction-fixture.example/'], ['k', '6']]));
    await composer.getByRole('button', { name: '宛先を指定', exact: true }).click();
    await composer.getByLabel('イベントID・公開鍵', { exact: true }).fill(nip19.noteEncode(target.id));
    const count = composer.getByRole('button', { name: 'リアクション 1件を表示', exact: true });
    await expect(count).toBeVisible(); await expect(count).toHaveText('1');
});
}

test("Full Web Component does not expose the Lite preferred-height API", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            preferredHeight?: number | null;
        };
        let preferredHeightEvents = 0;
        composer.addEventListener("ehagaki-preferred-height-change", () => preferredHeightEvents += 1);
        document.body.append(composer);
        await composer.whenReady();
        return {
            hasPreferredHeightProperty: "preferredHeight" in composer,
            preferredHeight: composer.preferredHeight ?? null,
            preferredHeightEvents,
        };
    }, { componentOrigin });

    expect(result).toEqual({
        hasPreferredHeightProperty: false,
        preferredHeight: null,
        preferredHeightEvents: 0,
    });
});

test("Full exposes headless upload only after ready and does not queue pre-ready calls", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            uploadFile(file: File, options?: { signal?: AbortSignal }): Promise<unknown>;
        };
        document.body.append(composer);
        const preReadyError = await composer.uploadFile(
            new File([new Uint8Array([1])], "profile.png", { type: "image/png" }),
        ).then(() => null, (error: Error) => error.name);
        await composer.whenReady();
        return { uploadFileType: typeof composer.uploadFile, preReadyError };
    }, { componentOrigin });

    expect(result).toEqual({ uploadFileType: "function", preReadyError: "not_ready" });
});

test("exposes the common editor empty state API through the Full element", async ({ page }) => {
    await page.goto(hostOrigin);
    const initial = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            editorIsEmpty: boolean | null;
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
        };
        const changes: Array<{ isEmpty: boolean; bubbles: boolean; composed: boolean; keys: string[] }> = [];
        (window as any).__fullEditorEmptyChanges = changes;
        composer.addEventListener("ehagaki-editor-empty-change", (event) => {
            const customEvent = event as CustomEvent<{ isEmpty: boolean }>;
            changes.push({
                isEmpty: customEvent.detail.isEmpty,
                bubbles: customEvent.bubbles,
                composed: customEvent.composed,
                keys: Object.keys(customEvent.detail),
            });
        });
        const beforeConnection = composer.editorIsEmpty;
        document.body.append(composer);
        const duringConnectionBeforeReady = composer.editorIsEmpty;
        await composer.whenReady();
        return { beforeConnection, duringConnectionBeforeReady, atReady: composer.editorIsEmpty, changes };
    }, { componentOrigin });

    expect(initial).toEqual({
        beforeConnection: null,
        duringConnectionBeforeReady: null,
        atReady: true,
        changes: [{ isEmpty: true, bubbles: true, composed: true, keys: ["isEmpty"] }],
    });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    await editor.click();
    await editor.pressSequentially("Full text");
    await expect.poll(() => composer.evaluate((element) => (element as any).editorIsEmpty)).toBe(false);
    await expect.poll(() => page.evaluate(() => (window as any).__fullEditorEmptyChanges.length)).toBe(2);

    await editor.press("ArrowLeft");
    await expect.poll(() => page.evaluate(() => (window as any).__fullEditorEmptyChanges.length)).toBe(2);

    // Return from ArrowLeft to the known end, without mobile select-all/End.
    await editor.press("ArrowRight");
    for (let index = 0; index < "Full text".length; index += 1) {
        await editor.press("Backspace");
    }
    await expect.poll(() => composer.evaluate((element) => (element as any).editorIsEmpty)).toBe(true);
    await expect.poll(() => page.evaluate(() => (window as any).__fullEditorEmptyChanges.length)).toBe(3);

    const result = await page.evaluate(async () => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & {
            editorIsEmpty: boolean | null;
            setContext(value: unknown): Promise<void>;
            whenReady(): Promise<void>;
        };
        const events = (window as any).__fullEditorEmptyChanges as Array<{ isEmpty: boolean }>;
        await composer.setContext({ content: "programmatic content" });
        const nonEmpty = composer.editorIsEmpty;
        await composer.setContext({ content: "different content" });
        const sameStateCount = events.length;
        await composer.setContext({ content: null });
        const empty = composer.editorIsEmpty;
        const beforeDisconnectCount = events.length;
        composer.remove();
        const disconnected = composer.editorIsEmpty;
        document.body.append(composer);
        await composer.whenReady();
        return {
            nonEmpty,
            sameStateCount,
            empty,
            disconnected,
            reconnected: composer.editorIsEmpty,
            events: events.slice(beforeDisconnectCount).map((event) => event.isEmpty),
        };
    });

    expect(result).toEqual({
        nonEmpty: false,
        sameStateCount: 4,
        empty: true,
        disconnected: null,
        reconnected: true,
        events: [true],
    });
});

test("controls the Full editor focus through the public API without changing content or caret", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            focusEditor(): Promise<void>;
            blurEditor(): Promise<void>;
        };
        document.body.append(composer);
        await composer.whenReady();
        await composer.focusEditor();
        (window as any).__fullFocusApiComposer = composer;
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    await expect.poll(() => composer.evaluate((element) =>
        element.shadowRoot?.activeElement?.classList.contains("tiptap-editor") === true,
    )).toBe(true);
    await editor.pressSequentially("full focus api text");
    await editor.press("ArrowLeft");
    const beforeBlur = await editor.evaluate((element) => {
        const selection = window.getSelection();
        return {
            text: element.textContent,
            anchorOffset: selection?.anchorOffset ?? null,
            anchorText: selection?.anchorNode?.textContent ?? null,
        };
    });

    await page.evaluate(async () => {
        await (window as any).__fullFocusApiComposer.blurEditor();
    });
    await expect.poll(() => composer.evaluate((element) =>
        element.shadowRoot?.activeElement?.classList.contains("tiptap-editor") === true,
    )).toBe(false);

    await page.evaluate(async () => {
        await (window as any).__fullFocusApiComposer.focusEditor();
    });
    await expect.poll(() => composer.evaluate((element) =>
        element.shadowRoot?.activeElement?.classList.contains("tiptap-editor") === true,
    )).toBe(true);
    const afterFocus = await editor.evaluate((element) => {
        const selection = window.getSelection();
        return {
            text: element.textContent,
            anchorOffset: selection?.anchorOffset ?? null,
            anchorText: selection?.anchorNode?.textContent ?? null,
        };
    });
    expect(afterFocus).toEqual(beforeBlur);
});

test("Full Web Component preserves initialization failure while connected and rejects disconnect-gap operations", async ({ page }) => {
    failPostComponentLoad = true;
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            editorIsEmpty: boolean | null;
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
        };
        const initializationErrors: Array<{ code: string; message: string }> = [];
        composer.addEventListener("ehagaki-initialization-error", (event) => {
            const detail = (event as CustomEvent<{ code: string; message: string }>).detail;
            initializationErrors.push({ code: detail.code, message: detail.message });
        });
        document.body.append(composer);
        const ready = composer.whenReady().then(
            () => ({ status: "resolved" as const, errorName: null }),
            (error: Error) => ({ status: "rejected" as const, errorName: error.name }),
        );
        const result = await Promise.race([
            ready,
            new Promise<{ status: "pending"; errorName: null }>((resolve) => {
                window.setTimeout(() => resolve({ status: "pending", errorName: null }), 2_000);
            }),
        ]);
        composer.remove();
        const disconnectGapResult = await composer.setContext({ content: "must not queue after failed mount" }).then(
            () => "resolved",
            (error: Error) => error.name,
        );
        return { result, disconnectGapResult, initializationErrors, editorIsEmpty: composer.editorIsEmpty };
    }, { componentOrigin });

    expect(result).toEqual({
        result: { status: "rejected", errorName: "initialization_failed" },
        disconnectGapResult: "disconnected",
        initializationErrors: [{
            code: "initialization_failed",
            message: "eHagaki Composer could not be initialized.",
        }],
        editorIsEmpty: null,
    });
    expect(postComponentFaultRequestCount).toBe(1);
});

test("auto-login persists NIP-07 and delays ready through authenticated bootstrap", async ({ page }) => {
    relayRequestsPaused = true;
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin, relayOrigin }) => {
        const state = {
            getPublicKeyCalls: 0,
            ready: false,
            readyEvents: 0,
        };
        (window as any).__autoLoginState = state;
        const nativeWebSocket = window.WebSocket;
        window.WebSocket = new Proxy(nativeWebSocket, {
            construct(target, args, newTarget) {
                const [, protocols] = args as [string | URL, string | string[] | undefined];
                return Reflect.construct(
                    target,
                    [relayOrigin, protocols].filter((value) => value !== undefined),
                    newTarget,
                );
            },
        });
        window.nostr = {
            getPublicKey: async () => {
                state.getPublicKeyCalls += 1;
                return "23".repeat(32);
            },
            signEvent: async (event: unknown) => event,
        } as any;
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            autoLogin: boolean;
            whenReady(): Promise<void>;
        };
        composer.setAttribute("auto-login", "false");
        composer.addEventListener("ehagaki-ready", () => state.readyEvents += 1);
        document.body.append(composer);
        void composer.whenReady().then(() => {
            state.ready = true;
        });
    }, { componentOrigin, relayOrigin });

    await expect.poll(() => page.evaluate(() => (window as any).__autoLoginState.getPublicKeyCalls)).toBe(1);
    await expect.poll(() => pendingRelayResponses.length).toBeGreaterThan(0);
    expect(await page.evaluate(() => (window as any).__autoLoginState.ready)).toBe(false);

    releasePausedRelayRequests();
    await expect.poll(
        () => page.evaluate(() => (window as any).__autoLoginState.ready),
        // The authenticated normal-relay resolver makes bounded kind:10002 and
        // kind:3 attempts before it completes the delayed-ready contract.
        { timeout: 12_000 },
    ).toBe(true);
    const result = await page.evaluate(({ componentStoragePrefix }) => {
        const state = (window as any).__autoLoginState;
        const pubkeyHex = "23".repeat(32);
        return {
            ...state,
            autoLogin: (document.querySelector("ehagaki-composer") as any).autoLogin,
            accounts: JSON.parse(localStorage.getItem(`${componentStoragePrefix}nostr-accounts`) ?? "[]"),
            activePubkey: localStorage.getItem(`${componentStoragePrefix}nostr-active-account`),
            expectedPubkey: pubkeyHex,
        };
    }, { componentStoragePrefix });

    expect(result.getPublicKeyCalls).toBe(1);
    expect(result.readyEvents).toBe(1);
    expect(result.autoLogin).toBe(true);
    expect(result.accounts).toEqual([
        expect.objectContaining({ pubkeyHex: result.expectedPubkey, type: "nip07" }),
    ]);
    expect(result.activePubkey).toBe(result.expectedPubkey);
});

test("auto-login failure continues as guest without retry or initialization error", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin, componentStoragePrefix }) => {
        const state = {
            getPublicKeyCalls: 0,
            readyEvents: 0,
            initializationErrors: 0,
            consoleErrors: [] as string[],
        };
        const originalConsoleError = console.error;
        console.error = (...args: unknown[]) => {
            state.consoleErrors.push(String(args[0]));
            originalConsoleError(...args);
        };
        window.nostr = {
            getPublicKey: async () => {
                state.getPublicKeyCalls += 1;
                throw new Error("user rejected");
            },
            signEvent: async (event: unknown) => event,
        } as any;
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
        };
        composer.setAttribute("auto-login", "");
        composer.addEventListener("ehagaki-ready", () => state.readyEvents += 1);
        composer.addEventListener("ehagaki-initialization-error", () => state.initializationErrors += 1);
        document.body.append(composer);
        await composer.whenReady();
        await new Promise((resolve) => setTimeout(resolve, 50));
        return {
            ...state,
            accounts: localStorage.getItem(`${componentStoragePrefix}nostr-accounts`),
            visibleAutoLoginError: composer.shadowRoot?.textContent?.includes("自動ログイン失敗") ?? false,
        };
    }, { componentOrigin, componentStoragePrefix });

    expect(result.getPublicKeyCalls).toBe(1);
    expect(result.readyEvents).toBe(1);
    expect(result.initializationErrors).toBe(0);
    expect(result.accounts).toBeNull();
    expect(result.visibleAutoLoginError).toBe(false);
    expect(result.consoleErrors.some((message) => message.includes("NIP-07"))).toBe(false);
});

test("treats auto-login changes after connection as next-mount configuration", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin, relayOrigin }) => {
        const state = { getPublicKeyCalls: 0 };
        const nativeWebSocket = window.WebSocket;
        window.WebSocket = new Proxy(nativeWebSocket, {
            construct(target, args, newTarget) {
                const [, protocols] = args as [string | URL, string | string[] | undefined];
                return Reflect.construct(
                    target,
                    [relayOrigin, protocols].filter((value) => value !== undefined),
                    newTarget,
                );
            },
        });
        window.nostr = {
            getPublicKey: async () => {
                state.getPublicKeyCalls += 1;
                return "34".repeat(32);
            },
            signEvent: async (event: unknown) => event,
        } as any;
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            autoLogin: boolean;
            whenReady(): Promise<void>;
        };
        document.body.append(composer);
        await composer.whenReady();
        composer.autoLogin = true;
        await new Promise((resolve) => setTimeout(resolve, 50));
        const callsDuringCurrentMount = state.getPublicKeyCalls;
        composer.remove();
        document.body.append(composer);
        await composer.whenReady();
        return {
            callsDuringCurrentMount,
            callsAfterRemount: state.getPublicKeyCalls,
        };
    }, { componentOrigin, relayOrigin });

    expect(result).toEqual({
        callsDuringCurrentMount: 0,
        callsAfterRemount: 1,
    });
});

test("routes the real authenticated relay connection through the host WebSocket interceptor", async ({ page }) => {
    const originalRelayUrl = "wss://issue-89-test-relay.example";

    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin, componentStoragePrefix, originalRelayUrl, relayOrigin, pubkeyHex }) => {
        const interceptionState = {
            installedBeforeImport: false,
            importStartedAfterInstall: false,
            originalUrls: [] as string[],
            mappedUrls: [] as string[],
        };
        const nativeWebSocket = window.WebSocket;
        window.WebSocket = new Proxy(nativeWebSocket, {
            construct(target, args, newTarget) {
                const [url, protocols] = args as [string | URL, string | string[] | undefined];
                const originalUrl = String(url);
                if (/^wss?:\/\//.test(originalUrl)) {
                    interceptionState.originalUrls.push(originalUrl);
                    interceptionState.mappedUrls.push(relayOrigin);
                    return Reflect.construct(
                        target,
                        [relayOrigin, protocols].filter((value) => value !== undefined),
                        newTarget,
                    );
                }
                return Reflect.construct(target, args, newTarget);
            },
        });
        interceptionState.installedBeforeImport = window.WebSocket !== nativeWebSocket;
        window.__webComponentRelayInterception = interceptionState;
        window.nostr = {
            getPublicKey: async () => pubkeyHex,
            signEvent: async (event: any) => ({ ...event, id: "66".repeat(32), sig: "77".repeat(64) }),
        };

        localStorage.setItem(
            `${componentStoragePrefix}nostr-accounts`,
            JSON.stringify([{ pubkeyHex, type: "nip07", addedAt: 1 }]),
        );
        localStorage.setItem(`${componentStoragePrefix}nostr-active-account`, pubkeyHex);
        localStorage.setItem(
            `${componentStoragePrefix}nostr-relays-${pubkeyHex}`,
            JSON.stringify({ [originalRelayUrl]: { read: true, write: true } }),
        );

        interceptionState.importStartedAfterInstall = interceptionState.installedBeforeImport;
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
        };
        composer.style.width = "360px";
        composer.style.height = "600px";
        document.body.append(composer);
        await composer.whenReady();
    }, {
        componentOrigin,
        componentStoragePrefix,
        originalRelayUrl,
        relayOrigin,
        pubkeyHex: testPubkeyHex,
    });

    await expect.poll(() => page.evaluate(() => {
        const state = window.__webComponentRelayInterception;
        return state?.originalUrls ?? [];
    })).toContain(originalRelayUrl);
    await expect.poll(() => relayConnectionCount).toBeGreaterThan(0);

    const result = await page.evaluate(({ originalRelayUrl, relayOrigin }) => {
        const state = window.__webComponentRelayInterception!;
        const composer = document.querySelector("ehagaki-composer")!;
        return {
            installedBeforeImport: state.installedBeforeImport,
            importStartedAfterInstall: state.importStartedAfterInstall,
            interceptionCount: state.originalUrls.length,
            capturedRelayUrls: state.originalUrls,
            originalRelayCaptured: state.originalUrls.includes(originalRelayUrl),
            mappedRelayUrls: state.mappedUrls,
            expectedMappingCaptured: state.originalUrls.includes(originalRelayUrl)
                && state.mappedUrls[state.originalUrls.indexOf(originalRelayUrl)] === relayOrigin,
            sameWindowRealm: window.top === window
                && composer.ownerDocument.defaultView === window,
            iframeCount: document.querySelectorAll("iframe").length,
        };
    }, { originalRelayUrl, relayOrigin });

    expect(result.installedBeforeImport).toBe(true);
    expect(result.importStartedAfterInstall).toBe(true);
    expect(result.interceptionCount).toBeGreaterThan(0);
    expect(result.originalRelayCaptured).toBe(true);
    expect(result.expectedMappingCaptured).toBe(true);
    expect(result.capturedRelayUrls.every((url) => /^wss?:\/\//.test(url))).toBe(true);
    expect(result.mappedRelayUrls.every((url) => url === relayOrigin)).toBe(true);
    expect(relayConnectionCount).toBeGreaterThan(0);
    expect(result.sameWindowRealm).toBe(true);
    expect(result.iframeCount).toBe(0);
});

test("uses a preconnection Full relays property instead of saved user relays", async ({ page }) => {
    const savedUserRelay = "wss://saved-user-relay.example";
    const firstHostRelay = "wss://host-relay-one.example";
    const secondHostRelay = "wss://host-relay-two.example";

    await page.goto(hostOrigin);
    await page.evaluate(async ({
        componentOrigin,
        componentStoragePrefix,
        relayOrigin,
        pubkeyHex,
        savedUserRelay,
        firstHostRelay,
        secondHostRelay,
    }) => {
        const state = { originalUrls: [] as string[] };
        const nativeWebSocket = window.WebSocket;
        window.WebSocket = new Proxy(nativeWebSocket, {
            construct(target, args, newTarget) {
                const [url, protocols] = args as [string | URL, string | string[] | undefined];
                const originalUrl = String(url);
                if (/^wss?:\/\//.test(originalUrl)) {
                    state.originalUrls.push(originalUrl);
                    return Reflect.construct(
                        target,
                        [relayOrigin, protocols].filter((value) => value !== undefined),
                        newTarget,
                    );
                }
                return Reflect.construct(target, args, newTarget);
            },
        });
        window.nostr = {
            getPublicKey: async () => pubkeyHex,
            signEvent: async (event: unknown) => event,
        } as any;
        localStorage.setItem(
            `${componentStoragePrefix}nostr-accounts`,
            JSON.stringify([{ pubkeyHex, type: "nip07", addedAt: 1 }]),
        );
        localStorage.setItem(`${componentStoragePrefix}nostr-active-account`, pubkeyHex);
        localStorage.setItem(
            `${componentStoragePrefix}nostr-relays-${pubkeyHex}`,
            JSON.stringify({ [savedUserRelay]: { read: true, write: true } }),
        );

        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            relays?: ReadonlyArray<{ url: string; read: boolean; write: boolean }>;
            whenReady(): Promise<void>;
        };
        composer.relays = [{ url: firstHostRelay, read: true, write: true }];
        document.body.append(composer);
        await composer.whenReady();
        (window as any).__hostRelayPropertyState = { state, composer };
    }, {
        componentOrigin,
        componentStoragePrefix,
        relayOrigin,
        pubkeyHex: testPubkeyHex,
        savedUserRelay,
        firstHostRelay,
        secondHostRelay,
    });

    await expect.poll(() => page.evaluate(() =>
        (window as any).__hostRelayPropertyState.state.originalUrls,
    )).toContain(firstHostRelay);
    await page.evaluate(async (secondHostRelay) => {
        const runtime = (window as any).__hostRelayPropertyState;
        const composer = runtime.composer as HTMLElement & {
            relays?: ReadonlyArray<{ url: string; read: boolean; write: boolean }>;
            whenReady(): Promise<void>;
        };
        // This assignment deliberately leaves the active session intact.
        composer.relays = [{ url: secondHostRelay, read: true, write: true }];
        runtime.beforeRecreate = [...runtime.state.originalUrls];
        composer.remove();
        document.body.append(composer);
        await composer.whenReady();
        runtime.afterRecreate = runtime.state.originalUrls;
        runtime.publicRelays = composer.relays;
    }, secondHostRelay);
    await expect.poll(() => page.evaluate(() =>
        (window as any).__hostRelayPropertyState.afterRecreate,
    )).toContain(secondHostRelay);
    const result = await page.evaluate(() => {
        const runtime = (window as any).__hostRelayPropertyState;
        return {
            beforeRecreate: runtime.beforeRecreate,
            afterRecreate: runtime.afterRecreate,
            publicRelays: runtime.publicRelays,
        };
    });
    expect(result.beforeRecreate).toContain(firstHostRelay);
    expect(result.beforeRecreate).not.toContain(secondHostRelay);
    expect(result.afterRecreate).toContain(secondHostRelay);
    expect(result.afterRecreate).not.toContain(savedUserRelay);
    expect(result.publicRelays).toEqual([
        { url: `${secondHostRelay}/`, read: true, write: true },
    ]);
});

test("publishes EVENT only through the configured Host write relay", async ({ page, browserName, isMobile }, testInfo) => {
    relayEventsPaused = true;
    const savedUserRelay = "wss://saved-user-relay.example";
    const hostReadRelay = "wss://host-read-relay.example";
    const hostWriteRelay = "wss://host-write-relay.example";
    const content = "Host write relay e2e";
    const signingSecret = generateSecretKey();
    const pubkeyHex = getPublicKey(signingSecret);

    await page.goto(hostOrigin);
    await page.exposeFunction("__signHostRelayEvent", (event: Record<string, unknown>) =>
        finalizeEvent(event as any, signingSecret));
    await page.evaluate(async ({
        componentOrigin,
        componentStoragePrefix,
        relayOrigin,
        pubkeyHex,
        savedUserRelay,
        hostReadRelay,
        hostWriteRelay,
    }) => {
        const state = {
            originalUrls: [] as string[],
            eventDestinations: [] as string[],
        };
        const nativeWebSocket = window.WebSocket;
        window.WebSocket = new Proxy(nativeWebSocket, {
            construct(target, args, newTarget) {
                const [url, protocols] = args as [string | URL, string | string[] | undefined];
                const originalUrl = String(url);
                if (!/^wss?:\/\//.test(originalUrl)) {
                    return Reflect.construct(target, args, newTarget);
                }
                state.originalUrls.push(originalUrl);
                const socket = Reflect.construct(
                    target,
                    [relayOrigin, protocols].filter((value) => value !== undefined),
                    newTarget,
                ) as WebSocket;
                const send = socket.send.bind(socket);
                socket.send = ((data: string | ArrayBufferLike | Blob | ArrayBufferView) => {
                    if (typeof data === "string" && data.startsWith('["EVENT",')) {
                        state.eventDestinations.push(originalUrl);
                    }
                    send(data);
                }) as typeof socket.send;
                return socket;
            },
        });
        window.nostr = {
            getPublicKey: async () => pubkeyHex,
            signEvent: async (event: Record<string, unknown>) =>
                (window as any).__signHostRelayEvent(event),
        } as any;
        localStorage.setItem(
            `${componentStoragePrefix}nostr-accounts`,
            JSON.stringify([{ pubkeyHex, type: "nip07", addedAt: 1 }]),
        );
        localStorage.setItem(`${componentStoragePrefix}nostr-active-account`, pubkeyHex);
        localStorage.setItem(
            `${componentStoragePrefix}nostr-relays-${pubkeyHex}`,
            JSON.stringify({ [savedUserRelay]: { read: true, write: true } }),
        );
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            relays?: ReadonlyArray<{ url: string; read: boolean; write: boolean }>;
            whenReady(): Promise<void>;
        };
        composer.relays = [
            { url: hostReadRelay, read: true, write: false },
            { url: hostWriteRelay, read: false, write: true },
        ];
        document.body.append(composer);
        await composer.whenReady();
        (window as any).__hostRelayPublishState = state;
    }, {
        componentOrigin,
        componentStoragePrefix,
        relayOrigin,
        pubkeyHex,
        savedUserRelay,
        hostReadRelay,
        hostWriteRelay,
    });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    await expect(editor).toBeVisible();
    await editor.click();
    await editor.pressSequentially(content);
    await editor.evaluate((element) => {
        (window as any).__fullSubmitBlurs = 0;
        element.addEventListener('blur', () => (window as any).__fullSubmitBlurs++);
    });
    const postButton = composer.locator("button.post-button");
    await expect(postButton).toBeEnabled();
    const touch = browserName === 'chromium' && isMobile ? await page.context().newCDPSession(page) : null;
    const hasNativeTouchInput = await page.evaluate(() => navigator.maxTouchPoints > 0);
    if (touch) {
        const box = await postButton.boundingBox();
        if (!box) throw new Error('Submit button has no box');
        await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: box.x + box.width / 2, y: box.y + box.height / 2 }] });
    } else if (browserName === 'firefox' && !hasNativeTouchInput) {
        // Headless desktop Firefox has no touch input device, so a synthetic
        // touch pointer cannot model the browser's long-press gesture. A real
        // click still exercises the submit relay and button-focus behavior.
        await postButton.click();
    } else {
        await postButton.dispatchEvent('pointerdown', { pointerType: 'touch', pointerId: 1 });
    }

    await expect.poll(() => relayPublishedEvents.length).toBe(1);
    const deliveryProgress = composer.locator(".mascot-progress-accessible");
    await expect(deliveryProgress).toBeAttached();
    await expect(deliveryProgress).toHaveAttribute("aria-valuenow", "0");
    await expect(composer.locator(".relay-delivery-toast")).toHaveCount(0);
    await composer.screenshot({ path: testInfo.outputPath("relay-delivery-web-component.png") });
    await expect(editor).toHaveAttribute('contenteditable', 'true');
    expect(await composer.evaluate(el => el.shadowRoot?.activeElement?.classList.contains('tiptap-editor'))).toBe(true);
    if (touch) {
        await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await touch.detach();
    } else if (!(browserName === 'firefox' && !hasNativeTouchInput)) {
        await postButton.dispatchEvent('pointerup', { pointerType: 'touch', pointerId: 1 });
        await postButton.dispatchEvent('click');
    }
    await page.keyboard.press('Backspace');
    await expect(editor).toHaveText(content);
    relayEventsPaused = false;
    pendingEventAcks.splice(0).forEach(acknowledge => acknowledge());
    await expect(editor).toHaveText('');

    await expect(deliveryProgress).toHaveAttribute("aria-valuenow", "100");
    await expect(deliveryProgress).toHaveCount(0);
    expect(await composer.evaluate(el => el.shadowRoot?.activeElement?.classList.contains('tiptap-editor'))).toBe(true);
    expect(await page.evaluate(() => (window as any).__fullSubmitBlurs)).toBe(0);
    expect(relayPublishedEvents).toHaveLength(1);
    const result = await page.evaluate(() => (window as any).__hostRelayPublishState);
    expect(relayPublishedEvents[0]?.event.content).toBe(content);
    expect(result.eventDestinations).toEqual([hostWriteRelay]);
    expect(result.eventDestinations).not.toContain(hostReadRelay);
    expect(result.eventDestinations).not.toContain(savedUserRelay);
    expect(result.originalUrls).toContain(hostReadRelay);
    expect(result.originalUrls).not.toContain(savedUserRelay);
});

test("mounts across origins without touching host storage or registering an eHagaki Service Worker", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async () => {
        await navigator.serviceWorker.ready;
        await new Promise<void>((resolve) => {
            if (navigator.serviceWorker.controller) resolve();
            else navigator.serviceWorker.addEventListener("controllerchange", () => resolve(), { once: true });
        });
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        document.body.insertAdjacentHTML("beforeend", "<ehagaki-composer asset-base='" + window.__componentOrigin + "/' style='--ehagaki-footer-background: rgb(4, 5, 6)'></ehagaki-composer>");
    });

    const result = await page.evaluate(async ({ sentinels }) => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            setSettings(value: { locale: "ja"; themeMode: "light" }): Promise<string[]>;
        };
        await composer.whenReady();
        const applied = await composer.setSettings({ locale: "ja", themeMode: "light" });
        const getHostState = () => new Promise<{ controlled: boolean; fetchCount: number }>((resolve) => {
            const channel = new MessageChannel();
            channel.port1.onmessage = (event) => resolve(event.data);
            navigator.serviceWorker.controller?.postMessage({ type: "host-state" }, [channel.port2]);
        });
        const beforeFetch = await getHostState();
        await fetch("/component-http-probe");
        const afterFetch = await getHostState();
        const raw = Object.fromEntries(Object.keys(sentinels).map((key) => [key, localStorage.getItem(key)]));
        const componentKeys = Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index))
            .filter((key): key is string => !!key && key.startsWith("ehagaki.web-component.v1:"));
        const registrations = await navigator.serviceWorker.getRegistrations();
        return {
            raw,
            componentKeys,
            applied,
            shadow: !!composer.shadowRoot,
            publicPartCount: composer.shadowRoot?.querySelectorAll("[part]").length ?? 0,
            footerBackground: getComputedStyle(composer.shadowRoot!.querySelector('.footer-bar')!).backgroundColor,
            serviceWorkerControlled: !!navigator.serviceWorker.controller,
            hostFetchObserved: afterFetch.fetchCount > beforeFetch.fetchCount,
            registrationCount: registrations.length,
        };
    }, { sentinels });

    expect(result.raw).toEqual(sentinels);
    expect(result.componentKeys).toContain("ehagaki.web-component.v1:locale");
    expect(result.applied).toContain("locale");
    expect(result.shadow).toBe(true);
    expect(result.publicPartCount).toBe(0);
    expect(result.footerBackground).toBe("rgb(4, 5, 6)");
    expect(result.serviceWorkerControlled).toBe(true);
    expect(result.hostFetchObserved).toBe(true);
    expect(result.registrationCount).toBe(1);
    await expect(page.locator("#host")).toHaveText("host surface");
});

test("applies Accent/Base themes while preserving default and meaning colors", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async () => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            setSettings(value: { themeMode: "light" | "dark" }): Promise<string[]>;
        };
        document.body.append(composer);
        await composer.whenReady();
        await composer.setSettings({ themeMode: "light" });
    });

    const readTheme = () => page.locator("ehagaki-composer").evaluate((element) => {
        const shadow = element.shadowRoot!;
        const shell = shadow.querySelector<HTMLElement>('.ehagaki-web-component-shell')!;
        const appRoot = shadow.querySelector<HTMLElement>(".ehagaki-app-root")!;
        const primary = shadow.querySelector<HTMLElement>("button.primary")!;
        const settingsButton = shadow.querySelector<HTMLElement>("button.settings-btn")!;
        const editor = shadow.querySelector<HTMLElement>(".editor-container")!;
        const footer = shadow.querySelector<HTMLElement>(".footer-bar")!;
        const buttonbar = shadow.querySelector<HTMLElement>(".footer-button-bar")!;
        const colorToPixel = (color: string) => {
            const canvas = document.createElement("canvas");
            canvas.width = 1;
            canvas.height = 1;
            const context = canvas.getContext("2d")!;
            context.fillStyle = color;
            context.fillRect(0, 0, 1, 1);
            return Array.from(context.getImageData(0, 0, 1, 1).data);
        };
        const style = getComputedStyle(element);
        return {
            accent: style.getPropertyValue("--accent-color").trim(),
            base: style.getPropertyValue("--base-color").trim(),
            shellBackground: getComputedStyle(shell).backgroundColor,
            shellPixel: colorToPixel(getComputedStyle(shell).backgroundColor),
            editorPixel: colorToPixel(getComputedStyle(editor).backgroundColor),
            footerPixel: colorToPixel(getComputedStyle(footer).backgroundColor),
            buttonbarPixel: colorToPixel(getComputedStyle(buttonbar).backgroundColor),
            primaryBackground: getComputedStyle(primary).backgroundColor,
            buttonPixel: colorToPixel(getComputedStyle(settingsButton).backgroundColor),
            textColor: getComputedStyle(appRoot).color,
            text: style.getPropertyValue("--text").trim(),
            link: style.getPropertyValue("--link").trim(),
            danger: style.getPropertyValue("--danger").trim(),
        };
    });

    const defaultLight = await readTheme();
    expect(defaultLight.shellPixel).toEqual([240, 240, 240, 255]);
    expect(defaultLight.buttonPixel).toEqual([255, 255, 255, 255]);
    expect(defaultLight.primaryBackground).not.toBe("rgba(0, 0, 0, 0)");

    await page.locator("ehagaki-composer").evaluate(async (element) => {
        await (element as HTMLElement & { setSettings(value: { themeMode: "dark" }): Promise<string[]> })
            .setSettings({ themeMode: "dark" });
    });
    const defaultDark = await readTheme();
    expect(defaultDark.shellPixel).toEqual([31, 31, 31, 255]);
    await page.locator("ehagaki-composer").evaluate(async (element) => {
        await (element as HTMLElement & { setSettings(value: { themeMode: "light" }): Promise<string[]> })
            .setSettings({ themeMode: "light" });
    });

    await page.locator("ehagaki-composer").evaluate((element) => {
        element.style.setProperty("--ehagaki-accent-color", "#c04444");
        element.style.setProperty("--ehagaki-base-color", "#d9e8f2");
    });
    const themedLight = await readTheme();
    expect(themedLight.accent.toLowerCase()).toContain("#c04444");
    expect(themedLight.base.toLowerCase()).toContain("#d9e8f2");
    expect(themedLight.shellPixel).not.toEqual(defaultLight.shellPixel);
    expect(themedLight.shellPixel).toEqual([242, 245, 246, 255]);
    expect(themedLight.editorPixel).toEqual([253, 254, 254, 255]);
    expect(themedLight.footerPixel).toEqual([219, 224, 227, 255]);
    expect(themedLight.buttonbarPixel).toEqual([242, 245, 246, 255]);
    expect(themedLight.primaryBackground).not.toBe(defaultLight.primaryBackground);
    expect(themedLight.buttonPixel).toEqual([246, 249, 252, 255]);
    expect(themedLight.text).toBe(defaultLight.text);
    expect(themedLight.link).toBe(defaultLight.link);
    expect(themedLight.danger).toBe(defaultLight.danger);

    await page.locator("ehagaki-composer").evaluate((element) => {
        element.style.setProperty("--ehagaki-background", "rgb(1, 2, 3)");
    });
    await expect.poll(() => page.locator("ehagaki-composer").evaluate((element) =>
        getComputedStyle(element.shadowRoot!.querySelector<HTMLElement>('.ehagaki-web-component-shell')!).backgroundColor,
    )).toBe("rgb(1, 2, 3)");

    await page.locator("ehagaki-composer").evaluate((element) => {
        element.style.removeProperty("--ehagaki-background");
    });
    await expect.poll(readTheme).toMatchObject({
        accent: "#c04444",
        base: "#d9e8f2",
    });

    const composer = page.locator("ehagaki-composer");
    await composer.evaluate(async (element) => {
        await (element as HTMLElement & { setSettings(value: { themeMode: "dark" }): Promise<string[]> })
            .setSettings({ themeMode: "dark" });
    });
    const themedDark = await readTheme();
    expect(themedDark.shellPixel).not.toEqual(themedLight.shellPixel);
    expect(themedDark.textColor).not.toBe(themedLight.textColor);
    expect(themedDark.buttonPixel).toEqual([91, 94, 96, 255]);
    expect(themedDark.danger).toBe(themedLight.danger);

    await composer.evaluate(async (element) => {
        element.style.removeProperty("--ehagaki-accent-color");
        element.style.removeProperty("--ehagaki-base-color");
        await (element as HTMLElement & { setSettings(value: { themeMode: "light" }): Promise<string[]> })
            .setSettings({ themeMode: "light" });
    });
    const standardLight = await readTheme();
    expect(standardLight.buttonPixel).toEqual(defaultLight.buttonPixel);
});

test("preserves Web Component detailed overrides and their existing dialog derivation", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async () => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            setSettings(value: { themeMode: "light" }): Promise<string[]>;
        };
        document.body.append(composer);
        await composer.whenReady();
        await composer.setSettings({ themeMode: "light" });
        const overrides = {
            "--ehagaki-background": "rgb(1, 2, 3)",
            "--ehagaki-text": "rgb(4, 5, 6)",
            "--ehagaki-border": "rgb(7, 8, 9)",
            "--ehagaki-link": "rgb(10, 11, 12)",
            "--ehagaki-input-background": "rgb(13, 14, 15)",
            "--ehagaki-footer-background": "rgb(16, 17, 18)",
            "--ehagaki-dialog-background": "rgb(19, 20, 21)",
            "--ehagaki-font-family": "monospace",
        } as const;
        for (const [property, value] of Object.entries(overrides)) {
            composer.style.setProperty(property, value);
        }

        const shadow = composer.shadowRoot!;
        const shell = shadow.querySelector<HTMLElement>(".ehagaki-web-component-shell")!;
        const appRoot = shadow.querySelector<HTMLElement>(".ehagaki-app-root")!;
        const footer = shadow.querySelector<HTMLElement>(".footer-bar")!;
        const probe = document.createElement("div");
        const link = document.createElement("a");
        const input = document.createElement("input");
        const dialog = document.createElement("div");
        const dialogDerived = document.createElement("div");
        probe.style.cssText = "border: 1px solid var(--border); color: var(--text); font-family: inherit;";
        link.style.color = "var(--link)";
        input.style.background = "var(--bg-input)";
        dialog.style.background = "var(--dialog-bg)";
        dialogDerived.style.background = "var(--dialog-bg2)";
        appRoot.append(probe, link, input, dialog, dialogDerived);
        const colorToPixel = (color: string) => {
            const canvas = document.createElement("canvas");
            canvas.width = 1;
            canvas.height = 1;
            const context = canvas.getContext("2d")!;
            context.fillStyle = color;
            context.fillRect(0, 0, 1, 1);
            return Array.from(context.getImageData(0, 0, 1, 1).data);
        };
        const result = {
            shell: colorToPixel(getComputedStyle(shell).backgroundColor),
            text: getComputedStyle(appRoot).color,
            border: getComputedStyle(probe).borderTopColor,
            link: getComputedStyle(link).color,
            input: colorToPixel(getComputedStyle(input).backgroundColor),
            footer: colorToPixel(getComputedStyle(footer).backgroundColor),
            dialog: colorToPixel(getComputedStyle(dialog).backgroundColor),
            dialogDerived: colorToPixel(getComputedStyle(dialogDerived).backgroundColor),
            font: getComputedStyle(appRoot).fontFamily,
        };
        probe.remove();
        link.remove();
        input.remove();
        dialog.remove();
        dialogDerived.remove();
        return result;
    });

    expect(result.shell).toEqual([1, 2, 3, 255]);
    expect(result.text).toBe("rgb(4, 5, 6)");
    expect(result.border).toBe("rgb(7, 8, 9)");
    expect(result.link).toBe("rgb(10, 11, 12)");
    expect(result.input).toEqual([13, 14, 15, 255]);
    expect(result.footer).toEqual([16, 17, 18, 255]);
    expect(result.dialog).toEqual([19, 20, 21, 255]);
    expect(result.dialogDerived).toEqual([18, 19, 20, 255]);
    expect(result.font.toLowerCase()).toContain("monospace");
});

test("layers Web Component user, default, and forced colors across updates and recreation", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async () => {
        const storagePrefix = "ehagaki.web-component.v1:";
        localStorage.setItem(`${storagePrefix}accentColor`, "#123456");
        localStorage.setItem(`${storagePrefix}baseColor`, "#234567");
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);

        const readColors = (composer: HTMLElement) => {
            const style = getComputedStyle(composer);
            return {
                accent: style.getPropertyValue("--accent-color").trim().toLowerCase(),
                base: style.getPropertyValue("--base-color").trim().toLowerCase(),
            };
        };
        const readThemeUi = (composer: HTMLElement) => {
            const shadow = composer.shadowRoot!;
            const headerButton = shadow.querySelector<HTMLButtonElement>(".header-actions button")!;
            const settingsButton = shadow.querySelector<HTMLButtonElement>(".settings-btn")!;
            const mascotParts = Array.from(shadow.querySelectorAll<SVGElement>(".site-icon [data-mascot-part]"));
            const colorToPixel = (color: string) => {
                const canvas = document.createElement("canvas");
                canvas.width = 1;
                canvas.height = 1;
                const context = canvas.getContext("2d")!;
                context.fillStyle = color;
                context.fillRect(0, 0, 1, 1);
                return Array.from(context.getImageData(0, 0, 1, 1).data);
            };
            const settingsBackground = getComputedStyle(settingsButton).backgroundColor;
            return {
                headerBorder: getComputedStyle(headerButton).borderTopColor,
                mascotPixels: mascotParts.map((part) => colorToPixel(getComputedStyle(part).fill)),
                headerBackground: getComputedStyle(headerButton).backgroundColor,
                settingsBackground,
                buttonPixel: colorToPixel(settingsBackground),
            };
        };
        const create = async (defaults: { accent: string; base: string }) => {
            const composer = document.createElement("ehagaki-composer") as HTMLElement & {
                whenReady(): Promise<void>;
            };
            composer.style.setProperty("--ehagaki-default-accent-color", defaults.accent);
            composer.style.setProperty("--ehagaki-default-base-color", defaults.base);
            document.body.append(composer);
            await composer.whenReady();
            return composer;
        };

        const first = await create({ accent: "#ABCDEF", base: "#CDEFAB" });
        const user = readColors(first);
        const userUi = readThemeUi(first);
        first.style.setProperty("--ehagaki-accent-color", "#345678");
        first.style.setProperty("--ehagaki-base-color", "#456789");
        const forced = readColors(first);
        const forcedUi = readThemeUi(first);
        first.style.removeProperty("--ehagaki-accent-color");
        first.style.removeProperty("--ehagaki-base-color");
        const released = readColors(first);
        const releasedUi = readThemeUi(first);

        const settingsButton = first.shadowRoot!.querySelector<HTMLButtonElement>("button.settings-btn")!;
        settingsButton.click();
        await new Promise<void>((resolve, reject) => {
            const deadline = Date.now() + 5_000;
            const openDisplayCategory = () => {
                const displayCategory = first.shadowRoot!.querySelector<HTMLButtonElement>(
                    ".settings-category-list .settings-category-button",
                );
                if (displayCategory) {
                    displayCategory.click();
                    resolve();
                    return;
                }
                if (Date.now() > deadline) {
                    reject(new Error("settings display category button not found"));
                    return;
                }
                setTimeout(openDisplayCategory, 10);
            };
            openDisplayCategory();
        });
        await new Promise<void>((resolve, reject) => {
            const deadline = Date.now() + 5_000;
            const waitForSettings = () => {
                if (first.shadowRoot!.querySelector("#accent-color-input")) {
                    resolve();
                    return;
                }
                if (Date.now() > deadline) {
                    reject(new Error("accent color settings did not open"));
                    return;
                }
                setTimeout(waitForSettings, 10);
            };
            waitForSettings();
        });
        const accentInput = first.shadowRoot!.querySelector<HTMLInputElement>("#accent-color-input")!;
        const baseInput = first.shadowRoot!.querySelector<HTMLInputElement>("#base-color-input")!;
        accentInput.value = "#56789A";
        accentInput.dispatchEvent(new Event("input", { bubbles: true }));
        baseInput.value = "#6789AB";
        baseInput.dispatchEvent(new Event("input", { bubbles: true }));
        await new Promise<void>((resolve) => setTimeout(resolve, 0));

        const afterUserUpdate = readColors(first);
        const storedAfterUserUpdate = {
            accent: localStorage.getItem(`${storagePrefix}accentColor`),
            base: localStorage.getItem(`${storagePrefix}baseColor`),
        };

        // Close the settings panel with its footer toggle so the next composers start without an open panel.
        settingsButton.click();
        await new Promise<void>((resolve) => setTimeout(resolve, 0));
        first.remove();
        const second = await create({ accent: "#ABCDEF", base: "#CDEFAB" });
        const restoredColors = readColors(second);
        second.remove();
        localStorage.removeItem(`${storagePrefix}accentColor`);
        localStorage.removeItem(`${storagePrefix}baseColor`);
        const third = await create({ accent: "#ABCDEF", base: "#CDEFAB" });
        const defaultColors = readColors(third);
        const defaultUi = readThemeUi(third);
        third.style.setProperty("--ehagaki-default-accent-color", "#FEDCBA");
        third.style.setProperty("--ehagaki-default-base-color", "#EDCBAF");
        const updatedDefaults = readColors(third);
        const updatedDefaultUi = readThemeUi(third);
        third.style.removeProperty("--ehagaki-default-accent-color");
        third.style.removeProperty("--ehagaki-default-base-color");
        const standardColors = readColors(third);
        const standardUi = readThemeUi(third);

        return {
            user,
            userUi,
            forced,
            forcedUi,
            released,
            releasedUi,
            afterUserUpdate,
            storedAfterUserUpdate,
            restoredColors,
            defaultColors,
            defaultUi,
            updatedDefaults,
            updatedDefaultUi,
            standardColors,
            standardUi,
        };
    });

    expect(result.user).toMatchObject({ accent: "#123456", base: "#234567" });
    expect(result.userUi.headerBorder).toBe("rgb(18, 52, 86)");
    expect(result.userUi.mascotPixels).toEqual([
        [18, 52, 86, 255], [219, 225, 230, 255],
        [7, 21, 34, 255], [7, 21, 34, 255], [7, 21, 34, 255],
    ]);
    expect(result.userUi.headerBackground).toBe(result.userUi.settingsBackground);
    expect(result.userUi.buttonPixel).toEqual([202, 210, 219, 255]);
    expect(result.forced).toMatchObject({ accent: "#345678", base: "#456789" });
    expect(result.forcedUi.headerBorder).toBe("rgb(52, 86, 120)");
    expect(result.forcedUi.mascotPixels).toEqual([
        [52, 86, 120, 255], [225, 230, 235, 255],
        [21, 34, 48, 255], [21, 34, 48, 255], [21, 34, 48, 255],
    ]);
    expect(result.forcedUi.headerBackground).toBe(result.forcedUi.settingsBackground);
    expect(result.forcedUi.buttonPixel).toEqual([210, 219, 227, 255]);
    expect(result.released).toMatchObject({ accent: "#123456", base: "#234567" });
    expect(result.releasedUi).toEqual(result.userUi);
    expect(result.afterUserUpdate).toMatchObject({ accent: "#56789a", base: "#6789ab" });
    expect(result.storedAfterUserUpdate).toEqual({ accent: "#56789a", base: "#6789ab" });
    expect(result.restoredColors).toMatchObject({ accent: "#56789a", base: "#6789ab" });
    expect(result.defaultColors).toMatchObject({ accent: "#abcdef", base: "#cdefab" });
    expect(result.defaultUi.headerBorder).toBe("rgb(171, 205, 239)");
    expect(result.defaultUi.mascotPixels).toEqual([
        [171, 205, 239, 255], [242, 247, 253, 255],
        [68, 82, 96, 255], [68, 82, 96, 255], [68, 82, 96, 255],
    ]);
    expect(result.defaultUi.buttonPixel).toEqual([243, 251, 235, 255]);
    expect(result.updatedDefaults).toMatchObject({ accent: "#fedcba", base: "#edcbaf" });
    expect(result.updatedDefaultUi.headerBorder).toBe("rgb(254, 220, 186)");
    expect(result.updatedDefaultUi.mascotPixels).toEqual([
        [254, 220, 186, 255], [255, 250, 245, 255],
        [102, 88, 74, 255], [102, 88, 74, 255], [102, 88, 74, 255],
    ]);
    expect(result.updatedDefaultUi.buttonPixel).toEqual([251, 243, 236, 255]);
    expect(result.standardColors.accent).not.toBe("#fedcba");
    expect(result.standardColors.base).toBe("");
    expect(result.standardUi.headerBorder).toBe("rgb(229, 56, 56)");
    expect(result.standardUi.mascotPixels).toEqual([
        [63, 181, 126, 255], [237, 252, 245, 255],
        [77, 82, 79, 255], [77, 82, 79, 255], [77, 82, 79, 255],
    ]);
});

test("keeps bounded container layout inside the component while host page scrolls", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async () => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        document.body.innerHTML = `
            <div id="before" style="height: 800px">before</div>
            <div id="mount" style="height: 420px; width: 360px"></div>
            <div id="after" style="height: 800px">after</div>
        `;

        const measure = (composer: HTMLElement) => {
            const shadow = composer.shadowRoot!;
            const rect = (selector: string) => {
                const element = shadow.querySelector<HTMLElement>(selector);
                if (!element) return null;
                const value = element.getBoundingClientRect();
                return { top: value.top, bottom: value.bottom, left: value.left, right: value.right };
            };
            const componentRect = composer.getBoundingClientRect();
            return {
                position: getComputedStyle(shadow.querySelector<HTMLElement>(".footer-bar")!).position,
                component: { top: componentRect.top, bottom: componentRect.bottom, left: componentRect.left, right: componentRect.right },
                footer: rect(".footer-bar"),
                buttonBar: rect(".footer-button-bar"),
                reason: rect(".reason-input-container"),
            };
        };

        const mount = document.querySelector<HTMLDivElement>("#mount")!;
        const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        const create = async () => {
            mount.replaceChildren();
            window.scrollTo(0, 0);
            const composer = document.createElement("ehagaki-composer") as HTMLElement & {
                whenReady(): Promise<void>;
            };
            composer.style.display = "block";
            composer.style.height = "100%";
            mount.append(composer);
            await composer.whenReady();
            const initial = measure(composer);
            const contentWarningToggle = composer.shadowRoot!.querySelector<HTMLElement>(".content-warning-icon")?.closest("button");
            if (contentWarningToggle && !contentWarningToggle.classList.contains("selected")) {
                contentWarningToggle.click();
            }
            await nextFrame();
            await nextFrame();
            const before = measure(composer);
            contentWarningToggle?.click();
            await nextFrame();
            await nextFrame();
            const off = measure(composer);
            window.scrollTo(0, 300);
            await nextFrame();
            const after = measure(composer);
            return { initial, before, off, after };
        };

        return create();
    });

    expect(result.initial.reason).toBeNull();
    expect(result.before.reason).not.toBeNull();
    expect(result.off.reason).toBeNull();
    expect(result.before.footer).not.toBeNull();
    expect(result.before.buttonBar).not.toBeNull();
    expect(result.before.position).toBe("absolute");
    for (const item of [result.before.footer, result.before.buttonBar, result.before.reason]) {
        expect(item!.left).toBeGreaterThanOrEqual(result.before.component.left - 1);
        expect(item!.right).toBeLessThanOrEqual(result.before.component.right + 1);
        expect(item!.bottom).toBeLessThanOrEqual(result.before.component.bottom + 1);
    }
    expect(result.after.footer!.top - result.before.footer!.top).toBeLessThan(-200);
});

test("preserves the connected component after hiding and redisplaying its parent", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async () => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        document.body.innerHTML = `
            <div id="mount-wrapper">
                <div id="mount" style="height: 420px; width: 360px"></div>
            </div>
        `;

        const mount = document.querySelector<HTMLDivElement>("#mount")!;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
        };
        composer.style.display = "block";
        composer.style.height = "100%";
        mount.append(composer);
        await composer.whenReady();
        (window as Window & { __hiddenRedisplayComposer?: HTMLElement }).__hiddenRedisplayComposer = composer;
    });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    await expect(editor).toBeVisible();
    await editor.click();
    await editor.pressSequentially("hidden parent keeps this draft");
    await expect(editor).toHaveText("hidden parent keeps this draft");

    const before = await composer.evaluate((element) => {
        const shadow = element.shadowRoot!;
        const rect = (selector: string) => shadow.querySelector<HTMLElement>(selector)!.getBoundingClientRect().toJSON();
        const component = element.getBoundingClientRect().toJSON();
        return {
            component,
            editor: rect(".tiptap-editor"),
            footer: rect(".footer-bar"),
            buttonBar: rect(".footer-button-bar"),
        };
    });

    await page.locator("#mount-wrapper").evaluate((wrapper) => {
        (wrapper as HTMLElement).style.display = "none";
    });
    await expect(page.locator("#mount-wrapper")).toBeHidden();
    expect(await composer.evaluate((element) => ({
        isConnected: element.isConnected,
        sameInstance: element === (window as Window & { __hiddenRedisplayComposer?: HTMLElement }).__hiddenRedisplayComposer,
        width: element.getBoundingClientRect().width,
        height: element.getBoundingClientRect().height,
    }))).toEqual({ isConnected: true, sameInstance: true, width: 0, height: 0 });

    await page.locator("#mount-wrapper").evaluate((wrapper) => {
        (wrapper as HTMLElement).style.display = "";
    });
    await expect(page.locator("#mount-wrapper")).toBeVisible();
    await expect(composer).toBeVisible();
    await expect(editor).toBeVisible();
    await expect(composer.locator(".ehagaki-web-component-shell")).toBeVisible();
    await expect(composer.locator(".footer-bar")).toBeVisible();
    await expect(composer.locator(".footer-button-bar")).toBeVisible();
    await expect.poll(() => composer.evaluate((element) => {
        const shadow = element.shadowRoot!;
        const component = element.getBoundingClientRect();
        const editorSurface = shadow.querySelector<HTMLElement>(".tiptap-editor")!.getBoundingClientRect();
        const footer = shadow.querySelector<HTMLElement>(".footer-bar")!.getBoundingClientRect();
        const buttonBar = shadow.querySelector<HTMLElement>(".footer-button-bar")!.getBoundingClientRect();
        return [component, editorSurface, footer, buttonBar].every((rect) =>
            rect.width > 0 && rect.height > 0
            && rect.left >= component.left - 1
            && rect.right <= component.right + 1
            && rect.top >= component.top - 1
            && rect.bottom <= component.bottom + 1,
        );
    })).toBe(true);

    expect(await composer.evaluate((element) => element === (window as Window & {
        __hiddenRedisplayComposer?: HTMLElement;
    }).__hiddenRedisplayComposer)).toBe(true);
    await expect(editor).toHaveText("hidden parent keeps this draft");
    await editor.press("End");
    await editor.pressSequentially(" and accepts more input");
    await expect(editor).toHaveText("hidden parent keeps this draft and accepts more input");

    const after = await composer.evaluate((element) => {
        const shadow = element.shadowRoot!;
        const rect = (selector: string) => shadow.querySelector<HTMLElement>(selector)!.getBoundingClientRect().toJSON();
        return {
            component: element.getBoundingClientRect().toJSON(),
            editor: rect(".tiptap-editor"),
            footer: rect(".footer-bar"),
            buttonBar: rect(".footer-button-bar"),
        };
    });
    expect(after.component.width).toBeCloseTo(before.component.width, 0);
    expect(after.component.height).toBeCloseTo(before.component.height, 0);
    expect(after.editor.height).toBeGreaterThan(0);
    expect(after.footer.height).toBeGreaterThan(0);
    expect(after.buttonBar.height).toBeGreaterThan(0);
});

test("preserves composer geometry after repeated destroy and recreate", async ({ page }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    await page.goto(hostOrigin);
    const result = await page.evaluate(async () => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        document.body.innerHTML = `
            <div style="height: 800px">before</div>
            <div id="mount" style="height: 420px; width: 360px"></div>
            <div style="height: 800px">after</div>
        `;

        const mount = document.querySelector<HTMLDivElement>("#mount")!;
        const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        const rect = (element: Element | null) => {
            if (!(element instanceof HTMLElement)) return null;
            const value = element.getBoundingClientRect();
            return {
                top: value.top,
                bottom: value.bottom,
                width: value.width,
                height: value.height,
            };
        };
        const measure = (composer: HTMLElement) => {
            const shadow = composer.shadowRoot!;
            return {
                component: rect(composer),
                main: rect(shadow.querySelector("main")),
                composerScrollRegion: rect(shadow.querySelector(".composer-scroll-region")),
                composerScrollContent: rect(shadow.querySelector(".composer-scroll-content")),
                postEditor: rect(shadow.querySelector("[data-post-editor-root]")),
                editorContainer: rect(shadow.querySelector(".editor-container")),
                editorSurface: rect(shadow.querySelector(".tiptap-editor")),
                footer: rect(shadow.querySelector(".footer-bar")),
                buttonBar: rect(shadow.querySelector(".footer-button-bar")),
            };
        };
        const create = async () => {
            mount.replaceChildren();
            const composer = document.createElement("ehagaki-composer") as HTMLElement & {
                whenReady(): Promise<void>;
            };
            composer.style.display = "block";
            composer.style.height = "100%";
            mount.append(composer);
            await composer.whenReady();
            for (let frame = 0; frame < 10; frame += 1) {
                await nextFrame();
            }
            return measure(composer);
        };

        const containerInitial = await create();
        const containerRecreated = await create();
        const containerRecreatedAgain = await create();
        return {
            containerInitial,
            containerRecreated,
            containerRecreatedAgain,
        };
    });

    const requiredGeometry = [
        "component",
        "main",
        "composerScrollRegion",
        "composerScrollContent",
        "postEditor",
        "editorContainer",
        "editorSurface",
        "footer",
        "buttonBar",
    ] as const;
    expect(pageErrors).toEqual([]);
    const assertGeometry = (label: string, snapshot: typeof result.containerInitial) => {
        for (const key of requiredGeometry) {
            expect(snapshot[key], `${label}: ${key} should be present`).not.toBeNull();
            expect(snapshot[key]!.height, `${label}: ${key} should retain a visible height`).toBeGreaterThan(0);
        }
    };
    const expectSameGeometry = (
        initial: typeof result.containerInitial,
        recreated: typeof result.containerInitial,
    ) => {
        for (const key of requiredGeometry) {
            expect(recreated[key]!.height, `${key} height should survive recreate`)
                .toBeCloseTo(initial[key]!.height, 0);
        }
    };

    for (const [label, snapshot] of Object.entries(result)) {
        assertGeometry(label, snapshot);
    }
    expectSameGeometry(result.containerInitial, result.containerRecreated);
    expectSameGeometry(result.containerInitial, result.containerRecreatedAgain);
});

test("loads app-owned icons from the component asset base instead of the host", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async () => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
        };
        composer.setAttribute("asset-base", `${window.__componentOrigin}/`);
        document.body.append(composer);
        await composer.whenReady();
        const shadow = composer.shadowRoot!;
        await new Promise<void>((resolve) => {
            const selectors = [
                "svg.site-icon",
                "a.site-icon-link",
                ".trash-icon",
                ".login-icon",
                ".settings-icon",
            ];
            const observer = new MutationObserver(() => {
                if (selectors.every((selector) => shadow.querySelector(selector))) {
                    observer.disconnect();
                    resolve();
                }
            });
            observer.observe(shadow, { childList: true, subtree: true });
            if (selectors.every((selector) => shadow.querySelector(selector))) {
                observer.disconnect();
                resolve();
            }
        });
        const mascot = shadow.querySelector<SVGElement>("svg.site-icon");
        const siteIconLink = shadow.querySelector<HTMLAnchorElement>("a.site-icon-link")!;
        const masks = [
            shadow.querySelector<HTMLElement>(".trash-icon")!,
            shadow.querySelector<HTMLElement>(".login-icon")!,
            shadow.querySelector<HTMLElement>(".settings-icon")!,
        ].map((icon) => getComputedStyle(icon).maskImage);
        return {
            hasInlineMascot: mascot !== null,
            masks,
            siteIconHrefAttribute: siteIconLink.getAttribute("href"),
            siteIconHref: siteIconLink.href,
            siteIconTarget: siteIconLink.getAttribute("target"),
            siteIconRel: siteIconLink.getAttribute("rel"),
        };
    });

    expect(result.hasInlineMascot).toBe(true);
    expect(result.siteIconHrefAttribute).toBe("https://lokuyow.github.io/ehagaki/");
    expect(result.siteIconHref).toBe("https://lokuyow.github.io/ehagaki/");
    expect(result.siteIconTarget).toBe("_blank");
    expect(result.siteIconRel).toBe("noopener noreferrer");
    expect(result.siteIconHref).not.toContain(hostOrigin);
    for (const mask of result.masks) {
        expect(mask).not.toBe("none");
        expect(mask).toContain(componentOrigin);
    }
    expect([...hostRequests].some((path) =>
        path.startsWith("/icons/"))).toBe(false);
    await expect.poll(
        () => [...componentRequests].some((path) => path.startsWith("/icons/")),
        { message: "component server should receive a request for an app-owned mask icon" },
    ).toBe(true);
});

test("rejects a second connected component and releases the slot after disconnect", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async () => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const first = document.createElement("ehagaki-composer") as HTMLElement & { whenReady(): Promise<void> };
        document.body.append(first);
        await first.whenReady();
        const second = document.createElement("ehagaki-composer") as HTMLElement & { whenReady(): Promise<void> };
        const errors: string[] = [];
        second.addEventListener("ehagaki-initialization-error", (event) => errors.push((event as CustomEvent).detail.code));
        document.body.append(second);
        const secondReady = await second.whenReady().then(
            () => ({ resolved: true, errorName: null }),
            (error) => ({ resolved: false, errorName: error.name }),
        );
        first.remove();
        const replacement = document.createElement("ehagaki-composer") as HTMLElement & { whenReady(): Promise<void> };
        document.body.append(replacement);
        await replacement.whenReady();
        return { errors, secondReady, replacementReady: !!replacement.shadowRoot };
    });

    expect(result.errors).toEqual(["multiple_instances_unsupported"]);
    expect(result.secondReady).toEqual({ resolved: false, errorName: "multiple_instances_unsupported" });
    expect(result.replacementReady).toBe(true);
});

test("applies Button variants and host theme classes inside the Shadow DOM", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async () => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            setSettings(value: { themeMode: "light" | "dark" }): Promise<string[]>;
        };
        document.body.append(composer);
        await composer.whenReady();
    });
    await page.waitForFunction(() => {
        const shadow = document.querySelector("ehagaki-composer")?.shadowRoot;
        return !!shadow?.querySelector("button.primary.content-iconText")
            && !!shadow.querySelector("button.default:not(.footer-setting-shortcut-button)")
            && !!shadow.querySelector(".footer-bar button");
    });

    const result = await page.evaluate(async () => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & {
            setSettings(value: { themeMode: "light" | "dark" }): Promise<string[]>;
        };
        const shadow = composer.shadowRoot!;
        const primary = shadow.querySelector<HTMLButtonElement>("button.primary.content-iconText")!;
        const defaultButton = shadow.querySelector<HTMLButtonElement>("button.default:not(.footer-setting-shortcut-button)")!;
        primary.querySelector(".svg-icon")!.classList.remove("login-icon");
        defaultButton.classList.remove("circle", "square", "content-icon");

        await composer.setSettings({ themeMode: "light" });
        const appRoot = shadow.querySelector<HTMLElement>(".ehagaki-app-root")!;
        const lightAppTextColor = getComputedStyle(appRoot).color;
        const lightHostClass = composer.classList.contains("light");

        await composer.setSettings({ themeMode: "dark" });
        const darkAppTextColor = getComputedStyle(appRoot).color;

        return {
            primaryPadding: getComputedStyle(primary).padding,
            primaryFontWeight: getComputedStyle(primary).fontWeight,
            primaryIconWidth: getComputedStyle(primary.querySelector(".svg-icon")!).width,
            defaultPadding: getComputedStyle(defaultButton).padding,
            lightHostClass,
            darkHostClass: composer.classList.contains("dark"),
            lightAppTextColor,
            darkAppTextColor,
        };
    });

    expect(result.primaryPadding).toBe("12px 18px 12px 14px");
    expect(result.primaryFontWeight).toBe("500");
    expect(result.primaryIconWidth).toBe("28px");
    expect(result.defaultPadding).toBe("8px 12px");
    expect(result.lightHostClass).toBe(true);
    expect(result.darkHostClass).toBe(true);
    expect(result.lightAppTextColor).not.toBe("rgba(0, 0, 0, 0)");
    expect(result.darkAppTextColor).not.toBe(result.lightAppTextColor);
});

test("applies the common desktop hover colors inside the Shadow DOM", async ({ page, isMobile }) => {
    test.skip(isMobile, "Common hover styles are intentionally disabled on touch projects.");
    await page.goto(hostOrigin);
    await page.evaluate(async () => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            setSettings(value: { themeMode: "light" }): Promise<string[]>;
        };
        document.body.append(composer);
        await composer.whenReady();
        await composer.setSettings({ themeMode: "light" });
    });

    const settingsButton = page.locator("ehagaki-composer").locator("button.settings-btn");
    await expect(settingsButton).toBeVisible();
    const before = await settingsButton.evaluate((button) => {
        const icon = button.querySelector<HTMLElement>(".svg-icon")!;
        const buttonStyle = getComputedStyle(button);
        return {
            background: buttonStyle.backgroundColor,
            color: buttonStyle.color,
            iconBackground: getComputedStyle(icon).backgroundColor,
        };
    });
    await settingsButton.hover();
    const readHoverColors = () => settingsButton.evaluate((button) => {
        const icon = button.querySelector<HTMLElement>(".svg-icon")!;
        const buttonStyle = getComputedStyle(button);
        return {
            background: buttonStyle.backgroundColor,
            color: buttonStyle.color,
            iconBackground: getComputedStyle(icon).backgroundColor,
        };
    });
    const hoverCapabilities = await page.evaluate(() => ({
        hover: window.matchMedia('(hover: hover)').matches,
        finePointer: window.matchMedia('(pointer: fine)').matches,
    }));
    if (!hoverCapabilities.hover || !hoverCapabilities.finePointer) {
        expect(await readHoverColors()).toEqual(before);
        return;
    }
    try {
        await expect.poll(async () => {
            const after = await readHoverColors();
            return [after.background !== before.background, after.color !== before.color, after.iconBackground !== before.iconBackground];
        }).toEqual([true, true, true]);
    } catch (error) {
        const after = await readHoverColors();
        const hoverState = await settingsButton.evaluate((button) => {
            const root = button.getRootNode();
            return {
                hoverMatches: Number(button.matches(':hover')),
                hoverMedia: Number(window.matchMedia('(hover: hover)').matches),
                pointerFine: Number(window.matchMedia('(pointer: fine)').matches),
                settingsButtonDisabled: Number((button as HTMLButtonElement).disabled),
                hostLightClass: Number(root instanceof ShadowRoot && root.host.classList.contains('light')),
            };
        });
        console.log('CI_METRICS ' + JSON.stringify({
            testLine: 2082,
            backgroundChanged: Number(after.background !== before.background),
            colorChanged: Number(after.color !== before.color),
            iconBackgroundChanged: Number(after.iconBackground !== before.iconBackground),
            ...hoverState,
        }));
        throw error;
    }
});

test("applies Button styles inside a Portal dialog in the Shadow DOM", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async () => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            setSettings(value: { themeMode: "light" | "dark" }): Promise<string[]>;
        };
        document.body.append(composer);
        await composer.whenReady();
        await composer.setSettings({ themeMode: "light" });
        composer.shadowRoot!.querySelector<HTMLButtonElement>("button.login-btn")!.click();
    });
    await page.waitForFunction(() => {
        const shadow = document.querySelector("ehagaki-composer")?.shadowRoot;
        const overlay = shadow?.querySelector('.ehagaki-web-component-overlays');
        return !!overlay?.querySelector(".login-dialog");
    });

    await page.evaluate(() => {
        const shadow = document.querySelector("ehagaki-composer")!.shadowRoot!;
        const overlay = shadow.querySelector<HTMLElement>('.ehagaki-web-component-overlays')!;
        overlay.querySelector<HTMLDetailsElement>(".remote-signer-details")!.open = true;
    });
    await page.waitForFunction(() =>
        !!document.querySelector("ehagaki-composer")?.shadowRoot
            ?.querySelector('.ehagaki-web-component-overlays [data-testid="nostrconnect-regenerate"]'),
    );
    const lightResult = await page.evaluate(() => {
        const shadow = document.querySelector("ehagaki-composer")!.shadowRoot!;
        const overlay = shadow.querySelector<HTMLElement>('.ehagaki-web-component-overlays')!;
        const primary = overlay.querySelector<HTMLButtonElement>(
            '[data-testid="nostrconnect-regenerate"]',
        )!;
        const secondary = overlay.querySelector<HTMLButtonElement>(
            ".nostrconnect-relay-editor-actions button.outline",
        )!;
        return {
            dialogInOverlay: overlay.contains(primary) && overlay.contains(secondary),
            primaryPadding: getComputedStyle(primary).padding,
            primaryBackground: getComputedStyle(primary).backgroundColor,
            secondaryPadding: getComputedStyle(secondary).padding,
            secondaryBorderTopWidth: getComputedStyle(secondary).borderTopWidth,
            secondaryBackground: getComputedStyle(secondary).backgroundColor,
            dialogBackground: getComputedStyle(
                overlay.querySelector<HTMLElement>(".login-dialog")!,
            ).backgroundColor,
        };
    });

    expect(lightResult.dialogInOverlay).toBe(true);
    expect(lightResult.primaryPadding).toBe("8px 12px");
    expect(lightResult.primaryBackground).not.toBe("rgba(0, 0, 0, 0)");
    expect(lightResult.secondaryPadding).toBe("8px 12px");
    expect(lightResult.secondaryBorderTopWidth).toBe("1px");

    const darkDialogBackground = await page.evaluate(async () => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & {
            setSettings(value: { themeMode: "dark" }): Promise<string[]>;
        };
        await composer.setSettings({ themeMode: "dark" });
        return getComputedStyle(
            composer.shadowRoot!.querySelector<HTMLElement>(
                '.ehagaki-web-component-overlays .login-dialog',
            )!,
        ).backgroundColor;
    });
    expect(darkDialogBackground).not.toBe(lightResult.dialogBackground);
});

test("offers NIP-07, NIP-46 and read-only public key login without rendering local nsec login UI", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async (pubkeyHex) => {
        window.nostr = {
            getPublicKey: async () => pubkeyHex,
            signEvent: async (event: any) => ({ ...event, id: "66".repeat(32), sig: "77".repeat(64) }),
        };
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
        };
        composer.style.width = "360px";
        composer.style.height = "600px";
        document.body.append(composer);
        await composer.whenReady();
    }, testPubkeyHex);

    await page.waitForFunction(() =>
        !!document.querySelector("ehagaki-composer")?.shadowRoot?.querySelector("button.login-btn"),
    );
    await page.evaluate(() => {
        document.querySelector("ehagaki-composer")!.shadowRoot!
            .querySelector<HTMLButtonElement>("button.login-btn")!.click();
    });
    await page.waitForFunction(() =>
        !!document.querySelector("ehagaki-composer")?.shadowRoot
            ?.querySelector('.ehagaki-web-component-overlays .login-dialog'),
    );
    const result = await page.evaluate(() => {
        const composer = document.querySelector("ehagaki-composer")!;
        const shadow = composer.shadowRoot!;
        const overlay = shadow.querySelector<HTMLElement>('.ehagaki-web-component-overlays')!;
        const dialog = overlay.querySelector<HTMLElement>(".login-dialog")!;
        const componentRect = composer.getBoundingClientRect();
        const dialogRect = dialog.getBoundingClientRect();
        return {
            secretInputCount: dialog.querySelectorAll('#secretKey, input[placeholder="nsec1... / ncryptsec1..."]').length,
            secretSectionCount: dialog.querySelectorAll(".secret-key-section").length,
            publicKeyInputType: dialog.querySelector<HTMLInputElement>("#publicKeyLogin")?.type ?? null,
            nip07Visible: !!dialog.querySelector(".nip07-login-button"),
            nip07Enabled: !dialog.querySelector<HTMLButtonElement>(".nip07-login-button")?.disabled,
            nip46Visible: !!dialog.querySelector(".nostrconnect-open-btn"),
            hasAddedWarning: /Web Component.*秘密鍵|秘密鍵.*入力しない/.test(dialog.textContent ?? ""),
            fitsComponent:
                dialogRect.left >= componentRect.left - 1
                && dialogRect.right <= componentRect.right + 1
                && dialogRect.top >= componentRect.top - 1
                && dialogRect.bottom <= componentRect.bottom + 1,
        };
    });

    expect(result).toEqual({
        secretInputCount: 0,
        secretSectionCount: 0,
        publicKeyInputType: "text",
        nip07Visible: true,
        nip07Enabled: true,
        nip46Visible: true,
        hasAddedWarning: false,
        fitsComponent: true,
    });
});

test("signs in with a read-only npub and restores it after reload without storing a secret", async ({ page }) => {
    const npub = nip19.npubEncode(testPubkeyHex);
    const mount = () => page.evaluate(async () => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
        };
        composer.style.width = "360px";
        composer.style.height = "600px";
        document.body.append(composer);
        await composer.whenReady();
    });

    await page.goto(hostOrigin);
    await mount();
    await page.waitForFunction(() =>
        !!document.querySelector("ehagaki-composer")?.shadowRoot?.querySelector("button.login-btn"),
    );
    await page.evaluate(() => {
        document.querySelector("ehagaki-composer")!.shadowRoot!
            .querySelector<HTMLButtonElement>("button.login-btn")!.click();
    });
    const input = page.locator("ehagaki-composer").locator("#publicKeyLogin");
    await expect(input).toBeVisible();
    await input.fill(npub);
    await input.press("Enter");

    await expect.poll(() => page.evaluate((prefix) =>
        JSON.parse(localStorage.getItem(`${prefix}nostr-accounts`) ?? "[]")
            .map((account: { pubkeyHex: string; type: string }) => [account.pubkeyHex, account.type]),
    componentStoragePrefix)).toEqual([[testPubkeyHex, "npub"]]);
    await expect.poll(() => page.evaluate((prefix) =>
        Object.keys(localStorage).filter((key) => key.startsWith(`${prefix}nostr-secret-key`)),
    componentStoragePrefix)).toEqual([]);

    await page.reload();
    await mount();
    await page.waitForFunction(() =>
        !!document.querySelector("ehagaki-composer")?.shadowRoot?.querySelector(".profile-display"),
    );
    expect(await page.evaluate(() =>
        !!document.querySelector("ehagaki-composer")?.shadowRoot?.querySelector("button.login-btn"),
    )).toBe(false);
    expect(await page.evaluate((prefix) => localStorage.getItem(`${prefix}nostr-active-account`), componentStoragePrefix))
        .toBe(testPubkeyHex);
});

test("cleans only legacy Web Component nsec state and restores the remaining NIP-07 account", async ({ page }) => {
    await page.goto(hostOrigin);
    const nsecPubkey = "aa".repeat(32);
    const nip46Pubkey = "bb".repeat(32);
    await page.evaluate(async ({ componentStoragePrefix, nsecPubkey, nip07Pubkey, nip46Pubkey }) => {
        window.nostr = {
            getPublicKey: async () => nip07Pubkey,
            signEvent: async (event: any) => ({ ...event, id: "88".repeat(32), sig: "99".repeat(64) }),
        };
        localStorage.setItem(
            `${componentStoragePrefix}nostr-accounts`,
            JSON.stringify([
                { pubkeyHex: nsecPubkey, type: "nsec", addedAt: 1 },
                { pubkeyHex: nip07Pubkey, type: "nip07", addedAt: 2 },
                { pubkeyHex: nip46Pubkey, type: "nip46", addedAt: 3 },
            ]),
        );
        localStorage.setItem(`${componentStoragePrefix}nostr-active-account`, nsecPubkey);
        localStorage.setItem(`${componentStoragePrefix}nostr-secret-key`, "legacy-component-credential");
        localStorage.setItem(`${componentStoragePrefix}nostr-secret-key-${nsecPubkey}`, "managed-component-credential");
        localStorage.setItem(`${componentStoragePrefix}nostr-nip46-session-${nip46Pubkey}`, "nip46-session-sentinel");
        localStorage.setItem(`${componentStoragePrefix}component-sentinel`, "keep");

        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
        };
        document.body.append(composer);
        await composer.whenReady();
    }, {
        componentStoragePrefix,
        nsecPubkey,
        nip07Pubkey: testPubkeyHex,
        nip46Pubkey,
    });

    await page.waitForFunction(() =>
        !!document.querySelector("ehagaki-composer")?.shadowRoot?.querySelector(".profile-display"),
    );
    const result = await page.evaluate(({ componentStoragePrefix, nsecPubkey, nip46Pubkey, sentinels }) => ({
        accounts: JSON.parse(localStorage.getItem(`${componentStoragePrefix}nostr-accounts`) ?? "[]"),
        activeAccount: localStorage.getItem(`${componentStoragePrefix}nostr-active-account`),
        legacyCredential: localStorage.getItem(`${componentStoragePrefix}nostr-secret-key`),
        managedCredential: localStorage.getItem(`${componentStoragePrefix}nostr-secret-key-${nsecPubkey}`),
        nip46Session: localStorage.getItem(`${componentStoragePrefix}nostr-nip46-session-${nip46Pubkey}`),
        componentSentinel: localStorage.getItem(`${componentStoragePrefix}component-sentinel`),
        rawHostValues: Object.fromEntries(
            Object.keys(sentinels).map((key) => [key, localStorage.getItem(key)]),
        ),
    }), { componentStoragePrefix, nsecPubkey, nip46Pubkey, sentinels });

    expect(result.accounts).toEqual([
        { pubkeyHex: testPubkeyHex, type: "nip07", addedAt: 2 },
        { pubkeyHex: nip46Pubkey, type: "nip46", addedAt: 3 },
    ]);
    expect(result.activeAccount).toBe(testPubkeyHex);
    expect(result.legacyCredential).toBeNull();
    expect(result.managedCredential).toBeNull();
    expect(result.nip46Session).toBe("nip46-session-sentinel");
    expect(result.componentSentinel).toBe("keep");
    expect(result.rawHostValues).toEqual(sentinels);
});

test("keeps authenticated profile and post history dialogs inside the component", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentStoragePrefix, testPubkeyHex }) => {
        window.nostr = {
            getPublicKey: async () => testPubkeyHex,
            signEvent: async (event: any) => ({ ...event, id: "22".repeat(32), sig: "33".repeat(64) }),
        };
        localStorage.setItem(
            `${componentStoragePrefix}nostr-accounts`,
            JSON.stringify([{ pubkeyHex: testPubkeyHex, type: "nip07", addedAt: 1 }]),
        );
        localStorage.setItem(`${componentStoragePrefix}nostr-active-account`, testPubkeyHex);
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
        };
        composer.setAttribute("asset-base", `${window.__componentOrigin}/`);
        composer.style.width = "360px";
        composer.style.height = "520px";
        document.body.append(composer);
        await composer.whenReady();
    }, { componentStoragePrefix, testPubkeyHex });

    const composer = page.locator("ehagaki-composer");
    const profileButton = composer.locator(".profile-display");
    await expect(profileButton).toBeVisible();
    await profileButton.click();
    const profileDialog = composer.locator(".profile-dialog");
    const dialogOverlay = composer.locator(".ehagaki-web-component-overlays .dialog-overlay");
    await expect(profileDialog).toBeVisible();
    await expect(dialogOverlay).toBeVisible();
    const profile = await composer.evaluate((element) => {
        const overlayRoot = element.shadowRoot!.querySelector<HTMLElement>(".ehagaki-web-component-overlays")!;
        const rect = (element: Element | null) => {
            if (!(element instanceof HTMLElement)) return null;
            const value = element.getBoundingClientRect();
            return { top: value.top, bottom: value.bottom, left: value.left, right: value.right };
        };
        const profileDialog = overlayRoot.querySelector<HTMLElement>(".profile-dialog");
        const profileOverlay = overlayRoot.querySelector<HTMLElement>(".dialog-overlay");
        const profileIds = Array.from(overlayRoot.querySelectorAll<HTMLElement>(".profile-info-text"));
        const profileCopyButtons = Array.from(overlayRoot.querySelectorAll<HTMLButtonElement>(".profile-info-content .copy-button"));
        const profile = {
            dialog: rect(profileDialog),
            overlay: rect(profileOverlay),
            wrapped: profileIds.some((element) => element.getBoundingClientRect().height > 20),
            idsFit: profileIds.every((element) => element.scrollWidth <= element.clientWidth),
            copyButtonsFit: profileCopyButtons.every((element) => element.getBoundingClientRect().width >= 40),
        };
        return profile;
    });

    // The profile panel has no close button; the footer profile toggle closes it.
    await expect(profileDialog.locator(".modal-close")).toHaveCount(0);
    await profileButton.click();
    await expect(profileDialog).toBeHidden();
    const historyButton = composer.locator(".post-history-btn");
    await expect(historyButton).toBeVisible();
    await historyButton.click();
    const historyDialog = composer.locator(".post-history-dialog");
    await expect(historyDialog).toBeVisible();
    await expect(dialogOverlay).toBeVisible();
    await expect(historyDialog.locator(".post-history-container")).toBeVisible();
    await expect(historyDialog.locator(".dialog-footer")).toHaveCount(0);
    await expect(historyButton).toHaveAttribute("aria-pressed", "true");
    // The panel slides up while it opens; measure its place after that.
    await historyDialog.evaluate(async (node) => { await Promise.all(node.getAnimations().map((animation) => animation.finished)); });
    const history = await composer.evaluate((element) => {
        const overlayRoot = element.shadowRoot!.querySelector<HTMLElement>(".ehagaki-web-component-overlays")!;
        const rect = (element: Element | null) => {
            if (!(element instanceof HTMLElement)) return null;
            const value = element.getBoundingClientRect();
            return { top: value.top, bottom: value.bottom, left: value.left, right: value.right };
        };
        const historyDialog = overlayRoot.querySelector<HTMLElement>(".post-history-dialog");
        const historyOverlay = overlayRoot.querySelector<HTMLElement>(".dialog-overlay");
        const historyList = overlayRoot.querySelector<HTMLElement>(".post-history-container");
        const historyFooter = element.shadowRoot!.querySelector<HTMLElement>(".footer-bar");
        const history = {
            dialog: rect(historyDialog),
            overlay: rect(historyOverlay),
            list: rect(historyList),
            footer: rect(historyFooter),
            listScrollHeight: historyList?.scrollHeight ?? 0,
            listClientHeight: historyList?.clientHeight ?? 0,
        };
        return history;
    });
    // A real press lasts longer than the outside-interaction debounce (10 ms), so hold the button.
    // The footer history toggle closes the panel.
    await historyButton.click({ delay: 50 });
    await expect(historyDialog).toBeHidden();
    await expect(historyButton).toHaveAttribute("aria-pressed", "false");

    const result = {
        component: await composer.evaluate((element) => {
            const value = element.getBoundingClientRect();
            return { top: value.top, bottom: value.bottom, left: value.left, right: value.right };
        }),
        profile,
        history,
    };

    expect(result.profile.dialog).not.toBeNull();
    expect(result.profile.overlay).not.toBeNull();
    expect(result.profile.wrapped).toBe(true);
    expect(result.profile.idsFit).toBe(true);
    expect(result.profile.copyButtonsFit).toBe(true);
    const component = result.component!;
    for (const surface of [result.profile.dialog, result.profile.overlay, result.history.dialog, result.history.overlay]) {
        expect(surface!.left).toBeGreaterThanOrEqual(component.left - 1);
        expect(surface!.right).toBeLessThanOrEqual(component.right + 1);
    }
    for (const surface of [result.profile.dialog, result.profile.overlay]) {
        expect(surface!.top).toBeGreaterThanOrEqual(component.top - 1);
        expect(surface!.bottom).toBeLessThanOrEqual(component.bottom + 1);
    }
    expect(result.history.dialog!.top).toBeCloseTo(component.top, 0);
    // The panel stops at the app footer, which stays at the bottom of the component.
    expect(result.history.footer!.bottom).toBeCloseTo(component.bottom, 0);
    expect(result.history.dialog!.bottom).toBeCloseTo(result.history.footer!.top, 0);
    expect(result.history.list!.bottom).toBeCloseTo(result.history.footer!.top, 0);
    expect(result.history.listScrollHeight).toBeLessThanOrEqual(result.history.listClientHeight + 1);
    // The History preference is runtime-local and stays inside the component Storage namespace.
    await historyButton.click();
    await expect(historyDialog).toBeVisible();
    await historyDialog.getByRole("tab", { name: /^(メディア|Media)$/ }).click();
    await expect(historyDialog.getByRole("tab", { name: /^(メディア|Media)$/ })).toHaveAttribute("aria-selected", "true");
    await expect(historyDialog.locator(".post-history-container")).toHaveCount(0);
    expect(await page.evaluate(prefix => localStorage.getItem(prefix + "historyActiveTab"), componentStoragePrefix)).toBe("media");
    expect(await page.evaluate(() => localStorage.getItem("historyActiveTab"))).toBeNull();
    await composer.evaluate(element => { (element as HTMLElement).style.width = "320px"; });
    expect(await historyDialog.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await expect(historyDialog.locator(".media-management .loading-placeholder")).toHaveCount(0);
    await page.screenshot({ path: test.info().outputPath("history-media-full-320.png") });
    await historyButton.click({ delay: 50 });
    await expect(historyDialog).toBeHidden();
    await composer.locator(".post-history-btn").click();
    await expect(composer.locator(".post-history-dialog").getByRole("tab", { name: /^(メディア|Media)$/ })).toHaveAttribute("aria-selected", "true");
    await expect(composer.locator(".post-history-container")).toHaveCount(0);

});

test("restores Web Component image focus without using browser history", async ({ page }) => {
    const imageBody = Buffer.from(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
        "base64",
    );
    await page.route("**/web-component-focus-image.jpg", (route) =>
        route.fulfill({
            status: 200,
            contentType: "image/png",
            body: imageBody,
        }),
    );
    await page.goto(hostOrigin);

    await page.evaluate(async () => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
        };
        composer.style.width = "360px";
        composer.style.height = "520px";
        document.body.append(composer);
        await composer.whenReady();
        const shadow = composer.shadowRoot!;
        // The public embed API has no media-insertion method; exercise the
        // component's real image-fullscreen ingress from a Shadow DOM image button.
        const imageButton = document.createElement("button");
        imageButton.type = "button";
        imageButton.className = "web-component-focus-image";
        imageButton.setAttribute("aria-label", "Focus image");
        const image = document.createElement("img");
        image.src = `${location.origin}/web-component-focus-image.jpg`;
        image.alt = "Focus image";
        imageButton.append(image);
        imageButton.addEventListener("click", () => {
            window.dispatchEvent(new CustomEvent("image-fullscreen-request", {
                detail: { src: image.src, alt: image.alt },
            }));
        });
        shadow.append(imageButton);
    });

    const composer = page.locator("ehagaki-composer");
    const image = composer.locator(".web-component-focus-image");
    await expect(composer.locator(".tiptap-editor")).toBeVisible();
    const beforeOpen = await page.evaluate(() => ({
        length: history.length,
        state: history.state,
    }));
    await image.focus();
    await expect(image).toBeFocused();
    await image.press("Enter");
    await expect(composer.locator(".ehagaki-pswp")).toBeVisible();
    const duringViewer = await page.evaluate(() => ({
        length: history.length,
        state: history.state,
    }));
    expect(duringViewer).toEqual(beforeOpen);

    await page.keyboard.press("Escape");
    await expect(composer.locator(".ehagaki-pswp")).toBeHidden();
    await expect(image).toBeFocused();
    const afterClose = await page.evaluate(() => ({
        length: history.length,
        state: history.state,
    }));
    expect(afterClose).toEqual(beforeOpen);
});

test("keeps a large Web Component post history list scrolling above its footer", async ({ page }) => {
    await page.goto(hostOrigin);
    const setup = await page.evaluateHandle(async ({ componentStoragePrefix, testPubkeyHex }) => {
        window.nostr = {
            getPublicKey: async () => testPubkeyHex,
            signEvent: async (event: any) => ({ ...event, id: "44".repeat(32), sig: "55".repeat(64) }),
        };
        localStorage.setItem(
            `${componentStoragePrefix}nostr-accounts`,
            JSON.stringify([{ pubkeyHex: testPubkeyHex, type: "nip07", addedAt: 1 }]),
        );
        localStorage.setItem(`${componentStoragePrefix}nostr-active-account`, testPubkeyHex);
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            setSettings(value: { themeMode: "light" }): Promise<string[]>;
        };
        composer.style.width = "360px";
        composer.style.height = "520px";
        document.body.append(composer);
        await composer.whenReady();
        await composer.setSettings({ themeMode: "light" });
        const shadow = composer.shadowRoot!;
        const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        for (let frame = 0; frame < 8; frame += 1) await nextFrame();
        const postHistoryButton = shadow.querySelector<HTMLButtonElement>(".post-history-btn");
        const settingsButton = shadow.querySelector<HTMLButtonElement>(".settings-btn")!;
        const profileButton = shadow.querySelector<HTMLButtonElement>(".profile-display");
        if (!postHistoryButton || !profileButton) {
            throw new Error("authenticated footer buttons did not render");
        }
        composer.style.setProperty("--ehagaki-base-color", "#d9e8f2");
        await nextFrame();
        const profileStyle = getComputedStyle(profileButton);
        const buttonColors = {
            postHistory: getComputedStyle(postHistoryButton).backgroundColor,
            settings: getComputedStyle(settingsButton).backgroundColor,
            profile: profileStyle.backgroundColor,
            profileToken: profileStyle.getPropertyValue("--btn-bg").trim(),
            profileEditorToken: profileStyle.getPropertyValue("--surface-editor").trim(),
            postHistoryToken: getComputedStyle(postHistoryButton).getPropertyValue("--btn-bg").trim(),
        };

        const now = Date.now();
        const records = Array.from({ length: 70 }, (_, index) => {
            const postedAt = now - index * 24 * 60 * 60 * 1000;
            return {
                id: `web-component-post-${index}`,
                eventId: `${index.toString(16).padStart(62, "0")}aa`,
                pubkeyHex: testPubkeyHex,
                kind: 1,
                content: `web component post ${index + 1}`,
                tags: [],
                createdAt: Math.floor(postedAt / 1000),
                postedAt,
                relayHints: [],
                acceptedRelays: [],
                media: [],
                rawEvent: null,
                fetchedAt: postedAt,
                lastSeenAt: postedAt,
                updatedAt: postedAt,
                schemaVersion: 2,
            };
        });
        await new Promise<void>((resolve, reject) => {
            const request = indexedDB.open("eHagakiDB");
            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                const database = request.result;
                const transaction = database.transaction("postHistory", "readwrite");
                transaction.onerror = () => reject(transaction.error);
                transaction.oncomplete = () => {
                    database.close();
                    resolve();
                };
                const store = transaction.objectStore("postHistory");
                store.clear();
                for (const record of records) store.put(record);
            };
        });

        return { composer, shadow, buttonColors };
    }, { componentStoragePrefix, testPubkeyHex });
    // whenReady() does not wait for the account's relay session. Starting it replaces
    // the history list, so open the history only after the profile has finished loading.
    // That startup takes about 5s in Playwright's WebKit on Windows.
    await expect(page.locator("ehagaki-composer .footer-bar .profile-display:not(.loading)")).toBeVisible({ timeout: 20_000 });
    await page.locator("ehagaki-composer .post-history-btn").click();
    // The dialog chunk and the stored posts load asynchronously, so wait for the
    // list to overflow rather than for a number of frames.
    await expect.poll(() => setup.evaluate(({ shadow }) => {
        const list = shadow.querySelector<HTMLElement>(".post-history-container");
        return !!list && list.scrollHeight > list.clientHeight;
    })).toBe(true);
    const result = await setup.evaluate(async ({ composer, shadow, buttonColors }) => {
        const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        const overlayRoot = shadow.querySelector<HTMLElement>('.ehagaki-web-component-overlays')!;
        const list = overlayRoot.querySelector<HTMLElement>(".post-history-container")!;
        // The panel stops above the app footer, which stays visible below it.
        const footer = shadow.querySelector<HTMLElement>(".footer-bar")!;
        const dialog = overlayRoot.querySelector<HTMLElement>(".post-history-dialog")!;
        const overlay = overlayRoot.querySelector<HTMLElement>(".dialog-overlay")!;
        // The panel slides up while it opens; measure its place after that.
        await Promise.all(dialog.getAnimations().map((animation) => animation.finished));
        const componentRect = composer.getBoundingClientRect();
        const rect = (element: Element) => {
            const value = element.getBoundingClientRect();
            return { top: value.top, bottom: value.bottom, left: value.left, right: value.right };
        };
        const beforeScroll = {
            component: rect(composer),
            dialog: rect(dialog),
            overlay: rect(overlay),
            list: rect(list),
            footer: rect(footer),
            scrollHeight: list.scrollHeight,
            clientHeight: list.clientHeight,
            footerTop: footer.getBoundingClientRect().top,
        };
        list.scrollTop = list.scrollHeight;
        list.dispatchEvent(new Event("scroll", { bubbles: true }));
        for (let frame = 0; frame < 8; frame += 1) await nextFrame();
        return {
            beforeScroll,
            afterScroll: {
                list: rect(list),
                footer: rect(footer),
                scrollTop: list.scrollTop,
                footerTop: footer.getBoundingClientRect().top,
            },
            componentRect,
            buttonColors,
        };
    });

    const component = result.beforeScroll.component;
    expect(result.beforeScroll.scrollHeight).toBeGreaterThan(result.beforeScroll.clientHeight);
    for (const surface of [result.beforeScroll.dialog, result.beforeScroll.overlay]) {
        expect(surface.left).toBeGreaterThanOrEqual(component.left - 1);
        expect(surface.right).toBeLessThanOrEqual(component.right + 1);
        expect(surface.top).toBeGreaterThanOrEqual(component.top - 1);
        expect(surface.bottom).toBeLessThanOrEqual(component.bottom + 1);
    }
    expect(result.beforeScroll.dialog.top).toBeCloseTo(component.top, 0);
    expect(result.beforeScroll.dialog.bottom).toBeCloseTo(result.beforeScroll.footer.top, 0);
    expect(result.beforeScroll.list.bottom).toBeLessThanOrEqual(result.beforeScroll.footer.top + 1);
    expect(result.beforeScroll.footer.bottom).toBeCloseTo(component.bottom, 0);
    expect(result.afterScroll.scrollTop).toBeGreaterThan(0);
    expect(result.afterScroll.list.bottom).toBeCloseTo(result.beforeScroll.list.bottom, 0);
    expect(result.afterScroll.footer.bottom).toBeCloseTo(component.bottom, 0);
    expect(result.afterScroll.footerTop).toBeCloseTo(result.beforeScroll.footerTop, 0);
    expect(result.buttonColors.postHistory).toBe(result.buttonColors.settings);
    expect(result.buttonColors.profileToken).toBe(result.buttonColors.profileEditorToken);
    expect(result.buttonColors.profileToken).not.toBe(result.buttonColors.postHistoryToken);
    expect(result.buttonColors.postHistory).not.toBe(result.buttonColors.profile);
});

test("keeps the normal app Portal Button scope", async ({ page }) => {
    await page.goto("/");
    await page.waitForFunction(() =>
        document.body.classList.contains("ehagaki-app-root")
            && !!document.querySelector(".welcome-dialog button.primary"),
    );

    const result = await page.evaluate(() => {
        const primary = document.querySelector<HTMLButtonElement>(
            ".welcome-dialog button.primary",
        )!;
        return {
            inBody: document.body.contains(primary),
            buttonBackground: getComputedStyle(primary).getPropertyValue("--btn-bg").trim(),
            background: getComputedStyle(primary).backgroundColor,
        };
    });
    expect(result.inBody).toBe(true);
    expect(result.buttonBackground).toBe("hsl(152, 74%, 43%)");
    expect(result.background).toBe("rgb(29, 191, 115)");
});

test("queues setContext before ready and applies content and reply atomically", async ({ page }) => {
    await page.goto(hostOrigin);
    const reply = nip19.noteEncode("a".repeat(64));
    await page.evaluate(async () => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
        };
        const queued = composer.setContext({ content: "queued context" });
        document.body.append(composer);
        await composer.whenReady();
        await queued;

    });

    await page.waitForFunction(() =>
        document.querySelector("ehagaki-composer")?.shadowRoot?.querySelector(".tiptap-editor"),
    );
    const result = await page.evaluate(async ({ reply }) => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & {
            setContext(value: unknown): Promise<void>;
        };
        const shadow = composer.shadowRoot!;
        const contentAfterQueue = shadow.querySelector(".tiptap-editor")?.textContent;
        await composer.setContext({ reply });
        const replyApplied = !!shadow.querySelector(".reply-quote-preview");

        const invalidResult = await composer.setContext({
            content: "must not be applied",
            reply: "invalid reference",
        }).then(
            () => "resolved",
            (error: Error) => error.name,
        );
        return {
            contentAfterQueue,
            replyApplied,
            invalidResult,
            contentAfterInvalid: shadow.querySelector(".tiptap-editor")?.textContent,
        };
    }, { reply });

    expect(result.contentAfterQueue).toContain("queued context");
    expect(result.replyApplied).toBe(true);
    expect(result.invalidResult).toBe("EmbedComposerContextValidationError");
    expect(result.contentAfterInvalid).toContain("queued context");
    expect(result.contentAfterInvalid).not.toContain("must not be applied");
});

test("does not carry queued Full operations across reconnects or a disconnect gap", async ({ page }) => {
    await page.goto(hostOrigin);
    const staleReply = nip19.noteEncode("b".repeat(64));
    const result = await page.evaluate(async ({ staleReply }) => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
        };
        const contextEvents: unknown[] = [];
        composer.addEventListener("ehagaki-composer-context-updated", (event) => {
            contextEvents.push((event as CustomEvent).detail);
        });
        document.body.append(composer);
        await composer.whenReady();

        const staleOperation = composer.setContext({ content: "old-mount-operation", reply: staleReply });
        composer.remove();
        const disconnectGapOperation = composer.setContext({ content: "disconnect-gap-operation" });
        document.body.append(composer);
        await composer.whenReady();
        contextEvents.length = 0;

        const [staleResult, disconnectGapResult] = await Promise.all([
            staleOperation.then(
                () => "resolved",
                (error: Error) => error.name,
            ),
            disconnectGapOperation.then(
                () => "resolved",
                (error: Error) => error.name,
            ),
        ]);
        return {
            staleResult,
            disconnectGapResult,
            editorText: composer.shadowRoot?.querySelector(".tiptap-editor")?.textContent ?? "",
            staleContextEvents: contextEvents.filter((detail: any) => detail.reply === staleReply),
        };
    }, { staleReply });

    expect(result.staleResult).toBe("disconnected");
    expect(result.disconnectGapResult).toBe("disconnected");
    expect(result.editorText).not.toContain("old-mount-operation");
    expect(result.editorText).not.toContain("disconnect-gap-operation");
    expect(result.staleContextEvents).toEqual([]);
});

test("uses a verified preloaded event in Direct Web Component setContext", async ({ page }) => {
    await page.goto(hostOrigin);
    const event = finalizeEvent({
        kind: 1,
        content: "web component preloaded reply",
        tags: [],
        created_at: 1,
    }, generateSecretKey());
    const reply = nip19.neventEncode({ id: event.id, author: event.pubkey });
    const invalidEvent = { ...event, sig: "0".repeat(128) };

    const result = await page.evaluate(async ({ reply, event }) => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
        };
        document.body.append(composer);
        await composer.whenReady();
        await composer.setContext({
            reply,
            preloadedEvents: { [event.id]: event },
        });
        return {
            previewCount: composer.shadowRoot?.querySelectorAll(".reply-quote-preview").length ?? 0,
        };
    }, { reply, event });

    expect(result.previewCount).toBe(1);
    const welcomeButton = page.locator("ehagaki-composer").locator(".welcome-dialog button.primary");
    if (await welcomeButton.isVisible()) {
        await welcomeButton.click();
    }
    await page.locator("ehagaki-composer").locator(".reply-quote-preview .preview-label").click();
    await page.waitForFunction(
        ({ content }) => document.querySelector("ehagaki-composer")
            ?.shadowRoot?.textContent?.includes(content),
        { content: event.content },
    );

    const invalidResult = await page.evaluate(async ({ reply, invalidEvent }) => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & {
            setContext(value: unknown): Promise<void>;
        };
        return await composer.setContext({
            reply,
            preloadedEvents: { [invalidEvent.id]: invalidEvent },
        }).then(
            () => "resolved",
            (error: Error) => error.name,
        );
    }, { reply, invalidEvent });
    expect(invalidResult).toBe("resolved");
});

test("renders preloaded fail-closed CW body as literal text in the Full composer preview", async ({ page }) => {
    await page.goto(hostOrigin);
    const literalTail = "<b>nostr</b> <script>alert(1)</script>";
    const event = finalizeEvent({
        kind: 1,
        content: "",
        tags: [
            ["content-warning", "Spoiler", `:kitten: ${literalTail}`],
            ["emoji", "kitten", "https://example.com/kitten.png"],
        ],
        created_at: 1,
    }, generateSecretKey());
    const reply = nip19.neventEncode({ id: event.id, author: event.pubkey });

    await page.evaluate(async ({ reply, event }) => {
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
        };
        document.body.append(composer);
        await composer.whenReady();
        await composer.setContext({ reply, preloadedEvents: { [event.id]: event } });
    }, { reply, event });

    const composer = page.locator("ehagaki-composer");
    const preview = composer.locator(".reply-quote-preview");
    await expect(preview).toHaveCount(1);
    await preview.locator(".preview-label").click();
    await expect(preview.getByRole("button", { name: "本文を表示" })).toBeVisible();
    await expect(preview).not.toContainText(literalTail);
    await expect(preview.locator("b, script")).toHaveCount(0);

    await preview.getByRole("button", { name: "本文を表示" }).click();
    const protectedContent = preview.locator(".post-preview-content");
    await expect.poll(() => protectedContent.evaluate((element) => element.textContent ?? ""))
        .toContain(literalTail);
    await expect(protectedContent.locator("b, script")).toHaveCount(0);
    await expect(protectedContent.locator(".post-history-custom-emoji-slot")).toHaveCount(1);
});



test("Full self-publish does not expose Host-owned methods", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
        };
        const initializationErrors: string[] = [];
        composer.addEventListener("ehagaki-initialization-error", (event) => {
            initializationErrors.push((event as CustomEvent).detail?.code ?? "unknown");
        });
        document.body.append(composer);
        await composer.whenReady();
        return {
            configureHostOwned: typeof (composer as any).configureHostOwned,
            setCustomEmojis: typeof (composer as any).setCustomEmojis,
            initializationErrors,
        };
    }, { componentOrigin });
    expect(result).toEqual({
        configureHostOwned: "undefined",
        setCustomEmojis: "undefined",
        initializationErrors: [],
    });
});

test("Full Web Component restores left and right footer shortcuts in its storage namespace at 320px", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin, componentStoragePrefix, testPubkeyHex }) => {
        // The image quality shortcut is only shown while signed in.
        window.nostr = {
            getPublicKey: async () => testPubkeyHex,
            signEvent: async (event: any) => ({ ...event, id: "22".repeat(32), sig: "33".repeat(64) }),
        };
        localStorage.setItem(
            `${componentStoragePrefix}nostr-accounts`,
            JSON.stringify([{ pubkeyHex: testPubkeyHex, type: "nip07", addedAt: 1 }]),
        );
        localStorage.setItem(`${componentStoragePrefix}nostr-active-account`, testPubkeyHex);
        localStorage.setItem(`${componentStoragePrefix}footerSettingShortcuts`, '{"version":1,"left":"image-quality","right":"video-quality"}');
        localStorage.setItem(`${componentStoragePrefix}imageQualityLevel`, "none");
        localStorage.setItem(`${componentStoragePrefix}videoQualityLevel`, "none");
        localStorage.setItem(`${componentStoragePrefix}locale`, "en");
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & { whenReady(): Promise<void> };
        composer.style.cssText = "display:block;width:320px;height:640px";
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin, componentStoragePrefix, testPubkeyHex });

    const composer = page.locator("ehagaki-composer");
    const shortcutButtons = composer.locator(".footer-setting-shortcut-button");
    await expect(shortcutButtons).toHaveCount(2);
    await expect(shortcutButtons.first()).toBeVisible();
    await expect(shortcutButtons.first()).toHaveAttribute("aria-label", /Image Quality:/);
    await expect(shortcutButtons.nth(1)).toHaveAttribute("aria-label", /Video Quality:/);
    await shortcutButtons.first().click();
    const imagePopover = composer.locator(".footer-setting-shortcut-popover");
    await expect(imagePopover).toBeVisible();
    const imageGroup = composer.getByRole("radiogroup", { name: "Image Quality" });
    await expect(imageGroup.getByRole("radio")).toHaveCount(4);
    await expect(imageGroup.getByRole("radio", { name: "Original" })).toHaveAttribute("aria-checked", "true");
    await expectPopoverPaddingBalanced(imagePopover);
    await expect.poll(() => page.evaluate((prefix) => localStorage.getItem(`${prefix}imageQualityLevel`), componentStoragePrefix)).toBe("none");
    const popoverGeometry = await composer.evaluate((element) => {
        const shadow = element.shadowRoot!;
        const cssPixel = (value: number) => Math.round(value * 1_000) / 1_000;
        const overlay = shadow.querySelector<HTMLElement>(".ehagaki-web-component-overlays")!;
        const boundary = overlay.parentElement!;
        const popover = shadow.querySelector<HTMLElement>(".footer-setting-shortcut-popover")!;
        const componentRect = element.getBoundingClientRect();
        const boundaryRect = boundary.getBoundingClientRect();
        const popoverRect = popover.getBoundingClientRect();
        const radioRects = Array.from(popover.querySelectorAll<HTMLElement>('button[role="radio"]')).map((radio) => {
            const rect = radio.getBoundingClientRect();
            return {
                label: radio.getAttribute("aria-label"),
                top: rect.top,
                width: cssPixel(rect.width),
                height: cssPixel(rect.height),
                whiteSpace: getComputedStyle(radio).whiteSpace,
            };
        });
        return {
            overlayContainsPopover: overlay.contains(popover),
            component: { left: componentRect.left, right: componentRect.right, width: componentRect.width, scrollWidth: element.scrollWidth },
            boundary: { left: boundaryRect.left, right: boundaryRect.right, top: boundaryRect.top, bottom: boundaryRect.bottom, scrollWidth: boundary.scrollWidth },
            popover: { left: popoverRect.left, right: popoverRect.right, top: popoverRect.top, bottom: popoverRect.bottom },
            radioRects,
        };
    });
    expect(popoverGeometry.overlayContainsPopover).toBe(true);
    expect(popoverGeometry.component.width).toBe(320);
    expect(popoverGeometry.component.scrollWidth).toBeLessThanOrEqual(320);
    expect(popoverGeometry.boundary.scrollWidth).toBeLessThanOrEqual(320);
    expect(popoverGeometry.popover.left).toBeGreaterThanOrEqual(popoverGeometry.boundary.left);
    expect(popoverGeometry.popover.right).toBeLessThanOrEqual(popoverGeometry.boundary.right);
    expect(popoverGeometry.popover.top).toBeGreaterThanOrEqual(popoverGeometry.boundary.top);
    expect(popoverGeometry.popover.bottom).toBeLessThanOrEqual(popoverGeometry.boundary.bottom);
    expect(popoverGeometry.radioRects).toHaveLength(4);
    expect(popoverGeometry.radioRects.map((radio) => radio.label)).toEqual(["Original", "High", "Medium", "Low"]);
    expect(Math.max(...popoverGeometry.radioRects.map((radio) => radio.top)) - Math.min(...popoverGeometry.radioRects.map((radio) => radio.top))).toBeLessThanOrEqual(1);
    for (const rect of popoverGeometry.radioRects) {
        expect(rect.width).toBeGreaterThanOrEqual(44);
        expect(Math.round(rect.height * 1_000) / 1_000).toBeGreaterThanOrEqual(44);
        expect(rect.whiteSpace).toBe("nowrap");
    }
    await imageGroup.getByRole("radio", { name: "Low" }).click();
    await expect.poll(() => page.evaluate((prefix) => localStorage.getItem(`${prefix}imageQualityLevel`), componentStoragePrefix)).toBe("low");
    await expect(imagePopover).toHaveCount(0);
    await expect(shortcutButtons.first()).toHaveAttribute("aria-label", "Image Quality: Lo");
    await expect(shortcutButtons.first().locator(".quality-shortcut-label")).toHaveText("L");
    await expect(composer.locator(".floating-message")).toHaveCount(0);

    await shortcutButtons.nth(1).click();
    const videoPopover = composer.locator(".footer-setting-shortcut-popover");
    await expect(videoPopover).toBeVisible();
    const videoGroup = composer.getByRole("radiogroup", { name: "Video Quality" });
    await expect(videoGroup.getByRole("radio")).toHaveCount(4);
    await expectQualityOptionsOnOneLine(videoGroup, ["Original", "High", "Medium", "Low"]);
    await expectPopoverPaddingBalanced(videoPopover);
    await videoGroup.getByRole("radio", { name: "Low" }).click();
    await expect.poll(() => page.evaluate((prefix) => localStorage.getItem(`${prefix}videoQualityLevel`), componentStoragePrefix)).toBe("low");
    await expect(videoPopover).toHaveCount(0);
    await expect(shortcutButtons.nth(1)).toHaveAttribute("aria-label", "Video Quality: Lo");
    await expect(shortcutButtons.nth(1).locator(".quality-shortcut-label")).toHaveText("L");
    await expect(composer.locator(".floating-message")).toHaveCount(0);

    const result = await composer.evaluate((element) => {
        const shadow = element.shadowRoot!;
        const cssPixel = (value: number) => Math.round(value * 1_000) / 1_000;
        const component = element.getBoundingClientRect();
        const footer = shadow.querySelector<HTMLElement>(".footer-bar")!;
        const shortcuts = Array.from(shadow.querySelectorAll<HTMLElement>(".footer-setting-shortcut-button"));
        const footerRect = footer.getBoundingClientRect();
        return {
            componentWidth: component.width,
            componentLeft: component.left,
            componentRight: component.right,
            componentScrollWidth: element.scrollWidth,
            footerScrollWidth: footer.scrollWidth,
            footerLeft: footerRect.left,
            footerRight: footerRect.right,
            footerTop: footerRect.top,
            footerHeight: cssPixel(footerRect.height),
            shortcutRects: shortcuts.map((shortcut) => {
                const rect = shortcut.getBoundingClientRect();
                return {
                    left: rect.left,
                    right: rect.right,
                    width: cssPixel(rect.width),
                    height: cssPixel(rect.height),
                };
            }),
            shortcutGaps: (() => {
                const history = shadow.querySelector<HTMLElement>(".post-history-btn")!.getBoundingClientRect();
                const rects = shortcuts.map((shortcut) => shortcut.getBoundingClientRect());
                return [history.left - rects[0]!.right, rects[1]!.left - history.right];
            })(),
            postHistoryCount: shadow.querySelectorAll(".post-history-btn").length,
            popoverCount: document.querySelectorAll(".footer-setting-shortcut-popover").length,
        };
    });
    expect(result.componentWidth).toBe(320);
    expect(result.componentScrollWidth).toBeLessThanOrEqual(result.componentWidth);
    expect(result.footerScrollWidth).toBeLessThanOrEqual(320);
    expect(result.footerHeight).toBe(66);
    expect(result.postHistoryCount).toBe(1);
    expect(result.popoverCount).toBe(0);
    expect(result.shortcutRects).toHaveLength(2);
    // The compact footer (<= 320px) uses a 4px gap.
    for (const gap of result.shortcutGaps) expect(gap).toBeGreaterThanOrEqual(3.5);
    for (const rect of result.shortcutRects) {
        expect(rect.left).toBeGreaterThanOrEqual(result.footerLeft - 0.5);
        expect(rect.right).toBeLessThanOrEqual(result.footerRight + 0.5);
        expect(rect.width).toBeGreaterThanOrEqual(44);
        expect(rect.height).toBeGreaterThanOrEqual(44);
    }
});

test("closes an open Popover by pressing its trigger again inside the Shadow DOM", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin, componentStoragePrefix }) => {
        localStorage.setItem(`${componentStoragePrefix}footerSettingShortcuts`, '{"version":1,"left":"video-quality","right":null}');
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & { whenReady(): Promise<void> };
        composer.style.cssText = "display:block;width:360px;height:640px";
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin, componentStoragePrefix });
    const composer = page.locator("ehagaki-composer");
    // bits-ui closes on an outside pointerdown after a 10 ms debounce, so a press has to last
    // longer than that: a 0 ms click() does not reproduce a close-and-reopen.
    const press = { delay: 80 };
    // A retrying assertion could pass in the gap between the close and the reopen, so let the
    // click settle and check the trigger state once.
    const expectClosedByTrigger = async (trigger: import("@playwright/test").Locator) => {
        const expanded = await trigger.evaluate(async (element) => {
            await new Promise((resolve) => setTimeout(resolve, 200));
            return element.getAttribute("aria-expanded");
        });
        expect(expanded).toBe("false");
    };

    const shortcut = composer.locator(".footer-setting-shortcut-button").first();
    const shortcutPopover = composer.locator(".footer-setting-shortcut-popover");
    await shortcut.click(press);
    await expect(shortcutPopover).toBeVisible();
    await shortcut.click(press);
    await expectClosedByTrigger(shortcut);
    await expect(shortcutPopover).toHaveCount(0);
    await shortcut.click(press);
    await expect(shortcutPopover).toBeVisible();
    await composer.locator(".editor-container").click(press);
    await expect(shortcutPopover).toHaveCount(0);

    await composer.locator("button.settings-btn").click();
    const settings = composer.locator(".settings-dialog");
    await settings.getByRole("button", { name: /^(投稿|Posting)$/ }).click();
    const info = settings.locator("button.info-trigger").first();
    const infoPopover = composer.locator(".popover-content");
    await info.click(press);
    await expect(infoPopover).toBeVisible();
    await info.click(press);
    await expectClosedByTrigger(info);
    await expect(infoPopover).toHaveCount(0);
    await info.click(press);
    await expect(infoPopover).toBeVisible();
    await settings.locator(".setting-label").last().click(press);
    await expect(infoPopover).toHaveCount(0);
    await expect(settings).toBeVisible();
});

test("closes the open post history date picker by pressing its trigger again inside the Shadow DOM", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin, componentStoragePrefix, relayOrigin, testPubkeyHex }) => {
        // Startup replaces the relay runtime once its relays answer, and that closes the calendar.
        // Answer from the local relay so this settles before the calendar opens.
        window.WebSocket = new Proxy(window.WebSocket, {
            construct: (target, [, protocols]) => new target(relayOrigin, protocols),
        });
        window.nostr = {
            getPublicKey: async () => testPubkeyHex,
            signEvent: async (event: any) => ({ ...event, id: "22".repeat(32), sig: "33".repeat(64) }),
        };
        localStorage.setItem(`${componentStoragePrefix}nostr-accounts`, JSON.stringify([{ pubkeyHex: testPubkeyHex, type: "nip07", addedAt: 1 }]));
        localStorage.setItem(`${componentStoragePrefix}nostr-active-account`, testPubkeyHex);
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & { relays?: unknown; whenReady(): Promise<void> };
        composer.relays = [{ url: "wss://host-relay.example", read: true, write: true }];
        composer.style.cssText = "display:block;width:360px;height:640px";
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin, componentStoragePrefix, relayOrigin, testPubkeyHex });
    const composer = page.locator("ehagaki-composer");
    // As above, the press has to outlast the 10 ms outside-press debounce of bits-ui.
    const press = { delay: 80 };

    await composer.locator(".post-history-btn").click(press);
    const history = composer.locator(".post-history-dialog");
    await history.getByRole("button", { name: /^(日付へ移動|Jump to date)$/ }).click(press);
    const trigger = history.locator(".post-history-date-picker-trigger");
    const calendar = composer.locator(".post-history-date-picker-content");
    await trigger.click(press);
    await expect(calendar).toBeVisible();
    await trigger.click(press);
    // A faulty reopen renders 20-40 ms after the click. Let it happen, then check once: a retrying
    // assertion would also accept a later, unrelated close.
    await page.waitForTimeout(200);
    expect(await calendar.count()).toBe(0);
    await trigger.click(press);
    await expect(calendar).toBeVisible();
    await history.locator(".post-history-utility-label").click(press);
    await expect(calendar).toHaveCount(0);
    await expect(history).toBeVisible();
});

test("keeps a selected image when the editor is pressed inside the Shadow DOM", async ({ page }) => {
    await page.route("https://media.example.test/**", (route) => route.fulfill({ contentType: "image/gif", body: Buffer.from(createGifFixture()) }));
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & { whenReady(): Promise<void> };
        composer.style.cssText = "display:block;width:360px;height:640px";
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin });
    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap");
    await editor.evaluate((element: any) => element.editor.commands.insertContent([
        { type: "paragraph", content: [{ type: "text", text: "hello" }] },
        { type: "image", attrs: { src: "https://media.example.test/a.gif" } },
    ]));
    const image = composer.locator(".node-image");
    await expect(image).toHaveCount(1);
    const selectedNode = () => editor.evaluate((element: any) => element.editor.state.selection.node?.type.name ?? null);
    await editor.evaluate((element: any) => {
        element.editor.state.doc.descendants((node: any, position: number) => {
            if (node.type.name === "image") element.editor.commands.setNodeSelection(position);
        });
    });
    await expect.poll(selectedNode).toBe("image");

    // The editor's outside-press handler listens on document, where the event is retargeted to the host.
    await image.dispatchEvent("touchstart", { bubbles: true, composed: true });
    expect(await selectedNode()).toBe("image");
    await composer.locator(".footer-bar").dispatchEvent("touchstart", { bubbles: true, composed: true });
    expect(await selectedNode()).toBeNull();
});

test("Full Web Component contains compact quote and reply pair pills at 320px", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin, componentStoragePrefix }) => {
        localStorage.setItem(`${componentStoragePrefix}footerSettingShortcuts`, '{"version":1,"left":"quote-notification","right":"reply-notification"}');
        localStorage.setItem(`${componentStoragePrefix}quoteNotificationEnabled`, "false");
        localStorage.setItem(`${componentStoragePrefix}replyNotificationEnabled`, "false");
        await import(`${componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & { whenReady(): Promise<void> };
        composer.style.cssText = "display:block;width:320px;height:640px";
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin, componentStoragePrefix });

    const composer = page.locator("ehagaki-composer");
    const buttons = composer.locator(".footer-setting-shortcut-button");
    await expect(buttons).toHaveCount(2);
    await expect(buttons.nth(0)).toHaveAttribute("aria-pressed", "false");
    await expect(buttons.nth(1)).toHaveAttribute("aria-pressed", "false");
    const geometry = await composer.evaluate((element) => {
        const shadow = element.shadowRoot!;
        const cssPixel = (value: number) => Math.round(value * 1_000) / 1_000;
        const hostRect = element.getBoundingClientRect();
        const footer = shadow.querySelector<HTMLElement>(".footer-bar")!;
        const footerRect = footer.getBoundingClientRect();
        const buttons = Array.from(shadow.querySelectorAll<HTMLElement>(".footer-setting-shortcut-button"));
        const rects = buttons.map((button) => {
            const rect = button.getBoundingClientRect();
            const main = button.querySelector<HTMLElement>(".paired-main-icon")!.getBoundingClientRect();
            const notification = button.querySelector<HTMLElement>(".paired-notification-icon")!.getBoundingClientRect();
            return {
                left: rect.left, right: rect.right, width: cssPixel(rect.width), height: cssPixel(rect.height),
                main: { width: cssPixel(main.width), height: cssPixel(main.height) },
                notification: { width: cssPixel(notification.width), height: cssPixel(notification.height) },
                iconGap: cssPixel(notification.left - main.right),
            };
        });
        return {
            host: { width: hostRect.width, left: hostRect.left, right: hostRect.right, scrollWidth: element.scrollWidth },
            footer: { left: footerRect.left, right: footerRect.right, scrollWidth: footer.scrollWidth },
            gap: rects[1].left - rects[0].right,
            rects,
        };
    });
    expect(geometry.host.width).toBe(320);
    expect(geometry.host.scrollWidth).toBeLessThanOrEqual(320);
    expect(geometry.footer.scrollWidth).toBeLessThanOrEqual(320);
    // The compact footer (<= 320px) shrinks the pair pills and their gaps.
    expect(geometry.gap).toBeGreaterThanOrEqual(3.5);
    for (const rect of geometry.rects) {
        expect(rect.left).toBeGreaterThanOrEqual(geometry.footer.left - 0.5);
        expect(rect.right).toBeLessThanOrEqual(geometry.footer.right + 0.5);
        expect(rect.width).toBe(49);
        expect(rect.height).toBe(50);
        expect(rect.main).toEqual({ width: 24, height: 24 });
        expect(rect.notification).toEqual({ width: 24, height: 24 });
        expect(rect.iconGap).toBe(2);
    }
});

test("toggles and switches Web Component footer panels with real pointer clicks", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentStoragePrefix, testPubkeyHex }) => {
        window.nostr = {
            getPublicKey: async () => testPubkeyHex,
            signEvent: async (event: any) => ({ ...event, id: "44".repeat(32), sig: "55".repeat(64) }),
        };
        localStorage.setItem(
            `${componentStoragePrefix}nostr-accounts`,
            JSON.stringify([{ pubkeyHex: testPubkeyHex, type: "nip07", addedAt: 1 }]),
        );
        localStorage.setItem(`${componentStoragePrefix}nostr-active-account`, testPubkeyHex);
        await import(`${window.__componentOrigin}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & { whenReady(): Promise<void> };
        composer.style.width = "360px";
        composer.style.height = "520px";
        document.body.append(composer);
        await composer.whenReady();
    }, { componentStoragePrefix, testPubkeyHex });
    const composer = page.locator("ehagaki-composer");
    const historyButton = composer.locator("button.post-history-btn");
    const settingsButton = composer.locator("button.settings-btn");
    const history = composer.locator(".post-history-dialog");
    const settings = composer.locator(".settings-dialog");

    const expectCloseIcon = async (button: ReturnType<typeof composer.locator>) => {
        const icon = button.locator(".footer-panel-close-icon");
        await expect(icon).toBeVisible();
        const metrics = await button.evaluate((node) => {
            const el = node.querySelector<HTMLElement>(".footer-panel-close-icon")!;
            const b = node.getBoundingClientRect();
            const i = el.getBoundingClientRect();
            return {
                maskImage: getComputedStyle(el).maskImage,
                iconWidth: i.width,
                iconHeight: i.height,
                dx: Math.abs((i.left + i.width / 2) - (b.left + b.width / 2)),
                dy: Math.abs((i.top + i.height / 2) - (b.top + b.height / 2)),
            };
        });
        expect(metrics.maskImage).toContain(componentOrigin);
        expect(metrics.maskImage).toContain("close_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg");
        expect(metrics.iconWidth).toBeGreaterThanOrEqual(24);
        expect(metrics.iconHeight).toBeGreaterThanOrEqual(24);
        expect(metrics.dx).toBeLessThanOrEqual(2);
        expect(metrics.dy).toBeLessThanOrEqual(2);
    };

    // A pointer press on the footer toggle reaches bits-ui retargeted to the shadow host;
    // the panel must still treat it as a footer press and close only through the toggle.
    await historyButton.click({ delay: 50 });
    await expect(history).toBeVisible();
    await expect(historyButton).toHaveAttribute("aria-pressed", "true");
    await expect(historyButton.locator(".post-history-icon")).toHaveCount(0);
    await expectCloseIcon(historyButton);
    await historyButton.click({ delay: 50 });
    await expect(history).toHaveCount(0);
    await expect(historyButton).toHaveAttribute("aria-pressed", "false");
    await expect(historyButton.locator(".footer-panel-close-icon")).toHaveCount(0);
    await expect(historyButton.locator(".post-history-icon")).toBeVisible();

    await historyButton.click({ delay: 50 });
    await expect(history).toBeVisible();
    await expectCloseIcon(historyButton);
    await settingsButton.click({ delay: 50 });
    await expect(settings).toBeVisible();
    await expect(history).toHaveCount(0);
    await expect(historyButton.locator(".footer-panel-close-icon")).toHaveCount(0);
    await expect(historyButton.locator(".post-history-icon")).toBeVisible();
    await expect(settingsButton).toHaveAttribute("aria-pressed", "true");
    await expect(settingsButton.locator(".settings-icon")).toHaveCount(0);
    await expectCloseIcon(settingsButton);
    await settingsButton.click({ delay: 50 });
    await expect(settings).toHaveCount(0);
    await expect(settingsButton.locator(".footer-panel-close-icon")).toHaveCount(0);
    await expect(settingsButton.locator(".settings-icon")).toBeVisible();
});
