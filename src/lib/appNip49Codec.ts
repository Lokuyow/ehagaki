import { createInlineNip49Codec, isNip49ErrorCode, Nip49Error, type Nip49Codec } from './auth/nip49';
import type { Nip49WorkerRequest, Nip49WorkerResponse } from './nip49WorkerProtocol';

/** The subset of Worker this module drives; kept structural so tests can supply a fake. */
export interface Nip49Worker {
    postMessage(message: Nip49WorkerRequest): void;
    terminate(): void;
    onmessage: ((event: MessageEvent<Nip49WorkerResponse>) => void) | null;
    onerror: ((event: ErrorEvent) => void) | null;
    onmessageerror: ((event: MessageEvent) => void) | null;
}
export type Nip49WorkerFactory = () => Nip49Worker;

function getDefaultNip49WorkerFactory(): Nip49WorkerFactory | null {
    if (typeof Worker === 'undefined') return null;
    return () => new Worker(new URL('./nip49Worker.ts', import.meta.url), { type: 'module' });
}

/** Thrown when the worker cannot run, so the caller falls back to the inline codec. */
class Nip49WorkerUnavailableError extends Error { }

function runInWorker(factory: Nip49WorkerFactory, request: Nip49WorkerRequest): Promise<Nip49WorkerResponse> {
    return new Promise((resolve, reject) => {
        let worker: Nip49Worker;
        try {
            worker = factory();
        } catch {
            reject(new Nip49WorkerUnavailableError());
            return;
        }

        let settled = false;
        const settle = (finish: () => void) => {
            if (settled) return;
            settled = true;
            worker.onmessage = null;
            worker.onerror = null;
            worker.onmessageerror = null;
            worker.terminate();
            finish();
        };

        worker.onmessage = (event) => settle(() => resolve(event.data));
        worker.onerror = (event) => {
            event.preventDefault?.();
            settle(() => reject(new Nip49WorkerUnavailableError()));
        };
        worker.onmessageerror = () => settle(() => reject(new Nip49WorkerUnavailableError()));
        try {
            worker.postMessage(request);
        } catch {
            settle(() => reject(new Nip49WorkerUnavailableError()));
        }
    });
}

/**
 * eHagaki's NIP-49 codec: runs scrypt in a worker, and on the calling thread
 * where a worker cannot be created or loaded.
 */
export function createAppNip49Codec(
    workerFactory: Nip49WorkerFactory | null = getDefaultNip49WorkerFactory(),
): Nip49Codec {
    const inline = createInlineNip49Codec();

    async function run<T>(
        request: Nip49WorkerRequest,
        read: (response: Nip49WorkerResponse) => T | undefined,
        fallback: () => Promise<T>,
    ): Promise<T> {
        if (!workerFactory) return fallback();
        let response: Nip49WorkerResponse;
        try {
            response = await runInWorker(workerFactory, request);
        } catch (error) {
            if (error instanceof Nip49WorkerUnavailableError) return fallback();
            throw new Nip49Error('codec-failed');
        }
        if (response?.type === 'error') {
            throw new Nip49Error(isNip49ErrorCode(response.code) ? response.code : 'codec-failed');
        }
        const result = read(response);
        if (result === undefined) throw new Nip49Error('codec-failed');
        return result;
    }

    return {
        encrypt: (secretKey, password, options) => run(
            { type: 'encrypt', secretKey, password, options },
            (response) => response?.type === 'encrypted' ? response.ncryptsec : undefined,
            () => inline.encrypt(secretKey, password, options),
        ),
        decrypt: (ncryptsec, password) => run(
            { type: 'decrypt', ncryptsec, password },
            (response) => response?.type === 'decrypted' ? response.secretKey : undefined,
            () => inline.decrypt(ncryptsec, password),
        ),
    };
}
