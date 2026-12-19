import type { Nip46ClientKeyProtection } from './clientKeyProtection';
import type { Nip46ClientMetadata } from './identity';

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
}
