import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const page = new DOMParser().parseFromString(readFileSync("examples/keytten-demo/index.html", "utf8"), "text/html");
const content = (name: string) => page.querySelector(`meta[property="${name}"]`)?.getAttribute("content") ?? "";

describe("the files that the page names in its head", () => {
    it("names a picture that the build copies as it is, with its real size", () => {
        const { origin, pathname } = new URL(content("og:image"));
        expect(`${origin}/`).toBe(content("og:url"));
        const picture = readFileSync(`examples/keytten-demo/public${pathname}`);
        expect(picture.toString("latin1", 1, 4)).toBe("PNG");
        // Where a PNG has its width and height.
        expect(String(picture.readUInt32BE(16))).toBe(content("og:image:width"));
        expect(String(picture.readUInt32BE(20))).toBe(content("og:image:height"));
    });

    it("has the icons that the page names", () => {
        const icons = [...page.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]')].map((link) => link.getAttribute("href"));
        expect(icons).toHaveLength(3);
        for (const icon of icons) expect(readFileSync(`examples/keytten-demo/public${icon}`).length, icon!).toBeGreaterThan(0);
    });

    it("says what the page says about itself", () => {
        expect(content("og:description")).toBe(page.querySelector('meta[name="description"]')!.getAttribute("content"));
    });
});
