import type { Nip46ClientKeyProtection } from './clientKeyProtection';
import type { Nip46ClientMetadata } from './identity';
import type { LoginLogger } from '../logger';
import type { LoginStorageKeys } from '../storageKeys';

export type { Nip46ClientMetadata } from './identity';

export interface Nip46PendingNostrConnectSession {
    connectionUri: string;
    ready: Promise<void>;
    handshakeStarted: Promise<void>;
    completion: Promise<string>;
    cancel: () => Promise<void>;
}

export interface Nip46ServiceOptions {
    /** Sent to the remote signer in `connect` and the nostrconnect:// URI. */
    clientMetadata: Nip46ClientMetadata;
    /**
     * Seals the client key in saved sessions. Without it the key is saved in
     * the clear, and sealed sessions read as none.
     */
    clientKeyProtection?: Nip46ClientKeyProtection;
    /**
     * Where sessions are saved (`createLoginStorageKeys`). Required, so a
     * client never saves under another client's keys.
     */
    storageKeys: LoginStorageKeys;
    /**
     * What to ask the remote signer for (`get_public_key`, `sign_event:<kind>`,
     * ...), in `connect` and the nostrconnect:// URI. Default:
     * `get_public_key` only. Signers that honour
     * it use it for their approval settings; some ignore it. A bunker that
     * refuses `get_public_key` can still be used when `sign_event:1` (or a
     * bare `sign_event`) is asked for: the key is read from a kind 1
     * signature. Without it, such a bunker fails after `connect`, which may
     * have used up a one-time secret.
     */
    permissions?: readonly string[];
    /** Receives the connection's logs. Default: `globalThis.console`. */
    logger?: LoginLogger;
}

/** How the relays of a session were decided. */
export type Nip46RelayResolution =
    | 'signer-negotiated'
    | 'signer-confirmed-unchanged'
    | 'client-initial-fallback'
    | 'client-initial-unconfirmed';

/** What a saved NIP-46 session needs to reconnect. */
export interface Nip46SessionData {
    clientSecretKeyHex: string;
    remoteSignerPubkey: string;
    relays: string[];
    userPubkey: string;
    relayResolution?: Nip46RelayResolution;
}
