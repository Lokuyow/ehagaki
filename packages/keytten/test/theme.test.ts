import { describe, expect, it } from "vitest";
import { THEME_CSS } from "../src/ui/theme";

/** The colors without any `--keytten-*` from the page, light and dark. */
const THEMES = THEME_CSS.split("color-scheme:").slice(0, 2).map((css) => Object.fromEntries(
    [...css.matchAll(/--([a-z-]+): var\(--keytten-[a-z-]+, (#[0-9a-f]+)\)/g)].map(([, name, color]) => [name, channels(color)]),
));

function channels(color: string): number[] {
    const digits = color.length === 4 ? [...color.slice(1)].map((digit) => digit + digit) : color.slice(1).match(/../g)!;
    return digits.map((pair) => parseInt(pair, 16));
}

function luminance(color: number[]): number {
    const [red, green, blue] = color.map((channel) => {
        const share = channel / 255;
        return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** As WCAG counts it. */
function contrast(one: number[], other: number[]): number {
    const [dark, light] = [luminance(one), luminance(other)].sort((a, b) => a - b);
    return (light + 0.05) / (dark + 0.05);
}

describe("the colors of the dialog", () => {
    it.each([["light", 0], ["dark", 1]])("are plain greys behind the text in %s, and the text can be read on them", (_, index) => {
        const theme = THEMES[index];
        for (const name of ["surface", "surface-raised", "text", "text-soft", "line"]) {
            expect(new Set(theme[name]).size, name).toBe(1);
        }
        for (const surface of ["surface", "surface-raised"]) {
            for (const text of ["text", "text-soft", "accent-text", "danger"]) {
                expect(contrast(theme[text], theme[surface]), `${text} on ${surface}`).toBeGreaterThan(4.5);
            }
        }
        expect(contrast(theme["on-accent"], theme.accent)).toBeGreaterThan(4.5);
    });
});
