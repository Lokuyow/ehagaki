import { describe, expect, it } from "vitest";
import { readScriptOptions } from "../src/scriptOptions";

describe("readScriptOptions", () => {
    it("leaves everything at its default without attributes", () => {
        const options = readScriptOptions({}, "Page title");
        expect(options).toMatchObject({ appName: "Page title", windowNostr: false, allowPlainStorage: false, multipleAccounts: true });
        for (const name of ["methods", "storagePrefix", "permissions", "signerRelays", "profileRelays", "publishNewAccount", "locale", "theme", "colors"] as const) {
            expect(options[name]).toBeUndefined();
        }
    });

    it("reads names, lists and choices", () => {
        expect(readScriptOptions({
            appName: "Client", methods: "nip07,nsec", storagePrefix: "client:", permissions: "sign_event:1, sign_event:7",
            signerRelays: "wss://a.example wss://b.example", locale: "ja", theme: "dark",
        }, "Page title")).toMatchObject({
            appName: "Client", methods: ["nip07", "nsec"], storagePrefix: "client:", permissions: ["sign_event:1", "sign_event:7"],
            signerRelays: ["wss://a.example", "wss://b.example"], locale: "ja", theme: "dark",
        });
    });

    it("does not take the old name of data-signer-relays", () => {
        expect(() => readScriptOptions({ relays: "wss://a.example" }, "x")).toThrow("data-relays is now data-signer-relays");
    });

    it("reads the colors, for the dark theme too", () => {
        expect(readScriptOptions({ colorsBackground: "#fff8f0", colorsAccent: "#7a3fb5", colorsDarkAccent: "#b48ae0" }, "x").colors)
            .toEqual({ background: "#fff8f0", accent: "#7a3fb5", dark: { accent: "#b48ae0" } });
        expect(readScriptOptions({ colorsAccent: "#7a3fb5" }, "x").colors).toEqual({ accent: "#7a3fb5" });
        expect(readScriptOptions({ colorsDarkBackground: "#000" }, "x").colors).toEqual({ dark: { background: "#000" } });
    });

    it.each([["", true], ["true", true], ["false", false]])("reads the flag %j as %s", (value, expected) => {
        expect(readScriptOptions({ windowNostr: value, allowPlainStorage: value }, "x"))
            .toMatchObject({ windowNostr: expected, allowPlainStorage: expected });
    });

    it.each([
        ["", true], ["true", true], ["false", false], ["wss://a.example, wss://b.example", ["wss://a.example", "wss://b.example"]], [" ", []],
    ])("reads data-publish-new-account=%j as %j", (value, expected) => {
        expect(readScriptOptions({ publishNewAccount: value }, "x").publishNewAccount).toEqual(expected);
    });

    it.each([[undefined, true], ["", true], ["true", true], ["false", false]])("reads data-multiple-accounts=%j as %s", (value, expected) => {
        expect(readScriptOptions({ multipleAccounts: value }, "x").multipleAccounts).toBe(expected);
    });

    it.each([
        [undefined, false], ["", true], ["true", true], ["false", false], ["top-left", "top-left"],
    ])("reads data-account-button=%j as %j", (value, expected) => {
        expect(readScriptOptions({ accountButton: value }, "x").accountButton).toBe(expected);
    });

    it.each([
        [{ accountButtonTarget: "#account" }, { target: "#account", showName: false }],
        [{ accountButtonTarget: "#account", accountButton: "", accountButtonShowName: "" }, { target: "#account", showName: true }],
        [{ accountButtonShowName: "true" }, { showName: true }],
        [{ accountButton: "top-left", accountButtonShowName: "" }, { position: "top-left", showName: true }],
        [{ accountButton: "false", accountButtonTarget: "#account", accountButtonShowName: "" }, false],
        [{ accountButton: "top-left", accountButtonShowName: "false" }, "top-left"],
        // Refused later, as the same option of createKeytten.
        [{ accountButton: "top-left", accountButtonTarget: "#account" }, { position: "top-left", target: "#account", showName: false }],
    ])("reads the account button's attributes %j", (data, expected) => {
        expect(readScriptOptions(data, "x").accountButton).toEqual(expected);
    });

    it.each([
        ["wss://a.example, wss://b.example", ["wss://a.example", "wss://b.example"]],
        ["false", false],
        // Refused later, as the same option of createKeytten.
        ["", []],
    ])("reads data-profile-relays=%j", (value, expected) => {
        expect(readScriptOptions({ profileRelays: value }, "x").profileRelays).toEqual(expected);
    });

    it.each(["FALSE", "0", "no", "false ", "off"])("refuses %j where only true and false are known", (value) => {
        expect(() => readScriptOptions({ windowNostr: value }, "x")).toThrow("data-window-nostr must be true or false");
        expect(() => readScriptOptions({ allowPlainStorage: value }, "x")).toThrow("data-allow-plain-storage must be true or false");
        expect(() => readScriptOptions({ multipleAccounts: value }, "x")).toThrow("data-multiple-accounts must be true or false");
        expect(() => readScriptOptions({ accountButtonShowName: value }, "x")).toThrow("data-account-button-show-name must be true or false");
    });

    it.each(["FALSE", "0", "no", "false ", "off", "true wss://a.example", "relay.example", "https://a.example"])("refuses %j where relays or false are known", (value) => {
        expect(() => readScriptOptions({ publishNewAccount: value }, "x")).toThrow("data-publish-new-account must be false or relays");
        expect(() => readScriptOptions({ profileRelays: value }, "x")).toThrow("data-profile-relays must be false or relays");
    });

    it("does not take data-profile-relays=\"true\" for a relay", () => {
        expect(() => readScriptOptions({ profileRelays: "true" }, "x")).toThrow("data-profile-relays must be false or relays");
    });

    it("refuses a choice it does not know", () => {
        expect(() => readScriptOptions({ locale: "fr" }, "x")).toThrow("data-locale must be one of ja, en");
        expect(() => readScriptOptions({ theme: "blue" }, "x")).toThrow("data-theme must be one of");
    });
});
