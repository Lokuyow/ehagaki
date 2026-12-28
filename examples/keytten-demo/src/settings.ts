import type { KeyttenButtonPosition, KeyttenColorPair, KeyttenLocale, KeyttenMethod, KeyttenOptions, KeyttenTheme } from "keytten";

// What the page can be set to. The page's address and the form use the same
// names and values, such as `?theme=dark&methods=nip07,nsec&single`.

const METHODS = ["nip07", "nosskey", "nip46", "nsec"] as const satisfies readonly KeyttenMethod[];
const THEMES = ["auto", "light", "dark"] as const satisfies readonly KeyttenTheme[];
const LOCALES = ["auto", "ja", "en"] as const satisfies readonly (KeyttenLocale | "auto")[];
/** Not keytten's upper corners: on this page, the button in the page is up there too. */
const BUTTONS = ["page", "bottom-right", "bottom-left"] as const satisfies readonly (KeyttenButtonPosition | "page")[];
const ACCENTS = ["green", "purple", "blue", "gray"] as const;
const BACKGROUNDS = ["plain", "cream", "sky", "navy"] as const;
/** `show` in the address, where `name` is a name to show. */
const SHOWN = ["name", "icon"] as const;
const SHAPES = ["default", "rounded", "square"] as const;
const PROFILES = ["relays", "none"] as const;
const FLAGS = ["single", "window-nostr", "plain"] as const;

export interface Settings {
    methods: readonly KeyttenMethod[];
    theme: (typeof THEMES)[number];
    locale: (typeof LOCALES)[number];
    /** Where keytten's account button goes: into the page's own element, or a corner. */
    button: (typeof BUTTONS)[number];
    /** What the button shows: the icon with the name, or alone. */
    show: (typeof SHOWN)[number];
    accent: (typeof ACCENTS)[number];
    background: (typeof BACKGROUNDS)[number];
    /** Of the dialog and of the account button. */
    shape: (typeof SHAPES)[number];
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
        show: readChoice(params, "show", SHOWN),
        accent: readChoice(params, "accent", ACCENTS),
        background: readChoice(params, "background", BACKGROUNDS),
        shape: readChoice(params, "shape", SHAPES),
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
        show: settings.show === SHOWN[0] ? "" : settings.show,
        accent: settings.accent === ACCENTS[0] ? "" : settings.accent,
        background: settings.background === BACKGROUNDS[0] ? "" : settings.background,
        shape: settings.shape === SHAPES[0] ? "" : settings.shape,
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

/** Whether any setting that the form has folded away is not the default. */
export function hasFolded({ locale, background, profile, flags }: Settings): boolean {
    return locale !== LOCALES[0] || background !== BACKGROUNDS[0] || profile !== PROFILES[0] || flags.length > 0;
}

/** Without a name to show, a corner is the option itself. */
function toAccountButton({ button, show }: Settings): KeyttenOptions["accountButton"] {
    const showName = show === "name" && { showName: true };
    if (button === "page") return { target: "#account", ...showName };
    return showName ? { position: button, ...showName } : button === "bottom-right" || button;
}

/** The options of keytten that differ from its defaults, for the demo itself and for the code it shows. */
export function toOptions(settings: Settings): Omit<KeyttenOptions, "appName"> {
    const { methods, theme, locale, profile, flags } = settings;
    return {
        ...(methods.length < METHODS.length && { methods }),
        // What the demo signs; without it the signer app asks about each signature.
        ...(methods.includes("nip46") && { permissions: ["sign_event:1"] }),
        ...(theme !== "auto" && { theme }),
        ...toColors(settings),
        ...(locale !== "auto" && { locale }),
        accountButton: toAccountButton(settings),
        ...(profile === "none" && { profileRelays: false }),
        ...(flags.includes("single") && { multipleAccounts: false }),
        ...(flags.includes("window-nostr") && { windowNostr: true }),
        ...(flags.includes("plain") && { allowPlainStorage: true }),
    };
}

type Colors = readonly [accent: string, onAccent: string, accentText: string];

/** For the light and the dark theme. Green is keytten's own. The page's own buttons and links take all three. */
const ACCENT_COLORS: Record<Exclude<Settings["accent"], "green">, { light: Colors; dark: Colors }> = {
    purple: { light: ["#7a3fb5", "#fff", "#7a3fb5"], dark: ["#b48ae0", "#1f0f33", "#c9a8ee"] },
    blue: { light: ["#1f5fae", "#fff", "#1f5fae"], dark: ["#7fb2f0", "#0b1d33", "#9cc4f5"] },
    gray: { light: ["#222222", "#fff", "#222222"], dark: ["#e6e6e6", "#1a1a1a", "#e6e6e6"] },
};

/** Navy is dark in both themes, so it goes with the accent colors of the dark one. */
const BACKGROUND_COLORS: Record<Exclude<Settings["background"], "plain">, { light: string; dark: string }> = {
    cream: { light: "#fff8ec", dark: "#26211a" },
    sky: { light: "#eef6ff", dark: "#18222d" },
    navy: { light: "#1f2a44", dark: "#1f2a44" },
};

/** The two colors that keytten works the others out from, or nothing for its own. */
function toColors({ accent, background, theme }: Settings): Pick<KeyttenOptions, "colors"> {
    const pair = (name: "light" | "dark"): KeyttenColorPair => ({
        ...(background !== "plain" && { background: BACKGROUND_COLORS[background][name] }),
        ...(accent !== "green" && { accent: ACCENT_COLORS[accent][background === "navy" ? "dark" : name][0] }),
    });
    const colors = pair(theme === "dark" ? "dark" : "light");
    if (Object.keys(colors).length === 0) return {};
    const dark = Object.fromEntries(Object.entries(pair("dark")).filter(([name, color]) => color !== colors[name as keyof KeyttenColorPair]));
    return { colors: { ...colors, ...(theme === "auto" && Object.keys(dark).length > 0 && { dark }) } };
}

const rule = (lines: readonly string[]) => [":root {", ...lines.map((line) => `  ${line}`), "}"];

/** The CSS for the chosen look, or nothing for keytten's own. */
export function toCss({ shape }: Settings): string {
    if (shape === "default") return "";
    const radius = shape === "square" ? "0px" : "12px";
    return rule([`--keytten-radius: ${radius};`, `--keytten-button-radius: ${radius};`]).join("\n");
}

/** The accent color for this page's own buttons and links, as on a site that has the color itself. */
export function toPageCss({ accent, theme }: Settings): string {
    if (accent === "green") return "";
    const colors = ([main, on, text]: Colors) => rule([
        `--page-accent: ${main};`,
        `--page-on-accent: ${on};`,
        `--page-accent-text: ${text};`,
    ]);
    const { light, dark } = ACCENT_COLORS[accent];
    if (theme !== "auto") return colors(theme === "dark" ? dark : light).join("\n");
    return [...colors(light), "@media (prefers-color-scheme: dark) {", ...colors(dark), "}"].join("\n");
}
