import type { Nip49DecryptOptions, Nip49EncryptOptions, Nip49ErrorCode } from '@ehagaki/nostr-login-core/nip49';

export type Nip49WorkerRequest =
    | { type: 'encrypt'; secretKey: Uint8Array; password: string; options: Nip49EncryptOptions }
    | { type: 'decrypt'; ncryptsec: string; password: string; options?: Nip49DecryptOptions };

/**
 * `started` comes first, once the worker has loaded and taken the request.
 * A failure before it means the worker cannot run here; after it, scrypt
 * itself failed (for example out of memory) and is not run again.
 */
export type Nip49WorkerResponse =
    | { type: 'started' }
    | { type: 'encrypted'; ncryptsec: string }
    | { type: 'decrypted'; secretKey: Uint8Array }
    | { type: 'error'; code: Nip49ErrorCode };
