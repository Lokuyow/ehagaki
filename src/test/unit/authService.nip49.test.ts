import { describe, expect, it, vi } from 'vitest';

// The real key manager: these tests follow the saved key through storage.
vi.mock('../../lib/keyManager.svelte', async () => vi.importActual('../../lib/keyManager.svelte'));
import { generateSecretKey, getPublicKey, nip19 } from 'nostr-tools';
import { encrypt } from 'nostr-tools/nip49';
import './authServiceModuleMocks';

import { AuthService } from '../../lib/authService';
import { AccountManager } from '../../lib/accountManager';
import { KeyManager } from '../../lib/keyManager.svelte';
import { createInlineNip49Codec, readNcryptsecParams, type Nip49Codec } from '@ehagaki/nostr-login-core/nip49';
import { STORAGE_KEYS } from '../../lib/constants';
import { isValidNsec } from '@ehagaki/nostr-login-core/keys';
import { createMockDependencies } from './authServiceTestUtils';
import { expectConsoleCallsNotToContain } from '../logAssertions';
import { EHAGAKI_LOGIN_STORAGE_KEYS } from '../../lib/appLoginStorageKeys';

// The real cost (2^16) takes about a second per call; tests encrypt at 2^4.
const TEST_LOG_N = 4;
const PASSWORD = 'correct horse';

function createAccount() {
    const secretKey = generateSecretKey();
    return { nsec: nip19.nsecEncode(secretKey), pubkey: getPublicKey(secretKey), secretKey };
}

function createTestCodec(): Nip49Codec & { encrypt: ReturnType<typeof vi.fn> } {
    const inline = createInlineNip49Codec();
    return {
        encrypt: vi.fn((secretKey: Uint8Array, password: string, options) =>
            inline.encrypt(secretKey, password, { ...options, logN: TEST_LOG_N })),
        decrypt: (ncryptsec, password) => inline.decrypt(ncryptsec, password),
    };
}

function consoleSpies(console: Console) {
    return [console.log, console.error, console.warn] as never[];
}

/** One browser tab: a fresh service over the shared `localStorage`. */
function createTab(localStorage = createMockDependencies().localStorage!) {
    const deps = createMockDependencies();
    const secretKeyStore = { value: null as string | null, set(value: string | null) { this.value = value; } };
    const keyManager = new KeyManager({ storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS, localStorage, secretKeyStore });
    const codec = createTestCodec();
    const service = new AuthService({ ...deps, localStorage, keyManager: keyManager as never, nip49Codec: codec });
    const accounts = new AccountManager({ localStorage, console: deps.console });
    service.setAccountManager(accounts);
    return { deps, localStorage, secretKeyStore, keyManager, codec, service, accounts };
}

describe('AuthService: encrypted secret-key storage (NIP-49)', () => {
    it('saves an ncryptsec instead of the nsec and keeps the key in memory only', async () => {
        const tab = createTab();
        const account = createAccount();

        await expect(tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD }))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });

        const stored = tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))!;
        expect(stored).toMatch(/^ncryptsec1/);
        expect(tab.codec.encrypt).toHaveBeenCalledWith(expect.any(Uint8Array), PASSWORD, { logN: 16, keySecurityByte: 0x00 });
        expect(readNcryptsecParams(stored)?.keySecurityByte).toBe(0x00);
        expect(tab.secretKeyStore.value).toBe(account.nsec);
        expect(tab.deps.setNsecAuth).toHaveBeenCalledWith(account.pubkey, expect.any(String), expect.any(String));
        // A signer reading the saved key never receives the ncryptsec.
        tab.secretKeyStore.value = null;
        expect(tab.keyManager.loadFromStorage(account.pubkey)).toBeNull();
        expect(tab.secretKeyStore.value).toBeNull();
        expectConsoleCallsNotToContain(consoleSpies(tab.deps.console!), [account.nsec, stored, PASSWORD]);
    });

    it('refuses a short password without saving or signing in', async () => {
        const tab = createTab();
        const account = createAccount();

        await expect(tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: 'short' }))
            .resolves.toEqual({ success: false, error: 'password_too_short' });
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBeNull();
        expect(tab.accounts.getAccounts()).toEqual([]);
        expect(tab.deps.setNsecAuth).not.toHaveBeenCalled();
    });

    it('starts locked after a reload, keeping the selection and the saved key', async () => {
        const first = createTab();
        const account = createAccount();
        await first.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
        const stored = first.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey));

        const reloaded = createTab(first.localStorage);
        await expect(reloaded.service.initializeAuth()).resolves.toMatchObject({
            hasAuth: false,
            activeSelectionPreserved: true,
            lockedAccountPubkeyHex: account.pubkey,
        });
        expect(reloaded.deps.setNsecAuth).not.toHaveBeenCalled();
        expect(reloaded.secretKeyStore.value).toBeNull();
        expect(reloaded.accounts.getActiveAccountPubkey()).toBe(account.pubkey);
        expect(reloaded.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBe(stored);
        // Versions without NIP-49 reject the value as credential-invalid and skip it.
        expect(isValidNsec(stored!)).toBe(false);
    });

    it('does not switch to another restorable account while the selected one is locked', async () => {
        const first = createTab();
        const plain = createAccount();
        const locked = createAccount();
        await first.service.authenticateWithNsec(plain.nsec);
        await first.service.authenticateWithNsec(locked.nsec, { storage: 'encrypted', password: PASSWORD });

        const reloaded = createTab(first.localStorage);
        await expect(reloaded.service.initializeAuth()).resolves.toMatchObject({
            hasAuth: false,
            lockedAccountPubkeyHex: locked.pubkey,
        });
        expect(reloaded.deps.setNsecAuth).not.toHaveBeenCalled();
    });

    it('unlocks with the password and then restores the account', async () => {
        const first = createTab();
        const account = createAccount();
        await first.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
        const tab = createTab(first.localStorage);
        await tab.service.initializeAuth();

        await expect(tab.service.unlockAccount(account.pubkey, 'wrong password'))
            .resolves.toEqual({ success: false, error: 'wrong_password' });
        await expect(tab.service.unlockAccount(account.pubkey, PASSWORD))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(tab.deps.setNsecAuth).not.toHaveBeenCalled();

        await expect(tab.service.restoreAccount(account.pubkey, 'nsec'))
            .resolves.toEqual({ hasAuth: true, pubkeyHex: account.pubkey });
        expect(tab.secretKeyStore.value).toBe(account.nsec);
        expect(tab.deps.setNsecAuth).toHaveBeenCalledWith(account.pubkey, expect.any(String), expect.any(String));
        expectConsoleCallsNotToContain(consoleSpies(tab.deps.console!), [account.nsec, PASSWORD]);
    });

    it('refuses an ncryptsec saved under another account', async () => {
        const tab = createTab();
        const account = createAccount();
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
        tab.localStorage.setItem(
            EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey),
            encrypt(createAccount().secretKey, PASSWORD, TEST_LOG_N, 0x00),
        );

        await expect(tab.service.unlockAccount(account.pubkey, PASSWORD))
            .resolves.toEqual({ success: false, error: 'identity_mismatch' });
    });

    it('signs in with an ncryptsec and saves it as given', async () => {
        const tab = createTab();
        const account = createAccount();
        const ncryptsec = encrypt(account.secretKey, PASSWORD, TEST_LOG_N, 0x01);

        await expect(tab.service.authenticateWithNcryptsec(ncryptsec, 'wrong password'))
            .resolves.toEqual({ success: false, error: 'wrong_password' });
        await expect(tab.service.authenticateWithNcryptsec(`  ${ncryptsec} `, PASSWORD))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBe(ncryptsec);
        expect(tab.secretKeyStore.value).toBe(account.nsec);
        await expect(tab.service.authenticateWithNcryptsec('ncryptsec1broken', PASSWORD))
            .resolves.toEqual({ success: false, error: 'invalid_ncryptsec' });
    });

    it('keeps an unsaved key in this tab only and asks again after a reload', async () => {
        const tab = createTab();
        const account = createAccount();
        await tab.service.authenticateWithNsec(account.nsec);

        await expect(tab.service.authenticateWithNsec(account.nsec, { storage: 'none' }))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBeNull();
        expect(tab.secretKeyStore.value).toBe(account.nsec);
        await expect(tab.service.restoreAccount(account.pubkey, 'nsec'))
            .resolves.toEqual({ hasAuth: true, pubkeyHex: account.pubkey });

        const reloaded = createTab(tab.localStorage);
        await expect(reloaded.service.initializeAuth()).resolves.toMatchObject({
            hasAuth: false,
            activeSelectionPreserved: true,
        });
        expect(reloaded.accounts.getAccountType(account.pubkey)).toBe('nsec');
    });

    it('changes how the key is saved, confirming the current password', async () => {
        const tab = createTab();
        const account = createAccount();
        await tab.service.authenticateWithNsec(account.nsec);
        const storageKey = EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey);

        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'encrypted', password: PASSWORD }))
            .resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        const firstNcryptsec = tab.localStorage.getItem(storageKey)!;
        expect(firstNcryptsec).toMatch(/^ncryptsec1/);

        // Changing the password keeps the key security byte of the saved key.
        tab.localStorage.setItem(storageKey, encrypt(account.secretKey, PASSWORD, TEST_LOG_N, 0x01));
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, {
            storage: 'encrypted', password: 'new password', currentPassword: 'wrong password',
        })).resolves.toEqual({ success: false, error: 'wrong_password' });
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, {
            storage: 'encrypted', password: 'new password', currentPassword: PASSWORD,
        })).resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        const changed = tab.localStorage.getItem(storageKey)!;
        expect(readNcryptsecParams(changed)?.keySecurityByte).toBe(0x01);
        await expect(tab.service.unlockAccount(account.pubkey, 'new password')).resolves.toMatchObject({ success: true });

        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'plain' }))
            .resolves.toEqual({ success: false, error: 'wrong_password' });
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'plain', currentPassword: 'new password' }))
            .resolves.toMatchObject({ success: true });
        expect(tab.localStorage.getItem(storageKey)).toBe(account.nsec);

        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'none' }))
            .resolves.toMatchObject({ success: true });
        expect(tab.localStorage.getItem(storageKey)).toBeNull();
        expect(tab.keyManager.getUnlockedKey(account.pubkey)).toBe(account.nsec);
    });

    it('saves an unsaved key again only with its nsec typed', async () => {
        const tab = createTab();
        const account = createAccount();
        const other = createAccount();
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
        const storageKey = EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey);

        // Not saving needs no password, but it must not lead around it.
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'none' }))
            .resolves.toMatchObject({ success: true });
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'plain' }))
            .resolves.toEqual({ success: false, error: 'secret_key_required' });
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'plain', secretKey: 'nsec1broken' }))
            .resolves.toEqual({ success: false, error: 'invalid_secret' });
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'plain', secretKey: other.nsec }))
            .resolves.toEqual({ success: false, error: 'identity_mismatch' });
        await expect(tab.service.changeSecretKeyStorage(account.pubkey, {
            storage: 'encrypted', password: 'new password',
        })).resolves.toEqual({ success: false, error: 'secret_key_required' });
        expect(tab.localStorage.getItem(storageKey)).toBeNull();

        await expect(tab.service.changeSecretKeyStorage(account.pubkey, {
            storage: 'encrypted', password: 'new password', secretKey: ` ${account.nsec} `,
        })).resolves.toEqual({ success: true, pubkeyHex: account.pubkey });
        expect(tab.localStorage.getItem(storageKey)).toMatch(/^ncryptsec1/);
        expectConsoleCallsNotToContain(consoleSpies(tab.deps.console!), [account.nsec, PASSWORD]);
    });

    it('needs the key in memory to change how it is saved', async () => {
        const first = createTab();
        const account = createAccount();
        await first.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });

        const reloaded = createTab(first.localStorage);
        await expect(reloaded.service.changeSecretKeyStorage(account.pubkey, { storage: 'none' }))
            .resolves.toEqual({ success: false, error: 'secret_key_unavailable' });
    });

    it('forgets the unlocked key when the account logs out', async () => {
        const tab = createTab();
        const account = createAccount();
        const other = createAccount();
        await tab.service.authenticateWithNsec(other.nsec);
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
        expect(tab.keyManager.getUnlockedKey(account.pubkey)).toBe(account.nsec);

        await tab.service.logoutAccount(account.pubkey);
        expect(tab.keyManager.getUnlockedKey(account.pubkey)).toBeNull();
    });

    it('never replaces an encrypted key with the legacy plain key', async () => {
        const first = createTab();
        const account = createAccount();
        await first.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
        const stored = first.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey));
        first.localStorage.setItem(STORAGE_KEYS.NOSTR_SECRET_KEY_LEGACY, account.nsec);

        await createTab(first.localStorage).service.initializeAuth();
        expect(first.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBe(stored);
    });

    it('exports the saved ncryptsec after checking the current password, or re-encrypts it', async () => {
        const tab = createTab();
        const account = createAccount();
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
        const stored = tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))!;

        await expect(tab.service.exportNcryptsec(account.pubkey, {}))
            .resolves.toEqual({ success: false, error: 'wrong_password' });
        await expect(tab.service.exportNcryptsec(account.pubkey, { currentPassword: 'wrong password' }))
            .resolves.toEqual({ success: false, error: 'wrong_password' });
        await expect(tab.service.exportNcryptsec(account.pubkey, { currentPassword: PASSWORD }))
            .resolves.toEqual({ success: true, ncryptsec: stored });

        const reencrypted = await tab.service.exportNcryptsec(account.pubkey, {
            currentPassword: PASSWORD,
            password: 'other password',
        });
        if (!reencrypted.success) throw new Error(reencrypted.error);
        expect(reencrypted.ncryptsec).not.toBe(stored);
        expect(readNcryptsecParams(reencrypted.ncryptsec)?.keySecurityByte).toBe(readNcryptsecParams(stored)?.keySecurityByte);
        expect(nip19.nsecEncode(await tab.codec.decrypt(reencrypted.ncryptsec, 'other password'))).toBe(account.nsec);
        // Exporting never changes the saved key.
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBe(stored);
        expectConsoleCallsNotToContain(consoleSpies(tab.deps.console!), [account.nsec, stored, PASSWORD]);
    });

    it('exports a plain key encrypted with a new password and keeps it saved as it was', async () => {
        const tab = createTab();
        const account = createAccount();
        await tab.service.authenticateWithNsec(account.nsec);

        await expect(tab.service.exportNcryptsec(account.pubkey, { password: 'short' }))
            .resolves.toEqual({ success: false, error: 'password_too_short' });
        const exported = await tab.service.exportNcryptsec(account.pubkey, { password: PASSWORD });
        if (!exported.success) throw new Error(exported.error);
        expect(exported.ncryptsec).toMatch(/^ncryptsec1/);
        expect(readNcryptsecParams(exported.ncryptsec)?.keySecurityByte).toBe(0x00);
        expect(nip19.nsecEncode(await tab.codec.decrypt(exported.ncryptsec, PASSWORD))).toBe(account.nsec);
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBe(account.nsec);
        expect(tab.service.getSecretKeyStatus(account.pubkey)).toEqual({ storage: 'plain', available: true });
    });

    it('exports an unsaved key only with its nsec typed, so "not saved" is no way around a password', async () => {
        const tab = createTab();
        const account = createAccount();
        const other = createAccount();
        await tab.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });
        await tab.service.changeSecretKeyStorage(account.pubkey, { storage: 'none' });

        await expect(tab.service.exportNcryptsec(account.pubkey, { password: 'new password' }))
            .resolves.toEqual({ success: false, error: 'secret_key_required' });
        await expect(tab.service.exportNcryptsec(account.pubkey, { password: 'new password', secretKey: other.nsec }))
            .resolves.toEqual({ success: false, error: 'identity_mismatch' });
        const exported = await tab.service.exportNcryptsec(account.pubkey, {
            password: 'new password',
            secretKey: account.nsec,
        });
        expect(exported).toMatchObject({ success: true });
        expect(tab.localStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(account.pubkey))).toBeNull();
    });

    it('needs the key in memory to export it', async () => {
        const first = createTab();
        const account = createAccount();
        await first.service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD });

        const reloaded = createTab(first.localStorage);
        await expect(reloaded.service.exportNcryptsec(account.pubkey, { currentPassword: PASSWORD }))
            .resolves.toEqual({ success: false, error: 'secret_key_unavailable' });
    });

    it('refuses NIP-49 logins without a codec', async () => {
        const deps = createMockDependencies();
        const service = new AuthService({ ...deps, keyManager: new KeyManager({ storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS, localStorage: deps.localStorage! }) as never });
        service.setAccountManager(new AccountManager({ localStorage: deps.localStorage!, console: deps.console }));
        const account = createAccount();

        await expect(service.authenticateWithNsec(account.nsec, { storage: 'encrypted', password: PASSWORD }))
            .resolves.toEqual({ success: false, error: 'nip49_unavailable' });
        await expect(service.authenticateWithNcryptsec(encrypt(account.secretKey, PASSWORD, TEST_LOG_N, 0x00), PASSWORD))
            .resolves.toEqual({ success: false, error: 'nip49_unavailable' });
    });
});
