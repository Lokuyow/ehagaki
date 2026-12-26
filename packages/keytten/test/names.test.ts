import { describe, expect, it } from "vitest";
import { createKeyttenNames } from "../src/names";

const PUBKEY = "ab".repeat(32);

describe("createKeyttenNames", () => {
    // Saved logins depend on these: a change here loses saved sessions and
    // makes keys protected by a passkey impossible to unwrap.
    it("keeps the names that saved data depends on", () => {
        const names = createKeyttenNames();
        expect(names.session).toBe("keytten:session");
        expect(names.accounts).toBe("keytten:accounts");
        expect(names.profiles).toBe("keytten:profiles");
        expect(names.tabAccount).toBe("keytten:tab-account");
        expect(names.passkeyHkdfInfo).toBe("keytten:passkey-unlock:v1");
        expect(names.nip46ClientKeyProtection).toEqual({
            databaseName: "keytten:device-keys",
            additionalData: "keytten:nip46-client-key:v1",
        });
        expect(names.storageKeys.nip46Session(PUBKEY)).toBe(`keytten:nip46-session-${PUBKEY}`);
        expect(names.storageKeys.secretKey(PUBKEY)).toBe(`keytten:secret-key-${PUBKEY}`);
        expect(names.storageKeys.passkeyUnlock(PUBKEY)).toBe(`keytten:secret-key-passkey-${PUBKEY}`);
    });

    it("puts every name under the client's own prefix", () => {
        const names = createKeyttenNames("mine:");
        expect(names.session).toBe("mine:session");
        expect(names.accounts).toBe("mine:accounts");
        expect(names.profiles).toBe("mine:profiles");
        expect(names.tabAccount).toBe("mine:tab-account");
        expect(names.passkeyHkdfInfo).toBe("mine:passkey-unlock:v1");
        expect(names.nip46ClientKeyProtection.databaseName).toBe("mine:device-keys");
        expect(names.storageKeys.prefix).toBe("mine:");
    });

    it("refuses an empty prefix", () => {
        expect(() => createKeyttenNames("")).toThrow(TypeError);
    });
});
