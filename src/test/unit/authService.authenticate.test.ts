import { nip19 } from 'nostr-tools';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { AuthServiceDependencies } from '../../lib/types';
import { MockStorage, type MockKeyManager } from '../helpers';
import './authServiceModuleMocks';

import { AuthService } from '../../lib/authService';
import { createMockAccountManager, createMockDependencies, createMockNip07Dependencies, createMockNip46Session, createMockParentClientSession } from './authServiceTestUtils';
import { createDeferred } from '../deferredTestUtils';
import { expectConsoleCallsNotToContain } from '../logAssertions';
import { AccountManager } from '../../lib/accountManager';
import { AUTH_SUPERSEDED_ERROR, STORAGE_KEYS } from '../../lib/constants';
import { EHAGAKI_LOGIN_STORAGE_KEYS } from '../../lib/appLoginStorageKeys';

describe('AuthService.authenticateWithPublicKey', () => {
    const pubkeyHex = '3bf0c63fcb93463407af97a5e5ee64fa883d107ef9e558472c4eb9aaaefa459d';
    const npub = nip19.npubEncode(pubkeyHex);

    function setup() {
        const deps = createMockDependencies();
        const accounts = new AccountManager({ localStorage: deps.localStorage!, console: deps.console });
        const service = new AuthService(deps);
        service.setAccountManager(accounts);
        return { accounts, deps, service };
    }

    it('stores either format as one public-key account and restores it without loading a signer', async () => {
        const { accounts, deps, service } = setup();
        const nprofile = nip19.nprofileEncode({ pubkey: pubkeyHex, relays: [
            'https://invalid.example', 'wss://one.example/', 'wss://one.example',
            'wss://two.example', 'wss://three.example', 'wss://excluded.example',
        ] });
        expect(nprofile.length).toBeGreaterThan(63);
        expect(service.authenticateWithPublicKey(npub)).toEqual({ success: true, pubkeyHex, profileRelayHints: [] });
        expect(service.authenticateWithPublicKey(nprofile)).toEqual({
            success: true, pubkeyHex,
            profileRelayHints: ['wss://one.example/', 'wss://two.example/', 'wss://three.example/'],
        });
        expect(accounts.getAccounts()).toEqual([{ pubkeyHex, type: 'npub', addedAt: expect.any(Number) }]);
        expect(accounts.getActiveAccountPubkey()).toBe(pubkeyHex);
        expect(deps.localStorage!.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(pubkeyHex))).toBeNull();

        await expect(service.initializeAuth()).resolves.toMatchObject({ hasAuth: true, pubkeyHex });
        expect(deps.setPublicKeyAuth).toHaveBeenLastCalledWith(pubkeyHex, npub,
            nip19.nprofileEncode({ pubkey: pubkeyHex, relays: [] }));
        expect(deps.setNsecAuth).not.toHaveBeenCalled();
        expect(deps.setNip07Auth).not.toHaveBeenCalled();
    });

    it.each(['npub', 'nip07'] as const)('keeps an existing %s account when Nosskey returns its key', type => {
        const { accounts, service } = setup();
        const active = 'ab'.repeat(32);
        accounts.addAccount(pubkeyHex, type);
        accounts.addAccount(active, 'npub');
        expect(service.authenticateWithNosskey(pubkeyHex)).toEqual({ success: false, error: 'nosskey.account_conflict' });
        expect(accounts.getAccountType(pubkeyHex)).toBe(type);
        expect(accounts.getActiveAccountPubkey()).toBe(active);
    });

    it('rolls back the account list when Nosskey active selection cannot be saved', () => {
        const { accounts, deps, service } = setup();
        const active = 'ab'.repeat(32);
        accounts.addAccount(active, 'npub');
        const storage = deps.localStorage!;
        const setItem = storage.setItem.bind(storage);
        vi.spyOn(storage, 'setItem').mockImplementation((key, value) => {
            if (key === STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT) throw new Error('write failed');
            setItem(key, value);
        });
        expect(service.authenticateWithNosskey(pubkeyHex)).toEqual({ success: false, error: 'nosskey.storage' });
        expect(accounts.getAccountType(pubkeyHex)).toBeNull();
        expect(accounts.getActiveAccountPubkey()).toBe(active);
    });

    it('allows read-only public key login where local nsec sign-in is disabled (Full Web Component)', async () => {
        const deps = { ...createMockDependencies(), localNsecAuthEnabled: false, publicKeyAuthEnabled: true };
        const accounts = new AccountManager({ localStorage: deps.localStorage!, console: deps.console });
        const service = new AuthService(deps);
        service.setAccountManager(accounts);

        expect(service.authenticateWithPublicKey(npub)).toEqual({ success: true, pubkeyHex, profileRelayHints: [] });
        await expect(service.authenticateWithNsec('nsec1disabled')).resolves.toEqual({
            success: false,
            error: 'local-nsec-auth-disabled',
        });

        await expect(service.initializeAuth()).resolves.toMatchObject({ hasAuth: true, pubkeyHex });
        expect(accounts.getAccounts()).toEqual([{ pubkeyHex, type: 'npub', addedAt: expect.any(Number) }]);
        expect(deps.setNsecAuth).not.toHaveBeenCalled();
    });

    it('rejects public key login where public key sign-in is disabled', () => {
        const deps = { ...createMockDependencies(), publicKeyAuthEnabled: false };
        const service = new AuthService(deps);
        service.setAccountManager(new AccountManager({ localStorage: deps.localStorage!, console: deps.console }));

        expect(service.authenticateWithPublicKey(npub)).toEqual({ success: false, error: 'public-key-auth-disabled' });
        expect(deps.setPublicKeyAuth).not.toHaveBeenCalled();
    });

    it('rejects malformed pointers and preserves an existing signing account', () => {
        const { accounts, deps, service } = setup();
        const other = 'ab'.repeat(32);
        accounts.addAccount(pubkeyHex, 'nip07');
        accounts.addAccount(other, 'nsec');

        for (const input of ['npub1invalid', 'nprofile1invalid', nip19.npubEncode('ab')]) {
            expect(service.authenticateWithPublicKey(input)).toEqual({ success: false, error: 'invalid_public_key' });
        }
        expect(service.authenticateWithPublicKey(npub)).toEqual({
            success: false, error: 'public_key_account_already_registered',
        });
        expect(accounts.getAccountType(pubkeyHex)).toBe('nip07');
        expect(accounts.getActiveAccountPubkey()).toBe(other);
        expect(deps.setPublicKeyAuth).not.toHaveBeenCalled();
    });
});

describe('AuthService.authenticateWithNsec', () => {
    let authService: AuthService;
    let mockDependencies: AuthServiceDependencies;
    let mockKeyManager: MockKeyManager;
    let mockConsole: Console;

    beforeEach(() => {
        mockDependencies = createMockDependencies();
        mockKeyManager = mockDependencies.keyManager as any;
        mockConsole = mockDependencies.console!;
        authService = new AuthService(mockDependencies);
    });

    it('有効な秘密鍵で認証に成功する', async () => {
        mockKeyManager.isValidNsec.mockReturnValue(true);
        mockKeyManager.saveToStorage.mockReturnValue({ success: true });
        mockKeyManager.derivePublicKey.mockReturnValue({
            hex: 'test-pubkey',
            npub: 'npub123',
            nprofile: 'nprofile123',
        });

        const result = await authService.authenticateWithNsec('valid-nsec');

        expect(result.success).toBe(true);
        expect(result.pubkeyHex).toBe('test-pubkey');
        expect(mockDependencies.setNsecAuth).toHaveBeenCalledWith('test-pubkey', 'npub123', 'nprofile123');
    });

    it('ローカルnsec認証が無効なruntimeでは検証・保存前に拒否する', async () => {
        const service = new AuthService({
            ...mockDependencies,
            localNsecAuthEnabled: false,
        });

        await expect(service.authenticateWithNsec('nsec1disabled')).resolves.toEqual({
            success: false,
            error: 'local-nsec-auth-disabled',
        });
        expect(mockKeyManager.isValidNsec).not.toHaveBeenCalled();
        expect(mockKeyManager.saveToStorage).not.toHaveBeenCalled();
        expect(mockDependencies.setNsecAuth).not.toHaveBeenCalled();
    });

    it('無効な秘密鍵で認証に失敗する', async () => {
        mockKeyManager.isValidNsec.mockReturnValue(false);

        const result = await authService.authenticateWithNsec('invalid-nsec');

        expect(result.success).toBe(false);
        expect(result.error).toBe('invalid_secret');
    });

    it('保存に失敗した場合にエラーを返す', async () => {
        mockKeyManager.isValidNsec.mockReturnValue(true);
        mockKeyManager.derivePublicKey.mockReturnValue({
            hex: 'test-pubkey',
            npub: 'npub123',
            nprofile: 'nprofile123',
        });
        mockKeyManager.writeStoredKeyForMigration.mockReturnValue({ status: 'error' } as never);

        const result = await authService.authenticateWithNsec('valid-nsec');

        expect(result.success).toBe(false);
        expect(result.error).toBe('error_saving');
        expect(mockKeyManager.setCurrentSecretKey).not.toHaveBeenCalled();
        expect(mockDependencies.setNsecAuth).not.toHaveBeenCalled();
    });

    it('鍵の永続化・アカウント記録の後にランタイムの鍵と認証状態を確定する', async () => {
        const order: string[] = [];
        mockKeyManager.isValidNsec.mockReturnValue(true);
        mockKeyManager.derivePublicKey.mockReturnValue({
            hex: 'test-pubkey',
            npub: 'npub123',
            nprofile: 'nprofile123',
        });
        mockKeyManager.writeStoredKeyForMigration.mockImplementation(() => {
            order.push('persist-key');
            return { status: 'saved' as const };
        });
        mockKeyManager.setCurrentSecretKey.mockImplementation(() => { order.push('runtime-key'); });
        vi.mocked(mockDependencies.setNsecAuth!).mockImplementation(() => { order.push('auth-state'); });
        const accountManager = createMockAccountManager({
            addAccount: vi.fn(() => { order.push('account-record'); }),
        });
        authService.setAccountManager(accountManager as any);

        await expect(authService.authenticateWithNsec('valid-nsec')).resolves.toEqual({
            success: true,
            pubkeyHex: 'test-pubkey',
        });

        expect(order).toEqual(['persist-key', 'account-record', 'runtime-key', 'auth-state']);
        expect(mockKeyManager.writeStoredKeyForMigration).toHaveBeenCalledWith('test-pubkey', 'valid-nsec');
    });

    it('アカウント記録に失敗した場合は新規保存した鍵を削除し、認証状態を変えない', async () => {
        mockKeyManager.isValidNsec.mockReturnValue(true);
        mockKeyManager.derivePublicKey.mockReturnValue({
            hex: 'test-pubkey',
            npub: 'npub123',
            nprofile: 'nprofile123',
        });
        authService.setAccountManager(createMockAccountManager({
            addAccount: vi.fn(() => { throw new Error('quota exceeded'); }),
        }) as any);

        await expect(authService.authenticateWithNsec('valid-nsec')).resolves.toEqual({
            success: false,
            error: 'error_saving',
        });

        expect(mockKeyManager.removeStoredKeyForMigration).toHaveBeenCalledWith('test-pubkey');
        expect(mockKeyManager.setCurrentSecretKey).not.toHaveBeenCalled();
        expect(mockDependencies.setNsecAuth).not.toHaveBeenCalled();
    });

    it('アカウント記録に失敗しても、既に保存済みだった鍵は削除しない', async () => {
        mockKeyManager.isValidNsec.mockReturnValue(true);
        mockKeyManager.derivePublicKey.mockReturnValue({
            hex: 'test-pubkey',
            npub: 'npub123',
            nprofile: 'nprofile123',
        });
        mockKeyManager.readStoredKey.mockReturnValue({ status: 'found', secretKey: 'valid-nsec' });
        authService.setAccountManager(createMockAccountManager({
            addAccount: vi.fn(() => { throw new Error('quota exceeded'); }),
        }) as any);

        await expect(authService.authenticateWithNsec('valid-nsec')).resolves.toEqual({
            success: false,
            error: 'error_saving',
        });

        expect(mockKeyManager.writeStoredKeyForMigration).not.toHaveBeenCalled();
        expect(mockKeyManager.removeStoredKeyForMigration).not.toHaveBeenCalled();
    });

    it('NIP-46アカウントのnsec化が記録の途中で失敗しても、元の認証方式とsessionを保つ', async () => {
        const pubkeyHex = 'ab'.repeat(32);
        const storage = new MockStorage();
        const deps = createMockDependencies();
        deps.localStorage = storage;
        const keyManager = deps.keyManager as any as MockKeyManager;
        keyManager.isValidNsec.mockReturnValue(true);
        keyManager.derivePublicKey.mockReturnValue({ hex: pubkeyHex, npub: 'npub1', nprofile: 'nprofile1' });
        const accountManager = new AccountManager({ localStorage: storage, console: deps.console });
        accountManager.addAccount(pubkeyHex, 'nip46');
        storage.setItem(EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session(pubkeyHex), 'session');
        const setItem = storage.setItem.bind(storage);
        vi.spyOn(storage, 'setItem').mockImplementation((key, value) => {
            if (key === STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT) throw new Error('quota exceeded');
            setItem(key, value);
        });
        const service = new AuthService(deps);
        service.setAccountManager(accountManager);

        await expect(service.authenticateWithNsec('valid-nsec')).resolves.toEqual({
            success: false,
            error: 'error_saving',
        });

        expect(accountManager.getAccountType(pubkeyHex)).toBe('nip46');
        expect(storage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session(pubkeyHex))).toBe('session');
        expect(keyManager.removeStoredKeyForMigration).toHaveBeenCalledWith(pubkeyHex);
        expect(deps.setNsecAuth).not.toHaveBeenCalled();
    });

    it('同一pubkeyのNIP-46アカウントをnsecへ置換すると旧sessionを削除する', async () => {
        const pubkeyHex = 'ab'.repeat(32);
        const storage = new MockStorage();
        const deps = createMockDependencies();
        deps.localStorage = storage;
        const keyManager = deps.keyManager as any as MockKeyManager;
        keyManager.isValidNsec.mockReturnValue(true);
        keyManager.derivePublicKey.mockReturnValue({ hex: pubkeyHex, npub: 'npub1', nprofile: 'nprofile1' });
        const accountManager = new AccountManager({ localStorage: storage, console: deps.console });
        accountManager.addAccount(pubkeyHex, 'nip46');
        storage.setItem(EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session(pubkeyHex), 'session');
        const { Nip46Service } = await import('keytten-core/nip46Service');
        vi.mocked(Nip46Service.clearSession).mockImplementation((targetStorage, _storageKeys, targetPubkey) => {
            targetStorage.removeItem(EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session(targetPubkey));
        });
        const service = new AuthService(deps);
        service.setAccountManager(accountManager);

        await expect(service.authenticateWithNsec('valid-nsec')).resolves.toEqual({ success: true, pubkeyHex });

        expect(accountManager.getAccountType(pubkeyHex)).toBe('nsec');
        expect(storage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session(pubkeyHex))).toBeNull();
        const { nip46Service } = await import('../../lib/appNip46Service');
        expect(nip46Service.clearSavedSession).toHaveBeenCalledWith(storage, pubkeyHex);
    });

    it('公開鍵の導出に失敗した場合にエラーを返す', async () => {
        mockKeyManager.isValidNsec.mockReturnValue(true);
        mockKeyManager.saveToStorage.mockReturnValue({ success: true });
        mockKeyManager.derivePublicKey.mockReturnValue({ hex: '' });

        const result = await authService.authenticateWithNsec('valid-nsec');

        expect(result.success).toBe(false);
        expect(result.error).toBe('derivation_failed');
    });

    it('例外が発生した場合にエラーを処理する', async () => {
        mockKeyManager.isValidNsec.mockReturnValue(true);
        mockKeyManager.saveToStorage.mockReturnValue({ success: true });
        mockKeyManager.derivePublicKey.mockImplementation(() => {
            throw new Error('Derivation error');
        });

        const result = await authService.authenticateWithNsec('valid-nsec');

        expect(result.success).toBe(false);
        expect(result.error).toBe('authentication_error');
        expect(mockConsole.error).toHaveBeenCalledWith(
            'nsec認証処理中にエラー',
            { stage: 'nsec-authentication', reason: 'unexpected' },
        );
    });

    it('短すぎるNsecが拒否される', async () => {
        mockKeyManager.isValidNsec.mockReturnValue(false);

        const result = await authService.authenticateWithNsec('nsec123');

        expect(result.success).toBe(false);
        expect(result.error).toBe('invalid_secret');
    });

    it('様々なNsecフォーマットが正しく検証される', async () => {
        const testCases = [
            { nsec: 'nsec1' + 'a'.repeat(58), shouldBeValid: true },
            { nsec: 'nsec1' + 'b'.repeat(59), shouldBeValid: true },
            { nsec: 'nsec1abc', shouldBeValid: false },
            { nsec: '', shouldBeValid: false },
            { nsec: 'npub1' + 'a'.repeat(58), shouldBeValid: false },
        ];

        for (const testCase of testCases) {
            const freshDeps = createMockDependencies();
            const freshKeyManager = freshDeps.keyManager as any as MockKeyManager;
            freshKeyManager.isValidNsec.mockReturnValue(testCase.shouldBeValid);
            if (testCase.shouldBeValid) {
                freshKeyManager.saveToStorage.mockReturnValue({ success: true });
                freshKeyManager.derivePublicKey.mockReturnValue({
                    hex: 'abcdef',
                    npub: 'npub1test',
                    nprofile: 'nprofile1test',
                });
            }

            const freshService = new AuthService(freshDeps);
            const result = await freshService.authenticateWithNsec(testCase.nsec);
            expect(result.success).toBe(testCase.shouldBeValid);
        }
    });

    it('未認証→Nsec認証→認証済みの状態遷移', async () => {
        expect(mockKeyManager.loadFromStorage()).toBeNull();

        mockKeyManager.isValidNsec.mockReturnValue(true);
        mockKeyManager.saveToStorage.mockReturnValue({ success: true });
        mockKeyManager.derivePublicKey.mockReturnValue({
            hex: '1234567890abcdef',
            npub: 'npub1test',
            nprofile: 'nprofile1test',
        });

        const result = await authService.authenticateWithNsec(
            'nsec1test1234567890abcdefghijklmnopqrstuvwxyz1234567890ab',
        );

        expect(result.success).toBe(true);
        expect(result.pubkeyHex).toBe('1234567890abcdef');
    });
});

describe('AuthService.isNip07Available', () => {
    it('デフォルトwindowではfalseを返す', () => {
        const service = new AuthService(createMockDependencies());
        expect(service.isNip07Available()).toBe(false);
    });
});

describe('AuthService.authenticateWithNip07', () => {
    const NIP07_PUBKEY = '12'.repeat(32);
    let authService: AuthService;
    let mockDependencies: AuthServiceDependencies;

    beforeEach(() => {
        mockDependencies = createMockDependencies();
        authService = new AuthService(mockDependencies);
    });

    afterEach(() => {
        vi.clearAllMocks();
    });

    it('NIP-07拡張機能未検出でエラーを返す', async () => {
        const result = await authService.authenticateWithNip07();
        expect(result.success).toBe(false);
        expect(result.error).toBe('nip07_not_available');
    });

    it('認証成功でsetNip07Auth呼出', async () => {
        const nip07Deps = createMockNip07Dependencies(NIP07_PUBKEY);
        const service = new AuthService(nip07Deps);

        const result = await service.authenticateWithNip07();

        expect(result.success).toBe(true);
        expect(result.pubkeyHex).toBe(NIP07_PUBKEY);
        expect(nip07Deps.setNip07Auth).toHaveBeenCalled();
    });

    it('認証成功でaccountManager.addAccount呼出', async () => {
        const nip07Deps = createMockNip07Dependencies(NIP07_PUBKEY);
        const service = new AuthService(nip07Deps);
        const mockAccountManager = createMockAccountManager();
        service.setAccountManager(mockAccountManager as any);

        const result = await service.authenticateWithNip07();

        expect(result.success).toBe(true);
        expect(mockAccountManager.addAccount).toHaveBeenCalledWith(NIP07_PUBKEY, 'nip07');
    });

    it('拡張が64桁hexでない公開鍵を返した場合はアカウントを作らない', async () => {
        const nip07Deps = createMockNip07Dependencies('abcdef1234567890');
        const service = new AuthService(nip07Deps);
        const mockAccountManager = createMockAccountManager();
        service.setAccountManager(mockAccountManager as any);

        await expect(service.authenticateWithNip07()).resolves.toEqual({
            success: false,
            error: 'nip07_invalid_pubkey',
        });
        expect(nip07Deps.setNip07Auth).not.toHaveBeenCalled();
        expect(mockAccountManager.addAccount).not.toHaveBeenCalled();
    });

    it('応答前に別のログインが始まっていた場合は何も確定しない', async () => {
        const nip07Deps = createMockNip07Dependencies(NIP07_PUBKEY);
        const service = new AuthService(nip07Deps);
        const mockAccountManager = createMockAccountManager();
        service.setAccountManager(mockAccountManager as any);

        await expect(service.authenticateWithNip07({ isCurrent: () => false })).resolves.toEqual({
            success: false,
            error: 'auth_superseded',
        });
        expect(nip07Deps.setNip07Auth).not.toHaveBeenCalled();
        expect(mockAccountManager.addAccount).not.toHaveBeenCalled();
    });

    it('アカウント記録に失敗した場合は認証状態を変えずエラーを返す', async () => {
        const nip07Deps = createMockNip07Dependencies(NIP07_PUBKEY);
        const service = new AuthService(nip07Deps);
        service.setAccountManager(createMockAccountManager({
            addAccount: vi.fn(() => { throw new Error('quota exceeded'); }),
        }) as any);

        await expect(service.authenticateWithNip07()).resolves.toEqual({
            success: false,
            error: 'nip07_auth_error',
        });
        expect(nip07Deps.setNip07Auth).not.toHaveBeenCalled();
    });

    it('同一pubkeyのnsecアカウントをNIP-07へ置換すると保存済みの秘密鍵を削除する', async () => {
        const storage = new MockStorage();
        const deps = createMockNip07Dependencies(NIP07_PUBKEY);
        deps.localStorage = storage;
        const accountManager = new AccountManager({ localStorage: storage, console: deps.console });
        accountManager.addAccount(NIP07_PUBKEY, 'nsec');
        storage.setItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(NIP07_PUBKEY), 'nsec1stored');
        storage.setItem(STORAGE_KEYS.NOSTR_PROFILE + NIP07_PUBKEY, 'profile');
        const service = new AuthService(deps);
        service.setAccountManager(accountManager);

        await expect(service.authenticateWithNip07()).resolves.toEqual({ success: true, pubkeyHex: NIP07_PUBKEY });

        expect(accountManager.getAccountType(NIP07_PUBKEY)).toBe('nip07');
        expect(storage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(NIP07_PUBKEY))).toBeNull();
        expect(storage.getItem(STORAGE_KEYS.NOSTR_PROFILE + NIP07_PUBKEY)).toBe('profile');
    });

    it('authenticate失敗でエラーを返す', async () => {
        const nip07Deps = createMockNip07Dependencies('');
        const service = new AuthService(nip07Deps);

        const result = await service.authenticateWithNip07();

        expect(result.success).toBe(false);
    });

    it('auto-loginで同一pubkeyのNIP-46アカウントをNIP-07へ置換し、方式固有sessionだけ削除する', async () => {
        const pubkeyHex = 'ab'.repeat(32);
        const storage = new MockStorage();
        const deps = createMockDependencies();
        deps.localStorage = storage;
        const accountManager = new AccountManager({ localStorage: storage, console: deps.console });
        accountManager.addAccount(pubkeyHex, 'nip46');
        storage.setItem(EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session(pubkeyHex), 'session');
        storage.setItem(STORAGE_KEYS.NOSTR_PROFILE + pubkeyHex, 'profile');
        storage.setItem(STORAGE_KEYS.NOSTR_RELAYS + pubkeyHex, 'relays');
        const { nip46Service } = await import('../../lib/appNip46Service');
        const { Nip46Service } = await import('keytten-core/nip46Service');
        vi.mocked(Nip46Service.clearSession).mockImplementation((targetStorage, _storageKeys, targetPubkey) => {
            targetStorage.removeItem(EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session(targetPubkey));
        });

        const service = new AuthService(deps);
        service.setAccountManager(accountManager);
        const result = await service.authenticateWithNip07ForAutoLogin({
            hex: pubkeyHex,
            npub: 'npub1replacement',
            nprofile: 'nprofile1replacement',
        });

        expect(result).toEqual({ success: true, pubkeyHex });
        expect(accountManager.getAccountType(pubkeyHex)).toBe('nip07');
        expect(accountManager.getActiveAccountPubkey()).toBe(pubkeyHex);
        expect(nip46Service.disconnect).toHaveBeenCalledOnce();
        expect(storage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.nip46Session(pubkeyHex))).toBeNull();
        expect(storage.getItem(STORAGE_KEYS.NOSTR_PROFILE + pubkeyHex)).toBe('profile');
        expect(storage.getItem(STORAGE_KEYS.NOSTR_RELAYS + pubkeyHex)).toBe('relays');
    });

    it('旧認証方式のcleanup失敗でもauto-login成功とNIP-07保存を維持する', async () => {
        const pubkeyHex = 'cd'.repeat(32);
        const storage = new MockStorage();
        const deps = createMockDependencies();
        deps.localStorage = storage;
        const accountManager = new AccountManager({ localStorage: storage, console: deps.console });
        accountManager.addAccount(pubkeyHex, 'nip46');
        const { nip46Service } = await import('../../lib/appNip46Service');
        const { Nip46Service } = await import('keytten-core/nip46Service');
        vi.mocked(nip46Service.disconnect).mockRejectedValueOnce(new Error('disconnect failed'));
        vi.mocked(Nip46Service.clearSession).mockImplementationOnce(() => {
            throw new Error('storage failed');
        });

        const service = new AuthService(deps);
        service.setAccountManager(accountManager);

        await expect(service.authenticateWithNip07ForAutoLogin({
            hex: pubkeyHex,
            npub: 'npub1replacement',
            nprofile: 'nprofile1replacement',
        })).resolves.toEqual({ success: true, pubkeyHex });
        expect(accountManager.getAccountType(pubkeyHex)).toBe('nip07');
        expect(accountManager.getActiveAccountPubkey()).toBe(pubkeyHex);
        expect(deps.console?.error).toHaveBeenCalledWith(
            '認証方式固有データの削除に失敗しました',
            expect.objectContaining({ stage: 'auth-replacement' }),
        );
    });
});

describe('AuthService.authenticateWithNip46', () => {
    let mockDependencies: AuthServiceDependencies;

    beforeEach(() => {
        mockDependencies = createMockDependencies();
        vi.clearAllMocks();
    });

    it('Bunker URL接続成功でsetNip46Auth + session保存 + addAccount', async () => {
        const validPubkey = 'ab'.repeat(32);
        const { nip46Service } = await import('../../lib/appNip46Service');
        vi.mocked(nip46Service.connect).mockResolvedValue(validPubkey);
        vi.mocked(nip46Service.saveSession).mockResolvedValue(undefined);

        const service = new AuthService(mockDependencies);
        const mockAccountManager = createMockAccountManager();
        service.setAccountManager(mockAccountManager as any);

        const result = await service.authenticateWithNip46('bunker://' + validPubkey + '?relay=wss://relay');

        expect(result.success).toBe(true);
        expect(result.pubkeyHex).toBe(validPubkey);
        expect(mockDependencies.setNip46Auth).toHaveBeenCalled();
        expect(nip46Service.saveSession).toHaveBeenCalledWith(
            mockDependencies.localStorage,
            validPubkey,
        );
        expect(mockAccountManager.addAccount).toHaveBeenCalledWith(validPubkey, 'nip46');
    });

    it.each([
        ['bunker', (service: AuthService, pubkey: string) => service.authenticateWithNip46('bunker://' + pubkey)],
        ['nostrconnect', (service: AuthService, pubkey: string) => service.finalizeNip46Authentication(pubkey)],
    ])('%s の確定でアカウントを記録できないときは、接続と保存したセッションを捨てて失敗を返す', async (_name, login) => {
        const pubkey = 'ab'.repeat(32);
        const { nip46Service } = await import('../../lib/appNip46Service');
        vi.mocked(nip46Service.connect).mockResolvedValue(pubkey);
        vi.mocked(nip46Service.saveSession).mockResolvedValue(undefined);

        const service = new AuthService(mockDependencies);
        const mockAccountManager = createMockAccountManager();
        mockAccountManager.addAccount.mockImplementation(() => {
            throw new Error('The quota has been exceeded.');
        });
        service.setAccountManager(mockAccountManager as any);

        await expect(login(service, pubkey)).resolves.toEqual({ success: false, error: 'nip46_connection_failed' });
        expect(mockDependencies.setNip46Auth).not.toHaveBeenCalled();
        expect(nip46Service.disconnect).toHaveBeenCalledOnce();
        expect(nip46Service.clearSavedSession).toHaveBeenCalledWith(mockDependencies.localStorage, pubkey);
    });

    it('セッションの保存が終わってから、アカウントと認証状態を確定する', async () => {
        const pubkey = 'ab'.repeat(32);
        const { nip46Service } = await import('../../lib/appNip46Service');
        const saved = createDeferred<void>();
        vi.mocked(nip46Service.saveSession).mockReturnValueOnce(saved.promise);

        const service = new AuthService(mockDependencies);
        const mockAccountManager = createMockAccountManager();
        service.setAccountManager(mockAccountManager as any);

        const login = service.finalizeNip46Authentication(pubkey);
        await new Promise((resolve) => setTimeout(resolve, 0));
        expect(nip46Service.saveSession).toHaveBeenCalledOnce();
        expect(mockAccountManager.addAccount).not.toHaveBeenCalled();
        expect(mockDependencies.setNip46Auth).not.toHaveBeenCalled();

        saved.resolve();
        await expect(login).resolves.toEqual({ success: true, pubkeyHex: pubkey });
        expect(mockAccountManager.addAccount).toHaveBeenCalledWith(pubkey, 'nip46');
        expect(mockDependencies.setNip46Auth).toHaveBeenCalled();
    });

    describe('保存を待つ間に、取り消しや別のログインが来たとき', () => {
        const pubkey = 'ab'.repeat(32);
        const otherPubkey = 'cd'.repeat(32);

        afterEach(async () => {
            const { nip46Service } = await import('../../lib/appNip46Service');
            vi.mocked(nip46Service.hasSessionFor).mockReturnValue(false);
        });

        async function supersede(options: {
            /** このログインが、まだリモートサイナーとの接続を持っているか */
            connected?: boolean;
            active?: { pubkey: string; type: string };
            meanwhile?: (service: AuthService) => void;
        } = {}) {
            const { nip46Service } = await import('../../lib/appNip46Service');
            const saved = createDeferred<void>();
            vi.mocked(nip46Service.saveSession).mockReturnValueOnce(saved.promise);
            vi.mocked(nip46Service.hasSessionFor).mockReturnValue(options.connected ?? true);
            vi.mocked(nip46Service.hasRecoverableSession).mockReturnValue(false);

            const service = new AuthService(mockDependencies);
            const mockAccountManager = createMockAccountManager();
            mockAccountManager.getActiveAccountPubkey.mockReturnValue((options.active?.pubkey ?? null) as any);
            mockAccountManager.getAccountType.mockImplementation(((target: string) =>
                (target === options.active?.pubkey ? options.active.type : null)) as any);
            service.setAccountManager(mockAccountManager as any);

            let current = true;
            const login = service.finalizeNip46Authentication(pubkey, { isCurrent: () => current });
            options.meanwhile?.(service);
            current = false;
            saved.resolve();
            const result = await login;
            return { nip46Service, mockAccountManager, result };
        }

        it('古い結果では確定せず、接続を閉じて、保存したセッションを消す', async () => {
            const { nip46Service, mockAccountManager, result } = await supersede();

            expect(result).toEqual({ success: false, error: AUTH_SUPERSEDED_ERROR });
            expect(mockAccountManager.addAccount).not.toHaveBeenCalled();
            expect(mockDependencies.setNip46Auth).not.toHaveBeenCalled();
            expect(nip46Service.disconnect).toHaveBeenCalledOnce();
            expect(nip46Service.clearSavedSession).toHaveBeenCalledExactlyOnceWith(mockDependencies.localStorage, pubkey);
        });

        it('接続がもう別のログインのものなら、その接続には触らない', async () => {
            const { nip46Service } = await supersede({ connected: false });

            expect(nip46Service.disconnect).not.toHaveBeenCalled();
            expect(nip46Service.clearSavedSession).toHaveBeenCalledExactlyOnceWith(mockDependencies.localStorage, pubkey);
        });

        it('使用中のアカウントのつなぎ直しなら、接続も保存したセッションも残す', async () => {
            const { nip46Service, result } = await supersede({ active: { pubkey, type: 'nip46' } });

            expect(result.success).toBe(false);
            expect(nip46Service.disconnect).not.toHaveBeenCalled();
            expect(nip46Service.clearSavedSession).not.toHaveBeenCalled();
        });

        it('同じアカウントの新しいログインが保存を始めていたら、接続も保存したセッションも残す', async () => {
            const { nip46Service } = await import('../../lib/appNip46Service');
            const newerSaved = createDeferred<void>();
            let newer: Promise<unknown> | undefined;
            const { mockAccountManager } = await supersede({
                meanwhile: (service) => {
                    vi.mocked(nip46Service.saveSession).mockReturnValueOnce(newerSaved.promise);
                    newer = service.finalizeNip46Authentication(pubkey);
                },
            });

            expect(mockAccountManager.addAccount).not.toHaveBeenCalled();
            expect(nip46Service.disconnect).not.toHaveBeenCalled();
            expect(nip46Service.clearSavedSession).not.toHaveBeenCalled();

            newerSaved.resolve();
            await expect(newer).resolves.toEqual({ success: true, pubkeyHex: pubkey });
            expect(mockAccountManager.addAccount).toHaveBeenCalledOnce();
        });

        it('使用中の別の NIP-46 のアカウントは、保存したセッションからつなぎ直す', async () => {
            const { nip46Service } = await import('../../lib/appNip46Service');
            const session = createMockNip46Session(otherPubkey);
            vi.mocked(nip46Service.loadSavedSession).mockResolvedValueOnce(session);

            await supersede({ active: { pubkey: otherPubkey, type: 'nip46' } });

            expect(nip46Service.disconnect).toHaveBeenCalledOnce();
            expect(nip46Service.clearSavedSession).toHaveBeenCalledExactlyOnceWith(mockDependencies.localStorage, pubkey);
            expect(nip46Service.restoreSessionInBackground).toHaveBeenCalledExactlyOnceWith(
                session,
                { storage: mockDependencies.localStorage, pubkeyHex: otherPubkey },
            );
        });

        it('接続を待つ間に追い越されていたら、セッションを保存しない', async () => {
            const { nip46Service } = await import('../../lib/appNip46Service');
            vi.mocked(nip46Service.connect).mockResolvedValue(pubkey);
            vi.mocked(nip46Service.hasSessionFor).mockReturnValue(true);
            const service = new AuthService(mockDependencies);
            service.setAccountManager(createMockAccountManager() as any);

            await expect(service.authenticateWithNip46('bunker://' + pubkey, { isCurrent: () => false }))
                .resolves.toEqual({ success: false, error: AUTH_SUPERSEDED_ERROR });
            expect(nip46Service.saveSession).not.toHaveBeenCalled();
            expect(nip46Service.disconnect).toHaveBeenCalledOnce();
        });
    });

    it('すでに NIP-46 のアカウントの確定に失敗したときは、保存したセッションを残す', async () => {
        const pubkey = 'ab'.repeat(32);
        const { nip46Service } = await import('../../lib/appNip46Service');
        vi.mocked(nip46Service.saveSession).mockResolvedValue(undefined);

        const service = new AuthService(mockDependencies);
        const mockAccountManager = createMockAccountManager();
        mockAccountManager.getAccountType.mockReturnValue('nip46');
        mockAccountManager.addAccount.mockImplementation(() => {
            throw new Error('The quota has been exceeded.');
        });
        service.setAccountManager(mockAccountManager as any);

        await expect(service.finalizeNip46Authentication(pubkey))
            .resolves.toEqual({ success: false, error: 'nip46_connection_failed' });
        expect(nip46Service.clearSavedSession).not.toHaveBeenCalled();
    });

    it('接続失敗でエラーを返す', async () => {
        const { nip46Service } = await import('../../lib/appNip46Service');
        const sentinel = 'Connection timeout with bunker secret';
        const error = new Error(sentinel);
        error.stack = `stack:${sentinel}`;
        error.cause = { nested: sentinel };
        (error as { customPayload?: unknown }).customPayload = { sentinel };
        (error as { cycle?: unknown }).cycle = error;
        vi.mocked(nip46Service.connect).mockRejectedValue(error);

        const service = new AuthService(mockDependencies);
        const result = await service.authenticateWithNip46('bunker://invalid');

        expect(result.success).toBe(false);
        expect(result.error).toBe(sentinel);
        expectConsoleCallsNotToContain([mockDependencies.console!.error as never], [sentinel]);
    });

    it('nostrconnect 待機成功は pubkey を返し、認証状態はまだ確定しない', async () => {
        const validPubkey = 'cd'.repeat(32);
        const { nip46Service } = await import('../../lib/appNip46Service');
        vi.mocked(nip46Service.startNostrConnect).mockResolvedValue({
            connectionUri: 'nostrconnect://client-pubkey?relay=wss://relay',
            ready: Promise.resolve(),
            handshakeStarted: Promise.resolve(),
            completion: Promise.resolve(validPubkey),
            cancel: vi.fn().mockResolvedValue(undefined),
        } as any);
        vi.mocked(nip46Service.saveSession).mockResolvedValue(undefined);

        const service = new AuthService(mockDependencies);
        const mockAccountManager = createMockAccountManager();
        service.setAccountManager(mockAccountManager as any);

        const pending = await service.startNip46NostrConnect(['wss://relay']);
        const result = await pending.completion;

        expect(pending.connectionUri).toContain('nostrconnect://');
        expect(result).toEqual({ success: true, pubkeyHex: validPubkey });
        expect(nip46Service.startNostrConnect).toHaveBeenCalledWith(
            ['wss://relay'],
            undefined,
        );
        expect(mockDependencies.setNip46Auth).not.toHaveBeenCalled();
        expect(nip46Service.saveSession).not.toHaveBeenCalled();
        expect(mockAccountManager.addAccount).not.toHaveBeenCalled();
    });

    it('nostrconnect 認証確定は App 側の current operation 確認後に実行できる', async () => {
        const validPubkey = 'cd'.repeat(32);
        const { nip46Service } = await import('../../lib/appNip46Service');
        vi.mocked(nip46Service.saveSession).mockResolvedValue(undefined);

        const service = new AuthService(mockDependencies);
        const mockAccountManager = createMockAccountManager();
        service.setAccountManager(mockAccountManager as any);

        const result = await service.finalizeNip46Authentication(validPubkey);

        expect(result).toEqual({ success: true, pubkeyHex: validPubkey });
        expect(mockDependencies.setNip46Auth).toHaveBeenCalled();
        expect(nip46Service.saveSession).toHaveBeenCalledWith(
            mockDependencies.localStorage,
            validPubkey,
        );
        expect(mockAccountManager.addAccount).toHaveBeenCalledWith(validPubkey, 'nip46');
    });

    it('nostrconnect 待機失敗で error を返す', async () => {
        const { nip46Service } = await import('../../lib/appNip46Service');
        vi.mocked(nip46Service.startNostrConnect).mockResolvedValue({
            connectionUri: 'nostrconnect://client-pubkey?relay=wss://relay',
            ready: Promise.resolve(),
            handshakeStarted: Promise.resolve(),
            completion: Promise.reject(
                new Error('Remote signer did not return final relay list'),
            ),
            cancel: vi.fn().mockResolvedValue(undefined),
        } as any);

        const service = new AuthService(mockDependencies);

        const pending = await service.startNip46NostrConnect(['wss://relay']);
        const result = await pending.completion;

        expect(result).toEqual({
            success: false,
            error: 'Remote signer did not return final relay list',
        });
        expect(mockDependencies.setNip46Auth).not.toHaveBeenCalled();
    });

    it('nostrconnect pending ready / handshakeStarted をそのまま公開する', async () => {
        const ready = Promise.resolve();
        const handshakeStarted = Promise.resolve();
        const { nip46Service } = await import('../../lib/appNip46Service');
        vi.mocked(nip46Service.startNostrConnect).mockResolvedValue({
            connectionUri: 'nostrconnect://client-pubkey?relay=wss://relay',
            ready,
            handshakeStarted,
            completion: Promise.resolve('cd'.repeat(32)),
            cancel: vi.fn().mockResolvedValue(undefined),
        } as any);

        const service = new AuthService(mockDependencies);
        const pending = await service.startNip46NostrConnect(['wss://relay']);

        await expect(pending.ready).resolves.toBeUndefined();
        await expect(pending.handshakeStarted).resolves.toBeUndefined();
    });

    it('nostrconnect connectionUri は ready 後の最新値を参照する', async () => {
        let connectionUri = 'nostrconnect://client-pubkey?relay=wss%3A%2F%2Finitial';
        const ready = Promise.resolve();
        const { nip46Service } = await import('../../lib/appNip46Service');
        vi.mocked(nip46Service.startNostrConnect).mockResolvedValue({
            get connectionUri() {
                return connectionUri;
            },
            ready,
            handshakeStarted: Promise.resolve(),
            completion: Promise.resolve('cd'.repeat(32)),
            cancel: vi.fn().mockResolvedValue(undefined),
        } as any);

        const service = new AuthService(mockDependencies);
        const pending = await service.startNip46NostrConnect(['wss://relay']);

        connectionUri = 'nostrconnect://client-pubkey?relay=wss%3A%2F%2Fready';
        await pending.ready;

        expect(pending.connectionUri).toContain('relay=wss%3A%2F%2Fready');
    });
});

describe('AuthService.authenticateWithParentClient', () => {
    let mockDependencies: AuthServiceDependencies;

    beforeEach(() => {
        mockDependencies = createMockDependencies();
        vi.clearAllMocks();
    });

    it('親クライアント認証成功でsetParentClientAuth + session保存を行い、account追加はApp側へ委譲する', async () => {
        const validPubkey = '34'.repeat(32);
        const session = createMockParentClientSession(validPubkey);
        const { parentClientAuthService, ParentClientAuthService } = await import('../../lib/parentClientAuthService');
        vi.mocked(parentClientAuthService.connect).mockResolvedValue(validPubkey);
        vi.mocked(parentClientAuthService.getSessionData).mockReturnValue(session);

        const service = new AuthService(mockDependencies);
        const mockAccountManager = createMockAccountManager();
        service.setAccountManager(mockAccountManager as any);

        const result = await service.authenticateWithParentClient({
            silent: true,
            timeoutMs: 1200,
        });

        expect(result.success).toBe(true);
        expect(result.pubkeyHex).toBe(validPubkey);
        expect(parentClientAuthService.connect).toHaveBeenCalledWith({
            silent: true,
            timeoutMs: 1200,
        });
        expect(mockDependencies.setParentClientAuth).toHaveBeenCalled();
        expect(ParentClientAuthService.saveSession).toHaveBeenCalledWith(
            mockDependencies.localStorage,
            session,
        );
        expect(mockAccountManager.addAccount).not.toHaveBeenCalled();
    });

    it('親クライアント認証失敗でエラーを返す', async () => {
        const { parentClientAuthService } = await import('../../lib/parentClientAuthService');
        vi.mocked(parentClientAuthService.connect).mockRejectedValue(new Error('parent_client_timeout'));

        const service = new AuthService(mockDependencies);
        const result = await service.authenticateWithParentClient();

        expect(result.success).toBe(false);
        expect(result.error).toBe('parent_client_timeout');
    });

    it('silent 親クライアント認証失敗では console.error を出さない', async () => {
        const { parentClientAuthService } = await import('../../lib/parentClientAuthService');
        vi.mocked(parentClientAuthService.connect).mockRejectedValue(new Error('parent_client_not_logged_in'));

        const service = new AuthService(mockDependencies);
        const result = await service.authenticateWithParentClient({ silent: true });

        expect(result.success).toBe(false);
        expect(result.error).toBe('parent_client_not_logged_in');
        expect(mockDependencies.console!.error).not.toHaveBeenCalled();
    });
});
