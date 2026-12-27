import { afterEach, describe, expect, it, vi } from "vitest";
import { createPalette, isDarkBackground, type Palette } from "../src/ui/colors";
import { createLook } from "../src/ui/theme";

function channels(color: string): number[] {
    return color.slice(1).match(/../g)!.map((pair) => parseInt(pair, 16));
}

function luminance(color: string): number {
    const [red, green, blue] = channels(color).map((channel) => {
        const share = channel / 255;
        return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** As WCAG counts it. */
function contrast(one: string, other: string): number {
    const [dark, light] = [luminance(one), luminance(other)].sort((a, b) => a - b) as [number, number];
    return (light + 0.05) / (dark + 0.05);
}

/** The lowest contrast between a text and what can be behind it. */
function worst(palette: Palette): number {
    return Math.min(
        contrast(palette["on-accent"], palette.accent),
        ...(["text", "text-soft", "accent-text", "danger"] as const).flatMap((text) => (
            (["surface", "surface-raised"] as const).map((surface) => contrast(palette[text], palette[surface]))
        )),
    );
}

/** The rules of a look, each as its selector and its declarations. */
function rules(css: string): Record<string, string>[] {
    return [...css.matchAll(/(:host[^{]*)\{([^}]*)\}/g)].map(([, selector, body]) => ({
        selector: selector!.trim(),
        ...Object.fromEntries(body!.split(";").map((line) => line.trim()).filter(Boolean).map((line) => {
            const colon = line.indexOf(":");
            return [line.slice(0, colon), line.slice(colon + 1).trim()];
        })),
    }));
}

afterEach(() => { vi.unstubAllGlobals(); });

describe("the colors of the dialog", () => {
    it("are as they were in 0.4.0 without colors from the site, and each can be set by its CSS property", () => {
        const light = {
            "--accent": "var(--keytten-accent, #1f7a55)", "--on-accent": "var(--keytten-on-accent, #ffffff)",
            "--accent-text": "var(--keytten-accent-text, #1f7a55)", "--accent-line": "var(--keytten-accent-line, transparent)", "--surface": "var(--keytten-surface, #ffffff)",
            "--surface-raised": "var(--keytten-surface-raised, #f7f7f7)", "--text": "var(--keytten-text, #2d2d2d)",
            "--text-soft": "var(--keytten-text-soft, #656565)", "--line": "var(--keytten-line, #d3d3d3)",
            "--danger": "var(--keytten-danger, #b3261e)", "color-scheme": "light",
        };
        const dark = {
            "--accent": "var(--keytten-accent, #5cc998)", "--on-accent": "var(--keytten-on-accent, #0e2219)",
            "--accent-text": "var(--keytten-accent-text, #7ad9ae)", "--accent-line": "var(--keytten-accent-line, transparent)", "--surface": "var(--keytten-surface, #202020)",
            "--surface-raised": "var(--keytten-surface-raised, #2c2c2c)", "--text": "var(--keytten-text, #ededed)",
            "--text-soft": "var(--keytten-text-soft, #b1b1b1)", "--line": "var(--keytten-line, #4f4f4f)",
            "--danger": "var(--keytten-danger, #ffb4ab)", "color-scheme": "dark",
        };
        for (const colors of [undefined, {}, { dark: {} }]) {
            expect(createLook("auto", colors).css).not.toContain("placeholder");
            expect(rules(createLook("auto", colors).css)).toEqual([
                { selector: ":host > *", ...light, "--radius": "var(--keytten-radius, 4px)", "--font": "var(--keytten-font, system-ui, sans-serif)" },
                { selector: ':host([data-theme="dark"]) > *', ...dark },
                { selector: ':host([data-theme="auto"]) > *', ...dark },
            ]);
        }
        expect(worst(createPalette("#ffffff"))).toBeGreaterThanOrEqual(4.5);
        expect(worst(createPalette("#202020"))).toBeGreaterThanOrEqual(4.5);
    });

    it("can be read on every background with every accent color, and leave the two as they are", () => {
        const steps = ["00", "33", "66", "80", "99", "cc", "ff"];
        const all = steps.flatMap((red) => steps.flatMap((green) => steps.map((blue) => `#${red}${green}${blue}`)));
        const accents = ["#000000", "#ffffff", "#777777", "#7a3fb5", "#ffeb3b", "#ff0000", "#1f7a55", "#0000ff"];
        for (const background of all) {
            const own = createPalette(background);
            expect(worst(own), background).toBeGreaterThanOrEqual(4.5);
            // The button stands out.
            expect(contrast(own.accent, background), background).toBeGreaterThanOrEqual(3);
            expect(own["surface-raised"], background).not.toBe(background);
            expect(own.line, background).not.toBe(background);
            for (const accent of accents) {
                const palette = createPalette(background, accent);
                expect(worst(palette), `${accent} on ${background}`).toBeGreaterThanOrEqual(4.5);
                const edge = palette["accent-line"] === "transparent" ? accent : palette["accent-line"];
                expect(contrast(edge, background), `${accent} on ${background}`).toBeGreaterThanOrEqual(1.5);
                expect([palette.surface, palette.accent]).toEqual([background, accent]);
            }
        }
    });

    it("keep the accent color for links where it can be read", () => {
        expect(createPalette("#fff", "#7a3fb5")["accent-text"]).toBe("#7a3fb5");
        expect(createPalette("#202020", "#7a3fb5")["accent-text"]).not.toBe("#7a3fb5");
        expect(createPalette("#ABC", "#DEF")).toMatchObject({ surface: "#aabbcc", accent: "#ddeeff" });
    });

    it("are for both themes, or apart with `dark`", () => {
        const pairs = (colors: Parameters<typeof createLook>[1]) => rules(createLook("auto", colors).css)
            .map((rule) => [rule["--surface"], rule["--accent"], rule["color-scheme"]].join(" ").replace(/var\(--keytten-[a-z-]+, (#[0-9a-f]+)\)/g, "$1"));
        expect(pairs({ background: "#fff8f0", accent: "#7a3fb5" })).toEqual(Array(3).fill("#fff8f0 #7a3fb5 light"));
        expect(pairs({ accent: "#7a3fb5" })).toEqual(["#ffffff #7a3fb5 light", ...Array(2).fill("#202020 #7a3fb5 dark")]);
        expect(pairs({ background: "#fff8f0", accent: "#7a3fb5", dark: { background: "#1d1a24" } }))
            .toEqual(["#fff8f0 #7a3fb5 light", ...Array(2).fill("#1d1a24 #7a3fb5 dark")]);
    });

    it("reach the placeholders, whose grey is the browser's otherwise", () => {
        for (const colors of [{ background: "#7a8fa6" }, { dark: { background: "#7a8fa6" } }]) {
            expect(createLook("auto", colors).css).toContain("input::placeholder { color: var(--text-soft); opacity: 1; }");
        }
    });

    it("tell whether the background is dark, by the color and not the name of the theme", () => {
        let prefersDark = false;
        vi.stubGlobal("matchMedia", () => ({ matches: prefersDark }));
        expect([createLook("light"), createLook("dark"), createLook("auto")].map((look) => look.isDark())).toEqual([false, true, false]);
        prefersDark = true;
        expect(createLook("auto").isDark()).toBe(true);
        expect(createLook("auto", { background: "#fff8f0" }).isDark()).toBe(false);
        expect(createLook("light", { background: "#111" }).isDark()).toBe(true);
        expect([isDarkBackground("#ffffff"), isDarkBackground("#000000")]).toEqual([false, true]);
    });

    it.each([
        [{ accent: "red" }, "colors.accent"], [{ background: "" }, "colors.background"], [{ accent: "#12345" }, "colors.accent"],
        [{ accent: "#fff;} * { color: red" }, "colors.accent"], [{ accent: null }, "colors.accent"],
        [{ dark: { background: "rgb(0 0 0)" } }, "colors.dark.background"], [{ dark: "#000" }, "colors.dark"], [null, "colors"], ["#fff", "colors"],
    ])("refuse %j", (colors, name) => {
        expect(() => createLook("auto", colors as never)).toThrow(name);
    });
});
