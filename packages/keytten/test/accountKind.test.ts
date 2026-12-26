import { describe, expect, it, vi } from "vitest";
import { accountKind, getMessages } from "../src/i18n";
import type { SavedKeyMode } from "../src/savedKeyMode";

describe("accountKind", () => {
    const ja = getMessages("ja");

    it.each<[SavedKeyMode, string]>([
        ["passkey", "秘密鍵 · パスキーで保護"],
        ["encrypted", "秘密鍵 · パスワードで暗号化"],
        ["plain", "秘密鍵 · 暗号化していません"],
        ["none", "秘密鍵 · 保存していません"],
        // Nothing is claimed about what could not be read.
        ["unavailable", "秘密鍵"],
    ])("says how a secret key is saved: %s", (mode, text) => {
        expect(accountKind(ja, "nsec", () => mode)).toBe(text);
    });

    it("looks for no key of an account that logs in otherwise", () => {
        const readKeyMode = vi.fn<() => SavedKeyMode>(() => "none");
        expect(accountKind(ja, "nip07", readKeyMode)).toBe("ブラウザー拡張機能");
        expect(readKeyMode).not.toHaveBeenCalled();
    });
});
