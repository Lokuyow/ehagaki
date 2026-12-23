import { NIP46_ERROR_MESSAGES, NIP46_RELAY_CONNECTION_FAILED_PREFIX } from "keytten-core/nip46ErrorMessages";
import type { NosskeyErrorCode } from "keytten-core/nosskey/nosskeyErrors";
import { NIP49_MIN_PASSWORD_LENGTH } from "keytten-core/nip49";
import type { KeyttenMethod } from "../createKeytten";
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

/** The session layer passes a NIP-46 failure on as its English message. */
const NIP46_MESSAGES: Record<keyof typeof NIP46_ERROR_MESSAGES, keyof Messages> = {
    invalidBunkerUrl: "errorBunkerInvalid",
    bunkerUrlNoRelays: "errorBunkerInvalid",
    userPubkeyUnresolved: "errorSignerNoAnswer",
    signerClosed: "errorSigner",
    bunkerNoResponse: "errorSignerNoAnswer",
    publicKeyTimeout: "errorSignerNoAnswer",
    signEventFallbackTimeout: "errorSignerNoAnswer",
    userPubkeyInvalid: "errorSigner",
    userPubkeyMismatch: "errorSigner",
    authChallenge: "errorSignerWebApproval",
    clientKeyInvalid: "errorSigner",
    clientKeyProtectionUnavailable: "errorSigner",
    nostrConnectRelayRequired: "errorRelayConnection",
    nostrConnectTimeout: "errorSignerNoAnswer",
    nostrConnectCancelled: "errorSigner",
    handshakePoolUnavailable: "errorRelayConnection",
    finalRelayListMissing: "errorSignerRelay",
    finalRelayListInvalid: "errorSignerRelay",
    finalRelayNoUsable: "errorSignerRelay",
    finalLocalRelayUnreachable: "errorSignerRelay",
    finalRelayVerificationFailed: "errorSignerRelay",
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
    passkey_failed: "errorNosskeyFailed",
    passkey_prf_unavailable: "errorNosskeyFailed",
    passkey_connection_security: "errorNosskeyUnavailable",
};

/** What a remote signer answers itself is its own text, so it gets the method's general message. */
function nip46MessageKey(error: string): keyof Messages {
    if (error === "bunker_required") return "errorBunkerRequired";
    if (error.startsWith(NIP46_RELAY_CONNECTION_FAILED_PREFIX)) return "errorRelayConnection";
    const known = (Object.keys(NIP46_MESSAGES) as (keyof typeof NIP46_MESSAGES)[])
        .find((name) => NIP46_ERROR_MESSAGES[name] === error);
    return known ? NIP46_MESSAGES[known] : "errorSigner";
}

/**
 * What to show for a failed login by `method`; the methods share some codes.
 * An unknown one gets a general message, never the code itself.
 */
export function errorMessage(messages: Messages, code: string, method?: KeyttenMethod): string {
    const table: Record<string, keyof Messages> = method === "nosskey" ? NOSSKEY_MESSAGES : ERROR_MESSAGES;
    const key = method === "nip46" ? nip46MessageKey(code) : Object.hasOwn(table, code) ? table[code] : "errorUnknown";
    return format(messages[key], { min: NIP49_MIN_PASSWORD_LENGTH });
}
