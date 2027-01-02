import type { KeyttenColorPair, KeyttenColors, KeyttenTheme } from "../createKeytten";
import { createLive, type Live } from "../live";
import { createPalette, isDarkBackground, isHexColor } from "./colors";

/** How the screens look: what `createKeytten` was given, checked and worked out. */
export interface Look {
    readonly theme: Live<KeyttenTheme>;
    /** The styles for everything in a host, by its `data-theme`. */
    css: string;
    /** Whether the background is dark now. */
    isDark(): boolean;
}

/** The backgrounds without `colors`. */
const LIGHT = "#ffffff";
const DARK = "#202020";

/** The browser's own grey for a placeholder is made for a white or a black field. */
const PLACEHOLDER_CSS = "input::placeholder { color: var(--text-soft); opacity: 1; }";

/** One color, or undefined. Throws for anything else: a mistyped color would go unnoticed. */
function readColor(name: string, value: unknown): string | undefined {
    if (value === undefined || isHexColor(value)) return value;
    throw new TypeError(`${name} must be a color like #7a3fb5`);
}

function readPair(name: string, pair: KeyttenColorPair): KeyttenColorPair {
    if (typeof pair !== "object" || pair === null || Array.isArray(pair)) throw new TypeError(`${name} must be an object with background and accent`);
    return { background: readColor(`${name}.background`, pair.background), accent: readColor(`${name}.accent`, pair.accent) };
}

/** The page's own `--keytten-*` properties win over each color. */
function toCss(background: string, accent: string | undefined): string {
    const colors = Object.entries(createPalette(background, accent)).map(([name, color]) => `--${name}: var(--keytten-${name}, ${color});`);
    return [...colors, `color-scheme: ${isDarkBackground(background) ? "dark" : "light"};`].join("\n    ");
}

/** Throws a `TypeError` for colors that cannot be used. */
export function createLook(theme: KeyttenTheme, colors: KeyttenColors = {}): Look {
    const light = readPair("colors", colors);
    const dark = colors.dark === undefined ? {} : readPair("colors.dark", colors.dark);
    const lightBackground = light.background ?? LIGHT;
    const darkBackground = dark.background ?? light.background ?? DARK;
    const isColored = [...Object.values(light), ...Object.values(dark)].some((color) => color !== undefined);
    const darkCss = toCss(darkBackground, dark.accent ?? light.accent);
    const live = createLive(theme);
    return {
        theme: live,
        // Set on what is inside the shadow root, not on the host, where the page's styles would win.
        css: `
:host > * {
    ${toCss(lightBackground, light.accent)}
    --radius: var(--keytten-radius, 4px);
    --font: var(--keytten-font, system-ui, sans-serif);
}
:host([data-theme="dark"]) > * {
    ${darkCss}
}
@media (prefers-color-scheme: dark) {
    :host([data-theme="auto"]) > * {
        ${darkCss}
    }
}
${isColored ? PLACEHOLDER_CSS : ""}`,
        isDark() {
            const isDarkTheme = live.value === "dark" || (live.value === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
            return isDarkBackground(isDarkTheme ? darkBackground : lightBackground);
        },
    };
}
