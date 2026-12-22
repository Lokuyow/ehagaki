import { createLoginSession, createStorageLoginSessionRecord } from "@ehagaki/nostr-login-core/loginSession";
import type { Nip46Port, NosskeyPort } from "@ehagaki/nostr-login-core/loginSession";
import type { LoginLogger } from "@ehagaki/nostr-login-core/logger";
import type { Nip49Codec } from "@ehagaki/nostr-login-core/nip49";
import { Nip07AuthService, type Nip07Host } from "@ehagaki/nostr-login-core/nip07AuthService";
import type { PasskeyUnlock } from "@ehagaki/nostr-login-core/passkeyUnlock";
import { LOGIN_STORAGE_KEYS, SESSION_STORAGE_KEY } from "./session";

export type { LoginFailure, LoginResult, PendingNostrConnect, RestoreResult } from "@ehagaki/nostr-login-core/loginSession";
export type { Nip46Port, NosskeyPort } from "@ehagaki/nostr-login-core/loginSession";
/** How an nsec is kept on this device. */
export type { SecretKeyStorageMode as SecretKeyStorage } from "@ehagaki/nostr-login-core/storedSecretKey";

export interface LoginClientOptions {
    storage: Storage;
    /** Where the login parts send their logs (the page's `console` in this example). */
    logger: LoginLogger;
    /** Encrypts and decrypts ncryptsec keys (`createInlineNip49Codec` in this example). */
    nip49Codec: Nip49Codec;
    /** Wraps a key with a passkey; without it, passkey storage is refused. */
    passkeyUnlock?: PasskeyUnlock;
    /** Where the NIP-07 extension is injected (the page's `window`). */
    nip07Host?: Nip07Host;
    /** How long a reload waits for the NIP-07 extension, in milliseconds. */
    nip07WaitMs?: number;
    /** The NIP-46 service (`new Nip46Service(...)`); without it, NIP-46 is refused. */
    nip46?: Nip46Port;
    /** The Nosskey service (`createNosskeyService(...)`); without it, Nosskey is refused. */
    nosskey?: NosskeyPort;
}

/**
 * The example's login flow: the package's session layer
 * (`createLoginSession`) with the parts this page offers. The example keeps
 * one account at a time, so switching accounts also removes what was saved
 * for the previous one.
 */
export function createLoginClient(options: LoginClientOptions) {
    const nip07 = new Nip07AuthService(options.nip07Host, options.logger);
    const session = createLoginSession({
        storage: options.storage,
        storageKeys: LOGIN_STORAGE_KEYS,
        record: createStorageLoginSessionRecord(options.storage, SESSION_STORAGE_KEY),
        logger: options.logger,
        nsec: { nip49Codec: options.nip49Codec, passkeyUnlock: options.passkeyUnlock },
        nip07: { service: nip07, waitMs: options.nip07WaitMs },
        nip46: options.nip46,
        nosskey: options.nosskey,
        forgetPreviousAccount: true,
    });
    return { ...session, isNip07Available: () => nip07.isAvailable() };
}

export type LoginClient = ReturnType<typeof createLoginClient>;
