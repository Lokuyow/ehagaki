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

    it('passes the cost limit to the worker and to the calling-thread fallback', async () => {
        const secretKey = generateSecretKey();
        const ncryptsec = encrypt(secretKey, 'password', 4, 0x00);
        const worker = createFakeWorker(reply({ type: 'decrypted', secretKey }));

        await createAppNip49Codec(() => worker).decrypt(ncryptsec, 'password', { maxLogN: 20 });
        expect(worker.postMessage).toHaveBeenCalledWith(expect.objectContaining({ type: 'decrypt', options: { maxLogN: 20 } }));
        await expect(createAppNip49Codec(null).decrypt(ncryptsec, 'password', { maxLogN: 3 }))
            .rejects.toMatchObject({ code: 'cost-too-high' });
    });

    it('refuses a bad cost limit with the same TypeError with or without the worker', async () => {
        const ncryptsec = encrypt(generateSecretKey(), 'password', 4, 0x00);
        const worker = createFakeWorker(reply({ type: 'error', code: 'codec-failed' }));

        await expect(createAppNip49Codec(() => worker).decrypt(ncryptsec, 'password', { maxLogN: Number.NaN }))
            .rejects.toThrow(TypeError);
        expect(worker.postMessage).not.toHaveBeenCalled();
        await expect(createAppNip49Codec(null).decrypt(ncryptsec, 'password', { maxLogN: Number.NaN }))
            .rejects.toThrow(TypeError);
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

    it('does not run scrypt again on the calling thread once the worker has started', async () => {
        const secretKey = generateSecretKey();
        const ncryptsec = encrypt(secretKey, 'password', 4, 0x00);
        const crashing = createFakeWorker((worker) => {
            worker.onmessage?.({ data: { type: 'started' } } as MessageEvent<Nip49WorkerResponse>);
            worker.onerror?.({ preventDefault: vi.fn() } as never);
        });

        await expect(createAppNip49Codec(() => crashing).decrypt(ncryptsec, 'password'))
            .rejects.toMatchObject({ code: 'codec-failed' });
        expect(crashing.terminate).toHaveBeenCalled();

        const working = createFakeWorker((worker) => {
            worker.onmessage?.({ data: { type: 'started' } } as MessageEvent<Nip49WorkerResponse>);
            worker.onmessage?.({ data: { type: 'decrypted', secretKey } } as MessageEvent<Nip49WorkerResponse>);
        });
        await expect(createAppNip49Codec(() => working).decrypt(ncryptsec, 'password')).resolves.toBe(secretKey);
    });

    it('runs on the calling thread when the worker does not start in time', async () => {
        vi.useFakeTimers();
        try {
            const secretKey = generateSecretKey();
            const ncryptsec = encrypt(secretKey, 'password', 4, 0x00);
            const silent = createFakeWorker(() => undefined);
            const result = createAppNip49Codec(() => silent, 1000).decrypt(ncryptsec, 'password');
            await vi.advanceTimersByTimeAsync(1000);
            vi.useRealTimers();
            await expect(result).resolves.toEqual(secretKey);
            expect(silent.terminate).toHaveBeenCalled();
        } finally {
            vi.useRealTimers();
        }
    });

    it('treats an unexpected worker reply as a codec failure', async () => {
        const worker = createFakeWorker(reply({ type: 'decrypted', secretKey: new Uint8Array(32) }));

        await expect(createAppNip49Codec(() => worker).encrypt(generateSecretKey(), 'password', OPTIONS))
            .rejects.toMatchObject({ code: 'codec-failed' });
    });
});
