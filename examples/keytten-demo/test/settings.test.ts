import { describe, expect, it } from "vitest";
import { readScriptOptions } from "../../../packages/keytten/src/scriptOptions";
import profileSource from "../src/profile.ts?raw";
import { installCode, npmCode, scriptCode } from "../src/code";
import { readSettings, toCss, toOptions, writeSettings } from "../src/settings";

const read = (query: string) => readSettings(new URLSearchParams(query));

const EVERYTHING = "methods=nip46,nsec&theme=dark&locale=en&button=top-left&accent=purple&radius=12&profile=none&single&window-nostr&plain";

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

    it("take the default for what the address has wrong", () => {
        expect(read("methods=password&theme=pink&locale=fr&button=middle&accent=red;}&radius=1px")).toEqual(read(""));
        expect(read("button").button).toBe("bottom-right");
    });

    it.each(["", EVERYTHING, "button", "methods=nip07"])("give a script tag that keytten reads the same way: %s", (query) => {
        const settings = read(query);
        const page = new DOMParser().parseFromString(scriptCode(settings, "ja"), "text/html");
        const { appName, ...options } = readScriptOptions({ ...page.querySelector("script")!.dataset }, "the page's title");
        expect(appName).toBe("My Client");
        // What a script tag leaves out is off, and several accounts are on.
        const off = { accountButton: false, allowPlainStorage: false, windowNostr: false, multipleAccounts: true };
        expect(options).toEqual({ ...off, ...toOptions(settings) });
    });

    it("show the demo's own way to get a profile, as JavaScript", () => {
        const code = npmCode(read(""), "en");
        const relays = profileSource.match(/wss:\/\/[^"]+/g)!;
        expect(relays).toHaveLength(5);
        for (const relay of relays) expect(code).toContain(`\n  "${relay}",`);
        expect(code).toContain('\nimport { SimplePool } from "nostr-tools/pool";\n');
        expect(code).toContain("\nasync function getProfile(pubkey) {\n");
        expect(code).toContain("\n  getProfile,\n});");
        expect(code).not.toMatch(/export|: string|\*/);
        expect(installCode(read(""))).toBe("npm install keytten nostr-tools");

        expect(npmCode(read("profile=none"), "en")).not.toMatch(/getProfile|nostr-tools/);
        expect(installCode(read("profile=none"))).toBe("npm install keytten");
    });

    it("name every option that differs from keytten's default in the npm code", () => {
        const code = npmCode(read(EVERYTHING), "en");
        for (const name of Object.keys(toOptions(read(EVERYTHING)))) expect(code).toContain(`\n  ${name}: `);
        expect(npmCode(read(""), "en")).not.toMatch(/theme:|locale:|methods:/);
    });

    it("give CSS only for a look that is not keytten's own", () => {
        expect(toCss(read("theme=dark"))).toBe("");
        expect(toCss(read("radius=0"))).toBe(":root {\n  --keytten-radius: 0px;\n}");
        expect(toCss(read("accent=blue"))).toContain("@media (prefers-color-scheme: dark)");
        expect(toCss(read("accent=blue&theme=light"))).not.toContain("@media");
    });
});
