import { describe, expect, it } from "vitest";
import { getNip46SessionStorageKey } from "../../lib/authStorageKeys";
import {
    clearNip46Session,
    loadNip46Session,
    writeNip46Session,
} from "../../lib/nip46/sessionStorage";
import type { Nip46SessionData } from "../../lib/types";
import { MockStorage } from "../helpers";

const PUBKEY = "ab".repeat(32);

// Test-only values; no real keys.
const session: Nip46SessionData = {
    clientSecretKeyHex: "01".repeat(32),
    remoteSignerPubkey: "cd".repeat(32),
    relays: ["wss://relay.example.com/"],
    userPubkey: PUBKEY,
    relayResolution: "signer-negotiated",
};

describe("nip46 session storage", () => {
    it("reads back a written session for the account", () => {
        const storage = new MockStorage();

        writeNip46Session(storage, PUBKEY, session);

        expect(loadNip46Session(storage, PUBKEY)).toEqual(session);
        expect(loadNip46Session(storage, "ef".repeat(32))).toBeNull();
    });

    it("drops unusable relays and an unknown relay resolution when reading", () => {
        const storage = new MockStorage();
        storage.setItem(getNip46SessionStorageKey(PUBKEY), JSON.stringify({
            ...session,
            relays: ["wss://relay.example.com/", "http://not-a-relay.example.com", 42],
            relayResolution: "something-else",
        }));

        const { relayResolution, ...expected } = session;
        void relayResolution;
        expect(loadNip46Session(storage, PUBKEY)).toEqual(expected);
    });

    it.each([
        ["not JSON", "{"],
        ["missing fields", JSON.stringify({ userPubkey: PUBKEY })],
        ["null", "null"],
    ])("reads %s as no session", (_label, value) => {
        const storage = new MockStorage();
        storage.setItem(getNip46SessionStorageKey(PUBKEY), value);

        expect(loadNip46Session(storage, PUBKEY)).toBeNull();
    });

    it("clears only the account's session", () => {
        const storage = new MockStorage();
        const other = "ef".repeat(32);
        writeNip46Session(storage, PUBKEY, session);
        writeNip46Session(storage, other, { ...session, userPubkey: other });

        clearNip46Session(storage, PUBKEY);

        expect(loadNip46Session(storage, PUBKEY)).toBeNull();
        expect(loadNip46Session(storage, other)).not.toBeNull();
    });
});
