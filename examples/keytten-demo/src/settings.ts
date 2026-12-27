import type { KeyttenButtonPosition, KeyttenLocale, KeyttenMethod, KeyttenOptions, KeyttenTheme } from "keytten";

// What the page can be set to. The page's address and the form use the same
// names and values, such as `?theme=dark&methods=nip07,nsec&single`.

const METHODS = ["nip07", "nosskey", "nip46", "nsec"] as const satisfies readonly KeyttenMethod[];
const THEMES = ["auto", "light", "dark"] as const satisfies readonly KeyttenTheme[];
const LOCALES = ["auto", "ja", "en"] as const satisfies readonly (KeyttenLocale | "auto")[];
const BUTTONS = ["page", "bottom-right", "bottom-left", "top-right", "top-left"] as const satisfies readonly (KeyttenButtonPosition | "page")[];
const ACCENTS = ["green", "purple", "blue", "gray"] as const;
const RADII = ["4", "0", "12"] as const;
const PROFILES = ["relays", "none"] as const;
const FLAGS = ["single", "window-nostr", "plain"] as const;

export interface Settings {
    methods: readonly KeyttenMethod[];
    theme: (typeof THEMES)[number];
    locale: (typeof LOCALES)[number];
    /** Where keytten's account button goes: into the page's own element, or a corner. */
    button: (typeof BUTTONS)[number];
    accent: (typeof ACCENTS)[number];
    radius: (typeof RADII)[number];
    /** Where names and pictures come from: keytten's default relays, or nowhere. */
    profile: (typeof PROFILES)[number];
    /** Those that are on. */
    flags: readonly (typeof FLAGS)[number][];
}

/** The value of the choice, or the first one, which is the default. */
function readChoice<T extends string>(params: URLSearchParams, name: string, choices: readonly T[]): T {
    return choices.find((choice) => choice === params.get(name)) ?? choices[0];
}

/** Reads the address or the form. What it does not know counts as the default. */
export function readSettings(params: URLSearchParams): Settings {
    const methods = params.getAll("methods").flatMap((value) => value.split(","));
    const chosen = METHODS.filter((method) => methods.includes(method));
    return {
        methods: chosen.length > 0 ? chosen : METHODS,
        theme: readChoice(params, "theme", THEMES),
        locale: readChoice(params, "locale", LOCALES),
        // `?button` alone is keytten's default corner.
        button: params.get("button") === "" ? "bottom-right" : readChoice(params, "button", BUTTONS),
        accent: readChoice(params, "accent", ACCENTS),
        radius: readChoice(params, "radius", RADII),
        profile: readChoice(params, "profile", PROFILES),
        flags: FLAGS.filter((flag) => params.has(flag)),
    };
}

/** Puts the settings into the address. A default leaves nothing there, and any other parameter stays. */
export function writeSettings(settings: Settings, params: URLSearchParams): void {
    const values = {
        methods: settings.methods.length < METHODS.length ? settings.methods.join(",") : "",
        theme: settings.theme === THEMES[0] ? "" : settings.theme,
        locale: settings.locale === LOCALES[0] ? "" : settings.locale,
        button: settings.button === BUTTONS[0] ? "" : settings.button,
        accent: settings.accent === ACCENTS[0] ? "" : settings.accent,
        radius: settings.radius === RADII[0] ? "" : settings.radius,
        profile: settings.profile === PROFILES[0] ? "" : settings.profile,
    };
    for (const [name, value] of Object.entries(values)) {
        if (value) params.set(name, value);
        else params.delete(name);
    }
    for (const flag of FLAGS) {
        if (settings.flags.includes(flag)) params.set(flag, "");
        else params.delete(flag);
    }
}

/** The options of keytten that differ from its defaults, for the demo itself and for the code it shows. */
export function toOptions({ methods, theme, locale, button, profile, flags }: Settings): Omit<KeyttenOptions, "appName"> {
    return {
        ...(methods.length < METHODS.length && { methods }),
        // What the demo signs; without it the signer app asks about each signature.
        ...(methods.includes("nip46") && { permissions: ["sign_event:1"] }),
        ...(theme !== "auto" && { theme }),
        ...(locale !== "auto" && { locale }),
        accountButton: button === "page" ? { target: "#account", showName: true } : button === "bottom-right" || button,
        ...(profile === "none" && { profileRelays: false }),
        ...(flags.includes("single") && { multipleAccounts: false }),
        ...(flags.includes("window-nostr") && { windowNostr: true }),
        ...(flags.includes("plain") && { allowPlainStorage: true }),
    };
}

type Colors = readonly [accent: string, onAccent: string, accentText: string];

/** For the light and the dark theme. Green is keytten's own. */
const COLORS: Record<Exclude<Settings["accent"], "green">, { light: Colors; dark: Colors }> = {
    purple: { light: ["#7a3fb5", "#fff", "#7a3fb5"], dark: ["#b48ae0", "#1f0f33", "#c9a8ee"] },
    blue: { light: ["#1f5fae", "#fff", "#1f5fae"], dark: ["#7fb2f0", "#0b1d33", "#9cc4f5"] },
    gray: { light: ["#222", "#fff", "#222"], dark: ["#e6e6e6", "#1a1a1a", "#e6e6e6"] },
};

/** The CSS for the chosen look, or nothing for keytten's own. */
export function toCss({ accent, radius, theme }: Settings): string {
    const rule = (lines: readonly string[]) => [":root {", ...lines.map((line) => `  ${line}`), "}"];
    const shape = radius === RADII[0] ? [] : [`--keytten-radius: ${radius}px;`];
    if (accent === "green") return shape.length > 0 ? rule(shape).join("\n") : "";

    const colors = ([main, on, text]: Colors) => [
        `--keytten-accent: ${main};`,
        `--keytten-on-accent: ${on};`,
        `--keytten-accent-text: ${text};`,
    ];
    const { light, dark } = COLORS[accent];
    if (theme !== "auto") return rule([...colors(theme === "dark" ? dark : light), ...shape]).join("\n");
    return [
        ...rule([...colors(light), ...shape]),
        "",
        "@media (prefers-color-scheme: dark) {",
        ...rule(colors(dark)).map((line) => `  ${line}`),
        "}",
    ].join("\n");
}
