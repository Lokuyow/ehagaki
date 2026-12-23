import { test, expect } from "@playwright/test";
import { createServer, type Server } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import { extname, join, normalize, relative } from "node:path";
import { finalizeEvent, generateSecretKey, nip19 } from "nostr-tools";
import { ensureWebComponentE2EOutput } from "../../../scripts/ensureWebComponentE2EOutput.mjs";
import { POST_EDITOR_MIN_HEIGHT } from "../../lib/postLayoutUtils";

let componentServer: Server;
let hostServer: Server;
let componentOrigin = "";
let hostOrigin = "";
const componentStoragePrefix = "ehagaki.web-component.v1:";
let localeRequestsPaused = false;
let pendingLocaleResponses: Array<() => void> = [];
let localeChunkRequestCount = 0;
let localeChunkPaths = new Set<string>();

function listen(server: Server): Promise<number> {
    return new Promise((resolve) => server.listen(0, "127.0.0.1", () => {
        const address = server.address();
        resolve(typeof address === "object" && address ? address.port : 0);
    }));
}

function close(server: Server): Promise<void> {
    return new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
}

function contentType(filePath: string): string {
    if (extname(filePath) === ".js") return "text/javascript";
    if (extname(filePath) === ".svg") return "image/svg+xml";
    return "application/octet-stream";
}

async function findLocaleChunkPaths(directory: string): Promise<Set<string>> {
    const entries = await readdir(directory, { withFileTypes: true });
    const paths = await Promise.all(entries.map(async (entry) => {
        const filePath = join(directory, entry.name);
        if (entry.isDirectory()) return findLocaleChunkPaths(filePath);
        return /^(?:ja|en)-[^/\\]+\.js$/.test(entry.name)
            ? new Set([`/${relative(join(process.cwd(), "dist-web-component"), filePath).replaceAll("\\", "/")}`])
            : new Set<string>();
    }));
    return new Set(paths.flatMap((pathsForEntry) => [...pathsForEntry]));
}

function releasePausedLocaleResponses(): void {
    localeRequestsPaused = false;
    const responses = pendingLocaleResponses;
    pendingLocaleResponses = [];
    for (const respond of responses) respond();
}

test.beforeAll(async () => {
    test.setTimeout(180_000);
    await ensureWebComponentE2EOutput();
    localeChunkPaths = await findLocaleChunkPaths(join(process.cwd(), "dist-web-component", "host-owned"));
    if (localeChunkPaths.size < 2) {
        throw new Error("The Host-owned Web Component build did not emit both locale chunks.");
    }
    componentServer = createServer(async (request, response) => {
        const pathname = new URL(request.url ?? "/", componentOrigin).pathname;
        const filePath = normalize(join(process.cwd(), "dist-web-component", pathname === "/" ? "ehagaki-composer.js" : pathname.slice(1)));
        if (!filePath.startsWith(normalize(join(process.cwd(), "dist-web-component")))) {
            response.writeHead(400).end();
            return;
        }
        if (localeRequestsPaused && localeChunkPaths.has(pathname)) {
            localeChunkRequestCount += 1;
            await new Promise<void>((resolve) => pendingLocaleResponses.push(resolve));
        }
        try {
            const body = await readFile(filePath);
            response.writeHead(200, { "Access-Control-Allow-Origin": "*", "Content-Type": contentType(filePath), "Cache-Control": "no-store" }).end(body);
        } catch {
            response.writeHead(404).end();
        }
    });
    componentOrigin = `http://127.0.0.1:${await listen(componentServer)}`;
    hostServer = createServer((_request, response) => response.writeHead(200, { "Content-Type": "text/html" }).end("<!doctype html><body></body>"));
    hostOrigin = `http://127.0.0.1:${await listen(hostServer)}`;
});

test.beforeEach(() => {
    localeRequestsPaused = false;
    pendingLocaleResponses = [];
    localeChunkRequestCount = 0;
});

test.afterEach(() => {
    releasePausedLocaleResponses();
});

test.afterAll(async () => {
    await Promise.all([close(componentServer), close(hostServer)]);
});

async function mountHostOwned(page: import("@playwright/test").Page) {
    return await page.evaluate(async ({ componentOrigin }) => {
        const suffix = "/host-owned";
        await import(`${componentOrigin}${suffix}/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            assetBase: string;
            configureHostOwned(options: unknown): void;
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
            setSettings(value: unknown): Promise<unknown>;
            setCustomEmojis(value: unknown): Promise<void>;
        };
        composer.assetBase = `${componentOrigin}${suffix}/`;
        const events: string[] = [];
        for (const name of ["ehagaki-ready", "ehagaki-post-success", "ehagaki-post-error", "ehagaki-initialization-error"]) {
            composer.addEventListener(name, () => events.push(name));
        }
        const submitted: unknown[] = [];
        composer.configureHostOwned({
            submit: (output: unknown) => { submitted.push(output); return { eventId: "a".repeat(64) }; },
            uploadMedia: (file: File) => { (window as any).__liteLastUpload = { size: file.size, type: file.type }; return { url: `https://example.invalid/${file.name}` }; },
            contentWarningEnabled: true,
            hashtagPinEnabled: true,
        });
        document.body.append(composer);
        await composer.whenReady();
        await composer.setSettings({ mediaFreePlacement: true, imageQualityLevel: "low", videoQualityLevel: "low" });
        await composer.setCustomEmojis([{ shortcode: "wave", url: "https://example.invalid/wave.webp" }]);
        await composer.setContext({ content: "#lite", reply: "note1zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zygsglnzgl", quotes: [] });
        return { events, assetBase: composer.assetBase, uploadFileType: typeof (composer as any).uploadFile };
    }, { componentOrigin });
}

async function pasteHtml(editor: import("@playwright/test").Locator, html: string, text: string) {
    await editor.evaluate((element, clipboard) => {
        const data = new DataTransfer();
        data.setData("text/plain", clipboard.text);
        data.setData("text/html", clipboard.html);
        const event = new Event("paste", { bubbles: true, cancelable: true });
        Object.defineProperty(event, "clipboardData", { value: data });
        element.dispatchEvent(event);
    }, { html, text });
}

test("Lite accepts uploadEndpoint without applying it or writing shared upload destinations", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            assetBase: string;
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
            setSettings(value: unknown): Promise<ReadonlyArray<string>>;
        };
        composer.assetBase = `${componentOrigin}/host-owned/`;
        composer.configureHostOwned({ submit: () => undefined });
        document.body.append(composer);
        await composer.whenReady();
        const applied = [...await composer.setSettings({
            locale: "en",
            uploadEndpoint: "https://upload.example.invalid/api",
        })];
        const databases = typeof indexedDB.databases === "function"
            ? (await indexedDB.databases()).map((database) => database.name)
            : [];
        const uploadDestinations = databases.includes("eHagakiDB")
            ? await new Promise<number>((resolve) => {
                const request = indexedDB.open("eHagakiDB");
                request.onsuccess = () => {
                    const db = request.result;
                    if (!db.objectStoreNames.contains("uploadDestinations")) {
                        db.close();
                        resolve(0);
                        return;
                    }
                    const count = db.transaction("uploadDestinations").objectStore("uploadDestinations").count();
                    count.onsuccess = () => {
                        db.close();
                        resolve(count.result);
                    };
                    count.onerror = () => {
                        db.close();
                        resolve(-1);
                    };
                };
                request.onerror = () => resolve(-1);
            })
            : 0;
        return { applied, uploadDestinations };
    }, { componentOrigin });

    expect(result.applied).toContain("locale");
    expect(result.applied).not.toContain("uploadEndpoint");
    expect(result.uploadDestinations).toBe(0);
});

test("Lite minimal configuration exposes only text composition and preserves success/failure content", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = { outputs: [] as any[], errors: 0, successEvents: 0 };
        (window as any).__liteMinimalState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.configureHostOwned({
            submit(output: unknown) {
                state.outputs.push(JSON.parse(JSON.stringify(output)));
                return { eventId: "b".repeat(64) };
            },
        });
        composer.addEventListener("ehagaki-post-success", () => state.successEvents += 1);
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    await expect(composer.locator(".post-history-btn, .post-history-dialog, .media-management")).toHaveCount(0);
    await expect(composer.locator(".image-button")).toHaveCount(0);
    await expect(composer.locator(".custom-emoji-button")).toHaveCount(0);
    await expect(composer.locator(".footer-button-bar")).toHaveCount(1);
    await expect(composer.locator(".editor-submit-button")).toHaveCount(0);
    await expect(composer.locator("button.post-button")).toHaveCount(1);
    await expect(composer.locator(".tiptap-editor")).not.toHaveAttribute("enterkeyhint", "send");
    await expect(composer.locator("#content-warning-reason-input")).toHaveCount(0);
    await expect(composer.locator(".button-group-right button")).toHaveCount(0);
    await composer.locator(".tiptap-editor").click();
    await composer.locator(".tiptap-editor").pressSequentially("minimal text");
    await composer.locator("button.post-button").click();
    await expect.poll(() => page.evaluate(() => (window as any).__liteMinimalState.outputs.length)).toBe(1);
    await expect(composer.locator(".tiptap-editor")).toHaveText("");
    expect(await page.evaluate(() => (window as any).__liteMinimalState.outputs[0])).toMatchObject({
        content: "minimal text",
        tags: [],
    });

    await composer.locator(".tiptap-editor").click();
    await composer.locator(".tiptap-editor").pressSequentially("second text");
    await expect(composer.locator("button.post-button")).toBeEnabled();
    await composer.locator("button.post-button").click();
    await expect.poll(() => page.evaluate(() => (window as any).__liteMinimalState.outputs.length)).toBe(2);
    await expect(composer.locator(".tiptap-editor")).toHaveText("");
    const repeatedSubmit = await page.evaluate(() => (window as any).__liteMinimalState);
    expect(repeatedSubmit.successEvents).toBe(2);
    expect(repeatedSubmit.outputs[1]).toMatchObject({
        content: "second text",
        tags: [],
    });

    await page.evaluate(async () => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.remove();
        const replacement = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        replacement.configureHostOwned({
            submit() {
                (window as any).__liteMinimalState.errors += 1;
                throw new Error("expected host failure");
            },
        });
        document.body.append(replacement);
        await replacement.whenReady();
    });
    const replacement = page.locator("ehagaki-composer");
    await replacement.locator(".tiptap-editor").click();
    await replacement.locator(".tiptap-editor").pressSequentially("keep after failure");
    await replacement.locator("button.post-button").click();
    await expect.poll(() => page.evaluate(() => (window as any).__liteMinimalState.errors)).toBe(1);
    await expect(replacement.locator(".tiptap-editor")).toContainText("keep after failure");
});

test("pastes HTML with clipboard plain text and sends that content through Host-owned Lite", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = { outputs: [] as any[] };
        (window as any).__litePasteState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.configureHostOwned({
            submit(output: unknown) {
                state.outputs.push(JSON.parse(JSON.stringify(output)));
                return { eventId: "c".repeat(64) };
            },
        });
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    await editor.click();
    const plain = "# copied heading\r\n- **copied item**\r\n| A | B |\r\n```ts\r\nconst x = `test`;\r\n```\r\n**literal**\r\nRun `npm test`";
    const expectedPlain = "copied heading\n- copied item\n| A | B |\nconst x = `test`;\nliteral\nRun npm test";
    const html = '<h3>HTML heading</h3><p>HTML <em>emphasis</em></p>' +
        '<ol start="2"><li>HTML first</li><li>HTML second</li></ol>' +
        '<table><tr><th>HTML column</th></tr><tr><td>HTML cell</td></tr></table>' +
        '<pre><code>HTML code</code></pre>';
    await pasteHtml(editor, html, plain);
    await expect(editor.locator("p")).toHaveText(expectedPlain.split("\n"));
    await expect(editor.locator("h1, h2, h3, strong, em, ul, ol, li, table, pre, code")).toHaveCount(0);

    const undoModifier = await page.evaluate(() => /Mac|iP(hone|[oa]d)/.test(navigator.platform) ? "Meta" : "Control");
    await editor.press(`${undoModifier}+z`);
    await expect(editor).toHaveText("");
    await editor.press(`${undoModifier}+Shift+z`);
    await expect(editor.locator("p")).toHaveText(expectedPlain.split("\n"));

    await composer.locator("button.post-button").click();
    await expect.poll(() => page.evaluate(() => (window as any).__litePasteState.outputs.length)).toBe(1);
    expect(await page.evaluate(() => (window as any).__litePasteState.outputs[0].content))
        .toBe(expectedPlain);
});

test("controls the Host-owned Lite editor focus through the public API without changing content or caret", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(options: unknown): void;
            whenReady(): Promise<void>;
            focusEditor(): Promise<void>;
            blurEditor(): Promise<void>;
        };
        composer.configureHostOwned({ submit: () => undefined });
        document.body.append(composer);
        await composer.whenReady();
        await composer.focusEditor();
        (window as any).__liteFocusApiComposer = composer;
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    await expect.poll(() => composer.evaluate((element) =>
        element.shadowRoot?.activeElement?.classList.contains("tiptap-editor") === true,
    )).toBe(true);
    await editor.pressSequentially("lite focus api text");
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
        await (window as any).__liteFocusApiComposer.blurEditor();
    });
    await expect.poll(() => composer.evaluate((element) =>
        element.shadowRoot?.activeElement?.classList.contains("tiptap-editor") === true,
    )).toBe(false);

    await page.evaluate(async () => {
        await (window as any).__liteFocusApiComposer.focusEditor();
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

test("Lite editor submit button replaces only the bar submit surface and preserves the existing submit flow", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = {
            outputs: [] as any[],
            submitOptions: [] as { hasShortcutId: boolean; shortcutId: string | null }[],
            failNext: false,
            resolveSubmit: null as ((value: unknown) => void) | null,
        };
        (window as any).__liteEditorSubmitState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
            setCustomEmojis(value: unknown): Promise<void>;
        };
        composer.style.cssText = "display: block; height: 360px;";
        composer.configureHostOwned({
            submit(output: unknown, options: { shortcutId?: string }) {
                state.outputs.push(JSON.parse(JSON.stringify(output)));
                state.submitOptions.push({
                    hasShortcutId: Object.hasOwn(options, "shortcutId"),
                    shortcutId: options.shortcutId ?? null,
                });
                if (state.failNext) {
                    state.failNext = false;
                    return Promise.reject(new Error("expected host failure"));
                }
                return new Promise((resolve) => { state.resolveSubmit = resolve; });
            },
            uploadMedia: () => ({ url: "https://example.invalid/editor-submit.png" }),
            contentWarningEnabled: true,
            hashtagPinEnabled: true,
            editorSubmitButtonEnabled: true,
        });
        document.body.append(composer);
        await composer.whenReady();
        await composer.setCustomEmojis([{ shortcode: "wave", url: "https://example.invalid/wave.webp" }]);
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    const editorSubmitButton = composer.locator(".editor-submit-button");
    await expect(composer.locator(".footer-button-bar")).toHaveCount(1);
    await expect(composer.locator("button.post-button")).toHaveCount(0);
    await expect(editorSubmitButton).toHaveCount(1);
    await expect(composer.locator(".image-button")).toHaveCount(1);
    await expect(composer.locator(".custom-emoji-button")).toHaveCount(1);
    // hashtag pin はエディター内のハッシュタグから操作するため、バーには CW だけが残る
    await expect(composer.locator(".button-group-right button")).toHaveCount(1);
    await expect(editorSubmitButton).toBeDisabled();
    const editorSubmitIcon = editorSubmitButton.locator(".plane-icon");
    await expect(editorSubmitIcon).toHaveCSS("inline-size", "22px");
    await expect(editorSubmitIcon).toHaveCSS("block-size", "22px");
    const editorSubmitIconBox = await editorSubmitIcon.boundingBox();
    expect(editorSubmitIconBox?.width).toBeCloseTo(22, 3);
    expect(editorSubmitIconBox?.height).toBeCloseTo(22, 3);

    await editor.click();
    await editor.pressSequentially("editor button content");
    await expect(editorSubmitButton).toBeEnabled();
    await editorSubmitButton.focus();
    expect(await composer.evaluate((element) => element.shadowRoot?.activeElement?.classList.contains("tiptap-editor"))).toBe(true);
    await editorSubmitButton.click();
    await expect.poll(() => page.evaluate(() => (window as any).__liteEditorSubmitState.outputs.length)).toBe(1);
    expect(await page.evaluate(() => (window as any).__liteEditorSubmitState.submitOptions[0])).toEqual({
        hasShortcutId: false,
        shortcutId: null,
    });
    await expect(editorSubmitButton).toBeDisabled();
    await expect(editor).toHaveAttribute("contenteditable", "true");
    expect(await composer.evaluate((element) => element.shadowRoot?.activeElement?.classList.contains("tiptap-editor"))).toBe(true);
    await editor.press("Shift+Enter");
    await editor.press("Backspace");
    await editor.press("Control+z");
    await expect(editor).toHaveText("editor button content");

    expect(await page.evaluate(() => (window as any).__liteEditorSubmitState.outputs.length)).toBe(1);
    await page.evaluate(() => {
        (window as any).__liteEditorSubmitState.resolveSubmit({ eventId: "e".repeat(64) });
    });
    await expect.poll(() => page.evaluate(() => (window as any).__liteEditorSubmitState.outputs.length)).toBe(1);
    await expect(editor).toHaveText("");

    await editor.click();
    await editor.pressSequentially("keep after editor button failure");
    await page.evaluate(() => { (window as any).__liteEditorSubmitState.failNext = true; });
    await editorSubmitButton.click();
    await expect.poll(() => page.evaluate(() => (window as any).__liteEditorSubmitState.outputs.length)).toBe(2);
    expect(await page.evaluate(() => (window as any).__liteEditorSubmitState.submitOptions[1])).toEqual({
        hasShortcutId: false,
        shortcutId: null,
    });
    await expect(editor).toContainText("keep after editor button failure");
});

const androidKeyboardFalseNegativeCases = [
    {
        name: "resizes-content",
        innerHeight: 500,
        visualViewportHeight: 500,
        visualViewportOffsetTop: 0,
    },
    {
        name: "resizes-visual auto-pan",
        innerHeight: 780,
        visualViewportHeight: 528,
        visualViewportOffsetTop: 252,
    },
] as const;

for (const viewportCase of androidKeyboardFalseNegativeCases) {
    test(`Lite editor submit tap bypasses ${viewportCase.name} keyboard false-negative @android-chrome`, async ({ page }, testInfo) => {
        test.skip(
            testInfo.project.name !== "android-chromium",
            "This regression uses the dedicated Android Chromium touch profile.",
        );

        await page.addInitScript((metrics) => {
            Object.defineProperty(window, "innerHeight", {
                configurable: true,
                value: metrics.innerHeight,
            });
            if (window.visualViewport) {
                Object.defineProperties(window.visualViewport, {
                    height: {
                        configurable: true,
                        value: metrics.visualViewportHeight,
                    },
                    offsetTop: {
                        configurable: true,
                        value: metrics.visualViewportOffsetTop,
                    },
                });
            }

            const geometryTarget = new EventTarget();
            const virtualKeyboard = {
                overlaysContent: false,
                boundingRect: {
                    x: 0,
                    y: 0,
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0,
                    width: 0,
                    height: 0,
                    toJSON: () => ({}),
                },
                addEventListener(
                    type: string,
                    listener: EventListenerOrEventListenerObject,
                    options?: boolean | AddEventListenerOptions,
                ) {
                    geometryTarget.addEventListener(type, listener, options);
                },
                removeEventListener(
                    type: string,
                    listener: EventListenerOrEventListenerObject,
                    options?: boolean | EventListenerOptions,
                ) {
                    geometryTarget.removeEventListener(type, listener, options);
                },
            };

            Object.defineProperty(navigator, "virtualKeyboard", {
                configurable: true,
                value: virtualKeyboard,
            });
        }, viewportCase);
        await page.goto(hostOrigin);
        await page.evaluate(async ({ componentOrigin }) => {
            await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
            const state = {
                browserClicks: 0,
                inputModes: [] as Array<string | null>,
                pointerDownDefaultPrevented: [] as boolean[],
                pointerDownEditorFocused: [] as boolean[],
                pointerUps: 0,
                submits: 0,
                touchStartDefaultPrevented: [] as boolean[],
            };
            (window as any).__liteAndroidSubmitState = state;
            const composer = document.createElement("ehagaki-composer") as HTMLElement & {
                configureHostOwned(value: unknown): void;
                whenReady(): Promise<void>;
            };
            composer.style.cssText = "display: block; height: 360px;";
            composer.configureHostOwned({
                editorSubmitButtonEnabled: true,
                submit() {
                    state.submits += 1;
                    return new Promise(() => undefined);
                },
            });
            document.body.append(composer);
            await composer.whenReady();

            const shadowRoot = composer.shadowRoot!;
            const editor = shadowRoot.querySelector<HTMLElement>(".tiptap-editor")!;
            const button = shadowRoot.querySelector<HTMLButtonElement>(".editor-submit-button")!;
            new MutationObserver(() => {
                state.inputModes.push(editor.getAttribute("inputmode"));
            }).observe(editor, {
                attributes: true,
                attributeFilter: ["inputmode"],
            });
            button.addEventListener("pointerdown", (event) => {
                state.pointerDownDefaultPrevented.push(event.defaultPrevented);
                state.pointerDownEditorFocused.push(shadowRoot.activeElement === editor);
            });
            button.addEventListener("pointerup", () => {
                state.pointerUps += 1;
            });
            button.addEventListener("click", () => {
                state.browserClicks += 1;
            });
            button.addEventListener("touchstart", (event) => {
                state.touchStartDefaultPrevented.push(event.defaultPrevented);
            });
        }, { componentOrigin });

        const composer = page.locator("ehagaki-composer");
        const editor = composer.locator(".tiptap-editor");
        const editorSubmitButton = composer.locator(".editor-submit-button");
        await editor.click();
        await editor.pressSequentially(`android ${viewportCase.name} tap content`);
        await expect(editorSubmitButton).toBeEnabled();
        await expect.poll(() => composer.evaluate((element) =>
            element.shadowRoot
                ?.querySelector<HTMLElement>(".ehagaki-web-component-shell")
                ?.style.getPropertyValue("--keyboard-height"),
        )).toBe("0px");
        expect(await page.evaluate(() => ({
            innerHeight: window.innerHeight,
            visualViewportHeight: window.visualViewport?.height,
            visualViewportOffsetTop: window.visualViewport?.offsetTop,
            overlaysContent: (navigator as Navigator & {
                virtualKeyboard?: { overlaysContent?: boolean; boundingRect?: { height: number } };
            }).virtualKeyboard?.overlaysContent,
            virtualKeyboardHeight: (navigator as Navigator & {
                virtualKeyboard?: { overlaysContent?: boolean; boundingRect?: { height: number } };
            }).virtualKeyboard?.boundingRect?.height,
        }))).toEqual({
            innerHeight: viewportCase.innerHeight,
            visualViewportHeight: viewportCase.visualViewportHeight,
            visualViewportOffsetTop: viewportCase.visualViewportOffsetTop,
            overlaysContent: false,
            virtualKeyboardHeight: 0,
        });
        expect(await page.evaluate(() =>
            document.documentElement.style.getPropertyValue("--keyboard-height"),
        )).toBe("");
        expect(await composer.evaluate((element) => ({
            documentActiveIsHost: document.activeElement === element,
            shadowActiveIsEditor: element.shadowRoot?.activeElement?.classList.contains("tiptap-editor") === true,
        }))).toEqual({
            documentActiveIsHost: true,
            shadowActiveIsEditor: true,
        });

        await editorSubmitButton.tap();

        await expect.poll(() => page.evaluate(() => ({
            browserClicks: (window as any).__liteAndroidSubmitState.browserClicks,
            submits: (window as any).__liteAndroidSubmitState.submits,
        }))).toEqual({ browserClicks: 1, submits: 1 });
        const interactionState = await page.evaluate(() =>
            (window as any).__liteAndroidSubmitState as {
                browserClicks: number;
                inputModes: Array<string | null>;
                pointerDownDefaultPrevented: boolean[];
                pointerDownEditorFocused: boolean[];
                pointerUps: number;
                submits: number;
                touchStartDefaultPrevented: boolean[];
            },
        );
        expect(interactionState.inputModes).not.toContain("none");
        expect(interactionState.pointerDownDefaultPrevented).toEqual([true]);
        expect(interactionState.pointerDownEditorFocused).toEqual([true]);
        expect(interactionState.pointerUps).toBe(1);
        expect(interactionState.browserClicks).toBe(1);
        expect(interactionState.submits).toBe(1);
        expect(interactionState.touchStartDefaultPrevented).toEqual([false]);
        expect(await composer.evaluate((element) =>
            element.shadowRoot?.activeElement?.classList.contains("tiptap-editor"),
        )).toBe(true);
    });
}

test("Lite editor submit button works without KeyboardButtonBar", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = { outputs: [] as any[] };
        (window as any).__liteEditorOnlySubmitState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.configureHostOwned({
            submit(output: unknown) {
                state.outputs.push(JSON.parse(JSON.stringify(output)));
                return { eventId: "f".repeat(64) };
            },
            editorSubmitButtonEnabled: true,
            keyboardButtonBarEnabled: false,
        });
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    const editorSubmitButton = composer.locator(".editor-submit-button");
    await expect(composer.locator(".footer-button-bar")).toHaveCount(0);
    await expect(editorSubmitButton).toHaveCount(1);
    await expect(editorSubmitButton).toBeDisabled();
    await editor.click();
    await editor.pressSequentially("editor only submit");
    await editorSubmitButton.click();
    await expect.poll(() => page.evaluate(() => (window as any).__liteEditorOnlySubmitState.outputs.length)).toBe(1);
    await expect(editor).toHaveText("");
});

test("Lite editor submit button stays inside a narrow editor and preserves preferred-height auto-grow", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            preferredHeight: number | null;
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.style.cssText = "display: block; width: 280px; height: 640px;";
        composer.addEventListener("ehagaki-preferred-height-change", (event) => {
            composer.style.height = `${(event as CustomEvent<{ height: number }>).detail.height}px`;
        });
        composer.configureHostOwned({
            submit: () => undefined,
            editorSubmitButtonEnabled: true,
            contentWarningEnabled: true,
            editorMinLines: 1,
            editorMaxLines: 3,
        });
        document.body.append(composer);
        await composer.whenReady();
        (window as any).__liteNarrowEditorSubmitComposer = composer;
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    const button = composer.locator(".editor-submit-button");
    await expect(button).toBeVisible();
    const initialPreferredHeight = await composer.evaluate((element) => (element as any).preferredHeight);
    expect(initialPreferredHeight).toBeGreaterThan(0);

    const getGeometry = () => composer.evaluate((element) => {
        const shadow = element.shadowRoot!;
        const editorElement = shadow.querySelector<HTMLElement>(".tiptap-editor")!;
        const buttonElement = shadow.querySelector<HTMLElement>(".editor-submit-button")!;
        const componentRect = element.getBoundingClientRect();
        const editorRect = editorElement.getBoundingClientRect();
        const buttonRect = buttonElement.getBoundingClientRect();
        const paragraph = editorElement.querySelector("p");
        const range = document.createRange();
        if (paragraph) range.selectNodeContents(paragraph);
        const textRects = Array.from(range.getClientRects());
        return {
            componentWidth: componentRect.width,
            componentScrollWidth: element.scrollWidth,
            componentClientWidth: element.clientWidth,
            editorScrollWidth: editorElement.scrollWidth,
            editorClientWidth: editorElement.clientWidth,
            editorTop: editorRect.top,
            editorRight: editorRect.right,
            editorBottom: editorRect.bottom,
            buttonRight: buttonRect.right,
            buttonLeft: buttonRect.left,
            buttonTop: buttonRect.top,
            buttonBottom: buttonRect.bottom,
            buttonHeight: buttonRect.height,
            buttonBottomInset: editorRect.bottom - buttonRect.bottom,
            editorLineHeight: Number.parseFloat(getComputedStyle(editorElement).lineHeight),
            editorPaddingBottom: Number.parseFloat(getComputedStyle(editorElement).paddingBottom),
            textOverlapsButton: textRects.some((rect) => (
                rect.right > buttonRect.left
                && rect.left < buttonRect.right
                && rect.bottom > buttonRect.top
                && rect.top < buttonRect.bottom
            )),
        };
    });
    const expectButtonInsideEditor = (geometry: Awaited<ReturnType<typeof getGeometry>>) => {
        expect(geometry.buttonTop).toBeGreaterThanOrEqual(geometry.editorTop - 1);
        expect(geometry.buttonBottom).toBeLessThanOrEqual(geometry.editorBottom + 1);
        expect(geometry.buttonBottomInset).toBeCloseTo(
            geometry.editorPaddingBottom + (geometry.editorLineHeight - geometry.buttonHeight) / 2,
            0,
        );
    };

    // A one-line editor has the smallest usable surface, so prove that the
    // inline button is not clipped before testing the auto-grow case.
    const shortGeometry = await getGeometry();
    expectButtonInsideEditor(shortGeometry);

    await editor.click();
    await editor.pressSequentially("narrow width content ".repeat(10));
    await expect.poll(() => composer.evaluate((element) => (element as any).preferredHeight)).toBeGreaterThan(initialPreferredHeight);

    const geometry = await getGeometry();
    expect(geometry.componentWidth).toBe(280);
    expect(geometry.componentScrollWidth).toBeLessThanOrEqual(geometry.componentClientWidth);
    expect(geometry.editorScrollWidth).toBeLessThanOrEqual(geometry.editorClientWidth);
    expect(geometry.buttonRight).toBeLessThanOrEqual(geometry.editorRight + 1);
    expect(geometry.buttonLeft).toBeGreaterThanOrEqual(0);
    expectButtonInsideEditor(geometry);
    expect(geometry.textOverlapsButton).toBe(false);

    await composer.locator(".button-group-right button").first().click();
    await expect(composer.locator("#content-warning-reason-input")).toBeVisible();
    const contentWarningGeometry = await getGeometry();
    expectButtonInsideEditor(contentWarningGeometry);
    expect(contentWarningGeometry.buttonBottomInset).toBeCloseTo(geometry.buttonBottomInset, 0);
});

test("Lite editor submit button centers on each visible auto-grow line", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.style.cssText = "display: block; width: 420px; height: 640px;";
        composer.configureHostOwned({
            submit: () => undefined,
            editorSubmitButtonEnabled: true,
            keyboardButtonBarEnabled: false,
            editorMinLines: 1,
            editorMaxLines: 3,
        });
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    const getLineGeometry = (lineCount: number) => composer.evaluate((element, lineCount) => {
        const shadow = element.shadowRoot!;
        const editorElement = shadow.querySelector<HTMLElement>(".tiptap-editor")!;
        const buttonElement = shadow.querySelector<HTMLElement>(".editor-submit-button")!;
        const editorRect = editorElement.getBoundingClientRect();
        const buttonRect = buttonElement.getBoundingClientRect();
        const style = getComputedStyle(editorElement);
        const lineHeight = Number.parseFloat(style.lineHeight);
        const paddingTop = Number.parseFloat(style.paddingTop);
        return {
            editorHeight: editorRect.height,
            lineHeight,
            paddingTop,
            expectedLastLineCenter: editorRect.top + paddingTop + lineHeight * (lineCount - 0.5),
            buttonCenter: buttonRect.top + buttonRect.height / 2,
        };
    }, lineCount);

    await editor.click();
    for (const [text, lineCount] of [["one", 1], ["two", 2], ["three", 3]] as const) {
        await editor.pressSequentially(text);
        await expect.poll(async () => (await getLineGeometry(lineCount)).editorHeight)
            .toBeCloseTo(20 + lineCount * 30, 3);
        const geometry = await getLineGeometry(lineCount);
        expect(Math.abs(geometry.buttonCenter - geometry.expectedLastLineCenter)).toBeLessThanOrEqual(0.5);
        if (lineCount < 3) await editor.press("Enter");
    }
});

test("exposes the common editor empty state API through the Host-owned Lite element", async ({ page }) => {
    await page.goto(hostOrigin);
    const initial = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            editorIsEmpty: boolean | null;
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
        };
        const changes: Array<{ isEmpty: boolean; bubbles: boolean; composed: boolean; keys: string[] }> = [];
        (window as any).__liteEditorEmptyChanges = changes;
        composer.addEventListener("ehagaki-editor-empty-change", (event) => {
            const customEvent = event as CustomEvent<{ isEmpty: boolean }>;
            changes.push({
                isEmpty: customEvent.detail.isEmpty,
                bubbles: customEvent.bubbles,
                composed: customEvent.composed,
                keys: Object.keys(customEvent.detail),
            });
        });
        composer.configureHostOwned({ submit: () => undefined });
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
    await editor.pressSequentially("Lite text");
    await expect.poll(() => composer.evaluate((element) => (element as any).editorIsEmpty)).toBe(false);
    await expect.poll(() => page.evaluate(() => (window as any).__liteEditorEmptyChanges.length)).toBe(2);
    await editor.press("ArrowLeft");
    await expect.poll(() => page.evaluate(() => (window as any).__liteEditorEmptyChanges.length)).toBe(2);
    // Reverse the selection-only ArrowLeft above, then delete from the known
    // end position. Mobile emulation does not reliably expose select-all/End.
    await editor.press("ArrowRight");
    for (let index = 0; index < "Lite text".length; index += 1) {
        await editor.press("Backspace");
    }
    await expect.poll(() => composer.evaluate((element) => (element as any).editorIsEmpty)).toBe(true);
    await expect.poll(() => page.evaluate(() => (window as any).__liteEditorEmptyChanges.length)).toBe(3);

    const result = await page.evaluate(async () => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & {
            editorIsEmpty: boolean | null;
            setContext(value: unknown): Promise<void>;
            whenReady(): Promise<void>;
        };
        const events = (window as any).__liteEditorEmptyChanges as Array<{ isEmpty: boolean }>;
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

test("Lite applies host default and forced colors without exposing the settings dialog", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.configureHostOwned({ submit: () => undefined });
        composer.style.setProperty("--ehagaki-default-accent-color", "#ABCDEF");
        composer.style.setProperty("--ehagaki-default-base-color", "#CDEFAB");
        document.body.append(composer);
        await composer.whenReady();

        const readColors = () => {
            const style = getComputedStyle(composer);
            const themeTarget = composer.shadowRoot!.querySelector<HTMLElement>(".ehagaki-app-root")!;
            const colorToPixel = (color: string) => {
                const probe = document.createElement("div");
                probe.style.backgroundColor = color;
                probe.style.position = "absolute";
                probe.style.width = "1px";
                probe.style.height = "1px";
                themeTarget.append(probe);
                const resolvedColor = getComputedStyle(probe).backgroundColor;
                probe.remove();
                const canvas = document.createElement("canvas");
                canvas.width = 1;
                canvas.height = 1;
                const context = canvas.getContext("2d")!;
                context.fillStyle = resolvedColor;
                context.fillRect(0, 0, 1, 1);
                return Array.from(context.getImageData(0, 0, 1, 1).data);
            };
            const tokenPixel = (token: string) => {
                return colorToPixel(`var(${token})`);
            };
            return {
                accent: style.getPropertyValue("--accent-color").trim().toLowerCase(),
                base: style.getPropertyValue("--base-color").trim().toLowerCase(),
                settingsButtons: composer.shadowRoot!.querySelectorAll("button.settings-btn").length,
                buttonPixel: colorToPixel("var(--surface-button)"),
                backgroundPixel: tokenPixel("--surface-bg"),
                editorPixel: tokenPixel("--surface-editor"),
                footerPixel: tokenPixel("--surface-footer"),
                buttonbarPixel: tokenPixel("--footer-buttonbar-bg"),
            };
        };

        const defaults = readColors();
        composer.style.setProperty("--ehagaki-accent-color", "#345678");
        composer.style.setProperty("--ehagaki-base-color", "#456789");
        const forced = readColors();
        composer.style.removeProperty("--ehagaki-accent-color");
        composer.style.removeProperty("--ehagaki-base-color");
        const released = readColors();
        composer.style.setProperty("--ehagaki-default-accent-color", "#FEDCBA");
        composer.style.setProperty("--ehagaki-default-base-color", "#EDCBAF");
        const updatedDefaults = readColors();

        return { defaults, forced, released, updatedDefaults };
    }, { componentOrigin });

    expect(result.defaults).toMatchObject({
        accent: "#abcdef", base: "#cdefab", settingsButtons: 0,
        buttonPixel: [243, 251, 235, 255],
        backgroundPixel: [240, 246, 234, 255], editorPixel: [252, 254, 250, 255],
        footerPixel: [214, 226, 203, 255], buttonbarPixel: [240, 246, 234, 255],
    });
    expect(result.forced).toMatchObject({
        accent: "#345678", base: "#456789", settingsButtons: 0,
        buttonPixel: [210, 219, 227, 255],
        backgroundPixel: [215, 221, 227, 255], editorPixel: [244, 246, 248, 255],
        footerPixel: [168, 180, 191, 255], buttonbarPixel: [215, 221, 227, 255],
    });
    expect(result.released).toMatchObject({
        accent: "#abcdef", base: "#cdefab", settingsButtons: 0,
        buttonPixel: [243, 251, 235, 255],
        backgroundPixel: [240, 246, 234, 255], editorPixel: [252, 254, 250, 255],
        footerPixel: [214, 226, 203, 255], buttonbarPixel: [240, 246, 234, 255],
    });
    expect(result.updatedDefaults).toMatchObject({
        accent: "#fedcba", base: "#edcbaf", settingsButtons: 0,
        buttonPixel: [251, 243, 236, 255],
        backgroundPixel: [245, 239, 234, 255], editorPixel: [254, 252, 250, 255],
        footerPixel: [225, 214, 204, 255], buttonbarPixel: [245, 239, 234, 255],
    });
});

test("Lite custom emoji catalog controls the button and closes an open picker when cleared", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
            setCustomEmojis(value: unknown): Promise<void>;
        };
        composer.configureHostOwned({ submit: () => undefined });
        const preConnectCatalog = composer.setCustomEmojis([
            { shortcode: "wave", url: "https://example.invalid/wave.webp" },
        ]);
        document.body.append(composer);
        await composer.whenReady();
        await preConnectCatalog;
        (window as any).__liteEmojiComposer = composer;
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    await expect(composer.locator(".custom-emoji-button")).toHaveCount(1);
    await composer.locator(".custom-emoji-button").click();
    await expect(composer.locator(".custom-emoji-picker-region")).toHaveCount(1);
    await page.evaluate(async () => await (window as any).__liteEmojiComposer.setCustomEmojis([]));
    await expect(composer.locator(".custom-emoji-button")).toHaveCount(0);
    await expect(composer.locator(".custom-emoji-picker-region")).toHaveCount(0);
    await page.evaluate(async () => await (window as any).__liteEmojiComposer.setCustomEmojis([
        { shortcode: "wave", url: "https://example.invalid/wave.webp" },
    ]));
    await expect(composer.locator(".custom-emoji-button")).toHaveCount(1);
    await composer.evaluate((element) => element.remove());
    await page.evaluate(async () => {
        const current = (window as any).__liteEmojiComposer as HTMLElement & {
            whenReady(): Promise<void>;
        };
        document.body.append(current);
        await current.whenReady();
    });
    await expect(composer.locator(".custom-emoji-button")).toHaveCount(1);
});

test("Lite disabled CW and hashtag pin do not carry shared state into a new instance", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const enabled = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        enabled.configureHostOwned({ submit: () => undefined, contentWarningEnabled: true, hashtagPinEnabled: true });
        document.body.append(enabled);
        await enabled.whenReady();
        (window as any).__liteEnabledComposer = enabled;
    }, { componentOrigin });
    const enabled = page.locator("ehagaki-composer");
    await expect(enabled.locator(".button-group-right button")).toHaveCount(1);
    await enabled.locator(".tiptap-editor").click();
    await enabled.locator(".tiptap-editor").pressSequentially("#example");
    const pinToggle = enabled.locator(".hashtag-pin-toggle");
    await expect(pinToggle).toHaveCount(1);
    await pinToggle.click();
    await expect(pinToggle).toHaveAttribute("aria-pressed", "true");
    await expect(enabled.locator(".tiptap-editor .hashtag.pinned")).toHaveText("#example");
    await enabled.locator(".button-group-right button").nth(0).click();
    await enabled.locator("#content-warning-reason-input").fill("stale reason");
    await enabled.evaluate((element) => element.remove());

    await page.evaluate(async () => {
        const disabled = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        (window as any).__liteDisabledOutputs = [];
        disabled.configureHostOwned({
            submit(output: unknown) {
                (window as any).__liteDisabledOutputs.push(JSON.parse(JSON.stringify(output)));
                return undefined;
            },
        });
        document.body.append(disabled);
        await disabled.whenReady();
    });
    const disabled = page.locator("ehagaki-composer");
    await expect(disabled.locator(".button-group-right button")).toHaveCount(0);
    await expect(disabled.locator("#content-warning-reason-input")).toHaveCount(0);
    await disabled.locator(".tiptap-editor").click();
    await disabled.locator(".tiptap-editor").pressSequentially("#example");
    await expect(disabled.locator(".hashtag-pin-toggle")).toHaveCount(0);
    await expect(disabled.locator(".tiptap-editor .hashtag.pinned")).toHaveCount(0);
    await disabled.locator("button.post-button").click();
    await expect.poll(() => page.evaluate(() => (window as any).__liteDisabledOutputs.length)).toBe(1);
    const output = await page.evaluate(() => (window as any).__liteDisabledOutputs[0]);
    expect(output.tags).toContainEqual(["t", "example"]);
    expect(output.tags.some((tag: string[]) => tag[0] === "content-warning")).toBe(false);
    await expect(disabled.locator(".tiptap-editor")).toHaveText("");
});

test("Lite validates keyboard and editor auto-grow options without consuming configuration after invalid input", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
        };
        const invalidBoolean = (() => {
            try {
                composer.configureHostOwned({ submit: () => undefined, keyboardButtonBarEnabled: "false" });
                return "accepted";
            } catch (error) {
                return (error as Error).name;
            }
        })();
        const invalidEditorButtonBoolean = (() => {
            try {
                composer.configureHostOwned({ submit: () => undefined, editorSubmitButtonEnabled: "true" });
                return "accepted";
            } catch (error) {
                return (error as Error).name;
            }
        })();
        const invalidEnum = (() => {
            try {
                composer.configureHostOwned({ submit: () => undefined, enterKeyBehavior: "send" });
                return "accepted";
            } catch (error) {
                return (error as Error).name;
            }
        })();
        const invalidEditorOptions = [
            { editorMinLines: 1 },
            { editorMaxLines: 3 },
            { editorMinLines: 0, editorMaxLines: 1 },
            { editorMinLines: 1.5, editorMaxLines: 2 },
            { editorMinLines: 1, editorMaxLines: Number.POSITIVE_INFINITY },
            { editorMinLines: 3, editorMaxLines: 1 },
        ].map((options) => {
            try {
                composer.configureHostOwned({ submit: () => undefined, ...options });
                return "accepted";
            } catch (error) {
                return (error as Error).name;
            }
        });
        composer.configureHostOwned({
            submit: () => undefined,
            keyboardButtonBarEnabled: false,
            editorSubmitButtonEnabled: true,
            enterKeyBehavior: "submit",
            editorMinLines: 1,
            editorMaxLines: 1,
        });
        return { invalidBoolean, invalidEditorButtonBoolean, invalidEnum, invalidEditorOptions };
    }, { componentOrigin });
    expect(result).toEqual({
        invalidBoolean: "TypeError",
        invalidEditorButtonBoolean: "TypeError",
        invalidEnum: "TypeError",
        invalidEditorOptions: ["TypeError", "TypeError", "TypeError", "TypeError", "TypeError", "TypeError"],
    });
});

test("Lite legacy sizing never publishes a preferred height", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            assetBase: string;
            preferredHeight: number | null;
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.assetBase = `${componentOrigin}/host-owned/`;
        composer.style.cssText = "display: block; width: 320px; height: 360px;";
        const preferredEvents: number[] = [];
        composer.addEventListener("ehagaki-preferred-height-change", (event) => {
            preferredEvents.push((event as CustomEvent<{ height: number }>).detail.height);
        });
        composer.configureHostOwned({ submit: () => undefined });
        document.body.append(composer);
        await composer.whenReady();
        await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
        return { preferredHeight: composer.preferredHeight, preferredEvents };
    }, { componentOrigin });

    expect(result).toEqual({ preferredHeight: null, preferredEvents: [] });
});

test("Lite waits for the initial locale before mounting the translation-dependent surface", async ({ page }) => {
    await page.goto(hostOrigin);
    localeRequestsPaused = true;
    await page.evaluate(async ({ componentOrigin, storageKey }) => {
        localStorage.setItem(storageKey, "en");
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = { ready: false, readyEvents: 0 };
        (window as any).__liteLocaleDelayState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            editorIsEmpty: boolean | null;
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.configureHostOwned({ submit: () => undefined });
        composer.addEventListener("ehagaki-ready", () => state.readyEvents += 1);
        void composer.whenReady().then(() => { state.ready = true; });
        document.body.append(composer);
    }, { componentOrigin, storageKey: `${componentStoragePrefix}locale` });

    await expect.poll(() => localeChunkRequestCount).toBe(2);
    const beforeRelease = await page.evaluate(() => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & { editorIsEmpty: boolean | null };
        const shadow = composer.shadowRoot!;
        const state = (window as any).__liteLocaleDelayState;
        return {
            ready: state.ready,
            readyEvents: state.readyEvents,
            editorIsEmpty: composer.editorIsEmpty,
            rawPlaceholderCount: shadow.querySelectorAll('[data-placeholder="postComponent.enter_your_text"]').length,
            editorCount: shadow.querySelectorAll(".tiptap-editor").length,
        };
    });
    expect(beforeRelease).toEqual({
        ready: false,
        readyEvents: 0,
        editorIsEmpty: null,
        rawPlaceholderCount: 0,
        editorCount: 0,
    });

    releasePausedLocaleResponses();
    const composer = page.locator("ehagaki-composer");
    await expect(composer.locator(".tiptap-editor")).toHaveCount(1);
    await expect(composer.locator('[data-placeholder="What\'s happening?"]')).toHaveCount(1);
    await expect(composer.locator('[data-placeholder="postComponent.enter_your_text"]')).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & { editorIsEmpty: boolean | null };
        return {
            ready: (window as any).__liteLocaleDelayState.ready,
            editorIsEmpty: composer.editorIsEmpty,
            readyEvents: (window as any).__liteLocaleDelayState.readyEvents,
        };
    })).toEqual({ ready: true, editorIsEmpty: true, readyEvents: 1 });
});

test("Lite waits for the initial locale before measuring preferred height", async ({ page }) => {
    await page.goto(hostOrigin);
    localeRequestsPaused = true;
    await page.evaluate(async ({ componentOrigin, storageKey }) => {
        localStorage.setItem(storageKey, "en");
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = { ready: false, preferredEvents: 0 };
        (window as any).__liteLocalePreferredDelayState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            preferredHeight: number | null;
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.configureHostOwned({
            submit: () => undefined,
            editorMinLines: 1,
            editorMaxLines: 3,
        });
        composer.addEventListener("ehagaki-preferred-height-change", () => state.preferredEvents += 1);
        void composer.whenReady().then(() => { state.ready = true; });
        document.body.append(composer);
    }, { componentOrigin, storageKey: `${componentStoragePrefix}locale` });

    await expect.poll(() => localeChunkRequestCount).toBe(2);
    const beforeRelease = await page.evaluate(() => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & { preferredHeight: number | null };
        return {
            preferredHeight: composer.preferredHeight,
            preferredEvents: (window as any).__liteLocalePreferredDelayState.preferredEvents,
            ready: (window as any).__liteLocalePreferredDelayState.ready,
            editorCount: composer.shadowRoot?.querySelectorAll(".tiptap-editor").length ?? 0,
        };
    });
    expect(beforeRelease).toEqual({ preferredHeight: null, preferredEvents: 0, ready: false, editorCount: 0 });

    releasePausedLocaleResponses();
    const composer = page.locator("ehagaki-composer");
    await expect(composer.locator('[data-placeholder="What\'s happening?"]')).toHaveCount(1);
    await expect.poll(() => page.evaluate(() => {
        const element = document.querySelector("ehagaki-composer") as HTMLElement & { preferredHeight: number | null };
        return element.preferredHeight;
    })).toBeGreaterThan(0);
    await expect.poll(() => page.evaluate(() => (window as any).__liteLocalePreferredDelayState.preferredEvents))
        .toBeGreaterThanOrEqual(1);
    await expect.poll(() => page.evaluate(() => (window as any).__liteLocalePreferredDelayState.ready)).toBe(true);
});

test("Lite auto-grows the editor by rendered lines and keeps overflow inside Tiptap", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = { submitted: 0, preferredEvents: [] as number[] };
        (window as any).__liteAutoGrowState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            assetBase: string;
            preferredHeight: number | null;
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
        };
        composer.assetBase = `${componentOrigin}/host-owned/`;
        composer.style.cssText = "display: block; width: 360px; height: 640px;";
        composer.addEventListener("ehagaki-preferred-height-change", (event) => {
            const height = (event as CustomEvent<{ height: number }>).detail.height;
            state.preferredEvents.push(height);
            composer.style.height = `${height}px`;
        });
        composer.configureHostOwned({
            submit: () => {
                state.submitted += 1;
                return { eventId: "a".repeat(64) };
            },
            editorMinLines: 1,
            editorMaxLines: 3,
            keyboardButtonBarEnabled: false,
        });
        document.body.append(composer);
        await composer.whenReady();
        (window as any).__liteAutoGrowComposer = composer;
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    const measure = () => page.evaluate(() => {
        const root = document.querySelector("ehagaki-composer")?.shadowRoot!;
        const editor = root.querySelector<HTMLElement>(".tiptap-editor")!;
        const outer = root.querySelector<HTMLElement>(".composer-scroll-region")!;
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & { preferredHeight: number | null };
        const paragraph = editor.querySelector("p");
        const range = document.createRange();
        if (paragraph) range.selectNodeContents(paragraph);
        const visualLines = new Set(Array.from(range.getClientRects()).map((rect) => Math.round(rect.top))).size;
        return {
            height: Math.round(editor.getBoundingClientRect().height * 100) / 100,
            lineHeight: Number.parseFloat(getComputedStyle(editor).lineHeight),
            clientHeight: editor.clientHeight,
            scrollHeight: editor.scrollHeight,
            visualLines,
            outerClientHeight: outer.clientHeight,
            outerScrollHeight: outer.scrollHeight,
            preferredHeight: composer.preferredHeight,
        };
    });

    const empty = await measure();
    expect(empty.preferredHeight).toBeGreaterThan(0);
    await editor.click();
    await editor.pressSequentially("one line");
    await expect.poll(measure).toMatchObject({ height: empty.height });
    expect((await measure()).preferredHeight).toBe(empty.preferredHeight);

    await editor.press("Enter");
    await editor.pressSequentially("two lines");
    await expect.poll(measure).toMatchObject({
        height: Math.round((empty.height + empty.lineHeight) * 100) / 100,
    });
    await expect.poll(async () => (await measure()).preferredHeight).toBeGreaterThan(empty.preferredHeight!);
    const twoLines = await measure();

    await editor.press("Enter");
    await editor.pressSequentially("three lines");
    await expect.poll(measure).toMatchObject({
        height: Math.round((empty.height + empty.lineHeight * 2) * 100) / 100,
    });
    await expect.poll(async () => (await measure()).preferredHeight).toBeGreaterThan(twoLines.preferredHeight!);
    const threeLines = await measure();

    await editor.press("Enter");
    await editor.pressSequentially("four lines");
    await expect.poll(measure).toMatchObject({
        height: Math.round((empty.height + empty.lineHeight * 2) * 100) / 100,
    });
    expect(await measure()).toMatchObject({
        outerScrollHeight: expect.any(Number),
    });
    const explicitOverflow = await measure();
    expect(explicitOverflow.preferredHeight).toBe(threeLines.preferredHeight);
    expect(explicitOverflow.scrollHeight).toBeGreaterThan(explicitOverflow.clientHeight);
    expect(explicitOverflow.outerScrollHeight).toBeLessThanOrEqual(explicitOverflow.outerClientHeight + 1);

    await page.evaluate(async () => {
        await (window as any).__liteAutoGrowComposer.setContext({ content: "wrap ".repeat(20) });
    });
    await expect.poll(measure).toMatchObject({
        height: Math.round((empty.height + empty.lineHeight * 2) * 100) / 100,
    });
    const softWrapped = await measure();
    expect(softWrapped.visualLines).toBeGreaterThanOrEqual(4);
    expect(softWrapped.scrollHeight).toBeGreaterThan(softWrapped.clientHeight);

    await composer.evaluate((element) => element.style.width = "320px");
    await expect.poll(async () => (await measure()).preferredHeight).toBe(explicitOverflow.preferredHeight);
    const narrowWidth = await measure();
    expect(narrowWidth.visualLines).toBeGreaterThanOrEqual(4);
    await composer.evaluate((element) => element.style.width = "640px");
    await expect.poll(async () => (await measure()).preferredHeight).toBeLessThan(narrowWidth.preferredHeight!);
    const wideWidth = await measure();
    await composer.evaluate((element) => element.style.width = "320px");
    await expect.poll(async () => (await measure()).preferredHeight).toBe(narrowWidth.preferredHeight);
    expect(wideWidth.preferredHeight).toBeLessThan(narrowWidth.preferredHeight!);

    await page.evaluate(async () => {
        await (window as any).__liteAutoGrowComposer.setContext({ content: "delete me" });
    });
    await expect.poll(measure).toMatchObject({ height: empty.height });
    await expect.poll(async () => (await measure()).preferredHeight).toBe(empty.preferredHeight);
    await editor.click();
    await editor.press("Control+A");
    await editor.press("Backspace");
    await expect.poll(measure).toMatchObject({ height: empty.height });
    await expect.poll(async () => (await measure()).preferredHeight).toBe(empty.preferredHeight);

    await page.evaluate(async () => {
        await (window as any).__liteAutoGrowComposer.setContext({ content: "submit and clear" });
    });
    await editor.press("Control+Enter");
    await expect.poll(() => page.evaluate(() => (window as any).__liteAutoGrowState.submitted)).toBe(1);
    await expect.poll(measure).toMatchObject({ height: empty.height });
    await expect.poll(async () => (await measure()).preferredHeight).toBe(empty.preferredHeight);
    await expect(editor).toHaveText("");

    await page.evaluate(async () => {
        await (window as any).__liteAutoGrowComposer.setContext({
            content: "context body",
            reply: "note1zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zyg3zygsglnzgl",
            quotes: [],
        });
    });
    await expect(composer.locator(".reply-quote-preview")).toHaveCount(1);
    await expect.poll(async () => (await measure()).preferredHeight).toBeGreaterThan(empty.preferredHeight!);
    await page.evaluate(async () => {
        await (window as any).__liteAutoGrowComposer.setContext({ content: "", reply: null, quotes: [] });
    });
    await expect(composer.locator(".reply-quote-preview")).toHaveCount(0);
    await expect.poll(async () => (await measure()).preferredHeight).toBe(empty.preferredHeight);

    const eventState = await page.evaluate(() => {
        const state = (window as any).__liteAutoGrowState;
        return { count: state.preferredEvents.length, heights: [...state.preferredEvents] as number[] };
    });
    await page.evaluate(() => new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve())));
    const afterFrame = await page.evaluate(() => (window as any).__liteAutoGrowState.preferredEvents.length);
    expect(afterFrame).toBe(eventState.count);
    expect(eventState.count).toBeLessThanOrEqual(16);
    expect(eventState.heights.at(-1)).toBe((await measure()).preferredHeight);
    expect(eventState.heights.every((height, index) => index === 0 || height !== eventState.heights[index - 1])).toBe(true);
});

test("Lite publishes the measured preferred height before ready and reacts to ReasonInput", async ({ page }) => {
    await page.goto(hostOrigin);
    const initial = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            assetBase: string;
            preferredHeight: number | null;
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.assetBase = `${componentOrigin}/host-owned/`;
        composer.style.cssText = "display: block; width: 320px; height: 640px;";
        const preferredEvents: number[] = [];
        let preferredHeightAtReady: number | null = null;
        composer.addEventListener("ehagaki-preferred-height-change", (event) => {
            const height = (event as CustomEvent<{ height: number }>).detail.height;
            preferredEvents.push(height);
            composer.style.height = `${height}px`;
        });
        composer.addEventListener("ehagaki-ready", () => {
            preferredHeightAtReady = composer.preferredHeight;
        });
        composer.configureHostOwned({
            submit: () => undefined,
            contentWarningEnabled: true,
            editorMinLines: 1,
            editorMaxLines: 3,
        });
        document.body.append(composer);
        await composer.whenReady();
        const surface = composer.shadowRoot!.querySelector<HTMLElement>(".composer-scroll-content")!;
        return {
            preferredHeight: composer.preferredHeight,
            preferredHeightAtReady,
            preferredEvents,
            expectedHeight: Math.ceil(surface.getBoundingClientRect().height + 50),
        };
    }, { componentOrigin });

    expect(initial.preferredHeight).toBeGreaterThan(0);
    expect(Number.isInteger(initial.preferredHeight)).toBe(true);
    expect(initial.preferredHeight).toBe(initial.expectedHeight);
    expect(initial.preferredHeightAtReady).toBe(initial.preferredHeight);
    expect(initial.preferredEvents).toEqual([initial.preferredHeight]);

    const composer = page.locator("ehagaki-composer");
    const waitForPreferredHeight = () => page.evaluate(() => new Promise<number>((resolve) => {
        const element = document.querySelector("ehagaki-composer")!;
        element.addEventListener("ehagaki-preferred-height-change", (event) => {
            resolve((event as CustomEvent<{ height: number }>).detail.height);
        }, { once: true });
    }));

    const showReasonInput = waitForPreferredHeight();
    await composer.locator(".button-group-right button").first().click();
    const withReasonInput = await showReasonInput;
    expect(withReasonInput).toBe(initial.preferredHeight! + 50);

    const hideReasonInput = waitForPreferredHeight();
    await composer.locator(".button-group-right button").first().click();
    expect(await hideReasonInput).toBe(initial.preferredHeight);
});

test("Lite waits for an intrinsic measurement when an auto-grow host is initially hidden", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const wrapper = document.createElement("div");
        wrapper.style.cssText = "display: none; width: 320px;";
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            assetBase: string;
            preferredHeight: number | null;
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.assetBase = `${componentOrigin}/host-owned/`;
        composer.style.cssText = "display: block; width: 100%; height: 640px;";
        const state = {
            ready: false,
            preferredHeightAtReady: null as number | null,
            preferredEvents: [] as number[],
        };
        composer.addEventListener("ehagaki-preferred-height-change", (event) => {
            state.preferredEvents.push((event as CustomEvent<{ height: number }>).detail.height);
        });
        composer.addEventListener("ehagaki-ready", () => {
            state.preferredHeightAtReady = composer.preferredHeight;
        });
        composer.configureHostOwned({
            submit: () => undefined,
            editorMinLines: 1,
            editorMaxLines: 3,
        });
        wrapper.append(composer);
        document.body.append(wrapper);
        void composer.whenReady().then(() => { state.ready = true; });
        (window as any).__liteHiddenPreferredHeight = { wrapper, composer, state };
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    await expect(composer.locator(".tiptap-editor")).toHaveCount(1);
    await page.evaluate(() => new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve())));
    const hidden = await page.evaluate(() => {
        const { composer, state } = (window as any).__liteHiddenPreferredHeight;
        return { preferredHeight: composer.preferredHeight, ...state };
    });
    expect(hidden).toEqual({
        preferredHeight: null,
        ready: false,
        preferredHeightAtReady: null,
        preferredEvents: [],
    });

    const shown = await page.evaluate(async () => {
        const { wrapper, composer, state } = (window as any).__liteHiddenPreferredHeight;
        wrapper.style.display = "block";
        await composer.whenReady();
        const surface = composer.shadowRoot!.querySelector(".composer-scroll-content") as HTMLElement;
        return {
            preferredHeight: composer.preferredHeight,
            preferredHeightAtReady: state.preferredHeightAtReady,
            preferredEvents: state.preferredEvents,
            expectedHeight: Math.ceil(surface.getBoundingClientRect().height + 50),
        };
    });

    expect(shown.preferredHeight).toBeGreaterThan(0);
    expect(Number.isInteger(shown.preferredHeight)).toBe(true);
    expect(shown.preferredHeight).toBe(shown.expectedHeight);
    expect(shown.preferredEvents).toEqual([shown.preferredHeight]);
    expect(shown.preferredHeightAtReady).toBe(shown.preferredHeight);
});

test("Lite keeps an explicit auto-grow range while the emoji picker makes the Composer overflow", async ({ page }) => {
    await page.goto(hostOrigin);
    const initialPreferredHeight = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = { preferredEvents: [] as number[] };
        (window as any).__litePickerState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            assetBase: string;
            preferredHeight: number | null;
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
            setCustomEmojis(value: unknown): Promise<void>;
        };
        composer.assetBase = `${componentOrigin}/host-owned/`;
        composer.style.cssText = "display: block; width: 360px; height: 132px;";
        composer.addEventListener("ehagaki-preferred-height-change", (event) => {
            const height = (event as CustomEvent<{ height: number }>).detail.height;
            state.preferredEvents.push(height);
            composer.style.height = `${height}px`;
        });
        composer.configureHostOwned({
            submit: () => undefined,
            editorMinLines: 1,
            editorMaxLines: 3,
        });
        document.body.append(composer);
        await composer.whenReady();
        await composer.setCustomEmojis([{ shortcode: "wave", url: "https://example.invalid/wave.webp" }]);
        const initialHeight = composer.preferredHeight;
        await composer.setContext({ content: "one\ntwo\nthree\nfour" });
        return initialHeight;
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    await expect.poll(() => composer.evaluate((element) => (
        element as HTMLElement & { preferredHeight: number | null }
    ).preferredHeight)).toBeGreaterThan(initialPreferredHeight ?? 0);
    const beforePicker = await composer.evaluate((element) => {
        const editor = element.shadowRoot!.querySelector<HTMLElement>(".tiptap-editor")!;
        const style = getComputedStyle(editor);
        return {
            height: editor.getBoundingClientRect().height,
            minHeight: Number.parseFloat(style.minHeight),
            maxHeight: Number.parseFloat(style.maxHeight),
            preferredHeight: (element as HTMLElement & { preferredHeight: number | null }).preferredHeight,
        };
    });
    expect(beforePicker.height).toBeCloseTo(beforePicker.maxHeight, 1);
    await composer.locator(".custom-emoji-button").click();
    await expect(composer.locator(".custom-emoji-picker-region")).toHaveCount(1);
    await expect.poll(() => composer.evaluate((element) => (
        element as HTMLElement & { preferredHeight: number | null }
    ).preferredHeight)).toBeGreaterThan(beforePicker.preferredHeight!);
    const afterPicker = await composer.evaluate((element) => {
        const shadow = element.shadowRoot!;
        const editor = shadow.querySelector<HTMLElement>(".tiptap-editor")!;
        const outer = shadow.querySelector<HTMLElement>(".composer-scroll-region")!;
        const style = getComputedStyle(editor);
        return {
            height: editor.getBoundingClientRect().height,
            minHeight: Number.parseFloat(style.minHeight),
            maxHeight: Number.parseFloat(style.maxHeight),
            outerClientHeight: outer.clientHeight,
            outerScrollHeight: outer.scrollHeight,
            preferredHeight: (element as HTMLElement & { preferredHeight: number | null }).preferredHeight,
        };
    });
    expect(afterPicker.height).toBeCloseTo(beforePicker.height, 1);
    expect(afterPicker.minHeight).toBe(beforePicker.minHeight);
    expect(afterPicker.maxHeight).toBe(beforePicker.maxHeight);
    expect(afterPicker.preferredHeight).toBeGreaterThan(beforePicker.preferredHeight!);
    await expect.poll(() => composer.evaluate((element) => {
        const outer = element.shadowRoot!.querySelector<HTMLElement>(".composer-scroll-region")!;
        return outer.scrollHeight - outer.clientHeight;
    })).toBeLessThanOrEqual(1);

    await composer.evaluate((element) => element.style.height = "132px");
    await expect.poll(() => composer.evaluate((element) => {
        const outer = element.shadowRoot!.querySelector<HTMLElement>(".composer-scroll-region")!;
        return outer.scrollHeight > outer.clientHeight;
    })).toBe(true);

    await composer.locator(".custom-emoji-button").click();
    await expect(composer.locator(".custom-emoji-picker-region")).toHaveCount(0);
    try {
        await expect.poll(() => composer.evaluate((element) => (
            element as HTMLElement & { preferredHeight: number | null }
        ).preferredHeight)).toBe(beforePicker.preferredHeight);
    } catch (error) {
        const after = await composer.evaluate((element) => {
            const shadow = element.shadowRoot!;
            const editor = shadow.querySelector<HTMLElement>(".tiptap-editor")!;
            const outer = shadow.querySelector<HTMLElement>(".composer-scroll-region")!;
            const height = (element as HTMLElement & { preferredHeight: number | null }).preferredHeight;
            return {
                preferredAfter: height === null ? 0 : height,
                editorHeightAfter: editor.getBoundingClientRect().height,
                outerClientHeight: outer.clientHeight,
                outerScrollHeight: outer.scrollHeight,
                pickerOpen: Number(Boolean(shadow.querySelector(".custom-emoji-picker-region"))),
            };
        });
        console.log('CI_METRICS ' + JSON.stringify({
            testLine: 1560,
            preferredBefore: beforePicker.preferredHeight,
            editorHeightBefore: beforePicker.height,
            ...after,
        }));
        throw error;
    }
    const withoutPicker = await composer.evaluate((element) => (
        element as HTMLElement & { preferredHeight: number | null }
    ).preferredHeight);
    expect(withoutPicker).toBe(beforePicker.preferredHeight);
    await expect.poll(() => composer.evaluate((element) => {
        const outer = element.shadowRoot!.querySelector<HTMLElement>(".composer-scroll-region")!;
        return outer.scrollHeight <= outer.clientHeight + 1;
    })).toBe(true);

    const events = await page.evaluate(() => (window as any).__litePickerState.preferredEvents as number[]);
    expect(events).toContain(afterPicker.preferredHeight);
    expect(events.at(-1)).toBe(withoutPicker);
});

test("Lite preferred height accounts for the immutable KeyboardButtonBar reservation", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const mount = async (keyboardButtonBarEnabled: boolean) => {
            const composer = document.createElement("ehagaki-composer") as HTMLElement & {
                assetBase: string;
                preferredHeight: number | null;
                configureHostOwned(value: unknown): void;
                whenReady(): Promise<void>;
            };
            composer.assetBase = `${componentOrigin}/host-owned/`;
            composer.style.cssText = "display: block; width: 320px; height: 640px;";
            composer.configureHostOwned({
                submit: () => undefined,
                keyboardButtonBarEnabled,
                editorMinLines: 1,
                editorMaxLines: 3,
            });
            document.body.append(composer);
            await composer.whenReady();
            const surface = composer.shadowRoot!.querySelector<HTMLElement>(".composer-scroll-content")!;
            const measurement = {
                preferredHeight: composer.preferredHeight,
                surfaceHeight: surface.getBoundingClientRect().height,
            };
            composer.remove();
            await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
            return measurement;
        };
        return { enabled: await mount(true), disabled: await mount(false) };
    }, { componentOrigin });

    expect(result.enabled.preferredHeight).toBe(Math.ceil(result.enabled.surfaceHeight) + 50);
    expect(result.disabled.preferredHeight).toBe(Math.ceil(result.disabled.surfaceHeight));
    expect(result.enabled.preferredHeight! - result.disabled.preferredHeight!).toBe(50);
});

test("Lite clears and recomputes preferred height across reconnect without accepting stale mount callbacks", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            assetBase: string;
            preferredHeight: number | null;
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
        };
        composer.assetBase = `${componentOrigin}/host-owned/`;
        composer.style.cssText = "display: block; width: 640px; height: 640px;";
        const preferredEvents: number[] = [];
        composer.addEventListener("ehagaki-preferred-height-change", (event) => {
            preferredEvents.push((event as CustomEvent<{ height: number }>).detail.height);
        });
        composer.configureHostOwned({
            submit: () => undefined,
            keyboardButtonBarEnabled: false,
            editorMinLines: 1,
            editorMaxLines: 3,
        });
        document.body.append(composer);
        await composer.whenReady();
        const firstMountHeight = composer.preferredHeight;

        await composer.setContext({ content: "W".repeat(200) });
        composer.remove();
        const preferredHeightAfterDisconnect = composer.preferredHeight;
        preferredEvents.length = 0;
        composer.style.width = "320px";
        document.body.append(composer);
        await composer.whenReady();
        const surface = composer.shadowRoot!.querySelector<HTMLElement>(".composer-scroll-content")!;
        const expectedHeight = Math.ceil(surface.getBoundingClientRect().height);
        await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
        return {
            firstMountHeight,
            preferredHeightAfterDisconnect,
            reconnectedHeight: composer.preferredHeight,
            expectedHeight,
            preferredEvents,
        };
    }, { componentOrigin });

    expect(result.firstMountHeight).toBeGreaterThan(0);
    expect(result.preferredHeightAfterDisconnect).toBeNull();
    expect(result.reconnectedHeight).toBe(result.expectedHeight);
    expect(result.preferredEvents).toEqual([result.reconnectedHeight]);
});

test("Lite keyboard options hide the bar and submit plain Enter repeatedly", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = {
            outputs: [] as any[],
            submitOptions: [] as { hasShortcutId: boolean; shortcutId: string | null }[],
        };
        (window as any).__liteKeyboardState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.configureHostOwned({
            submit(output: unknown, options: { shortcutId?: string }) {
                state.outputs.push(JSON.parse(JSON.stringify(output)));
                state.submitOptions.push({
                    hasShortcutId: Object.hasOwn(options, "shortcutId"),
                    shortcutId: options.shortcutId ?? null,
                });
                return { eventId: "c".repeat(64) };
            },
            keyboardButtonBarEnabled: false,
            enterKeyBehavior: "submit",
        });
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    await expect(composer.locator(".footer-button-bar")).toHaveCount(0);
    await expect(composer.locator(".tiptap-editor")).toHaveAttribute("enterkeyhint", "send");
    const layout = await composer.evaluate((element) => {
        const style = getComputedStyle(element.shadowRoot!.querySelector<HTMLElement>(".ehagaki-web-component-shell")!);
        return {
            barHeight: style.getPropertyValue("--keyboard-button-bar-height").trim(),
            reservedHeight: style.getPropertyValue("--composer-bottom-reserved-height").trim(),
            reasonBottom: style.getPropertyValue("--reason-input-bottom").trim(),
        };
    });
    expect(layout).toEqual({ barHeight: "0px", reservedHeight: "0px", reasonBottom: "0px" });

    const editor = composer.locator(".tiptap-editor");
    await editor.click();
    await page.clock.install();
    // Keep the ContentTrackingExtension's 300ms timer pending while the real
    // keyboard path receives Enter, so this cannot pass because of elapsed time
    // between separate Playwright actions.
    await editor.pressSequentially("first post");
    await editor.press("Enter");
    await expect.poll(() => page.evaluate(() => (window as any).__liteKeyboardState.outputs.length)).toBe(1);
    expect(await page.evaluate(() => (window as any).__liteKeyboardState.submitOptions[0])).toEqual({ hasShortcutId: false, shortcutId: null });
    await expect(editor).toHaveText("");

    await editor.pressSequentially("second post");
    await editor.press("Enter");
    await expect.poll(() => page.evaluate(() => (window as any).__liteKeyboardState.outputs.length)).toBe(2);
    expect(await page.evaluate(() => (window as any).__liteKeyboardState.submitOptions[1])).toEqual({ hasShortcutId: false, shortcutId: null });
    await expect(editor).toHaveText("");

    const waitForContentTracking = () => page.evaluate(() => new Promise<void>((resolve) => {
        window.addEventListener("editor-content-changed", () => resolve(), { once: true });
    }));
    let contentTracking = waitForContentTracking();
    await editor.pressSequentially("line one");
    await page.clock.fastForward(300);
    await contentTracking;
    // Playwright's mobile device emulation does not provide a physical
    // keyboard. Dispatch the modifier explicitly to test the handler contract
    // consistently across Chromium and WebKit.
    await page.evaluate(() => {
        const editor = document.querySelector("ehagaki-composer")?.shadowRoot?.querySelector<HTMLElement>(".tiptap-editor");
        editor?.dispatchEvent(new KeyboardEvent("keydown", {
            key: "Enter",
            bubbles: true,
            cancelable: true,
            shiftKey: true,
        }));
    });
    await expect.poll(() => page.evaluate(() => (window as any).__liteKeyboardState.outputs.length)).toBe(2);
    await expect(editor).toContainText("line one");
    await editor.press("Enter");
    await expect.poll(() => page.evaluate(() => (window as any).__liteKeyboardState.outputs.length)).toBe(3);
    await expect(editor).toHaveText("");
});

test("Lite asks for confirmation before handing content with a secret key to the Host", async ({ page }) => {
    const secretText = `nsec1${"q".repeat(58)}`;
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin, secretText }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = { contents: [] as string[] };
        (window as any).__liteSecretKeyState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            assetBase: string;
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
        };
        composer.assetBase = `${componentOrigin}/host-owned/`;
        composer.configureHostOwned({
            submit(output: { content: string }) {
                state.contents.push(output.content);
                return { eventId: "e".repeat(64) };
            },
        });
        document.body.append(composer);
        await composer.whenReady();
        await composer.setContext({ content: secretText });
    }, { componentOrigin, secretText });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    const dialog = composer.locator(".secretkey-warning-dialog");
    const submitted = () => page.evaluate(() => (window as any).__liteSecretKeyState.contents as string[]);

    await editor.click();
    await editor.press("Control+Enter");
    await expect(dialog).toBeVisible();
    // A repeated shortcut while the dialog is open does not submit.
    await editor.press("Control+Enter").catch(() => undefined);
    expect(await submitted()).toEqual([]);

    await dialog.getByRole("button", { name: "Cancel", exact: true }).or(dialog.getByRole("button", { name: "キャンセル", exact: true })).click();
    await expect(dialog).not.toBeVisible();
    expect(await submitted()).toEqual([]);
    await expect(editor).toHaveText(secretText);

    await editor.click();
    await editor.press("Control+Enter");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Post anyway", exact: true }).or(dialog.getByRole("button", { name: "このまま投稿", exact: true })).click();
    await expect(dialog).not.toBeVisible();
    await expect.poll(submitted).toEqual([secretText]);
});

test("Lite default newline mode keeps Enter as a newline and Ctrl+Enter as submit", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = {
            outputs: [] as unknown[],
            submitOptions: [] as { hasShortcutId: boolean; shortcutId: string | null }[],
        };
        (window as any).__liteDefaultKeyboardState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.configureHostOwned({
            submit(output: unknown, options: { shortcutId?: string }) {
                state.outputs.push(output);
                state.submitOptions.push({
                    hasShortcutId: Object.hasOwn(options, "shortcutId"),
                    shortcutId: options.shortcutId ?? null,
                });
                return { eventId: "d".repeat(64) };
            },
        });
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    await editor.click();
    const waitForContentTracking = () => page.evaluate(() => new Promise<void>((resolve) => {
        window.addEventListener("editor-content-changed", () => resolve(), { once: true });
    }));
    let contentTracking = waitForContentTracking();
    await editor.pressSequentially("newline text");
    await contentTracking;
    contentTracking = waitForContentTracking();
    await editor.press("Enter");
    await contentTracking;
    await expect(composer.locator(".tiptap-editor > p")).toHaveCount(2);
    await expect.poll(() => page.evaluate(() => (window as any).__liteDefaultKeyboardState.outputs.length)).toBe(0);

    await editor.press("Control+Enter");
    await expect.poll(() => page.evaluate(() => (window as any).__liteDefaultKeyboardState.outputs.length)).toBe(1);
    expect(await page.evaluate(() => (window as any).__liteDefaultKeyboardState.submitOptions[0])).toEqual({ hasShortcutId: false, shortcutId: null });
    await expect(editor).toHaveText("");
});

test("Lite explicit submit shortcuts replace defaults and pass only the matched shortcut ID", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = { calls: [] as { id: string | null; hasId: boolean }[] };
        (window as any).__liteExplicitShortcutState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.configureHostOwned({
            submit(_output: unknown, options: { shortcutId?: string }) {
                state.calls.push({ id: options.shortcutId ?? null, hasId: Object.hasOwn(options, "shortcutId") });
                return { eventId: "f".repeat(64) };
            },
            submitShortcuts: [
                { id: "primary", modifiers: ["ctrlOrMeta"] },
                { id: "alt", modifiers: ["alt"] },
                { id: "shift", modifiers: ["shift"] },
            ],
        });
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    await editor.click();
    await editor.pressSequentially("ctrl");
    await editor.press("Control+Enter");
    await expect.poll(() => page.evaluate(() => (window as any).__liteExplicitShortcutState.calls.length)).toBe(1);
    await editor.pressSequentially("meta");
    await editor.press("Meta+Enter");
    await expect.poll(() => page.evaluate(() => (window as any).__liteExplicitShortcutState.calls.length)).toBe(2);
    await editor.pressSequentially("alt");
    await editor.press("Alt+Enter");
    await expect.poll(() => page.evaluate(() => (window as any).__liteExplicitShortcutState.calls.length)).toBe(3);
    await editor.pressSequentially("shift");
    await page.evaluate(() => {
        const editor = document.querySelector("ehagaki-composer")?.shadowRoot?.querySelector<HTMLElement>(".tiptap-editor");
        editor?.dispatchEvent(new KeyboardEvent("keydown", {
            key: "Enter",
            bubbles: true,
            cancelable: true,
            shiftKey: true,
        }));
    });
    await expect.poll(() => page.evaluate(() => (window as any).__liteExplicitShortcutState.calls.length)).toBe(4);

    expect(await page.evaluate(() => (window as any).__liteExplicitShortcutState.calls)).toEqual([
        { id: "primary", hasId: true },
        { id: "primary", hasId: true },
        { id: "alt", hasId: true },
        { id: "shift", hasId: true },
    ]);

    await editor.pressSequentially("extra modifier");
    await editor.press("Control+Shift+Enter");
    await expect.poll(() => page.evaluate(() => (window as any).__liteExplicitShortcutState.calls.length)).toBe(4);
    await expect(editor).toContainText("extra modifier");
});

test("Lite host-defined NumpadEnter shortcut prevents duplicate pending submits and clears on success", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = {
            calls: [] as { id: string | null; content: string }[],
            resolveSubmit: null as ((value: unknown) => void) | null,
            events: [] as string[],
        };
        (window as any).__liteNumpadShortcutState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(options: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.configureHostOwned({
            submit(output: { content: string }, options: { shortcutId?: string }) {
                state.calls.push({ id: options.shortcutId ?? null, content: output.content });
                return new Promise((resolve) => { state.resolveSubmit = resolve; });
            },
            submitShortcuts: [{ id: "numpad-primary", modifiers: ["ctrl"] }],
        });
        composer.addEventListener("ehagaki-post-success", () => state.events.push("success"));
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    await editor.click();
    await editor.pressSequentially("numpad pending");
    await editor.press("Control+NumpadEnter");
    await expect.poll(() => page.evaluate(() => (window as any).__liteNumpadShortcutState.calls.length)).toBe(1);
    await editor.press("Control+NumpadEnter");
    await expect.poll(() => page.evaluate(() => (window as any).__liteNumpadShortcutState.calls.length)).toBe(1);
    expect(await page.evaluate(() => (window as any).__liteNumpadShortcutState.calls)).toEqual([
        { id: "numpad-primary", content: "numpad pending" },
    ]);
    await page.evaluate(() => (window as any).__liteNumpadShortcutState.resolveSubmit({ eventId: "e".repeat(64) }));
    await expect.poll(() => page.evaluate(() => (window as any).__liteNumpadShortcutState.events)).toContain("success");
    await expect(editor).toHaveText("");
});

test("Lite host-defined shortcut retains content when the Host submit rejects", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = { calls: [] as string[] };
        (window as any).__liteRejectedShortcutState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(options: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.configureHostOwned({
            submit(output: { content: string }, options: { shortcutId?: string }) {
                state.calls.push(`${options.shortcutId}:${output.content}`);
                return Promise.reject(new Error("expected shortcut failure"));
            },
            submitShortcuts: [{ id: "reject-shortcut", modifiers: ["alt"] }],
        });
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin });

    const composer = page.locator("ehagaki-composer");
    const editor = composer.locator(".tiptap-editor");
    await editor.click();
    await editor.pressSequentially("keep shortcut content");
    await editor.press("Alt+Enter");
    await expect.poll(() => page.evaluate(() => (window as any).__liteRejectedShortcutState.calls.length)).toBe(1);
    await expect(editor).toHaveText("keep shortcut content");
    expect(await page.evaluate(() => (window as any).__liteRejectedShortcutState.calls)).toEqual([
        "reject-shortcut:keep shortcut content",
    ]);
});

test("Lite explicit empty submit shortcuts disable modified Enter submit", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = { calls: 0 };
        (window as any).__liteDisabledShortcutState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.configureHostOwned({
            submit() { state.calls += 1; return { eventId: "g".repeat(64) }; },
            submitShortcuts: [],
        });
        document.body.append(composer);
        await composer.whenReady();
    }, { componentOrigin });

    const editor = page.locator("ehagaki-composer .tiptap-editor");
    await editor.click();
    await editor.pressSequentially("disabled");
    await editor.press("Control+Enter");
    await expect.poll(() => page.evaluate(() => (window as any).__liteDisabledShortcutState.calls)).toBe(0);
    await expect(editor).toContainText("disabled");
});

test("Lite requires pre-connect Host-owned configuration without making assetBase a hard error", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & { whenReady(): Promise<void> };
        const events: string[] = [];
        composer.addEventListener("ehagaki-initialization-error", () => events.push("error"));
        document.body.append(composer);
        const rejected = await composer.whenReady().then(() => false, () => true);
        return { rejected, events };
    }, { componentOrigin });
    expect(result).toEqual({ rejected: true, events: ["error"] });
});

test("Lite ignores auto-login while preserving Host-owned ready", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        let getPublicKeyCalls = 0;
        window.nostr = {
            getPublicKey: async () => {
                getPublicKeyCalls += 1;
                return "ab".repeat(32);
            },
            signEvent: async (event: unknown) => event,
        } as any;
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            autoLogin: boolean;
            configureHostOwned(options: unknown): void;
            whenReady(): Promise<void>;
        };
        composer.setAttribute("auto-login", "");
        let readyEvents = 0;
        composer.addEventListener("ehagaki-ready", () => readyEvents += 1);
        composer.configureHostOwned({ submit: () => undefined });
        document.body.append(composer);
        await composer.whenReady();
        return { autoLogin: composer.autoLogin, getPublicKeyCalls, readyEvents };
    }, { componentOrigin });

    expect(result).toEqual({ autoLogin: true, getPublicKeyCalls: 0, readyEvents: 1 });
});

test("Lite configuration is immutable and aborts host work when disconnected", async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = { uploadCalls: 0, aborted: false, resolveUpload: null as ((value: unknown) => void) | null };
        (window as any).__liteAbortState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
            setSettings(value: unknown): Promise<unknown>;
        };
        const options = {
            submit: () => ({ eventId: "a".repeat(64) }),
            uploadMedia: (_file: File, _metadata: unknown, { signal }: { signal: AbortSignal }) => {
                state.uploadCalls += 1;
                signal.addEventListener("abort", () => { state.aborted = true; }, { once: true });
                return new Promise((resolve) => { state.resolveUpload = resolve; });
            },
        };
        composer.configureHostOwned(options);
        let secondConfigure = "resolved";
        try { composer.configureHostOwned(options); } catch (error) { secondConfigure = (error as Error).name; }
        document.body.append(composer);
        await composer.whenReady();
        await composer.setSettings({ imageCompressionLevel: "none" });
        (window as any).__liteSecondConfigure = secondConfigure;
    }, { componentOrigin });
    expect(await page.evaluate(() => (window as any).__liteSecondConfigure)).toBe("InvalidStateError");
    const composer = page.locator("ehagaki-composer");
    await composer.locator('input[type="file"]').setInputFiles({
        name: "pending.png",
        mimeType: "image/png",
        buffer: Buffer.alloc(21 * 1024),
    });
    await expect.poll(() => page.evaluate(() => (window as any).__liteAbortState.uploadCalls)).toBe(1);
    await composer.evaluate((element) => element.remove());
    await expect.poll(() => page.evaluate(() => (window as any).__liteAbortState.aborted)).toBe(true);
});

test("Lite does not flow into account, history, or relay state", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(({ componentStoragePrefix }) => {
        localStorage.setItem(`${componentStoragePrefix}nostr-accounts`, JSON.stringify([{ pubkeyHex: "f".repeat(64), type: "nip07" }]));
        localStorage.setItem(`${componentStoragePrefix}nostr-active-account`, "f".repeat(64));
        localStorage.setItem(`${componentStoragePrefix}nostr-relays-f${"f".repeat(63)}`, JSON.stringify({ "wss://example.invalid": { read: true, write: true } }));
    }, { componentStoragePrefix });
    await mountHostOwned(page);
    const state = await page.evaluate(() => ({
        postHistory: document.querySelector("ehagaki-composer")?.shadowRoot?.querySelectorAll(".post-history-btn").length ?? 0,
        login: document.querySelector("ehagaki-composer")?.shadowRoot?.querySelectorAll("button.login-btn").length ?? 0,
        placeholder: document.querySelector("ehagaki-composer")?.shadowRoot?.querySelectorAll(".editor-account-placeholder").length ?? 0,
    }));
    expect(state).toEqual({ postHistory: 0, login: 0, placeholder: 0 });
});

test("Lite keeps the explicit distribution asset base and lifecycle", async ({ page }) => {
    await page.goto(hostOrigin);
    const lite = await mountHostOwned(page);
    expect(lite.events).toContain("ehagaki-ready");
    expect(lite.assetBase).toBe(`${componentOrigin}/host-owned/`);
    expect(lite.uploadFileType).toBe("undefined");
});

test("Lite does not carry a queued context operation into a reconnect", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
        };
        const contextEvents: unknown[] = [];
        composer.configureHostOwned({ submit: () => undefined });
        composer.addEventListener("ehagaki-composer-context-updated", (event) => {
            contextEvents.push((event as CustomEvent).detail);
        });
        document.body.append(composer);
        await composer.whenReady();

        const staleOperation = composer.setContext({ content: "old-lite-mount-operation" });
        composer.remove();
        document.body.append(composer);
        await composer.whenReady();
        contextEvents.length = 0;
        const staleResult = await staleOperation.then(
            () => "resolved",
            (error: Error) => error.name,
        );
        return {
            staleResult,
            editorText: composer.shadowRoot?.querySelector(".tiptap-editor")?.textContent ?? "",
            contextEvents,
        };
    }, { componentOrigin });

    expect(result.staleResult).toBe("disconnected");
    expect(result.editorText).not.toContain("old-lite-mount-operation");
    expect(result.contextEvents).toEqual([]);
});

test("Lite keeps the Host-owned public contract across context, submission, media, and reconnect", async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto(hostOrigin);
    const replyEvent = finalizeEvent({ kind: 1, content: "preloaded Lite reply", tags: [], created_at: 1 }, generateSecretKey());
    const quoteEvent = finalizeEvent({ kind: 1, content: "preloaded Lite quote", tags: [], created_at: 2 }, generateSecretKey());
    const reply = nip19.noteEncode(replyEvent.id);
    const quote = nip19.noteEncode(quoteEvent.id);
    const channel = nip19.noteEncode("d".repeat(64));
        await page.evaluate(async ({ componentOrigin, reply, quote, channel, replyEvent, quoteEvent }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = { outputs: [] as any[], uploads: 0, events: [] as string[], webSocketConnections: 0 };
        (window as any).__liteContractState = state;
        const NativeWebSocket = window.WebSocket;
        (window as any).WebSocket = class extends NativeWebSocket {
            constructor(...args: ConstructorParameters<typeof WebSocket>) {
                state.webSocketConnections += 1;
                super(...args);
            }
        };
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            assetBase: string;
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
            setSettings(value: unknown): Promise<unknown>;
            setCustomEmojis(value: unknown): Promise<void>;
        };
        composer.assetBase = `${componentOrigin}/host-owned/`;
        composer.style.width = "360px";
        composer.style.height = "640px";
        composer.configureHostOwned({
            contentWarningEnabled: true,
            hashtagPinEnabled: true,
            submit(output: unknown) {
                state.outputs.push(JSON.parse(JSON.stringify(output)));
                return { eventId: "c".repeat(64) };
            },
            uploadMedia(file: File) {
                state.uploads += 1;
                return { url: `https://host.example/${file.name}`, imeta: { m: file.type, size: String(file.size) } };
            },
        });
        for (const name of ["ehagaki-ready", "ehagaki-post-success", "ehagaki-post-error", "ehagaki-composer-context-updated"]) {
            composer.addEventListener(name, () => state.events.push(name));
        }
        const preloadedProfiles = {
            [replyEvent.pubkey]: { displayName: "Lite Reply Author", picture: "https://example.com/reply.png" },
            [quoteEvent.pubkey]: { displayName: "Lite Quote Author", picture: "https://example.com/quote.png" },
        };
        const context = composer.setContext({
            content: "Lite seeded #context",
            reply,
            quotes: [quote],
            channel: {
                reference: channel,
                name: "Lite channel",
                about: "Host supplied channel preview",
            },
            preloadedEvents: { [replyEvent.id]: replyEvent, [quoteEvent.id]: quoteEvent },
            preloadedProfiles,
        });
        preloadedProfiles[replyEvent.pubkey] = {
            displayName: "Mutated Reply Author",
            picture: "https://example.com/mutated-reply.png",
        };
        preloadedProfiles[quoteEvent.pubkey] = {
            displayName: "Mutated Quote Author",
            picture: "https://example.com/mutated-quote.png",
        };
        document.body.append(composer);
        await composer.whenReady();
        await context;
        await composer.setSettings({ mediaFreePlacement: true, imageCompressionLevel: "none", videoCompressionLevel: "none" });
        await composer.setCustomEmojis([{ shortcode: "wave", url: "https://example.invalid/wave.webp" }]);
    }, { componentOrigin, reply, quote, channel, replyEvent, quoteEvent });

    const composer = page.locator("ehagaki-composer");
    await expect(composer.locator(".tiptap-editor")).toContainText("Lite seeded #context");
    await composer.locator(".reply-quote-preview").first().getByRole("button").first().click();
    await composer.locator(".reply-quote-preview").last().getByRole("button").first().click();
    await expect(composer.locator(".reply-quote-preview").first()).toContainText("preloaded Lite reply");
    await expect(composer.locator(".reply-quote-preview").last()).toContainText("preloaded Lite quote");
    await expect(composer.locator(".reply-quote-preview").first()).toContainText("Lite Reply Author");
    await expect(composer.locator(".reply-quote-preview").last()).toContainText("Lite Quote Author");
    await expect(composer.locator(".reply-quote-preview").first().locator("img.reply-quote-profile-avatar-image"))
        .toHaveAttribute("src", "https://example.com/reply.png?profile=true");
    await expect(composer.locator(".reply-quote-preview").last().locator("img.reply-quote-profile-avatar-image"))
        .toHaveAttribute("src", "https://example.com/quote.png?profile=true");
    expect(await page.evaluate(() => (window as any).__liteContractState.webSocketConnections)).toBe(0);
    await expect(composer.locator(".channel-context-preview")).toContainText("Lite channel");
    const closedGeometry = await composer.evaluate((element) => {
        const shadow = element.shadowRoot!;
        const component = element.getBoundingClientRect();
        const bar = shadow.querySelector<HTMLElement>(".footer-button-bar")!;
        const region = shadow.querySelector<HTMLElement>(".composer-scroll-region")!;
        return {
            footerPresent: !!shadow.querySelector(".footer-bar"),
            barBottom: bar.getBoundingClientRect().bottom,
            componentBottom: component.bottom,
            regionHeight: region.getBoundingClientRect().height,
        };
    });
    expect(closedGeometry.footerPresent).toBe(false);
    expect(Math.abs(closedGeometry.barBottom - closedGeometry.componentBottom)).toBeLessThanOrEqual(1);
    expect(closedGeometry.regionHeight).toBeGreaterThan(POST_EDITOR_MIN_HEIGHT);
    await composer.locator(".tiptap-editor").click();
    await composer.locator(".tiptap-editor").pressSequentially(" body #LiteTag ");
    await composer.locator(".button-group-right button").nth(0).click();
    await composer.locator("#content-warning-reason-input").fill("Lite CW");
    await composer.locator(".reason-input-container").evaluate(async node => { await Promise.all(node.getAnimations().map(animation => animation.finished)); });
    const warningGeometry = await composer.evaluate((element) => {
        const shadow = element.shadowRoot!;
        const reason = shadow.querySelector<HTMLElement>(".reason-input-container")!;
        const bar = shadow.querySelector<HTMLElement>(".footer-button-bar")!;
        return { reasonBottom: reason.getBoundingClientRect().bottom, barTop: bar.getBoundingClientRect().top };
    });
    expect(Math.abs(warningGeometry.reasonBottom - warningGeometry.barTop)).toBeLessThanOrEqual(1);
    await composer.locator(".custom-emoji-button").click();
    await composer.locator(".emoji-button[aria-label=':wave:']").click();
    await composer.locator('input[type="file"]').setInputFiles({
        name: "lite-media.png",
        mimeType: "image/png",
        buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=", "base64"),
    });
    await expect.poll(() => page.evaluate(() => (window as any).__liteContractState.uploads)).toBe(1);
    await composer.locator("button.post-button").click();
    await expect.poll(() => page.evaluate(() => (window as any).__liteContractState.outputs.length)).toBe(1);

    const result = await page.evaluate(async () => {
        const state = (window as any).__liteContractState;
        const current = document.querySelector("ehagaki-composer") as HTMLElement & { whenReady(): Promise<void> };
        current.remove();
        document.body.append(current);
        await current.whenReady();
        return state;
    });
    expect(result.events).toEqual(expect.arrayContaining([
        "ehagaki-ready",
        "ehagaki-composer-context-updated",
        "ehagaki-post-success",
    ]));
    expect(result.outputs[0]).toMatchObject({
        content: expect.stringContaining("#LiteTag"),
        context: {
            reply: { eventId: replyEvent.id },
            quotes: [{ eventId: quoteEvent.id }],
        },
    });
    expect(result.outputs[0].tags).toEqual(expect.arrayContaining([
        ["t", "litetag"],
        ["content-warning", "Lite CW"],
        ["emoji", "wave", "https://example.invalid/wave.webp"],
        expect.arrayContaining(["imeta", "url https://host.example/lite-media.png", "m image/png"]),
    ]));
});

test("Lite rejects setContext before changing context while Host submit is pending", async ({ page }) => {
    await page.goto(hostOrigin);
    const reply = nip19.noteEncode("b".repeat(64));
    const channel = nip19.noteEncode("c".repeat(64));
    await page.evaluate(async ({ componentOrigin, reply, channel }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = {
            submitStarted: false,
            submitted: null as any,
            resolveSubmit: null as ((value: unknown) => void) | null,
            events: [] as string[],
        };
        (window as any).__litePendingSubmitState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
            setContext(value: unknown): Promise<void>;
            setSettings(value: unknown): Promise<unknown>;
        };
        composer.configureHostOwned({
            submit(output: unknown) {
                state.submitStarted = true;
                state.submitted = JSON.parse(JSON.stringify(output));
                return new Promise((resolve) => { state.resolveSubmit = resolve; });
            },
        });
        composer.addEventListener("ehagaki-post-success", () => state.events.push("success"));
        document.body.append(composer);
        await composer.whenReady();
        await composer.setSettings({ imageCompressionLevel: "none", videoCompressionLevel: "none" });
        await composer.setContext({
            content: "before pending submit",
            reply,
            quotes: [],
            channel: { reference: channel, name: "before channel", about: "before channel about" },
        });
    }, { componentOrigin, reply, channel });

    const composer = page.locator("ehagaki-composer");
    await expect(composer.locator(".tiptap-editor")).toContainText("before pending submit");
    await expect(composer.locator(".reply-quote-preview")).toHaveCount(1);
    await expect(composer.locator(".channel-context-preview")).toContainText("before channel");
    await composer.locator("button.post-button").click();
    await expect.poll(() => page.evaluate(() => (window as any).__litePendingSubmitState.submitStarted)).toBe(true);

    const pending = await page.evaluate(async () => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & {
            setContext(value: unknown): Promise<void>;
        };
        const result = await composer.setContext({
            content: "must not apply while pending",
            reply: null,
            quotes: [],
            channel: null,
        }).then(
            () => "resolved",
            (error: Error) => error.message,
        );
        const shadow = composer.shadowRoot!;
        return {
            result,
            content: shadow.querySelector(".tiptap-editor")?.textContent ?? "",
            replies: shadow.querySelectorAll(".reply-quote-preview").length,
            channel: shadow.querySelector(".channel-context-preview")?.textContent ?? "",
            submitted: (window as any).__litePendingSubmitState.submitted,
        };
    });
    expect(pending.result).toBe("submission_in_progress");
    expect(pending.content).toContain("before pending submit");
    expect(pending.replies).toBe(1);
    expect(pending.channel).toContain("before channel");
    expect(pending.submitted.content).toContain("before pending submit");

    await page.evaluate(() => {
        (window as any).__litePendingSubmitState.resolveSubmit({ eventId: "d".repeat(64) });
    });
    await expect.poll(() => page.evaluate(() => (window as any).__litePendingSubmitState.events)).toContain("success");
    await expect(composer.locator(".tiptap-editor")).toHaveText("");
    await expect(composer.locator(".reply-quote-preview")).toHaveCount(0);
    await expect(composer.locator(".channel-context-preview")).toContainText("before channel");
});

test("Lite ignores a stale upload completion after reconnect", async ({ page }) => {
    await page.goto(hostOrigin);
    await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
        const state = {
            uploads: [] as string[],
            deferred: {} as Record<string, (value: unknown) => void>,
        };
        (window as any).__liteStaleUploadState = state;
        const composer = document.createElement("ehagaki-composer") as HTMLElement & {
            configureHostOwned(value: unknown): void;
            whenReady(): Promise<void>;
            setSettings(value: unknown): Promise<unknown>;
        };
        composer.configureHostOwned({
            submit: () => ({ eventId: "a".repeat(64) }),
            uploadMedia(file: File) {
                state.uploads.push(file.name);
                return new Promise((resolve) => { state.deferred[file.name] = resolve; });
            },
        });
        document.body.append(composer);
        await composer.whenReady();
        await composer.setSettings({ imageCompressionLevel: "none", mediaFreePlacement: true });
        (window as any).__liteStaleUploadComposer = composer;
    }, { componentOrigin });
    const png = {
        name: "stale.png",
        mimeType: "image/png",
        buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=", "base64"),
    };
    const composer = page.locator("ehagaki-composer");
    await composer.locator('input[type="file"]').setInputFiles(png);
    await expect.poll(() => page.evaluate(() => (window as any).__liteStaleUploadState.uploads.length)).toBe(1);
    await composer.evaluate((element) => element.remove());
    await page.evaluate(async () => {
        const composer = (window as any).__liteStaleUploadComposer as HTMLElement & {
            whenReady(): Promise<void>;
            setSettings(value: unknown): Promise<unknown>;
        };
        document.body.append(composer);
        await composer.whenReady();
        await composer.setSettings({ imageCompressionLevel: "none", mediaFreePlacement: true });
    });
    await page.locator("ehagaki-composer").locator('input[type="file"]').setInputFiles({ ...png, name: "current.png" });
    await expect.poll(() => page.evaluate(() => (window as any).__liteStaleUploadState.uploads.length)).toBe(2);
    await page.evaluate(() => (window as any).__liteStaleUploadState.deferred["stale.png"]({
        url: "https://host.example/stale.png",
        imeta: { m: "image/png", alt: "stale" },
    }));
    await expect(page.locator("ehagaki-composer img[src='https://host.example/stale.png']")).toHaveCount(0);
    await page.evaluate(() => (window as any).__liteStaleUploadState.deferred["current.png"]({
        url: "https://host.example/current.png",
        imeta: { m: "image/png", alt: "current" },
    }));
    await expect(page.locator("ehagaki-composer img[src='https://host.example/current.png']")).toHaveCount(1);
});

test("Lite rejects a full/Lite dual import deterministically", async ({ page }) => {
    await page.goto(hostOrigin);
    const result = await page.evaluate(async ({ componentOrigin }) => {
        await import(`${componentOrigin}/ehagaki-composer.js`);
        return await import(`${componentOrigin}/host-owned/ehagaki-composer.js`).then(
            () => "resolved",
            (error) => String(error.message),
        );
    }, { componentOrigin });
    expect(result).toContain("Cannot import the host-owned-lite");
});

test("Lite Resource Timing keeps initial media code lazy and resolves every capability from its own distribution", async ({ page, browserName, isMobile }) => {
    test.skip(browserName !== "chromium" || isMobile, "The controlled native-AAC-unavailable path requires desktop Chromium WebCodecs.");
    test.setTimeout(90_000);
    await page.goto(hostOrigin);
    await mountHostOwned(page);
    const initial = await page.evaluate(() => performance.getEntriesByType("resource").map((entry) => entry.name));
    for (const capability of ["HostOwnedCustomEmojiPicker-", "webp_enc", "mediabunnyCompression-", "mediabunny-aac-encoder-"]) {
        expect(initial.some((url) => url.includes(capability))).toBe(false);
    }
    await page.locator("ehagaki-composer").evaluate((element) => {
        const button = element.shadowRoot?.querySelector<HTMLButtonElement>(".custom-emoji-button");
        button?.click();
    });
    await expect.poll(() => page.evaluate(() => performance.getEntriesByType("resource").map((entry) => entry.name)))
        .toContainEqual(expect.stringContaining("/host-owned/assets/HostOwnedCustomEmojiPicker-"));
    await page.evaluate(async () => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & {
            setSettings(value: unknown): Promise<unknown>;
        };
        await composer.setSettings({ imageQualityLevel: "low", videoQualityLevel: "low" });
    });
    const imageBytes = await page.evaluate(async () => {
        const canvas = document.createElement('canvas'); canvas.width = 1200; canvas.height = 1200;
        const context = canvas.getContext('2d')!;
        const data = context.createImageData(1200, 1200);
        for (let i = 0; i < data.data.length; i++) data.data[i] = (i * 31 + (i >> 8)) % 256;
        context.putImageData(data, 0, 0);
        const blob = await new Promise<Blob>(resolve => canvas.toBlob(value => resolve(value!), 'image/png'));
        return [...new Uint8Array(await blob.arrayBuffer())];
    });
    await page.locator("ehagaki-composer").locator('input[type="file"]').setInputFiles({
        name: "large-image.png", mimeType: "image/png", buffer: Buffer.concat([Buffer.from(imageBytes), Buffer.alloc(5_000_000)]),
    });
    await expect.poll(() => page.evaluate(() => (window as any).__liteLastUpload?.type)).toBe('image/webp');
    expect(await page.evaluate(() => performance.getEntriesByType('resource').some(entry => /webp_enc/.test(entry.name)))).toBe(false);
    await page.evaluate(() => {
        (window as any).__liteLastUpload = undefined;
        const nativeToBlob = HTMLCanvasElement.prototype.toBlob;
        HTMLCanvasElement.prototype.toBlob = function(callback, type, quality) {
            return nativeToBlob.call(this, callback, type === 'image/webp' ? 'image/png' : type, quality);
        };
    });
    await page.locator("ehagaki-composer").locator('input[type="file"]').setInputFiles({
        name: "fallback-image.png", mimeType: "image/png",
        buffer: Buffer.concat([Buffer.from(imageBytes), Buffer.alloc(5_000_000)]),
    });
    await expect.poll(() => page.evaluate(() => (window as any).__liteLastUpload?.type)).toBe('image/webp');
    await expect.poll(() => page.evaluate(() => performance.getEntriesByType('resource').some(entry => /host-owned\/assets\/webp_enc/.test(entry.name)))).toBe(true);
    const imageResources = await page.evaluate(() => performance.getEntriesByType("resource").map((entry) => entry.name));

    // Use a new document for each media boundary so a pending previous handoff
    // and its cache state cannot conceal the next dynamic import.
    await page.goto(hostOrigin);
    await mountHostOwned(page);
    await page.evaluate(async () => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & {
            setSettings(value: unknown): Promise<unknown>;
        };
        await composer.setSettings({ videoCompressionLevel: "low" });
    });
    await page.locator("ehagaki-composer").locator('input[type="file"]').setInputFiles({
        name: "large-video.mp4",
        mimeType: "video/mp4",
        buffer: Buffer.alloc(201 * 1024),
    });
    await expect.poll(() => page.evaluate(() => performance.getEntriesByType("resource").map((entry) => entry.name)))
        .toContainEqual(expect.stringContaining("/host-owned/assets/mediabunnyCompression-"));
    const videoResources = await page.evaluate(() => performance.getEntriesByType("resource").map((entry) => entry.name));

    await page.goto(hostOrigin);
    await mountHostOwned(page);
    await page.evaluate(async () => {
        const composer = document.querySelector("ehagaki-composer") as HTMLElement & {
            setSettings(value: unknown): Promise<unknown>;
        };
        await composer.setSettings({ videoCompressionLevel: "low" });
    });
    const aacConditionStarted = await page.evaluate(async () => {
        if (!window.MediaRecorder || !("AudioEncoder" in window)) return false;
        const nativeAudioEncoder = (window as any).AudioEncoder;
        class NativeAacUnsupported extends nativeAudioEncoder {
            static isConfigSupported = async (config: unknown) => ({ supported: false, config });
        }
        Object.defineProperty(window, "AudioEncoder", { configurable: true, value: NativeAacUnsupported });

        const canvas = document.createElement("canvas");
        canvas.width = 640;
        canvas.height = 360;
        const context = canvas.getContext("2d")!;
        const audioContext = new AudioContext();
        const destination = audioContext.createMediaStreamDestination();
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        gain.gain.value = 0.001;
        oscillator.connect(gain).connect(destination);
        oscillator.start();
        const stream = new MediaStream([
            ...canvas.captureStream(30).getVideoTracks(),
            ...destination.stream.getAudioTracks(),
        ]);
        const chunks: Blob[] = [];
        const recorder = new MediaRecorder(stream, { mimeType: "video/webm;codecs=vp8,opus", videoBitsPerSecond: 4_000_000 });
        const stopped = new Promise<void>((resolve) => recorder.addEventListener("stop", () => resolve(), { once: true }));
        recorder.addEventListener("dataavailable", (event) => chunks.push(event.data));
        recorder.start();
        const pixels = context.createImageData(160, 90);
        context.imageSmoothingEnabled = false;
        for (let frame = 0; frame < 90; frame += 1) {
            crypto.getRandomValues(pixels.data);
            context.putImageData(pixels, 0, 0);
            context.drawImage(canvas, 0, 0, 160, 90, 0, 0, 640, 360);
            await new Promise((resolve) => setTimeout(resolve, 30));
        }
        recorder.stop();
        await stopped;
        oscillator.stop();
        await audioContext.close();
        const file = new File(chunks, "aac-fallback.webm", { type: "video/webm" });
        if (file.size <= 200 * 1024) return false;
        const input = document.querySelector("ehagaki-composer")?.shadowRoot?.querySelector<HTMLInputElement>('input[type="file"]');
        if (!input) return false;
        const transfer = new DataTransfer();
        transfer.items.add(file);
        input.files = transfer.files;
        input.dispatchEvent(new Event("change", { bubbles: true }));
        return true;
    });
    expect(aacConditionStarted).toBe(true);
    await expect.poll(() => page.evaluate(() => performance.getEntriesByType("resource").map((entry) => entry.name)))
        .toContainEqual(expect.stringContaining("/host-owned/assets/mediabunny-aac-encoder-"));
    const resources = [
        ...initial,
        ...imageResources,
        ...videoResources,
        ...await page.evaluate(() => performance.getEntriesByType("resource").map((entry) => entry.name)),
    ];
    const componentResources = resources.filter((url) => url.startsWith(componentOrigin));
    expect(componentResources.length).toBeGreaterThan(0);
    expect(componentResources.every((url) => url.startsWith(`${componentOrigin}/host-owned/`))).toBe(true);
    expect(resources.every((url) => !url.startsWith(`${hostOrigin}/assets/`))).toBe(true);
    expect(resources.every((url) => !url.startsWith(`${componentOrigin}/assets/`))).toBe(true);
});
for (const gallery of [false, true]) {
    test(`Lite keeps duplicate-name uploads in order with mixed compression (${gallery ? 'gallery' : 'editor'})`, async ({ page }) => {
        await page.goto(hostOrigin);
        const state = await page.evaluate(async ({ gallery, componentOrigin }) => {
            await import(`${componentOrigin}/host-owned/ehagaki-composer.js`);
            const canvas = document.createElement('canvas'); canvas.width = 1000; canvas.height = 1200;
            const context = canvas.getContext('2d')!; context.fillStyle = '#f00'; context.fillRect(0, 0, 1000, 1200);
            const png = await new Promise<Blob>(resolve => canvas.toBlob(blob => resolve(blob!), 'image/png'));
            canvas.width = canvas.height = 10;
            const small = await new Promise<Blob>(resolve => canvas.toBlob(blob => resolve(blob!), 'image/png'));
            const composer = document.createElement('ehagaki-composer') as any;
            composer.assetBase = `${componentOrigin}/host-owned/`;
            const uploads: { type: string; name: string; originalName: string }[] = [];
            (window as any).__duplicateUploads = uploads;
            composer.configureHostOwned({
                submit: () => ({ eventId: 'a'.repeat(64) }),
                uploadMedia: (file: File, metadata: { originalName: string }) => {
                    uploads.push({ type: file.type, name: file.name, originalName: metadata.originalName });
                    return { url: `https://media.example/duplicate-${uploads.length}.png` };
                },
            });
            document.body.append(composer);
            await composer.whenReady();
            await composer.setSettings({ mediaFreePlacement: !gallery, imageQualityLevel: 'medium' });
            const transfer = new DataTransfer();
            transfer.items.add(new File([png, new Uint8Array(100000)], 'image.png', { type: 'image/png' }));
            transfer.items.add(new File([small], 'image.png', { type: 'image/png' }));
            composer.shadowRoot.querySelector('.tiptap-editor').dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: transfer }));
            return { preview: [...new Uint8Array(await small.arrayBuffer())] };
        }, { gallery, componentOrigin });
        await page.route('https://media.example/**', route => route.fulfill({ contentType: 'image/png', body: Buffer.from(state.preview) }));
        await expect.poll(() => page.evaluate(() => (window as any).__duplicateUploads)).toEqual([
            { type: 'image/webp', name: 'image.webp', originalName: 'image.png' },
            { type: 'image/png', name: 'image.png', originalName: 'image.png' },
        ]);
        const images = page.locator('ehagaki-composer').locator(gallery ? '.media-gallery img' : '.tiptap-editor img');
        await expect(images).toHaveCount(2);
        await expect(images.nth(0)).toHaveAttribute('src', 'https://media.example/duplicate-1.png');
        await expect(images.nth(1)).toHaveAttribute('src', 'https://media.example/duplicate-2.png');
        if (gallery) {
            const arrowIcons = page.locator('ehagaki-composer').locator('.gallery-page-icon');
            await expect(arrowIcons).toHaveCount(2);
            const arrowUrl = `${componentOrigin}/host-owned/icons/arrow_back_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg`;
            for (const icon of await arrowIcons.all()) {
                await expect(icon).toHaveCSS('mask-image', `url("${arrowUrl}")`);
            }
            expect((await page.request.get(arrowUrl)).ok()).toBe(true);
        }
    });
}
