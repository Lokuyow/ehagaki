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
}

export interface Nip46RuntimeOptions extends Nip46ServiceOptions {
    ensureConnection?: () => Promise<boolean>;
}
