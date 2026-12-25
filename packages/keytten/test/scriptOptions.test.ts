import { describe, expect, it } from "vitest";
import { readScriptOptions } from "../src/scriptOptions";

describe("readScriptOptions", () => {
    it("leaves everything at its default without attributes", () => {
        const options = readScriptOptions({}, "Page title");
        expect(options).toMatchObject({ appName: "Page title", windowNostr: false, allowPlainStorage: false, multipleAccounts: true });
        for (const name of ["methods", "storagePrefix", "permissions", "relays", "locale", "theme"] as const) {
            expect(options[name]).toBeUndefined();
        }
    });

    it("reads names, lists and choices", () => {
        expect(readScriptOptions({
            appName: "Client", methods: "nip07,nsec", storagePrefix: "client:", permissions: "sign_event:1, sign_event:7",
            relays: "wss://a.example wss://b.example", locale: "ja", theme: "dark",
        }, "Page title")).toMatchObject({
            appName: "Client", methods: ["nip07", "nsec"], storagePrefix: "client:", permissions: ["sign_event:1", "sign_event:7"],
            relays: ["wss://a.example", "wss://b.example"], locale: "ja", theme: "dark",
        });
    });

    it.each([["", true], ["true", true], ["false", false]])("reads the flag %j as %s", (value, expected) => {
        expect(readScriptOptions({ windowNostr: value, allowPlainStorage: value }, "x"))
            .toMatchObject({ windowNostr: expected, allowPlainStorage: expected });
    });

    it.each([[undefined, true], ["", true], ["true", true], ["false", false]])("reads data-multiple-accounts=%j as %s", (value, expected) => {
        expect(readScriptOptions({ multipleAccounts: value }, "x").multipleAccounts).toBe(expected);
    });

    it.each([
        [undefined, false], ["", true], ["true", true], ["false", false], ["top-left", "top-left"],
    ])("reads data-account-button=%j as %j", (value, expected) => {
        expect(readScriptOptions({ accountButton: value }, "x").accountButton).toBe(expected);
    });

    it("refuses a choice it does not know", () => {
        expect(() => readScriptOptions({ locale: "fr" }, "x")).toThrow("data-locale must be one of ja, en");
        expect(() => readScriptOptions({ theme: "blue" }, "x")).toThrow("data-theme must be one of");
    });
});
