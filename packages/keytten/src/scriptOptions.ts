import type { KeyttenAccountButton, KeyttenButtonPosition, KeyttenColorPair, KeyttenColors, KeyttenMethod, KeyttenOptions } from "./createKeytten";
import { THEMES } from "./themes";

const LOCALES = ["ja", "en"] as const;

/** `"a, b"` as a list; undefined when the attribute is missing. */
function readList(value: string | undefined): string[] | undefined {
    return value?.split(/[\s,]+/).filter((item) => item !== "");
}

/** `data-x` and `data-x="true"` are on, and `"false"` is off. Anything else is a mistake that must not turn something on. */
function readFlag(name: string, value: string | undefined, missing = false): boolean {
    if (value === undefined) return missing;
    if (value !== "" && value !== "true" && value !== "false") throw new TypeError(`${name} must be true or false`);
    return value !== "false";
}

function readChoice<T extends string>(name: string, value: string | undefined, choices: readonly T[]): T | undefined {
    if (value === undefined) return undefined;
    const found = choices.find((choice) => choice === value);
    if (!found) throw new TypeError(`${name} must be one of ${choices.join(", ")}`);
    return found;
}

/** A flag or the name of a corner. A target or a name shown turns the button on too, unless it is `"false"`. */
function readAccountButton(data: DOMStringMap): boolean | KeyttenButtonPosition | KeyttenAccountButton {
    const { accountButton: value, accountButtonTarget: target } = data;
    const showName = readFlag("data-account-button-show-name", data.accountButtonShowName);
    const isFlag = value === undefined || value === "" || value === "true" || value === "false";
    const place = isFlag
        ? readFlag("data-account-button", value, target !== undefined || showName)
        : value as KeyttenButtonPosition;
    if (place === false || (target === undefined && !showName)) return place;
    return { position: place === true ? undefined : place, target, showName };
}

/**
 * The relays to use, or `false`; undefined when the attribute is missing. A
 * name alone would be taken for a relay, so `"FALSE"` or `"0"` would turn on
 * what the page wants off: each has to be a URL.
 */
function readRelaysOrFalse(name: string, value: string | undefined): false | string[] | undefined {
    if (value === "false") return false;
    const relays = readList(value);
    if (relays?.some((relay) => !/^wss?:\/\//i.test(relay))) throw new TypeError(`${name} must be false or relays that start with wss://`);
    return relays;
}

function readColorPair(background: string | undefined, accent: string | undefined): KeyttenColorPair | undefined {
    return background === undefined && accent === undefined ? undefined : { background, accent };
}

/** Undefined without any of the attributes. `createKeytten` checks the colors. */
function readColors(data: DOMStringMap): KeyttenColors | undefined {
    const colors = readColorPair(data.colorsBackground, data.colorsAccent);
    const dark = readColorPair(data.colorsDarkBackground, data.colorsDarkAccent);
    return colors || dark ? { ...colors, dark } : undefined;
}

/** The options in a script tag's `data-*` attributes. `createKeytten` checks the rest. */
export function readScriptOptions(data: DOMStringMap, defaultAppName: string): KeyttenOptions {
    // Its name until 0.5.
    if (data.relays !== undefined) throw new TypeError("data-relays is now data-signer-relays");
    return {
        appName: data.appName ?? defaultAppName,
        // On unless it is turned off.
        multipleAccounts: readFlag("data-multiple-accounts", data.multipleAccounts, true),
        methods: readList(data.methods) as KeyttenMethod[] | undefined,
        storagePrefix: data.storagePrefix,
        permissions: readList(data.permissions),
        signerRelays: readList(data.signerRelays),
        // `createKeytten` refuses an empty list, so leaving out the value is not taken for `"false"`.
        profileRelays: readRelaysOrFalse("data-profile-relays", data.profileRelays),
        publishNewAccount: data.publishNewAccount === "" || data.publishNewAccount === "true"
            || readRelaysOrFalse("data-publish-new-account", data.publishNewAccount),
        windowNostr: readFlag("data-window-nostr", data.windowNostr),
        locale: readChoice("data-locale", data.locale, LOCALES),
        theme: readChoice("data-theme", data.theme, THEMES),
        colors: readColors(data),
        allowPlainStorage: readFlag("data-allow-plain-storage", data.allowPlainStorage),
        accountButton: readAccountButton(data),
    };
}
