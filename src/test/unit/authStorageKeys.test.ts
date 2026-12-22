import { describe, expect, it } from "vitest";
import { getParentClientSessionStorageKey } from "../../lib/authStorageKeys";
import { EHAGAKI_LOGIN_STORAGE_KEYS } from "../../lib/appLoginStorageKeys";
import { STORAGE_KEYS } from "../../lib/constants";

describe("authStorageKeys", () => {
    it("builds legacy and scoped nsec keys", () => {
        expect(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey()).toBe(STORAGE_KEYS.NOSTR_SECRET_KEY_LEGACY);
        expect(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey("pubkey")).toBe(
            `${STORAGE_KEYS.NOSTR_SECRET_KEY_PREFIX}pubkey`,
        );
    });

    it("builds legacy and scoped NIP-46 session keys", () => {
        expect(EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session()).toBe(STORAGE_KEYS.NOSTR_NIP46_SESSION_LEGACY);
        expect(EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session("pubkey")).toBe(
            `${STORAGE_KEYS.NOSTR_NIP46_SESSION_PREFIX}pubkey`,
        );
    });

    it("builds parent-client session keys", () => {
        expect(getParentClientSessionStorageKey("pubkey")).toBe(
            `${STORAGE_KEYS.NOSTR_PARENT_CLIENT_SESSION_PREFIX}pubkey`,
        );
    });
});
