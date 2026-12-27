/** `#rgb` or `#rrggbb`. */
export type HexColor = string;

type Channels = readonly number[];

const BLACK: Channels = [0, 0, 0];
const WHITE: Channels = [255, 255, 255];
/** The contrast WCAG (AA) asks for between a text and what is behind it. */
const TEXT_CONTRAST = 4.5;
/** And for a part of the screen, like a button. */
const PART_CONTRAST = 3;
/** Below this, a button is taken for the background. */
const LOST_CONTRAST = 1.5;

/** The colors of a screen, by the name of their CSS variable. */
export interface Palette {
    accent: HexColor;
    "on-accent": HexColor;
    "accent-text": HexColor;
    /** Around a button in the accent color. */
    "accent-line": HexColor | "transparent";
    surface: HexColor;
    "surface-raised": HexColor;
    text: HexColor;
    "text-soft": HexColor;
    line: HexColor;
    danger: HexColor;
}

/** keytten's own colors on a light and on a dark background, and how far each grey is from the background to black or white. */
const ON_LIGHT = {
    accent: "#1f7a55", onAccent: "#ffffff", accentText: "#1f7a55", danger: "#b3261e",
    raised: 0.0314, text: 0.8235, soft: 0.6039, line: 0.1725,
};
const ON_DARK = {
    accent: "#5cc998", onAccent: "#0e2219", accentText: "#7ad9ae", danger: "#ffb4ab",
    raised: 0.0538, text: 0.9193, soft: 0.6502, line: 0.2108,
};

export function isHexColor(value: unknown): value is HexColor {
    return typeof value === "string" && /^#(?:[0-9a-f]{3}){1,2}$/i.test(value);
}

function parse(color: HexColor): Channels {
    const digits = color.length === 4 ? color.replace(/[0-9a-f]/gi, "$&$&") : color;
    return [1, 3, 5].map((start) => parseInt(digits.slice(start, start + 2), 16));
}

function format(color: Channels): HexColor {
    return `#${color.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

function luminance(color: Channels): number {
    const [red, green, blue] = color.map((channel) => {
        const share = channel / 255;
        return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** From 1 (the same) to 21 (black on white), as WCAG counts it. */
function contrast(one: Channels, other: Channels): number {
    const [dark, light] = [luminance(one), luminance(other)].sort((a, b) => a - b) as [number, number];
    return (light + 0.05) / (dark + 0.05);
}

function mix(from: Channels, to: Channels, share: number): Channels {
    return from.map((channel, index) => Math.round(channel + (to[index]! - channel) * share));
}

/** Black or white, whichever is easier to read on the color. One of them always has enough contrast. */
function poleOf(background: Channels): Channels {
    return contrast(WHITE, background) > contrast(BLACK, background) ? WHITE : BLACK;
}

/** The color itself where it can be read on all of the backgrounds, or else the nearest one on the way to black or white that can. */
function readable(color: Channels, pole: Channels, backgrounds: readonly Channels[]): Channels {
    for (let step = 0; step < 50; step += 1) {
        const next = mix(color, pole, step / 50);
        if (backgrounds.every((background) => contrast(next, background) >= TEXT_CONTRAST)) return next;
    }
    return pole;
}

/** Whether the text on this background is light. */
export function isDarkBackground(background: HexColor): boolean {
    return poleOf(parse(background)) === WHITE;
}

/**
 * Every color of a screen from its background and accent color, which stay as
 * they are. All text can be read, whatever the two are. Without an accent
 * color, it is keytten's own that suits the background.
 */
export function createPalette(background: HexColor, accentColor?: HexColor): Palette {
    const surface = parse(background);
    const pole = poleOf(surface);
    const own = pole === WHITE ? ON_DARK : ON_LIGHT;
    // Toward the text, or away from it where that would leave the text too little contrast.
    const nearer = mix(surface, pole, own.raised);
    const raised = contrast(pole, nearer) >= TEXT_CONTRAST ? nearer : mix(surface, pole === WHITE ? BLACK : WHITE, own.raised);
    const behind = [surface, raised];
    const grey = (share: number) => readable(mix(surface, pole, share), pole, behind);

    const accentText = readable(parse(accentColor ?? own.accentText), pole, behind);
    const ownAccent = parse(own.accent);
    const accent = accentColor !== undefined ? parse(accentColor)
        // The button would not stand out.
        : contrast(ownAccent, surface) < PART_CONTRAST ? accentText : ownAccent;
    const onAccent = accent === ownAccent ? parse(own.onAccent)
        : contrast(WHITE, accent) >= TEXT_CONTRAST ? WHITE
        : readable(mix(accent, BLACK, 0.85), BLACK, [accent]);

    return {
        accent: format(accent),
        "on-accent": format(onAccent),
        "accent-text": format(accentText),
        // The site's own color stays, also where only a line can tell the button from the background.
        "accent-line": contrast(accent, surface) < LOST_CONTRAST ? format(accentText) : "transparent",
        surface: format(surface),
        "surface-raised": format(raised),
        text: format(grey(own.text)),
        "text-soft": format(grey(own.soft)),
        line: format(mix(surface, pole, own.line)),
        danger: format(readable(parse(own.danger), pole, behind)),
    };
}
