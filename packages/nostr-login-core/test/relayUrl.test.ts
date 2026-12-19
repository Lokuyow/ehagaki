import { describe, expect, it } from "vitest";
import {
    DECOMMISSIONED_RELAYS,
    isDecommissionedRelayUrl,
    normalizeExternalRelayUrl,
    normalizeExternalRelayUrlCandidate,
} from "@ehagaki/nostr-login-core/relayUrl";

describe("external relay URLs", () => {
    it("normalizes ws and wss relay URLs", () => {
        expect(normalizeExternalRelayUrl(" wss://Relay.Example.com ")).toBe("wss://relay.example.com/");
        expect(normalizeExternalRelayUrl("ws://127.0.0.1:7777")).toBe("ws://127.0.0.1:7777/");
    });

    it.each([
        "",
        "   ",
        "https://relay.example.com",
        "javascript:alert(1)",
        "wss://user:pass@relay.example.com",
        "wss://",
    ])("rejects %j", (url) => {
        expect(normalizeExternalRelayUrl(url)).toBeNull();
        expect(normalizeExternalRelayUrlCandidate(url)).toBeNull();
    });

    it("rejects decommissioned relays but keeps them as candidates", () => {
        const [relay] = DECOMMISSIONED_RELAYS;
        expect(isDecommissionedRelayUrl(relay.replace(/\/$/, ""))).toBe(true);
        expect(normalizeExternalRelayUrl(relay)).toBeNull();
        expect(normalizeExternalRelayUrlCandidate(relay)).toBe(relay);
    });
});
