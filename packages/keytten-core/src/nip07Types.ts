import type { Event, EventTemplate } from "nostr-tools";
import type { PublicKeyData } from "./keys";
import type { Nip44Cipher } from "./nip44";

/*
 * The NIP-07 types, apart from `nip07AuthService.ts`, which loads the optional
 * peer `nip07-awaiter`. Modules that only name these types (the session layer)
 * then type-check without it.
 */

/** The part of a NIP-07 extension (`window.nostr`) the service uses. */
export interface Nip07Extension {
    getPublicKey: () => Promise<string>;
    signEvent: (event: EventTemplate) => Promise<Event>;
    /** Encryption, which not every extension has. */
    nip44?: Nip44Cipher;
}

/**
 * Where the NIP-07 extension is injected: the browser's `window` in a page.
 * Its `nostr` property is read as the extension. A `window` whose type does
 * not declare `nostr` fits (the `object &` keeps TypeScript from refusing it
 * as a "weak type"), while the extension itself does not: passing
 * `window.nostr` in place of `window` is a type error.
 *
 * Only the check when the service is constructed reads it. The default
 * `waitForExtension` waits through `nip07-awaiter`, which watches the
 * browser's `window.nostr`; pass `waitNostrFn` to wait somewhere else.
 */
export type Nip07Host = object & { nostr?: unknown; getPublicKey?: never; signEvent?: never };

/** Why reading the account from the extension failed. */
export type Nip07AuthError =
    | "nip07_not_available"
    | "nip07_no_pubkey"
    | "nip07_invalid_pubkey"
    | "nip07_auth_error";

/** The result of reading the account from the extension. */
export type Nip07AuthResult =
    | { success: true; pubkeyHex: string; pubkeyData: PublicKeyData }
    | { success: false; error: Nip07AuthError };
