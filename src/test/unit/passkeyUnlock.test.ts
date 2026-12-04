import { describe, expect, it, vi } from 'vitest';
import { generateSecretKey, getPublicKey } from 'nostr-tools';
import {
    createPasskeyUnlock,
    parsePasskeyUnlockRecord,
    serializePasskeyUnlockRecord,
    type PasskeyUnlockEnvironment,
} from '../../lib/auth/passkeyUnlock';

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

    it('reads the PRF output back with get and refuses a passkey that answers differently', async () => {
        const account = createAccount();
        const { credentials } = createAuthenticator('on-create');
        const passkey = createPasskeyUnlock(createEnv(credentials).env);
        const registered = await passkey.register({ ...account, userName: 'npub1', displayName: 'npub1' });
        expect(registered.ok).toBe(true);
        expect(credentials.get).toHaveBeenCalledTimes(1);

        // Some passkey managers answer create and get with different outputs:
        // a key wrapped at create could then never be unwrapped.
        const inconsistent = createAuthenticator('on-create');
        const realGet = inconsistent.credentials.get;
        inconsistent.credentials.get = vi.fn(async (options?: CredentialRequestOptions) => {
            const salt = new Uint8Array(32).fill(7);
            return realGet({
                ...options,
                publicKey: { ...options!.publicKey!, extensions: { prf: { eval: { first: salt } } } as never },
            });
        });
        const { env, signalUnknownCredential } = createEnv(inconsistent.credentials);
        await expect(createPasskeyUnlock(env).register({ ...account, userName: 'npub1', displayName: 'npub1' }))
            .resolves.toEqual({
                ok: false,
                error: 'passkey_prf_unavailable',
                detail: 'get:prf-mismatch:create-had-prf',
            });
        expect(signalUnknownCredential).toHaveBeenCalled();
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
                detail: mode === 'disabled' ? 'create:prf-disabled' : 'get:prf-missing:create-no-prf',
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
