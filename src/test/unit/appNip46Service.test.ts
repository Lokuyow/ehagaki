import { describe, expect, it } from "vitest";
import { EHAGAKI_NIP46_CLIENT_METADATA } from "../../lib/appNip46Service";

describe("eHagaki NIP-46 client metadata", () => {
    it("names eHagaki to the remote signer", () => {
        expect(EHAGAKI_NIP46_CLIENT_METADATA).toEqual({
            name: "eHagaki",
            url: "https://lokuyow.github.io/ehagaki/",
            image: "https://lokuyow.github.io/ehagaki/ehagaki_icon.webp",
        });
    });
});
