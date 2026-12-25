import type { KeyttenButtonPosition, KeyttenMethod, KeyttenOptions } from "./createKeytten";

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

/** A flag, or the name of a corner. */
function readAccountButton(value: string | undefined): boolean | KeyttenButtonPosition {
    return value === undefined || value === "" || value === "true" || value === "false"
        ? readFlag("data-account-button", value)
        : value as KeyttenButtonPosition;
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
        windowNostr: readFlag("data-window-nostr", data.windowNostr),
        locale: readChoice("data-locale", data.locale, LOCALES),
        theme: readChoice("data-theme", data.theme, THEMES),
        allowPlainStorage: readFlag("data-allow-plain-storage", data.allowPlainStorage),
        accountButton: readAccountButton(data.accountButton),
    };
}
