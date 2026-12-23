import type { Nip07AuthError } from "keytten-core/nip07Types";
import type { Nip49ErrorCode } from "keytten-core/nip49";
import type { PasskeyUnlockErrorCode } from "keytten-core/passkeyUnlock";
import { describe, expect, it } from "vitest";
import { detectLocale, errorMessage, format, getMessages } from "../src/i18n";
import { en } from "../src/i18n/en";
import { ja } from "../src/i18n/ja";

// svelte-check fails here when the core adds a code, so the new one gets a message.
const CORE_CODES = Object.keys({
    nip07_not_available: true,
    nip07_no_pubkey: true,
    nip07_invalid_pubkey: true,
    nip07_auth_error: true,
    "wrong-password": true,
    "invalid-ncryptsec": true,
    "cost-too-high": true,
    "codec-failed": true,
    passkey_unsupported: true,
    passkey_cancelled: true,
    passkey_prf_unavailable: true,
    passkey_failed: true,
} satisfies Record<Nip07AuthError | Nip49ErrorCode | PasskeyUnlockErrorCode, true>);
const SESSION_CODES = ["invalid_nsec", "password_too_short", "identity_mismatch", "nothing_to_unlock", "storage"];
const DIALOG_CODES = ["nsec_required", "ncryptsec_unsupported", "password_required", "password_mismatch"];

describe.each(["ja", "en"] as const)("%s messages", (locale) => {
    const messages = getMessages(locale);

    it.each([...CORE_CODES, ...SESSION_CODES, ...DIALOG_CODES])("explain %s", (code) => {
        const message = errorMessage(messages, code);
        expect(message).not.toBe(messages.errorUnknown);
        expect(message).not.toMatch(/[{}]/);
    });

    it.each(["something_new", "toString", "__proto__"])("do not show the unknown code %s", (code) => {
        expect(errorMessage(messages, code)).toBe(messages.errorUnknown);
    });
});

describe("i18n", () => {
    it("fills the same places in both languages", () => {
        const places = (message: string) => [...message.matchAll(/\{\w+\}/g)].map(([place]) => place).sort();
        for (const key of Object.keys(ja) as (keyof typeof ja)[]) {
            expect(places(en[key]), key).toEqual(places(ja[key]));
        }
    });

    it("uses Japanese for a Japanese browser and English for the rest", () => {
        expect(detectLocale("ja-JP")).toBe("ja");
        expect(detectLocale("JA")).toBe("ja");
        expect(detectLocale("fr")).toBe("en");
        expect(detectLocale(undefined)).toBe("en");
    });

    it("puts a value in as it is", () => {
        expect(format("{app} / {other}", { app: "$& {other}" })).toBe("$& {other} / {other}");
    });
});
