import { describe, expect, it, vi } from "vitest";
import { loadProfile } from "../src/profile";

const logger = { error: vi.fn() };
const load = (found: unknown) => loadProfile(() => found as never, "ab", logger);

describe("loadProfile", () => {
    it("is empty without a lookup or a result", async () => {
        expect(await loadProfile(undefined, "ab", logger)).toEqual({});
        expect(await load(null)).toEqual({});
        expect(await load(undefined)).toEqual({});
        expect(await load({ name: "  ", picture: 1 })).toEqual({});
    });

    it.each(["https://example.com/a.png", "data:image/png;base64,AA==", "blob:https://example.com/1"])("keeps the picture %s", async (picture) => {
        expect(await load({ name: "Kitten", picture })).toEqual({ name: "Kitten", picture });
    });

    it.each(["http://example.com/a.png", "javascript:alert(1)", "data:text/html,x", "/a.png", ""])("drops the picture %j", async (picture) => {
        expect((await load({ name: "Kitten", picture })).picture).toBeUndefined();
    });
});
