import { describe, expect, it, vi } from 'vitest';
import type { BunkerSigner } from 'nostr-tools/nip46';
import { createLiveIdentityAuthChallenge, sendSessionConnectRequest } from '@ehagaki/nostr-login-core/nip46/identity';

describe('NIP-46 client metadata', () => {
    it('sends the metadata the caller passes in the connect request', async () => {
        const sendRequest = vi.fn().mockResolvedValue('ack');
        const signer = { sendRequest } as unknown as BunkerSigner;
        const clientMetadata = { name: 'Another Client', url: 'https://client.example/' };

        await sendSessionConnectRequest(
            signer,
            createLiveIdentityAuthChallenge(),
            'a'.repeat(64),
            clientMetadata,
            'get_public_key,sign_event:1',
        );

        expect(sendRequest).toHaveBeenCalledWith('connect', [
            'a'.repeat(64),
            '',
            'get_public_key,sign_event:1',
            JSON.stringify(clientMetadata),
        ]);
    });
});
