import { vi } from 'vitest';

/** The mocked statics, shared with the instance mock so a test that sets one drives both. */
const nip46Statics = vi.hoisted(() => ({
    loadSession: vi.fn().mockResolvedValue(null),
    clearSession: vi.fn(),
}));

// No extension comes, and no test waits for one.
vi.mock('../../../packages/keytten-core/src/nip07Extension', async (importOriginal) => ({
    ...await importOriginal<typeof import('../../../packages/keytten-core/src/nip07Extension')>(),
    waitForNip07Extension: vi.fn().mockResolvedValue(undefined),
}));

vi.mock('../../lib/appNip46Service', async () => {
    const { EHAGAKI_LOGIN_STORAGE_KEYS } = await import('../../lib/appLoginStorageKeys');
    return {
        nip46Service: {
            storageKeys: EHAGAKI_LOGIN_STORAGE_KEYS,
            connect: vi.fn(),
            startNostrConnect: vi.fn(),
            reconnect: vi.fn(),
            restoreSessionInBackground: vi.fn(),
            setIdentityMismatchHandler: vi.fn(),
            bindSessionPersistence: vi.fn(),
            disconnect: vi.fn().mockResolvedValue(undefined),
            isConnected: vi.fn().mockReturnValue(false),
            hasRecoverableSession: vi.fn().mockReturnValue(false),
            hasSessionFor: vi.fn().mockReturnValue(false),
            ensureConnection: vi.fn().mockResolvedValue(true),
            getSignerForSession: vi.fn().mockResolvedValue(null),
            getSigner: vi.fn().mockReturnValue(null),
            getUserPubkey: vi.fn().mockReturnValue(null),
            saveSession: vi.fn(),
            // As the real service: the statics with the service's own storage keys and client key protection (none here).
            loadSavedSession: vi.fn((storage: Storage, pubkeyHex: string) =>
                nip46Statics.loadSession(storage, EHAGAKI_LOGIN_STORAGE_KEYS, pubkeyHex, undefined)),
            clearSavedSession: vi.fn((storage: Storage, pubkeyHex: string) =>
                nip46Statics.clearSession(storage, EHAGAKI_LOGIN_STORAGE_KEYS, pubkeyHex)),
        },
    };
});

vi.mock('keytten-core/nip46Service', () => ({
    Nip46Service: nip46Statics,
    BUNKER_REGEX: /^bunker:\/\/[0-9a-f]{64}\??[?\/\w:.=&%-]*$/,
}));

vi.mock('../../lib/parentClientAuthService', () => ({
    parentClientAuthService: {
        initialize: vi.fn().mockReturnValue(false),
        isAvailable: vi.fn().mockReturnValue(false),
        announceReady: vi.fn().mockReturnValue(true),
        onRemoteLogin: vi.fn(),
        connect: vi.fn(),
        reconnect: vi.fn(),
        disconnect: vi.fn(),
        isConnected: vi.fn().mockReturnValue(false),
        getSigner: vi.fn().mockReturnValue(null),
        getUserPubkey: vi.fn().mockReturnValue(null),
        getSessionData: vi.fn().mockReturnValue(null),
    },
    ParentClientAuthService: {
        loadSession: vi.fn().mockResolvedValue(null),
        saveSession: vi.fn(),
        clearSession: vi.fn(),
    },
    DEFAULT_PARENT_CLIENT_CAPABILITIES: [
        'signEvent',
    ],
}));
