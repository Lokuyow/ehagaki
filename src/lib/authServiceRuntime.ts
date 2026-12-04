import { KeyManager, PublicKeyState } from './keyManager.svelte';
import type { AuthSessionSetter } from './auth/authSessionSink';
import type { AuthServiceDependencies, PublicKeyData } from './types';
import { Nip07AuthService } from './nip07AuthService';
import { nip46Service, type Nip46Service } from './nip46Service';
import { parentClientAuthService, type ParentClientAuthService } from './parentClientAuthService';
import { getAppStorage } from './appStorage';
import { getAppRuntimeEnvironment } from './appRuntimeEnvironment';

interface AuthServiceKeyManager {
    isValidNsec(secretKey: string): boolean;
    derivePublicKey(secretKey: string): PublicKeyData;
    saveToStorage(secretKey: string, pubkeyHex?: string): unknown;
    loadFromStorage(pubkeyHex?: string): string | null;
    readStoredKey(pubkeyHex?: string):
        | { status: 'found'; secretKey: string }
        | { status: 'missing' }
        | { status: 'error' };
    writeStoredKeyForMigration(pubkeyHex: string, secretKey: string):
        | { status: 'saved' }
        | { status: 'error' };
    removeStoredKeyForMigration(pubkeyHex?: string):
        | { status: 'removed' }
        | { status: 'error' };
    setCurrentSecretKey(secretKey: string | null): void;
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
    indexedDB: IDBFactory;
    caches: CacheStorage;
    navigator: Navigator;
    serviceWorkerEnabled: boolean;
    localNsecAuthEnabled: boolean;
    publicKeyAuthEnabled: boolean;
    console: Console;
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
    const { session } = dependencies;
    const localStorage = dependencies.localStorage ?? getAppStorage();
    const clearAuthStateFn = dependencies.clearAuthState ?? (() => session.clearAuthState());
    const keyManager = isAuthServiceKeyManager(dependencies.keyManager)
        ? dependencies.keyManager
        : new KeyManager({
            secretKeyStore: dependencies.secretKeyStore ?? session.secretKey,
            clearAuthStateFn,
            localStorage,
        });
    const windowObj = dependencies.window ?? (typeof window !== 'undefined' ? window : {} as Window);
    const navigator = dependencies.navigator ?? (typeof window !== 'undefined' ? window.navigator : {} as Navigator);
    const serviceWorkerEnabled =
        dependencies.serviceWorkerEnabled ??
        getAppRuntimeEnvironment().serviceWorkerEnabled;
    const localNsecAuthEnabled =
        dependencies.localNsecAuthEnabled ??
        getAppRuntimeEnvironment().localNsecAuthEnabled;
    const publicKeyAuthEnabled =
        dependencies.publicKeyAuthEnabled ??
        getAppRuntimeEnvironment().publicKeyAuthEnabled;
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
        indexedDB,
        caches,
        navigator,
        serviceWorkerEnabled,
        localNsecAuthEnabled,
        publicKeyAuthEnabled,
        console: consoleObj,
        keyManager,
        nip46Svc: nip46Service,
        parentClientSvc: parentClientAuthService,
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
