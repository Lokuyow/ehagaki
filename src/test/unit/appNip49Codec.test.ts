import { describe, expect, it, vi } from 'vitest';
import { generateSecretKey } from 'nostr-tools';
import { encrypt } from 'nostr-tools/nip49';
import { createAppNip49Codec, type Nip49Worker } from '../../lib/appNip49Codec';
import type { Nip49WorkerResponse } from '../../lib/nip49WorkerProtocol';

const OPTIONS = { logN: 4, keySecurityByte: 0x00 } as const;

function createFakeWorker(respond: (worker: Nip49Worker) => void) {
    const worker: Nip49Worker = {
        postMessage: vi.fn(() => queueMicrotask(() => respond(worker))),
        terminate: vi.fn(),
        onmessage: null,
        onerror: null,
        onmessageerror: null,
    };
    return worker;
}

function reply(response: Nip49WorkerResponse) {
    return (worker: Nip49Worker) => worker.onmessage?.({ data: response } as MessageEvent<Nip49WorkerResponse>);
}

describe('createAppNip49Codec', () => {
    it('returns the worker result and terminates the worker', async () => {
        const worker = createFakeWorker(reply({ type: 'encrypted', ncryptsec: 'ncryptsec1fromworker' }));
        const codec = createAppNip49Codec(() => worker);

        await expect(codec.encrypt(generateSecretKey(), 'password', OPTIONS)).resolves.toBe('ncryptsec1fromworker');
        expect(worker.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'encrypt', options: OPTIONS }));
        expect(worker.terminate).toHaveBeenCalled();
    });

    it('passes the worker error code through without falling back', async () => {
        const worker = createFakeWorker(reply({ type: 'error', code: 'wrong-password' }));
        const codec = createAppNip49Codec(() => worker);
        const ncryptsec = encrypt(generateSecretKey(), 'password', 4, 0x00);

        await expect(codec.decrypt(ncryptsec, 'password')).rejects.toMatchObject({ code: 'wrong-password' });
    });

    it('runs on the calling thread where the worker cannot be created or loaded', async () => {
        const secretKey = generateSecretKey();
        const ncryptsec = encrypt(secretKey, 'password', 4, 0x00);
        const failingToLoad = createFakeWorker((worker) => worker.onerror?.({ preventDefault: vi.fn() } as never));

        await expect(createAppNip49Codec(() => { throw new Error('blocked'); }).decrypt(ncryptsec, 'password'))
            .resolves.toEqual(secretKey);
        await expect(createAppNip49Codec(() => failingToLoad).decrypt(ncryptsec, 'password'))
            .resolves.toEqual(secretKey);
        await expect(createAppNip49Codec(null).decrypt(ncryptsec, 'password')).resolves.toEqual(secretKey);
        expect(failingToLoad.terminate).toHaveBeenCalled();
    });

    it('treats an unexpected worker reply as a codec failure', async () => {
        const worker = createFakeWorker(reply({ type: 'decrypted', secretKey: new Uint8Array(32) }));

        await expect(createAppNip49Codec(() => worker).encrypt(generateSecretKey(), 'password', OPTIONS))
            .rejects.toMatchObject({ code: 'codec-failed' });
    });
});
