import { finalizeEvent, generateSecretKey, getPublicKey, type EventTemplate } from "nostr-tools";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createKeytten, type Keytten, type KeyttenOptions } from "../../../packages/keytten/src";
import { readScriptOptions } from "../../../packages/keytten/src/scriptOptions";
import { htmlCode, npmCode, scriptCode } from "../src/code";
import { hasFolded, readSettings, toCss, toOptions, toPageCss, writeSettings } from "../src/settings";

const read = (query: string) => readSettings(new URLSearchParams(query));

const EVERYTHING = "methods=nip46,nsec&theme=dark&locale=en&button=bottom-left&show=icon&accent=purple&background=cream&shape=rounded&profile=none&single&window-nostr&plain";

describe("keytten demo settings", () => {
    it.each(["", EVERYTHING, "button", "methods=nip07"])("come back from the address they are written to: %s", (query) => {
        const params = new URLSearchParams("lang=en&relay=wss://relay.keytten.test");
        const settings = read(query);
        writeSettings(settings, params);
        expect(readSettings(params)).toEqual(settings);
        expect(params.get("lang")).toBe("en");
        expect(params.get("relay")).toBe("wss://relay.keytten.test");
        writeSettings(read(""), params);
        expect([...params.keys()]).toEqual(["lang", "relay"]);
    });

    it("tell whether the folded part of the form has to be open", () => {
        expect(hasFolded(read("theme=dark&accent=blue&shape=square&button=bottom-left&show=icon&methods=nip07"))).toBe(false);
        for (const query of ["locale=en", "background=sky", "profile=none", "single", "window-nostr", "plain"]) {
            expect(hasFolded(read(query)), query).toBe(true);
        }
    });

    it("take the default for what the address has wrong", () => {
        expect(read("methods=password&theme=pink&locale=fr&button=middle&show=all&accent=red;}&background=url(x)&shape=star")).toEqual(read(""));
        expect(read("button").button).toBe("bottom-right");
        // The page offered the upper corners once.
        for (const corner of ["top-right", "top-left"]) expect(read(`button=${corner}`)).toEqual(read(""));
    });

    it.each(["", EVERYTHING, "show=icon", "button", "button&show=icon", "button=bottom-left", "methods=nip07", "background=sky", "accent=gray&background=navy"])("give a script tag that keytten reads the same way: %s", (query) => {
        const settings = read(query);
        const page = new DOMParser().parseFromString(scriptCode(settings, "ja"), "text/html");
        const { appName, ...options } = readScriptOptions({ ...page.querySelector("script")!.dataset }, "the page's title");
        expect(appName).toBe("My Client");
        // What a script tag leaves out is off, and several accounts are on.
        const off = { accountButton: false, allowPlainStorage: false, windowNostr: false, multipleAccounts: true };
        const { accountButton, ...others } = toOptions(settings);
        expect(options).toEqual({
            ...off, ...others,
            accountButton: typeof accountButton === "object" ? { showName: false, ...accountButton } : accountButton,
        });
    });

    it("ask no relays for a name and picture when they are not to be shown", () => {
        expect(npmCode(read("profile=none"), "en")).toContain("\n  profileRelays: false,\n");
        expect(scriptCode(read("profile=none"), "en")).toContain('\n  data-profile-relays="false"');
        expect(npmCode(read(""), "en") + scriptCode(read(""), "en")).not.toMatch(/profile/i);
    });

    describe("give code that works as it is", () => {
        const created: Keytten[] = [];
        const make = (options: KeyttenOptions) => {
            const keytten = createKeytten(options);
            created.push(keytten);
            return keytten;
        };
        const run = (code: string, names: Record<string, unknown>) => (
            new Function(...Object.keys(names), `return (async () => {${code}\nreturn typeof sign === "undefined" ? null : sign;\n})();`)(...Object.values(names))
        ) as Promise<((content: string) => Promise<{ pubkey: string }>) | null>;
        const find = <T extends HTMLElement>(selector: string) => vi.waitFor(() => {
            for (const host of document.querySelectorAll("[data-keytten]")) {
                const found = host.shadowRoot!.querySelector<T>(selector);
                if (found) return found;
            }
            throw new Error(`${selector} is not shown`);
        }, 10_000);

        afterEach(() => {
            for (const keytten of created.splice(0)) keytten.destroy();
            localStorage.clear();
            sessionStorage.clear();
            vi.unstubAllGlobals();
        });

        it.each([
            ["npm", ""], ["npm", "button&profile=none"], ["script", ""], ["script", "button=bottom-left&profile=none&single"],
        ])("%s: %s", async (way, query) => {
            const settings = read(query);
            const key = generateSecretKey();
            vi.stubGlobal("isSecureContext", true);
            HTMLDialogElement.prototype.showModal ??= function showModal(this: HTMLDialogElement) { this.open = true; };
            // No relay answers, and none is reached.
            vi.stubGlobal("WebSocket", class { constructor() { throw new Error("offline"); } });
            vi.stubGlobal("nostr", {
                getPublicKey: async () => getPublicKey(key),
                signEvent: async (event: EventTemplate) => finalizeEvent(event, key),
            });

            const start = async () => {
                if (way === "npm") {
                    document.body.innerHTML = htmlCode(settings, "en");
                    return run(npmCode(settings, "en").replace(/^import .*$/m, ""), { createKeytten: make });
                }
                const page = new DOMParser().parseFromString(scriptCode(settings, "en"), "text/html");
                const [tag, script] = page.querySelectorAll("script");
                expect(script.type).toBe("module");
                document.body.replaceChildren(...[...page.body.children].filter((element) => element.localName !== "script"));
                return run(script.textContent!, { window: { keytten: make(readScriptOptions({ ...tag.dataset }, "")) } });
            };
            const login = () => document.getElementById("login")!;
            const inPage = () => document.querySelector("#account [data-keytten]");

            const sign = await start();
            expect(login().hidden).toBe(false);
            login().click();
            (await find("[data-method=nip07]:not(:disabled)")).click();
            await vi.waitFor(() => expect(login().hidden).toBe(true), 10_000);
            expect(await find("button[aria-haspopup=dialog]")).toBeTruthy();
            expect(inPage() !== null).toBe(settings.button === "page");
            if (sign) expect((await sign("hello")).pubkey).toBe(getPublicKey(key));

            // The same after a reload.
            created.pop()!.destroy();
            await start();
            await vi.waitFor(() => expect(login().hidden).toBe(true), 10_000);
            await find("button[aria-haspopup=dialog]");
            created.at(-1)!.logout();
            expect(login().hidden).toBe(false);
        }, 30_000);
    });

    it("name every option that differs from keytten's default in the npm code", () => {
        const code = npmCode(read(EVERYTHING), "en");
        for (const name of Object.keys(toOptions(read(EVERYTHING)))) expect(code).toContain(`\n  ${name}: `);
        expect(npmCode(read(""), "en")).toContain('\n  accountButton: { target: "#account", showName: true },\n');
        expect(npmCode(read(""), "en")).not.toMatch(/theme:|locale:|methods:/);
        expect(npmCode(read("show=icon"), "en")).toContain('\n  accountButton: { target: "#account" },\n');
        expect(npmCode(read("button=bottom-left"), "en")).toContain('\n  accountButton: { position: "bottom-left", showName: true },\n');
        expect(npmCode(read("button=bottom-left&show=icon"), "en")).toContain('\n  accountButton: "bottom-left",\n');
        expect(scriptCode(read("button=bottom-left"), "en")).toContain('\n  data-account-button="bottom-left"\n  data-account-button-show-name>');
    });

    it("give CSS only for a look that is not keytten's own", () => {
        expect(toCss(read("theme=dark"))).toBe("");
        expect(toCss(read("shape=rounded"))).toBe(":root {\n  --keytten-radius: 12px;\n  --keytten-button-radius: 12px;\n}");
        expect(toCss(read("shape=square"))).toBe(":root {\n  --keytten-radius: 0px;\n  --keytten-button-radius: 0px;\n}");
        expect(toCss(read("accent=blue&background=sky"))).toBe("");
        expect(toPageCss(read("background=sky"))).toBe("");
        expect(toPageCss(read("accent=blue"))).toContain("@media (prefers-color-scheme: dark)");
        expect(toPageCss(read("accent=blue&theme=light"))).not.toContain("@media");
    });

    it("give the two colors, and those of the dark theme only where they differ and can show", () => {
        const colors = (query: string) => toOptions(read(query)).colors;
        expect(colors("")).toBeUndefined();
        expect(colors("accent=purple&background=cream")).toEqual({
            background: "#fff8ec", accent: "#7a3fb5", dark: { background: "#26211a", accent: "#b48ae0" },
        });
        expect(colors("accent=purple&background=navy")).toEqual({ background: "#1f2a44", accent: "#b48ae0" });
        expect(colors("background=navy")).toEqual({ background: "#1f2a44" });
        expect(colors("background=cream&theme=dark")).toEqual({ background: "#26211a" });
        expect(npmCode(read("background=cream&theme=light"), "en")).toContain('\n  colors: { background: "#fff8ec" },\n');
        expect(scriptCode(read("accent=purple&background=cream"), "en")).toContain('\n  data-colors-dark-background="#26211a"\n');
    });
});
