import { afterEach, describe, expect, it, vi } from 'vitest';
import { generateSecretKey, getPublicKey } from 'nostr-tools';
import { nip19 } from 'nostr-tools';

vi.unmock('../../stores/authStore.svelte');
vi.unmock('../../lib/keyManager.svelte.ts');

import { AccountManager } from '../../lib/accountManager';
import { createInlineNip49Codec } from '@ehagaki/nostr-login-core/nip49';
import { AuthService } from '../../lib/authService';
import { configureAppRuntimeEnvironment } from '../../lib/appRuntimeEnvironment';
import { runAppInitializationBootstrap } from '../../lib/bootstrap/appInitializationBootstrap';
import { syncAccountStores } from '../../lib/bootstrap/authBootstrap';
import { STORAGE_KEYS } from '../../lib/constants';
import { KeyManager, PublicKeyState } from '../../lib/keyManager.svelte';
import { BUNKER_REGEX, Nip46Service } from '@ehagaki/nostr-login-core/nip46Service';
import {
    canUseNosskey,
    nosskeySignerForSession,
    nosskeyUiState,
    readNosskeyPublicKey,
    reportNosskeyError,
    clearNosskeyNotice,
    registerNosskeyApprovalHost,
} from '../../lib/nosskeyBridge.svelte';
import { NosskeyError } from '@ehagaki/nostr-login-core/nosskey/nosskeyErrors';
import { profilesRepository } from '../../lib/storage/profilesRepository';
import {
    accountListStore,
    accountProfileCacheStore,
    clearAuthState,
    setNsecAuth,
} from '../../stores/authStore.svelte';
import { createMockDependencies } from './authServiceTestUtils';
import { MockStorage } from '../helpers';
import { EHAGAKI_LOGIN_STORAGE_KEYS } from '../../lib/appLoginStorageKeys';

function createCountingStorage(): {
    storage: MockStorage;
    counts: { getItem: Map<string, number>; setItem: Map<string, number>; removeItem: Map<string, number> };
} {
    const inner = new MockStorage();
    const counts = {
        getItem: new Map<string, number>(),
        setItem: new Map<string, number>(),
        removeItem: new Map<string, number>(),
    };
    const inc = (map: Map<string, number>, key: string) => {
        map.set(key, (map.get(key) ?? 0) + 1);
    };
    const storage = new Proxy(inner, {
        get(target, prop, receiver) {
            if (prop === 'getItem') {
                return (key: string) => {
                    inc(counts.getItem, key);
                    return target.getItem(key);
                };
            }
            if (prop === 'setItem') {
                return (key: string, value: string) => {
                    inc(counts.setItem, key);
                    return target.setItem(key, value);
                };
            }
            if (prop === 'removeItem') {
                return (key: string) => {
                    inc(counts.removeItem, key);
                    return target.removeItem(key);
                };
            }
            return Reflect.get(target, prop, receiver);
        },
    });
    return { storage, counts };
}

describe('auth performance optimizations (Step 2)', () => {
    afterEach(() => {
        vi.restoreAllMocks();
        clearNosskeyNotice();
        clearAuthState();
        configureAppRuntimeEnvironment({ runtimeKind: 'standalone' });
    });

    it('Nip46Service idle methods & disconnect do not load nip46Runtime and keep BUNKER_REGEX', async () => {
        expect(BUNKER_REGEX.test(`bunker://${'a'.repeat(64)}?relay=wss://relay.example.com`)).toBe(true);
        expect(BUNKER_REGEX.test('https://example.com')).toBe(false);

        vi.resetModules();
        const runtimeLoader = vi.fn();
        vi.doMock('@ehagaki/nostr-login-core/nip46/nip46Runtime', () => {
            runtimeLoader();
            return { Nip46Runtime: class {} };
        });

        try {
            const { Nip46Service: IsolatedNip46Service } = await import('@ehagaki/nostr-login-core/nip46Service');
            const service = new IsolatedNip46Service({ storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS, clientMetadata: { name: 'test' } });
            service.setIdentityMismatchHandler(vi.fn());
            service.bindSessionPersistence(new MockStorage(), 'a'.repeat(64));

            expect(service.hasRecoverableSession()).toBe(false);
            expect(service.hasSessionFor('a'.repeat(64))).toBe(false);
            expect(service.isConnected()).toBe(false);
            expect(service.getSigner()).toBeNull();
            expect(service.getUserPubkey()).toBeNull();
            await expect(service.ensureConnection()).resolves.toBe(false);
            await expect(service.getSignerForSession('a'.repeat(64))).resolves.toBeNull();
            await service.disconnect();

            expect(runtimeLoader).not.toHaveBeenCalled();
        } finally {
            vi.doUnmock('@ehagaki/nostr-login-core/nip46/nip46Runtime');
            vi.resetModules();
        }
    });

    it('Nip46Service cancels in-flight connect when disconnect is called during runtime load', async () => {
        vi.resetModules();
        let releaseImport!: () => void;
        const gate = new Promise<void>((resolve) => {
            releaseImport = resolve;
        });
        const mockConnect = vi.fn();
        vi.doMock('@ehagaki/nostr-login-core/nip46/nip46Runtime', async () => {
            await gate;
            return {
                Nip46Runtime: class {
                    setIdentityMismatchHandler() {}
                    bindSessionPersistence() {}
                    connect = mockConnect;
                    disconnect = vi.fn().mockResolvedValue(undefined);
                },
            };
        });

        try {
            const { Nip46Service: IsolatedNip46Service } = await import('@ehagaki/nostr-login-core/nip46Service');
            const service = new IsolatedNip46Service({ storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS, clientMetadata: { name: 'test' } });
            const connecting = service.connect(`bunker://${'a'.repeat(64)}?relay=wss://relay.example.com`);
            await service.disconnect();
            releaseImport();

            await expect(connecting).rejects.toThrow();
            expect(mockConnect).not.toHaveBeenCalled();
        } finally {
            vi.doUnmock('@ehagaki/nostr-login-core/nip46/nip46Runtime');
            vi.resetModules();
        }
    });

    it('nosskeyBridge short-circuits stale calls before dynamically importing the Nosskey service', async () => {
        vi.resetModules();
        const serviceLoader = vi.fn();
        vi.doMock('../../lib/appNosskeyService.svelte', () => {
            serviceLoader();
            return { nosskey: {} };
        });

        try {
            const bridge = await import('../../lib/nosskeyBridge.svelte');
            const store = await import('../../stores/authStore.svelte');
            const env = await import('../../lib/appRuntimeEnvironment');
            env.configureAppRuntimeEnvironment({ runtimeKind: 'standalone' });

            await expect(bridge.readNosskeyPublicKey(() => false)).rejects.toMatchObject({
                code: 'cancelled',
            });

            const pubkey = 'b'.repeat(64);
            store.setNosskeyAuth(pubkey, 'npub1x', 'nprofile1x');
            const signer = bridge.nosskeySignerForSession(store.authState, store.authState.value)!;
            store.clearAuthState();

            await expect(
                signer.signEvent({ kind: 1, content: 'hi', tags: [], created_at: 1 }),
            ).rejects.toMatchObject({ code: 'cancelled' });

            expect(serviceLoader).not.toHaveBeenCalled();
            expect(canUseNosskey()).toBe(true);
        } finally {
            vi.doUnmock('../../lib/appNosskeyService.svelte');
            vi.resetModules();
        }
    });

    it('reportNosskeyError handles NosskeyError synchronously without loading SDK', () => {
        reportNosskeyError(new NosskeyError('rate_limited'));
        expect(nosskeyUiState.notice).toBe('rate_limited');
        clearNosskeyNotice();
        expect(nosskeyUiState.notice).toBeNull();
    });

    it('createInlineNip49Codec validates malformed ncryptsec synchronously without loading nostr-tools/nip49', async () => {
        vi.resetModules();
        const nip49Loader = vi.fn();
        vi.doMock('nostr-tools/nip49', () => {
            nip49Loader();
            return { encrypt: vi.fn(), decrypt: vi.fn() };
        });

        try {
            const { createInlineNip49Codec } = await import('@ehagaki/nostr-login-core/nip49');
            const codec = createInlineNip49Codec();
            await expect(codec.decrypt('not-an-ncryptsec', 'pass')).rejects.toMatchObject({
                code: 'invalid-ncryptsec',
            });
            expect(nip49Loader).not.toHaveBeenCalled();
        } finally {
            vi.doUnmock('nostr-tools/nip49');
            vi.resetModules();
        }
    });

    it('syncAccountStores fetches profiles in 1 bulk query and skips unchanged Map clones', async () => {
        const pubkeys = ['a', 'b', 'c', 'd', 'e'].map((c) => c.repeat(64));
        const accounts = pubkeys.map((pubkeyHex, i) => ({
            pubkeyHex,
            type: 'nsec' as const,
            addedAt: i + 1,
        }));
        const records = pubkeys.map((pubkeyHex, i) => ({
            pubkeyHex,
            name: `user${i}`,
            displayName: `User ${i}`,
            pictureUrl: `https://example.com/${i}.png`,
            npub: '',
            nprofile: '',
            fetchedAt: 100,
            updatedAt: 100,
            schemaVersion: 2,
        }));

        const bulkGetSpy = vi.spyOn(profilesRepository, 'bulkGetRecords').mockResolvedValue(records);
        const getSpy = vi.spyOn(profilesRepository, 'get');
        const setProfilesSpy = vi.spyOn(accountProfileCacheStore, 'setProfiles');
        accountProfileCacheStore.set(new Map());

        const accountManager = { getAccounts: () => accounts };
        await syncAccountStores({ accountManager, accountListStore, accountProfileCacheStore });

        expect(bulkGetSpy).toHaveBeenCalledOnce();
        expect(bulkGetSpy).toHaveBeenCalledWith(pubkeys);
        expect(getSpy).not.toHaveBeenCalled();
        expect(setProfilesSpy).toHaveBeenCalledOnce();
        const firstMapRef = accountProfileCacheStore.value;
        expect(firstMapRef.size).toBe(5);

        await syncAccountStores({ accountManager, accountListStore, accountProfileCacheStore });
        expect(accountProfileCacheStore.value).toBe(firstMapRef);
    });

    it('reduces startup storage reads/writes and secp256k1 derivations for nsec accounts', async () => {
        const { storage, counts } = createCountingStorage();
        const skBytes = generateSecretKey();
        const pubkeyHex = getPublicKey(skBytes);
        const nsec = nip19.nsecEncode(skBytes);

        const keyManager = new KeyManager({ storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS, localStorage: storage });
        const deriveSpy = vi.spyOn(keyManager, 'derivePublicKey');
        const accountManager = new AccountManager({ localStorage: storage });
        const setDerivedSpy = vi.spyOn(PublicKeyState.prototype, 'setDerivedNsec');

        accountManager.addAccount(pubkeyHex, 'nsec');
        keyManager.writeStoredKeyForMigration(pubkeyHex, nsec);

        // Reset counters to observe startup initializeAuth behavior cleanly.
        counts.getItem.clear();
        counts.setItem.clear();
        counts.removeItem.clear();
        deriveSpy.mockClear();
        setDerivedSpy.mockClear();

        const authService = new AuthService({
            ...createMockDependencies(),
            localStorage: storage,
            keyManager,
            nip46Service: new Nip46Service({ storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS, clientMetadata: { name: 'test' } }),
            setNsecAuth,
        });
        authService.setAccountManager(accountManager);

        const result = await authService.initializeAuth();
        expect(result.hasAuth).toBe(true);
        expect(result.pubkeyHex).toBe(pubkeyHex);
        expect(authService.getPublicKeyState().hex).toBe(pubkeyHex);
        expect(deriveSpy).toHaveBeenCalledTimes(1);
        expect(setDerivedSpy).toHaveBeenCalledTimes(1);
        expect(counts.getItem.get(STORAGE_KEYS.NOSTR_ACCOUNTS)).toBe(1);
        expect(counts.removeItem.size).toBe(0);

        // getSecretKeyStorageMode avoids secp256k1 derivation completely.
        deriveSpy.mockClear();
        expect(authService.getSecretKeyStorageMode(pubkeyHex)).toBe('plain');
        expect(deriveSpy).not.toHaveBeenCalled();

        // getSecretKeyStatus reads stored key record once per account (not twice).
        const readStoredKeySpy = vi.spyOn(keyManager, 'readStoredKey');
        const status = authService.getSecretKeyStatus(pubkeyHex);
        expect(status).toEqual({ storage: 'plain', available: true });
        expect(readStoredKeySpy).toHaveBeenCalledTimes(1);
    });

    it('runAppInitializationBootstrap overlaps waitForLocale and initializeAuth safely', async () => {
        const order: string[] = [];
        let resolveLocale!: () => void;
        let resolveAuth!: (value: { hasAuth: boolean; pubkeyHex?: string }) => void;
        const waitForLocale = () => new Promise<void>((resolve) => {
            order.push('locale-started');
            resolveLocale = resolve;
        });
        const initializeAuth = () => new Promise<{ hasAuth: boolean; pubkeyHex?: string }>((resolve) => {
            order.push('auth-started');
            resolveAuth = resolve;
        });

        const bootstrap = runAppInitializationBootstrap({
            reloadSettings: vi.fn(),
            locationSearch: '',
            clearSharedMediaError: vi.fn(),
            waitForLocale,
            markLocaleInitialized: () => order.push('locale-initialized'),
            initializeAuth,
            handleAuthenticated: async () => {
                order.push('authenticated');
            },
            initializeGuestSession: vi.fn().mockResolvedValue(undefined),
            stopProfileLoading: vi.fn(),
            refreshAccountList: vi.fn(),
            markAuthInitialized: vi.fn(),
            getExternalInputBootstrapParams: vi.fn() as never,
            externalInputEnabled: false,
            console: { error: vi.fn() },
        });

        // Auth starts while the locale is still loading.
        await vi.waitFor(() => expect(order).toEqual(['locale-started', 'auth-started']));
        // An auth result that arrives first still waits for the locale.
        resolveAuth({ hasAuth: true, pubkeyHex: 'a'.repeat(64) });
        await Promise.resolve();
        expect(order).not.toContain('authenticated');

        resolveLocale();
        await bootstrap;
        expect(order).toEqual(['locale-started', 'auth-started', 'locale-initialized', 'authenticated']);
    });

    it('rereads the restore snapshot when the legacy key migration wrote and then failed', async () => {
        // The legacy key cannot be removed, so the migration stops after it
        // added the account and made it active.
        const storage = new MockStorage();
        const removeItem = storage.removeItem.bind(storage);
        storage.removeItem = (key: string) => {
            if (key === STORAGE_KEYS.NOSTR_SECRET_KEY_LEGACY) throw new Error('remove failed');
            removeItem(key);
        };
        const existingKey = generateSecretKey();
        const legacyKey = generateSecretKey();
        const existingPubkey = getPublicKey(existingKey);
        const legacyPubkey = getPublicKey(legacyKey);
        const keyManager = new KeyManager({ storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS, localStorage: storage });
        const accountManager = new AccountManager({ localStorage: storage });
        accountManager.addAccount(existingPubkey, 'nsec');
        keyManager.writeStoredKeyForMigration(existingPubkey, nip19.nsecEncode(existingKey));
        // The saved active account no longer exists.
        storage.setItem(STORAGE_KEYS.NOSTR_ACTIVE_ACCOUNT, 'f'.repeat(64));
        storage.setItem(STORAGE_KEYS.NOSTR_SECRET_KEY_LEGACY, nip19.nsecEncode(legacyKey));

        const authService = new AuthService({
            ...createMockDependencies(),
            localStorage: storage,
            keyManager,
            nip46Service: new Nip46Service({ storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS, clientMetadata: { name: 'test' } }),
            setNsecAuth,
        });
        authService.setAccountManager(accountManager);

        const result = await authService.initializeAuth();

        expect(accountManager.getActiveAccountPubkey()).toBe(legacyPubkey);
        expect(result).toMatchObject({ hasAuth: true, pubkeyHex: legacyPubkey });
    });

    it('shows a connection notice when the Nosskey approval layer fails to load', async () => {
        const unregister = registerNosskeyApprovalHost(() => Promise.reject(new Error('chunk load failed')));
        try {
            await expect(readNosskeyPublicKey(() => true)).rejects.toMatchObject({ code: 'connection' });
            expect(nosskeyUiState.notice).toBe('connection');
        } finally {
            unregister();
        }
    });
});
