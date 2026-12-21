import { describe, expect, it, vi } from "vitest";
import {
    EHAGAKI_NIP46_CLIENT_KEY_PROTECTION_NAMES,
    EHAGAKI_PASSKEY_UNLOCK_HKDF_INFO,
} from "../../lib/appKeyProtectionNames";

const createBrowserClientKeyProtection = vi.hoisted(() => vi.fn(() => undefined));

vi.mock("@ehagaki/nostr-login-core/nip46/clientKeyProtection", () => ({ createBrowserClientKeyProtection }));

describe("eHagaki's NIP-46 service", () => {
    it("seals saved client keys under eHagaki's names", async () => {
        await import("../../lib/appNip46Service");

        expect(createBrowserClientKeyProtection).toHaveBeenCalledWith(EHAGAKI_NIP46_CLIENT_KEY_PROTECTION_NAMES);
    });
});

const createPasskeyUnlock = vi.hoisted(() => vi.fn(() => ({})));

vi.mock("@ehagaki/nostr-login-core/passkeyUnlock", () => ({ createPasskeyUnlock }));
vi.mock("../../lib/appRuntimeEnvironment", () => ({
    getAppRuntimeEnvironment: () => ({
        serviceWorkerEnabled: false,
        localNsecAuthEnabled: true,
        publicKeyAuthEnabled: false,
    }),
}));

describe("eHagaki's passkey unlock", () => {
    it("derives wrapping keys with eHagaki's HKDF info", async () => {
        await import("../../lib/appAuthService");

        expect(createPasskeyUnlock).toHaveBeenCalledWith(expect.objectContaining({
            rpName: "eHagaki",
            hkdfInfo: EHAGAKI_PASSKEY_UNLOCK_HKDF_INFO,
        }));
    });
});
