import type { Event, EventTemplate } from "nostr-tools";
import type { PublicKeyData } from "./keys";

/*
 * The NIP-07 types, apart from `nip07AuthService.ts`, which loads the optional
 * peer `nip07-awaiter`. Modules that only name these types (the session layer)
 * then type-check without it.
 */

/** The part of a NIP-07 extension (`window.nostr`) the service uses. */
export interface Nip07Extension {
    getPublicKey: () => Promise<string>;
    signEvent: (event: EventTemplate) => Promise<Event>;
}

/**
 * Where the NIP-07 extension is injected: the browser's `window` in a page.
 *
 * Only the check when the service is constructed reads it. The default
 * `waitForExtension` waits through `nip07-awaiter`, which watches the
 * browser's `window.nostr`; pass `waitNostrFn` to wait somewhere else.
 */
export interface Nip07Host {
    nostr?: unknown;
}

/** The result of reading the account from the extension. */
export interface Nip07AuthResult {
    success: boolean;
    /** `nip07_not_available`, `nip07_no_pubkey`, `nip07_invalid_pubkey` or `nip07_auth_error`. */
    error?: string;
    pubkeyHex?: string;
    pubkeyData?: PublicKeyData;
}
