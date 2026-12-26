import type { KeyttenAccountButton, KeyttenButtonPosition, KeyttenMethod, KeyttenOptions } from "./createKeytten";

const LOCALES = ["ja", "en"] as const;
const THEMES = ["auto", "light", "dark"] as const;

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

/** A flag, or the relays to use. Undefined when the attribute is missing. */
function readFlagOrList(value: string | undefined): boolean | string[] | undefined {
    return value === "" || value === "true" ? true : value === "false" ? false : readList(value);
}

/** The options in a script tag's `data-*` attributes. `createKeytten` checks the rest. */
export function readScriptOptions(data: DOMStringMap, defaultAppName: string): KeyttenOptions {
    return {
        appName: data.appName ?? defaultAppName,
        // On unless it is turned off.
        multipleAccounts: readFlag("data-multiple-accounts", data.multipleAccounts, true),
        methods: readList(data.methods) as KeyttenMethod[] | undefined,
        storagePrefix: data.storagePrefix,
        permissions: readList(data.permissions),
        relays: readList(data.relays),
        // `createKeytten` refuses an empty list, so leaving out the value is not taken for `"false"`.
        profileRelays: data.profileRelays === "false" ? false : readList(data.profileRelays),
        publishNewAccount: readFlagOrList(data.publishNewAccount),
        windowNostr: readFlag("data-window-nostr", data.windowNostr),
        locale: readChoice("data-locale", data.locale, LOCALES),
        theme: readChoice("data-theme", data.theme, THEMES),
        allowPlainStorage: readFlag("data-allow-plain-storage", data.allowPlainStorage),
        accountButton: readAccountButton(data),
    };
}
