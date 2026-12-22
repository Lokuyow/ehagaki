import { describe, expect, it } from "vitest";
import { EHAGAKI_LOGIN_STORAGE_KEYS } from "../../lib/appLoginStorageKeys";
import { STORAGE_KEYS } from "../../lib/constants";

const PUBKEY = "a".repeat(64);

// The keys eHagaki has saved data under since before the prefix became an
// argument. Changing one leaves saved keys, passkey records and NIP-46
// sessions unreadable, so they are written out here rather than imported.
describe("eHagaki's login storage keys", () => {
    it("keeps the saved key names", () => {
        expect(EHAGAKI_LOGIN_STORAGE_KEYS).toMatchObject({
            prefix: "nostr-",
            secretKeyPrefix: "nostr-secret-key-",
            secretKeyLegacy: "nostr-secret-key",
            passkeyUnlockPrefix: "nostr-secret-key-passkey-",
            nip46SessionPrefix: "nostr-nip46-session-",
            nip46SessionLegacy: "nostr-nip46-session",
            nip46ConnectRelays: "nostr-nip46-connect-relays",
        });
        expect(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(PUBKEY)).toBe(`nostr-secret-key-${PUBKEY}`);
        expect(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey()).toBe("nostr-secret-key");
        expect(EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(PUBKEY)).toBe(`nostr-secret-key-passkey-${PUBKEY}`);
        expect(EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session(PUBKEY)).toBe(`nostr-nip46-session-${PUBKEY}`);
        expect(EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session()).toBe("nostr-nip46-session");
    });

    it("is what STORAGE_KEYS names", () => {
        expect(STORAGE_KEYS.NOSTR_SECRET_KEY_PREFIX).toBe("nostr-secret-key-");
        expect(STORAGE_KEYS.NOSTR_SECRET_KEY_PASSKEY_PREFIX).toBe("nostr-secret-key-passkey-");
        expect(STORAGE_KEYS.NOSTR_NIP46_SESSION_PREFIX).toBe("nostr-nip46-session-");
        expect(STORAGE_KEYS.NOSTR_NIP46_CONNECT_RELAYS).toBe("nostr-nip46-connect-relays");
        expect(STORAGE_KEYS.NOSTR_SECRET_KEY_LEGACY).toBe("nostr-secret-key");
        expect(STORAGE_KEYS.NOSTR_NIP46_SESSION_LEGACY).toBe("nostr-nip46-session");
    });
});
