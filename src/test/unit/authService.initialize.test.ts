import { afterEach, describe, it, expect, vi, beforeEach } from 'vitest';
import type { AuthServiceDependencies } from '../../lib/types';
import { MockStorage, type MockKeyManager } from '../helpers';
import './authServiceModuleMocks';

import { AuthService } from '../../lib/authService';
import {
    ACTIVE_NIP07_STARTUP_IDENTITY_READ_TIMEOUT_MS,
    MANAGED_NIP07_EXTENSION_DISCOVERY_TIMEOUT_MS,
    MANAGED_NIP07_IDENTITY_READ_TIMEOUT_MS,
} from '../../lib/authRestoreUtils';
import { AccountManager } from '../../lib/accountManager';
import { configureAppRuntimeEnvironment, getAppRuntimeEnvironment } from '../../lib/appRuntimeEnvironment';
import { resolveNip07AutoLoginSession } from '../../lib/bootstrap/nip07AutoLoginBootstrap';
import { STORAGE_KEYS } from '../../lib/constants';
import { runAppInitializationBootstrap } from '../../lib/bootstrap/appInitializationBootstrap';
import { Nip07AuthService } from '@ehagaki/nostr-login-core/nip07AuthService';
import {
    createWebComponentStorage,
    EHAGAKI_WEB_COMPONENT_STORAGE_PREFIX,
} from '../../lib/appStorage';
import {
    createMockAccountManager,
    createMockDependencies,
    createMockNip07Dependencies,
    createMockNip46Session,
} from './authServiceTestUtils';
import { EHAGAKI_LOGIN_STORAGE_KEYS } from '../../lib/appLoginStorageKeys';

const ACTIVE_PUBKEY = 'aa'.repeat(32);
const FALLBACK_PUBKEY = 'bb'.repeat(32);
const NIP07_PUBKEY = 'cc'.repeat(32);

describe('startup active selection persistence', () => {
    afterEach(() => {
        vi.restoreAllMocks();
        vi.useRealTimers();
    });

    it('restores the selected Nosskey account from storage on standalone startup', async () => {
        const deps = createMockDependencies();
        const manager = new AccountManager({ localStorage: deps.localStorage! });
        manager.addAccount(FALLBACK_PUBKEY, 'nsec');
        manager.addAccount(ACTIVE_PUBKEY, 'nosskey');
        const service = new AuthService(deps);
        service.setAccountManager(manager);

        expect(service.hasNosskeyStartupCandidate()).toBe(true);
        await expect(service.initializeAuth()).resolves.toEqual({
            hasAuth: true, pubkeyHex: ACTIVE_PUBKEY,
        });
        expect(deps.session.setNosskeyAuth).toHaveBeenCalledWith(
            ACTIVE_PUBKEY, expect.stringMatching(/^npub/), expect.stringMatching(/^nprofile/),
        );
        expect(manager.getActiveAccountPubkey()).toBe(ACTIVE_PUBKEY);
        expect(manager.getAccountType(ACTIVE_PUBKEY)).toBe('nosskey');
        const { readStoredKey } = deps.keyManager as MockKeyManager;
        expect(readStoredKey).not.toHaveBeenCalledWith(ACTIVE_PUBKEY);
        expect(readStoredKey).not.toHaveBeenCalledWith(FALLBACK_PUBKEY);

        manager.setActiveAccount(FALLBACK_PUBKEY);
        expect(service.hasNosskeyStartupCandidate()).toBe(false);
    });

    it('preserves the Nosskey selection when the iframe runtime cannot restore it', async () => {
        const { runtimeKind } = getAppRuntimeEnvironment();
        configureAppRuntimeEnvironment({ runtimeKind: 'iframe' });
        try {
            const deps = createMockDependencies();
            const manager = new AccountManager({ localStorage: deps.localStorage! });
            manager.addAccount(FALLBACK_PUBKEY, 'nsec');
            manager.addAccount(ACTIVE_PUBKEY, 'nosskey');
            const service = new AuthService(deps);
            service.setAccountManager(manager);

            await expect(service.restoreAccount(ACTIVE_PUBKEY, 'nosskey')).resolves.toEqual({
                hasAuth: false, reason: 'unsupported-account-type',
            });
            await expect(service.initializeAuth()).resolves.toEqual({
                hasAuth: false, activeSelectionPreserved: true, restoreOutcome: 'completed',
            });
            expect(manager.getActiveAccountPubkey()).toBe(ACTIVE_PUBKEY);
            expect((deps.keyManager as MockKeyManager).readStoredKey).not.toHaveBeenCalledWith(FALLBACK_PUBKEY);
        } finally {
            configureAppRuntimeEnvironment({ runtimeKind });
        }
    });

    it('preserves active NIP-46 when its session cannot be restored instead of restoring B', async () => {
        const { nip46Service } = await import('../../lib/appNip46Service');
        const { Nip46Service } = await import('@ehagaki/nostr-login-core/nip46Service');
        const loadSession = vi.spyOn(Nip46Service, 'loadSession')
            .mockResolvedValue(createMockNip46Session(ACTIVE_PUBKEY));
        vi.spyOn(nip46Service, 'restoreSessionInBackground')
            .mockRejectedValue(new Error('no usable relays'));
        const deps = createMockDependencies();
        const manager = new AccountManager({ localStorage: deps.localStorage! });
        manager.addAccount(FALLBACK_PUBKEY, 'nsec');
        manager.addAccount(ACTIVE_PUBKEY, 'nip46');
        const service = new AuthService(deps);
        service.setAccountManager(manager);
        await expect(service.initializeAuth()).resolves.toEqual({
            hasAuth: false, activeSelectionPreserved: true, restoreOutcome: 'completed',
        });
        expect(loadSession).toHaveBeenCalled();
        expect(nip46Service.restoreSessionInBackground).toHaveBeenCalled();
        expect((deps.keyManager as MockKeyManager).readStoredKey).not.toHaveBeenCalledWith(FALLBACK_PUBKEY);
        expect(manager.getActiveAccountPubkey()).toBe(ACTIVE_PUBKEY);
        loadSession.mockResolvedValue(null);
    });

    it.each(['missing', 'error'] as const)('does not replace active nsec after credential %s', async status => {
        const deps = createMockDependencies();
        const manager = new AccountManager({ localStorage: deps.localStorage! });
        manager.addAccount(FALLBACK_PUBKEY, 'nsec');
        manager.addAccount(ACTIVE_PUBKEY, 'nsec');
        const keys = deps.keyManager as MockKeyManager;
        keys.readStoredKey.mockImplementation((pubkey?: string) => pubkey === ACTIVE_PUBKEY
            ? { status } : pubkey === FALLBACK_PUBKEY
                ? { status: 'found', secretKey: 'test-credential' } : { status: 'missing' });
        keys.isValidNsec.mockReturnValue(true);
        keys.derivePublicKey.mockReturnValue({ hex: FALLBACK_PUBKEY, npub: 'npub-test', nprofile: 'nprofile-test' });
        const service = new AuthService(deps);
        service.setAccountManager(manager);
        await expect(service.initializeAuth()).resolves.toEqual({
            hasAuth: false, activeSelectionPreserved: true,
            restoreOutcome: status === 'error' ? 'infrastructure-failure' : 'completed',
        });
        expect(keys.readStoredKey).not.toHaveBeenCalledWith(FALLBACK_PUBKEY);
        expect(deps.setNsecAuth).not.toHaveBeenCalled();
        expect(manager.getActiveAccountPubkey()).toBe(ACTIVE_PUBKEY);
    });

    it.each(['unavailable', 'rejected', 'empty', 'timeout', 'mismatch'] as const)(
        'preserves A through guest bootstrap and restores A on restart: %s', async (failure) => {
            vi.useFakeTimers();
            const deps = createMockDependencies();
            const storage = deps.localStorage as MockStorage;
            const manager = new AccountManager({ localStorage: storage });
            manager.addAccount(FALLBACK_PUBKEY, 'nsec');
            manager.addAccount(NIP07_PUBKEY, 'nip07');
            const accountsBefore = storage.getItem(STORAGE_KEYS.NOSTR_ACCOUNTS);
            const keys = deps.keyManager as MockKeyManager;
            keys.readStoredKey.mockImplementation((pubkey?: string) => pubkey === FALLBACK_PUBKEY
                ? { status: 'found', secretKey: 'test-credential' } : { status: 'missing' });
            keys.isValidNsec.mockReturnValue(true);
            keys.derivePublicKey.mockReturnValue({ hex: FALLBACK_PUBKEY, npub: 'npub-test', nprofile: 'nprofile-test' });
            const getPublicKey = vi.fn(() => {
                if (failure === 'rejected') return Promise.reject(new Error('locked'));
                if (failure === 'timeout') return new Promise<string>(() => undefined);
                return Promise.resolve(failure === 'empty' ? '' : FALLBACK_PUBKEY);
            });
            deps.window = { nostr: { getPublicKey, signEvent: vi.fn() } } as unknown as Window;
            const discovery = vi.spyOn(Nip07AuthService.prototype, 'waitForExtension')
                .mockResolvedValue(failure !== 'unavailable');
            const service = new AuthService(deps);
            service.setAccountManager(manager);
            const initialize = service.initializeAuth();
            if (failure === 'timeout') await vi.advanceTimersByTimeAsync(ACTIVE_NIP07_STARTUP_IDENTITY_READ_TIMEOUT_MS);
            const result = await initialize;
            expect(result).toMatchObject({ hasAuth: false, activeSelectionPreserved: true });
            const autoLogin = vi.spyOn(service, 'authenticateWithNip07ForAutoLogin');
            const guest = vi.fn();
            const authenticated = vi.fn();
            await runAppInitializationBootstrap({
                reloadSettings: vi.fn(), locationSearch: '', clearSharedMediaError: vi.fn(),
                waitForLocale: async () => {}, markLocaleInitialized: vi.fn(),
                initializeAuth: async () => result,
                resolveAuthenticatedSession: current => resolveNip07AutoLoginSession(current, {
                    authenticateWithNip07: identity => service.authenticateWithNip07ForAutoLogin(identity),
                    console: { error: vi.fn() },
                }),
                handleAuthenticated: authenticated, initializeGuestSession: guest,
                stopProfileLoading: vi.fn(), refreshAccountList: () => manager.getAccounts(),
                markAuthInitialized: vi.fn(), externalInputEnabled: false,
                getExternalInputBootstrapParams: () => { throw new Error('disabled'); },
                console: { error: vi.fn() },
            });
            expect(guest).toHaveBeenCalledOnce();
            expect(authenticated).not.toHaveBeenCalled();
            expect(autoLogin).not.toHaveBeenCalled();
            expect(deps.setNsecAuth).not.toHaveBeenCalled();
            expect(deps.setNip07Auth).not.toHaveBeenCalled();
            expect(keys.readStoredKey).not.toHaveBeenCalledWith(FALLBACK_PUBKEY);
            expect(manager.getActiveAccountPubkey()).toBe(NIP07_PUBKEY);
            expect(storage.getItem(STORAGE_KEYS.NOSTR_ACCOUNTS)).toBe(accountsBefore);
            discovery.mockRestore();

            const restarted = new AuthService(createMockNip07Dependencies(NIP07_PUBKEY, deps));
            restarted.setAccountManager(manager);
            await expect(restarted.initializeAuth()).resolves.toEqual({ hasAuth: true, pubkeyHex: NIP07_PUBKEY });
            expect(manager.getActiveAccountPubkey()).toBe(NIP07_PUBKEY);
            expect(storage.getItem(STORAGE_KEYS.NOSTR_ACCOUNTS)).toBe(accountsBefore);
        },
    );

    it('restores the selected NIP-07 account after a four-second identity response', async () => {
        vi.useFakeTimers();
        const deps = createMockNip07Dependencies(NIP07_PUBKEY);
        const manager = new AccountManager({ localStorage: deps.localStorage! });
        manager.addAccount(NIP07_PUBKEY, 'nip07');
        const getPublicKey = vi.fn(() => new Promise<string>(resolve => {
            setTimeout(() => resolve(NIP07_PUBKEY), 4_000);
        }));
        deps.window = { nostr: { getPublicKey, signEvent: vi.fn() } } as unknown as Window;
        const service = new AuthService(deps);
        service.setAccountManager(manager);

        const initialize = service.initializeAuth();
        await vi.advanceTimersByTimeAsync(4_000);

        await expect(initialize).resolves.toEqual({ hasAuth: true, pubkeyHex: NIP07_PUBKEY });
        expect(getPublicKey).toHaveBeenCalledOnce();
        expect(deps.setNip07Auth).toHaveBeenCalledExactlyOnceWith(NIP07_PUBKEY, expect.any(String), expect.any(String));
    });

    it.each([
        ['extension unavailable', MANAGED_NIP07_EXTENSION_DISCOVERY_TIMEOUT_MS],
        ['identity timeout', MANAGED_NIP07_IDENTITY_READ_TIMEOUT_MS],
    ] as const)('tries the NIP-07 extension only once during fallback restoration (%s)', async (failure, waitMs) => {
        vi.useFakeTimers();
        const deps = createMockDependencies();
        const manager = new AccountManager({ localStorage: deps.localStorage! });
        manager.addAccount(ACTIVE_PUBKEY, 'nip07');
        manager.addAccount(NIP07_PUBKEY, 'nip07');
        manager.addAccount(FALLBACK_PUBKEY, 'npub');
        manager.clearActiveAccount();

        const getPublicKey = vi.fn(() => new Promise<string>(() => {}));
        deps.window = { nostr: { getPublicKey, signEvent: vi.fn() } } as unknown as Window;
        const discovery = vi.spyOn(Nip07AuthService.prototype, 'waitForExtension').mockImplementation(
            () => failure === 'extension unavailable'
                ? new Promise(resolve => setTimeout(() => resolve(false), waitMs))
                : Promise.resolve(true),
        );
        const service = new AuthService(deps);
        service.setAccountManager(manager);

        const initialize = service.initializeAuth();
        await vi.advanceTimersByTimeAsync(waitMs - 1);
        expect(deps.setPublicKeyAuth).not.toHaveBeenCalled();
        await vi.advanceTimersByTimeAsync(1);

        expect(discovery).toHaveBeenCalledOnce();
        expect(getPublicKey).toHaveBeenCalledTimes(failure === 'identity timeout' ? 1 : 0);
        expect(deps.setPublicKeyAuth).toHaveBeenCalledOnce();
        await expect(initialize).resolves.toEqual({ hasAuth: true, pubkeyHex: FALLBACK_PUBKEY });
        expect(manager.getActiveAccountPubkey()).toBe(FALLBACK_PUBKEY);
    });

    it.each([null, '', 'dd'.repeat(32), 'invalid-pubkey'])(
        'recovers and persists B without a valid selection: %s', async pointer => {
            const deps = createMockDependencies();
            const storage = deps.localStorage as MockStorage;
            const manager = new AccountManager({ localStorage: storage });
            manager.addAccount('invalid-pubkey', 'nip07');
            manager.addAccount(FALLBACK_PUBKEY, 'nsec');
            if (pointer === null) manager.clearActiveAccount();
            else storage.setItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT, pointer);
            const keys = deps.keyManager as MockKeyManager;
            keys.readStoredKey.mockImplementation((pubkey?: string) => pubkey === FALLBACK_PUBKEY
                ? { status: 'found', secretKey: 'test-credential' } : { status: 'missing' });
            keys.isValidNsec.mockReturnValue(true);
            keys.derivePublicKey.mockReturnValue({ hex: FALLBACK_PUBKEY, npub: 'npub-test', nprofile: 'nprofile-test' });
            const service = new AuthService(deps);
            service.setAccountManager(manager);
            await expect(service.initializeAuth()).resolves.toEqual({ hasAuth: true, pubkeyHex: FALLBACK_PUBKEY });
            expect(manager.getActiveAccountPubkey()).toBe(FALLBACK_PUBKEY);
        },
    );
});

describe('AuthService.initializeAuth', () => {
    let mockDependencies: AuthServiceDependencies;
    let mockKeyManager: MockKeyManager;
    let mockAccountManager: ReturnType<typeof createMockAccountManager>;

    beforeEach(() => {
        mockDependencies = createMockDependencies();
        mockKeyManager = mockDependencies.keyManager as any;
        mockAccountManager = createMockAccountManager();
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('マルチアカウント: アクティブアカウント復元成功', async () => {
        mockAccountManager.getActiveAccountPubkey.mockReturnValue(ACTIVE_PUBKEY);
        mockAccountManager.getAccountType.mockReturnValue('nsec');
        mockAccountManager.getAccounts.mockReturnValue([
            { pubkeyHex: ACTIVE_PUBKEY, type: 'nsec', addedAt: 1000 },
        ]);

        mockKeyManager.readStoredKey.mockReturnValue({ status: 'found', secretKey: 'valid-nsec' });
        mockKeyManager.isValidNsec.mockReturnValue(true);
        mockKeyManager.derivePublicKey.mockReturnValue({
            hex: ACTIVE_PUBKEY,
            npub: 'npub1active',
            nprofile: 'nprofile1active',
        });

        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        const result = await service.initializeAuth();

        expect(result.hasAuth).toBe(true);
        expect(result.pubkeyHex).toBe(ACTIVE_PUBKEY);
    });

    it('active未選択: マルチアカウント: 先行候補失敗→他アカウントフォールバック成功', async () => {
        mockAccountManager.getActiveAccountPubkey.mockReturnValue(null);
        mockAccountManager.getAccountType.mockReturnValue('nsec');
        mockAccountManager.getAccounts.mockReturnValue([
            { pubkeyHex: ACTIVE_PUBKEY, type: 'nsec', addedAt: 1000 },
            { pubkeyHex: FALLBACK_PUBKEY, type: 'nsec', addedAt: 2000 },
        ]);

        mockKeyManager.readStoredKey.mockImplementation((pubkey?: string) => {
            if (pubkey === FALLBACK_PUBKEY) return { status: 'found', secretKey: 'fallback-nsec' };
            return { status: 'missing' };
        });
        mockKeyManager.isValidNsec.mockReturnValue(true);
        mockKeyManager.derivePublicKey.mockReturnValue({
            hex: FALLBACK_PUBKEY,
            npub: 'npub1fallback',
            nprofile: 'nprofile1fallback',
        });

        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        const result = await service.initializeAuth();

        expect(result.hasAuth).toBe(true);
        expect(result.pubkeyHex).toBe(FALLBACK_PUBKEY);
        expect(mockAccountManager.setActiveAccount).toHaveBeenCalledWith(FALLBACK_PUBKEY);
    });

    it('active未選択: 先行候補のcredential読み取り異常後も後続候補を復元・active化し、auto-loginへ進まない', async () => {
        mockAccountManager.getActiveAccountPubkey.mockReturnValue(null);
        mockAccountManager.getAccountType.mockReturnValue('nsec');
        mockAccountManager.getAccounts.mockReturnValue([
            { pubkeyHex: ACTIVE_PUBKEY, type: 'nsec', addedAt: 1000 },
            { pubkeyHex: FALLBACK_PUBKEY, type: 'nsec', addedAt: 2000 },
        ]);
        mockKeyManager.readStoredKey.mockImplementation((pubkey?: string) => {
            if (pubkey === ACTIVE_PUBKEY) return { status: 'error' };
            if (pubkey === FALLBACK_PUBKEY) {
                return { status: 'found', secretKey: 'fallback-nsec' };
            }
            return { status: 'missing' };
        });
        mockKeyManager.isValidNsec.mockReturnValue(true);
        mockKeyManager.derivePublicKey.mockReturnValue({
            hex: FALLBACK_PUBKEY,
            npub: 'npub1fallback',
            nprofile: 'nprofile1fallback',
        });
        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        const result = await service.initializeAuth();
        const authenticateWithNip07 = vi.fn();

        expect(result).toEqual({ hasAuth: true, pubkeyHex: FALLBACK_PUBKEY });
        expect(mockAccountManager.setActiveAccount).toHaveBeenCalledWith(FALLBACK_PUBKEY);
        await expect(resolveNip07AutoLoginSession(result, {
            authenticateWithNip07: authenticateWithNip07 as any,
            console: { error: vi.fn() },
        })).resolves.toBe(result);
        expect(authenticateWithNip07).not.toHaveBeenCalled();
    });

    it('active未選択: マルチアカウント: 全アカウント復元失敗', async () => {
        mockAccountManager.getActiveAccountPubkey.mockReturnValue(null);
        mockAccountManager.getAccountType.mockReturnValue('nsec');
        mockAccountManager.getAccounts.mockReturnValue([
            { pubkeyHex: ACTIVE_PUBKEY, type: 'nsec', addedAt: 1000 },
        ]);

        mockKeyManager.readStoredKey.mockReturnValue({ status: 'missing' });

        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        const result = await service.initializeAuth();
        const authenticateWithNip07 = vi.fn().mockResolvedValue({
            success: true,
            pubkeyHex: NIP07_PUBKEY,
        });

        expect(result).toEqual({ hasAuth: false, restoreOutcome: 'completed' });
        await expect(resolveNip07AutoLoginSession(result, {
            authenticateWithNip07: authenticateWithNip07 as any,
            console: { error: vi.fn() },
        })).resolves.toEqual({ hasAuth: true, pubkeyHex: NIP07_PUBKEY });
        expect(authenticateWithNip07).toHaveBeenCalledOnce();
    });

    it('マルチアカウント: parentClient は起動時自動復元せず他アカウントへフォールバックする', async () => {
        const parentPubkey = 'dd'.repeat(32);
        mockAccountManager.getActiveAccountPubkey.mockReturnValue(parentPubkey);
        mockAccountManager.getAccountType.mockImplementation((pubkeyHex: string) => {
            if (pubkeyHex === parentPubkey) return 'parentClient';
            if (pubkeyHex === FALLBACK_PUBKEY) return 'nsec';
            return null;
        });
        mockAccountManager.getAccounts.mockReturnValue([
            { pubkeyHex: parentPubkey, type: 'parentClient', addedAt: 1000 },
            { pubkeyHex: FALLBACK_PUBKEY, type: 'nsec', addedAt: 2000 },
        ]);

        mockKeyManager.readStoredKey.mockImplementation((pubkey?: string) => {
            if (pubkey === FALLBACK_PUBKEY) return { status: 'found', secretKey: 'fallback-nsec' };
            return { status: 'missing' };
        });
        mockKeyManager.isValidNsec.mockReturnValue(true);
        mockKeyManager.derivePublicKey.mockReturnValue({
            hex: FALLBACK_PUBKEY,
            npub: 'npub1fallback',
            nprofile: 'nprofile1fallback',
        });

        const { parentClientAuthService } = await import('../../lib/parentClientAuthService');

        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        const result = await service.initializeAuth();

        expect(result.hasAuth).toBe(true);
        expect(result.pubkeyHex).toBe(FALLBACK_PUBKEY);
        expect(parentClientAuthService.reconnect).not.toHaveBeenCalled();
        expect(mockAccountManager.setActiveAccount).toHaveBeenCalledWith(FALLBACK_PUBKEY);
    });

    it('NIP-07 identity read timeout後もactive選択を保持する', async () => {
        vi.useFakeTimers();
        mockAccountManager.getActiveAccountPubkey.mockReturnValue(NIP07_PUBKEY);
        mockAccountManager.getAccountType.mockImplementation((pubkeyHex: string) => {
            if (pubkeyHex === NIP07_PUBKEY) return 'nip07';
            if (pubkeyHex === FALLBACK_PUBKEY) return 'nsec';
            return null;
        });
        mockAccountManager.getAccounts.mockReturnValue([
            { pubkeyHex: NIP07_PUBKEY, type: 'nip07', addedAt: 1000 },
            { pubkeyHex: FALLBACK_PUBKEY, type: 'nsec', addedAt: 2000 },
        ]);
        mockKeyManager.readStoredKey.mockImplementation((pubkey?: string) =>
            pubkey === FALLBACK_PUBKEY
                ? { status: 'found', secretKey: 'fallback-nsec' }
                : { status: 'missing' },
        );
        mockKeyManager.isValidNsec.mockReturnValue(true);
        mockKeyManager.derivePublicKey.mockReturnValue({
            hex: FALLBACK_PUBKEY,
            npub: 'npub1fallback',
            nprofile: 'nprofile1fallback',
        });

        const { promise: deferred, resolve: respond } = Promise.withResolvers<string>();
        mockDependencies.window = {
            nostr: {
                getPublicKey: vi.fn(() => deferred),
                signEvent: vi.fn(),
            },
        } as unknown as Window;
        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        const initialize = service.initializeAuth();
        await vi.advanceTimersByTimeAsync(9_999);
        const settled = vi.fn();
        void initialize.then(settled);
        await Promise.resolve();
        expect(settled).not.toHaveBeenCalled();
        await vi.advanceTimersByTimeAsync(1);

        await expect(initialize).resolves.toMatchObject({
            hasAuth: false,
            activeSelectionPreserved: true,
        });
        respond(NIP07_PUBKEY);
        await vi.advanceTimersByTimeAsync(0);
        expect(mockDependencies.setNip07Auth).not.toHaveBeenCalled();
        expect(mockAccountManager.setActiveAccount).not.toHaveBeenCalled();
        expect(mockDependencies.setNsecAuth).not.toHaveBeenCalled();
        expect(mockKeyManager.readStoredKey).not.toHaveBeenCalledWith(FALLBACK_PUBKEY);
    });

    it('active未選択: 保存済みNIP-07 mismatchのidentityを保持し、後続候補を最後まで試す', async () => {
        const nip07Deps = createMockNip07Dependencies(FALLBACK_PUBKEY, mockDependencies);
        const getPublicKey = (nip07Deps.window as any).nostr.getPublicKey as ReturnType<typeof vi.fn>;
        mockAccountManager.getActiveAccountPubkey.mockReturnValue(null);
        mockAccountManager.getAccountType.mockImplementation((pubkeyHex: string) => {
            if (pubkeyHex === NIP07_PUBKEY) return 'nip07';
            if (pubkeyHex === ACTIVE_PUBKEY) return 'nsec';
            return null;
        });
        mockAccountManager.getAccounts.mockReturnValue([
            { pubkeyHex: NIP07_PUBKEY, type: 'nip07', addedAt: 1000 },
            { pubkeyHex: ACTIVE_PUBKEY, type: 'nsec', addedAt: 2000 },
        ]);
        mockKeyManager.readStoredKey.mockReturnValue({ status: 'missing' });

        const service = new AuthService(nip07Deps);
        service.setAccountManager(mockAccountManager as any);

        await expect(service.initializeAuth()).resolves.toMatchObject({
            hasAuth: false,
            restoreOutcome: 'completed',
            nip07Identity: { hex: FALLBACK_PUBKEY },
        });
        expect(mockKeyManager.readStoredKey).toHaveBeenCalledWith(ACTIVE_PUBKEY);
        expect(getPublicKey).toHaveBeenCalledOnce();
    });

    it('active未選択: 保存済みNIP-07 mismatch identityが後続の保存済みNIP-07に一致すれば再問い合わせせず復元する', async () => {
        const nip07Deps = createMockNip07Dependencies(FALLBACK_PUBKEY, mockDependencies);
        const getPublicKey = (nip07Deps.window as any).nostr.getPublicKey as ReturnType<typeof vi.fn>;
        mockAccountManager.getActiveAccountPubkey.mockReturnValue(null);
        mockAccountManager.getAccountType.mockImplementation((pubkeyHex: string) =>
            pubkeyHex === NIP07_PUBKEY || pubkeyHex === FALLBACK_PUBKEY ? 'nip07' : null,
        );
        mockAccountManager.getAccounts.mockReturnValue([
            { pubkeyHex: NIP07_PUBKEY, type: 'nip07', addedAt: 1000 },
            { pubkeyHex: FALLBACK_PUBKEY, type: 'nip07', addedAt: 2000 },
        ]);

        const service = new AuthService(nip07Deps);
        service.setAccountManager(mockAccountManager as any);

        await expect(service.initializeAuth()).resolves.toEqual({
            hasAuth: true,
            pubkeyHex: FALLBACK_PUBKEY,
        });
        expect(getPublicKey).toHaveBeenCalledOnce();
        expect(mockAccountManager.setActiveAccount).toHaveBeenCalledWith(FALLBACK_PUBKEY);
    });

    it('NIP-46 managed restore失敗は正常評価済み未認証として返す', async () => {
        mockAccountManager.getActiveAccountPubkey.mockReturnValue(ACTIVE_PUBKEY);
        mockAccountManager.getAccountType.mockReturnValue('nip46');
        mockAccountManager.getAccounts.mockReturnValue([
            { pubkeyHex: ACTIVE_PUBKEY, type: 'nip46', addedAt: 1000 },
            { pubkeyHex: FALLBACK_PUBKEY, type: 'nsec', addedAt: 2000 },
        ]);

        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        await expect(service.initializeAuth()).resolves.toEqual({
            hasAuth: false,
            activeSelectionPreserved: true,
            restoreOutcome: 'completed',
        });
        expect(mockKeyManager.readStoredKey).not.toHaveBeenCalledWith(FALLBACK_PUBKEY);
        expect(mockAccountManager.setActiveAccount).not.toHaveBeenCalled();
    });

    it('保存credential読み取り異常は通常候補失敗と区別する', async () => {
        mockAccountManager.getActiveAccountPubkey.mockReturnValue(ACTIVE_PUBKEY);
        mockAccountManager.getAccountType.mockReturnValue('nsec');
        mockAccountManager.getAccounts.mockReturnValue([
            { pubkeyHex: ACTIVE_PUBKEY, type: 'nsec', addedAt: 1000 },
        ]);
        mockKeyManager.readStoredKey.mockReturnValue({ status: 'error' });

        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        await expect(service.initializeAuth()).resolves.toEqual({
            hasAuth: false,
            activeSelectionPreserved: true,
            restoreOutcome: 'infrastructure-failure',
        });
    });

    it('active未選択: 全managed候補失敗までにcredential読み取り異常があればauto-loginを抑止する', async () => {
        mockAccountManager.getActiveAccountPubkey.mockReturnValue(null);
        mockAccountManager.getAccountType.mockReturnValue('nsec');
        mockAccountManager.getAccounts.mockReturnValue([
            { pubkeyHex: ACTIVE_PUBKEY, type: 'nsec', addedAt: 1000 },
            { pubkeyHex: FALLBACK_PUBKEY, type: 'nsec', addedAt: 2000 },
        ]);
        mockKeyManager.readStoredKey.mockImplementation((pubkey?: string) =>
            pubkey === ACTIVE_PUBKEY ? { status: 'error' } : { status: 'missing' },
        );
        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        const result = await service.initializeAuth();
        const authenticateWithNip07 = vi.fn();

        expect(mockKeyManager.readStoredKey).toHaveBeenCalledWith(FALLBACK_PUBKEY);
        expect(result).toEqual({
            hasAuth: false,
            restoreOutcome: 'infrastructure-failure',
        });
        await expect(resolveNip07AutoLoginSession(result, {
            authenticateWithNip07: authenticateWithNip07 as any,
            console: { error: vi.fn() },
        })).resolves.toBe(result);
        expect(authenticateWithNip07).not.toHaveBeenCalled();
    });

    it('legacy nsec migration失敗後もstrict snapshotから有効なmanaged accountを復元する', async () => {
        const storage = mockDependencies.localStorage as MockStorage;
        storage.setItem(STORAGE_KEYS.NOSTR_ACCOUNTS, JSON.stringify([
            { pubkeyHex: FALLBACK_PUBKEY, type: 'nsec', addedAt: 1000 },
        ]));
        storage.setItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT, FALLBACK_PUBKEY);
        mockAccountManager.getActiveAccountPubkey.mockReturnValue(FALLBACK_PUBKEY);
        mockAccountManager.getAccountType.mockReturnValue('nsec');
        mockAccountManager.getAccounts.mockReturnValue([
            { pubkeyHex: FALLBACK_PUBKEY, type: 'nsec', addedAt: 1000 },
        ]);
        mockKeyManager.readStoredKey.mockImplementation((pubkey?: string) =>
            pubkey
                ? { status: 'found', secretKey: 'managed-nsec' }
                : { status: 'found', secretKey: 'invalid-legacy-nsec' },
        );
        mockKeyManager.isValidNsec.mockImplementation((secretKey: string) =>
            secretKey === 'managed-nsec',
        );
        mockKeyManager.derivePublicKey.mockReturnValue({
            hex: FALLBACK_PUBKEY,
            npub: 'npub1fallback',
            nprofile: 'nprofile1fallback',
        });
        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        await expect(service.initializeAuth()).resolves.toEqual({
            hasAuth: true,
            pubkeyHex: FALLBACK_PUBKEY,
        });
        expect(mockAccountManager.getAuthRestoreSnapshot).toHaveBeenCalledOnce();
        expect(mockDependencies.setNsecAuth).toHaveBeenCalledOnce();
    });

    it('legacy nsec migration失敗をmanaged全候補の通常失敗後に保持する', async () => {
        const storage = mockDependencies.localStorage as MockStorage;
        storage.setItem(STORAGE_KEYS.NOSTR_ACCOUNTS, JSON.stringify([
            { pubkeyHex: FALLBACK_PUBKEY, type: 'nsec', addedAt: 1000 },
        ]));
        storage.setItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT, FALLBACK_PUBKEY);
        mockAccountManager.getActiveAccountPubkey.mockReturnValue(FALLBACK_PUBKEY);
        mockAccountManager.getAccountType.mockReturnValue('nsec');
        mockAccountManager.getAccounts.mockReturnValue([
            { pubkeyHex: FALLBACK_PUBKEY, type: 'nsec', addedAt: 1000 },
        ]);
        mockKeyManager.readStoredKey.mockImplementation((pubkey?: string) =>
            pubkey
                ? { status: 'missing' }
                : { status: 'found', secretKey: 'invalid-legacy-nsec' },
        );
        mockKeyManager.isValidNsec.mockReturnValue(false);
        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        await expect(service.initializeAuth()).resolves.toEqual({
            hasAuth: false,
            activeSelectionPreserved: true,
            restoreOutcome: 'infrastructure-failure',
        });
        expect(mockAccountManager.getAuthRestoreSnapshot).toHaveBeenCalledOnce();
        expect(mockKeyManager.readStoredKey).toHaveBeenCalledWith(FALLBACK_PUBKEY);
    });

    it('account listがない場合はlegacy NIP-07移行後にderived nsecをactiveとしてmanaged restoreする', async () => {
        const storage = new MockStorage();
        const derivedPubkey = 'ef'.repeat(32);
        storage.setItem(STORAGE_KEYS.NOSTR_SECRET_KEY_LEGACY, 'legacy-credential');
        storage.setItem(STORAGE_KEYS.NOSTR_NIP07_PUBKEY, 'ab'.repeat(32));

        const keyManager = {
            isValidNsec: vi.fn(() => true),
            derivePublicKey: vi.fn(() => ({
                hex: derivedPubkey,
                npub: 'npub1derived',
                nprofile: 'nprofile1derived',
            })),
            saveToStorage: vi.fn(),
            loadFromStorage: vi.fn(() => storage.getItem(STORAGE_KEYS.NOSTR_SECRET_KEY_LEGACY)),
            readStoredKey: vi.fn((pubkeyHex?: string) => {
                const secretKey = storage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(pubkeyHex));
                return secretKey ? { status: 'found' as const, secretKey } : { status: 'missing' as const };
            }),
            writeStoredKeyForMigration: vi.fn((pubkeyHex: string, secretKey: string) => {
                storage.setItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(pubkeyHex), secretKey);
                return storage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(pubkeyHex)) === secretKey
                    ? { status: 'saved' as const }
                    : { status: 'error' as const };
            }),
            removeStoredKeyForMigration: vi.fn((pubkeyHex?: string) => {
                storage.removeItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(pubkeyHex));
                return storage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(pubkeyHex)) === null
                    ? { status: 'removed' as const }
                    : { status: 'error' as const };
            }),
            setCurrentSecretKey: vi.fn(),
        };
        const service = new AuthService({
            ...createMockDependencies(),
            localStorage: storage,
            keyManager: keyManager as any,
        });
        const accountManager = new AccountManager({ localStorage: storage });
        service.setAccountManager(accountManager);

        await expect(service.initializeAuth()).resolves.toEqual({ hasAuth: true, pubkeyHex: derivedPubkey });
        expect(accountManager.getActiveAccountPubkey()).toBe(derivedPubkey);
        expect(accountManager.getAccounts()).toEqual([
            expect.objectContaining({ pubkeyHex: 'ab'.repeat(32), type: 'nip07' }),
            expect.objectContaining({ pubkeyHex: derivedPubkey, type: 'nsec' }),
        ]);
        expect(storage.getItem(STORAGE_KEYS.NOSTR_SECRET_KEY_LEGACY)).toBeNull();
        expect(keyManager.setCurrentSecretKey).toHaveBeenCalledTimes(1);
    });

    it('migration snapshot失敗時はlegacy migrationとmanaged restoreを開始しない', async () => {
        const storage = new MockStorage();
        storage.getItem = vi.fn(() => {
            throw new Error('storage unavailable');
        });
        mockDependencies.localStorage = storage;
        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        await expect(service.initializeAuth()).resolves.toEqual({
            hasAuth: false,
            restoreOutcome: 'infrastructure-failure',
        });
        expect(mockAccountManager.cleanupNostrLoginData).not.toHaveBeenCalled();
        expect(mockAccountManager.migrateFromSingleAccount).not.toHaveBeenCalled();
        expect(mockDependencies.setNsecAuth).not.toHaveBeenCalled();
    });

    it('migration後のstrict restore snapshotを取得できない場合はauto-loginへ進まない', async () => {
        mockAccountManager.getAuthRestoreSnapshot.mockReturnValue({
            status: 'failed',
            reason: 'account-record-read-failed',
        } as any);
        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        const result = await service.initializeAuth();
        const authenticateWithNip07 = vi.fn();

        expect(result).toEqual({
            hasAuth: false,
            restoreOutcome: 'infrastructure-failure',
        });
        await expect(resolveNip07AutoLoginSession(result, {
            authenticateWithNip07: authenticateWithNip07 as any,
            console: { error: vi.fn() },
        })).resolves.toBe(result);
        expect(authenticateWithNip07).not.toHaveBeenCalled();
    });

    it('アカウントなし→レガシーnsec検出', async () => {
        mockKeyManager.loadFromStorage.mockReturnValue('legacy-nsec');
        mockKeyManager.derivePublicKey.mockReturnValue({
            hex: 'legacy-pubkey',
            npub: 'npub1legacy',
            nprofile: 'nprofile1legacy',
        });

        const service = new AuthService(mockDependencies);
        const result = await service.initializeAuth();

        expect(result.hasAuth).toBe(true);
        expect(result.pubkeyHex).toBe('legacy-pubkey');
    });

    it('ローカルnsec認証が無効なruntimeではaccount managerなしでもlegacy nsec restoreを開始しない', async () => {
        mockKeyManager.loadFromStorage.mockReturnValue('legacy-nsec');
        const service = new AuthService({
            ...mockDependencies,
            localNsecAuthEnabled: false,
        });

        await expect(service.initializeAuth()).resolves.toEqual({
            hasAuth: false,
            restoreOutcome: 'completed',
        });
        expect(mockKeyManager.loadFromStorage).not.toHaveBeenCalled();
        expect(mockDependencies.setNsecAuth).not.toHaveBeenCalled();
    });

    it('Web Component storage内のnsecだけをcleanupし、NIP-07復元とNIP-46・hostデータを維持する', async () => {
        const hostStorage = new MockStorage();
        const componentStorage = createWebComponentStorage(hostStorage);
        const nsecPubkey = '12'.repeat(32);
        const nip07Pubkey = '34'.repeat(32);
        const nip46Pubkey = '56'.repeat(32);
        const hostSentinels = {
            'host-sentinel': 'unchanged',
            [STORAGE_KEYS.NOSTR_ACCOUNTS]: 'host-accounts',
            [STORAGE_KEYS.NOSTR_SECRET_KEY_LEGACY]: 'host-credential-sentinel',
        };
        for (const [key, value] of Object.entries(hostSentinels)) {
            hostStorage.setItem(key, value);
        }
        componentStorage.setItem(STORAGE_KEYS.NOSTR_ACCOUNTS, JSON.stringify([
            { pubkeyHex: nsecPubkey, type: 'nsec', addedAt: 1 },
            { pubkeyHex: nip07Pubkey, type: 'nip07', addedAt: 2 },
            { pubkeyHex: nip46Pubkey, type: 'nip46', addedAt: 3 },
        ]));
        componentStorage.setItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT, nsecPubkey);
        componentStorage.setItem(STORAGE_KEYS.NOSTR_SECRET_KEY_LEGACY, 'legacy-component-credential');
        componentStorage.setItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(nsecPubkey), 'managed-component-credential');
        componentStorage.setItem(
            `${STORAGE_KEYS.NOSTR_NIP46_SESSION_PREFIX}${nip46Pubkey}`,
            'nip46-session-sentinel',
        );
        componentStorage.setItem('component-sentinel', 'keep');

        const service = new AuthService({
            ...createMockNip07Dependencies(nip07Pubkey),
            localStorage: componentStorage,
            localNsecAuthEnabled: false,
        });
        const accountManager = new AccountManager({ localStorage: componentStorage });
        service.setAccountManager(accountManager);

        await expect(service.initializeAuth()).resolves.toEqual({
            hasAuth: true,
            pubkeyHex: nip07Pubkey,
        });
        expect(accountManager.getAccounts()).toEqual([
            { pubkeyHex: nip07Pubkey, type: 'nip07', addedAt: 2 },
            { pubkeyHex: nip46Pubkey, type: 'nip46', addedAt: 3 },
        ]);
        expect(accountManager.getActiveAccountPubkey()).toBe(nip07Pubkey);
        expect(componentStorage.getItem(STORAGE_KEYS.NOSTR_SECRET_KEY_LEGACY)).toBeNull();
        expect(componentStorage.getItem(EHAGAKI_LOGIN_STORAGE_KEYS.secretKey(nsecPubkey))).toBeNull();
        expect(componentStorage.getItem(
            `${STORAGE_KEYS.NOSTR_NIP46_SESSION_PREFIX}${nip46Pubkey}`,
        )).toBe('nip46-session-sentinel');
        expect(componentStorage.getItem('component-sentinel')).toBe('keep');
        for (const [key, value] of Object.entries(hostSentinels)) {
            expect(hostStorage.getItem(key)).toBe(value);
        }
        expect(Array.from({ length: hostStorage.length }, (_, index) => hostStorage.key(index)))
            .toContain(`${EHAGAKI_WEB_COMPONENT_STORAGE_PREFIX}component-sentinel`);
    });

    it('アカウントなし→レガシーNIP-07検出', async () => {
        const validPubkey = 'ab'.repeat(32);
        mockKeyManager.loadFromStorage.mockReturnValue(null);
        const storage = mockDependencies.localStorage as MockStorage;
        storage.setItem('nostr-nip07-pubkey', validPubkey);

        const nip07Deps = createMockNip07Dependencies(validPubkey, mockDependencies);

        const service = new AuthService(nip07Deps);
        const result = await service.initializeAuth();

        expect(result.hasAuth).toBe(true);
        expect(result.pubkeyHex).toBe(validPubkey);
    });

    it('アカウントなし→レガシーNIP-46検出', async () => {
        const validPubkey = 'cd'.repeat(32);
        const { nip46Service } = await import('../../lib/appNip46Service');
        const { Nip46Service: Nip46ServiceClass } = await import('@ehagaki/nostr-login-core/nip46Service');
        mockKeyManager.loadFromStorage.mockReturnValue(null);

        const session = createMockNip46Session(validPubkey);
        vi.mocked(Nip46ServiceClass.loadSession).mockResolvedValue(session);
        vi.mocked(nip46Service.reconnect).mockResolvedValue(validPubkey);
        vi.mocked(nip46Service.saveSession).mockImplementation(() => { });

        const service = new AuthService(mockDependencies);
        const result = await service.initializeAuth();

        expect(result.hasAuth).toBe(true);
        expect(result.pubkeyHex).toBe(validPubkey);
    });

    it('例外処理→hasAuth: false返却', async () => {
        mockAccountManager.migrateFromSingleAccount.mockImplementation(() => {
            throw new Error('migration error');
        });

        const service = new AuthService(mockDependencies);
        service.setAccountManager(mockAccountManager as any);

        const result = await service.initializeAuth();

        expect(result.hasAuth).toBe(false);
    });
});
