import { describe, expect, it, vi } from 'vitest';
import './authServiceModuleMocks';
import { createLoginStorageKeys } from '@ehagaki/nostr-login-core/storageKeys';
import { AuthService } from '../../lib/authService';
import { AccountManager } from '../../lib/accountManager';
import { EHAGAKI_LOGIN_STORAGE_KEYS } from '../../lib/appLoginStorageKeys';
import { createMockDependencies } from './authServiceTestUtils';

const OTHER_KEYS = createLoginStorageKeys('other-');

/** A key manager as `AuthService` uses it (the module mocks replace `KeyManager`). */
function keyManagerWith(storageKeys: typeof EHAGAKI_LOGIN_STORAGE_KEYS) {
    return {
        storageKeys,
        isValidNsec: vi.fn(),
        derivePublicKey: vi.fn(),
        saveToStorage: vi.fn(),
        loadFromStorage: vi.fn(),
        readStoredKey: vi.fn(),
        writeStoredKeyForMigration: vi.fn(),
        removeStoredKeyForMigration: vi.fn(),
        setCurrentSecretKey: vi.fn(),
        getFromStore: vi.fn(),
        rememberUnlockedKey: vi.fn(),
        getUnlockedKey: vi.fn(),
        forgetUnlockedKey: vi.fn(),
    };
}

describe('AuthService storage keys', () => {
    it('starts when its KeyManager and NIP-46 service use the same keys', () => {
        const deps = createMockDependencies();
        expect(() => new AuthService({ ...deps, keyManager: keyManagerWith(EHAGAKI_LOGIN_STORAGE_KEYS) as never })).not.toThrow();
    });

    it('stops without keys', () => {
        const deps = createMockDependencies();
        expect(() => new AuthService({ ...deps, storageKeys: undefined as never })).toThrow(TypeError);
    });

    // Otherwise a switch away from nsec removes the key under one prefix while
    // the KeyManager keeps it under the other.
    it('stops when its KeyManager saves under another prefix', () => {
        const deps = createMockDependencies();
        expect(() => new AuthService({ ...deps, keyManager: keyManagerWith(OTHER_KEYS) as never })).toThrow(TypeError);
    });

    it('takes the app\'s AccountManager, and refuses one with other keys', () => {
        const deps = createMockDependencies();
        const service = new AuthService(deps);
        const manager = new AccountManager({ localStorage: deps.localStorage });
        expect(() => service.setAccountManager(manager)).not.toThrow();

        const other = Object.assign(new AccountManager({ localStorage: deps.localStorage }), { storageKeys: OTHER_KEYS });
        expect(() => service.setAccountManager(other as never)).toThrow(TypeError);
    });

    it('stops when its NIP-46 service saves under another prefix', () => {
        const deps = createMockDependencies();
        const nip46Service = { ...deps.nip46Service, storageKeys: OTHER_KEYS };
        expect(() => new AuthService({ ...deps, nip46Service: nip46Service as never })).toThrow(TypeError);
    });
});
