import type { Nip46ErrorCode } from "keytten-core/nip46ErrorMessages";
import type { NosskeyErrorCode } from "keytten-core/nosskey/nosskeyErrors";
import { NIP49_MIN_PASSWORD_LENGTH } from "keytten-core/nip49";
import { MAX_NAME_LENGTH } from "../accountName";
import type { KeyttenMethod } from "../createKeytten";
import type { SavedKeyMode } from "../savedKeyMode";
import { en } from "./en";
import { ja, type Messages } from "./ja";

export type { Messages } from "./ja";
export const LOCALES = ["ja", "en"] as const;
export type KeyttenLocale = (typeof LOCALES)[number];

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

const KEY_MODES: Partial<Record<SavedKeyMode, keyof Messages>> = {
    passkey: "keyPasskey",
    encrypted: "keyEncrypted",
    plain: "keyPlain",
    none: "keyNotSaved",
};

/** How an account logs in, and how its secret key is saved if it has one and that can be read. */
export function accountKind(messages: Messages, method: KeyttenMethod, readKeyMode: () => SavedKeyMode): string {
    const title = messages[`${method}Title`];
    const saved = method === "nsec" && KEY_MODES[readKeyMode()];
    return saved ? `${title} · ${messages[saved]}` : title;
}

/** The message for each error code of `keytten-core`'s session layer and of the dialog itself. */
const ERROR_MESSAGES: Record<string, keyof Messages> = {
    nip07_not_available: "nip07Missing",
    nip07_no_pubkey: "errorNip07",
    nip07_invalid_pubkey: "errorNip07",
    nip07_auth_error: "errorNip07",
    nsec_required: "errorNsecRequired",
    invalid_nsec: "errorNsecInvalid",
    invalid_ncryptsec: "errorNcryptsecInvalid",
    ncryptsec_too_costly: "errorNcryptsecCost",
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
    npub_required: "errorNpubRequired",
    invalid_npub: "errorNpubInvalid",
    npub_is_secret_key: "errorNpubIsSecretKey",
    account_can_sign: "errorAccountCanSign",
    saved_key_exists: "errorSavedKeyExists",
    name_is_key: "errorNameIsKey",
    name_too_long: "errorNameTooLong",
    publish_failed: "errorPublishFailed",
    storage: "errorStorage",
    changed_elsewhere: "errorChangedElsewhere",
};

/** Any other failure of a remote signer, as when the user refuses there, gets `errorSigner`. */
const NIP46_MESSAGES: Record<Nip46ErrorCode | "bunker_required" | "storage", keyof Messages> = {
    bunker_required: "errorBunkerRequired",
    invalid_bunker_url: "errorBunkerInvalid",
    bunker_url_no_relays: "errorBunkerInvalid",
    user_pubkey_unresolved: "errorSignerNoAnswer",
    nostrconnect_relay_required: "errorRelayConnection",
    nostrconnect_timeout: "errorSignerNoAnswer",
    cancelled: "errorSigner",
    handshake_pool_unavailable: "errorRelayConnection",
    relay_connection_failed: "errorRelayConnection",
    final_relay_list_missing: "errorSignerRelay",
    final_relay_list_invalid: "errorSignerRelay",
    final_relay_no_usable: "errorSignerRelay",
    final_local_relay_unreachable: "errorSignerRelay",
    final_relay_verification_failed: "errorSignerRelay",
    identity_invalid: "errorSigner",
    identity_mismatch: "errorSigner",
    auth_challenge: "errorSignerWebApproval",
    client_key_invalid: "errorSigner",
    client_key_protection_unavailable: "errorSigner",
    signer_closed: "errorSigner",
    timeout: "errorSignerNoAnswer",
    storage: "errorStorage",
};

const NOSSKEY_MESSAGES: Record<NosskeyErrorCode, keyof Messages> = {
    unavailable: "errorNosskeyUnavailable",
    ready_timeout: "errorNosskeyLoad",
    connection: "errorNosskeyLoad",
    timeout: "errorNosskeyTimeout",
    no_key: "errorNosskeyNoKey",
    declined: "errorNosskeyDeclined",
    rate_limited: "errorNosskeyRateLimited",
    identity_mismatch: "errorNosskeyFailed",
    invalid_result: "errorNosskeyFailed",
    cancelled: "errorNosskeyFailed",
    account_conflict: "errorNosskeyFailed",
    storage: "errorStorage",
    signing_failed: "errorNosskeyFailed",
    cipher_failed: "errorNosskeyFailed",
    passkey_failed: "errorNosskeyFailed",
    passkey_prf_unavailable: "errorNosskeyFailed",
    passkey_connection_security: "errorNosskeyUnavailable",
};

/** The messages of the methods that word the shared codes in their own way, and what they say to an unknown one. */
const METHOD_MESSAGES: Partial<Record<KeyttenMethod, [Record<string, keyof Messages>, keyof Messages]>> = {
    nip46: [NIP46_MESSAGES, "errorSigner"],
    nosskey: [NOSSKEY_MESSAGES, "errorUnknown"],
};

/**
 * What to show for a failed login by `method`; the methods share some codes.
 * An unknown one gets a general message, never the code itself.
 */
export function errorMessage(messages: Messages, code: string, method?: KeyttenMethod): string {
    const [table, fallback] = (method && METHOD_MESSAGES[method]) ?? [ERROR_MESSAGES, "errorUnknown" as const];
    const key = Object.hasOwn(table, code) ? table[code] : fallback;
    return format(messages[key], { min: NIP49_MIN_PASSWORD_LENGTH, max: MAX_NAME_LENGTH });
}

/** Whether a `bunker://` URL has a secret, which many remote signers take only once. */
export function hasBunkerSecret(bunkerUrl: string): boolean {
    return /[?&]secret=[^&#]/.test(bunkerUrl);
}

/**
 * What to show for a failed `bunker://` login. A signer refuses a used secret
 * in words of its own or does not answer, so that it was used is only said to
 * be possible.
 */
export function bunkerErrorMessage(messages: Messages, code: string, hadSecret: boolean): string {
    if (hadSecret && (code === "nip46_connection_failed" || code === "timeout")) return messages.errorSignerUsedUrl;
    return errorMessage(messages, code, "nip46");
}

/** What to show when an account that is kept here could not be brought back. */
export function switchErrorMessage(messages: Messages, code: string, method: KeyttenMethod): string {
    if (code === "identity_mismatch" && method === "nip07") return messages.errorSwitchNip07;
    if (code === "identity_mismatch" && method === "nosskey") return messages.errorSwitchNosskey;
    if (code === "account_not_found" || code === "nip46_session_missing") return messages.errorSwitchMissing;
    return errorMessage(messages, code, method);
}

/** What to show when the key could not be written out: nobody was logging in or saving. */
export function exportErrorMessage(messages: Messages, code: string): string {
    if (code === "identity_mismatch") return messages.errorExportOtherKey;
    if (code === "storage" || !Object.hasOwn(ERROR_MESSAGES, code)) return messages.errorExportFailed;
    return errorMessage(messages, code);
}

/** What to show when the key could not be saved in another way: nobody was logging in. */
export function storageErrorMessage(messages: Messages, code: string): string {
    if (code === "identity_mismatch") return messages.errorExportOtherKey;
    if (code === "invalid_nsec") return messages.errorStorageNsec;
    return Object.hasOwn(ERROR_MESSAGES, code) ? errorMessage(messages, code) : messages.errorStorageFailed;
}
