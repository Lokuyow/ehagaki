import { describe, expect, it, vi } from 'vitest';
import type { BunkerSigner } from 'nostr-tools/nip46';
import { Nip46Service } from '@ehagaki/nostr-login-core/nip46Service';
import { Nip46Error, NIP46_ERROR_MESSAGES } from '@ehagaki/nostr-login-core/nip46ErrorMessages';
import { withTimeout } from '@ehagaki/nostr-login-core/nip46/logging';
import { Nip46SignerAdapter } from '@ehagaki/nostr-login-core/nip46/signerAdapter';
import { TEST_STORAGE_KEYS } from './support';

describe('Nip46Error', () => {
    it('is an Error with a code and the message it is given', () => {
        const cause = new Error('inner');
        const error = new Nip46Error('timeout', 'Timed out', { cause });

        expect(error).toBeInstanceOf(Error);
        expect(error.name).toBe('Nip46Error');
        expect(error.code).toBe('timeout');
        expect(error.message).toBe('Timed out');
        expect(error.cause).toBe(cause);
    });

    it('startNostrConnect without a usable relay fails with nostrconnect_relay_required', async () => {
        const service = new Nip46Service({
            storageKeys: TEST_STORAGE_KEYS,
            clientMetadata: { name: 'Test', url: 'https://client.example/' },
        });

        await expect(service.startNostrConnect(['https://not-a-relay.example/'])).rejects.toMatchObject({
            code: 'nostrconnect_relay_required',
            message: NIP46_ERROR_MESSAGES.nostrConnectRelayRequired,
        });
    });

    it('a request on a retired signer adapter fails with signer_closed', async () => {
        const adapter = new Nip46SignerAdapter({ getPublicKey: vi.fn() } as unknown as BunkerSigner, 'a'.repeat(64));
        await adapter.retire();

        await expect(adapter.signEvent({ kind: 1, content: '', tags: [], created_at: 0 })).rejects.toMatchObject({
            code: 'signer_closed',
            message: NIP46_ERROR_MESSAGES.signerClosed,
        });
    });

    it('a request that takes too long fails with timeout and the given message', async () => {
        vi.useFakeTimers();
        try {
            const result = withTimeout(new Promise<never>(() => { }), 10, 'Timed out waiting for x');
            const failure = expect(result).rejects.toMatchObject({ code: 'timeout', message: 'Timed out waiting for x' });
            await vi.advanceTimersByTimeAsync(10);
            await failure;
        } finally {
            vi.useRealTimers();
        }
    });
});
