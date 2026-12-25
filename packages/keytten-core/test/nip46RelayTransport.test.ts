import type { BunkerSigner } from "nostr-tools/nip46";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { parseDeterministicRelayList, resolveNostrConnectRelayResolution } from "keytten-core/nip46/relayTransport";

const RELAY = "wss://relay.example.com/";
const logger = { debug: vi.fn(), warn: vi.fn() };

beforeEach(() => {
    vi.useFakeTimers();
});

afterEach(() => {
    vi.useRealTimers();
});

describe("the remote signer's answer about its relays", () => {
    const resolve = (answer: string) => resolveNostrConnectRelayResolution(
        logger,
        { sendRequest: async () => answer } as unknown as BunkerSigner,
        [RELAY],
    );

    it.each(["null", " null\n"])("goes on with the relays of the URI for %j", async (answer) => {
        await expect(resolve(answer)).resolves.toMatchObject({
            kind: "signer-confirmed-unchanged",
            finalRelays: [RELAY],
        });
        expect(vi.getTimerCount()).toBe(0);
    });

    it.each([
        ["{not JSON", "final_relay_list_invalid"],
        ["ack", "final_relay_list_invalid"],
        ["{}", "final_relay_list_missing"],
        ["[]", "final_relay_no_usable"],
    ])("refuses %j with %s", async (answer, code) => {
        await expect(resolve(answer)).rejects.toMatchObject({ name: "Nip46Error", code });
    });

    it("takes the first ten relays", () => {
        const relays = Array.from({ length: 12 }, (_, index) => `wss://relay${index}.example.com/`);
        expect(parseDeterministicRelayList(logger, JSON.stringify(relays)).supportedRelays).toEqual(relays.slice(0, 10));
    });
});
