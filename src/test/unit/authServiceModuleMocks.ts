import { vi } from 'vitest';

vi.mock('nip07-awaiter', () => ({
    waitNostr: vi.fn().mockResolvedValue(undefined),
    getNostr: vi.fn().mockReturnValue(undefined),
    isNostr: vi.fn().mockReturnValue(false),
}));

vi.mock('../../lib/appNip46Service', () => ({
    nip46Service: {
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
    },
}));

vi.mock('@ehagaki/nostr-login-core/nip46Service', () => ({
    Nip46Service: {
        loadSession: vi.fn().mockResolvedValue(null),
        clearSession: vi.fn(),
    },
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
