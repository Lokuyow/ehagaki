import { describe, expect, it, vi } from 'vitest';

// The real key manager: these tests follow the saved key through storage.
vi.mock('../../lib/keyManager.svelte', async () => vi.importActual('../../lib/keyManager.svelte'));
import { generateSecretKey, getPublicKey, nip19 } from 'nostr-tools';
import './authServiceModuleMocks';

import { AuthService } from '../../lib/authService';
import { AccountManager } from '../../lib/accountManager';
import { KeyManager } from '../../lib/keyManager.svelte';
import { createInlineNip49Codec, type Nip49Codec } from '../../lib/auth/nip49';
import type { PasskeyUnlock, PasskeyUnlockRecord } from '../../lib/auth/passkeyUnlock';
import { getNsecStorageKey, getPasskeyUnlockStorageKey } from '../../lib/authStorageKeys';
import { createMockDependencies } from './authServiceTestUtils';
import { expectConsoleCallsNotToContain } from '../logAssertions';

const TEST_LOG_N = 4;
const PASSWORD = 'correct horse';

function createAccount() {
    const secretKey = generateSecretKey();
    return { nsec: nip19.nsecEncode(secretKey), pubkey: getPublicKey(secretKey) };
}

function createTestCodec(): Nip49Codec {
    const inline = createInlineNip49Codec();
    return {
        encrypt: (secretKey, password, options) => inline.encrypt(secretKey, password, { ...options, logN: TEST_LOG_N }),
        decrypt: (ncryptsec, password) => inline.decrypt(ncryptsec, password),
    };
}

/** Passkeys that live on this device: each credential remembers the key it wrapped. */
function createFakePasskeys() {
    const vault = new Map<string, Uint8Array>();
    let count = 0;
    const passkeys = {
        isSupported: vi.fn(async () => true),
        register: vi.fn(async ({ secretKey }: { secretKey: Uint8Array }) => {
            count += 1;
            const credentialId = `cred${String(count).padStart(4, '0')}`;
            vault.set(credentialId, secretKey.slice());
            const record: PasskeyUnlockRecord = {
                version: 1,
                credentialId,
                prfSalt: 'A'.repeat(43),
                iv: 'A'.repeat(16),
                ciphertext: 'AAAA',
            };
            return { ok: true as const, record };
        }),
        unlock: vi.fn(async (record: PasskeyUnlockRecord) => {
            const secretKey = vault.get(record.credentialId);
            return secretKey
                ? { ok: true as const, secretKey: secretKey.slice() }
                : { ok: false as const, error: 'passkey_failed' as const };
        }),
        forget: vi.fn((record: PasskeyUnlockRecord) => {
            vault.delete(record.credentialId);
        }),
    } satisfies PasskeyUnlock;
    return passkeys;
}

function createTab(
    localStorage = createMockDependencies().localStorage!,
    passkeys: PasskeyUnlock | null = createFakePasskeys(),
) {
    const deps = createMockDependencies();
    const secretKeyStore = { value: null as string | null, set(value: string | null) { this.value = value; } };
    const keyManager = new KeyManager({ localStorage, secretKeyStore });
    const service = new AuthService({
        ...deps,
        localStorage,
        keyManager: keyManager as never,
        nip49Codec: createTestCodec(),
        passkeyUnlock: passkeys ?? undefined,
    });
    service.setAccountManager(new AccountManager({ localStorage, console: deps.console }));
    return { deps, localStorage, secretKeyStore, keyManager, service };
}

const consoleSpies = (console: Console) => [console.log, console.error, console.warn] as never[];

describe('AuthService: passkey unlock', () => {
    it('adds a passkey only to an encrypted key, after checking the current password', async () => {
        const passkeys = createFakePasskeys();
        const tab = createTab(undefined, passkeys);
        const plain = createAccount();
        const account = createAccount();
        await tab.service.authenticateWithNsec(plain.nsec);
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });

        await expect(tab.service.enablePasskeyUnlock(plain.pubkey, { currentPassword: PASSWORD }))
            .resolves.toEqual({ success: false, error: 'not_encrypted' });
        await expect(tab.service.enablePasskeyUnlock(account.pubkey, { currentPassword: 'wrong password' }))
            .resolves.toEqual({ success: false, error: 'wrong_password' });
        expect(passkeys.register).not.toHaveBeenCalled();
        expect(tab.service.hasPasskeyUnlock(account.pubkey)).toBe(false);

        await expect(tab.service.enablePasskeyUnlock(account.pubkey, { currentPassword: PASSWORD, displayName: 'Alice' }))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(passkeys.register).toHaveBeenCalledWith(expect.objectContaining({
            pubkeyHex: account.pubkey,
            userName: nip19.npubEncode(account.pubkey),
            displayName: 'Alice',
        }));
        expect(tab.service.hasPasskeyUnlock(account.pubkey)).toBe(true);
        // The ncryptsec stays, so the password still unlocks the key.
        expect(tab.localStorage.getItem(getNsecStorageKey(account.pubkey))).toMatch(/^ncryptsec1/);
        const record = tab.localStorage.getItem(getPasskeyUnlockStorageKey(account.pubkey))!;
        expect(record).not.toContain(account.nsec);
        expectConsoleCallsNotToContain(consoleSpies(tab.deps.console!), [account.nsec, PASSWORD]);
    });

    it('unlocks with the passkey after a reload and then restores the account', async () => {
        const passkeys = createFakePasskeys();
        const first = createTab(undefined, passkeys);
        const account = createAccount();
        await first.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
        await first.service.enablePasskeyUnlock(account.pubkey, { currentPassword: PASSWORD });

        const tab = createTab(first.localStorage, passkeys);
        await tab.service.initializeAuth();
        expect(tab.service.hasPasskeyUnlock(account.pubkey)).toBe(true);
        await expect(tab.service.isPasskeyUnlockSupported()).resolves.toBe(true);

        await expect(tab.service.unlockAccountWithPasskey(account.pubkey))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(tab.deps.setNsecAuth).not.toHaveBeenCalled();
        expect(tab.keyManager.getUnlockedKey(account.pubkey)).toBe(account.nsec);

        await expect(tab.service.restoreAccount(account.pubkey, 'nsec'))
            .resolves.toEqual({ hasAuth: true, pubkeyHex: account.pubkey });
        expect(tab.secretKeyStore.value).toBe(account.nsec);
    });

    it('refuses a passkey that unwraps another account\'s key', async () => {
        const passkeys = createFakePasskeys();
        const tab = createTab(undefined, passkeys);
        const account = createAccount();
        const other = createAccount();
        await tab.service.authenticateWithNsec(other.nsec, { storage: 'encrypted', password: PASSWORD });
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
        await tab.service.enablePasskeyUnlock(other.pubkey, { currentPassword: PASSWORD });
        tab.localStorage.setItem(
            getPasskeyUnlockStorageKey(account.pubkey),
            tab.localStorage.getItem(getPasskeyUnlockStorageKey(other.pubkey))!,
        );

        await expect(tab.service.unlockAccountWithPasskey(account.pubkey))
            .resolves.toEqual({ success: false, error: 'identity_mismatch' });
    });

    it('keeps the passkey when the password changes and drops it when the key is no longer encrypted', async () => {
        const passkeys = createFakePasskeys();
        const tab = createTab(undefined, passkeys);
        const account = createAccount();
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
        await tab.service.enablePasskeyUnlock(account.pubkey, { currentPassword: PASSWORD });

        await tab.service.changeSecretKeyStorage(account.pubkey, {
            storage: 'encrypted', password: 'new password', currentPassword: PASSWORD,
        });
        expect(tab.service.hasPasskeyUnlock(account.pubkey)).toBe(true);

        await tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'plain', currentPassword: 'new password' });
        expect(tab.localStorage.getItem(getPasskeyUnlockStorageKey(account.pubkey))).toBeNull();
        expect(passkeys.forget).toHaveBeenCalledTimes(1);
    });

    it('stops unlocking with the passkey on request and when the account logs out', async () => {
        const passkeys = createFakePasskeys();
        const tab = createTab(undefined, passkeys);
        const account = createAccount();
        const other = createAccount();
        await tab.service.authenticateWithNsec(other.nsec);
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
        await tab.service.enablePasskeyUnlock(account.pubkey, { currentPassword: PASSWORD });

        expect(tab.service.disablePasskeyUnlock(account.pubkey)).toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(tab.service.hasPasskeyUnlock(account.pubkey)).toBe(false);
        await expect(tab.service.unlockAccountWithPasskey(account.pubkey))
            .resolves.toEqual({ success: false, error: 'passkey_not_registered' });

        await tab.service.enablePasskeyUnlock(account.pubkey, { currentPassword: PASSWORD });
        await tab.service.logoutAccount(account.pubkey);
        expect(tab.localStorage.getItem(getPasskeyUnlockStorageKey(account.pubkey))).toBeNull();
    });

    it('offers nothing without a passkey adapter', async () => {
        const tab = createTab(undefined, null);
        const account = createAccount();
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });

        await expect(tab.service.isPasskeyUnlockSupported()).resolves.toBe(false);
        expect(tab.service.hasPasskeyUnlock(account.pubkey)).toBe(false);
        await expect(tab.service.enablePasskeyUnlock(account.pubkey, { currentPassword: PASSWORD }))
            .resolves.toEqual({ success: false, error: 'passkey_unsupported' });
    });
});
