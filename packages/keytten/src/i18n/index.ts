import { NIP49_MIN_PASSWORD_LENGTH } from "keytten-core/nip49";
import { en } from "./en";
import { ja, type Messages } from "./ja";

export type { Messages } from "./ja";
export type KeyttenLocale = "ja" | "en";

/** The locale for the browser's language: Japanese, or English for any other. */
export function detectLocale(language: string | undefined): KeyttenLocale {
    return language && /^ja\b/i.test(language) ? "ja" : "en";
}

export function getMessages(locale: KeyttenLocale): Messages {
    return locale === "ja" ? ja : en;
}

/** Fills `{name}` in a message. */
export function format(message: string, values: Record<string, string | number>): string {
    return message.replace(/\{(\w+)\}/g, (whole, name: string) => (name in values ? String(values[name]) : whole));
}

/** The message for each error code of `keytten-core`'s session layer and of the dialog itself. */
const ERROR_MESSAGES: Record<string, keyof Messages> = {
    nip07_not_available: "nip07Missing",
    nip07_no_pubkey: "errorNip07",
    nip07_invalid_pubkey: "errorNip07",
    nip07_auth_error: "errorNip07",
    nsec_required: "errorNsecRequired",
    invalid_nsec: "errorNsecInvalid",
    ncryptsec_unsupported: "errorNcryptsec",
    password_required: "errorPasswordRequired",
    password_too_short: "errorPasswordTooShort",
    password_mismatch: "errorPasswordMismatch",
    "wrong-password": "errorPasswordWrong",
    "invalid-ncryptsec": "errorStoredKey",
    "cost-too-high": "errorStoredKey",
    "codec-failed": "errorEncryption",
    identity_mismatch: "errorStoredKey",
    nothing_to_unlock: "errorStoredKey",
    passkey_unsupported: "errorPasskeyUnsupported",
    passkey_cancelled: "errorPasskeyCancelled",
    passkey_prf_unavailable: "errorPasskeyPrf",
    passkey_failed: "errorPasskeyFailed",
    storage: "errorStorage",
};

/** What to show for an error code. An unknown code gets the general message, never the code itself. */
export function errorMessage(messages: Messages, code: string): string {
    const key = Object.hasOwn(ERROR_MESSAGES, code) ? ERROR_MESSAGES[code] : "errorUnknown";
    return format(messages[key], { min: NIP49_MIN_PASSWORD_LENGTH });
}
