import type { Nip07AuthError } from "keytten-core/nip07Types";
import type { Nip46ErrorCode } from "keytten-core/nip46ErrorMessages";
import type { Nip49ErrorCode } from "keytten-core/nip49";
import type { PasskeyUnlockErrorCode } from "keytten-core/passkeyUnlock";
import { describe, expect, it } from "vitest";
import { bunkerErrorMessage, detectLocale, errorMessage, format, getMessages, hasBunkerSecret, storageErrorMessage } from "../src/i18n";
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
const NIP46_CODES = Object.keys({
    invalid_bunker_url: true,
    bunker_url_no_relays: true,
    user_pubkey_unresolved: true,
    nostrconnect_relay_required: true,
    nostrconnect_timeout: true,
    cancelled: true,
    handshake_pool_unavailable: true,
    relay_connection_failed: true,
    final_relay_list_missing: true,
    final_relay_list_invalid: true,
    final_relay_no_usable: true,
    final_local_relay_unreachable: true,
    final_relay_verification_failed: true,
    identity_invalid: true,
    identity_mismatch: true,
    auth_challenge: true,
    client_key_invalid: true,
    client_key_protection_unavailable: true,
    signer_closed: true,
    timeout: true,
} satisfies Record<Nip46ErrorCode, true>);
const SESSION_CODES = ["invalid_nsec", "password_too_short", "identity_mismatch", "nothing_to_unlock", "storage"];
const DIALOG_CODES = ["nsec_required", "invalid_ncryptsec", "ncryptsec_too_costly", "password_required", "password_mismatch"];

describe.each(["ja", "en"] as const)("%s messages", (locale) => {
    const messages = getMessages(locale);

    it("tell what another tab changed, and both kinds of a key", () => {
        expect(storageErrorMessage(messages, "changed_elsewhere")).toBe(messages.errorChangedElsewhere);
        expect(messages.errorNsecInvalid).toMatch(/nsec1.*ncryptsec1/);
    });

    it.each([...CORE_CODES, ...SESSION_CODES, ...DIALOG_CODES])("explain %s", (code) => {
        const message = errorMessage(messages, code);
        expect(message).not.toBe(messages.errorUnknown);
        expect(message).not.toMatch(/[{}]/);
    });

    it.each([...NIP46_CODES, "bunker_required", "nip46_connection_failed"])("explain the NIP-46 failure %s", (code) => {
        const message = errorMessage(messages, code, "nip46");
        expect(message).not.toBe(messages.errorUnknown);
        expect(message).not.toContain(code);
    });

    it("tell methods with the same code apart", () => {
        expect(errorMessage(messages, "relay_connection_failed", "nip46")).toBe(messages.errorRelayConnection);
        expect(errorMessage(messages, "nip46_connection_failed", "nip46")).toBe(messages.errorSigner);
        expect(errorMessage(messages, "storage", "nip46")).toBe(messages.errorStorage);
        expect(errorMessage(messages, "identity_mismatch", "nosskey")).toBe(messages.errorNosskeyFailed);
        expect(errorMessage(messages, "identity_mismatch")).toBe(messages.errorStoredKey);
        expect(errorMessage(messages, "toString", "nosskey")).toBe(messages.errorUnknown);
        expect(errorMessage(messages, "toString", "nip46")).toBe(messages.errorSigner);
    });

    it("tell of a used connection only when the URL had a secret and the signer refused it or did not answer", () => {
        for (const code of ["nip46_connection_failed", "timeout"]) {
            expect(bunkerErrorMessage(messages, code, true)).toBe(messages.errorSignerUsedUrl);
            expect(bunkerErrorMessage(messages, code, false)).toBe(errorMessage(messages, code, "nip46"));
        }
        for (const code of ["relay_connection_failed", "invalid_bunker_url", "auth_challenge", "storage", "bunker_required"]) {
            expect(bunkerErrorMessage(messages, code, true)).toBe(errorMessage(messages, code, "nip46"));
        }
    });

    it.each(["something_new", "toString", "__proto__"])("do not show the unknown code %s", (code) => {
        expect(errorMessage(messages, code)).toBe(messages.errorUnknown);
    });
});

describe("i18n", () => {
    it("knows a bunker URL with a secret", () => {
        for (const url of ["bunker://ab?secret=1", " bunker://ab?relay=wss%3A%2F%2Fr.example&secret=1 "]) {
            expect(hasBunkerSecret(url)).toBe(true);
        }
        for (const url of ["bunker://ab?relay=wss%3A%2F%2Fr.example", "bunker://ab?secret=&relay=r", "bunker://ab?nosecret=1", ""]) {
            expect(hasBunkerSecret(url)).toBe(false);
        }
    });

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
