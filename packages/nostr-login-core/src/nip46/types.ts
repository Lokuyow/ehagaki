import type { Nip46ClientKeyProtection } from './clientKeyProtection';
import type { Nip46ClientMetadata } from './identity';
import type { LoginLogger } from '../logger';
import type { LoginStorageKeys } from '../storageKeys';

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
