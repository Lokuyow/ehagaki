import { vi } from 'vitest';
import { EHAGAKI_LOGIN_STORAGE_KEYS } from '../../lib/appLoginStorageKeys';
import type { AuthServiceDependencies, Nip46SessionData, ParentClientSessionData } from '../../lib/types';
import type { AuthSessionSink } from '@ehagaki/nostr-login-core/authSessionSink';
import { MockStorage, MockKeyManager } from '../helpers';
// Test files mock these modules (authServiceModuleMocks.ts); the mocks are injected here.
import { nip46Service } from '../../lib/appNip46Service';
import { parentClientAuthService } from '../../lib/parentClientAuthService';

export function createMockAuthSessionSink(): AuthSessionSink {
    let secretKey: string | null = null;
    return {
        setPublicKeyAuth: vi.fn(),
        setNsecAuth: vi.fn(),
        setNip07Auth: vi.fn(),
        setNip46Auth: vi.fn(),
        setParentClientAuth: vi.fn(),
        setNosskeyAuth: vi.fn(),
        clearAuthState: vi.fn(),
        markAuthInitialized: vi.fn(),
        secretKey: {
            get value() { return secretKey; },
            set: vi.fn((value: string | null) => { secretKey = value; }),
        },
    };
}

export function createMockDependencies(): AuthServiceDependencies {
    return {
        session: createMockAuthSessionSink(),
        nip46Service,
        parentClientAuthService,
        keyManager: new MockKeyManager() as any,
        localStorage: new MockStorage(),
        storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS,
        serviceWorkerEnabled: true,
        localNsecAuthEnabled: true,
        publicKeyAuthEnabled: true,
        indexedDB: {
            deleteDatabase: vi.fn(),
        } as unknown as IDBFactory,
        caches: {
            delete: vi.fn(),
        } as unknown as CacheStorage,
        window: {
            location: { pathname: '/' },
        } as Window,
        navigator: {
            serviceWorker: {
                controller: {
                    postMessage: vi.fn(),
                },
            },
        } as unknown as Navigator,
        console: {
            log: vi.fn(),
            error: vi.fn(),
            warn: vi.fn(),
        } as unknown as Console,
        setNsecAuth: vi.fn(),
        setPublicKeyAuth: vi.fn(),
        setNip07Auth: vi.fn(),
        setNip46Auth: vi.fn(),
        setParentClientAuth: vi.fn(),
    };
}

function createMockNip07Window(pubkeyHex: string): Window {
    return {
        nostr: {
            getPublicKey: vi.fn().mockResolvedValue(pubkeyHex),
            signEvent: vi.fn(),
        },
    } as unknown as Window;
}

export function createMockNip07Dependencies(
    pubkeyHex: string,
    dependencies: AuthServiceDependencies = createMockDependencies(),
): AuthServiceDependencies {
    return {
        ...dependencies,
        window: createMockNip07Window(pubkeyHex),
    };
}

export function createMockNip46Session(
    pubkeyHex: string,
    overrides: Partial<Nip46SessionData> = {},
): Nip46SessionData {
    return {
        clientSecretKeyHex: 'abc',
        remoteSignerPubkey: 'remote',
        relays: ['wss://relay'],
        userPubkey: pubkeyHex,
        ...overrides,
    };
}

export function createMockParentClientSession(
    pubkeyHex: string,
    overrides: Partial<ParentClientSessionData> = {},
): ParentClientSessionData {
    return {
        version: 1,
        pubkeyHex,
        parentOrigin: 'https://parent.example.com',
        capabilities: ['signEvent'],
        connectedAt: Date.now(),
        ...overrides,
    };
}

export function createMockAccountManager(overrides: Record<string, unknown> = {}) {
    const accountManager = {
        addAccount: vi.fn(),
        getAccountType: vi.fn(),
        removeAccount: vi.fn(),
        cleanupAccountData: vi.fn().mockResolvedValue(undefined),
        cleanupNostrLoginData: vi.fn(),
        getActiveAccountPubkey: vi.fn().mockReturnValue(null),
        getAccounts: vi.fn().mockReturnValue([]),
        setActiveAccount: vi.fn(),
        migrateFromSingleAccount: vi.fn(),
        hasAccount: vi.fn(),
    };
    return {
        ...accountManager,
        getAuthRestoreSnapshot: vi.fn(() => ({
            status: 'ready' as const,
            snapshot: {
                accountListExisted: accountManager.getAccounts().length > 0,
                accounts: accountManager.getAccounts(),
                activePubkey: accountManager.getActiveAccountPubkey(),
                activePointerIsValid: accountManager.getActiveAccountPubkey() !== null,
            },
        })),
        ...overrides,
    };
}
