import { describe, expect, it, vi } from 'vitest';
import { generateSecretKey } from 'nostr-tools';
import { encrypt } from 'nostr-tools/nip49';
import {
    createInlineNip49Codec,
    decryptNcryptsec,
    isNcryptsec,
    Nip49Error,
    NIP49_KEY_SECURITY_BYTE_INSECURE,
    readNcryptsecParams,
    type Nip49Codec,
} from '@ehagaki/nostr-login-core/nip49';

// Tests use a small cost; the format is the same at the production cost.
const TEST_LOG_N = 4;

describe('readNcryptsecParams', () => {
    it('reads the cost and key security byte', () => {
        const ncryptsec = encrypt(generateSecretKey(), 'password', 7, 0x01);

        expect(readNcryptsecParams(ncryptsec)).toEqual({ logN: 7, keySecurityByte: 0x01 });
        expect(readNcryptsecParams(`  ${ncryptsec.toUpperCase()} `)).toEqual({ logN: 7, keySecurityByte: 0x01 });
    });

    it('rejects values that are not a well-formed ncryptsec', () => {
        const ncryptsec = encrypt(generateSecretKey(), 'password', TEST_LOG_N, 0x00);
        const lastChar = ncryptsec.at(-1) === 'q' ? 'p' : 'q';

        expect(readNcryptsecParams(`${ncryptsec.slice(0, -1)}${lastChar}`)).toBeNull();
        expect(readNcryptsecParams(ncryptsec.slice(0, -1))).toBeNull();
        expect(readNcryptsecParams(`${ncryptsec.slice(0, 20).toUpperCase()}${ncryptsec.slice(20)}`)).toBeNull();
        expect(readNcryptsecParams('nsec1abc')).toBeNull();
    });
});

describe('isNcryptsec', () => {
    it('matches the ncryptsec prefix only', () => {
        expect(isNcryptsec(' NCRYPTSEC1abc')).toBe(true);
        expect(isNcryptsec('nsec1abc')).toBe(false);
        expect(isNcryptsec(null)).toBe(false);
    });
});

describe('createInlineNip49Codec', () => {
    const codec = createInlineNip49Codec();

    it('round-trips a key', async () => {
        const secretKey = generateSecretKey();
        const ncryptsec = await codec.encrypt(secretKey, 'パスワード', {
            logN: TEST_LOG_N,
            keySecurityByte: NIP49_KEY_SECURITY_BYTE_INSECURE,
        });

        expect(readNcryptsecParams(ncryptsec)).toEqual({ logN: TEST_LOG_N, keySecurityByte: 0x00 });
        expect(await codec.decrypt(ncryptsec, 'パスワード')).toEqual(secretKey);
    });

    it('normalizes the password with NFKC', async () => {
        const secretKey = generateSecretKey();
        const ncryptsec = await codec.encrypt(secretKey, 'ｐａｓｓ', { logN: TEST_LOG_N, keySecurityByte: 0x00 });

        expect(await codec.decrypt(ncryptsec, 'pass')).toEqual(secretKey);
    });

    it('reports a wrong password and a malformed value separately', async () => {
        const ncryptsec = await codec.encrypt(generateSecretKey(), 'right', { logN: TEST_LOG_N, keySecurityByte: 0x00 });

        await expect(codec.decrypt(ncryptsec, 'wrong')).rejects.toMatchObject({ code: 'wrong-password' });
        await expect(codec.decrypt('ncryptsec1broken', 'right')).rejects.toMatchObject({ code: 'invalid-ncryptsec' });
    });
});

describe('decryptNcryptsec', () => {
    it('refuses a cost above the limit without calling the codec', async () => {
        const ncryptsec = encrypt(generateSecretKey(), 'password', TEST_LOG_N, 0x00);
        const codec: Nip49Codec = { encrypt: vi.fn(), decrypt: vi.fn() };

        await expect(decryptNcryptsec(codec, ncryptsec, 'password', TEST_LOG_N - 1))
            .rejects.toMatchObject({ code: 'cost-too-high' });
        await expect(decryptNcryptsec(codec, 'ncryptsec1broken', 'password'))
            .rejects.toMatchObject({ code: 'invalid-ncryptsec' });
        expect(codec.decrypt).not.toHaveBeenCalled();
    });

    it('passes codec errors through and wraps unknown failures', async () => {
        const ncryptsec = encrypt(generateSecretKey(), 'password', TEST_LOG_N, 0x00);
        const wrongPassword: Nip49Codec = {
            encrypt: vi.fn(),
            decrypt: vi.fn().mockRejectedValue(new Nip49Error('wrong-password')),
        };
        const broken: Nip49Codec = { encrypt: vi.fn(), decrypt: vi.fn().mockRejectedValue(new Error('boom')) };

        await expect(decryptNcryptsec(wrongPassword, ncryptsec, 'x')).rejects.toMatchObject({ code: 'wrong-password' });
        await expect(decryptNcryptsec(broken, ncryptsec, 'x')).rejects.toMatchObject({ code: 'codec-failed' });
    });
});
