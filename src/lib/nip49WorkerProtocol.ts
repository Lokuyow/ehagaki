import type { Nip49EncryptOptions, Nip49ErrorCode } from './auth/nip49';

export type Nip49WorkerRequest =
    | { type: 'encrypt'; secretKey: Uint8Array; password: string; options: Nip49EncryptOptions }
    | { type: 'decrypt'; ncryptsec: string; password: string };

export type Nip49WorkerResponse =
    | { type: 'encrypted'; ncryptsec: string }
    | { type: 'decrypted'; secretKey: Uint8Array }
    | { type: 'error'; code: Nip49ErrorCode };
