import { describe, expect, it, vi } from 'vitest';
import { generateSecretKey } from 'nostr-tools';

const nip49 = vi.hoisted(() => ({ decryptError: new Error('invalid tag') as Error }));

vi.mock('nostr-tools/nip49', async (importOriginal) => {
    const actual = await importOriginal<typeof import('nostr-tools/nip49')>();
    return {
        ...actual,
        decrypt: () => {
            throw nip49.decryptError;
        },
    };
});

import { encrypt } from 'nostr-tools/nip49';
import { createInlineNip49Codec } from '@ehagaki/nostr-login-core/nip49';

describe('createInlineNip49Codec errors', () => {
    const ncryptsec = () => encrypt(generateSecretKey(), 'password', 4, 0x00);

    it('reports a failed tag check as a wrong password', async () => {
        nip49.decryptError = new Error('invalid tag');
        await expect(createInlineNip49Codec().decrypt(ncryptsec(), 'password'))
            .rejects.toMatchObject({ code: 'wrong-password' });
    });

    it('reports scrypt running out of memory as a codec failure, not a wrong password', async () => {
        nip49.decryptError = new RangeError('Array buffer allocation failed');
        await expect(createInlineNip49Codec().decrypt(ncryptsec(), 'password'))
            .rejects.toMatchObject({ code: 'codec-failed' });
    });
});
