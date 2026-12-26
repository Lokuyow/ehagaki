import { describe, expect, it, vi } from 'vitest';
import { generateSecretKey, getPublicKey } from 'nostr-tools';
import {
    createPasskeyUnlock,
    parsePasskeyUnlockRecord,
    serializePasskeyUnlockRecord,
    type PasskeyUnlockEnvironment,
} from 'keytten-core/passkeyUnlock';

type PrfMode = 'on-create' | 'on-get' | 'disabled' | 'missing';

/** A fake authenticator whose PRF output is HMAC-SHA-256(secret, salt), like hmac-secret. */
function createAuthenticator(mode: PrfMode = 'on-create', secret = crypto.getRandomValues(new Uint8Array(32))) {
    const rawId = crypto.getRandomValues(new Uint8Array(16)).buffer;

    async function prf(input: AuthenticationExtensionsClientInputs | undefined) {
        const first = (input as { prf?: { eval?: { first?: BufferSource } } } | undefined)?.prf?.eval?.first;
        if (!first) return undefined;
        const key = await crypto.subtle.importKey('raw', secret, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
        return crypto.subtle.sign('HMAC', key, first);
    }

    const credentials = {
        create: vi.fn(async (options?: CredentialCreationOptions) => {
            const output = mode === 'on-create' ? await prf(options?.publicKey?.extensions) : undefined;
            return {
                rawId,
                getClientExtensionResults: () => ({
                    prf: mode === 'disabled' ? { enabled: false }
                        : mode === 'missing' ? undefined
                        : { enabled: true, ...(output ? { results: { first: output } } : {}) },
                }),
            } as unknown as Credential;
        }),
        get: vi.fn(async (options?: CredentialRequestOptions) => {
            const output = mode === 'on-create' || mode === 'on-get' ? await prf(options?.publicKey?.extensions) : undefined;
            return {
                rawId,
                getClientExtensionResults: () => ({ prf: output ? { results: { first: output } } : {} }),
            } as unknown as Credential;
        }),
    };
    return { credentials, secret };
}

function createEnv(credentials: PasskeyUnlockEnvironment['credentials'], overrides: Partial<PasskeyUnlockEnvironment> = {}) {
    const signalUnknownCredential = vi.fn(async () => undefined);
    const env: PasskeyUnlockEnvironment = {
        credentials,
        crypto,
        publicKeyCredential: { signalUnknownCredential },
        isSecureContext: true,
        rpId: 'example.test',
        rpName: 'eHagaki',
        hkdfInfo: 'test passkey unlock v1',
        ...overrides,
    };
    return { env, signalUnknownCredential };
}

function createAccount() {
    const secretKey = generateSecretKey();
    return { secretKey, pubkeyHex: getPublicKey(secretKey) };
}

describe('createPasskeyUnlock', () => {
    it('wraps the key with the PRF output and unwraps it with the same passkey', async () => {
        const account = createAccount();
        const { credentials } = createAuthenticator('on-create');
        const passkey = createPasskeyUnlock(createEnv(credentials).env);

        const registered = await passkey.register({
            pubkeyHex: account.pubkeyHex,
            userName: 'npub1example',
            displayName: 'Alice',
            secretKey: account.secretKey,
        });
        expect(registered.ok).toBe(true);
        if (!registered.ok) return;

        const createOptions = credentials.create.mock.calls[0][0]!.publicKey!;
        expect(createOptions.rp).toEqual({ id: 'example.test', name: 'eHagaki' });
        expect(createOptions.authenticatorSelection?.userVerification).toBe('required');
        expect(createOptions.user.name).toBe('npub1example');
        // The record never holds the key itself.
        const serialized = serializePasskeyUnlockRecord(registered.record);
        expect(serialized).not.toContain(Buffer.from(account.secretKey).toString('hex'));
        expect(parsePasskeyUnlockRecord(serialized)).toEqual(registered.record);

        const unlocked = await passkey.unlock(registered.record, account.pubkeyHex);
        expect(unlocked.ok && Array.from(unlocked.secretKey)).toEqual(Array.from(account.secretKey));
        expect(credentials.get.mock.calls.at(-1)![0]!.publicKey!.userVerification).toBe('required');
    });

    it('asks for the PRF output with get when create does not return it', async () => {
        const account = createAccount();
        const { credentials } = createAuthenticator('on-get');
        const passkey = createPasskeyUnlock(createEnv(credentials).env);

        const registered = await passkey.register({ ...account, userName: 'npub1', displayName: 'npub1' });
        expect(registered.ok).toBe(true);
        expect(credentials.get).toHaveBeenCalledTimes(1);
        if (!registered.ok) return;
        const unlocked = await passkey.unlock(registered.record, account.pubkeyHex);
        expect(unlocked.ok).toBe(true);
    });

    it('uses the PRF output of create without asking again with get', async () => {
        // A passkey just created may not be found by get yet on Android.
        const account = createAccount();
        const { credentials } = createAuthenticator('on-create');
        const passkey = createPasskeyUnlock(createEnv(credentials).env);
        const registered = await passkey.register({ ...account, userName: 'npub1', displayName: 'npub1' });
        expect(registered.ok).toBe(true);
        expect(credentials.get).not.toHaveBeenCalled();
    });

    it('reports a get that cannot find the new passkey', async () => {
        const account = createAccount();
        const { credentials } = createAuthenticator('on-get');
        credentials.get.mockRejectedValueOnce(new DOMException('no credentials', 'NotAllowedError'));
        const { env, signalUnknownCredential } = createEnv(credentials);
        await expect(createPasskeyUnlock(env).register({ ...account, userName: 'npub1', displayName: 'npub1' }))
            .resolves.toEqual({ ok: false, error: 'passkey_cancelled', detail: 'get:NotAllowedError' });
        expect(signalUnknownCredential).toHaveBeenCalled();
    });

    it.each([0, 16, 64])('protects no new key with a PRF output of %i bytes', async (length) => {
        const account = createAccount();
        const short = { getClientExtensionResults: () => ({ prf: { enabled: true, results: { first: new ArrayBuffer(length) } } }) };
        const { credentials } = createAuthenticator('on-get');
        const created = await credentials.create();
        credentials.create.mockResolvedValue({ ...created, ...short } as unknown as Credential);
        const { env, signalUnknownCredential } = createEnv(credentials);
        const register = () => createPasskeyUnlock(env).register({ ...account, userName: 'npub1', displayName: 'npub1' });

        // As when create gave none: get may still answer.
        await expect(register()).resolves.toMatchObject({ ok: true });
        expect(credentials.get).toHaveBeenCalledOnce();

        credentials.get.mockResolvedValue(short as unknown as Credential);
        await expect(register()).resolves.toEqual({ ok: false, error: 'passkey_prf_unavailable', detail: 'get:prf-missing' });
        expect(signalUnknownCredential).toHaveBeenCalledOnce();
    });

    it('refuses a passkey without PRF and tells the passkey manager to drop it', async () => {
        const account = createAccount();
        for (const mode of ['disabled', 'missing'] as const) {
            const { credentials } = createAuthenticator(mode);
            const { env, signalUnknownCredential } = createEnv(credentials);
            const result = await createPasskeyUnlock(env).register({ ...account, userName: 'npub1', displayName: 'npub1' });
            expect(result).toEqual({
                ok: false,
                error: 'passkey_prf_unavailable',
                detail: mode === 'disabled' ? 'create:prf-disabled' : 'get:prf-missing',
            });
            expect(signalUnknownCredential).toHaveBeenCalledWith(expect.objectContaining({ rpId: 'example.test' }));
        }
    });

    it('reports a cancelled prompt', async () => {
        const account = createAccount();
        const credentials = {
            create: vi.fn(async () => { throw new DOMException('cancelled', 'NotAllowedError'); }),
            get: vi.fn(),
        };
        const result = await createPasskeyUnlock(createEnv(credentials).env)
            .register({ ...account, userName: 'npub1', displayName: 'npub1' });
        expect(result).toEqual({ ok: false, error: 'passkey_cancelled', detail: 'create:NotAllowedError' });
    });

    it('names the step and the error of a failed WebAuthn call, and nothing else', async () => {
        const account = createAccount();
        const credentials = {
            create: vi.fn(async () => { throw new DOMException('provider said no', 'NotReadableError'); }),
            get: vi.fn(),
        };
        await expect(createPasskeyUnlock(createEnv(credentials).env)
            .register({ ...account, userName: 'npub1', displayName: 'npub1' }))
            .resolves.toEqual({ ok: false, error: 'passkey_failed', detail: 'create:NotReadableError' });

        const odd = {
            create: vi.fn(async () => { throw Object.assign(new Error('x'), { name: 'npub1 secret!' }); }),
            get: vi.fn(),
        };
        await expect(createPasskeyUnlock(createEnv(odd).env)
            .register({ ...account, userName: 'npub1', displayName: 'npub1' }))
            .resolves.toMatchObject({ detail: 'create:Error' });
    });

    it('fails to unwrap with another passkey or for another account', async () => {
        const account = createAccount();
        const { credentials } = createAuthenticator('on-create');
        const registered = await createPasskeyUnlock(createEnv(credentials).env)
            .register({ ...account, userName: 'npub1', displayName: 'npub1' });
        if (!registered.ok) throw new Error('registration failed');

        const other = createAuthenticator('on-create');
        await expect(createPasskeyUnlock(createEnv(other.credentials).env).unlock(registered.record, account.pubkeyHex))
            .resolves.toEqual({ ok: false, error: 'passkey_failed', detail: 'unwrap:prf-changed' });
        await expect(createPasskeyUnlock(createEnv(credentials).env).unlock(registered.record, createAccount().pubkeyHex))
            .resolves.toEqual({ ok: false, error: 'passkey_failed', detail: 'unwrap:prf-changed' });
    });

    it('says so when the passkey no longer gives a whole PRF output', async () => {
        const account = createAccount();
        const { credentials } = createAuthenticator('on-create');
        const passkey = createPasskeyUnlock(createEnv(credentials).env);
        const registered = await passkey.register({ ...account, userName: 'npub1', displayName: 'npub1' });
        if (!registered.ok) throw new Error('registration failed');
        for (const length of [0, 16, 64]) {
            credentials.get.mockResolvedValueOnce({
                getClientExtensionResults: () => ({ prf: { results: { first: new ArrayBuffer(length) } } }),
            } as unknown as Credential);
            await expect(passkey.unlock(registered.record, account.pubkeyHex))
                .resolves.toEqual({ ok: false, error: 'passkey_prf_unavailable', detail: 'get:prf-length' });
        }
        await expect(passkey.unlock(registered.record, account.pubkeyHex)).resolves.toMatchObject({ ok: true });
    });

    it('leaves the browser\'s own PRF output as it was', async () => {
        const account = createAccount();
        const first = crypto.getRandomValues(new Uint8Array(32)).buffer;
        const before = Array.from(new Uint8Array(first));
        const answer = { rawId: new ArrayBuffer(16), getClientExtensionResults: () => ({ prf: { enabled: true, results: { first } } }) };
        const credentials = {
            create: vi.fn(async () => answer as unknown as Credential),
            get: vi.fn(async () => answer as unknown as Credential),
        };
        const passkey = createPasskeyUnlock(createEnv(credentials).env);
        const registered = await passkey.register({ ...account, userName: 'npub1', displayName: 'npub1' });
        if (!registered.ok) throw new Error('registration failed');
        const unlocked = await passkey.unlock(registered.record, account.pubkeyHex);
        expect(unlocked.ok && Array.from(unlocked.secretKey)).toEqual(Array.from(account.secretKey));
        expect(Array.from(new Uint8Array(first))).toEqual(before);
    });

    it('fails to unwrap a record wrapped under another HKDF info', async () => {
        const account = createAccount();
        const { credentials } = createAuthenticator('on-create');
        const registered = await createPasskeyUnlock(createEnv(credentials, { hkdfInfo: 'one passkey unlock v1' }).env)
            .register({ ...account, userName: 'npub1', displayName: 'npub1' });
        if (!registered.ok) throw new Error('registration failed');

        await expect(createPasskeyUnlock(createEnv(credentials, { hkdfInfo: 'other passkey unlock v1' }).env)
            .unlock(registered.record, account.pubkeyHex))
            .resolves.toEqual({ ok: false, error: 'passkey_failed', detail: 'unwrap:prf-changed' });
        const unlocked = await createPasskeyUnlock(createEnv(credentials, { hkdfInfo: 'one passkey unlock v1' }).env)
            .unlock(registered.record, account.pubkeyHex);
        expect(unlocked.ok && Array.from(unlocked.secretKey)).toEqual(Array.from(account.secretKey));
    });

    it.each([undefined, '', '  '])('refuses an HKDF info of %j, so no client falls back to another client\'s', (hkdfInfo) => {
        const { credentials } = createAuthenticator();
        const { env } = createEnv(credentials);
        expect(() => createPasskeyUnlock({ ...env, hkdfInfo } as PasskeyUnlockEnvironment)).toThrow(TypeError);
    });

    it('is unsupported outside a secure context or when the browser says PRF is unavailable', async () => {
        const { credentials } = createAuthenticator();
        await expect(createPasskeyUnlock(createEnv(credentials, { isSecureContext: false }).env).isSupported())
            .resolves.toBe(false);
        await expect(createPasskeyUnlock(createEnv(credentials, {
            publicKeyCredential: { getClientCapabilities: async () => ({ 'extension:prf': false }) },
        }).env).isSupported()).resolves.toBe(false);
        await expect(createPasskeyUnlock(createEnv(credentials, {
            publicKeyCredential: { getClientCapabilities: async () => ({ 'extension:prf': true }) },
        }).env).isSupported()).resolves.toBe(true);
        // Without getClientCapabilities the answer is only known after trying.
        await expect(createPasskeyUnlock(createEnv(credentials).env).isSupported()).resolves.toBe(true);
    });
});

describe('parsePasskeyUnlockRecord', () => {
    it('rejects missing, malformed and other-version records', () => {
        expect(parsePasskeyUnlockRecord(null)).toBeNull();
        expect(parsePasskeyUnlockRecord('not json')).toBeNull();
        expect(parsePasskeyUnlockRecord(JSON.stringify({ version: 2 }))).toBeNull();
        expect(parsePasskeyUnlockRecord(JSON.stringify({
            version: 1, credentialId: 'abc', prfSalt: 'short', iv: 'AAAAAAAAAAAAAAAA', ciphertext: 'abc',
        }))).toBeNull();
    });
});
