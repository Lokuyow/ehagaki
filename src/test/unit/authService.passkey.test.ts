import { describe, expect, it, vi } from 'vitest';

// The real key manager: these tests follow the saved key through storage.
vi.mock('../../lib/keyManager.svelte', async () => vi.importActual('../../lib/keyManager.svelte'));
import { generateSecretKey, getPublicKey, nip19 } from 'nostr-tools';
import './authServiceModuleMocks';

import { AuthService } from '../../lib/authService';
import { AccountManager } from '../../lib/accountManager';
import { KeyManager } from '../../lib/keyManager.svelte';
import { createInlineNip49Codec, type Nip49Codec } from 'keytten-core/nip49';
import type { PasskeyUnlock, PasskeyUnlockRecord } from 'keytten-core/passkeyUnlock';
import { createMockDependencies } from './authServiceTestUtils';
import { expectConsoleCallsNotToContain } from '../logAssertions';
import { EHAGAKI_LOGIN_STORAGE_KEYS } from '../../lib/appLoginStorageKeys';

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
    const keyManager = new KeyManager({ storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS, localStorage, secretKeyStore });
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
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toMatch(/^ncryptsec1/);
        const record = tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(account.pubkey))!;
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
            EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(account.pubkey),
            tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(other.pubkey))!,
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
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(account.pubkey))).toBeNull();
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
        const registered = passkeys.register.mock.results.at(-1)!.value as Promise<{ record: PasskeyUnlockRecord }>;
        const { record } = await registered;
        passkeys.forget.mockClear();
        await tab.service.logoutAccount(account.pubkey);
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(account.pubkey))).toBeNull();
        // The passkey manager is told the passkey is no longer used.
        expect(passkeys.forget).toHaveBeenCalledWith(record);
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

describe('AuthService: passkey-only storage', () => {
    it('saves only the passkey record at login and asks for the passkey after a reload', async () => {
        const passkeys = createFakePasskeys();
        const first = createTab(undefined, passkeys);
        const account = createAccount();

        await expect(first.service.authenticateWithNsec(account.nsec, { storage: 'passkey' }))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(passkeys.register).toHaveBeenCalledWith(expect.objectContaining({
            pubkeyHex: account.pubkey,
            userName: nip19.npubEncode(account.pubkey),
        }));
        expect(first.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBeNull();
        expect(first.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(account.pubkey))).not.toContain(account.nsec);
        expect(first.service.getSecretKeyStatus(account.pubkey)).toEqual({ storage: 'passkey', available: true });
        expect(first.service.hasPasskeyUnlock(account.pubkey)).toBe(true);
        expect(first.deps.setNsecAuth).toHaveBeenCalled();

        const tab = createTab(first.localStorage, passkeys);
        await tab.service.initializeAuth();
        expect(tab.deps.setNsecAuth).not.toHaveBeenCalled();
        expect(tab.service.getSecretKeyStatus(account.pubkey)).toEqual({ storage: 'passkey', available: false });
        expect(tab.service.getSecretKeyStorageMode(account.pubkey)).toBe('passkey');

        await expect(tab.service.unlockAccountWithPasskey(account.pubkey))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        await expect(tab.service.restoreAccount(account.pubkey, 'nsec'))
            .resolves.toEqual({ hasAuth: true, pubkeyHex: account.pubkey });
        expect(tab.secretKeyStore.value).toBe(account.nsec);
        expectConsoleCallsNotToContain(consoleSpies(tab.deps.console!), [account.nsec]);
    });

    it('asks for the passkey before exporting a passkey-only key', async () => {
        const passkeys = createFakePasskeys();
        const tab = createTab(undefined, passkeys);
        const account = createAccount();
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'passkey' });

        passkeys.unlock.mockResolvedValueOnce({ ok: false, error: 'passkey_cancelled' } as never);
        await expect(tab.service.exportNcryptsec(account.pubkey, { password: PASSWORD }))
            .resolves.toEqual({ success: false, error: 'passkey_cancelled' });

        const exported = await tab.service.exportNcryptsec(account.pubkey, { password: PASSWORD });
        expect(passkeys.unlock).toHaveBeenCalledTimes(2);
        if (!exported.success) throw new Error(exported.error);
        expect(nip19.nsecEncode(await createTestCodec().decrypt(exported.ncryptsec, PASSWORD))).toBe(account.nsec);
        expect(tab.service.getSecretKeyStatus(account.pubkey)).toEqual({ storage: 'passkey', available: true });
        expectConsoleCallsNotToContain(consoleSpies(tab.deps.console!), [account.nsec, PASSWORD]);
    });

    it('takes the typed nsec instead of the passkey without changing the storage', async () => {
        const passkeys = createFakePasskeys();
        const first = createTab(undefined, passkeys);
        const account = createAccount();
        const other = createAccount();
        await first.service.authenticateWithNsec(account.nsec, { storage: 'passkey' });

        const tab = createTab(first.localStorage, passkeys);
        await tab.service.initializeAuth();
        expect(tab.service.unlockAccountWithSecretKey(account.pubkey, other.nsec))
            .toEqual({ success: false, error: 'identity_mismatch' });
        expect(tab.service.unlockAccountWithSecretKey(account.pubkey, 'nsec1invalid'))
            .toEqual({ success: false, error: 'invalid_secret' });
        expect(tab.service.unlockAccountWithSecretKey(account.pubkey, account.nsec))
            .toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(tab.keyManager.getUnlockedKey(account.pubkey)).toBe(account.nsec);
        expect(tab.service.getSecretKeyStatus(account.pubkey)).toEqual({ storage: 'passkey', available: true });
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(account.pubkey))).not.toBeNull();
    });

    it('saves nothing when the passkey cannot be created', async () => {
        const passkeys = createFakePasskeys();
        passkeys.register.mockResolvedValueOnce({ ok: false, error: 'passkey_prf_unavailable' } as never);
        const tab = createTab(undefined, passkeys);
        const account = createAccount();

        await expect(tab.service.authenticateWithNsec(account.nsec, { storage: 'passkey' }))
            .resolves.toEqual({ success: false, error: 'passkey_create_prf_unavailable' });
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBeNull();
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(account.pubkey))).toBeNull();
        expect(tab.service.getSecretKeyStatus(account.pubkey)).toBeNull();
        expect(tab.deps.setNsecAuth).not.toHaveBeenCalled();
    });

    it('replaces the passkey of an earlier login and forgets the old one', async () => {
        const passkeys = createFakePasskeys();
        const tab = createTab(undefined, passkeys);
        const account = createAccount();
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
        await tab.service.enablePasskeyUnlock(account.pubkey, { currentPassword: PASSWORD });
        const previous = JSON.parse(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(account.pubkey))!);

        await tab.service.authenticateWithNsec(account.nsec, { storage: 'passkey' });
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBeNull();
        expect(passkeys.forget).toHaveBeenCalledWith(expect.objectContaining({ credentialId: previous.credentialId }));
        expect(tab.service.getSecretKeyStorageMode(account.pubkey)).toBe('passkey');
    });

    it('moves between passkey-only and the other storages, asking for the passkey or password', async () => {
        const passkeys = createFakePasskeys();
        const tab = createTab(undefined, passkeys);
        const account = createAccount();
        await tab.service.authenticateWithNsec(account.nsec);

        // Plain to passkey-only creates a passkey and removes the plain key.
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'passkey', displayName: 'Alice' }))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(passkeys.register).toHaveBeenLastCalledWith(expect.objectContaining({ displayName: 'Alice' }));
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBeNull();
        expect(tab.service.getSecretKeyStorageMode(account.pubkey)).toBe('passkey');
        expect(tab.service.disablePasskeyUnlock(account.pubkey)).toEqual({ success: false, error: 'passkey_only' });

        // Leaving it for a saved key needs the passkey.
        passkeys.unlock.mockResolvedValueOnce({ ok: false, error: 'passkey_cancelled' } as never);
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'plain' }))
            .resolves.toEqual({ success: false, error: 'passkey_cancelled' });
        expect(tab.service.getSecretKeyStorageMode(account.pubkey)).toBe('passkey');

        // Adding a password keeps the passkey as a second way to unlock.
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'encrypted', password: PASSWORD }))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toMatch(/^ncryptsec1/);
        expect(tab.service.hasPasskeyUnlock(account.pubkey)).toBe(true);

        // Dropping the password reuses that passkey after checking both.
        const registrations = passkeys.register.mock.calls.length;
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'passkey', currentPassword: 'wrong password' }))
            .resolves.toEqual({ success: false, error: 'wrong_password' });
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'passkey', currentPassword: PASSWORD }))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(passkeys.register).toHaveBeenCalledTimes(registrations);
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBeNull();
        expect(tab.service.getSecretKeyStorageMode(account.pubkey)).toBe('passkey');

        // Not saving the key drops the passkey record without asking for it.
        const unlocks = passkeys.unlock.mock.calls.length;
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'none' }))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(passkeys.unlock).toHaveBeenCalledTimes(unlocks);
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(account.pubkey))).toBeNull();
        expect(tab.service.getSecretKeyStorageMode(account.pubkey)).toBe('none');

        // Saving it again, with another passkey, needs the nsec typed.
        const beforeRetry = passkeys.register.mock.calls.length;
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'passkey' }))
            .resolves.toEqual({ success: false, error: 'secret_key_required' });
        expect(passkeys.register).toHaveBeenCalledTimes(beforeRetry);
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'passkey', secretKey: account.nsec }))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(tab.service.getSecretKeyStorageMode(account.pubkey)).toBe('passkey');
        expectConsoleCallsNotToContain(consoleSpies(tab.deps.console!), [account.nsec, PASSWORD]);
    });

    it('keeps the key as it was when the passkey record cannot be removed for a plain key', async () => {
        const passkeys = createFakePasskeys();
        const tab = createTab(undefined, passkeys);
        const account = createAccount();
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'passkey' });

        const recordKey = EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(account.pubkey);
        const removeItem = tab.localStorage.removeItem.bind(tab.localStorage);
        vi.spyOn(tab.localStorage, 'removeItem').mockImplementation((key: string) => {
            if (key !== recordKey) removeItem(key);
        });

        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'plain' }))
            .resolves.toEqual({ success: false, error: 'error_saving' });
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBeNull();
        expect(tab.service.getSecretKeyStorageMode(account.pubkey)).toBe('passkey');
        expect(tab.keyManager.getUnlockedKey(account.pubkey)).toBe(account.nsec);
    });

    describe('when the storage fails once on the way', () => {
        const OTHER_PASSWORD = 'another horse';
        type Tab = ReturnType<typeof createTab>;
        type Account = ReturnType<typeof createAccount>;

        const starts = {
            plain: (tab: Tab, { nsec }: Account) => tab.service.authenticateWithNsec(nsec),
            encrypted: (tab: Tab, { nsec }: Account) => tab.service.authenticateWithNsec(nsec, { storage: 'encrypted', password: PASSWORD }),
            'encrypted beside a passkey': async (tab: Tab, account: Account) => {
                await tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
                return tab.service.enablePasskeyUnlock(account.pubkey, { currentPassword: PASSWORD });
            },
            passkey: (tab: Tab, { nsec }: Account) => tab.service.authenticateWithNsec(nsec, { storage: 'passkey' }),
            none: (tab: Tab, { nsec }: Account) => tab.service.authenticateWithNsec(nsec, { storage: 'none' }),
        };
        const modes = ['plain', 'encrypted', 'passkey', 'none'] as const;
        const changes: [name: string, target: string | null, run: (tab: Tab, account: Account) => unknown][] = [
            ...modes.map((storage) => [`a change to ${storage}`, storage, (tab: Tab, { nsec, pubkey }: Account) => (
                tab.service.changeSecretKeyStorage(pubkey, { storage, password: OTHER_PASSWORD, currentPassword: PASSWORD, secretKey: nsec })
            )] as (typeof changes)[number]),
            ...modes.map((storage) => [`a login with ${storage}`, storage, (tab: Tab, { nsec }: Account) => (
                tab.service.authenticateWithNsec(nsec, { storage, password: OTHER_PASSWORD })
            )] as (typeof changes)[number]),
            ['adding a passkey', null, (tab, { pubkey }) => tab.service.enablePasskeyUnlock(pubkey, { currentPassword: PASSWORD })],
            ['removing the passkey', null, (tab, { pubkey }) => tab.service.disablePasskeyUnlock(pubkey)],
        ];

        /** Makes the nth call for the account's key or passkey record fail, before or after it did its work. */
        function breakStorage({ localStorage }: Tab, { pubkey }: Account, method: 'getItem' | 'setItem' | 'removeItem', step: number, isDone: boolean) {
            const names: string[] = [EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(pubkey), EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(pubkey)];
            const call = (localStorage[method] as (...args: string[]) => unknown).bind(localStorage);
            let count = 0;
            const spy = vi.spyOn(localStorage, method).mockImplementation(((...args: string[]) => {
                const isBroken = names.includes(args[0]!) && (count += 1) === step;
                const result = isBroken && !isDone ? null : call(...args);
                if (isBroken) throw new DOMException('blocked', 'SecurityError');
                return result;
            }) as never);
            return { restore: () => { spy.mockRestore(); }, isOver: () => count < step };
        }

        it.each(Object.keys(starts) as (keyof typeof starts)[])('still opens a key saved as %s, whatever was asked for', async (from) => {
            for (const [name, target, run] of changes) {
                for (const [method, isDone] of [['getItem', false], ['setItem', false], ['setItem', true], ['removeItem', false], ['removeItem', true]] as const) {
                    for (let step = 1, isOver = false; !isOver; step += 1) {
                        const at = `${name}, ${method} ${step}${isDone ? ' (done)' : ''}`;
                        const passkeys = createFakePasskeys();
                        const tab = createTab(undefined, passkeys);
                        const account = createAccount();
                        await starts[from](tab, account);
                        const saved = () => tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey));

                        const broken = breakStorage(tab, account, method, step, isDone);
                        const result = await run(tab, account) as { success: boolean };
                        broken.restore();
                        isOver = broken.isOver();

                        const reloaded = createTab(tab.localStorage, passkeys);
                        await reloaded.service.initializeAuth();
                        const { service } = reloaded;
                        const mode = service.getSecretKeyStorageMode(account.pubkey);
                        if (result.success && target && isOver) expect(mode, at).toBe(target);
                        // Not saved only when that was asked for, or as before.
                        if (mode === 'none') expect(target === 'none' || from === 'none', at).toBe(true);
                        if (mode === 'plain') expect(saved(), at).toBe(account.nsec);
                        if (!result.success && from !== 'plain') expect(saved(), at).not.toBe(account.nsec);
                        if (mode === 'encrypted') {
                            const opened = await Promise.all([PASSWORD, OTHER_PASSWORD].map((password) => service.unlockAccount(account.pubkey, password)));
                            expect(opened.filter(({ success }) => success), at).toHaveLength(1);
                        }
                        // A record that is left still has its passkey, also beside a password.
                        if (service.hasPasskeyUnlock(account.pubkey)) {
                            await expect(service.unlockAccountWithPasskey(account.pubkey), at).resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
                        } else {
                            expect(mode, at).not.toBe('passkey');
                        }
                    }
                }
            }
        }, 60_000);

        it.each(['encrypted', 'passkey'] as const)('asks for no less when it cannot read how a key saved as %s is saved', async (from) => {
            const tab = createTab();
            const account = createAccount();
            await starts[from](tab, account);
            for (const step of [1, 2]) {
                const broken = breakStorage(tab, account, 'getItem', step, false);
                await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'plain' }))
                    .resolves.toMatchObject({ success: false });
                broken.restore();
                expect(tab.service.getSecretKeyStorageMode(account.pubkey)).toBe(from);
            }
        });

        it('keeps the only passkey when it cannot read that nothing else opens the key', async () => {
            const tab = createTab();
            const account = createAccount();
            await starts.passkey(tab, account);
            for (const step of [1, 2]) {
                const broken = breakStorage(tab, account, 'getItem', step, false);
                expect(tab.service.disablePasskeyUnlock(account.pubkey)).toEqual({ success: false, error: 'credential_read_failed' });
                broken.restore();
                expect(tab.service.getSecretKeyStorageMode(account.pubkey)).toBe('passkey');
            }
        });
    });

    it('does not report "not saved" when the passkey record cannot be removed', async () => {
        const tab = createTab();
        const account = createAccount();
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'passkey' });
        expect(tab.service.getSecretKeyStorageMode(account.pubkey)).toBe('passkey');

        const recordKey = EHAGAKI_LOGIN_STORAGE_KEYS.passkeyUnlock(account.pubkey);
        const removeItem = tab.localStorage.removeItem.bind(tab.localStorage);
        vi.spyOn(tab.localStorage, 'removeItem').mockImplementation((key: string) => {
            if (key !== recordKey) removeItem(key);
        });

        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'none' }))
            .resolves.toEqual({ success: false, error: 'error_saving' });
        expect(tab.localStorage.getItem(recordKey)).not.toBeNull();
        expect(tab.service.getSecretKeyStorageMode(account.pubkey)).toBe('passkey');
    });
});
