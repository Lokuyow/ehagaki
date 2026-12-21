import { KeyManager, PublicKeyState } from './keyManager.svelte';
import type { AuthSessionSetter } from '@ehagaki/nostr-login-core/authSessionSink';
import type { AuthServiceDependencies, PublicKeyData } from './types';
import { Nip07AuthService } from '@ehagaki/nostr-login-core/nip07AuthService';
import type { Nip46Service } from '@ehagaki/nostr-login-core/nip46Service';
import type { ParentClientAuthService } from './parentClientAuthService';
import type { Nip49Codec } from '@ehagaki/nostr-login-core/nip49';
import type { PasskeyUnlock } from '@ehagaki/nostr-login-core/passkeyUnlock';
import type { StoredSecretKeyReadResult } from '@ehagaki/nostr-login-core/storedSecretKey';
import { assertLoginStorageKeys, isSameLoginStorageKeys, type LoginStorageKeys } from '@ehagaki/nostr-login-core/storageKeys';

interface AuthServiceKeyManager {
    isValidNsec(secretKey: string): boolean;
    derivePublicKey(secretKey: string): PublicKeyData;
    saveToStorage(secretKey: string, pubkeyHex?: string): unknown;
    loadFromStorage(pubkeyHex?: string): string | null;
    readStoredKey(pubkeyHex?: string): StoredSecretKeyReadResult;
    writeStoredKeyForMigration(pubkeyHex: string, secretKey: string):
        | { status: 'saved' }
        | { status: 'error' };
    removeStoredKeyForMigration(pubkeyHex?: string):
        | { status: 'removed' }
        | { status: 'error' };
    setCurrentSecretKey(secretKey: string | null): void;
    getFromStore(): string | null;
    rememberUnlockedKey(pubkeyHex: string, secretKey: string): void;
    getUnlockedKey(pubkeyHex: string): string | null;
    forgetUnlockedKey(pubkeyHex?: string): void;
    /** The keys it saves secret keys under (`KeyManager` has them). */
    readonly storageKeys?: LoginStorageKeys;
}

/**
 * Stops when a part reports other storage keys than the service was given, so
 * the service never removes one prefix's data while the part saves under
 * another. A part that reports none (a test double) is not checked.
 */
function assertSameStorageKeys(
    storageKeys: LoginStorageKeys,
    part: { storageKeys?: LoginStorageKeys } | null | undefined,
    name: string,
): void {
    const partKeys = part?.storageKeys;
    if (partKeys && !isSameLoginStorageKeys(partKeys, storageKeys)) {
        throw new TypeError(`AuthService and its ${name} need storageKeys with the same prefix`);
    }
}

function isAuthServiceKeyManager(
    value: unknown,
): value is AuthServiceKeyManager {
    const candidate = value as Partial<AuthServiceKeyManager> | null;

    return !!candidate
        && typeof candidate.isValidNsec === 'function'
        && typeof candidate.derivePublicKey === 'function'
        && typeof candidate.saveToStorage === 'function'
        && typeof candidate.loadFromStorage === 'function'
        && typeof candidate.readStoredKey === 'function'
        && typeof candidate.writeStoredKeyForMigration === 'function'
        && typeof candidate.removeStoredKeyForMigration === 'function'
        && typeof candidate.setCurrentSecretKey === 'function';
}

export interface AuthServiceRuntime {
    publicKeyState: PublicKeyState;
    nip07Service: Nip07AuthService;
    keyManager: AuthServiceKeyManager;
    localStorage: Storage;
    storageKeys: LoginStorageKeys;
    indexedDB: IDBFactory;
    caches: CacheStorage;
    navigator: Navigator;
    serviceWorkerEnabled: boolean;
    localNsecAuthEnabled: boolean;
    publicKeyAuthEnabled: boolean;
    console: Console;
    /** Encrypts and decrypts ncryptsec keys; without it, NIP-49 logins are refused. */
    nip49Codec?: Nip49Codec;
    /** Unlocks an encrypted key with a passkey; without it, passkey unlock is not offered. */
    passkeyUnlock?: PasskeyUnlock;
    nip46Svc: Nip46Service;
    parentClientSvc: ParentClientAuthService;
    setPublicKeyAuthFn: AuthSessionSetter;
    setNsecAuthFn: AuthSessionSetter;
    setNip07AuthFn: AuthSessionSetter;
    setNip46AuthFn: AuthSessionSetter;
    setParentClientAuthFn: AuthSessionSetter;
    setNosskeyAuthFn: AuthSessionSetter;
    markAuthInitializedFn: () => void;
}

export function createAuthServiceRuntime(dependencies: AuthServiceDependencies): AuthServiceRuntime {
    const {
        session,
        localStorage,
        storageKeys,
        serviceWorkerEnabled,
        localNsecAuthEnabled,
        publicKeyAuthEnabled,
    } = dependencies;
    assertLoginStorageKeys(storageKeys, 'AuthService');
    assertSameStorageKeys(storageKeys, dependencies.nip46Service, 'Nip46Service');
    const clearAuthStateFn = dependencies.clearAuthState ?? (() => session.clearAuthState());
    const keyManager = isAuthServiceKeyManager(dependencies.keyManager)
        ? dependencies.keyManager
        : new KeyManager({
            secretKeyStore: dependencies.secretKeyStore ?? session.secretKey,
            clearAuthStateFn,
            localStorage,
            storageKeys,
        });
    assertSameStorageKeys(storageKeys, keyManager, 'KeyManager');
    const windowObj = dependencies.window ?? (typeof window !== 'undefined' ? window : {} as Window);
    const navigator = dependencies.navigator ?? (typeof window !== 'undefined' ? window.navigator : {} as Navigator);
    const consoleObj = dependencies.console ?? (typeof window !== 'undefined' ? window.console : {} as Console);
    const indexedDB =
        dependencies.indexedDB ??
        windowObj.indexedDB ??
        (globalThis as typeof globalThis & { indexedDB?: IDBFactory }).indexedDB ??
        ({} as IDBFactory);
    const caches =
        dependencies.caches ??
        windowObj.caches ??
        (globalThis as typeof globalThis & { caches?: CacheStorage }).caches ??
        ({} as CacheStorage);

    return {
        localStorage,
        storageKeys,
        indexedDB,
        caches,
        navigator,
        serviceWorkerEnabled,
        localNsecAuthEnabled,
        publicKeyAuthEnabled,
        console: consoleObj,
        keyManager,
        nip49Codec: dependencies.nip49Codec,
        passkeyUnlock: dependencies.passkeyUnlock,
        nip46Svc: dependencies.nip46Service,
        parentClientSvc: dependencies.parentClientAuthService,
        setPublicKeyAuthFn: dependencies.setPublicKeyAuth ?? session.setPublicKeyAuth,
        setNsecAuthFn: dependencies.setNsecAuth ?? session.setNsecAuth,
        setNip07AuthFn: dependencies.setNip07Auth ?? session.setNip07Auth,
        setNip46AuthFn: dependencies.setNip46Auth ?? session.setNip46Auth,
        setParentClientAuthFn: dependencies.setParentClientAuth ?? session.setParentClientAuth,
        setNosskeyAuthFn: session.setNosskeyAuth,
        markAuthInitializedFn: () => session.markAuthInitialized(),
        publicKeyState: new PublicKeyState({
            clearAuthStateFn,
        }),
        nip07Service: new Nip07AuthService(windowObj, consoleObj),
    };
}
